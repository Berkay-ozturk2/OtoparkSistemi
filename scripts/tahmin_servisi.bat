@echo off
chcp 65001 >nul
REM ===================================================================
REM  SharkPark - Doluluk tahmin servisi (Konu 1)  http://localhost:8100
REM  2_baslat.bat bunu ayri pencerede acar; elle de calistirilabilir.
REM  Ilk calismada forecast-service\.venv olusturulur ve paketler kurulur
REM  (internet gerekir, 1-2 dk). Model dosyasi yoksa servis acilista
REM  sentetik veriyle birkac saniyede kendi modelini egitir.
REM  Servis kapali olsa da backend calisir: yol tarifi anlik bos yer
REM  sayisini kullanir.
REM ===================================================================
setlocal
set ROOT=%~dp0..
cd /d "%ROOT%\forecast-service"

if exist .venv\Scripts\python.exe goto :hazir

echo Tahmin servisi icin sanal ortam kuruluyor (yalnizca ilk sefer)...
set PY=
REM Goruntu servisinin ortamindaki Python varsa onu kullan (1_kurulum.bat kurmustur)
if exist "%ROOT%\vision-service\.venv\Scripts\python.exe" set PY=%ROOT%\vision-service\.venv\Scripts\python.exe
for %%P in ("%USERPROFILE%\anaconda3\python.exe" "%USERPROFILE%\miniconda3\python.exe" "%ProgramData%\anaconda3\python.exe" "%LOCALAPPDATA%\anaconda3\python.exe") do (
  if not defined PY if exist %%P set PY=%%~P
)
if defined PY (
  "%PY%" -m venv .venv
) else (
  py -3 -m venv .venv 2>nul || python -m venv .venv
)
if not exist .venv\Scripts\python.exe (
  echo HATA: Python bulunamadi; tahmin servisi acilmadi. Sistem anlik bos yer sayisiyla calismaya devam eder.
  goto :son
)
call .venv\Scripts\activate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt
if errorlevel 1 (
  echo HATA: Paketler kurulamadi. Internet baglantisini kontrol edip bu pencereyi kapatin ve 2_baslat.bat'i yeniden calistirin.
  rmdir /s /q .venv
  goto :son
)
if not exist .env if exist .env.example copy .env.example .env >nul
goto :calistir

:hazir
call .venv\Scripts\activate.bat

:calistir
echo Tahmin servisi aciliyor: http://localhost:8100  (Dokuman: /docs)
uvicorn app.main:app --host 127.0.0.1 --port 8100

:son
endlocal
