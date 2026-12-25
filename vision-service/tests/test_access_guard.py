"""Görüntü servisine ağdaki başka cihazlar ve yabancı web siteleri erişemez; yerel arayüz çalışmaya devam eder."""

import asyncio
import unittest

from app.access_guard import AccessGuard

ORIGINS = ["http://localhost:5173", "tauri://localhost", "http://tauri.localhost"]


def call(client="127.0.0.1", host="localhost:8000", origin=None, local_only=True) -> int:
    async def app(_scope, _receive, send):
        await send({"type": "http.response.start", "status": 200, "headers": []})
        await send({"type": "http.response.body", "body": b""})

    headers = [(b"host", host.encode())] + ([(b"origin", origin.encode())] if origin is not None else [])
    scope = {"type": "http", "method": "POST", "path": "/recognize", "client": (client, 5555), "headers": headers}
    sent = []

    async def send(message):
        sent.append(message)

    asyncio.run(AccessGuard(app, local_only, ORIGINS)(scope, None, send))
    return sent[0]["status"]


class AccessGuardTests(unittest.TestCase):
    def test_local_clients_are_allowed(self):
        self.assertEqual(call(), 200)  # curl / betik
        self.assertEqual(call(client="::1", host="[::1]:8000"), 200)
        self.assertEqual(call(client="::ffff:127.0.0.1", host="127.0.0.1:8000"), 200)
        for origin in ORIGINS + ["http://localhost:5174", "http://127.0.0.1:4173"]:  # web, bulut modu, önizleme, Tauri
            self.assertEqual(call(origin=origin), 200, origin)

    def test_other_devices_are_rejected(self):
        self.assertEqual(call(client="192.168.1.50", host="192.168.1.10:8000"), 403)
        self.assertEqual(call(client="192.168.1.50"), 403)  # sahte Host başlığı

    def test_foreign_websites_are_rejected(self):
        for origin in ["https://kotu.example", "null", "http://localhost.kotu.example", "http://["]:
            self.assertEqual(call(origin=origin), 403, origin)
        self.assertEqual(call(host="kotu.example:8000"), 403)  # DNS rebinding

    def test_remote_access_is_opt_in(self):
        self.assertEqual(call(client="172.18.0.5", host="vision:8000", local_only=False), 200)
        self.assertEqual(call(client="172.18.0.5", host="vision:8000", origin="https://kotu.example", local_only=False), 403)


if __name__ == "__main__":
    unittest.main()
