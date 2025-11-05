/**
 * Blood Buddy API Client
 * This file connects your frontend to the backend API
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

    const queryString = params.toString();
    return await this.request(`/blood-requests${queryString ? '?' + queryString : ''}`);
  }

  // Contact Methods
  async submitContact(contactData) {
    return await this.request('/contacts', {
      method: 'POST',
      body: JSON.stringify(contactData)
    });
  }

  // Health Check
  async healthCheck() {
    return await this.request('/health');
  }
}

// Create global instance
const bloodBuddyAPI = new BloodBuddyAPI();

