@echo off
chcp 65001 >nul
REM ===================================================================
REM  SharkPark - BULUT modu: yereldeki 2_baslat.bat ile AYNI programlar,
REM  tek fark veriler ortak bulut API'sinden (Render + Neon) gelir.
REM    Bulut API : https://sharkpark-api-test.onrender.com (veri: Neon)
REM    Goruntu   : http://localhost:8000  -> okumalari bulut API'ye gonderir
REM    Arayuz    : http://localhost:5174  -> /api ve /hubs bulut API'ye gider (tarayici)
REM    Masaustu  : Tauri (npm run tauri dev, 5173) -> bulut API'ye baglanir
REM               (Rust/WebView2 yoksa yalnizca masaustu atlanir)
REM  Yerel backend ve yerel veritabani (otopark.db) bu modda KULLANILMAZ.
REM  Farkli bir bulut adresi icin: set SHARKPARK_BULUT_API=https://...
REM  Ayrintilar: docs\BULUT.md
REM ===================================================================
setlocal
set "ROOT=%~dp0.."
if "%SHARKPARK_BULUT_API%"=="" (set "API=https://sharkpark-api-test.onrender.com") else (set "API=%SHARKPARK_BULUT_API%")
set "CFG=%ROOT%\backend\src\OtoparkSistemi.Api\appsettings.Neon.json"

REM --- Yerel modda acik kalan pencereler bulut moduyla karismasin ---
call :port_acik 8000
if not errorlevel 1 goto :port_dolu
call :port_acik 5173
if not errorlevel 1 goto :port_dolu
call :port_acik 5174
if not errorlevel 1 goto :port_dolu

REM --- Bulut API'yi uyandir ve yereldeki kodla ayni surum mu denetle ---
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0bulut_kontrol.ps1" -Api "%API%"
set "KONTROL=%errorlevel%"
if "%KONTROL%"=="1" (
  pause
  exit /b 1
)
if "%KONTROL%"=="2" (
  echo.
  echo Yine de devam etmek icin bir tusa basin, cikmak icin pencereyi kapatin.
  pause >nul
)

REM --- Goruntu servisinin bulut API'ye gonderecegi anahtar (ortak test ayarlarindan) ---
set "VISION_API_KEY="
if exist "%CFG%" (
  for /f "usebackq delims=" %%k in (`powershell -NoProfile -Command "(Get-Content -Raw -Encoding UTF8 '%CFG%' | ConvertFrom-Json).Vision.ApiKey"`) do set "VISION_API_KEY=%%k"
)
if "%VISION_API_KEY%"=="" (
  echo UYARI: appsettings.Neon.json icinde Vision.ApiKey bulunamadi.
  echo Kamera okumalari bulut API'ye kaydedilemez; anahtari Cagatay'dan alin.
)

REM Yeni arayuz paketleri (ornegin harita icin leaflet) eksikse kur
if not exist "%ROOT%\frontend\node_modules\leaflet\package.json" (
  echo Yeni arayuz paketleri kuruluyor - npm install...
  pushd "%ROOT%\frontend"
  call npm install
  popd
)

echo.
echo Goruntu servisi aciliyor (okumalar: %API%)
start "SharkPark BULUT - Goruntu Isleme (8000)" cmd /k "set "BACKEND_URL=%API%" && set "VISION_API_KEY=%VISION_API_KEY%" && cd /d "%ROOT%\vision-service" && call .venv\Scripts\activate.bat && uvicorn app.main:app --host 127.0.0.1 --port 8000"

echo Arayuz aciliyor (veri: %API%)
start "SharkPark BULUT - Arayuz (5174)" cmd /k "set "PROXY_API_TARGET=%API%" && set "VITE_API_URL=" && cd /d "%ROOT%\frontend" && npm run dev -- --port 5174"

REM --- Masaustu (Tauri): bulut API'ye bagla ve gelistirme modunda ac ---
where cargo >nul 2>nul
if errorlevel 1 (
  echo UYARI: Rust bulunamadi; masaustu uygulamasi acilmadi. https://rustup.rs adresinden kurun.
  goto :masaustu_son
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0masaustu_sunucu.ps1" -Api "%API%" -Vision "http://localhost:8000"
if not exist "%ROOT%\desktop\node_modules\@tauri-apps\cli\package.json" (
  echo Masaustu paketleri kuruluyor...
  pushd "%ROOT%\desktop"
  call npm ci
  popd
)
echo Masaustu uygulamasi aciliyor - veri: %API%
start "SharkPark BULUT - Masaustu (Tauri)" cmd /k "cd /d "%ROOT%\desktop" && npm run tauri dev"
:masaustu_son

REM --- Arayuz hazir olunca tarayiciyi ac (en fazla ~30 sn) ---
set /a TRY=0
:arayuz_bekle
timeout /t 1 /nobreak >nul
call :port_acik 5174
if not errorlevel 1 goto :tarayici
set /a TRY+=1
if %TRY% LSS 30 goto :arayuz_bekle

:tarayici
start "" http://localhost:5174
endlocal
exit /b 0

:port_dolu
echo 8000, 5173 veya 5174 portunda acik bir servis var (muhtemelen yerel moddan kalan pencere).
echo Once o pencereleri kapatin, sonra bu dosyayi tekrar calistirin.
pause
exit /b 1

REM Verilen port dinleniyorsa errorlevel 0, degilse 1 doner
:port_acik
netstat -ano | findstr /R /C:":%1 .*LISTENING" >nul
exit /b %errorlevel%
