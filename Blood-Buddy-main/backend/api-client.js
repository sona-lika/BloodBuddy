/**
 * Blood Buddy API Client
 * Copy this file to your frontend directory and include it in your HTML
 * Usage: <script src="api-client.js"></script>
 */

class BloodBuddyAPI {
  constructor(baseURL = 'http://localhost:5000/api') {
    this.baseURL = baseURL;
  }

  // Get auth token from localStorage
  getToken() {
    return localStorage.getItem('token');
  }

  // Set auth token
  setToken(token) {
    localStorage.setItem('token', token);
  }

  // Get current user from localStorage
  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // Set current user
  setCurrentUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  // Make API request
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getToken();

    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Authentication Methods
  async register(userData) {
    const data = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });

    if (data.success) {
      this.setToken(data.token);
      this.setCurrentUser(data.user);
    }

    return data;
  }

  async login(email, password) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    if (data.success) {
      this.setToken(data.token);
      this.setCurrentUser(data.user);
    }

    return data;
  }

  async getCurrentUserData() {
    return await this.request('/auth/me');
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // User Methods
  async updateProfile(profileData) {
    const data = await this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData)
    });

    if (data.success && data.user) {
      this.setCurrentUser(data.user);
    }

    return data;
  }

  async getDonors(filters = {}) {
    const params = new URLSearchParams();
    if (filters.bloodGroup) params.append('bloodGroup', filters.bloodGroup);
    if (filters.city) params.append('city', filters.city);
    if (filters.state) params.append('state', filters.state);

    const queryString = params.toString();
    return await this.request(`/users/donors${queryString ? '?' + queryString : ''}`);
  }

  async getDonorsByBloodGroup(bloodGroup, filters = {}) {
    const params = new URLSearchParams();
    if (filters.city) params.append('city', filters.city);
    if (filters.state) params.append('state', filters.state);

    const queryString = params.toString();
    return await this.request(`/users/donors/${bloodGroup}${queryString ? '?' + queryString : ''}`);
  }

  // Blood Request Methods
  async createBloodRequest(requestData) {
    return await this.request('/blood-requests', {
      method: 'POST',
      body: JSON.stringify(requestData)
    });
  }

  async getBloodRequests(filters = {}) {
    const params = new URLSearchParams();
    if (filters.bloodGroup) params.append('bloodGroup', filters.bloodGroup);
    if (filters.city) params.append('city', filters.city);
    if (filters.state) params.append('state', filters.state);
    if (filters.status) params.append('status', filters.status);
    if (filters.urgency) params.append('urgency', filters.urgency);

    const queryString = params.toString();
    return await this.request(`/blood-requests${queryString ? '?' + queryString : ''}`);
  }

  async getBloodRequest(id) {
    return await this.request(`/blood-requests/${id}`);
  }

  async respondToBloodRequest(requestId) {
    return await this.request(`/blood-requests/${requestId}/respond`, {
      method: 'PUT'
    });
  }

  async updateBloodRequestStatus(requestId, status) {
    return await this.request(`/blood-requests/${requestId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  }

  async deleteBloodRequest(requestId) {
    return await this.request(`/blood-requests/${requestId}`, {
      method: 'DELETE'
    });
  }

  // Contact Methods
  async submitContact(contactData) {
    return await this.request('/contacts', {
      method: 'POST',
      body: JSON.stringify(contactData)
    });
  }

  async getContacts() {
    return await this.request('/contacts');
  }

  // Volunteer Methods
  async getVolunteers(filters = {}) {
    const params = new URLSearchParams();
    if (filters.bloodGroup) params.append('bloodGroup', filters.bloodGroup);
    if (filters.city) params.append('city', filters.city);
    if (filters.state) params.append('state', filters.state);

    const queryString = params.toString();
    return await this.request(`/volunteers${queryString ? '?' + queryString : ''}`);
  }

  async registerAsVolunteer() {
    return await this.request('/volunteers', {
      method: 'POST'
    });
  }

  // Health Check
  async healthCheck() {
    return await this.request('/health');
  }
}

// Create global instance
const bloodBuddyAPI = new BloodBuddyAPI();

// Usage Examples:
/*
// Register
await bloodBuddyAPI.register({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123'
});

// Login
await bloodBuddyAPI.login('john@example.com', 'password123');

// Get current user
const user = bloodBuddyAPI.getCurrentUser();

// Search donors
const donors = await bloodBuddyAPI.getDonors({
  bloodGroup: 'O+',
  city: 'Delhi'
});

// Create blood request
await bloodBuddyAPI.createBloodRequest({
  patientName: 'Jane Doe',
  bloodGroup: 'O+',
  unitsRequired: 2,
  hospitalAddress: '123 Hospital St',
  city: 'Delhi',
  state: 'Delhi',
  contactPhone: '1234567890'
});
*/

