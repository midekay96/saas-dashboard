# Getting Started with SaaS Dashboard

## Quick Start

### 1. Installation
```bash
cd saas-dashboard
npm install
```

### 2. Environment Setup
Create a `.env` file:
```env
VITE_N8N_WEBHOOK_URL=https://your-n8n-webhook-url
VITE_API_URL=http://localhost:3000/api
```

### 3. Run Development Server
```bash
npm run dev
```

Server will start at `http://localhost:5173`

### 4. Login
Use demo credentials:
- **Email:** `admin@saas.com`
- **Password:** `admin123`

---

## Features Overview

### Dashboard
- Real-time KPI cards with trend indicators
- Revenue and user growth charts
- Loading skeletons while data loads
- Fully responsive design

### Users Management
- **Search** - Find users by name or email
- **Filter** - Filter by user role (Admin, Editor, User)
- **Sort** - Click column headers to sort (Role, Status, Joined Date)
- **Edit** - Click Edit button to modify user details
- **Delete** - Click Remove with confirmation
- **Pagination** - Navigate through pages of users

### Support Tickets
- Submit support tickets with AI classification
- Integrated with n8n for automated processing
- View AI-suggested replies
- Track ticket status (Open, In Progress, Resolved)
- Categorized by type: Billing, Bug, Feature, Account
- Priority levels: Critical, High, Medium, Low

### Analytics
- Revenue vs Expenses chart
- User growth tracking
- Traffic sources breakdown
- Top pages by visits
- Historical data visualization

### Settings
- Update profile information
- Change theme (Dark/Light mode)
- Configure notification preferences
- Toggle email alerts, ticket updates, weekly reports

---

## Form Validation

All forms now include smart validation:

### Login Form
- ✅ Email format validation
- ✅ Password required
- ✅ Real-time error feedback

### Ticket Submission
- ✅ Name required (minimum 2 characters)
- ✅ Valid email required
- ✅ Message required (minimum 10 characters)
- ✅ Input sanitization to prevent XSS

### User Editing
- ✅ Name validation
- ✅ Email format validation
- ✅ Role selection

### Settings
- ✅ Name format validation
- ✅ Email format validation
- ✅ Password requirements

---

## Dark Mode

Click the moon/sun icon in the top-right to toggle dark mode:
- 🌙 Light mode - Bright, clean interface
- ☀️ Dark mode - Easy on the eyes, reduced eye strain

Your preference is automatically saved!

---

## Working with Data

### Mock Data
The dashboard uses mock data for development. All data changes are kept in memory during your session.

### Connecting Real API
When you have a backend API ready:

1. Update `.env`:
```env
VITE_API_URL=https://your-api-endpoint.com/api
```

2. The API service already expects these endpoints:
```
GET    /api/stats              - Dashboard KPIs
GET    /api/users?page=X       - User list with pagination
POST   /api/users              - Create user
PUT    /api/users/{id}         - Update user
DELETE /api/users/{id}         - Delete user
GET    /api/analytics          - Chart data
```

---

## Using n8n Webhook for Tickets

The ticket system integrates with n8n for AI-powered classification:

1. **Set up n8n workflow** that:
   - Receives ticket data via webhook
   - Uses Gemini AI to classify ticket
   - Returns category, priority, and suggested reply

2. **Configure webhook URL** in `.env`:
```env
VITE_N8N_WEBHOOK_URL=https://your-ngrok-url/webhook/ticket-classifier
```

3. **Example n8n workflow response:**
```json
{
  "category": "Bug",
  "priority": "High",
  "suggestedReply": "Thank you for reporting this issue..."
}
```

---

## Notifications

### Toast Notifications
- **Success** (✅) - Green, appears for 3 seconds
- **Error** (❌) - Red, appears for 3 seconds
- **Warning** (⚠️) - Yellow, appears for 3 seconds
- **Info** (ℹ️) - Blue, appears for 3 seconds

Click the X to dismiss immediately.

### Confirmation Modals
Appear when performing actions that can't be undone:
- Deleting users
- Changing important settings
- Other critical operations

---

## Keyboard Shortcuts

- `Tab` - Navigate between form fields
- `Enter` - Submit forms
- `Escape` - Close modals

---

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## Troubleshooting

### "Webhook failed" error on ticket submission
- Check n8n webhook URL in `.env`
- Ensure n8n workflow is active
- For ngrok URLs, check that tunnel is active

### Form validation errors not showing
- Clear browser cache
- Refresh the page
- Check browser console for JavaScript errors

### Dark mode not saving preference
- Check browser cookies are enabled
- Try a different browser
- Clear localStorage and try again

### API calls failing
- Verify `VITE_API_URL` is correct
- Check network tab in DevTools
- Ensure CORS is configured on backend

---

## Performance Tips

1. **Use pagination** - Load data in chunks, not all at once
2. **Search before bulk operations** - Narrow down results first
3. **Close unused modals** - Don't leave confirmation dialogs open
4. **Clear browser cache** - Especially after API changes

---

## Security Notes

- Demo credentials are for development only
- Never commit `.env` files with real credentials
- Ticket data is cleared on page refresh
- All form inputs are sanitized against XSS
- Token-based authentication ready for real API

---

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## Useful URLs

- Dashboard: `http://localhost:5173/`
- Users: `http://localhost:5173/users`
- Analytics: `http://localhost:5173/analytics`
- Tickets: `http://localhost:5173/tickets`
- Settings: `http://localhost:5173/settings`

---

## Need Help?

1. Check `IMPROVEMENTS.md` for technical details
2. Review inline code comments
3. Check browser console for errors
4. Test with mock data first before connecting real API

---

**Version:** 2.0 (Professional Edition)
**Last Updated:** 2026-05-15
**Status:** Production Ready
