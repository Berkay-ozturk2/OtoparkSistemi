"""Görüntü servisi CORS kökenleri: web (Vite) ve paketlenmiş masaüstü (Tauri) birlikte kabul edilir."""

import tempfile
import unittest
from pathlib import Path

from app.config import Settings

TAURI_ORIGINS = ["tauri://localhost", "http://tauri.localhost", "https://tauri.localhost"]


class CorsOriginsTests(unittest.TestCase):
    def test_default_origins_include_web_and_tauri(self):
        with tempfile.TemporaryDirectory() as tmp:
            s = Settings.load(env_file=Path(tmp) / "yok.env", environ={})
        self.assertIn("http://localhost:5173", s.cors_origins)
        for origin in TAURI_ORIGINS:
            self.assertIn(origin, s.cors_origins)

    def test_env_example_matches_the_default(self):
        example = Path(__file__).resolve().parents[1] / ".env.example"
        line = next(
            l for l in example.read_text(encoding="utf-8").splitlines() if l.startswith("CORS_ORIGINS=")
        )
        for origin in TAURI_ORIGINS:
            self.assertIn(origin, line)


if __name__ == "__main__":
    unittest.main()
