@echo off
echo ============================================
echo  Portfolio Deploy to GitHub Pages
echo ============================================
echo.

cd /d "%~dp0"

:: Remove stale git lock if present
if exist ".git\index.lock" (
    del /f ".git\index.lock"
    echo Cleaned stale git lock.
)

:: Remove old .git if broken, start fresh
if exist ".git" (
    echo Found existing .git folder — using it.
) else (
    git init
)

git config user.email "u.ashfaqahamed@gmail.com"
git config user.name "Ashfaq Ahamed U"

git add .
git commit -m "portfolio update — Neural Pulse theme"

git branch -M main

:: Check if remote already exists
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    git remote add origin https://github.com/Ashfaq9112/Ashfaq9112.github.io.git
)

echo.
echo Pushing to GitHub...
echo (You will be prompted for your GitHub username + Personal Access Token)
echo.
git push -u origin main

echo.
echo ============================================
echo  Done! Visit https://ashfaq9112.github.io
echo  (GitHub Pages may take 1-2 mins to go live)
echo ============================================
pause
