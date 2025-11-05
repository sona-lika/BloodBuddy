# MongoDB Setup for Windows

## Common Issues and Solutions

### Error: "Service name is invalid"

This usually means MongoDB service is not installed or not configured properly.

## Solution 1: Check if MongoDB is Installed

1. Check if MongoDB is installed:
   ```powershell
   # Open PowerShell as Administrator
   Get-Service -Name MongoDB
   ```

2. If you get an error, MongoDB service might not be installed.

## Solution 2: Start MongoDB Manually

If MongoDB is installed but service isn't running:

### Option A: Using MongoDB Service
```powershell
# Open PowerShell as Administrator
net start MongoDB
```

### Option B: If service name is different
```powershell
# List all services with "mongo" in the name
Get-Service | Where-Object {$_.DisplayName -like "*mongo*"}

# Start the service (replace with actual service name)
net start "MongoDB Server"
```

### Option C: Start MongoDB Manually (Without Service)
```powershell
# Navigate to MongoDB bin directory (usually):
cd "C:\Program Files\MongoDB\Server\<version>\bin"

# Start MongoDB server directly
.\mongod.exe --dbpath "C:\data\db"
```

**Note:** Make sure the `C:\data\db` directory exists, or create it:
```powershell
mkdir C:\data\db
```

## Solution 3: Install MongoDB as Windows Service

If MongoDB is installed but not running as a service:

```powershell
# Navigate to MongoDB bin directory
cd "C:\Program Files\MongoDB\Server\<version>\bin"

# Install as Windows service
.\mongod.exe --install --serviceName "MongoDB" --serviceDisplayName "MongoDB Server" --dbpath "C:\data\db" --logpath "C:\data\log\mongod.log"

# Start the service
net start MongoDB
```

## Solution 4: Check MongoDB Installation Path

1. Check if MongoDB is installed:
   ```powershell
   Test-Path "C:\Program Files\MongoDB"
   ```

2. Find MongoDB installation:
   ```powershell
   Get-ChildItem "C:\Program Files" -Recurse -Filter "mongod.exe" -ErrorAction SilentlyContinue
   ```

## Solution 5: Use MongoDB Atlas (Cloud - No Installation Needed)

If local setup is problematic, use MongoDB Atlas (free tier available):

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `.env` file:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blood-buddy
   ```

## Verify MongoDB is Running

### Check if MongoDB is accessible:
```powershell
# Try connecting to MongoDB
mongosh
# or
mongo
```

If connection succeeds, you'll see:
```
Current Mongosh Log ID: ...
Connecting to: mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000
Using MongoDB: ...
Using Mongosh: ...
```

### Test connection with Node.js:
```javascript
// test-connection.js
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/blood-buddy')
  .then(() => console.log('Connected successfully'))
  .catch(err => console.error('Connection error:', err));
```

## Quick Start (If MongoDB is Already Running)

1. Open PowerShell
2. Try connecting:
   ```powershell
   mongosh
   ```
3. If it works, MongoDB is running!
4. If not, try starting it manually (see Solution 2, Option C)

## Alternative: Use Docker (If Available)

If you have Docker installed:

```powershell
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Then use: `mongodb://localhost:27017/blood-buddy`

## Troubleshooting Steps

1. **Check if port 27017 is in use:**
   ```powershell
   netstat -ano | findstr :27017
   ```

2. **Check Windows Services:**
   - Press `Win + R`, type `services.msc`
   - Look for "MongoDB" service
   - Right-click and select "Start"

3. **Check MongoDB logs:**
   - Usually at: `C:\data\log\mongod.log`
   - Or check Windows Event Viewer

## Recommended: MongoDB Atlas (Easiest)

For easiest setup, use MongoDB Atlas (cloud):
- No installation needed
- Free tier available
- Automatic backups
- Easy to use

Just update your `.env` with the Atlas connection string!

