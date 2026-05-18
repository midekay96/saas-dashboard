# Testing Remaining Features

---

## 1️⃣ ANALYTICS PAGE Testing

### Step 1: Add Test Data to Supabase

Go to **Supabase → SQL Editor** and run:

```sql
-- First, check if analytics table exists
SELECT * FROM analytics;
```

If it's empty or doesn't exist, create it:

```sql
CREATE TABLE analytics (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  month TEXT NOT NULL,
  revenue INT,
  users INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Enable read for all" ON analytics FOR SELECT USING (true);
CREATE POLICY "Enable insert for all" ON analytics FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all" ON analytics FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Enable delete for all" ON analytics FOR DELETE USING (true);

-- Insert test data
INSERT INTO analytics (month, revenue, users)
VALUES 
  ('January', 5000, 150),
  ('February', 7200, 185),
  ('March', 9100, 220),
  ('April', 8500, 210),
  ('May', 11200, 280);
```

### Step 2: Test the Analytics Page

1. Go to your dashboard: `http://localhost:5173`
2. Click **Analytics** in sidebar
3. You should see **2 charts loading**:
   - Revenue Trend (line chart)
   - User Growth (bar chart)
4. **Verify in DevTools (F12 → Network)**:
   - Look for request to `supabase.co/rest/v1/analytics`
   - Status should be **200 OK**
5. **Check Console (F12 → Console)**:
   - Look for logs about fetching analytics
   - No red errors

**Expected Result:** Two charts with your data displayed

---

## 2️⃣ CREATE/EDIT/DELETE USERS Testing

### Step 1: Add Test Users (if not already done)

Go to **Supabase → SQL Editor**:

```sql
INSERT INTO users (name, email, role) 
VALUES 
  ('John Doe', 'john@example.com', 'Admin'),
  ('Jane Smith', 'jane@example.com', 'User'),
  ('Bob Johnson', 'bob@example.com', 'Moderator');
```

### Step 2: Test VIEW Users

1. Click **Users** in sidebar
2. You should see a table with 3+ users
3. **Verify in DevTools (F12 → Network)**:
   - Look for request to `supabase.co/rest/v1/users?select=*`
   - Status should be **200**

### Step 3: Test EDIT User

1. Click **Edit** button next to any user
2. A modal popup appears with:
   - Name field (editable)
   - Email field (editable)
   - Role dropdown
3. Change the name to something different
4. Click **Save**
5. Modal should close
6. Table should update immediately
7. **In Supabase**, run:
```sql
SELECT * FROM users;
```
Verify the name was updated

### Step 4: Test DELETE User

1. Click **Delete** button next to any user
2. A confirmation modal appears saying "Are you sure?"
3. Click **Confirm**
4. User should disappear from table
5. **In Supabase**, run:
```sql
SELECT * FROM users;
```
Verify the user is gone

---

## 3️⃣ DARK MODE Testing

### Step 1: Toggle Dark Mode

1. Look at top-right of dashboard
2. Find the **sun/moon icon** (theme toggle)
3. Click it
4. **Entire dashboard should turn dark**
5. Click again - should return to light mode

### Step 2: Verify Dark Mode Works Everywhere

Navigate to each page and verify dark mode works:
- [ ] Dashboard page
- [ ] Users page
- [ ] Tickets page
- [ ] Analytics page
- [ ] Settings page

### Step 3: Verify Dark Mode Persists

1. Toggle to dark mode
2. Refresh the page (F5)
3. **Should still be in dark mode** (saved to localStorage)
4. Close browser and reopen
5. **Should still be in dark mode**

---

## 4️⃣ SETTINGS PAGE Testing

### Step 1: Fill Out Settings Form

1. Click **Settings** in sidebar
2. You should see a form with fields:
   - Company Name
   - Company Email
   - Support Email
   - Website
   - (possibly Theme preference)

3. Fill in test data:
   - Company Name: `My SaaS Company`
   - Company Email: `hello@mysaas.com`
   - Support Email: `support@mysaas.com`
   - Website: `https://mysaas.com`

### Step 2: Test SAVE Settings

1. Click **Save Settings** button
2. You should see a **green toast notification** saying "Settings saved successfully!"
3. Toast should disappear after 3-4 seconds

### Step 3: Verify Settings Persist

1. Refresh the page (F5)
2. **All settings should still be filled in**
3. This means they were saved to localStorage

### Step 4: Test Other Settings Features (if any)

- If there's a **Password Change** section, test it
- If there's a **Notification preferences**, test toggling them
- Check for any other buttons/features

---

## Complete Testing Checklist

### Analytics
- [ ] Page loads without errors
- [ ] Charts appear with data
- [ ] API request to Supabase succeeds (200 status)
- [ ] Data displays correctly

### Users
- [ ] Users list loads from Supabase
- [ ] Edit button opens modal
- [ ] Edit saves changes to Supabase
- [ ] Delete removes user from table and database
- [ ] No console errors

### Dark Mode
- [ ] Toggle button works
- [ ] All colors change appropriately
- [ ] Text remains readable
- [ ] Preference persists on refresh
- [ ] Works on all pages

### Settings
- [ ] Form accepts input
- [ ] Save button works
- [ ] Success message appears
- [ ] Data persists on page refresh
- [ ] No console errors

---

## Troubleshooting

### Charts not showing data
**Solution:** 
1. Check Supabase has analytics table with data
2. Run `SELECT * FROM analytics;` to verify
3. Check Console for errors
4. Refresh page (F5)

### Users not showing
**Solution:**
1. Check RLS policies are enabled
2. Run `SELECT * FROM users;` in Supabase
3. Check Network tab for API errors (should be 200)

### Settings don't persist
**Solution:**
1. Check browser localStorage (F12 → Application → localStorage)
2. Make sure you clicked Save button
3. Try clearing cache (Ctrl+Shift+Delete) and try again

### Dark mode not working
**Solution:**
1. Check localStorage for theme setting
2. Verify TailwindCSS dark: classes are applied
3. Check Console for CSS errors

---

## Testing Order (Recommended)

1. **Analytics** (5 min)
2. **Users** (10 min)
3. **Dark Mode** (5 min)
4. **Settings** (5 min)

**Total: ~25 minutes of testing**

Once all tests pass ✅, you're ready for production!

