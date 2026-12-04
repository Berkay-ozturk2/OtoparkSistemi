@echo off
chcp 65001 >nul
REM SharkPark - Masaustu uygulamasini (WPF) Release derler ve xUnit testlerini calistirir.
REM Cikti ayrica desktop\masaustu-test.log dosyasina yazilir.
setlocal
set "ROOT=%~dp0.."
set "LOG=%ROOT%\desktop\masaustu-test.log"
cd /d "%ROOT%"
where dotnet >nul 2>nul || (echo HATA: .NET SDK bulunamadi. .NET 10 SDK kurun. & pause & exit /b 1)
echo ===== Masaustu derleme (Release) ===== > "%LOG%"
dotnet build desktop\OtoparkSistemi.Desktop.sln -c Release --nologo >> "%LOG%" 2>&1
set B=%errorlevel%
echo DERLEME_SONUC=%B% >> "%LOG%"
set T=1
if %B%==0 (
  echo ===== Masaustu testleri ===== >> "%LOG%"
  dotnet test desktop\OtoparkSistemi.Desktop.Tests\OtoparkSistemi.Desktop.Tests.csproj -c Release --no-build --nologo >> "%LOG%" 2>&1
  call set T=%%errorlevel%%
)
echo TEST_SONUC=%T% >> "%LOG%"
type "%LOG%"
echo.
if %B%==0 if %T%==0 (echo MASAUSTU DERLEME VE TESTLER GECTI & goto :son)
echo DERLEME VEYA TESTLERDE HATA VAR - yukaridaki ciktiya bakin.
:son
pause
