@echo off
chcp 65001 >nul
setlocal
REM ===================================================================
REM  SharkPark - Ilk kurulum (bir kez calistirin)
REM  Gerekenler: Python 3.10-3.12, Node.js 22 LTS, .NET 10 SDK (backend)
REM  Masaustu (Tauri) icin ayrica: Rust (rustup), Microsoft C++ Build Tools
REM  ve Microsoft Edge WebView2. Rust yoksa masaustu adimi atlanir.
REM ===================================================================
set ROOT=%~dp0..
cd /d "%ROOT%"

echo.
echo [1/6] Araclar kontrol ediliyor...
REM Gercek Python'u bul (Windows Store'un sahte "python" kisayolunu atla)
set PY=
for %%P in ("%USERPROFILE%\anaconda3\python.exe" "%USERPROFILE%\miniconda3\python.exe" "%ProgramData%\anaconda3\python.exe" "%LOCALAPPDATA%\anaconda3\python.exe") do (
  if not defined PY if exist %%P set PY=%%~P
)
if not defined PY (
  py -3 --version >nul 2>nul && set PY=py -3
)
if not defined PY (
  python -c "import sys" >nul 2>nul && set PY=python
)
if not defined PY (echo HATA: Python bulunamadi. Anaconda veya python.org'dan Python 3.10-3.12 kurun. & goto :hata)
echo Kullanilan Python: %PY%
where node   >nul 2>nul || (echo HATA: Node.js bulunamadi. https://nodejs.org adresinden 22 LTS kurun. & goto :hata)
where dotnet >nul 2>nul || (echo HATA: .NET SDK bulunamadi. https://dotnet.microsoft.com/download adresinden .NET 10 SDK kurun. & goto :hata)
"%PY%" --version 2>nul || %PY% --version
node --version
dotnet --version
set HAS_RUST=0
where cargo >nul 2>nul && set HAS_RUST=1
if "%HAS_RUST%"=="1" (cargo --version) else (echo UYARI: Rust bulunamadi - masaustu uygulamasi derlenemez. https://rustup.rs adresinden kurun.)

echo.
echo [2/6] Goruntu isleme servisi icin sanal ortam (vision-service\.venv) kuruluyor...
cd /d "%ROOT%\vision-service"
if not exist .venv\Scripts\python.exe (
  if "%PY%"=="py -3" ( py -3 -m venv .venv ) else ( "%PY%" -m venv .venv )
  if errorlevel 1 goto :hata
)
call .venv\Scripts\activate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt || goto :hata
if not exist .env if exist .env.example copy .env.example .env >nul
call deactivate
REM NVIDIA ekran karti varsa plaka okuma icin CUDA'li torch kur (hata olursa CPU ile devam edilir)
where nvidia-smi >nul 2>nul && (
  echo NVIDIA ekran karti bulundu: GPU destegi kuruluyor...
  call "%ROOT%\scripts\gpu_kur.bat" /otomatik || echo UYARI: GPU destegi kurulamadi, islemci ile devam ediliyor. Sonra scripts\gpu_kur.bat deneyin.
  cd /d "%ROOT%\vision-service"
)

echo.
echo [3/6] Doluluk tahmin servisi icin sanal ortam (forecast-service\.venv) kuruluyor...
cd /d "%ROOT%\forecast-service"
if not exist .venv\Scripts\python.exe (
  if "%PY%"=="py -3" ( py -3 -m venv .venv ) else ( "%PY%" -m venv .venv )
  if errorlevel 1 goto :hata
)
call .venv\Scripts\activate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt || goto :hata
if not exist .env if exist .env.example copy .env.example .env >nul
call deactivate

echo.
echo [4/6] Backend paketleri indiriliyor...
cd /d "%ROOT%\backend"
dotnet restore || goto :hata
call "%ROOT%\scripts\hmac_anahtari.bat"

echo.
echo [5/6] Arayuz paketleri indiriliyor...
cd /d "%ROOT%\frontend"
call npm install || goto :hata

echo.
echo [6/6] Masaustu (Tauri) paketleri indiriliyor...
cd /d "%ROOT%\desktop"
call npm ci || goto :hata
if "%HAS_RUST%"=="1" (
  cargo fetch --locked --manifest-path "%ROOT%\desktop\src-tauri\Cargo.toml" || goto :hata
) else (
  echo Rust olmadigi icin Rust paketleri atlandi; masaustu icin once Rust kurun.
)

echo.
echo ===============================================================
echo  Kurulum tamamlandi. Simdi scripts\2_baslat.bat calistirin.
echo  Masaustu uygulamasi icin: scripts\8_masaustu_baslat.bat
echo ===============================================================
pause
exit /b 0

:hata
echo.
echo Kurulum yarida kaldi. Yukaridaki hata mesajina bakin.
pause
exit /b 1
