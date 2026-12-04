@echo off
chcp 65001 >nul
REM SharkPark - Backend (xUnit), goruntu servisi ve tahmin servisi (pytest) testlerini calistirir
set ROOT=%~dp0..
echo.
echo ===== Backend testleri (dotnet test) =====
cd /d "%ROOT%\backend"
REM Derleme ciktisi ayri klasore yazilir: sistem aciksa calisan backend dosyalari kilitler
dotnet test --nologo --artifacts-path "%ROOT%\backend\.test-artifacts" --logger "console;verbosity=normal"
set B=%errorlevel%
if %B%==0 (echo BACKEND TESTLERI GECTI) else (echo BACKEND TESTLERINDE HATA VAR)
echo.
echo ===== Goruntu isleme testleri (pytest) =====
cd /d "%ROOT%\vision-service"
call .venv\Scripts\activate.bat
python -m pytest -q
set V=%errorlevel%
call deactivate
echo.
echo ===== Tahmin servisi testleri (pytest) =====
set F=0
cd /d "%ROOT%\forecast-service"
if exist .venv\Scripts\activate.bat (
  call .venv\Scripts\activate.bat
  python -m pytest -q
  if errorlevel 1 set F=1
  call deactivate
) else (
  echo forecast-service\.venv yok - once scripts\1_kurulum.bat ya da scripts\tahmin_servisi.bat calistirin.
)
echo.
if %B%==0 if %V%==0 if %F%==0 (echo TUM TESTLER GECTI & goto :son)
echo BAZI TESTLER BASARISIZ - yukaridaki ciktiya bakin.
:son
pause
