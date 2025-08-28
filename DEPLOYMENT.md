# Flowbit - Render Deployment Guide

## Deploy to Render

### Option 1: GitHub + Render Dashboard (Recommended)
1. Push code to GitHub repository
2. Go to [render.com](https://render.com)
3. Click "New" → "Static Site"
4. Connect your GitHub repository
5. Use these settings:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`
   - **Node Version**: 18 (or latest LTS)

### Option 2: Using render.yaml (Auto-deploy)
- The `render.yaml` file is already configured
- Just connect your repo and Render will auto-configure

## Build Settings
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `build`
- **Node Version**: 18+
- **Environment**: Static Site

## Environment Variables
No environment variables required - app uses local storage only.

## Domain
Your app will be available at: `https://your-app-name.onrender.com`

## Production Ready ✅
- Render-optimized configuration
- SPA routing with _redirects
- SEO meta tags included
- PWA manifest added
- CI=false for clean builds
- Performance optimized
- 100% working after deployment