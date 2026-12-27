@echo off
chcp 65001 >nul
REM ===================================================================
REM  SharkPark - Tum servisleri ayri pencerelerde baslatir
REM    Backend  : http://localhost:5080  (Swagger: /swagger)
REM    Goruntu  : http://localhost:8000  (Dokuman: /docs)
REM    Tahmin   : http://localhost:8100  (Dokuman: /docs) - Konu 1, istege bagli
REM    Arayuz   : http://localhost:5173
REM  Sira: once backend acilir ve hazir olmasi beklenir; goruntu servisi
REM  ve arayuz ondan sonra baslar. Boylece arayuzun proxy'si acilista
REM  ECONNREFUSED hatasi basmaz.
REM  "2_baslat.bat sunum": arayuz gelistirme modunda degil, derlenmis haliyle
REM  acilir (12_sunum_baslat.bat bunu kullanir).
REM ===================================================================
setlocal
set ROOT=%~dp0..
set MOD=%~1

if /i "%MOD%"=="sunum" (
  call :port_acik 5173
  if not errorlevel 1 (
    echo Arayuz penceresi zaten acik ^(port 5173^). Sunum surumu icin once
    echo "SharkPark - Arayuz" penceresini kapatip bu dosyayi tekrar calistirin.
    pause
    exit /b 1
  )
)

REM Yeni arayuz paketleri (ornegin harita icin leaflet) eksikse kur
if not exist "%ROOT%\frontend\node_modules\leaflet\package.json" (
  echo Yeni arayuz paketleri kuruluyor - npm install...
  pushd "%ROOT%\frontend"
  call npm install
  popd
)

REM --- Backend: acik degilse ac, 5080 portu dinlemeye baslayana kadar bekle (en fazla ~120 sn) ---
call :port_acik 5080
if not errorlevel 1 (
  echo Backend zaten acik: http://localhost:5080
  goto :backend_hazir
)
echo Backend aciliyor: http://localhost:5080
start "SharkPark - Backend (5080)" cmd /k "cd /d "%ROOT%\backend" && dotnet run --project src\OtoparkSistemi.Api"
echo Backend'in hazir olmasi bekleniyor - ilk derlemede 30-60 sn surebilir...
set /a TRY=0
:backend_bekle
timeout /t 2 /nobreak >nul
call :port_acik 5080
if not errorlevel 1 goto :backend_hazir
set /a TRY+=1
if %TRY% LSS 60 goto :backend_bekle
echo UYARI: Backend 120 saniyede acilmadi. Backend penceresindeki hataya bakin.
echo Diger servisler yine de aciliyor; arayuzde baglanti hatasi gorebilirsiniz.
goto :digerleri

:backend_hazir
echo Backend hazir.

:digerleri
start "SharkPark - Goruntu Isleme (8000)" cmd /k "cd /d "%ROOT%\vision-service" && call .venv\Scripts\activate.bat && uvicorn app.main:app --host 127.0.0.1 --port 8000"
REM Doluluk tahmin servisi: ortami yoksa kendisi kurar; kapali kalirsa backend anlik degerle calisir
call :port_acik 8100
if errorlevel 1 start "SharkPark - Tahmin (8100)" cmd /k ""%ROOT%\scripts\tahmin_servisi.bat""
set BEKLE=30
if /i "%MOD%"=="sunum" (
  set BEKLE=120
  echo Arayuz derleniyor - yaklasik 1 dakika surebilir...
  start "SharkPark - Arayuz SUNUM (5173)" cmd /k "cd /d "%ROOT%\frontend" && npm run build && npx vite preview --port 5173 --strictPort"
) else (
  start "SharkPark - Arayuz (5173)" cmd /k "cd /d "%ROOT%\frontend" && npm run dev"
)

REM --- Arayuz hazir olunca tarayiciyi ac (en fazla BEKLE sn) ---
set /a TRY=0
:arayuz_bekle
timeout /t 1 /nobreak >nul
call :port_acik 5173
if not errorlevel 1 goto :tarayici
set /a TRY+=1
if %TRY% LSS %BEKLE% goto :arayuz_bekle

:tarayici
start "" http://localhost:5173
endlocal
exit /b 0

REM Verilen port dinleniyorsa errorlevel 0, degilse 1 doner
:port_acik
netstat -ano | findstr /R /C:":%1 .*LISTENING" >nul
exit /b %errorlevel%
