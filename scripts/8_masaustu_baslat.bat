@echo off
chcp 65001 >nul
REM ===================================================================
REM  SharkPark - Masaustu uygulamasini (Tauri) gelistirme modunda baslatir
REM    1) Backend (5080) ve goruntu servisi (8000) acik degilse acar
REM    2) Masaustu uygulamasini yerel sunucuya baglar (Sunucu Ayarlari: localhost)
REM    3) desktop\ icinde "npm run tauri dev" calistirir. Arayuz bu pencerede
REM       5173 portunda masaustu hedefiyle acilir; ayri tarayici acilmaz.
REM  Gerekenler: Node.js 22, Rust (rustup) ve Microsoft Edge WebView2.
REM  Ilk derleme Rust paketleri nedeniyle birkac dakika surebilir.
REM  Paketlenmis kurulum dosyasi icin: desktop\ icinde "npm run tauri build"
REM ===================================================================
setlocal
set "ROOT=%~dp0.."

where node >nul 2>nul || (echo HATA: Node.js bulunamadi. https://nodejs.org adresinden 22 LTS kurun. & pause & exit /b 1)
where cargo >nul 2>nul || (echo HATA: Rust bulunamadi. https://rustup.rs adresinden Rust kurun, sonra bu dosyayi yeniden calistirin. & pause & exit /b 1)

REM --- Masaustu kendi arayuz sunucusunu 5173'te acar: baska bir arayuz acik olmamali ---
call :port_acik 5173
if errorlevel 1 goto :port_bos
echo 5173 portunda acik bir arayuz var (muhtemelen 2_baslat.bat'in "Arayuz" penceresi).
echo Masaustu uygulamasi kendi arayuzunu bu portta acar; o pencereyi kapatip tekrar deneyin.
pause
exit /b 1

:port_bos
REM --- Backend: acik degilse ac, 5080 dinlenene kadar bekle (en fazla ~120 sn) ---
call :port_acik 5080
if not errorlevel 1 goto :backend_zaten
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
echo Uygulama yine de aciliyor; giris ekraninda baglanti hatasi gorebilirsiniz.
goto :goruntu

:backend_zaten
echo Backend zaten acik: http://localhost:5080
goto :goruntu

:backend_hazir
echo Backend hazir.

:goruntu
REM --- Goruntu servisi: canli kamera icin; yoksa uygulama yine calisir ---
call :port_acik 8000
if not errorlevel 1 goto :goruntu_zaten
if not exist "%ROOT%\vision-service\.venv\Scripts\activate.bat" goto :goruntu_kurulu_degil
echo Goruntu servisi aciliyor: http://localhost:8000
start "SharkPark - Goruntu Isleme (8000)" cmd /k "cd /d "%ROOT%\vision-service" && call .venv\Scripts\activate.bat && uvicorn app.main:app --host 127.0.0.1 --port 8000"
goto :ayar

:goruntu_zaten
echo Goruntu servisi zaten acik: http://localhost:8000
goto :ayar

:goruntu_kurulu_degil
echo UYARI: vision-service\.venv bulunamadi - once scripts\1_kurulum.bat calistirin.
echo Canli Kamera ekrani goruntu almayacak; diger ekranlar calisir.

:ayar
REM --- Masaustu uygulamasini yerel sunucuya bagla ---
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0masaustu_sunucu.ps1" -Api "http://localhost:5080" -Vision "http://localhost:8000"

REM --- Paketler eksikse kur ---
if not exist "%ROOT%\frontend\node_modules\vite\package.json" (
  echo Arayuz paketleri kuruluyor...
  pushd "%ROOT%\frontend"
  call npm install
  popd
)
if not exist "%ROOT%\desktop\node_modules\@tauri-apps\cli\package.json" (
  echo Masaustu paketleri kuruluyor...
  pushd "%ROOT%\desktop"
  call npm ci
  popd
)

echo.
echo Masaustu uygulamasi derleniyor ve aciliyor - ilk seferde birkac dakika surebilir...
cd /d "%ROOT%\desktop"
call npm run tauri dev
if not errorlevel 1 goto :son
echo.
echo HATA: Masaustu uygulamasi derlenemedi ya da hatayla kapandi. Yukaridaki mesaja bakin.
pause
endlocal
exit /b 1

:son
endlocal
exit /b 0

REM Verilen port dinleniyorsa errorlevel 0, degilse 1 doner
:port_acik
netstat -ano | findstr /R /C:":%1 .*LISTENING" >nul
exit /b %errorlevel%
