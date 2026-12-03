@echo off
setlocal

set "DESKTOP_PROJECT=%~dp0..\desktop\OtoparkSistemi.Desktop\OtoparkSistemi.Desktop.csproj"
set "ApiBaseUrl=https://sharkpark-api-test.onrender.com"
set "UseMock=false"

if not exist "%DESKTOP_PROJECT%" (
    echo Masaustu projesi bulunamadi. Dosyayi proje icindeki scripts klasorunden calistirin.
    pause
    exit /b 1
)

where dotnet >nul 2>nul
if errorlevel 1 (
    echo .NET SDK bulunamadi. Masaustu uygulamasi icin .NET 10 SDK gerekir.
    pause
    exit /b 1
)

echo Bulut test uygulamasi aciliyor: %ApiBaseUrl%
call dotnet run --project "%DESKTOP_PROJECT%" --configuration Release
set "RESULT=%ERRORLEVEL%"
if not "%RESULT%"=="0" (
    echo Masaustu uygulamasi baslatilamadi. Yukaridaki hata mesajina bakin.
    pause
)
exit /b %RESULT%
