# n8n Production Setup - Critical for Tickets

## ⚠️ The Problem

Your current setup:
```
Vercel (Internet) → ❌ localhost:3000 (Your Computer)
```

**This won't work!** Vercel can't reach your local machine.

---

## ✅ Solutions (Pick One)

### **Option 1: Deploy n8n to Cloud** (Recommended)

#### Host n8n on **Railway** (Easiest)
1. Go to https://railway.app
2. Sign up with GitHub
3. New Project → Deploy n8n from template
4. Railway gives you public URL
5. Update `VITE_N8N_WEBHOOK_URL` with Railway URL

**Cost**: $5-10/month
**Time**: 5 minutes
**Benefit**: Always running, no sleep

#### Host n8n on **Render** (Also Easy)
1. Go to https://render.com
2. Create new Web Service
3. Use n8n Docker image
4. Configure environment
5. Get public URL

**Cost**: $7/month (free tier: 0.5 vCPU, can be slow)
**Time**: 10 minutes

#### Host n8n on **AWS/DigitalOcean**
- More control but more complex
- Cost: $5-20/month

---

### **Option 2: Use Gemini API Directly** (Simplest)

Instead of n8n, call Google Gemini directly:

```javascript
// In useTickets.js
async function submitTicket(formData) {
  const response = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Analyze this support ticket and provide:
1. Category (Billing/Bug/Feature/Account/General)
2. Priority (Critical/High/Medium/Low)
3. Suggested reply

Ticket from ${formData.name} (${formData.email}):
${formData.message}`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 200,
        }
      })
    }
  )
  // Parse response...
}
```

**Cost**: Free (300 requests/minute, $0.075/1000 requests after)
**Time**: 5 minutes to set up
**Benefit**: No server needed, works from browser

---

### **Option 3: Keep Local n8n with Ngrok Tunnel** (Temporary)

Make localhost accessible to internet:

```bash
# Install ngrok
npm install -g ngrok

# Start your n8n
docker run -p 5678:5678 n8nio/n8n

# In another terminal, expose to internet
ngrok http 5678

# Copy the URL and use in .env.production
VITE_N8N_WEBHOOK_URL=https://abc123.ngrok.io/webhook/...
```

**Cost**: Free (basic tier) or $5/month (pro)
**Benefit**: Test before full deployment
**Downside**: Ngrok URL changes if you restart

---

## 🚀 Recommended: Use Gemini API (Fastest)

### Step 1: Get Gemini API Key

1. Go to https://makersuite.google.com/app/apikey
2. Click **"Create API key"**
3. Copy your key

### Step 2: Update `.env.production`

```env
VITE_GEMINI_API_KEY=your_api_key_here
VITE_N8N_WEBHOOK_URL=  # Leave empty or use fallback
```

### Step 3: Update `src/hooks/useTickets.js`

Replace the webhook call:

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
      // Try n8n first (if available)
      let aiResult = null
      const n8nUrl = import.meta.env.VITE_N8N_WEBHOOK_URL
      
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
          console.warn('n8n unavailable, using Gemini')
        }
      }

      // Fallback to Gemini if n8n failed
      if (!aiResult) {
        const geminiKey = import.meta.env.VITE_GEMINI_API_KEY
        
        if (!geminiKey) {
          throw new Error('No AI service configured')
        }

        const geminiResponse = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: `Analyze this support ticket and respond with JSON:
{
  "category": "Billing|Bug|Feature|Account|General",
  "priority": "Critical|High|Medium|Low",
  "suggestedReply": "Professional response here"
}

Name: ${formData.name}
Email: ${formData.email}
Message: ${formData.message}`
                }]
              }],
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 300,
              }
            })
          }
        )

        if (!geminiResponse.ok) {
          throw new Error('Gemini API error')
        }

        const geminiData = await geminiResponse.json()
        const textContent = geminiData.candidates[0].content.parts[0].text
        
        // Parse JSON from response
        const jsonMatch = textContent.match(/\{[\s\S]*\}/)
        aiResult = jsonMatch ? JSON.parse(jsonMatch[0]) : {
          category: 'General',
          priority: 'Medium',
          suggestedReply: textContent
        }
      }

      const newTicket = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        message: formData.message,
        category: aiResult.category || 'General',
        priority: aiResult.priority || 'Medium',
        suggestedReply: aiResult.suggestedReply || 'No reply generated.',
        status: 'Open',
        createdAt: new Date().toLocaleDateString(),
      }

      setTickets((prev) => [newTicket, ...prev])
    } catch (err) {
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

### Step 4: Test It

```bash
npm run dev
# Go to /tickets
# Submit a ticket
# Should work with Gemini!
```

---

## 📋 Decision Matrix

| Option | Cost | Setup | Reliability | Recommendation |
|--------|------|-------|-------------|-----------------|
| **Gemini API** | Free/$$ | 5 min | High | ✅ START HERE |
| **Deploy n8n (Railway)** | $5-10/mo | 5 min | Very High | Good alternative |
| **Keep Local + Ngrok** | Free/$5 | 2 min | Low | Testing only |
| **AWS/Docker** | $10+/mo | 30 min | Very High | Enterprise |

---

## 🎯 Recommended Path

### For Production (Use Gemini):
```
1. Get Gemini API key (5 min)
2. Update .env.production
3. Update useTickets.js
4. Test locally
5. Deploy to Vercel
6. Done! No server needed
```

### If You Prefer n8n:
```
1. Deploy n8n to Railway (5 min)
2. Get Railway public URL
3. Update .env.production
4. Deploy to Vercel
5. Done! n8n always available
```

---

## ⚡ Quick Implementation

### I recommend: **Gemini API (Simplest)**

**Steps:**
1. Get API key from https://makersuite.google.com/app/apikey
2. Add to `.env.production`:
   ```env
   VITE_GEMINI_API_KEY=your_key
   ```
3. Replace the useTickets.js code (I provided above)
4. Test it
5. Deploy

**Why?**
- ✅ No server to manage
- ✅ Works from internet automatically
- ✅ Free for testing
- ✅ Simple fallback
- ✅ Production-ready

---

## 🛠️ For n8n Lovers

If you want to keep n8n in production:

**Use Railway:**
1. https://railway.app
2. New → n8n template
3. Railway assigns public URL
4. Update `VITE_N8N_WEBHOOK_URL` in Vercel
5. Done!

Cost: ~$5/month

---

## ❌ What Won't Work

```
❌ Localhost n8n + Vercel frontend
❌ Local Docker n8n + Production frontend
❌ ngrok (changes URL, unreliable)
```

**You MUST use one of the solutions above!**

---

## 🚀 Action Plan

### Right Now:
1. Choose: Gemini API or Deploy n8n?
2. Implement solution
3. Test with tickets page
4. Verify suggestions work

### Before Deploying to Vercel:
1. Test with real API
2. Verify error handling (if AI unavailable)
3. Update environment variables
4. Deploy to Vercel with correct variables

### After Deployment:
1. Monitor ticket submissions
2. Check Vercel logs for errors
3. Verify AI suggestions working

---

## 📝 Environment Variables Checklist

### For Gemini (Recommended):
```env
VITE_API_URL=https://YOUR_PROJECT_ID.supabase.co/rest/v1
VITE_SUPABASE_KEY=YOUR_ANON_KEY
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_N8N_WEBHOOK_URL=  # Optional, Gemini is fallback
```

### For n8n (If deployed):
```env
VITE_API_URL=https://YOUR_PROJECT_ID.supabase.co/rest/v1
VITE_SUPABASE_KEY=YOUR_ANON_KEY
VITE_N8N_WEBHOOK_URL=https://your-railway-url/webhook/ticket-classifier
VITE_GEMINI_API_KEY=  # Optional fallback
```

---

## ✅ Production Ready

With either solution, your tickets will work in production!

**Recommended**: Gemini API (simplest, no server)
**Alternative**: Deploy n8n to Railway (more control)

---

## 🎯 Which Would You Like?

1. **Gemini API** - Simplest, I'll help implement
2. **Deploy n8n to Railway** - Keep n8n, I'll guide you
3. **Keep testing locally** - Use ngrok temporarily

Let me know and I'll help you set it up! 🚀
