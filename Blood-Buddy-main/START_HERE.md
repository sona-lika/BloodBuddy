# 🚀 How to Start Blood Buddy - Complete Guide

## Current Status ✅
- ✅ MongoDB: Running
- ✅ Backend Server: Running on port 5000
- ⏳ Frontend: Need to open

## Quick Start (Everything at Once)

### Step 1: Start Backend (Already Running!)
Your backend is already running! You can see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

**If you need to restart it:**
```powershell
cd Blood-Buddy-main\backend
npm run dev
```

### Step 2: Start Frontend
The frontend is static HTML/CSS/JS, so you can open it directly:

**Option A: Open in Browser (Easiest)**
1. Navigate to: `Blood-Buddy-main\Blood-Buddy-main\`
2. Double-click `index.html` to open in your default browser
   OR
3. Right-click `index.html` → Open with → Your preferred browser

**Option B: Use Live Server (Recommended for Development)**
1. Install Live Server extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

**Option C: Use Python HTTP Server**
```powershell
cd Blood-Buddy-main\Blood-Buddy-main
python -m http.server 8000
```
Then open: `http://localhost:8000`

**Option D: Use Node.js HTTP Server**
```powershell
# Install http-server globally (one time)
npm install -g http-server

# Start server
cd Blood-Buddy-main\Blood-Buddy-main
http-server -p 8000
```
Then open: `http://localhost:8000`

### Step 3: Connect Frontend to Backend

The frontend needs to know where the backend is. You have two options:

**Option 1: Use the API Client (Easiest)**
1. Copy `backend/api-client.js` to your frontend directory
2. Add to your HTML files:
```html
<script src="api-client.js"></script>
```

**Option 2: Update API Calls Directly**
Update all fetch calls in your JavaScript files to use:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## Testing Everything

### Test Backend API
Open in browser: `http://localhost:5000/api/health`
You should see:
```json
{
  "success": true,
  "message": "Blood Buddy API is running",
  "timestamp": "..."
}
```

### Test Frontend
1. Open `index.html` in browser
2. Click "Register" button
3. Fill out the registration form
4. Submit - it should connect to backend

### Test Registration (Example)
```javascript
// In browser console or your Register.js
fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123',
    bloodGroup: 'O+',
    location: {
      city: 'Delhi',
      state: 'Delhi'
    }
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

## Troubleshooting

### Backend not connecting?
- Check MongoDB is running: `mongosh` should connect
- Check backend logs for errors
- Verify `.env` file exists in `backend/` directory

### Frontend can't reach backend?
- Check CORS - backend already has CORS enabled
- Make sure backend is running on port 5000
- Check browser console for errors
- Try accessing `http://localhost:5000/api/health` directly

### Port already in use?
- Change `PORT` in `backend/.env` file
- Or stop the process using the port

## Complete Setup Checklist

- [x] MongoDB installed and running
- [x] Backend dependencies installed (`npm install`)
- [x] `.env` file created in backend directory
- [x] Backend server running
- [ ] Frontend opened in browser
- [ ] Frontend connected to backend API
- [ ] Test registration/login working

## Next Steps

1. **Update Register.html** to connect to backend (see `backend/FRONTEND_INTEGRATION.md`)
2. **Update help.html** contact form to submit to backend
3. **Update donate.html** to create blood requests
4. **Test all features** end-to-end

## Need Help?

- Backend API docs: `backend/README.md`
- Frontend integration: `backend/FRONTEND_INTEGRATION.md`
- MongoDB setup: `backend/MONGODB_WINDOWS_SETUP.md`

