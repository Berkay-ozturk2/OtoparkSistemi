"""Konu 1 — Doluluk tahmin modelini eğitir ve iki basit yöntemle karşılaştırır.

Model: gradyan artırmalı ağaç (HistGradientBoostingRegressor), her ufuk için ayrı (15, 30, 60 dk).
Girdiler: saat, gün, hafta sonu, tatil, kapasite, son doluluk değerleri, geçen haftanın aynı saati.
Hedef: 15, 30 ve 60 dakika sonraki doluluk oranı.
Değerlendirme: test verisi her zaman eğitim verisinden SONRAKİ tarihlerden seçilir (rastgele bölme yok).
Karşılaştırma: "son değer" ve "geçen haftanın aynı saati".

Kullanım (proje kökünden; forecast-service sanal ortamı ya da scikit-learn + pandas yeterli):
    # 1) Hemen başlamak için: UCI Parking Birmingham (CC BY 4.0) — dataset.csv'yi indirin
    python analytics/egit_tahmin.py --birmingham indirilenler/dataset.csv
    # 2) Toplayıcı verisiyle (İSPARK / İzmir)
    python analytics/egit_tahmin.py --toplanan "analytics/veri/doluluk_*.csv" --kaynak-filtre ispark
    # 3) Backend'in kendi doluluk geçmişiyle (OccupancyObservations; demo verisi dâhil)
    python analytics/egit_tahmin.py --db backend/src/OtoparkSistemi.Api/otopark.db
    # Sentetik (test)
    python analytics/egit_tahmin.py --sentetik

Model forecast-service/models/ klasörüne kaydedilir; tahmin servisi yeniden başlatılınca kullanılır.
Rapor: analytics/cikti/tahmin_rapor.json ve tahmin_rapor.md
"""
from __future__ import annotations

import argparse
import glob
import json
import sqlite3
import sys
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import pandas as pd

KOK = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(KOK / "forecast-service"))

from app import synthetic  # noqa: E402
from app.features import regularize  # noqa: E402
from app.model import ForecastModel, train  # noqa: E402

Seriler = Dict[str, Tuple[pd.Series, float]]
TR_OFFSET = pd.Timedelta(hours=3)


def _seri_ekle(out: Seriler, kod: str, zamanlar, dolu, kapasite, en_az_gun: float) -> None:
    kap = float(pd.Series(kapasite).median())
    if kap <= 0:
        return
    oran = (pd.Series(list(dolu), dtype=float) / kap).clip(0, 1)
    seri = regularize(list(zamanlar), oran.tolist())
    gun = (seri.index.max() - seri.index.min()) / pd.Timedelta(days=1) if len(seri) else 0
    if gun < en_az_gun:
        print(f"  atlandı: {kod} ({gun:.1f} gün < {en_az_gun})")
        return
    out[kod] = (seri, kap)


def birmingham(yol: Path, en_az_gun: float) -> Seriler:
    """UCI Parking Birmingham: SystemCodeNumber, Capacity, Occupancy, LastUpdated (yerel saat)."""
    df = pd.read_csv(yol)
    df["LastUpdated"] = pd.to_datetime(df["LastUpdated"])
    out: Seriler = {}
    for kod, g in df.groupby("SystemCodeNumber"):
        g = g.sort_values("LastUpdated")
        _seri_ekle(out, f"BHM-{kod}", g["LastUpdated"], g["Occupancy"].clip(lower=0), g["Capacity"], en_az_gun)
    return out


def toplanan(desen: str, kaynak: Optional[str], en_az_gun: float) -> Seriler:
    """veri_topla.py çıktısı (zaman_utc → yerel saat UTC+3)."""
    dosyalar = sorted(glob.glob(desen))
    if not dosyalar:
        raise SystemExit(f"Dosya bulunamadı: {desen}")
    df = pd.concat([pd.read_csv(f) for f in dosyalar], ignore_index=True)
    if kaynak:
        df = df[df["kaynak"] == kaynak]
    df["zaman"] = pd.to_datetime(df["zaman_utc"], utc=True).dt.tz_convert(None) + TR_OFFSET
    out: Seriler = {}
    for (kay, oid), g in df.groupby(["kaynak", "otopark_id"]):
        g = g.sort_values("zaman")
        _seri_ekle(out, f"{kay}-{oid}", g["zaman"], g["dolu"], g["kapasite"], en_az_gun)
    return out


def veritabani(yol: Path, en_az_gun: float, ornek_haric: bool) -> Seriler:
    """Backend SQLite: OccupancyObservations (ObservedAt UTC) + ParkingLots."""
    con = sqlite3.connect(f"file:{yol}?mode=ro", uri=True)
    try:
        sql = ('SELECT l."Code" AS kod, o."ObservedAt" AS zaman, o."Capacity" AS kapasite, o."Occupied" AS dolu, '
               'o."IsSample" AS ornek FROM "OccupancyObservations" o JOIN "ParkingLots" l ON l."Id" = o."LotId"')
        df = pd.read_sql_query(sql, con)
    finally:
        con.close()
    if ornek_haric:
        df = df[df["ornek"] == 0]
    if df.empty:
        raise SystemExit("Veritabanında doluluk gözlemi yok. Backend'i çalıştırın ya da demo verisi üretin.")
    df["zaman"] = pd.to_datetime(df["zaman"], utc=True, format="mixed").dt.tz_convert(None) + TR_OFFSET
    out: Seriler = {}
    for kod, g in df.groupby("kod"):
        g = g.sort_values("zaman")
        _seri_ekle(out, kod, g["zaman"], g["dolu"], g["kapasite"], en_az_gun)
    return out


def rapor_md(meta: dict) -> str:
    satirlar = [
        f"# Doluluk tahmin modeli — {meta['dataSource']}",
        "",
        f"- Eğitim: {meta['trainedAt']} · sürüm {meta['version']} · scikit-learn {meta['sklearnVersion']}",
        f"- Otopark: {len(meta['lots'])} · satır: {meta['rows']} · bölme: {meta['split']}",
        f"- Test dönemi: {meta['testFrom']} → {meta['testTo']}",
        "",
        "| Ufuk | MAE model | MAE son değer | MAE geçen hafta | MAE model (araç) | %80 aralık kapsaması | İki yöntemi de geçiyor mu |",
        "|---|---|---|---|---|---|---|",
    ]
    for h, m in meta["metrics"].items():
        satirlar.append(
            f"| {h} dk | {m['maeModel']:.4f} | {m['maeLastValue']:.4f} | {m['maeLastWeek']:.4f} | "
            f"{m['maeModelVehicles']:.2f} | %{m['intervalCoverage'] * 100:.0f} | {'evet' if m['beatsBothBaselines'] else 'HAYIR'} |")
    satirlar += ["", "MAE oran cinsindendir (0–1). Başarı ölçütü: 30 dk tahminde MAE iki basit yöntemden de düşük."]
    return "\n".join(satirlar)


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description="Doluluk tahmin modeli eğitimi")
    ap.add_argument("--birmingham", type=Path)
    ap.add_argument("--toplanan", help='veri_topla.py CSV deseni, ör. "analytics/veri/doluluk_*.csv"')
    ap.add_argument("--kaynak-filtre", choices=["ispark", "izmir"])
    ap.add_argument("--db", type=Path, help="backend SQLite veritabanı")
    ap.add_argument("--ornek-haric", action="store_true", help="--db ile: demo (örnek) gözlemleri kullanma")
    ap.add_argument("--sentetik", action="store_true")
    ap.add_argument("--en-az-gun", type=float, default=14.0, help="bir otoparkın en az kaç günlük verisi olmalı")
    ap.add_argument("--test-orani", type=float, default=0.2)
    ap.add_argument("--model-dizini", type=Path, default=KOK / "forecast-service" / "models")
    ap.add_argument("--cikti", type=Path, default=KOK / "analytics" / "cikti")
    ap.add_argument("--kaydetme", action="store_true", help="yalnızca değerlendir, modeli kaydetme")
    a = ap.parse_args(argv)

    seriler: Seriler = {}
    kaynaklar = []
    if a.birmingham:
        seriler.update(birmingham(a.birmingham, a.en_az_gun)); kaynaklar.append("UCI Parking Birmingham")
    if a.toplanan:
        seriler.update(toplanan(a.toplanan, a.kaynak_filtre, a.en_az_gun)); kaynaklar.append(f"toplayıcı ({a.kaynak_filtre or 'tümü'})")
    if a.db:
        seriler.update(veritabani(a.db, a.en_az_gun, a.ornek_haric))
        kaynaklar.append("backend doluluk geçmişi" + (" (örnek hariç)" if a.ornek_haric else " (örnek veri dâhil)"))
    if a.sentetik:
        seriler.update(synthetic.generate()); kaynaklar.append("sentetik")
    if not seriler:
        ap.error("En az bir veri kaynağı verin (--birmingham, --toplanan, --db, --sentetik).")

    kaynak_adi = " + ".join(kaynaklar)
    if kaynaklar == ["sentetik"]:
        kaynak_adi = "sentetik"
    print(f"Eğitim verisi: {kaynak_adi} — {len(seriler)} otopark")
    model: ForecastModel = train(seriler, data_source=kaynak_adi, test_fraction=a.test_orani)

    a.cikti.mkdir(parents=True, exist_ok=True)
    (a.cikti / "tahmin_rapor.json").write_text(json.dumps(model.meta, ensure_ascii=False, indent=2), encoding="utf-8")
    md = rapor_md(model.meta)
    (a.cikti / "tahmin_rapor.md").write_text(md, encoding="utf-8")
    print()
    print(md)
    if not a.kaydetme:
        model.save(a.model_dizini)
        print(f"\nModel kaydedildi: {a.model_dizini} — tahmin servisini yeniden başlatın.")
    m30 = model.meta["metrics"]["30"]
    if not m30["beatsBothBaselines"]:
        print("\nUYARI: 30 dk tahminde model iki basit yöntemden birini geçemedi. Raporda belirtin; daha çok veri toplayın.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
