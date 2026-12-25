"""Servise kimin erişebileceğini sınırlar (kamera görüntüsü ve bariyer olayı kimliksiz dışarı açılmasın).

* LOCAL_ONLY (varsayılan): yalnızca bu bilgisayardan gelen istekler kabul edilir. Servis yanlışlıkla
  --host 0.0.0.0 ile açılsa bile ağdaki başka cihazlar 403 alır. Host başlığı da denetlenir (DNS rebinding).
* Her durumda: başka bir web sitesinin tarayıcı üzerinden gönderdiği istekler (Origin başlığı) reddedilir;
  yerel arayüz (localhost'un herhangi bir portu) ve CORS_ORIGINS'teki kökenler kabul edilir.
"""
from __future__ import annotations

import ipaddress
from typing import Iterable, Optional
from urllib.parse import urlsplit

from starlette.datastructures import Headers
from starlette.responses import JSONResponse


def _is_loopback(host: Optional[str]) -> bool:
    if not host:
        return False
    if host == "localhost":
        return True
    try:
        ip = ipaddress.ip_address(host)
    except ValueError:
        return False
    return (getattr(ip, "ipv4_mapped", None) or ip).is_loopback


def _hostname(url: str) -> Optional[str]:
    try:
        return urlsplit(url).hostname
    except ValueError:
        return None


class AccessGuard:
    """Saf ASGI ara katmanı: canlı MJPEG akışını tamponlamaz."""

    def __init__(self, app, local_only: bool, origins: Iterable[str]):
        self.app = app
        self.local_only = local_only
        self.origins = set(origins)

    def _denied(self, scope) -> Optional[str]:
        headers = Headers(scope=scope)
        if self.local_only:
            client = scope.get("client")
            if not _is_loopback(client[0] if client else None) or not _is_loopback(_hostname("//" + headers.get("host", ""))):
                return "Görüntü servisi yalnızca çalıştığı bilgisayardan kullanılabilir."
        origin = headers.get("origin")
        if origin is not None and origin not in self.origins and not _is_loopback(_hostname(origin)):
            return "Bu web adresinden görüntü servisine erişilemez."
        return None

    async def __call__(self, scope, receive, send):
        if scope["type"] == "http":
            reason = self._denied(scope)
            if reason:
                await JSONResponse({"message": reason}, status_code=403)(scope, receive, send)
                return
        await self.app(scope, receive, send)
