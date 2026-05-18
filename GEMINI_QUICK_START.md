# Gemini API - Quick Start Checklist

## ✅ What I've Already Done

- ✅ Updated `src/hooks/useTickets.js` with Gemini support
- ✅ Updated `.env` with Gemini API key placeholder
- ✅ Created `GEMINI_SETUP_GUIDE.md` with detailed instructions

## 📋 What You Need to Do (4 Simple Steps)

### Step 1: Get Your API Key (2 minutes)

1. Go to: https://makersuite.google.com/app/apikey
2. Click **"Create API key"**
3. Copy your key
4. Keep it safe!

### Step 2: Add Key to `.env` (1 minute)

Edit: `saas-dashboard/.env`

Find this line:
```env
VITE_GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
```

Replace `YOUR_GEMINI_API_KEY_HERE` with your actual key.

**Example:**
```env
VITE_GEMINI_API_KEY=AIzaSyDa2Z3X4C5B6V7N8M9L0K1J2H3G4F5E6D
```

**Save the file.**

### Step 3: Test Locally (2 minutes)

```bash
# Navigate to project
cd "C:\Users\HP\SaaS Admin Dashboard\saas-dashboard"

# Start dev server
npm run dev
```

Then:
1. Open http://localhost:5173/tickets
2. Fill in the form with test data
3. Click "Submit Ticket"
4. Wait 2-3 seconds
5. You should see a ticket with AI suggestions!

### Step 4: Build for Production (1 minute)

```bash
npm run build
npm run preview
```

Test at http://localhost:4173/tickets

---

## ✨ That's It!

When you're ready to deploy:

1. Add `VITE_GEMINI_API_KEY` to Vercel environment variables
2. Deploy to Vercel
3. Done! Your tickets will work with Gemini AI

---

## 🔍 How to Know It's Working

✅ Submit a ticket and AI suggests:
- **Category**: Billing, Bug, Feature, Account, or General
- **Priority**: Critical, High, Medium, or Low
- **Suggested Reply**: Professional customer response

Example:
```
Category: Account
Priority: High
Reply: "We're investigating your account access issue..."
```

---

## 🚨 If It Doesn't Work

### "API key not configured"
- Check `.env` has the key
- Restart server: Ctrl+C, then `npm run dev`

### "API error"
- Go to https://makersuite.google.com/app/apikey
- Create a new key
- Update `.env`

### Suggestion not appearing
- Press F12 to open browser console
- Look for error messages
- Check your API key is correct

---

## 📞 Need Details?

Read: `GEMINI_SETUP_GUIDE.md` (detailed guide with troubleshooting)

---

## 🎉 Ready?

1. Get API key (step 1 above)
2. Update `.env` (step 2 above)
3. Test locally (step 3 above)
4. Let me know when it works!

---

**That's all you need to do!** ✅
