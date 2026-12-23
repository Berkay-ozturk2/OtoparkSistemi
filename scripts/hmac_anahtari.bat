@echo off
REM ===================================================================
REM  Plaka anonimlestirme (HMAC) anahtari - bir kez uretilir
REM  Anahtar .NET user-secrets icinde bu bilgisayarda saklanir; depoya ve
REM  veritabanina yazilmaz. Zaten varsa DEGISTIRILMEZ.
REM ===================================================================
setlocal
pushd "%~dp0..\backend\src\OtoparkSistemi.Api"
dotnet user-secrets list 2>nul | findstr /C:"Privacy:PlateHmacKey" >nul
if not errorlevel 1 (
  echo Plaka anonimlestirme anahtari hazir.
  goto :son
)
echo Plaka anonimlestirme anahtari uretiliyor...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); dotnet user-secrets set 'Privacy:PlateHmacKey' ('base64:' + [Convert]::ToBase64String($b)) | Out-Null; exit $LASTEXITCODE"
if errorlevel 1 (echo UYARI: Anahtar kaydedilemedi, sistem gecici anahtarla calisir.) else (echo Anahtar kaydedildi.)
:son
popd
endlocal
exit /b 0
