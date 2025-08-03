#!/bin/bash

echo "🚀 Deploying Abdramane's Portfolio"
echo "=================================="

# Build the project
echo "📦 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build successful"

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial portfolio commit"
    echo "✅ Git repository initialized"
    echo ""
    echo "Next steps:"
    echo "1. Create a GitHub repository"
    echo "2. Add remote: git remote add origin https://github.com/yourusername/abdramane-portfolio.git"
    echo "3. Push: git push -u origin main"
    echo "4. Deploy via AWS Amplify Console (see docs/MANUAL_DEPLOYMENT.md)"
else
    echo "📝 Committing changes..."
    git add .
    git commit -m "Update portfolio - $(date)"
    
    # Check if remote exists
    if git remote | grep -q origin; then
        echo "📤 Pushing to GitHub..."
        git push origin main
        echo "✅ Pushed to GitHub - Amplify will auto-deploy"
    else
        echo "⚠️  No remote repository configured"
        echo "Add remote: git remote add origin https://github.com/yourusername/abdramane-portfolio.git"
        echo "Then push: git push -u origin main"
    fi
fi

echo ""
echo "🎉 Deployment process complete!"
echo ""
echo "📖 For detailed deployment instructions:"
echo "   See docs/MANUAL_DEPLOYMENT.md"