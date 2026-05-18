# Gemini API Setup - Complete Guide

## 🚀 Step 1: Get Your Gemini API Key (2 minutes)

### 1. Open Google AI Studio
Go to: https://makersuite.google.com/app/apikey

### 2. Sign in with Google Account
- Use your Gmail account
- If you don't have one, create free account

### 3. Create API Key
- Click **"Create API key"** button
- Select **"Create API key in new project"**
- Google will generate your key

### 4. Copy Your Key
- You'll see a long string that looks like:
```
AIzaSyDa...rest-of-key...
```
- Click the copy icon next to it
- Keep this safe! (Don't share it)

### ✅ Result
You now have your Gemini API key! Save it somewhere safe.

---

## 📝 Step 2: Update Environment Files (1 minute)

### In `saas-dashboard` folder, update `.env`

Open: `C:\Users\HP\SaaS Admin Dashboard\saas-dashboard\.env`

Add this line:
```env
VITE_GEMINI_API_KEY=YOUR_API_KEY_HERE
```

Replace `YOUR_API_KEY_HERE` with your actual key from Step 1.

**Example:**
```env
VITE_GEMINI_API_KEY=AIzaSyDa2Z3X4C5B6V7N8M9L0K1J2H3G4F5E6D
```

### Also create/update `.env.production`

Open: `C:\Users\HP\SaaS Admin Dashboard\saas-dashboard\.env.production`

Add the same:
```env
VITE_GEMINI_API_KEY=YOUR_API_KEY_HERE
VITE_API_URL=https://YOUR_PROJECT_ID.supabase.co/rest/v1
VITE_SUPABASE_KEY=YOUR_ANON_KEY
VITE_N8N_WEBHOOK_URL=
```

### ✅ Result
Both environment files updated with your Gemini key!

---

## 💻 Step 3: Update useTickets.js (2 minutes)

Open: `C:\Users\HP\SaaS Admin Dashboard\saas-dashboard\src\hooks\useTickets.js`

Replace the entire file with this code:

```javascript
import { useState } from 'react'

export function useTickets() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function submitTicket(formData) {
    setLoading(true)
    setError(null)

    try {
      let aiResult = null
      const n8nUrl = import.meta.env.VITE_N8N_WEBHOOK_URL

      // Try n8n first (if configured)
      if (n8nUrl) {
        try {
          const response = await fetch(n8nUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'ngrok-skip-browser-warning': 'true',
            },
            body: JSON.stringify({
              name: formData.name,
              email: formData.email,
              message: formData.message,
              submittedAt: new Date().toISOString(),
            }),
          })

          if (response.ok) {
            aiResult = await response.json()
          }
        } catch (err) {
          console.log('n8n unavailable, using Gemini fallback')
        }
      }

      // Fallback to Gemini
      if (!aiResult) {
        const geminiKey = import.meta.env.VITE_GEMINI_API_KEY

        if (!geminiKey) {
          throw new Error('Gemini API key not configured')
        }

        const prompt = `You are a helpful customer support assistant. Analyze this support ticket and respond with ONLY valid JSON (no markdown, no extra text):

{
  "category": "ONE_OF_THESE",
  "priority": "ONE_OF_THESE",
  "suggestedReply": "YOUR_RESPONSE_HERE"
}

Categories: Billing, Bug, Feature, Account, General
Priorities: Critical, High, Medium, Low

Customer Name: ${formData.name}
Customer Email: ${formData.email}
Message: ${formData.message}

Respond with ONLY the JSON, no other text.`

        const geminiResponse = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: prompt,
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 500,
              },
            }),
          }
        )

        if (!geminiResponse.ok) {
          const errorData = await geminiResponse.text()
          throw new Error(`Gemini API error: ${errorData}`)
        }

        const geminiData = await geminiResponse.json()

        // Extract text from Gemini response
        const textContent =
          geminiData.candidates?.[0]?.content?.parts?.[0]?.text || ''

        // Parse JSON from response
        try {
          // Remove markdown code blocks if present
          let jsonString = textContent
            .replace(/```json\n?/g, '')
            .replace(/```\n?/g, '')
            .trim()

          aiResult = JSON.parse(jsonString)
        } catch (parseError) {
          console.error('Failed to parse Gemini response:', textContent)
          // Fallback response if JSON parsing fails
          aiResult = {
            category: 'General',
            priority: 'Medium',
            suggestedReply: textContent,
          }
        }
      }

      // Create ticket with AI results
      const newTicket = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        message: formData.message,
        category: aiResult.category || 'General',
        priority: aiResult.priority || 'Medium',
        suggestedReply:
          aiResult.suggestedReply || 'Thank you for your message.',
        status: 'Open',
        createdAt: new Date().toLocaleDateString(),
      }

      setTickets((prev) => [newTicket, ...prev])
    } catch (err) {
      console.error('Ticket submission error:', err)
      setError(`Failed to submit ticket: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  function resolveTicket(id) {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: 'Resolved' } : t))
    )
  }

  return { tickets, loading, error, submitTicket, resolveTicket }
}
```

### ✅ Result
useTickets.js updated with Gemini support!

---

## 🧪 Step 4: Test It Locally (2 minutes)

### 1. Stop any running dev server
```bash
# Press Ctrl+C if running
```

### 2. Start fresh dev server
```bash
cd "C:\Users\HP\SaaS Admin Dashboard\saas-dashboard"
npm run dev
```

### 3. Open browser
Visit: http://localhost:5173/tickets

### 4. Test submission
- Fill in form:
  - Name: Test User
  - Email: test@example.com
  - Message: I'm having trouble accessing my account and need help resolving this issue

- Click **"Submit Ticket"**

### 5. Verify
You should see:
- ✅ Loading spinner ("🤖 AI is processing...")
- ✅ Ticket appears in list after 2-3 seconds
- ✅ Category assigned (e.g., "Account")
- ✅ Priority assigned (e.g., "High")
- ✅ Suggested reply visible (click "View AI Reply")

### ✅ Result
Gemini API working locally! 🎉

---

## 🚀 Step 5: Build for Production (1 minute)

### 1. Build the project
```bash
npm run build
```

This will take 1-2 minutes. You should see:
```
✓ built in XX.XXs
```

### 2. Test production build
```bash
npm run preview
```

Visit: http://localhost:4173/tickets

Test the ticket submission again - should work the same!

### ✅ Result
Production build ready!

---

## 📤 Step 6: Update Vercel Environment (1 minute)

When you deploy to Vercel, you need to add the API key there:

### 1. Go to Vercel Dashboard
Visit: https://vercel.com/dashboard

### 2. Select your project
Click on `saas-dashboard`

### 3. Go to Settings
Click **Settings** in top navigation

### 4. Environment Variables
Click **Environment Variables** in left sidebar

### 5. Add Gemini Key
Click **"Add"** button

Fill in:
- **Name**: `VITE_GEMINI_API_KEY`
- **Value**: Your API key from Step 1
- **Environments**: Select "Production", "Preview", "Development"

Click **"Save"**

### 6. Redeploy
Click **"Redeploy"** button in Deployments tab

Wait for build to complete (1-2 minutes)

### ✅ Result
Gemini API configured on Vercel!

---

## ✅ Verification Checklist

### Local Testing
- [ ] API key added to `.env`
- [ ] useTickets.js updated
- [ ] `npm run dev` works
- [ ] Ticket submission works on localhost
- [ ] Gemini suggestion appears
- [ ] `npm run build` succeeds
- [ ] `npm run preview` works

### Production Ready
- [ ] `.env.production` has API key
- [ ] Vercel has environment variable set
- [ ] Vercel deployment successful
- [ ] Test live dashboard: https://saas-dashboard.vercel.app/tickets
- [ ] Submit test ticket
- [ ] Gemini suggestion appears

---

## 🎯 What Happens Now

### Local (Development)
```
You type ticket → Gemini API → AI suggests category/priority/reply
```

### Production (Vercel)
```
Your users type ticket → Gemini API (internet) → AI suggests category/priority/reply
```

**No localhost issues!** ✅

---

## 💡 How It Works

1. User submits ticket with name, email, message
2. Dashboard sends to Gemini AI API (cloud)
3. Gemini analyzes and returns:
   - Category (Billing/Bug/Feature/Account/General)
   - Priority (Critical/High/Medium/Low)
   - Suggested reply
4. Ticket displays with AI analysis
5. User can mark as resolved

---

## 🔒 Security Notes

### Keep Your Key Safe
- ✅ `.env` and `.env.production` - Local only (don't commit)
- ✅ Vercel environment variables - Secure, hidden
- ❌ Never share your key publicly
- ❌ Never commit `.env` files to GitHub

### Add to .gitignore
Make sure these are in `.gitignore`:
```
.env
.env.production
.env.local
```

---

## 📊 Free Tier Limits

Gemini API free tier:
- **300 requests per minute** - Plenty for most use cases
- **Free for testing** - No credit card needed
- **Paid after**: $0.075 per 1000 requests

For your use case (ticket submissions), you'll likely never exceed free tier!

---

## 🚨 Troubleshooting

### "API key not configured"
**Solution**: 
- Make sure `.env` has the key
- Restart dev server: `Ctrl+C` then `npm run dev`

### "Gemini API error"
**Solution**:
- Check your API key is correct
- Go to https://makersuite.google.com/app/apikey
- Create a new key if needed
- Update `.env`

### "JSON parsing error"
**Solution**:
- This sometimes happens with long messages
- The code has a fallback that captures the response anyway
- You'll still get the suggestion

### Suggestion not appearing
**Solution**:
- Check browser console (F12 → Console)
- Look for error messages
- Verify API key in `.env`
- Try refreshing page

### Works locally but not on Vercel
**Solution**:
- Check Vercel has the environment variable
- Go to Vercel Settings → Environment Variables
- Add `VITE_GEMINI_API_KEY`
- Click "Redeploy"

---

## ✨ Next Steps

### 1. Complete Steps 1-4 above
- [ ] Get API key
- [ ] Update `.env`
- [ ] Update useTickets.js
- [ ] Test locally

### 2. When ready for production
- [ ] Follow Step 5 (Build)
- [ ] Follow Step 6 (Vercel environment)
- [ ] Deploy to Vercel
- [ ] Test live

### 3. Monitor and maintain
- [ ] Monitor Gemini usage at https://makersuite.google.com/app/apikey
- [ ] Check Vercel logs for errors
- [ ] Track API costs (should be free tier)

---

## 🎉 You're Ready!

Once you complete the steps above, your dashboard will:

✅ Work in production
✅ Handle ticket submissions
✅ Get AI suggestions automatically
✅ Never have localhost issues
✅ Stay up 24/7

---

## 📞 Need Help?

If you get stuck:

1. **Check Gemini API key**
   - https://makersuite.google.com/app/apikey

2. **Check environment variables**
   - View `.env` file
   - View Vercel Settings → Environment Variables

3. **Check browser console**
   - Press F12
   - Click "Console"
   - Look for error messages

4. **Check Vercel logs**
   - Vercel dashboard → Deployments → click build
   - Check for errors during build

---

**Ready to set it up? Follow the 6 steps above!** 🚀
