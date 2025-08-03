# AWS Bedrock Integration Guide

## Phase 2: AI Resume Generation Feature

### Overview
This feature will allow users to input a job description and generate a tailored resume using AWS Bedrock's Claude-3 model.

### Architecture
```
User Input → API Gateway → Lambda Function → Bedrock → Tailored Resume
```

### Implementation Steps

#### 1. Add API and Function
```bash
amplify add api
amplify add function
```

#### 2. Lambda Function Code
Create `/amplify/backend/function/generateResume/src/index.js`:

```javascript
const AWS = require('aws-sdk');
const bedrock = new AWS.BedrockRuntime({ region: 'us-east-1' });

exports.handler = async (event) => {
  try {
    const { jobDescription } = JSON.parse(event.body);
    
    const prompt = `
    Based on this job description, tailor the following resume:
    
    Job Description: ${jobDescription}
    
    Resume Data: [Your resume data here]
    
    Please provide a tailored resume that highlights relevant experience and skills.
    `;

    const params = {
      modelId: 'anthropic.claude-3-haiku-20240307-v1:0',
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify({
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 4000,
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
    };

    const response = await bedrock.invokeModel(params).promise();
    const result = JSON.parse(response.body.toString());
    
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': '*'
      },
      body: JSON.stringify({
        tailoredResume: result.content[0].text
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
```

#### 3. Frontend Integration
Add to `/src/components/ResumeGenerator.tsx`:

```typescript
'use client'

import { useState } from 'react'

export default function ResumeGenerator() {
  const [jobDescription, setJobDescription] = useState('')
  const [tailoredResume, setTailoredResume] = useState('')
  const [loading, setLoading] = useState(false)

  const generateResume = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/generate-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription })
      })
      const data = await response.json()
      setTailoredResume(data.tailoredResume)
    } catch (error) {
      console.error('Error:', error)
    }
    setLoading(false)
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">AI Resume Generator</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">
            Job Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full h-64 p-3 border rounded-lg"
            placeholder="Paste the job description here..."
          />
          <button
            onClick={generateResume}
            disabled={loading || !jobDescription}
            className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Generate Tailored Resume'}
          </button>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">
            Tailored Resume
          </label>
          <div className="w-full h-64 p-3 border rounded-lg bg-gray-50 overflow-y-auto">
            {tailoredResume || 'Generated resume will appear here...'}
          </div>
        </div>
      </div>
    </div>
  )
}
```

### Cost Estimation

#### Bedrock Pricing (Claude-3 Haiku)
- Input tokens: $0.00025 per 1K tokens
- Output tokens: $0.00125 per 1K tokens
- Average request: ~$0.001

#### Monthly Usage (40 requests)
- Total cost: ~$0.04/month
- Annual cost: ~$0.48/year

### Security Considerations

#### IAM Permissions
Lambda execution role needs:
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

#### Rate Limiting
- Implement request throttling
- Add user authentication
- Monitor API usage

### Testing
```bash
# Test locally
amplify mock api

# Deploy and test
amplify push
```

### Monitoring
- CloudWatch logs for Lambda function
- API Gateway metrics
- Bedrock usage in AWS Console

### Cleanup
```bash
# Remove AI features only
amplify remove function
amplify remove api
amplify push

# Keep hosting intact
```