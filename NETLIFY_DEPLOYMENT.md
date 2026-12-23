# Netlify Deployment Guide

This guide will help you deploy the Sukoon Frontend to a new Netlify account.

## Prerequisites

1. A Netlify account (sign up at https://app.netlify.com)
2. Git repository (GitHub, GitLab, or Bitbucket)
3. Node.js 18+ installed locally (for testing)

## Step 1: Prepare Your Repository

1. Make sure your code is committed and pushed to your Git repository:
   ```bash
   git add .
   git commit -m "Prepare for Netlify deployment"
   git push origin main
   ```

## Step 2: Deploy to Netlify

### Option A: Deploy via Netlify UI (Recommended for first-time setup)

1. **Log in to Netlify**
   - Go to https://app.netlify.com
   - Sign up or log in with your account

2. **Add a New Site**
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider (GitHub, GitLab, or Bitbucket)
   - Authorize Netlify to access your repositories

3. **Configure Build Settings**
   - Select your repository: `sukoon-frontend-main`
   - Netlify should auto-detect the settings from `netlify.toml`:
     - **Build command**: `npm install --legacy-peer-deps && npm run build`
     - **Publish directory**: `public`
     - **Node version**: 18

4. **Deploy**
   - Click "Deploy site"
   - Netlify will start the build process
   - Wait for the build to complete (usually 3-5 minutes)

### Option B: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize and Deploy**
   ```bash
   cd /Users/satish/Documents/circuslogic/sukoon-frontend-main
   netlify init
   ```
   - Follow the prompts to create a new site
   - Choose your build settings (or use defaults from netlify.toml)

4. **Deploy**
   ```bash
   netlify deploy --prod
   ```

## Step 3: Configure Environment Variables (If Needed)

Currently, the Strapi API credentials are hardcoded in `gatsby-config.js`. If you want to use environment variables instead:

1. Go to your Netlify site dashboard
2. Navigate to **Site settings** → **Environment variables**
3. Add any required variables (if you refactor the code to use env vars)

## Step 4: Custom Domain (Optional)

1. Go to **Site settings** → **Domain management**
2. Click "Add custom domain"
3. Follow the instructions to configure your domain

## Step 5: Verify Deployment

1. Visit your Netlify site URL (format: `https://your-site-name.netlify.app`)
2. Test key pages:
   - Homepage
   - `/psychiatrist-hyderabad/`
   - Other important routes

## Build Configuration

The project uses:
- **Build command**: `npm install --legacy-peer-deps && npm run build`
- **Publish directory**: `public`
- **Node version**: 18

These settings are configured in `netlify.toml` and will be automatically detected by Netlify.

## Troubleshooting

### Build Fails

1. Check the build logs in Netlify dashboard
2. Common issues:
   - **Dependency conflicts**: Already handled with `--legacy-peer-deps` flag
   - **Memory issues**: Netlify provides 1.5GB by default (usually sufficient)
   - **Build timeout**: Default is 15 minutes (should be enough)

### Site Not Loading

1. Check that the build completed successfully
2. Verify the publish directory is `public`
3. Check for JavaScript errors in browser console

### Strapi API Issues

- The Strapi API URL is: `https://sukoon-faq.onrender.com/`
- Ensure the API is accessible and the access token is valid
- Check build logs for any API connection errors

## Continuous Deployment

Once connected to Git, Netlify will automatically:
- Deploy on every push to the main branch
- Create preview deployments for pull requests
- Show build status in your Git provider

## Support

For Netlify-specific issues, check:
- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Community](https://community.netlify.com/)







