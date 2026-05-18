# Supabase Testing Guide

## Prerequisites
1. Log in with demo credentials:
   - Email: `admin@saas.com`
   - Password: `admin123`

2. Open Browser DevTools (F12) → Network tab to see API calls

---

## Feature 1: USERS PAGE Testing

### Test 1.1: View Users (READ)
**Steps:**
1. Click "Users" in sidebar
2. Should see a list of users from Supabase
3. In DevTools Network tab, look for request to: `vvfhihlvltobbrtompqr.supabase.co/rest/v1/users?select=*`
4. Status should be **200 OK**

**Expected Result:** Table shows users with Name, Email, Role columns

**What to check:**
- Are users appearing in the table?
- Is the loading spinner showing while fetching?
- No console errors (F12 → Console tab)

---

### Test 1.2: Add a Test User in Supabase
**Do this FIRST before testing other features:**

1. Go to Supabase Dashboard → SQL Editor
2. Run this SQL:
```sql
INSERT INTO users (name, email, role) 
VALUES 
  ('John Doe', 'john@example.com', 'Admin'),
  ('Jane Smith', 'jane@example.com', 'User'),
  ('Bob Johnson', 'bob@example.com', 'Moderator');
```

3. Refresh your dashboard Users page - should see these 3 users

---

### Test 1.3: Update/Edit User (UPDATE)
**Steps:**
1. In Users page, click **Edit** button next to any user
2. A modal should pop up with editable fields
3. Change the user's name or email
4. Click **Save**
5. In DevTools Network tab, look for: `PATCH /rest/v1/users?id=eq.X`
6. Status should be **200 OK**
7. Modal should close and table should update

**Expected Result:** User details updated in table without page refresh

---

### Test 1.4: Delete User (DELETE)
**Steps:**
1. Click **Delete** button next to any user
2. A confirmation modal appears
3. Click **Confirm Delete**
4. In DevTools Network tab, look for: `DELETE /rest/v1/users?id=eq.X`
5. Status should be **200 OK**
6. User should disappear from table

**Expected Result:** User removed from list

---

## Feature 2: DASHBOARD PAGE Testing

### Test 2.1: View Statistics (READ)
**Steps:**
1. Click "Dashboard" in sidebar
2. Should see stats cards loading (gray skeleton loaders appear first)
3. After ~1-2 seconds, stats should appear
4. In DevTools Network tab, look for: `vvfhihlvltobbrtompqr.supabase.co/rest/v1/stats?select=*&limit=1`
5. Status should be **200 OK**

**Expected Result:** Cards show:
- Total Users
- Active Tickets
- System Uptime
- Support Rating

---

### Test 2.2: Add Test Stats Data
**Do this in Supabase to see real data:**

1. Go to Supabase → SQL Editor
2. Run this:
```sql
INSERT INTO stats (total_users, active_tickets, system_uptime, support_rating)
VALUES (150, 24, 99.8, 4.5);
```

3. Go back to Dashboard - should see updated numbers

---

## Feature 3: TICKETS PAGE Testing

### Test 3.1: Submit a Ticket (CREATE)
**Steps:**
1. Click "Tickets" in sidebar
2. Fill out the form:
   - Name: `Test User`
   - Email: `test@example.com`
   - Message: `This is a test ticket message`
3. Click **Submit Ticket**
4. In DevTools Network tab, look for any API calls
5. Form should clear after submission
6. New ticket should appear in the "All Tickets" list below

**Expected Result:** Ticket appears instantly with status "Open"

**Note:** Currently tickets are stored locally (not in Supabase). This is OK for now.

---

### Test 3.2: Resolve a Ticket (UPDATE)
**Steps:**
1. In the tickets list, click **Resolve** button
2. Ticket status should change from "Open" to "Resolved" (green)
3. Resolved button should disappear

**Expected Result:** Ticket status updates without refresh

---

## Feature 4: ANALYTICS PAGE Testing

### Test 4.1: View Charts (READ)
**Steps:**
1. Click "Analytics" in sidebar
2. Should see charts with loading state
3. Charts should load after 1-2 seconds
4. In DevTools Network tab, look for: `vvfhihlvltobbrtompqr.supabase.co/rest/v1/analytics`
5. Status should be **200 OK**

**Expected Result:** Two charts appear (Revenue Trend and User Growth)

---

### Test 4.2: Add Test Analytics Data
**In Supabase:**
```sql
INSERT INTO analytics (month, revenue, users)
VALUES 
  ('January', 5000, 150),
  ('February', 7200, 185),
  ('March', 9100, 220),
  ('April', 8500, 210);
```

Refresh Analytics page - charts should show data

---

## Feature 5: SETTINGS PAGE Testing

### Test 5.1: Update Settings
**Steps:**
1. Click "Settings" in sidebar
2. Fill in form fields:
   - Company Name
   - Company Email
   - Support Email
   - Website
3. Click **Save Settings**
4. Should see success message (toast notification)
5. Data should be saved to localStorage

**Expected Result:** Toast shows "Settings saved successfully!"

---

## Feature 6: DARK MODE Testing

### Test 6.1: Toggle Dark Mode
**Steps:**
1. Look for theme toggle in sidebar (sun/moon icon)
2. Click it
3. Entire dashboard should turn dark
4. Click again - should return to light

**Expected Result:** All colors update smoothly, text remains readable

---

## Complete Testing Checklist

Use this to verify everything works:

### Users Feature
- [ ] View users list loads from Supabase
- [ ] Edit user works and updates in table
- [ ] Delete user removes from table
- [ ] No console errors
- [ ] Network requests show 200 status

### Dashboard Feature
- [ ] Stats cards load with skeleton animation
- [ ] Real data displays after loading
- [ ] Network request to stats endpoint succeeds

### Tickets Feature
- [ ] Submit ticket form validates input
- [ ] Ticket appears in list after submit
- [ ] Can resolve tickets
- [ ] Status updates without refresh

### Analytics Feature
- [ ] Charts load with animation
- [ ] Real data displays in charts
- [ ] Network request succeeds

### Settings Feature
- [ ] Form saves without errors
- [ ] Success toast message appears
- [ ] Data persists (reload page - should still be there)

### Dark Mode
- [ ] Theme toggle works smoothly
- [ ] All text readable in dark mode
- [ ] Colors consistent across pages

### General
- [ ] No red errors in Console
- [ ] All API calls return 200 OK
- [ ] Loading states show while fetching
- [ ] Dark mode persists on page reload

---

## How to Check Network Requests

1. **Open DevTools**: F12
2. **Go to Network tab**
3. **Perform an action** (click button, submit form)
4. **Look for requests to**: `supabase.co`
5. **Click on it** → Check **Status** column (should be 200)
6. **Click Response tab** to see what data was returned

### Common Status Codes:
- **200** = Success ✅
- **201** = Created ✅
- **401** = Unauthorized ❌ (need to log in)
- **404** = Not found ❌ (table doesn't exist)
- **500** = Server error ❌

---

## Troubleshooting

### Users page redirects to login
**Solution:** Make sure you're logged in first. Click Login → Demo Credentials → Sign In

### No data showing in tables
**Solution:** 
1. Check Network tab for API errors
2. Go to Supabase → Check if tables exist
3. Check if data was inserted correctly
4. Verify RLS policies are enabled (run SQL from earlier)

### Console shows errors
**Solution:**
1. F12 → Console tab
2. Read the error message
3. Screenshot it and share

### API returns 401
**Solution:**
1. Tables exist but RLS policies are too restrictive
2. Run the RLS policy SQL again
3. Make sure all policies use `USING (true)` for anonymous access

---

## Next Steps After Testing

Once all features work:
1. ✅ Test on production URL (Vercel)
2. ✅ Add more realistic test data
3. ✅ Test on different devices (mobile, tablet)
4. ✅ Test with slow internet (DevTools → Network → Slow 3G)
5. ✅ Deploy to production

