# Quick Start Guide

Get your Blood Buddy backend up and running in minutes!

## Prerequisites

- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB (local or MongoDB Atlas) - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)

## Step 1: Install Dependencies

```bash
cd backend
npm install
```

## Step 2: Set Up Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blood-buddy
JWT_SECRET=change_this_to_a_random_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important:** Change `JWT_SECRET` to a random string for security!

## Step 3: Start MongoDB

### Local MongoDB:

**Windows:**
```powershell
# Option 1: Try starting the service
net start MongoDB

# If "service name is invalid" error, try:
# Option 2: Check if service exists
Get-Service -Name MongoDB

# Option 3: Start MongoDB manually (if installed)
cd "C:\Program Files\MongoDB\Server\<version>\bin"
.\mongod.exe --dbpath "C:\data\db"

# Option 4: Use Windows Services GUI
# Press Win+R, type "services.msc", find MongoDB and start it
```

**Mac/Linux:**
```bash
sudo systemctl start mongod
# or
mongod
```

**Troubleshooting Windows MongoDB:** See `MONGODB_WINDOWS_SETUP.md` for detailed solutions

### MongoDB Atlas (Recommended for Windows):
- No installation needed - use cloud MongoDB
- Free tier available
- Go to https://www.mongodb.com/cloud/atlas
- Create account → Create cluster → Get connection string
- Use your Atlas connection string in `MONGODB_URI`

## Step 4: Start the Server

```bash
# Development mode (auto-restart on changes)
npm run dev

# Production mode
npm start
```

You should see:
```
MongoDB Connected: localhost
Server running in development mode on port 5000
```

## Step 5: Test the API

Open your browser or use Postman:
```
http://localhost:5000/api/health
```

You should get:
```json
{
  "success": true,
  "message": "Blood Buddy API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Step 6: Test Registration

Use Postman, curl, or your frontend:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "bloodGroup": "O+",
    "location": {
      "city": "Delhi",
      "state": "Delhi"
    }
  }'
```

## Next Steps

1. **Connect Frontend:** See `FRONTEND_INTEGRATION.md` for integration guide
2. **API Documentation:** See `README.md` for full API documentation
3. **Use API Client:** Copy `api-client.js` to your frontend for easy integration

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check your `MONGODB_URI` in `.env`
- For Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change `PORT` in `.env` file
- Or stop the process using port 5000

### Module Not Found
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then `npm install`

## Need Help?

- Check the main `README.md` for detailed documentation
- Review `FRONTEND_INTEGRATION.md` for frontend integration
- See `ENV_SETUP.md` for environment configuration details

