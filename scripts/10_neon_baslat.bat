@echo off
chcp 65001 >nul
REM ===================================================================
REM  SharkPark - Yerel backend'i ORTAK NEON PostgreSQL veritabanina bagli acar
REM    Backend  : http://localhost:5080  (veri: Neon)
REM    Goruntu  : http://localhost:8000
REM    Tahmin   : http://localhost:8100  (Dokuman: /docs) - Konu 1, istege bagli
REM    Arayuz   : http://localhost:5173
REM  Baglanti bilgileri: backend\src\OtoparkSistemi.Api\appsettings.Neon.json
REM  (bu dosya git'e gitmez; icindeki BURAYA_... alanlarini doldurun)
REM  DIKKAT: Burada eklenen/silinen her kayit ortak test veritabanina yazilir.
REM ===================================================================
setlocal
set "ROOT=%~dp0.."
set "CFG=%ROOT%\backend\src\OtoparkSistemi.Api\appsettings.Neon.json"

if not exist "%CFG%" (
  echo appsettings.Neon.json bulunamadi: %CFG%

  echo Ornek dosyayi kopyalayip doldurun: backend\src\OtoparkSistemi.Api\appsettings.Neon.example.json

  echo Ayni klasordeki appsettings.Neon.example.json dosyasini appsettings.Neon.json adi ile kopyalayin.

  pause
  exit /b 1
)
findstr /C:"BURAYA_" "%CFG%" >nul
if not errorlevel 1 (
  echo appsettings.Neon.json icindeki BURAYA_... alanlari henuz doldurulmamis.
  echo Yetkili test ortaminin baglanti ve anahtar bilgilerini yalnizca yerel dosyaya girin.
  pause
  exit /b 1
)
call :port_acik 5080
if not errorlevel 1 (
  echo 5080 portunda zaten bir backend acik. Once onu kapatin, sonra tekrar deneyin.
  pause
  exit /b 1
)

for /f "usebackq delims=" %%k in (`powershell -NoProfile -Command "(Get-Content -Raw -Encoding UTF8 '%CFG%' | ConvertFrom-Json).Vision.ApiKey"`) do set "VISION_API_KEY=%%k"
set "ASPNETCORE_ENVIRONMENT=Neon"

echo Backend Neon veritabanina bagli aciliyor: http://localhost:5080
start "SharkPark - Backend (Neon)" cmd /k "cd /d "%ROOT%\backend" && dotnet run --project src\OtoparkSistemi.Api --no-launch-profile"
echo Backend'in hazir olmasi bekleniyor...
set /a TRY=0
:backend_bekle
timeout /t 2 /nobreak >nul
call :port_acik 5080
if not errorlevel 1 goto :backend_hazir
set /a TRY+=1
if %TRY% LSS 60 goto :backend_bekle
echo UYARI: Backend 120 saniyede acilmadi. Backend penceresindeki hataya bakin.
goto :digerleri

:backend_hazir
echo Backend hazir (Neon).

:digerleri
start "SharkPark - Goruntu Isleme (8000)" cmd /k "cd /d "%ROOT%\vision-service" && call .venv\Scripts\activate.bat && uvicorn app.main:app --host 127.0.0.1 --port 8000"
REM Doluluk tahmin servisi: ortami yoksa kendisi kurar; kapali kalirsa backend anlik degerle calisir
call :port_acik 8100
if errorlevel 1 start "SharkPark - Tahmin (8100)" cmd /k ""%ROOT%\scripts\tahmin_servisi.bat""
start "SharkPark - Arayuz (5173)" cmd /k "cd /d "%ROOT%\frontend" && npm run dev"

set /a TRY=0
:arayuz_bekle
timeout /t 1 /nobreak >nul
call :port_acik 5173
if not errorlevel 1 goto :tarayici
set /a TRY+=1
if %TRY% LSS 30 goto :arayuz_bekle

:tarayici
start "" http://localhost:5173
endlocal
exit /b 0

REM Verilen port dinleniyorsa errorlevel 0, degilse 1 doner
:port_acik
netstat -ano | findstr /R /C:":%1 .*LISTENING" >nul
exit /b %errorlevel%
