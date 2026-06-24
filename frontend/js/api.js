// ============================================
// API Configuration & Helper Functions
// ============================================

const API_BASE = 'http://localhost:5000/api';

// Get token from localStorage
function getToken() {
  return localStorage.getItem('skillswap_token');
}

// Get current user from localStorage
function getCurrentUser() {
  const user = localStorage.getItem('skillswap_user');
  return user ? JSON.parse(user) : null;
}

// Save user to localStorage
function saveUser(user) {
  localStorage.setItem('skillswap_user', JSON.stringify(user));
}

// Save token to localStorage
function saveToken(token) {
  localStorage.setItem('skillswap_token', token);
}

// Clear auth data
function clearAuth() {
  localStorage.removeItem('skillswap_token');
  localStorage.removeItem('skillswap_user');
}

// Logout function
function logout() {
  clearAuth();
  window.location.href = 'index.html';
}

// Generic API call
async function apiCall(endpoint, method = 'GET', data = null, requireAuth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (requireAuth) {
    const token = getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const config = { method, headers };
  if (data && method !== 'GET') {
    config.body = JSON.stringify(data);
  }

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Something went wrong');
  }

  return result;
}

// API functions
const API = {
  // Auth
  register: (data) => apiCall('/auth/register', 'POST', data),
  login: (data) => apiCall('/auth/login', 'POST', data),

  // Users
  getUsers: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/users${query ? '?' + query : ''}`);
  },
  getUserById: (id) => apiCall(`/users/${id}`),
  getMe: () => apiCall('/users/me', 'GET', null, true),
  updateProfile: (data) => apiCall('/users/profile', 'PUT', data, true),
};

// Get initials for avatar
function getInitials(name) {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

// Format date
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
}

// Category icons
const categoryIcons = {
  'Technology': '💻',
  'Music': '🎵',
  'Arts & Crafts': '🎨',
  'Cooking': '🍳',
  'Language': '🌐',
  'Sports': '⚽',
  'Business': '💼',
  'Education': '🎓',
  'Health': '🏥',
  'Other': '✨'
};

// Check if user is logged in and update nav
function updateNavForAuth() {
  const user = getCurrentUser();
  const token = getToken();

  const authButtons = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');

  if (user && token) {
    if (authButtons) authButtons.style.display = 'none';
    if (userMenu) userMenu.style.display = 'flex';

    const addProfileBtn = document.getElementById('addProfileBtn');
    if (addProfileBtn) addProfileBtn.style.display = 'block';
  }
}
