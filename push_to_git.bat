@echo off
echo ===================================================
echo  MatchDay Live - Git Push Helper Script
echo ===================================================
echo.

:: Check if git is installed
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in your system PATH.
    echo Please install Git from https://git-scm.com/ and try again.
    echo.
    pause
    exit /b
)

echo [1/5] Initializing Git repository...
git init

echo [2/5] Setting remote origin...
:: Remove remote origin if it already exists, then add
git remote remove origin >nul 2>nul
git remote add origin https://github.com/iwualasixtus22/20221336792.git

echo [3/5] Renaming main branch...
git branch -M main

echo [4/5] Staging files...
git add .

echo [5/5] Committing files...
git commit -m "Initial commit: MatchDay Live web application"

echo.
echo [INFO] Ready to push to GitHub!
echo You may be prompted to log in to GitHub in your browser.
echo.
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo [SUCCESS] Code pushed successfully to https://github.com/iwualasixtus22/20221336792.git!
) else (
    echo.
    echo [WARNING] Git push encountered an error. Please verify your repository permissions or network.
)

echo.
pause
