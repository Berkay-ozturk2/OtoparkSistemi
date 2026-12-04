"""API testleri (FastAPI ve httpx kuruluysa çalışır)."""
from datetime import datetime, timedelta, timezone

import pytest

pytest.importorskip("fastapi")
pytest.importorskip("httpx")

from fastapi.testclient import TestClient  # noqa: E402

from app import main, synthetic  # noqa: E402
from app.model import train  # noqa: E402


@pytest.fixture(scope="module")
def client():
    main.holder.set(train(synthetic.generate(weeks=5, lots=synthetic.DEFAULT_LOTS[:2]), "sentetik (test)"), "hazir")
    with TestClient(main.app) as c:
        # lifespan modeli diskten yüklemeye çalışabilir; testte bellekteki modeli koru
        main.holder.set(train(synthetic.generate(weeks=5, lots=synthetic.DEFAULT_LOTS[:2]), "sentetik (test)"), "hazir")
        yield c


def _history(hours=30, capacity=28):
    now = datetime(2026, 12, 3, 11, 0, tzinfo=timezone.utc)
    pts = []
    for i in range(hours * 4):
        t = now - timedelta(minutes=15 * i)
        pts.append({"time": t.isoformat(), "occupied": 10 + (i % 8)})
    return now, pts


def test_health_ve_model(client):
    h = client.get("/health").json()
    assert h["status"] == "ok" and h["modelLoaded"] is True
    m = client.get("/model").json()
    assert m["available"] is True and "metrics" in m


def test_forecast(client):
    now, pts = _history()
    r = client.post("/forecast", json={"lotCode": "GAZI", "capacity": 28, "now": now.isoformat(),
                                       "minutes": [15, 30, 60], "history": pts})
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["method"] == "model" and body["isSyntheticModel"] is True
    assert [p["minutes"] for p in body["predictions"]] == [15, 30, 60]
    for p in body["predictions"]:
        assert 0 <= p["lowerRate"] <= p["occupancyRate"] <= p["upperRate"] <= 1
        assert 0 <= p["occupied"] <= 28


def test_forecast_gecersiz_istek(client):
    r = client.post("/forecast", json={"lotCode": "GAZI", "capacity": 0, "history": []})
    assert r.status_code == 422
