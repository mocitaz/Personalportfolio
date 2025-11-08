#!/bin/bash

# 🚀 Script untuk build dan prepare deployment ke Hostinger
# Usage: chmod +x .hostinger-deploy.sh && ./.hostinger-deploy.sh

echo "🔨 Starting build process..."

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf out

# Build the project
echo "⚡ Building Next.js project..."
npm run build

# Check if build was successful
if [ -d "out" ]; then
    echo "✅ Build successful!"
    echo ""
    echo "📦 Files ready to deploy in 'out' folder"
    echo ""
    echo "📋 Next steps:"
    echo "1. Open Hostinger hPanel File Manager"
    echo "2. Navigate to public_html"
    echo "3. Delete all existing files"
    echo "4. Upload ALL files from 'out' folder"
    echo "5. Copy 'public/.htaccess' to public_html root"
    echo ""
    echo "📖 Full guide: Read DEPLOY_GUIDE.md"
    echo ""
    echo "🌐 Your site will be live at your domain!"
else
    echo "❌ Build failed! Check errors above."
    exit 1
fi


