# Vercel Deployment Guide

## Step 1: Push Your Code to GitHub

### 1.1 Create a GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **New repository**
3. Name it: `saas-dashboard`
4. Choose **Public** (or Private if you prefer)
5. Click **Create repository**

### 1.2 Push Code to GitHub

In your terminal (in the project directory):

```bash
git init
git add .
git commit -m "Initial commit: SaaS dashboard with Supabase integration"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/saas-dashboard.git
git push -u origin main
```

**Replace `YOUR-USERNAME`** with your GitHub username.

---

## Step 2: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up**
3. Choose **Sign up with GitHub**
4. Authorize Vercel to access your GitHub account

---

## Step 3: Deploy to Vercel

### 3.1 Import Your Project

1. After signing up, click **Add New... → Project**
2. Click **Continue with GitHub**
3. Find and select your `saas-dashboard` repository
4. Click **Import**

### 3.2 Configure Build Settings

Vercel should auto-detect these, but verify:

- **Framework:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

(These should be pre-filled. Just verify they're correct)

### 3.3 Add Environment Variables

This is **CRITICAL** - Vercel needs your Supabase credentials:

1. Under **Environment Variables**, add these:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://vvfhihlvltobbrtompqr.supabase.co/rest/v1/` |
| `VITE_SUPABASE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (your key) |

2. For each variable:
   - Paste the key name
   - Paste the value
   - Click **Add**

3. **Important:** These variables should be available for all environments (Production, Preview, Development)

### 3.4 Deploy

1. Click **Deploy**
2. Wait for the build to complete (2-3 minutes)
3. You'll see a success message with your live URL

---

## Step 4: Verify Your Production Deployment

Once deployed:

1. Vercel gives you a URL like: `https://saas-dashboard-xxx.vercel.app`
2. **Open it in your browser**
3. **Log in** with demo credentials:
   - Email: `admin@saas.com`
   - Password: `admin123`

### 4.1 Test Key Features

- [ ] **Dashboard** - Stats load from Supabase
- [ ] **Users** - List displays from Supabase
- [ ] **Tickets** - Can submit and see in database
- [ ] **Analytics** - Charts show real data
- [ ] **Dark Mode** - Toggle works
- [ ] **Settings** - Save preferences

---

## Step 5: Custom Domain (Optional)

If you want a custom domain:

1. In Vercel dashboard, go to **Settings → Domains**
2. Click **Add Domain**
3. Enter your domain (e.g., `mydashboard.com`)
4. Follow DNS setup instructions

---

## Troubleshooting

### Build Fails

**Check Vercel logs:**
1. Go to your Vercel project
2. Click **Deployments**
3. Click the failed deployment
4. Click **Logs** to see error

**Common fixes:**
- Verify environment variables are set
- Check that `npm run build` works locally
- Ensure all imports are correct

### App Won't Load Data

**Verify RLS Policies:**
1. Go to Supabase → SQL Editor
2. Run: `SELECT * FROM users;` (should return data)
3. If no data, check RLS policies are enabled

**Verify Environment Variables:**
1. In Vercel, go to **Settings → Environment Variables**
2. Confirm `VITE_API_URL` and `VITE_SUPABASE_KEY` are there
3. Redeploy after adding/fixing variables

### CORS Errors

If you see CORS errors in browser console:
1. This is **Supabase blocking the request**
2. Make sure your Supabase RLS policies are set to `USING (true)`
3. Verify the API URL is correct

---

## Security Checklist

Before going public, verify:

- [ ] **No hardcoded credentials** in code (done ✓)
- [ ] **Environment variables set** in Vercel (do this now ✓)
- [ ] **RLS policies enabled** on all tables (done ✓)
- [ ] **CORS configured** if needed (Supabase handles this)
- [ ] **Production domain uses HTTPS** (Vercel auto-does this ✓)

---

## Next Steps After Deployment

1. **Share your URL** with others to test
2. **Monitor Vercel logs** for errors
3. **Collect feedback** from users
4. **Make improvements** and redeploy (auto-deploys when you push to GitHub)

---

## Auto-Deployment

**Great news:** Once connected to GitHub, Vercel automatically deploys whenever you:
1. Push changes to the `main` branch
2. Create a pull request (preview deployment)

So your workflow is:
```bash
git add .
git commit -m "Feature: add new feature"
git push origin main
# Vercel automatically deploys! 🚀
```

---

## Getting Your Live URL

After successful deployment, Vercel shows your URL in:
- Welcome screen
- Deployments tab
- Project Settings → Domains

Format: `https://your-project-name-xxx.vercel.app`

**Share this with anyone to access your dashboard!**

