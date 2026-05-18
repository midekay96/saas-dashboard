# Production Build Checklist

## ✅ Pre-Build Requirements

### Backend Setup (Choose One)
- [ ] **Supabase** - Created account, database ready
- [ ] **Firebase** - Project set up, Firestore ready
- [ ] **Node.js API** - Server running locally at http://localhost:3000
- [ ] **Existing API** - Have API URL ready
- [ ] **Mock API** - Will deploy as-is (data resets on redeploy)

### Environment Configuration
- [ ] Created `.env.production` file
- [ ] Set `VITE_API_URL=` with real API endpoint
- [ ] Set `VITE_N8N_WEBHOOK_URL=` if using n8n
- [ ] Verified no sensitive data in code

### Code Review
- [ ] No console.log in production code ✅
- [ ] All form validation working ✅
- [ ] Dark mode tested ✅
- [ ] All pages responsive
- [ ] API endpoints configured correctly

---

## 🏗️ Build Commands

```bash
# 1. Navigate to project
cd saas-dashboard

# 2. Install dependencies
npm install

# 3. Build for production
npm run build

# 4. Test production build locally
npm run preview

# 5. Deploy to Vercel (automatic from GitHub)
git push origin main
```

---

## 📦 Build Output

After `npm run build`, check that:
- [ ] `dist/` folder created
- [ ] `dist/index.html` exists (main file)
- [ ] `dist/assets/` folder has `.js` and `.css` files
- [ ] No errors in build output
- [ ] Build size reasonable (~200KB gzipped)

---

## 🚀 Vercel Deployment

### Setup (One-time)
- [ ] GitHub account created
- [ ] Project pushed to GitHub
- [ ] Vercel account created at vercel.com
- [ ] GitHub repo connected to Vercel

### Configuration
- [ ] Environment variables added in Vercel Settings
- [ ] `VITE_API_URL` set correctly
- [ ] `VITE_N8N_WEBHOOK_URL` set (if using)

### Deploy
- [ ] Build succeeds in Vercel
- [ ] Domain assigned (*.vercel.app)
- [ ] HTTPS enabled automatically
- [ ] Site accessible at https://your-app.vercel.app

---

## ✨ Post-Deployment Testing

### Functionality
- [ ] Login page works
- [ ] Dashboard loads with real data
- [ ] Users page displays users
- [ ] Edit user modal works
- [ ] Delete user with confirmation works
- [ ] Form validation works
- [ ] Error messages display

### Features
- [ ] Dark mode toggle works
- [ ] Ticket submission works
- [ ] Search/filter functional
- [ ] Pagination works
- [ ] All API calls succeed
- [ ] Toast notifications appear

### Performance
- [ ] Page loads quickly (< 3s)
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Images load properly
- [ ] Smooth transitions

---

## 🔒 Security Check

- [ ] No API keys in code
- [ ] Environment variables used
- [ ] HTTPS enabled
- [ ] CORS configured
- [ ] No debug logs visible
- [ ] Form inputs sanitized
- [ ] Authentication working

---

## 📊 Final Verification

```bash
# Check build succeeds
npm run build

# Check no errors
npm run lint

# Test production locally
npm run preview

# Verify all endpoints
curl https://your-api.com/api/users
```

---

## ✅ Ready to Deploy?

You're ready when ALL these are true:
1. ✅ Backend API running or ready
2. ✅ `.env.production` configured
3. ✅ `npm run build` succeeds
4. ✅ `npm run preview` works locally
5. ✅ GitHub repo created
6. ✅ Vercel account set up

---

## 🎯 Deployment Time Estimate

| Task | Time |
|------|------|
| Backend setup (Supabase) | 10 min |
| Environment setup | 5 min |
| Build project | 1 min |
| Test locally | 5 min |
| Push to GitHub | 2 min |
| Vercel deployment | 3 min |
| **Total** | **~30 min** |

---

## 💡 Pro Tips

1. **Keep .env.production secret** - Add to .gitignore
2. **Monitor Vercel logs** - Check for errors post-deploy
3. **Test all features** - Don't skip the testing checklist
4. **Keep backups** - Have db backups ready
5. **Plan updates** - Vercel auto-deploys on git push

---

## 🚨 Troubleshooting

**Build fails**
- Check Node.js version: `node --version` (needs v16+)
- Clear cache: `rm -rf node_modules && npm install`
- Check for syntax errors in code

**API calls fail**
- Verify `VITE_API_URL` in `.env.production`
- Check backend CORS settings
- Test endpoint directly: `curl https://your-api.com/api/users`

**Environment variables not working**
- Rebuild after adding variables
- Restart dev server
- Check variable names match exactly

**Vercel deployment fails**
- Check build logs in Vercel dashboard
- Verify GitHub repo is public (if using GitHub)
- Check all environment variables added

---

## 📝 Notes

- Production database should be secure
- Regular backups recommended
- Monitor error logs
- Plan for scalability

---

**Ready to build for production? Let's do it!** 🚀
