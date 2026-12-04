"""Konu 1 — Açık veri doluluk toplayıcı.

İSPARK ve İzmir otopark servislerini belirli aralıklarla (varsayılan 15 dk) okuyup her otoparkın
kaynak, kimlik, ad, zaman, kapasite ve boş sayısını CSV'ye ekler. Canlı servisler geçmiş vermediği
için toplayıcının sürekli açık bir bilgisayarda ilk haftadan itibaren çalışması gerekir.

Kullanım (proje kökünden):
    python analytics/veri_topla.py                       # İSPARK + İzmir, 15 dk'da bir, sürekli
    python analytics/veri_topla.py --bir-kez --ham-kaydet # tek okuma + ham JSON örneği (alan adlarını doğrulamak için)
    python analytics/veri_topla.py --kaynak ispark --aralik 10

Çıktı: analytics/veri/doluluk_YYYY-MM.csv (aylık dosya, başlıklı)
    zaman_utc, kaynak, otopark_id, otopark_adi, kapasite, bos, dolu, enlem, boylam

Notlar
- Alan adları üçüncü taraf örneklerden alınmıştır; servis farklı ad döndürürse betik bulunan
  anahtarları yazdırır. `--ham-kaydet` ile ilk yanıtı saklayıp eşlemeyi doğrulayın.
- Lisans: İBB Açık Veri Lisansı, İzmir Açık Veri Lisansı (CC BY 4.0). Kaynak README'de belirtilir.
- Bu veride plaka veya kişisel veri yoktur; yalnızca otopark düzeyinde sayılar.
"""
from __future__ import annotations

import argparse
import csv
import json
import logging
import sys
import time
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional

import requests

log = logging.getLogger("veri_topla")

KAYNAKLAR = {
    "ispark": "https://api.ibb.gov.tr/ispark/Park",
    "izmir": "https://openapi.izmir.bel.tr/api/ibb/izum/otoparklar",
}

# Aday alan adları (büyük/küçük harf duyarsız). İlk eşleşen kullanılır.
ALANLAR: Dict[str, List[str]] = {
    "id": ["parkid", "park_id", "id", "otoparkid", "otopark_id", "kod", "code"],
    "ad": ["parkname", "parkadi", "park_adi", "adi", "ad", "name", "otoparkadi", "otopark_adi", "isim"],
    "kapasite": ["capacity", "kapasite", "toplamkapasite", "toplam_kapasite", "totalcapacity", "total"],
    "bos": ["emptycapacity", "empty_capacity", "boskapasite", "bos_kapasite", "bos", "bosadet", "bos_adet",
            "available", "free", "emptyspace"],
    "dolu": ["occupied", "dolu", "doluadet", "dolu_adet", "fullcapacity", "doluluk"],
    "enlem": ["lat", "latitude", "enlem", "y"],
    "boylam": ["lng", "lon", "longitude", "boylam", "x"],
}

BASLIK = ["zaman_utc", "kaynak", "otopark_id", "otopark_adi", "kapasite", "bos", "dolu", "enlem", "boylam"]


@dataclass
class Kayit:
    zaman_utc: str
    kaynak: str
    otopark_id: str
    otopark_adi: str
    kapasite: int
    bos: int
    dolu: int
    enlem: Optional[float]
    boylam: Optional[float]

    def satir(self) -> List[Any]:
        return [self.zaman_utc, self.kaynak, self.otopark_id, self.otopark_adi, self.kapasite, self.bos,
                self.dolu, "" if self.enlem is None else self.enlem, "" if self.boylam is None else self.boylam]


def _liste_bul(veri: Any) -> List[dict]:
    """Yanıt içinde sözlüklerden oluşan ilk listeyi bulur (liste doğrudan ya da bir anahtarın altında olabilir)."""
    if isinstance(veri, list) and (not veri or isinstance(veri[0], dict)):
        return veri
    if isinstance(veri, dict):
        for v in veri.values():
            bulunan = _liste_bul(v)
            if bulunan:
                return bulunan
    return []


def _al(kayit: dict, alan: str) -> Any:
    kucuk = {str(k).lower(): v for k, v in kayit.items()}
    for aday in ALANLAR[alan]:
        if aday in kucuk and kucuk[aday] not in (None, ""):
            return kucuk[aday]
    return None


def _sayi(v: Any) -> Optional[float]:
    if v is None:
        return None
    try:
        return float(str(v).replace(",", "."))
    except ValueError:
        return None


def donustur(kaynak: str, ham: Any, zaman: datetime) -> tuple[List[Kayit], List[str]]:
    """Ham yanıtı kayıtlara çevirir. (kayıtlar, eşleşmeyen örnek anahtarlar)"""
    liste = _liste_bul(ham)
    kayitlar: List[Kayit] = []
    eslesmeyen: List[str] = []
    for r in liste:
        oid, ad = _al(r, "id"), _al(r, "ad")
        kap, bos, dolu = _sayi(_al(r, "kapasite")), _sayi(_al(r, "bos")), _sayi(_al(r, "dolu"))
        if kap is None and bos is not None and dolu is not None:
            kap = bos + dolu
        if bos is None and kap is not None and dolu is not None:
            bos = kap - dolu
        if oid is None or kap is None or bos is None or kap <= 0:
            if not eslesmeyen:
                eslesmeyen = sorted(map(str, r.keys()))
            continue
        bos = max(0.0, min(bos, kap))
        kayitlar.append(Kayit(
            zaman_utc=zaman.strftime("%Y-%m-%dT%H:%M:%SZ"), kaynak=kaynak, otopark_id=str(oid),
            otopark_adi=str(ad or oid), kapasite=int(round(kap)), bos=int(round(bos)),
            dolu=int(round(kap - bos)), enlem=_sayi(_al(r, "enlem")), boylam=_sayi(_al(r, "boylam")),
        ))
    return kayitlar, eslesmeyen


def oku(kaynak: str, zaman_asimi: float = 20.0) -> Any:
    yanit = requests.get(KAYNAKLAR[kaynak], timeout=zaman_asimi, headers={"Accept": "application/json"})
    yanit.raise_for_status()
    return yanit.json()


def yaz(kayitlar: Iterable[Kayit], dizin: Path, zaman: datetime) -> Path:
    dizin.mkdir(parents=True, exist_ok=True)
    yol = dizin / f"doluluk_{zaman:%Y-%m}.csv"
    yeni = not yol.exists()
    with yol.open("a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if yeni:
            w.writerow(BASLIK)
        for k in kayitlar:
            w.writerow(k.satir())
    return yol


def tur(kaynaklar: List[str], dizin: Path, ham_kaydet: bool) -> int:
    """Bir okuma turu. Yazılan kayıt sayısını döner."""
    zaman = datetime.now(timezone.utc).replace(microsecond=0)
    toplam = 0
    for kaynak in kaynaklar:
        try:
            ham = oku(kaynak)
        except (requests.RequestException, ValueError) as exc:
            log.warning("%s okunamadı: %s", kaynak, exc)
            continue
        if ham_kaydet:
            ornek = dizin / f"ham_{kaynak}_{zaman:%Y%m%d_%H%M}.json"
            dizin.mkdir(parents=True, exist_ok=True)
            ornek.write_text(json.dumps(ham, ensure_ascii=False, indent=1)[:200_000], encoding="utf-8")
            log.info("Ham yanıt kaydedildi: %s", ornek)
        kayitlar, eslesmeyen = donustur(kaynak, ham, zaman)
        if not kayitlar:
            log.warning("%s: kayıt çıkarılamadı. Yanıttaki örnek anahtarlar: %s — ALANLAR eşlemesini güncelleyin.",
                        kaynak, eslesmeyen or "(liste bulunamadı)")
            continue
        if eslesmeyen:
            log.info("%s: bazı kayıtlar atlandı; örnek anahtarlar: %s", kaynak, eslesmeyen)
        yol = yaz(kayitlar, dizin, zaman)
        log.info("%s: %d otopark yazıldı → %s", kaynak, len(kayitlar), yol.name)
        toplam += len(kayitlar)
    return toplam


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description="İSPARK / İzmir otopark doluluk toplayıcı")
    ap.add_argument("--kaynak", nargs="+", choices=sorted(KAYNAKLAR), default=sorted(KAYNAKLAR))
    ap.add_argument("--aralik", type=float, default=15.0, help="dakika (varsayılan 15)")
    ap.add_argument("--cikti", type=Path, default=Path(__file__).resolve().parent / "veri")
    ap.add_argument("--bir-kez", action="store_true", help="tek tur okuyup çık")
    ap.add_argument("--ham-kaydet", action="store_true", help="ham JSON yanıtını da kaydet (alan doğrulama)")
    a = ap.parse_args(argv)
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)-7s %(message)s")

    if a.bir_kez:
        return 0 if tur(a.kaynak, a.cikti, a.ham_kaydet) > 0 else 1

    aralik = max(1.0, a.aralik) * 60
    son_basari = time.monotonic()
    log.info("Toplayıcı başladı: %s, %.0f dk aralık, çıktı %s (durdurmak için Ctrl+C)", ", ".join(a.kaynak), a.aralik, a.cikti)
    try:
        while True:
            basla = time.monotonic()
            if tur(a.kaynak, a.cikti, a.ham_kaydet and son_basari == basla) > 0:
                son_basari = time.monotonic()
            elif time.monotonic() - son_basari > 2 * aralik:
                # Eksik kayıt uyarısı: veride boşluk oluşuyor
                log.error("EKSİK KAYIT: %.0f dakikadır başarılı okuma yok. Ağ bağlantısını ve servisleri kontrol edin.",
                          (time.monotonic() - son_basari) / 60)
            time.sleep(max(1.0, aralik - (time.monotonic() - basla)))
    except KeyboardInterrupt:
        log.info("Toplayıcı durduruldu.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
