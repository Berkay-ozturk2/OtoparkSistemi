@echo off
chcp 65001 >nul
REM ===================================================================
REM  SharkPark - Masaustu uygulamasini (WPF) baslatir
REM    1) Backend (5080) acik degilse acar ve hazir olmasini bekler
REM    2) Goruntu servisi (8000) acik degilse acar - canli kamera icin
REM    3) desktop\OtoparkSistemi.Desktop projesini derleyip calistirir
REM  Masaustu kodu su an "masaustu-uygulama" dalinda (dal adinda u'lar
REM  noktali). Proje bulunamazsa ne yapilacagini yazar.
REM ===================================================================
setlocal
set "ROOT=%~dp0.."
set "DESKTOP_PROJ=%ROOT%\desktop\OtoparkSistemi.Desktop\OtoparkSistemi.Desktop.csproj"

if exist "%DESKTOP_PROJ%" goto :proje_var
echo HATA: Masaustu projesi bulunamadi:
echo   %DESKTOP_PROJ%
echo Masaustu kodu "masaustu-uygulama" dalinda. GitHub Desktop'ta o dala
echo gecip bu dosyayi tekrar calistirin.
pause
exit /b 1

:proje_var
where dotnet >nul 2>nul
if not errorlevel 1 goto :dotnet_var
echo HATA: .NET SDK bulunamadi. .NET 10 SDK kurun:
echo   https://dotnet.microsoft.com/download
pause
exit /b 1

:dotnet_var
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
REM --- Goruntu servisi: canli kamera onizlemesi icin; yoksa uygulama yine calisir ---
call :port_acik 8000
if not errorlevel 1 goto :goruntu_zaten
if not exist "%ROOT%\vision-service\.venv\Scripts\activate.bat" goto :goruntu_kurulu_degil
echo Goruntu servisi aciliyor: http://localhost:8000
start "SharkPark - Goruntu Isleme (8000)" cmd /k "cd /d "%ROOT%\vision-service" && call .venv\Scripts\activate.bat && uvicorn app.main:app --host 0.0.0.0 --port 8000"
goto :masaustu

:goruntu_zaten
echo Goruntu servisi zaten acik: http://localhost:8000
goto :masaustu

:goruntu_kurulu_degil
echo UYARI: vision-service\.venv bulunamadi - once scripts\1_kurulum.bat calistirin.
echo Canli Kamera ekrani goruntu almayacak; diger ekranlar calisir.

:masaustu
echo.
echo Masaustu uygulamasi derleniyor ve aciliyor - ilk seferde 1-2 dk surebilir...
dotnet run --project "%DESKTOP_PROJ%" -c Release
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
