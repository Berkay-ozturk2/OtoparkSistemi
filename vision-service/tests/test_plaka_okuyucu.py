"""PlakaTanimaSistemi çekirdeği (app/pipeline/plaka_okuyucu.py) ve plaka okuyucu sarmalayıcısı testleri.
Model gerektirmez: karakter modeli çıktısı sahte kutularla verilir."""
import unittest

import numpy as np

from app.pipeline import plaka_okuyucu as po
from app.pipeline.plate_reader import PlateReader, to_plate_result

NAMES = {i: c for i, c in enumerate("0123456789ABCDEFGHIJKLMNOPRSTUVYZ")}
IDX = {c: i for i, c in NAMES.items()}


def boxes_for(text, x0=10, y0=10, w=12, h=24, gap=2, score=0.9):
    out = []
    for i, c in enumerate(text):
        x = x0 + i * (w + gap)
        out.append([x, y0, x + w, y0 + h, score, IDX[c]])
    return out


class FormatTests(unittest.TestCase):
    def test_min_change_correction(self):
        self.assertEqual(po.plaka_duzelt("34ED418")[0], "34ED418")   # eski hatada 34E0418'e bozuluyordu
        self.assertEqual(po.plaka_duzelt("O6ABC12")[0], "06ABC12")
        self.assertEqual(po.plaka_duzelt("9OABC12"), (None, None))  # il kodu 90 geçersiz
        self.assertEqual(po.plaka_duzelt("ABC"), (None, None))

    def test_confident_char_is_hard_to_change(self):
        # 2. konumdaki 'B' çok güvenli okunmuşsa '8'e çevirmek yerine harf bölünmesi tercih edilir
        self.assertEqual(po.plaka_duzelt("34B1234", [0.9, 0.9, 0.99, 0.9, 0.9, 0.9, 0.9])[0], "34B1234")

    def test_format_display(self):
        self.assertEqual(po.plaka_formatla("34ABC123"), "34 ABC 123")


class GroupingTests(unittest.TestCase):
    def test_single_line(self):
        plates = po.karakterleri_grupla(boxes_for("34ABC123"), NAMES)
        self.assertEqual([p["metin"] for p in plates], ["34ABC123"])

    def test_two_line_square_plate(self):
        top = boxes_for("34", x0=30, y0=10)
        bottom = boxes_for("AB123", x0=10, y0=40)
        plates = po.karakterleri_grupla(top + bottom, NAMES)
        self.assertEqual(plates[0]["metin"], "34AB123")

    def test_two_vehicles_stay_separate(self):
        a = boxes_for("34ABC123", x0=10)
        b = boxes_for("06YZ1234", x0=600)
        texts = sorted(p["metin"] for p in po.karakterleri_grupla(a + b, NAMES))
        self.assertEqual(texts, ["06YZ1234", "34ABC123"])

    def test_noise_ignored(self):
        self.assertEqual(po.karakterleri_grupla(boxes_for("34A"), NAMES), [])


class FakeBoxes:
    def __init__(self, rows):
        self.data = _T(rows)
        self.xyxy = _T([r[:4] for r in rows])
        self.conf = _T([r[4] for r in rows])


class _T(list):
    def tolist(self):
        return list(self)


class FakeModel:
    """ultralytics YOLO benzeri: model(girdi veya [girdiler], ...) -> [sonuç]."""

    def __init__(self, fn, names=None):
        self.fn = fn
        self.names = names or {0: "plaka"}

    def __call__(self, imgs, **kw):
        imgs = imgs if isinstance(imgs, list) else [imgs]
        return [type("R", (), {"boxes": FakeBoxes(self.fn(im))})() for im in imgs]


class ReaderTests(unittest.TestCase):
    def make_reader(self):
        r = PlateReader.__new__(PlateReader)
        PlateReader.__init__(r, plate_model="p.pt", char_model="c.pt", device="cpu")
        # Plaka bulucu: 400x300 karede (100,120)-(240,150) plaka; karakter modeli: kırpımda 8 karakter
        r._plate_model = FakeModel(lambda im: [[100, 120, 240, 150, 0.93, 0]])
        r._char_model = FakeModel(lambda im: boxes_for("34ABC123", x0=20, y0=12, w=12, h=20)
                                  if im.shape[1] < 300 else [], NAMES)
        r.device = "cpu"
        return r

    def test_recognize_returns_service_results(self):
        reader = self.make_reader()
        img = np.full((300, 400, 3), 128, np.uint8)
        results = reader.recognize(img)
        self.assertEqual(len(results), 1)
        res = results[0]
        self.assertEqual((res.plate, res.format_valid, res.ocr_engine), ("34ABC123", True, "yolo-char"))
        self.assertEqual(res.bbox, [100, 120, 240, 150])          # plaka bulucunun kutusu
        self.assertAlmostEqual(res.detection_confidence, 0.93)
        self.assertAlmostEqual(res.confidence, 0.93 * 0.9, places=4)
        self.assertEqual(len(res.char_confidences), 8)
        self.assertIsNotNone(res.crop)
        api = res.to_api()
        self.assertEqual(set(api), {"plate", "rawText", "confidence", "formatValid", "bbox",
                                    "detectionConfidence", "ocrConfidence"})

    def test_invalid_text_kept_as_raw(self):
        g = {"metin": None, "ham": "34AB", "guvenler": [0.5] * 4, "kutu": (0, 0, 40, 10),
             "eksik_suphe": False, "plaka_kutu": None, "tespit_guveni": None}
        res = to_plate_result(np.zeros((20, 50, 3), np.uint8), g)
        self.assertEqual((res.plate, res.format_valid, res.detection_confidence), ("34AB", False, None))
        self.assertIsNone(res.to_api()["detectionConfidence"])

    def test_not_ready_without_models(self):
        r = PlateReader("yok/p.pt", "yok/c.pt")
        self.assertFalse(r.ready)
        with self.assertRaises(RuntimeError):
            r.read(np.zeros((10, 10, 3), np.uint8))


if __name__ == "__main__":
    unittest.main()
