@echo off
echo ========================================================
echo Deploying to GitHub and GitHub Pages...
echo ========================================================

echo Removing old remote if exists...
git remote remove origin 2>nul

echo Adding new remote for portfolio1...
git remote add origin https://github.com/dharanidharan-1107/portfolio1.git

echo Adding files...
git add .

echo Committing...
git commit -m "Updated to portfolio1"

echo Changing branch to main...
git branch -M main

echo Pushing to GitHub...
git push -u origin main

echo Running deploy...
call npm run deploy

echo ========================================================
echo Deployment Complete!
echo You can check the link: https://dharanidharan-1107.github.io/portfolio1
echo ========================================================
pause
