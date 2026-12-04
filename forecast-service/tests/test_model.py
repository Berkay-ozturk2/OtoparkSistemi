"""Tahmin modeli testleri (FastAPI gerekmez): python -m pytest -q"""
import numpy as np
import pandas as pd
import pytest

from app import synthetic
from app.features import (FEATURES, STEPS_PER_WEEK, baseline_last_week, build_training_frame,
                          features_for_now, is_holiday, regularize, time_features)
from app.model import ForecastModel, baseline_predict, train


@pytest.fixture(scope="module")
def series():
    return synthetic.generate(weeks=6, seed=3, lots=synthetic.DEFAULT_LOTS[:3])


@pytest.fixture(scope="module")
def trained(series):
    return train(series, data_source="sentetik (test)")


def test_tatiller_ve_takvim():
    assert is_holiday(pd.Timestamp("2026-10-29").date())
    assert is_holiday(pd.Timestamp("2026-03-20").date())        # Ramazan Bayramı
    assert not is_holiday(pd.Timestamp("2026-10-28").date())
    tf = time_features([pd.Timestamp("2026-12-05 08:00")])     # Cumartesi
    assert tf["weekend"].iloc[0] == 1.0
    assert tf["dow"].iloc[0] == 5.0


def test_duzensiz_gozlem_izgaraya_oturur():
    t = pd.to_datetime(["2026-12-01 08:01", "2026-12-01 08:07", "2026-12-01 08:46"])
    s = regularize(t, [0.1, 0.2, 0.5])
    assert list(s.index.strftime("%H:%M")) == ["08:00", "08:15", "08:30", "08:45"]
    # Aynı kovada son değer; boşluk en çok 2 kova ileri doldurulur
    assert s.iloc[0] == pytest.approx(0.2)
    assert s.iloc[2] == pytest.approx(0.2)
    assert s.iloc[3] == pytest.approx(0.5)


def test_egitim_satirlari_sizinti_icermez(series):
    rate, cap = series["GAZI"]
    df = build_training_frame(rate, cap, 2)
    assert set(FEATURES).issubset(df.columns)
    # Hedef, "şimdi"den tam 30 dk sonradır
    assert ((df["target_time"] - df["time"]) == pd.Timedelta(minutes=30)).all()
    # İlk hafta "geçen hafta" değeri yoktur, sonrası vardır
    assert df["rate_week"].isna().any() and df["rate_week"].notna().any()
    assert len(df) > STEPS_PER_WEEK


def test_zaman_bolmesi_ve_iki_basit_yontemle_karsilastirma(trained):
    meta = trained.meta
    assert meta["trainUntil"] == meta["testFrom"]
    for h in ("15", "30", "60"):
        m = meta["metrics"][h]
        assert m["testRows"] > 0 and m["trainRows"] > m["testRows"]
        assert np.isfinite(m["maeModel"])
    # Başarı ölçütü: 30 dk tahminde MAE iki basit yöntemden de düşük (sentetik veride)
    m30 = meta["metrics"]["30"]
    assert m30["maeModel"] < m30["maeLastValue"]
    assert m30["maeModel"] < m30["maeLastWeek"]
    assert m30["beatsBothBaselines"] is True
    assert 0.6 < m30["intervalCoverage"] <= 1.0


def test_tahmin_ara_degerleme_ve_aralik(series, trained):
    rate, cap = series["GAZI"]
    now = rate.index[-300]
    preds = trained.predict(rate[:now], cap, now, [0, 15, 23, 30, 60, 90])
    assert [p["minutes"] for p in preds] == [0, 15, 23, 30, 60, 90]
    assert preds[0]["rate"] == pytest.approx(float(rate[now]))
    for p in preds:
        assert 0.0 <= p["lower"] <= p["rate"] <= p["upper"] <= 1.0
    lo, hi = sorted([preds[1]["rate"], preds[3]["rate"]])
    assert lo - 1e-9 <= preds[2]["rate"] <= hi + 1e-9          # 23 dk, 15 ile 30 arasında
    assert preds[-1]["extrapolated"] is True and preds[-2]["extrapolated"] is False


def test_kaydet_yukle(tmp_path, series, trained):
    trained.save(tmp_path)
    loaded = ForecastModel.load(tmp_path)
    assert loaded is not None and loaded.meta["dataSource"] == "sentetik (test)"
    rate, cap = series["MERKEZ"]
    now = rate.index[-100]
    a = trained.predict(rate[:now], cap, now, [30])[0]["rate"]
    b = loaded.predict(rate[:now], cap, now, [30])[0]["rate"]
    assert a == pytest.approx(b)
    assert ForecastModel.load(tmp_path / "yok") is None


def test_yedek_yontem_gecen_hafta_ya_da_son_deger(series):
    rate, cap = series["GAZI"]
    now = rate.index[-50]
    preds, method = baseline_predict(rate[:now], cap, now, [30])
    assert method == "gecen-hafta"
    expected = float(rate[now + pd.Timedelta(minutes=30) - pd.Timedelta(days=7)])
    assert preds[0]["rate"] == pytest.approx(expected)
    short = rate[now - pd.Timedelta(hours=2):now]
    preds, method = baseline_predict(short, cap, now, [30])
    assert method == "son-deger"
    assert preds[0]["rate"] == pytest.approx(float(rate[now]))


def test_basit_yontem_gecen_hafta_eksikse_son_deger():
    df = pd.DataFrame({"rate_now": [0.4, 0.5], "rate_week": [np.nan, 0.9]})
    assert list(baseline_last_week(df)) == [0.4, 0.9]


def test_ozellik_satiri_eksik_gecikmeleri_doldurur():
    idx = pd.date_range("2026-12-01 08:00", periods=3, freq="15min")
    rate = pd.Series([0.2, 0.3, 0.4], index=idx)
    row = features_for_now(rate, 50, idx[-1], 30)
    assert row["rate_now"].iloc[0] == pytest.approx(0.4)
    assert row["rate_60"].iloc[0] == pytest.approx(0.3)        # 60 dk öncesi yok → 15 dk önceki
    assert np.isnan(row["rate_week"].iloc[0])
