const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(cors());

// Root API route - API information
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Blood Buddy API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        me: 'GET /api/auth/me'
      },
      users: {
        donors: 'GET /api/users/donors',
        profile: 'PUT /api/users/profile'
      },
      bloodRequests: {
        create: 'POST /api/blood-requests',
        list: 'GET /api/blood-requests',
        get: 'GET /api/blood-requests/:id',
        respond: 'PUT /api/blood-requests/:id/respond'
      },
      contacts: {
        submit: 'POST /api/contacts'
      },
      volunteers: {
        list: 'GET /api/volunteers',
        register: 'POST /api/volunteers'
      }
      ,
      donations: {
        register: 'POST /api/donations',
        list: 'GET /api/donations',
        search: 'GET /api/donations/search',
        update: 'PUT /api/donations/:id'
      }
    },
    documentation: 'See README.md for full API documentation'
  });
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/blood-requests', require('./routes/bloodRequests'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/volunteers', require('./routes/volunteers'));
app.use('/api/donations', require('./routes/donations'));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Blood Buddy API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  server.close(() => process.exit(1));
});

