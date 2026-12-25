@echo off
chcp 65001 >nul
REM ===================================================================
REM  SharkPark - SUNUM MODU
REM  2_baslat.bat ile ayni servisler; farki arayuzun derlenmis (hizli)
REM  surumle acilmasi. Gelistirici simgesi, hizli giris kutusu ve demo
REM  verisi dugmesi bu surumde gorunmez.
REM  Sunumdan once tum SharkPark pencerelerini kapatip bunu calistirin.
REM ===================================================================
call "%~dp0hmac_anahtari.bat"
call "%~dp02_baslat.bat" sunum
exit /b %errorlevel%
