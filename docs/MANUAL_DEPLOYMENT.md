# Manual AWS Amplify Deployment Guide

## ✅ Your Portfolio is Ready!

Your portfolio builds successfully and runs perfectly on `http://localhost:3000`.

## 🚀 Deploy via AWS Amplify Console (Recommended)

### Step 1: Create GitHub Repository
```bash
# Initialize git repository
git init
git add .
git commit -m "Initial portfolio commit"

# Create repository on GitHub and push
git remote add origin https://github.com/yourusername/abdramane-portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy via Amplify Console
1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click **"New app"** → **"Host web app"**
3. Select **GitHub** as source
4. Choose your repository: `abdramane-portfolio`
5. Branch: `main`
6. Build settings (auto-detected):
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: out
       files:
         - '**/*'
   ```
7. Click **"Save and deploy"**

### Step 3: Get Your Live URL
- Deployment takes ~5 minutes
- Your site will be live at: `https://main.xxxxxx.amplifyapp.com`
- You can add a custom domain later

## 🔄 Alternative: Manual S3 + CloudFront

### Step 1: Create S3 Bucket
```bash
aws s3 mb s3://abdramane-portfolio-site --region us-west-2
```

### Step 2: Upload Built Files
```bash
aws s3 sync out/ s3://abdramane-portfolio-site --delete
```

### Step 3: Enable Static Website Hosting
```bash
aws s3 website s3://abdramane-portfolio-site --index-document index.html
```

## 💰 Cost Estimate
- **GitHub + Amplify:** FREE (within free tier limits)
- **S3 + CloudFront:** ~$0.50-$2/month
- **Custom domain:** ~$12/year (optional)

## 🔧 Update Process
After deployment, to update your site:

### Via GitHub (Amplify)
```bash
# Make changes to your content
git add .
git commit -m "Update portfolio content"
git push origin main
# Amplify auto-deploys in ~3 minutes
```

### Via S3 (Manual)
```bash
npm run build
aws s3 sync out/ s3://abdramane-portfolio-site --delete
```

## 🗑️ Easy Removal

### Remove Amplify App
1. Go to Amplify Console
2. Select your app
3. Actions → Delete app
4. Confirm deletion

### Remove S3 Resources
```bash
aws s3 rm s3://abdramane-portfolio-site --recursive
aws s3 rb s3://abdramane-portfolio-site
```

## ✅ Your Portfolio Features
- ✅ **Responsive design** - Works on all devices
- ✅ **Professional layout** - Clean, modern design
- ✅ **Easy updates** - Edit `src/data/portfolio.json`
- ✅ **Fast loading** - Optimized static site
- ✅ **SEO ready** - Proper meta tags and structure

## 🔮 Next Steps
1. **Deploy now** using GitHub + Amplify (recommended)
2. **Customize content** in `src/data/portfolio.json`
3. **Add project images** to `public/images/`
4. **Phase 2:** Add Bedrock AI resume generation (see `BEDROCK_INTEGRATION.md`)

Your portfolio is production-ready! 🎉