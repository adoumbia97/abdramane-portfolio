# AWS Amplify Setup Guide

## Phase 1: Basic Portfolio Deployment

### Prerequisites
- AWS Account
- AWS CLI installed and configured
- Node.js 18+ installed

### Step 1: Install Amplify CLI
```bash
npm install -g @aws-amplify/cli
amplify configure
```

### Step 2: Initialize Amplify Project
```bash
cd /Users/abdra/Documents/Dev/cv_app
amplify init
```

**Configuration:**
- Project name: `abdramane-portfolio`
- Environment: `dev`
- Default editor: `Visual Studio Code`
- App type: `javascript`
- Framework: `react`
- Source directory: `src`
- Distribution directory: `out`
- Build command: `npm run build`
- Start command: `npm run dev`

### Step 3: Add Hosting
```bash
amplify add hosting
```
- Select: `Amazon CloudFront and S3`
- Choose: `PROD (S3 with CloudFront using HTTPS)`

### Step 4: Deploy
```bash
npm run build
amplify publish
```

## Phase 2: Bedrock Integration (Future)

### Step 1: Add API
```bash
amplify add api
```
- Select: `REST`
- API name: `resumeGenerator`
- Path: `/generate-resume`

### Step 2: Add Function
```bash
amplify add function
```
- Function name: `generateResume`
- Runtime: `NodeJS`
- Template: `Hello World`

### Step 3: Configure Bedrock Access
Add to Lambda function IAM role:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "bedrock:InvokeModel"
      ],
      "Resource": "arn:aws:bedrock:*:*:foundation-model/anthropic.claude-3-haiku-*"
    }
  ]
}
```

## Cost Monitoring

### Set Up Billing Alerts
1. Go to AWS Billing Console
2. Create budget for $5/month
3. Set alerts at 80% and 100%

### Monitor Usage
- Check Amplify Console for build minutes
- Monitor Bedrock API calls in CloudWatch
- Review S3 storage usage

## Cleanup Instructions

### Complete Removal
```bash
# Delete Amplify app
amplify delete

# Verify in AWS Console:
# - CloudFormation stacks deleted
# - S3 buckets removed
# - CloudFront distributions deleted
# - Lambda functions removed (if any)
```

### Partial Cleanup (Keep hosting, remove AI features)
```bash
amplify remove function
amplify remove api
amplify push
```

## Security Best Practices

### Environment Variables
- Never commit AWS credentials
- Use Amplify environment variables for sensitive data
- Rotate access keys regularly

### API Security
- Enable CORS properly
- Add rate limiting
- Validate all inputs

### Monitoring
- Enable CloudTrail
- Set up CloudWatch alarms
- Monitor unusual API usage