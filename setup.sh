#!/bin/bash

echo "🚀 Setting up Abdramane's Portfolio Website"
echo "=========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Create placeholder images directory
mkdir -p public/images
echo "📁 Created images directory"

# Test build
echo "🔨 Testing build..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build successful"

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update your information in src/data/portfolio.json"
echo "2. Add your project images to public/images/"
echo "3. Run 'npm run dev' to start development server"
echo "4. Follow docs/AWS_SETUP.md to deploy to AWS Amplify"
echo ""
echo "For AI resume generation (Phase 2):"
echo "- See docs/BEDROCK_INTEGRATION.md"
echo ""
echo "For easy removal:"
echo "- See README.md 'Easy Removal Guide' section"