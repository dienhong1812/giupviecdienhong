@echo off
rem Day thay doi len GitHub, khong hoi gi, ghi ket qua ra file de kiem tra.
cd /d "%~dp0"
set GIT_TERMINAL_PROMPT=0
set LOG=ket-qua-day-len.txt

echo ===== BAT DAU %date% %time% ===== > "%LOG%"
echo. >> "%LOG%"

rem Khai bao danh tinh cho rieng kho nay (khong dung --global, khong dung den may)
git config user.name "dienhong1812" >> "%LOG%" 2>&1
git config user.email "dienhong1812@gmail.com" >> "%LOG%" 2>&1
git rm --cached -q "%LOG%" >> nul 2>&1

echo --- FILE THAY DOI --- >> "%LOG%"
git status --short >> "%LOG%" 2>&1
echo. >> "%LOG%"

echo --- COMMIT --- >> "%LOG%"
git add -A >> "%LOG%" 2>&1
git commit -m "Them bot chat tra loi tu dong tren website" >> "%LOG%" 2>&1
echo (ma ket thuc commit: %errorlevel%) >> "%LOG%"
echo. >> "%LOG%"

echo --- PUSH --- >> "%LOG%"
git push origin main >> "%LOG%" 2>&1
echo (ma ket thuc push: %errorlevel%) >> "%LOG%"
echo. >> "%LOG%"

echo --- TRANG THAI SAU CUNG --- >> "%LOG%"
git log --oneline -3 >> "%LOG%" 2>&1
git status --short >> "%LOG%" 2>&1
echo ===== XONG %time% ===== >> "%LOG%"

exit
