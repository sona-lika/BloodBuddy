# Frontend Integration Guide

This guide shows how to integrate the Blood Buddy frontend with the backend API.

## Base URL

```
http://localhost:5000/api
```

## Authentication Flow

### 1. Register User

```javascript
// Register.js - Update the form submission
document.querySelector('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.querySelector('input[type="text"]').value,
    email: document.querySelector('input[type="email"]').value,
    password: document.querySelector('input[type="password"]').value
  };

  try {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    
    if (data.success) {
      // Store token in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // Redirect to home page
      window.location.href = 'index.html';
    } else {
      alert(data.message || 'Registration failed');
    }
  } catch (error) {
    console.error('Registration error:', error);
    alert('An error occurred. Please try again.');
  }
});
```

### 2. Login User

```javascript
// Create a login form handler
async function login(email, password) {
  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    
    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      return true;
    } else {
      alert(data.message || 'Login failed');
      return false;
    }
  } catch (error) {
    console.error('Login error:', error);
    return false;
  }
}
```

### 3. Make Authenticated Requests

```javascript
// Helper function to get auth token
function getAuthToken() {
  return localStorage.getItem('token');
}

// Helper function for authenticated API calls
async function apiCall(url, options = {}) {
  const token = getAuthToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const response = await fetch(`http://localhost:5000/api${url}`, {
    ...options,
    headers
  });
  
  return response.json();
}
```

## Usage Examples

### Create Blood Request

```javascript
// donate.html - Add form submission
async function createBloodRequest(requestData) {
  try {
    const data = await apiCall('/blood-requests', {
      method: 'POST',
      body: JSON.stringify({
        patientName: requestData.patientName,
        bloodGroup: requestData.bloodGroup,
        unitsRequired: requestData.unitsRequired,
        hospitalName: requestData.hospitalName,
        hospitalAddress: requestData.hospitalAddress,
        city: requestData.city,
        state: requestData.state,
        contactPhone: requestData.contactPhone,
        urgency: requestData.urgency || 'Medium',
        description: requestData.description
      })
    });
    
    if (data.success) {
      alert('Blood request created successfully!');
      return data.data;
    }
  } catch (error) {
    console.error('Error creating blood request:', error);
    alert('Failed to create blood request');
  }
}
```

### Search Donors

```javascript
// Search for donors by blood group and location
async function searchDonors(bloodGroup, city, state) {
  try {
    const params = new URLSearchParams();
    if (bloodGroup) params.append('bloodGroup', bloodGroup);
    if (city) params.append('city', city);
    if (state) params.append('state', state);
    
    const data = await apiCall(`/users/donors?${params.toString()}`);
    
    if (data.success) {
      return data.donors;
    }
  } catch (error) {
    console.error('Error searching donors:', error);
  }
}
```

### Submit Contact Form

```javascript
// help.html - Update contact form
document.querySelector('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.querySelector('input[placeholder="Your Name"]').value,
    email: document.querySelector('input[placeholder="Your Email"]').value,
    phone: document.querySelector('input[placeholder="Phone"]').value,
    message: document.querySelector('textarea').value
  };
  
  try {
    const data = await apiCall('/contacts', {
      method: 'POST',
      body: JSON.stringify(formData)
    });
    
    if (data.success) {
      alert('Message sent successfully!');
      document.querySelector('form').reset();
    }
  } catch (error) {
    console.error('Error sending message:', error);
    alert('Failed to send message');
  }
});
```

### Get Blood Requests

```javascript
// Get all blood requests
async function getBloodRequests(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.bloodGroup) params.append('bloodGroup', filters.bloodGroup);
    if (filters.city) params.append('city', filters.city);
    if (filters.state) params.append('state', filters.state);
    if (filters.status) params.append('status', filters.status);
    
    const data = await apiCall(`/blood-requests?${params.toString()}`);
    
    if (data.success) {
      return data.data;
    }
  } catch (error) {
    console.error('Error fetching blood requests:', error);
  }
}
```

### Respond to Blood Request

```javascript
// As a donor, respond to a blood request
async function respondToRequest(requestId) {
  try {
    const data = await apiCall(`/blood-requests/${requestId}/respond`, {
      method: 'PUT'
    });
    
    if (data.success) {
      alert('You have responded to this blood request!');
      return data.data;
    }
  } catch (error) {
    console.error('Error responding to request:', error);
    alert('Failed to respond to request');
  }
}
```

### Update User Profile

```javascript
// Update user profile
async function updateProfile(profileData) {
  try {
    const data = await apiCall('/users/profile', {
      method: 'PUT',
      body: JSON.stringify({
        name: profileData.name,
        phone: profileData.phone,
        bloodGroup: profileData.bloodGroup,
        location: {
          city: profileData.city,
          state: profileData.state,
          address: profileData.address
        },
        isDonor: profileData.isDonor || false
      })
    });
    
    if (data.success) {
      localStorage.setItem('user', JSON.stringify(data.user));
      return data.user;
    }
  } catch (error) {
    console.error('Error updating profile:', error);
  }
}
```

## Error Handling

```javascript
// Centralized error handler
function handleApiError(error) {
  if (error.response) {
    // Server responded with error
    const message = error.response.data?.message || 'An error occurred';
    alert(message);
  } else if (error.request) {
    // Request made but no response
    alert('Network error. Please check your connection.');
  } else {
    // Something else happened
    alert('An unexpected error occurred.');
  }
}
```

## CORS Configuration

The backend has CORS enabled. If you encounter CORS issues, you may need to update the CORS configuration in `server.js`:

```javascript
app.use(cors({
  origin: 'http://localhost:3000', // Your frontend URL
  credentials: true
}));
```

## Testing the API

You can test the API using tools like:
- Postman
- Thunder Client (VS Code extension)
- curl
- Browser DevTools

Example curl command:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

