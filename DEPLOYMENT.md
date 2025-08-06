# Deployment Guide - Vercel

## 🚀 Deploying to Vercel

### Step 1: Prepare Your Repository
1. Make sure all your changes are committed to GitHub
2. Ensure your repository is public or you have a Vercel Pro account

### Step 2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect it's a Next.js project

### Step 3: Configure Build Settings
- **Framework Preset**: Next.js (auto-detected)
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)
- **Install Command**: `npm install` (default)

### Step 4: Environment Variables (if needed)
If you have any environment variables, add them in the Vercel dashboard:
- Go to Project Settings → Environment Variables
- Add any required variables

### Step 5: Deploy
1. Click "Deploy"
2. Vercel will build and deploy your portfolio
3. Your site will be available at `https://your-project-name.vercel.app`

### Step 6: Custom Domain (Optional)
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS settings as instructed

## 🔧 Post-Deployment

### Update Links
After deployment, update these URLs in your code:
- `app/layout.tsx` - Update OpenGraph URL
- `app/sitemap.ts` - Update sitemap URLs
- `public/robots.txt` - Update sitemap URL

### Performance Optimization
- Vercel automatically optimizes your Next.js app
- Images are automatically optimized
- Static assets are cached globally

### Monitoring
- Check Vercel Analytics for performance insights
- Monitor build logs for any issues
- Set up notifications for deployment status

## 🐛 Troubleshooting

### Common Issues
1. **Build Failures**: Check build logs in Vercel dashboard
2. **Missing Dependencies**: Ensure all dependencies are in `package.json`
3. **Environment Variables**: Verify all required env vars are set
4. **Image Optimization**: Use Next.js Image component for better performance

### Support
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Community](https://github.com/vercel/vercel/discussions)

---

Your portfolio is now live! 🎉 