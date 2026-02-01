#!/bin/bash

# Martinez Construction - Easy Setup Script
# This script helps you deploy to GitHub quickly

echo "🚀 Martinez Construction - Easy Setup"
echo "======================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install git first:"
    echo "   https://git-scm.com/downloads"
    exit 1
fi

echo "✅ Git detected"
echo ""

# Get GitHub username
read -p "Enter your GitHub username: " github_user

# Get repository name
read -p "Enter repository name (e.g., martinez-construction): " repo_name

# Confirm
echo ""
echo "📋 Summary:"
echo "   GitHub: https://github.com/$github_user/$repo_name"
echo ""
read -p "Is this correct? (y/n): " confirm

if [ "$confirm" != "y" ]; then
    echo "❌ Cancelled"
    exit 1
fi

echo ""
echo "📝 Please create a new repository on GitHub:"
echo "   1. Go to https://github.com/new"
echo "   2. Repository name: $repo_name"
echo "   3. Make it PUBLIC or PRIVATE (your choice)"
echo "   4. DO NOT initialize with README"
echo "   5. Click 'Create repository'"
echo ""
read -p "Press ENTER when you've created the repository..."

# Initialize git
echo ""
echo "🔧 Setting up Git..."
git init
git add .
git commit -m "Initial commit - Martinez Construction website"

# Add remote
git remote add origin "https://github.com/$github_user/$repo_name.git"
git branch -M main

# Push
echo ""
echo "📤 Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Code is now on GitHub"
    echo ""
    echo "🎯 NEXT STEPS:"
    echo "   1. Open EASY-DEPLOY.md"
    echo "   2. Follow Step 1 (MongoDB & Cloudinary - 5 min)"
    echo "   3. Follow Step 3 (Railway deployment - 3 min)"
    echo "   4. Your site will be LIVE! 🎉"
    echo ""
    echo "📖 Full guide: EASY-DEPLOY.md"
else
    echo ""
    echo "❌ Push failed. Common fixes:"
    echo "   1. Make sure you created the repository on GitHub"
    echo "   2. Check your GitHub credentials"
    echo "   3. Try running: git push -u origin main"
fi
