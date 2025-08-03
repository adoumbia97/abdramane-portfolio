# Professional Portfolio Website

## Project Overview
A modern Next.js portfolio website with AWS Bedrock integration for AI-powered resume generation.

## Tech Stack
- **Frontend:** Next.js 14, React, TypeScript, Tailwind CSS
- **Deployment:** AWS Amplify
- **AI Integration:** AWS Bedrock (Claude-3)
- **Backend:** AWS Lambda, API Gateway
- **Storage:** AWS S3

## Project Structure
```
cv_app/
├── src/
│   ├── app/                 # Next.js app router
│   ├── components/          # Reusable components
│   ├── lib/                 # Utilities and AWS config
│   └── data/               # Portfolio content (JSON)
├── amplify/                # AWS Amplify configuration
├── public/                 # Static assets
└── docs/                   # Documentation
```

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Local Development
```bash
npm run dev
```

### 3. Deploy to AWS Amplify
```bash
amplify init
amplify push
```

## AWS Services Used

### Core Services
- **AWS Amplify:** Hosting and CI/CD
- **AWS Bedrock:** AI resume generation
- **AWS Lambda:** Serverless functions
- **API Gateway:** REST API endpoints
- **S3:** File storage

### Estimated Monthly Costs
- Amplify Hosting: $0 (free tier)
- Bedrock (40 requests): $0.04-$0.60
- Lambda/API Gateway: $0 (free tier)
- **Total: ~$0.05-$0.61/month**

## Easy Removal Guide

### 1. Delete AWS Resources
```bash
# Remove Amplify app
amplify delete

# Or via AWS Console:
# 1. Go to AWS Amplify Console
# 2. Select your app
# 3. Click "Actions" → "Delete app"
```

### 2. Clean Up Local Files
```bash
# Remove AWS configuration
rm -rf amplify/
rm -f aws-exports.js
rm -f .amplifyrc

# Remove node modules
rm -rf node_modules/
rm -f package-lock.json
```

### 3. Verify Cleanup
- Check AWS Console for any remaining resources
- Verify no charges in AWS Billing

## Content Management
- Edit `/src/data/portfolio.json` for content updates
- Add images to `/public/images/`
- Update resume data in `/src/data/resume-data.json`

## Features
- ✅ Responsive design
- ✅ Professional layout
- ✅ Easy content updates
- 🔄 AI resume generation (Phase 2)
- 🔄 Interactive project demos (Phase 2)

## Development Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Support
For issues or questions, refer to:
- AWS Amplify Documentation
- Next.js Documentation
- This README file