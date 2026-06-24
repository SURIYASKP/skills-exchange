// ============================================
// Auth Page Logic — Login & Register
// ============================================

async function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errorEl = document.getElementById('loginError');
  const btn = document.getElementById('loginBtn');

  // Validate
  if (!email || !password) {
    showError(errorEl, 'Please fill in all fields.');
    return;
  }

  btn.textContent = 'Logging in...';
  btn.disabled = true;
  errorEl.style.display = 'none';

  try {
    const result = await API.login({ email, password });
    saveToken(result.token);
    saveUser(result.user);
    window.location.href = 'dashboard.html';
  } catch (error) {
    showError(errorEl, error.message);
    btn.textContent = 'Login to SkillSwap';
    btn.disabled = false;
  }
}

async function handleRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const city = document.getElementById('regCity').value.trim();
  const password = document.getElementById('regPassword').value;
  const errorEl = document.getElementById('registerError');
  const btn = document.getElementById('registerBtn');

  // Validate
  if (!name || !email || !password) {
    showError(errorEl, 'Please fill in name, email, and password.');
    return;
  }
  if (password.length < 6) {
    showError(errorEl, 'Password must be at least 6 characters.');
    return;
  }

  btn.textContent = 'Creating account...';
  btn.disabled = true;
  errorEl.style.display = 'none';

  try {
    const result = await API.register({ name, email, password, city });
    saveToken(result.token);
    saveUser(result.user);
    window.location.href = 'profile.html';
  } catch (error) {
    showError(errorEl, error.message);
    btn.textContent = 'Create My Account';
    btn.disabled = false;
  }
}

function showError(el, message) {
  el.textContent = message;
  el.style.display = 'block';
}

// If already logged in, redirect to dashboard
document.addEventListener('DOMContentLoaded', () => {
  const token = getToken();
  const user = getCurrentUser();
  if (token && user) {
    window.location.href = 'dashboard.html';
  }
});

// Allow Enter key to submit
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm && loginForm.style.display !== 'none') handleLogin();
    else if (registerForm && registerForm.style.display !== 'none') handleRegister();
  }
});
