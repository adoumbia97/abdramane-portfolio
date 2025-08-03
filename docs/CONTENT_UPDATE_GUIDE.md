# Content Update Guide

## Quick Updates

### Personal Information
Edit `/src/data/portfolio.json`:

```json
{
  "personal": {
    "name": "Your Name",
    "title": "Your Title",
    "email": "your.email@example.com",
    "bio": "Your professional bio..."
  }
}
```

### Adding New Experience
Add to the `experience` array:

```json
{
  "title": "New Position",
  "company": "Company Name",
  "period": "2024 - Present",
  "location": "City, Country",
  "description": "Brief description of role",
  "achievements": [
    "Achievement 1",
    "Achievement 2"
  ]
}
```

### Adding New Projects
Add to the `projects` array:

```json
{
  "title": "Project Name",
  "description": "Project description",
  "technologies": ["Tech1", "Tech2"],
  "image": "/images/project-name.jpg",
  "github": "https://github.com/username/repo",
  "demo": "https://demo-url.com",
  "featured": true
}
```

### Adding Project Images
1. Add image files to `/public/images/`
2. Update the `image` field in project data
3. Recommended size: 800x600px, optimized for web

## Deployment After Updates

### Local Testing
```bash
npm run dev
# Test at http://localhost:3000
```

### Deploy to Production
```bash
npm run build
amplify publish
```

## Advanced Customization

### Styling Changes
- Edit `/src/app/globals.css` for global styles
- Modify Tailwind classes in components
- Update `/tailwind.config.js` for theme changes

### Adding New Sections
1. Create component in `/src/components/`
2. Import and add to `/src/app/page.tsx`
3. Update navigation in `/src/components/Header.tsx`

### SEO Optimization
Update `/src/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Name - Portfolio',
  description: 'Your professional description',
  keywords: 'your, keywords, here',
  openGraph: {
    title: 'Your Name - Portfolio',
    description: 'Your description',
    url: 'https://your-domain.com',
    images: ['/images/og-image.jpg'],
  }
}
```

## Content Best Practices

### Writing Effective Descriptions
- Use action verbs (developed, implemented, led)
- Include quantifiable results (increased by 25%)
- Keep descriptions concise but informative
- Tailor content to your target audience

### Project Showcase Tips
- Lead with your most impressive projects
- Include diverse project types
- Provide clear descriptions of your role
- Link to live demos when possible

### Professional Tone
- Maintain consistency across all sections
- Use professional language
- Proofread all content
- Keep information current and relevant