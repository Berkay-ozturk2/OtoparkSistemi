@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
REM ===================================================================
REM  SharkPark - NVIDIA ekran karti (GPU) destegini kurar
REM  Plaka okuma (plaka bulucu + karakter modeli) GPU'da cok daha hizli calisir;
REM  islemcide saniyede ~3 kare islenir ve bilgisayar kasar.
REM  vision-service\.venv icindeki torch, AYNI surumun CUDA'li paketiyle degistirilir.
REM  Kullanim:  gpu_kur.bat            (acik goruntu servisini kapatir, kurar, yeniden baslatir)
REM             gpu_kur.bat /otomatik  (1_kurulum.bat icinden: soru sormaz, servis baslatmaz)
REM ===================================================================
set ROOT=%~dp0..
set AUTO=0
if /i "%~1"=="/otomatik" set AUTO=1
cd /d "%ROOT%\vision-service"

where nvidia-smi >nul 2>nul || (
  echo NVIDIA ekran karti veya surucusu bulunamadi. Bu bilgisayarda GPU hizlandirmasi kullanilamaz.
  echo Surucu icin: https://www.nvidia.com/Download/index.aspx
  if "%AUTO%"=="0" pause
  exit /b 1
)
nvidia-smi --query-gpu=name,driver_version,memory.total --format=csv

if not exist .venv\Scripts\activate.bat (
  echo Once scripts\1_kurulum.bat calistirin.
  if "%AUTO%"=="0" pause
  exit /b 1
)
call .venv\Scripts\activate.bat

python -c "import torch, sys; sys.exit(0 if torch.cuda.is_available() else 1)" >nul 2>nul && (
  echo GPU destegi zaten kurulu:
  python -c "import torch; print(' torch', torch.__version__, '-', torch.cuda.get_device_name(0))"
  if "%AUTO%"=="0" pause
  exit /b 0
)

REM --- Acik goruntu servisi (port 8000) torch dosyalarini kilitler: kapat ---
set RESTART=0
if "%AUTO%"=="0" (
  for /f "tokens=5" %%p in ('netstat -ano ^| findstr /R /C:":8000 .*LISTENING"') do (
    tasklist /FI "PID eq %%p" /NH | findstr /I "python uvicorn" >nul && (
      echo Acik goruntu isleme servisi kapatiliyor - PID %%p
      taskkill /PID %%p /T /F >nul 2>nul
      set RESTART=1
    )
  )
  if "!RESTART!"=="1" timeout /t 2 /nobreak >nul
)

REM --- Kurulu surumleri koru (ultralytics uyumu bozulmasin), yalnizca CUDA'li paketi indir ---
for /f %%v in ('python -c "import torch; print(torch.__version__.split('+')[0])"') do set TORCH_V=%%v
for /f %%v in ('python -c "import torchvision; print(torchvision.__version__.split('+')[0])"') do set TV_V=%%v
echo Kurulu: torch %TORCH_V%  torchvision %TV_V%  (CPU)
echo CUDA'li paket indiriliyor (yaklasik 2.5 GB, birkac dakika surer)...

for %%c in (cu132 cu130 cu128 cu126) do (
  if not defined DONE (
    echo.
    echo --- %%c deneniyor ---
    pip install --force-reinstall --no-deps "torch==%TORCH_V%" "torchvision==%TV_V%" --index-url https://download.pytorch.org/whl/%%c && set DONE=%%c
  )
)
if not defined DONE (
  echo Ayni surumun CUDA paketi bulunamadi; en yeni CUDA'li surum kuruluyor...
  pip install --force-reinstall torch torchvision --index-url https://download.pytorch.org/whl/cu126 || goto :hata
)

echo.
python -c "import torch; ok=torch.cuda.is_available(); print('GPU kullanilabilir:', ok); print('Kart:', torch.cuda.get_device_name(0) if ok else '-')"
python -c "import torch, sys; sys.exit(0 if torch.cuda.is_available() else 1)" || goto :hata

echo.
echo ===============================================================
echo  GPU destegi kuruldu.
if "%RESTART%"=="1" (
  echo  Goruntu isleme servisi yeniden baslatiliyor: http://localhost:8000
  start "SharkPark - Goruntu Isleme (8000)" cmd /k "cd /d "%ROOT%\vision-service" && call .venv\Scripts\activate.bat && uvicorn app.main:app --host 127.0.0.1 --port 8000"
) else (
  echo  Sistemi 2_baslat.bat ile acin.
)
echo ===============================================================
if "%AUTO%"=="0" pause
exit /b 0

:hata
echo.
echo GPU kurulumu tamamlanamadi. Yukaridaki mesaja bakin.
echo Islemci (CPU) surumune geri donmek icin: pip install --force-reinstall torch torchvision
if "%AUTO%"=="0" pause
exit /b 1
