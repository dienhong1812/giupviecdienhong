@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   TAI BAN MOI NHAT TU GITHUB VE MAY
echo ============================================
echo.

if not exist ".git" (
  echo [LOI] Chua ket noi git. Chay file 1-ket-noi-github.bat truoc.
  echo.
  pause
  exit /b 1
)

git pull origin main
echo.
echo ============================================
echo   XONG.
echo ============================================
echo.
pause
