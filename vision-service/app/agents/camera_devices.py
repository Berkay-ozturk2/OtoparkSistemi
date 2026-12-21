"""Kameraları ADIYLA bulma ve telefon kamerası (Iriun Webcam) desteği.

Telefon, Iriun Webcam uygulamasıyla bilgisayara "Iriun Webcam" adlı sanal bir kamera olarak bağlanır.
Kamera numarası (0, 1, 2 ...) bilgisayardaki diğer kameralara göre değişebildiği için cameras.yaml'da
numara yerine ad yazılabilir:

    source: "iriun"          # ilk Iriun kamerası (tek telefon)
    source: "iriun:2"        # ikinci telefon (Iriun Webcam #2)
    source: "name:USB Camera" # adında "USB Camera" geçen ilk kamera

Ad, OpenCV'nin DirectShow arka ucunun kullandığı sırayla aranır; bulunan sıra numarası ile kamera
CAP_DSHOW üzerinden açılır (numaralar yalnızca DirectShow'da bu sırayla eşleşir).

Iriun masaüstü uygulaması kapalıyken sanal kamera görüntü vermez; IRIUN_AUTOSTART=true iken
ajan açılırken uygulama otomatik başlatılır.

Ek paket gerektirmez: aygıt listesi Windows COM arayüzleriyle (ctypes) okunur.
"""
from __future__ import annotations

import glob
import logging
import os
import subprocess
import sys
import time
from dataclasses import dataclass
from typing import List, Optional

log = logging.getLogger(__name__)

IRIUN_NAME = "Iriun"
IRIUN_PROCESS = "IriunWebcam.exe"


@dataclass(frozen=True)
class NamedCamera:
    """Adıyla seçilen yerel kamera (ör. telefon kamerası)."""
    name: str            # aygıt adında aranacak metin (büyük/küçük harf duyarsız)
    occurrence: int = 1  # aynı adı taşıyan kaçıncı aygıt (1'den başlar)

    @property
    def is_iriun(self) -> bool:
        return self.name.lower() == IRIUN_NAME.lower()

    def __str__(self) -> str:
        suffix = f" #{self.occurrence}" if self.occurrence > 1 else ""
        return f"{self.name}{suffix}"


def parse_named_source(source: str) -> Optional[NamedCamera]:
    """"iriun" / "iriun:2" / "name:<ad>" / "name:<ad>:2" -> NamedCamera; diğerleri None."""
    s = str(source).strip()
    low = s.lower()
    if low == "iriun" or low.startswith("iriun:"):
        n = s.split(":", 1)[1].strip() if ":" in s else "1"
        return NamedCamera(IRIUN_NAME, max(1, int(n)) if n.isdigit() else 1)
    if low.startswith("name:"):
        rest = s[5:].strip()
        occ = 1
        if ":" in rest and rest.rsplit(":", 1)[1].strip().isdigit():
            rest, n = rest.rsplit(":", 1)
            occ = max(1, int(n))
        if rest.strip():
            return NamedCamera(rest.strip(), occ)
    return None


# ----------------------------------------------------------------------
# DirectShow video aygıtı listesi (Windows)
# ----------------------------------------------------------------------
def list_video_devices() -> List[str]:
    """Video giriş aygıtlarının adları, OpenCV CAP_DSHOW sırasıyla. Windows dışında ya da hata olursa []."""
    if not sys.platform.startswith("win"):
        return []
    try:
        return _dshow_device_names()
    except Exception as exc:
        log.debug("DirectShow aygıt listesi okunamadı (ctypes): %s", exc)
    try:  # isteğe bağlı yedek: pip install pygrabber
        from pygrabber.dshow_graph import FilterGraph  # type: ignore
        return list(FilterGraph().get_input_devices())
    except Exception:
        return []


def resolve_index(cam: NamedCamera, devices: Optional[List[str]] = None) -> Optional[int]:
    """Adı eşleşen aygıtın DirectShow sıra numarası; bulunamazsa None."""
    devices = list_video_devices() if devices is None else devices
    key = cam.name.lower()
    matches = [i for i, n in enumerate(devices) if key in str(n).lower()]
    if len(matches) >= cam.occurrence:
        return matches[cam.occurrence - 1]
    return None


def _dshow_device_names() -> List[str]:
    import ctypes
    from ctypes import POINTER, byref, c_long, c_ulong, c_ushort, c_void_p, c_wchar_p

    class GUID(ctypes.Structure):
        _fields_ = [("Data1", c_ulong), ("Data2", c_ushort), ("Data3", c_ushort), ("Data4", ctypes.c_ubyte * 8)]

    def guid(text: str) -> GUID:
        g = GUID()
        if ctypes.windll.ole32.CLSIDFromString(c_wchar_p(text), byref(g)) != 0:
            raise OSError(f"geçersiz GUID {text}")
        return g

    class VARIANT(ctypes.Structure):
        _fields_ = [("vt", c_ushort), ("r1", c_ushort), ("r2", c_ushort), ("r3", c_ushort),
                    ("val", c_void_p), ("pad", c_void_p)]

    def call(obj: c_void_p, index: int, *args, argtypes=()):
        vtbl = ctypes.cast(obj, POINTER(POINTER(c_void_p))).contents
        proto = ctypes.WINFUNCTYPE(c_long, c_void_p, *argtypes)
        return proto(vtbl[index])(obj, *args)

    def release(obj: c_void_p) -> None:
        if obj:
            call(obj, 2)  # IUnknown::Release

    ole32 = ctypes.windll.ole32
    oleaut32 = ctypes.windll.oleaut32
    oleaut32.VariantClear.argtypes = [POINTER(VARIANT)]
    ole32.CoCreateInstance.argtypes = [POINTER(GUID), c_void_p, c_ulong, POINTER(GUID), POINTER(c_void_p)]

    hr = ole32.CoInitializeEx(None, 0x2)  # COINIT_APARTMENTTHREADED
    must_uninit = hr in (0, 1)            # S_OK / S_FALSE (RPC_E_CHANGED_MODE ise başkası başlatmış)
    names: List[str] = []
    try:
        clsid_dev_enum = guid("{62BE5D10-60EB-11d0-BD3B-00A0C911CE86}")
        iid_create_dev_enum = guid("{29840822-5B84-11D0-BD3B-00A0C911CE86}")
        cat_video_input = guid("{860BB310-5D01-11d0-BD3B-00A0C911CE86}")
        iid_property_bag = guid("{55272A00-42CB-11CE-8135-00AA004BB851}")

        dev_enum = c_void_p()
        hr = ole32.CoCreateInstance(byref(clsid_dev_enum), None, 1, byref(iid_create_dev_enum), byref(dev_enum))
        if hr != 0 or not dev_enum:
            raise OSError(f"CoCreateInstance(SystemDeviceEnum) hata 0x{hr & 0xFFFFFFFF:08X}")
        try:
            enum_moniker = c_void_p()
            # ICreateDevEnum::CreateClassEnumerator(REFCLSID, IEnumMoniker**, DWORD)
            hr = call(dev_enum, 3, byref(cat_video_input), byref(enum_moniker), c_ulong(0),
                      argtypes=(POINTER(GUID), POINTER(c_void_p), c_ulong))
            if hr != 0 or not enum_moniker:   # S_FALSE: bu kategoride aygıt yok
                return []
            try:
                while True:
                    moniker = c_void_p()
                    fetched = c_ulong(0)
                    # IEnumMoniker::Next(ULONG, IMoniker**, ULONG*)
                    hr = call(enum_moniker, 3, c_ulong(1), byref(moniker), byref(fetched),
                              argtypes=(c_ulong, POINTER(c_void_p), POINTER(c_ulong)))
                    if hr != 0 or fetched.value == 0 or not moniker:
                        break
                    try:
                        bag = c_void_p()
                        # IMoniker::BindToStorage(IBindCtx*, IMoniker*, REFIID, void**)
                        hr = call(moniker, 9, None, None, byref(iid_property_bag), byref(bag),
                                  argtypes=(c_void_p, c_void_p, POINTER(GUID), POINTER(c_void_p)))
                        name = ""
                        if hr == 0 and bag:
                            try:
                                var = VARIANT()
                                # IPropertyBag::Read(LPCOLESTR, VARIANT*, IErrorLog*)
                                hr = call(bag, 3, c_wchar_p("FriendlyName"), byref(var), None,
                                          argtypes=(c_wchar_p, POINTER(VARIANT), c_void_p))
                                if hr == 0 and var.vt == 8 and var.val:  # VT_BSTR
                                    name = ctypes.wstring_at(var.val)
                                oleaut32.VariantClear(byref(var))
                            finally:
                                release(bag)
                        names.append(name)
                    finally:
                        release(moniker)
            finally:
                release(enum_moniker)
        finally:
            release(dev_enum)
    finally:
        if must_uninit:
            ole32.CoUninitialize()
    return names


# ----------------------------------------------------------------------
# Iriun Webcam masaüstü uygulaması
# ----------------------------------------------------------------------
def find_iriun_exe(configured: str = "") -> Optional[str]:
    if configured:
        return configured if os.path.isfile(configured) else None
    roots = [os.environ.get("ProgramFiles(x86)"), os.environ.get("ProgramFiles"), os.environ.get("LOCALAPPDATA")]
    for root in filter(None, roots):
        exact = os.path.join(root, "Iriun Webcam", IRIUN_PROCESS)
        if os.path.isfile(exact):
            return exact
        for path in glob.glob(os.path.join(root, "Iriun*", "*.exe")):
            if "iriun" in os.path.basename(path).lower() and "unins" not in os.path.basename(path).lower():
                return path
    return None


def iriun_running() -> Optional[bool]:
    """Iriun masaüstü uygulaması çalışıyor mu? Windows dışında / bilinmiyorsa None."""
    if not sys.platform.startswith("win"):
        return None
    try:
        out = subprocess.run(["tasklist", "/FI", f"IMAGENAME eq {IRIUN_PROCESS}", "/NH"], capture_output=True,
                             text=True, timeout=5, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        return IRIUN_PROCESS.lower() in (out.stdout or "").lower()
    except Exception:
        return None


def ensure_iriun_running(configured_path: str = "", wait_seconds: float = 4.0) -> Optional[str]:
    """Iriun kapalıysa başlatır. Hata/uyarı mesajı döndürür (sorun yoksa None)."""
    if iriun_running() is not False:
        return None
    exe = find_iriun_exe(configured_path)
    if exe is None:
        return ("Iriun Webcam uygulaması bulunamadı. https://iriun.com adresinden bilgisayara kurun "
                "ya da .env içinde IRIUN_PATH ile yolunu verin.")
    try:
        flags = getattr(subprocess, "DETACHED_PROCESS", 0) | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0)
        subprocess.Popen([exe], cwd=os.path.dirname(exe), creationflags=flags, close_fds=True)
        log.info("Iriun Webcam uygulaması başlatıldı: %s", exe)
    except Exception as exc:
        return f"Iriun Webcam başlatılamadı ({exc})"
    time.sleep(wait_seconds)  # sanal kamera ve telefon bağlantısı için kısa bekleme
    return None
