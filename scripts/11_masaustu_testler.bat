@echo off
chcp 65001 >nul
REM ===================================================================
REM  SharkPark - Masaustu (Tauri) testleri
REM    1) Rust kabugu      : cargo test --locked (desktop\src-tauri)
REM    2) Masaustu CI      : vitest run --root ci (desktop)
REM    3) Arayuz (React)   : npm test (frontend; masaustu kopru testleri dahil)
REM  Cikti ayrica desktop\masaustu-test.log dosyasina yazilir.
REM ===================================================================
setlocal
set "ROOT=%~dp0.."
set "LOG=%ROOT%\desktop\masaustu-test.log"
cd /d "%ROOT%"
where node >nul 2>nul || (echo HATA: Node.js bulunamadi. https://nodejs.org adresinden 22 LTS kurun. & pause & exit /b 1)

echo ===== Rust (cargo test --locked) ===== > "%LOG%"
set R=1
where cargo >nul 2>nul
if errorlevel 1 (
  echo HATA: Rust bulunamadi. https://rustup.rs adresinden kurun. >> "%LOG%"
) else (
  cargo test --locked --manifest-path desktop\src-tauri\Cargo.toml >> "%LOG%" 2>&1
  call set R=%%errorlevel%%
)
echo RUST_SONUC=%R% >> "%LOG%"

echo ===== Masaustu CI testleri (vitest) ===== >> "%LOG%"
if not exist "%ROOT%\desktop\node_modules\vitest\package.json" (
  pushd "%ROOT%\desktop"
  call npm ci >> "%LOG%" 2>&1
  popd
)
pushd "%ROOT%\desktop"
call npx vitest run --root ci >> "%LOG%" 2>&1
set D=%errorlevel%
popd
echo MASAUSTU_SONUC=%D% >> "%LOG%"

echo ===== Arayuz testleri (vitest) ===== >> "%LOG%"
pushd "%ROOT%\frontend"
call npm test >> "%LOG%" 2>&1
set F=%errorlevel%
popd
echo ARAYUZ_SONUC=%F% >> "%LOG%"

type "%LOG%"
echo.
if %R%==0 if %D%==0 if %F%==0 (echo MASAUSTU TESTLERI GECTI & goto :son)
echo BAZI TESTLER BASARISIZ - yukaridaki ciktiya veya desktop\masaustu-test.log dosyasina bakin.
:son
pause
