@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   KET NOI THU MUC NAY VOI REPO GITHUB
echo   repo: dienhong1812/giupviecdienhong
echo ============================================
echo.

git --version >nul 2>&1
if errorlevel 1 (
  echo [LOI] Chua cai Git tren may nay.
  echo Tai tai: https://git-scm.com/download/win
  echo Cai xong, chay lai file nay.
  echo.
  pause
  exit /b 1
)

if exist ".git" (
  echo Thu muc nay da la repo git roi - khong can lam gi them.
  echo.
  pause
  exit /b 0
)

echo [1/6] Tao repo git...
git init
git symbolic-ref HEAD refs/heads/main

echo [2/6] Gan dia chi GitHub...
git remote add origin https://github.com/dienhong1812/giupviecdienhong.git

echo [3/6] Tai thong tin tu GitHub...
git fetch origin
if errorlevel 1 (
  echo [LOI] Khong tai duoc tu GitHub. Kiem tra ket noi mang.
  echo.
  pause
  exit /b 1
)

echo [4/6] Gan lich su commit...
git reset --mixed origin/main

echo [5/6] Gan nhanh main...
git branch --set-upstream-to=origin/main main

echo [6/6] Kiem tra ket qua...
echo.
git status
echo.
echo ============================================
echo   XONG. Neu dong tren ghi "nothing to commit"
echo   la file tren may giong het tren GitHub.
echo ============================================
echo.
pause
