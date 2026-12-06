"""Gerçek plaka modelleriyle duman testi (ultralytics ya da model dosyaları yoksa atlanır).

models/plaka_bulucu.pt + models/karakter_modeli.pt (PlakaTanimaSistemi'nde eğitilen YOLOv8s modelleri)
yüklenir ve boş bir karede hata vermeden çalıştığı doğrulanır. samples/test_plate.jpg varsa o resimde
en az bir plaka bulunması beklenir.
"""
import unittest

import numpy as np

from app.config import BASE_DIR
from app.pipeline.plate_reader import PlateReader


def _runtime_available():
    try:
        __import__("ultralytics")
        return True
    except Exception:
        return False


PLATE = BASE_DIR / "models" / "plaka_bulucu.pt"
CHARS = BASE_DIR / "models" / "karakter_modeli.pt"


@unittest.skipUnless(_runtime_available() and PLATE.exists() and CHARS.exists(),
                     "ultralytics ya da model dosyaları yok")
class PlateModelSmokeTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.reader = PlateReader(PLATE, CHARS)
        cls.loaded = cls.reader.load()

    def test_loads(self):
        self.assertTrue(self.loaded, self.reader.error)
        self.assertEqual(len(self.reader._char_model.names), 33)    # 0-9 + 23 Türk plakası harfi

    def test_runs_on_blank_image(self):
        self.assertEqual(self.reader.recognize(np.zeros((480, 640, 3), np.uint8)), [])

    def test_sample_image(self):
        import cv2
        path = BASE_DIR / "samples" / "test_plate.jpg"
        if not path.exists():
            self.skipTest("samples/test_plate.jpg yok")
        results = self.reader.recognize(cv2.imread(str(path)))
        self.assertGreaterEqual(len(results), 1)


if __name__ == "__main__":
    unittest.main()
