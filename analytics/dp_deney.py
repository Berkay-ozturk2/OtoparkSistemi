"""Konu 3 - Diferansiyel mahremiyet deneyi: epsilon - hata ve tahmin modeline etkisi.

Yayımlanan veri: otopark başına saatlik giriş sayısı (Türkiye saati).
Korunan birim: bir aracın bir gündeki tüm girişleri (araç-gün).
Katkı sınırı: bir plaka günde en çok k giriş sayılır (tüm otoparklar toplamı) -> L1 duyarlılık = k.
Gürültü: her (otopark, gün, saat) hücresine ayrık Laplace, ölçek b = k / epsilon.

Bu betik backend'in (DpReleaseService) yaptığı yayını, verilen epsilon ve k değerleri için tekrar tekrar
üretir ve şunları ölçer:
  1. Gürültü hatası  : MAE / RMSE (gürültülü - sınırlı gerçek sayım), hücre başına
  2. Toplam hata     : MAE (gürültülü - sınırsız gerçek sayım) -> katkı sınırının yanlılığı + gürültü
  3. Tahmin etkisi   : "geçen haftanın aynı saati" tahmini gürültülü geçmişle yapılınca son haftadaki MAE artışı
  4. Hız             : hücre başına örnekleme süresi

Kullanım (proje kökünden):
  python analytics/dp_deney.py --sentetik                      # sahte veriyle (DemoDataService benzeri)
  python analytics/dp_deney.py --db backend/src/OtoparkSistemi.Api/otopark.db
  python analytics/dp_deney.py --csv oturumlar.csv             # sütunlar: plate, lot, entry_time_utc

Gürültü OpenDP ile üretilir (pip install opendp). OpenDP kurulu değilse aynı dağılımı veren yedek
örnekleyici kullanılır ve çıktıda bu açıkça belirtilir; rapordaki sonuçlar OpenDP ile üretilmelidir.

Gerçek plaka kullanmayın: --sentetik ya da DemoDataService ile üretilmiş sahte oturumlar yeterlidir.
"""
from __future__ import annotations

import argparse
import json
import math
import secrets
import sqlite3
import sys
import time
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import Callable, Dict, List, Optional, Sequence

import numpy as np
import pandas as pd

TR_OFFSET = pd.Timedelta(hours=3)  # Türkiye 2016'dan beri sabit UTC+3
VARSAYILAN_EPSILONLAR = (0.1, 0.5, 1.0, 2.0, 5.0)
VARSAYILAN_KLER = (1, 2, 3, 5)


# ----------------------------------------------------------------------------------------------
# Veri
# ----------------------------------------------------------------------------------------------
def sentetik_oturumlar(gun: int = 56, tohum: int = 7) -> pd.DataFrame:
    """DemoDataService'e benzer sahte oturumlar: sabah/akşam pikleri, hafta sonu düşüşü, düzenli araçlar."""
    rng = np.random.default_rng(tohum)
    saat_agirlik = np.array([0, 0, 0, 0, 0, 1, 2, 6, 12, 12, 6, 5, 6, 6, 5, 5, 6, 11, 12, 9, 5, 3, 2, 1], dtype=float)
    saat_agirlik /= saat_agirlik.sum()
    otoparklar = {"GAZI": 28, "MERKEZ": 60, "AVM": 80, "HASTANE": 45}
    harfler = list("ABCDEFGHJKLMNPRSTUVYZ")

    def plaka() -> str:
        il = rng.integers(1, 82)
        n = rng.integers(1, 4)
        h = "".join(rng.choice(harfler, n))
        r = {1: 4, 2: 4, 3: 3}[int(n)]
        return f"{il:02d}{h}{rng.integers(10 ** (r - 1), 10 ** r)}"

    duzenli = {lot: [plaka() for _ in range(10)] for lot in otoparklar}
    baslangic = pd.Timestamp("2026-10-01")
    satirlar = []
    for g in range(gun):
        gun_tr = baslangic + pd.Timedelta(days=g)
        hafta_sonu = gun_tr.dayofweek >= 5
        for lot, kapasite in otoparklar.items():
            olcek = min(max(0.5, kapasite / 28), 3.0)
            adet = int(rng.integers(25, 46) * olcek * (0.6 if hafta_sonu else 1.0))
            for _ in range(adet):
                saat = rng.choice(24, p=saat_agirlik)
                dakika = int(rng.integers(0, 60))
                yerel = gun_tr + pd.Timedelta(hours=int(saat), minutes=dakika)
                p = duzenli[lot][rng.integers(0, 10)] if rng.random() < 0.25 else plaka()
                satirlar.append((p, lot, yerel - TR_OFFSET))
    return pd.DataFrame(satirlar, columns=["plate", "lot", "entry_time_utc"])


def db_oturumlari(yol: Path) -> pd.DataFrame:
    """SQLite otopark.db'den oturumları okur (plaka yalnızca bellekte gruplama için kullanılır, yazılmaz)."""
    con = sqlite3.connect(f"file:{yol}?mode=ro", uri=True)
    try:
        df = pd.read_sql_query(
            'SELECT s."Plate" AS plate, l."Code" AS lot, s."EntryTime" AS entry_time_utc '
            'FROM "ParkingSessions" s JOIN "ParkingLots" l ON l."Id" = s."LotId"',
            con,
        )
    finally:
        con.close()
    df["entry_time_utc"] = pd.to_datetime(df["entry_time_utc"], utc=True, format="mixed").dt.tz_convert(None)
    return df


def csv_oturumlari(yol: Path) -> pd.DataFrame:
    df = pd.read_csv(yol)
    eksik = {"plate", "lot", "entry_time_utc"} - set(df.columns)
    if eksik:
        raise SystemExit(f"CSV'de eksik sütun: {', '.join(sorted(eksik))}")
    df["entry_time_utc"] = pd.to_datetime(df["entry_time_utc"], utc=True).dt.tz_convert(None)
    return df


def hazirla(df: pd.DataFrame) -> pd.DataFrame:
    """Yerel gün/saat ve günlük giriş sırası (backend'deki DailyEntryRank ile aynı tanım)."""
    df = df.copy()
    yerel = df["entry_time_utc"] + TR_OFFSET
    df["gun"] = yerel.dt.normalize()
    df["saat"] = yerel.dt.hour
    df = df.sort_values(["entry_time_utc"]).reset_index(drop=True)
    df["sira"] = df.groupby(["plate", "gun"]).cumcount() + 1
    # Tamamlanmamış son günü at (backend de yalnız biten günleri yayımlar)
    son_gun = df["gun"].max()
    return df[df["gun"] < son_gun] if df["gun"].nunique() > 1 else df


def sayim_kupu(df: pd.DataFrame, k: Optional[int], otoparklar: Sequence[str], gunler: Sequence[pd.Timestamp]) -> np.ndarray:
    """[otopark, gün, saat] gerçek sayımlar. k verilirse yalnız sıra <= k girişler sayılır."""
    if k is not None:
        df = df[df["sira"] <= k]
    tablo = df.groupby(["lot", "gun", "saat"]).size()
    kup = np.zeros((len(otoparklar), len(gunler), 24), dtype=np.int64)
    li = {l: i for i, l in enumerate(otoparklar)}
    gi = {g: i for i, g in enumerate(gunler)}
    for (lot, gun, saat), n in tablo.items():
        if lot in li and gun in gi:
            kup[li[lot], gi[gun], int(saat)] = n
    return kup


# ----------------------------------------------------------------------------------------------
# Gürültü
# ----------------------------------------------------------------------------------------------
@dataclass
class GurultuKaynagi:
    ad: str
    uret: Callable[[np.ndarray, float], np.ndarray]  # (tamsayı dizi, ölçek) -> gürültülü dizi


def opendp_kaynagi(k: int) -> Optional[GurultuKaynagi]:
    try:
        import opendp.prelude as dp  # type: ignore
    except ImportError:
        return None
    dp.enable_features("contrib")
    onbellek: Dict[float, object] = {}

    def uret(dizi: np.ndarray, olcek: float) -> np.ndarray:
        meas = onbellek.get(olcek)
        if meas is None:
            alan = dp.vector_domain(dp.atom_domain(T=int))
            meas = (alan, dp.l1_distance(T=int)) >> dp.m.then_laplace(scale=olcek)
            # Kontrol: k duyarlılığında harcanan epsilon = k / ölçek
            harcanan = meas.map(d_in=k)
            if not math.isclose(harcanan, k / olcek, rel_tol=1e-6):
                raise RuntimeError(f"OpenDP epsilon beklenenden farklı: {harcanan} != {k / olcek}")
            onbellek[olcek] = meas
        sonuc = meas([int(x) for x in dizi.ravel()])  # type: ignore[operator]
        return np.asarray(sonuc, dtype=np.int64).reshape(dizi.shape)

    try:
        uret(np.zeros(3, dtype=np.int64), 2.0)
    except Exception as exc:  # OpenDP sürüm farkı vb.
        print(f"UYARI: OpenDP kullanılamadı ({exc}); yedek örnekleyiciye geçiliyor.", file=sys.stderr)
        return None
    return GurultuKaynagi("OpenDP (then_laplace, tamsayı alan = ayrık Laplace)", uret)


def yedek_kaynak() -> GurultuKaynagi:
    """Ayrık Laplace = iki geometrik değişkenin farkı. Yalnızca OpenDP yoksa deney için."""
    rng = np.random.default_rng(secrets.randbits(128))

    def uret(dizi: np.ndarray, olcek: float) -> np.ndarray:
        p = 1.0 - math.exp(-1.0 / olcek)
        g1 = rng.geometric(p, size=dizi.shape) - 1
        g2 = rng.geometric(p, size=dizi.shape) - 1
        return dizi + (g1 - g2)

    return GurultuKaynagi("Yedek (numpy, iki geometrik farkı) - rapor için OpenDP ile tekrarlayın", uret)


def beklenen_mae(olcek: float) -> float:
    q = math.exp(-1.0 / olcek)
    return 2 * q / (1 - q * q)


# ----------------------------------------------------------------------------------------------
# Deney
# ----------------------------------------------------------------------------------------------
def gecen_hafta_tahmini(kup: np.ndarray, test_gun: int) -> tuple[np.ndarray, np.ndarray]:
    """Son test_gun gün için tahmin = 7 gün önceki aynı saat. (tahmin, gerçek indeks dilimi)"""
    gun = kup.shape[1]
    hedef = slice(gun - test_gun, gun)
    kaynak = slice(gun - test_gun - 7, gun - 7)
    return kup[:, kaynak, :], hedef


def donem_hatasi(gurultulu_gunluk: np.ndarray, gercek_gunluk: np.ndarray, uzunluk: int) -> float:
    """[otopark, gün] günlük toplamlardan ardışık `uzunluk` günlük dönem toplamlarının ortalama göreli hatası."""
    donem = gercek_gunluk.shape[1] // uzunluk
    if donem == 0:
        return float("nan")
    kes = donem * uzunluk
    g = gurultulu_gunluk[:, :kes].reshape(gurultulu_gunluk.shape[0], donem, uzunluk).sum(axis=2)
    t = gercek_gunluk[:, :kes].reshape(gercek_gunluk.shape[0], donem, uzunluk).sum(axis=2)
    return float(np.mean(np.abs(g - t) / np.maximum(t, 1)))


@dataclass
class Sonuc:
    epsilon: float
    k: int
    olcek: float
    gurultu_mae: float
    gurultu_rmse: float
    beklenen_mae: float
    toplam_mae: float
    sinir_yanliligi_mae: float
    atilan_giris_orani: float
    gunluk_toplam_goreli_hata: float
    haftalik_toplam_goreli_hata: float
    dort_haftalik_toplam_goreli_hata: float
    tahmin_mae_temiz: float
    tahmin_mae_gurultulu: float
    tahmin_mae_artis_yuzde: float
    hucre_basi_mikrosaniye: float


def deney(df: pd.DataFrame, epsilonlar: Sequence[float], kler: Sequence[int], tekrar: int,
          kaynak_sec: Callable[[int], GurultuKaynagi]) -> tuple[List[Sonuc], str]:
    otoparklar = sorted(df["lot"].unique())
    gunler = sorted(df["gun"].unique())
    if len(gunler) < 15:
        print("UYARI: tahmin deneyi için en az 15 günlük veri önerilir.", file=sys.stderr)
    test_gun = 7 if len(gunler) >= 15 else max(1, len(gunler) - 8)
    sinirsiz = sayim_kupu(df, None, otoparklar, gunler)
    sonuclar: List[Sonuc] = []
    kaynak_adi = ""

    for k in kler:
        kaynak = kaynak_sec(k)
        kaynak_adi = kaynak.ad
        sinirli = sayim_kupu(df, k, otoparklar, gunler)
        yanlilik = float(np.mean(np.abs(sinirli - sinirsiz)))
        atilan = float(1 - sinirli.sum() / max(1, sinirsiz.sum()))
        temiz_tahmin, hedef = gecen_hafta_tahmini(sinirli, test_gun)
        gercek_hedef = sinirsiz[:, hedef, :]
        tahmin_temiz = float(np.mean(np.abs(temiz_tahmin - gercek_hedef))) if gercek_hedef.size else float("nan")

        for eps in epsilonlar:
            olcek = k / eps
            mae, rmse, toplam, gunluk, haftalik, aylik, tahmin, sure = [], [], [], [], [], [], [], []
            for _ in range(tekrar):
                t0 = time.perf_counter()
                gurultulu = kaynak.uret(sinirli, olcek)
                sure.append((time.perf_counter() - t0) / sinirli.size * 1e6)
                fark = gurultulu - sinirli
                mae.append(np.mean(np.abs(fark)))
                rmse.append(math.sqrt(np.mean(fark.astype(float) ** 2)))
                toplam.append(np.mean(np.abs(gurultulu - sinirsiz)))
                gt = sinirsiz.sum(axis=2).astype(float)
                gg = gurultulu.sum(axis=2).astype(float)
                gunluk.append(float(np.mean(np.abs(gg - gt) / np.maximum(gt, 1))))
                haftalik.append(donem_hatasi(gg, gt, 7))
                aylik.append(donem_hatasi(gg, gt, 28))
                g_tahmin, _ = gecen_hafta_tahmini(np.maximum(gurultulu, 0), test_gun)
                tahmin.append(np.mean(np.abs(g_tahmin - gercek_hedef)) if gercek_hedef.size else float("nan"))
            t_g = float(np.mean(tahmin))
            sonuclar.append(Sonuc(
                epsilon=eps, k=k, olcek=olcek,
                gurultu_mae=float(np.mean(mae)), gurultu_rmse=float(np.mean(rmse)),
                beklenen_mae=beklenen_mae(olcek),
                toplam_mae=float(np.mean(toplam)), sinir_yanliligi_mae=yanlilik, atilan_giris_orani=atilan,
                gunluk_toplam_goreli_hata=float(np.mean(gunluk)),
                haftalik_toplam_goreli_hata=float(np.mean(haftalik)),
                dort_haftalik_toplam_goreli_hata=float(np.mean(aylik)),
                tahmin_mae_temiz=tahmin_temiz, tahmin_mae_gurultulu=t_g,
                tahmin_mae_artis_yuzde=(t_g / tahmin_temiz - 1) * 100 if tahmin_temiz > 0 else float("nan"),
                hucre_basi_mikrosaniye=float(np.median(sure)),
            ))
    return sonuclar, kaynak_adi


def ciz(sonuclar: List[Sonuc], k_secili: int, cikti: Path) -> Optional[Path]:
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
    except ImportError:
        print("matplotlib yok; grafik atlandı.", file=sys.stderr)
        return None
    s = [r for r in sonuclar if r.k == k_secili]
    eps = [r.epsilon for r in s]
    fig, eksen = plt.subplots(1, 2, figsize=(11, 4.2))
    eksen[0].plot(eps, [r.gurultu_mae for r in s], "o-", label="Ölçülen MAE (gürültü)")
    eksen[0].plot(eps, [r.beklenen_mae for r in s], "--", label="Kuramsal MAE")
    eksen[0].plot(eps, [r.toplam_mae for r in s], "s-", label="Toplam MAE (sınır yanlılığı + gürültü)")
    eksen[0].set_xscale("log")
    eksen[0].set_xlabel("ε (log ölçek)")
    eksen[0].set_ylabel("Hücre başına mutlak hata (araç / saat)")
    eksen[0].set_title(f"ε – hata (k = {k_secili})")
    eksen[0].grid(True, which="both", alpha=0.3)
    eksen[0].legend(fontsize=8)

    eksen[1].plot(eps, [r.tahmin_mae_gurultulu for r in s], "o-", label="Gürültülü geçmişle")
    eksen[1].axhline(s[0].tahmin_mae_temiz, color="gray", ls="--", label="Gürültüsüz geçmişle")
    eksen[1].set_xscale("log")
    eksen[1].set_xlabel("ε (log ölçek)")
    eksen[1].set_ylabel("Tahmin MAE (araç / saat)")
    eksen[1].set_title("Tahmin etkisi: 'geçen haftanın aynı saati'")
    eksen[1].grid(True, which="both", alpha=0.3)
    eksen[1].legend(fontsize=8)
    for e in eksen:
        e.set_xticks(eps)
        e.set_xticklabels([f"{x:g}" for x in eps])
        e.minorticks_off()
    fig.tight_layout()
    yol = cikti / "dp_epsilon_hata.png"
    fig.savefig(yol, dpi=140)
    plt.close(fig)
    return yol


def markdown_tablo(sonuclar: List[Sonuc], k: int) -> str:
    satir = ["| ε | ölçek b | MAE (ölçülen) | MAE (kuramsal) | toplam MAE | günlük toplam göreli hata | tahmin MAE artışı |",
             "|---|---|---|---|---|---|---|"]
    for r in (x for x in sonuclar if x.k == k):
        satir.append(f"| {r.epsilon:g} | {r.olcek:.2f} | {r.gurultu_mae:.2f} | {r.beklenen_mae:.2f} | {r.toplam_mae:.2f} | "
                     f"%{r.gunluk_toplam_goreli_hata * 100:.1f} | %{r.tahmin_mae_artis_yuzde:.1f} |")
    return "\n".join(satir)


def main(argv: Optional[Sequence[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    kaynak = ap.add_mutually_exclusive_group(required=True)
    kaynak.add_argument("--sentetik", action="store_true", help="sahte oturumlar üret")
    kaynak.add_argument("--db", type=Path, help="SQLite otopark.db yolu (salt okunur açılır)")
    kaynak.add_argument("--csv", type=Path, help="plate, lot, entry_time_utc sütunlu CSV")
    ap.add_argument("--epsilon", type=float, nargs="+", default=list(VARSAYILAN_EPSILONLAR))
    ap.add_argument("--k", type=int, nargs="+", default=list(VARSAYILAN_KLER))
    ap.add_argument("--k-secili", type=int, default=2, help="grafikte ve tabloda gösterilecek k")
    ap.add_argument("--tekrar", type=int, default=30, help="her (ε, k) için tekrar sayısı")
    ap.add_argument("--cikti", type=Path, default=Path(__file__).resolve().parent / "cikti")
    ap.add_argument("--opendp-zorunlu", action="store_true", help="OpenDP yoksa yedeğe geçme, hata ver")
    a = ap.parse_args(argv)

    if a.sentetik:
        ham = sentetik_oturumlar()
    elif a.db:
        ham = db_oturumlari(a.db)
    else:
        ham = csv_oturumlari(a.csv)
    if ham.empty:
        print("Oturum bulunamadı. Yönetici panelinden demo verisi üretin veya --sentetik kullanın.", file=sys.stderr)
        return 1
    df = hazirla(ham)

    def kaynak_sec(k: int) -> GurultuKaynagi:
        g = opendp_kaynagi(k)
        if g is None:
            if a.opendp_zorunlu:
                raise SystemExit("OpenDP gerekli: pip install opendp")
            return yedek_kaynak()
        return g

    sonuclar, kaynak_adi = deney(df, a.epsilon, a.k, a.tekrar, kaynak_sec)
    a.cikti.mkdir(parents=True, exist_ok=True)
    pd.DataFrame([asdict(r) for r in sonuclar]).to_csv(a.cikti / "dp_epsilon_hata.csv", index=False)
    grafik = ciz(sonuclar, a.k_secili, a.cikti)
    ozet = {
        "gurultu_kaynagi": kaynak_adi,
        "veri": "sentetik" if a.sentetik else str(a.db or a.csv),
        "gun_sayisi": int(df["gun"].nunique()),
        "otopark_sayisi": int(df["lot"].nunique()),
        "giris_sayisi": int(len(df)),
        "gunde_k_ustu_giris_orani": float((df["sira"] > a.k_secili).mean()),
        "tekrar": a.tekrar,
        "sonuclar": [asdict(r) for r in sonuclar],
    }
    (a.cikti / "dp_ozet.json").write_text(json.dumps(ozet, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"Gürültü kaynağı : {kaynak_adi}")
    print(f"Veri            : {ozet['veri']} — {ozet['gun_sayisi']} gün, {ozet['otopark_sayisi']} otopark, {ozet['giris_sayisi']} giriş")
    print(f"k={a.k_secili} üstü giriş oranı: %{ozet['gunde_k_ustu_giris_orani'] * 100:.2f}")
    print()
    print(markdown_tablo(sonuclar, a.k_secili))
    print()
    print("k karşılaştırması (ε = 1):")
    for r in (x for x in sonuclar if math.isclose(x.epsilon, 1.0)):
        print(f"  k={r.k}: atılan giriş %{r.atilan_giris_orani * 100:.1f}, gürültü MAE {r.gurultu_mae:.2f}, "
              f"sınır yanlılığı {r.sinir_yanliligi_mae:.3f}, toplam MAE {r.toplam_mae:.2f}, "
              f"göreli hata günlük %{r.gunluk_toplam_goreli_hata * 100:.1f} / haftalık %{r.haftalik_toplam_goreli_hata * 100:.1f}"
              f" / 4 haftalık %{r.dort_haftalik_toplam_goreli_hata * 100:.1f}")
    print()
    print(f"Çıktılar: {a.cikti}" + (f" (grafik: {grafik.name})" if grafik else ""))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
