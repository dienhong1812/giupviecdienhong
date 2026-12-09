@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   DAY THAY DOI TREN MAY LEN GITHUB
echo ============================================
echo.

if not exist ".git" (
  echo [LOI] Chua ket noi git. Chay file 1-ket-noi-github.bat truoc.
  echo.
  pause
  exit /b 1
)

echo Nhung file da thay doi:
git status --short
echo.

git diff --quiet && git diff --cached --quiet
if not errorlevel 1 (
  echo Khong co thay doi nao de day len.
  echo.
  pause
  exit /b 0
)

set /p MSG="Mo ta thay doi (Enter de dung mac dinh): "
if "%MSG%"=="" set MSG=Cap nhat website

git add -A
git commit -m "%MSG%"

echo.
echo Dang day len GitHub...
echo (Neu hien cua so dang nhap GitHub, dang nhap bang tai khoan dienhong1812)
echo.
git push origin main
if errorlevel 1 (
  echo.
  echo [LOI] Day len khong thanh cong. Thuong la do chua dang nhap GitHub.
  echo.
  pause
  exit /b 1
)

echo.
echo ============================================
echo   XONG. Website se cap nhat sau 1-2 phut.
echo ============================================
echo.
pause
