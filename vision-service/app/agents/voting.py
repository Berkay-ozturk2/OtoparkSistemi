"""Giriş/çıkış kamerası için çok kareli oylama ve tekrar önleme.

PlakaTanimaSistemi'ndeki PlakaTakipci kullanılır (app/pipeline/plaka_okuyucu.py):
  * Her karedeki plakalar kutu örtüşmesiyle izlere bağlanır (aynı karede birden çok araç olabilir).
  * İz içindeki okumalar KARAKTER-KONUM bazında, karakter güveniyle ağırlıklı oylanır;
    kenardaki karakteri düşmüş kısa okumalar hizalanarak oylamaya katılır.
  * Plaka ancak en az `min_reads` geçerli okuma toplanmışsa ve her karakter konumunda uzlaşma
    oranı >= `min_agreement` ise ONAYLANIR (5.12.2026 testi: 0.75 ile yanlış onay 18 -> 5).
  * Okumalar uzunlukta çelişiyorsa ya da çoğu "kesik şüpheli" ise iki katı okuma beklenir.
  * Onaylanan plaka `cooldown_seconds` boyunca, ona 1 karakter uzaklıktaki okuma ise
    `similar_cooldown_seconds` boyunca tekrar gönderilmez.
Yalnızca Türk plaka biçimine uyan okumalar onaylanır (formatValid=true).
"""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any, List, Sequence

from app.pipeline.plaka_okuyucu import PlakaTakipci


@dataclass
class VoteResult:
    plate: str
    valid: bool
    confidence: float
    votes: int
    total: int
    crop: Any = None
    raw_text: str = ""


class PlateTracker:
    def __init__(self, min_reads: int = 4, min_agreement: float = 0.75, track_timeout: float = 4.0,
                 cooldown_seconds: float = 30.0, similar_cooldown_seconds: float = 30.0):
        self.min_reads = max(1, int(min_reads))
        self.min_agreement = float(min_agreement)
        self._tracker = PlakaTakipci(min_okuma=self.min_reads, min_uzlasma=self.min_agreement,
                                     iz_zaman_asimi=track_timeout, tekrar_kayit_suresi=cooldown_seconds,
                                     benzer_kayit_suresi=min(similar_cooldown_seconds, cooldown_seconds))

    # ------------------------------------------------------------------
    @property
    def tracks(self):
        """Etkin plaka izleri (PlakaIzi): kutu, sonuc=(metin, uzlaşma, oy), kaydedildi, son_gorulme."""
        return self._tracker.izler

    @property
    def pending(self) -> int:
        """Onay bekleyen izlerdeki en fazla okuma sayısı (önizleme bandında 'oy' olarak gösterilir)."""
        return max((len(iz.okumalar) for iz in self.tracks if not iz.kaydedildi), default=0)

    def reset(self) -> None:
        """Yarım kalan oyları ve tekrar önleme geçmişini siler (kamera başka otoparka geçti)."""
        self._tracker.izler = []
        self._tracker.son_kayit = {}

    # ------------------------------------------------------------------
    def update(self, results: Sequence[Any], now: float) -> List[VoteResult]:
        """Bir karedeki tüm plaka sonuçlarını (PlateResult) ekler; yeni onaylanan plakaları döndürür."""
        plakalar = []
        for r in results:
            text = r.plate if r.format_valid and r.plate else None
            confs = list(r.char_confidences or [])
            if text and len(confs) != len(text):
                confs = [float(r.ocr_confidence)] * len(text)
            plakalar.append({
                "metin": text,
                "guvenler": confs,
                "kutu": tuple(r.track_bbox or r.bbox),
                "eksik_suphe": bool(r.suspect_truncated),
                "kirpim": r.crop,
            })
        izler, onaylar = self._tracker.guncelle(plakalar, now)
        out: List[VoteResult] = []
        for plate, agreement, votes in onaylar:
            iz = next((i for i in izler if i.kaydedildi and i.sonuc and i.sonuc[0] == plate), None)
            out.append(VoteResult(
                plate=plate, valid=True, confidence=_confidence(iz, plate, agreement), votes=int(votes),
                total=len(iz.okumalar) if iz else int(votes), crop=iz.kirpim if iz else None, raw_text=plate))
        return out


def _confidence(iz, plate: str, agreement: float) -> float:
    """Backend'e giden güven: uzlaşma oranı ile plakayı oluşturan okumaların ortalama karakter
    güveninin ortalaması. Onaylanan plakada uzlaşma >= 0.75 olduğundan karakterler net okunduysa
    değer backend eşiğinin (vars. 0.70) üstünde kalır; bulanık okumalar operatör onayına düşer."""
    char_conf = agreement
    if iz is not None and iz.okumalar:
        same = [g for m, g, _ in iz.okumalar if m == plate and g] or [g for _, g, _ in iz.okumalar if g]
        if same:
            char_conf = sum(sum(g) / len(g) for g in same) / len(same)
    return round(max(0.0, min(1.0, 0.5 * agreement + 0.5 * char_conf)), 4)
