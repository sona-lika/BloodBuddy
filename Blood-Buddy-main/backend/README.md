# Blood Buddy Backend API

Backend REST API for Blood Buddy - A Blood Donation Management System.

## Features

- ✅ User Authentication (Register/Login with JWT)
- ✅ User Profile Management
- ✅ Blood Request Management
- ✅ Donor Management & Search
- ✅ Volunteer Registration
- ✅ Contact Form Handling
- ✅ Blood Group Matching
- ✅ Location-based Search

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blood-buddy
JWT_SECRET=your_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

5. Start MongoDB (if running locally):
```bash
# Make sure MongoDB is running on your system
```

6. Start the server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users

- `GET /api/users/donors` - Get all donors (with optional filters: bloodGroup, city, state)
- `GET /api/users/donors/:bloodGroup` - Get donors by blood group
- `PUT /api/users/profile` - Update user profile (Protected)

### Blood Requests

- `POST /api/blood-requests` - Create a blood request (Protected)
- `GET /api/blood-requests` - Get all blood requests (with optional filters)
- `GET /api/blood-requests/:id` - Get single blood request
- `PUT /api/blood-requests/:id/respond` - Respond to a blood request as donor (Protected)
- `PUT /api/blood-requests/:id/status` - Update blood request status (Protected)
- `DELETE /api/blood-requests/:id` - Delete blood request (Protected)

### Volunteers

- `GET /api/volunteers` - Get all volunteers
- `POST /api/volunteers` - Register as volunteer (Protected)

### Contacts

- `POST /api/contacts` - Submit contact form
- `GET /api/contacts` - Get all contact messages

### Health Check

- `GET /api/health` - Check API status

## API Usage Examples

### Register User
```javascript
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "phone": "1234567890",
  "bloodGroup": "O+",
  "location": {
    "city": "Delhi",
    "state": "Delhi",
    "address": "123 Main St"
  }
}
```

### Login
```javascript
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

### Create Blood Request
```javascript
POST /api/blood-requests
Authorization: Bearer <token>
Content-Type: application/json

{
  "patientName": "Jane Doe",
  "bloodGroup": "O+",
  "unitsRequired": 2,
  "hospitalName": "City Hospital",
  "hospitalAddress": "456 Hospital St",
  "city": "Delhi",
  "state": "Delhi",
  "contactPhone": "9876543210",
  "urgency": "High",
  "description": "Emergency surgery required"
}
```

### Search Donors
```javascript
GET /api/users/donors?bloodGroup=O+&city=Delhi&state=Delhi
```

## Authentication

Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Database Models

### User
- Personal information (name, email, password, phone)
- Blood group
- Location details
- Donor/Volunteer status
- Availability status

### BloodRequest
- Requester information
- Patient details
- Blood group and units required
- Hospital information
- Urgency level
- Status tracking
- Donor responses

### Volunteer
- User reference
- Location
- Blood group
- Donation count
- Active status

### Contact
- Contact form submissions
- Name, email, phone, message
- Read status

## Error Handling

The API returns errors in the following format:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Development

### Project Structure
```
backend/
├── config/
│   └── db.js           # Database connection
├── middleware/
│   ├── auth.js         # Authentication middleware
│   └── errorHandler.js # Error handling middleware
├── models/
│   ├── User.js
│   ├── BloodRequest.js
│   ├── Contact.js
│   └── Volunteer.js
├── routes/
│   ├── auth.js
│   ├── users.js
│   ├── bloodRequests.js
│   ├── contacts.js
│   └── volunteers.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Security Notes

- Passwords are hashed using bcryptjs
- JWT tokens are used for authentication
- Input validation using express-validator
- CORS enabled for cross-origin requests

## Future Enhancements

- Email notifications
- SMS notifications
- Admin panel
- Blood compatibility checking
- Donation history tracking
- Rating system for donors
- Real-time notifications using WebSockets

## License

MIT

