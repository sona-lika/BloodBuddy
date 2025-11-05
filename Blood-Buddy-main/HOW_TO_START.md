# 🚀 How to Start Everything - Quick Guide

## ✅ Current Status
- ✅ **MongoDB**: Running
- ✅ **Backend Server**: Running on port 5000
- ✅ **Frontend**: Ready to open

## 📋 Quick Start Steps

### Step 1: Backend (Already Running!)
Your backend is running! You should see in terminal:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

**If you need to restart it:**
```powershell
cd backend
npm run dev
```

### Step 2: Open Frontend

**Easiest Method - Just Open in Browser:**
1. Navigate to: `Blood-Buddy-main\` folder
2. Double-click `index.html` to open in your browser

**OR Use Live Server (Recommended):**
1. If you have VS Code with Live Server extension:
   - Right-click `index.html`
   - Select "Open with Live Server"

**OR Use HTTP Server:**
```powershell
# Navigate to frontend directory
cd Blood-Buddy-main

# Start simple HTTP server (Python)
python -m http.server 8000

# Then open: http://localhost:8000
```

### Step 3: Test Everything!

1. **Test Backend API:**
   - Open browser: `http://localhost:5000/api/health`
   - Should see: `{"success":true,"message":"Blood Buddy API is running",...}`

2. **Test Registration:**
   - Open `Register.html` in browser
   - Fill out the form (Name, Email, Password)
   - Click "Create Account"
   - Should register and redirect to home page!

3. **Test Other Pages:**
   - `index.html` - Home page
   - `donate.html` - Donate page
   - `help.html` - Contact/Help page

## 🎯 What's Connected?

✅ **Registration Form** - Now connected to backend!  
⏳ **Contact Form** (help.html) - Can be connected  
⏳ **Donate Page** - Can be connected  
⏳ **Donor Search** - Can be added  

## 📝 Quick Test

1. Open `Register.html`
2. Enter:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
3. Click "Create Account"
4. Should see success message and redirect!

## 🔧 Troubleshooting

**Backend not working?**
- Check MongoDB is running
- Check backend terminal for errors
- Verify `.env` file exists in `backend/` folder

**Frontend can't connect?**
- Make sure backend is running on port 5000
- Open browser console (F12) to see errors
- Check CORS (should be enabled in backend)

**Registration not working?**
- Open browser console (F12) to see errors
- Check network tab to see API calls
- Verify backend is running

## 📚 Next Steps

1. Test registration ✅
2. Add login functionality
3. Connect contact form
4. Connect donate/blood request form
5. Add donor search feature

## 🎉 You're All Set!

Everything is ready to go. Just open `index.html` in your browser and start using the app!

**Backend API:** `http://localhost:5000/api`  
**Frontend:** Open `index.html` in browser

Need help? Check:
- `backend/README.md` - Full API documentation
- `backend/FRONTEND_INTEGRATION.md` - Integration guide
- `START_HERE.md` - Detailed setup guide

