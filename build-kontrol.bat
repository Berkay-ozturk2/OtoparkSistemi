@echo off
REM Gecici: frontend derleme kontrolu (Claude). Islem bitince silebilirsiniz.
cd /d "%~dp0frontend"
echo [%date% %time%] npm run build basladi > "%~dp0build-kontrol.log"
call npm run build >> "%~dp0build-kontrol.log" 2>&1
echo CIKIS_KODU=%errorlevel% >> "%~dp0build-kontrol.log"
