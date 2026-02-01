@echo off
REM Martinez Construction - Easy Setup Script for Windows
REM This script helps you deploy to GitHub quickly

echo ======================================
echo Martinez Construction - Easy Setup
echo ======================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed
    echo Please install git first: https://git-scm.com/downloads
    pause
    exit /b 1
)

echo Git detected
echo.

REM Get GitHub username
set /p github_user="Enter your GitHub username: "

REM Get repository name
set /p repo_name="Enter repository name (e.g., martinez-construction): "

REM Confirm
echo.
echo Summary:
echo    GitHub: https://github.com/%github_user%/%repo_name%
echo.
set /p confirm="Is this correct? (y/n): "

if /i not "%confirm%"=="y" (
    echo Cancelled
    pause
    exit /b 1
)

echo.
echo Please create a new repository on GitHub:
echo    1. Go to https://github.com/new
echo    2. Repository name: %repo_name%
echo    3. Make it PUBLIC or PRIVATE (your choice)
echo    4. DO NOT initialize with README
echo    5. Click 'Create repository'
echo.
pause

REM Initialize git
echo.
echo Setting up Git...
git init
git add .
git commit -m "Initial commit - Martinez Construction website"

REM Add remote
git remote add origin "https://github.com/%github_user%/%repo_name%.git"
git branch -M main

REM Push
echo.
echo Pushing to GitHub...
git push -u origin main

if errorlevel 1 (
    echo.
    echo Push failed. Common fixes:
    echo    1. Make sure you created the repository on GitHub
    echo    2. Check your GitHub credentials
    echo    3. Try running: git push -u origin main
    pause
    exit /b 1
)

echo.
echo SUCCESS! Code is now on GitHub
echo.
echo NEXT STEPS:
echo    1. Open EASY-DEPLOY.md
echo    2. Follow Step 1 (MongoDB ^& Cloudinary - 5 min)
echo    3. Follow Step 3 (Railway deployment - 3 min)
echo    4. Your site will be LIVE!
echo.
echo Full guide: EASY-DEPLOY.md
echo.
pause
