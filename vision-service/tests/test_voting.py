"""Çok kareli oylama (PlateTracker / PlakaTakipci) ve tekrar önleme testleri."""
import unittest

from app.agents.voting import PlateTracker
from app.pipeline.recognizer import PlateResult


def R(text, box=(100, 100, 220, 130), valid=True, conf=0.9, char_confs=None, truncated=False):
    return PlateResult(plate=text, raw_text=text, confidence=conf, format_valid=valid, bbox=list(box),
                       detection_confidence=0.95, ocr_confidence=conf, ocr_engine="test",
                       char_confidences=list(char_confs) if char_confs else [conf] * len(text),
                       suspect_truncated=truncated)


class TrackerTests(unittest.TestCase):
    def test_needs_min_reads(self):
        t = PlateTracker(min_reads=4)
        for i in range(3):
            self.assertEqual(t.update([R("34ABC123")], 10.0 + i * 0.2), [])
        out = t.update([R("34ABC123")], 10.6)
        self.assertEqual(len(out), 1)
        self.assertEqual((out[0].plate, out[0].valid, out[0].votes), ("34ABC123", True, 4))
        self.assertAlmostEqual(out[0].confidence, 0.95)    # 0.5 × 1.0 uzlaşma + 0.5 × 0.9 karakter

    def test_character_voting_fixes_single_frame_error(self):
        t = PlateTracker(min_reads=4, min_agreement=0.6)
        reads = ["06ZGV89", "06ZCV89", "06ZGV89", "06ZGV89", "06ZGV89"]
        decided = []
        for i, text in enumerate(reads):
            decided += t.update([R(text)], i * 0.2)
        self.assertEqual([d.plate for d in decided], ["06ZGV89"])

    def test_low_agreement_waits(self):
        t = PlateTracker(min_reads=4, min_agreement=0.75)
        out = []
        for i, text in enumerate(["06ZGV89", "06ZCV89", "06ZGV89", "06ZCV89"]):
            out += t.update([R(text)], i * 0.2)
        self.assertEqual(out, [])                          # G/C yarı yarıya: onay yok

    def test_invalid_reads_never_confirmed(self):
        t = PlateTracker(min_reads=2)
        out = []
        for i in range(6):
            out += t.update([R("ABC", valid=False)], i * 0.2)
        self.assertEqual(out, [])
        self.assertEqual(len(t.tracks), 1)                 # okunamayan plaka da izi canlı tutar

    def test_sent_once_per_track_and_cooldown(self):
        t = PlateTracker(min_reads=2, cooldown_seconds=30, track_timeout=1.0)
        out = []
        for i in range(10):
            out += t.update([R("34ABC123")], i * 0.2)
        self.assertEqual(len(out), 1)
        # Araç gitti: boş kareler izi kapatır (ajan her karede update çağırır)
        t.update([], 5.0)
        self.assertEqual(t.tracks, [])
        # Aynı araç yeniden görünse de cooldown içinde gönderilmez
        out2 = []
        for i in range(4):
            out2 += t.update([R("34ABC123")], 10.0 + i * 0.2)
        self.assertEqual(out2, [])
        t.update([], 45.0)
        out3 = []
        for i in range(4):
            out3 += t.update([R("34ABC123")], 50.0 + i * 0.2)
        self.assertEqual(len(out3), 1)                     # cooldown bitti

    def test_one_char_different_reading_suppressed(self):
        t = PlateTracker(min_reads=2, cooldown_seconds=60, similar_cooldown_seconds=30, track_timeout=1.0)
        out = []
        for i in range(3):
            out += t.update([R("34MM1171")], i * 0.2)
        t.update([], 3.0)
        for i in range(3):
            out += t.update([R("34MM171")], 5.0 + i * 0.2)   # aynı araç, yeni iz, 1 karakter eksik
        self.assertEqual([d.plate for d in out], ["34MM1171"])

    def test_two_plates_in_same_frame(self):
        t = PlateTracker(min_reads=3)
        a, b = (50, 300, 170, 330), (600, 320, 720, 350)
        out = []
        for i in range(3):
            out += t.update([R("34ABC123", a), R("06YZ1234", b)], i * 0.2)
        self.assertEqual(sorted(d.plate for d in out), ["06YZ1234", "34ABC123"])

    def test_longer_reading_wins_over_dropped_edge_char(self):
        """Model kenardaki karakteri sık düşürür (66AAV714 -> 66AAV71); kısa okumalar kesik şüpheli."""
        t = PlateTracker(min_reads=3, min_agreement=0.6)
        reads = [("66AAV714", False), ("66AAV71", True), ("66AAV714", False), ("66AAV71", True),
                 ("66AAV714", False), ("66AAV714", False)]
        out = []
        for i, (text, trunc) in enumerate(reads):
            out += t.update([R(text, truncated=trunc)], i * 0.2)
        self.assertEqual([d.plate for d in out], ["66AAV714"])

    def test_crop_kept_for_backend(self):
        import numpy as np
        t = PlateTracker(min_reads=2)
        r1, r2 = R("34ABC123", conf=0.6), R("34ABC123", conf=0.95)
        r1.crop, r2.crop = np.zeros((10, 30, 3), np.uint8), np.ones((10, 30, 3), np.uint8)
        t.update([r1], 0.0)
        out = t.update([r2], 0.2)
        self.assertEqual(int(out[0].crop.max()), 1)         # en net okumanın kırpıntısı


if __name__ == "__main__":
    unittest.main()
