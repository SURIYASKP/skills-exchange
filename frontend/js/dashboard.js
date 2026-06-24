// ============================================
// Dashboard Page Logic
// ============================================

let allUsers = [];
let currentCategory = '';

document.addEventListener('DOMContentLoaded', () => {
  updateNavForAuth();
  loadUsers();

  // Check URL params for category filter
  const urlParams = new URLSearchParams(window.location.search);
  const cat = urlParams.get('category');
  if (cat) {
    currentCategory = cat;
    // Highlight correct chip
    document.querySelectorAll('.chip').forEach(chip => {
      chip.classList.remove('active');
      if (chip.textContent.includes(cat)) chip.classList.add('active');
    });
  }

  // Enter key search
  document.getElementById('searchInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchUsers();
  });
});

async function loadUsers() {
  const grid = document.getElementById('usersGrid');
  const countEl = document.getElementById('resultsCount');

  grid.innerHTML = `<div class="loading-spinner"><div class="spinner"></div><p>Loading community members...</p></div>`;

  try {
    const params = {};
    if (currentCategory) params.category = currentCategory;

    const result = await API.getUsers(params);
    allUsers = result.users || [];

    renderUsers(allUsers);
  } catch (error) {
    grid.innerHTML = `<div class="empty-state">
      <div class="empty-state-icon">⚠️</div>
      <h3>Could not load users</h3>
      <p>Make sure the backend server is running.</p>
    </div>`;
    countEl.textContent = '0 members found';
  }
}

function renderUsers(users) {
  const grid = document.getElementById('usersGrid');
  const countEl = document.getElementById('resultsCount');

  countEl.textContent = `${users.length} member${users.length !== 1 ? 's' : ''} found`;

  if (users.length === 0) {
    grid.innerHTML = `<div class="empty-state">
      <div class="empty-state-icon">🔍</div>
      <h3>No members found</h3>
      <p>Try a different search or be the first to add skills!</p>
    </div>`;
    return;
  }

  grid.innerHTML = users.map(user => createUserCard(user)).join('');
}

function createUserCard(user) {
  const initials = getInitials(user.name);
  const location = user.city ? `📍 ${user.city}` : '📍 Not specified';
  const bio = user.bio ? (user.bio.length > 80 ? user.bio.substring(0, 80) + '...' : user.bio) : 'No bio added yet.';
  const joined = user.createdAt ? `Joined ${formatDate(user.createdAt)}` : '';

  const teachSkills = (user.teachSkills || []).slice(0, 3);
  const learnSkills = (user.learnSkills || []).slice(0, 3);

  const teachTags = teachSkills.map(s =>
    `<span class="skill-tag skill-tag-teach">${categoryIcons[s.category] || '✨'} ${s.name}</span>`
  ).join('') || '<span style="color:var(--text-muted);font-size:0.8rem;">None listed</span>';

  const learnTags = learnSkills.map(s =>
    `<span class="skill-tag skill-tag-learn">${categoryIcons[s.category] || '✨'} ${s.name}</span>`
  ).join('') || '<span style="color:var(--text-muted);font-size:0.8rem;">None listed</span>';

  const badge = user.isAvailable
    ? `<span class="available-badge">● Available</span>`
    : `<span class="unavailable-badge">● Busy</span>`;

  return `
    <div class="user-card" onclick="openConnectModal('${user._id}')">
      <div class="user-card-header">
        <div class="user-avatar">${initials}</div>
        <div class="user-info">
          <div class="user-name">${escapeHtml(user.name)}</div>
          <div class="user-location">${location}</div>
          ${badge}
        </div>
      </div>
      <p class="user-bio">${escapeHtml(bio)}</p>
      <div class="user-skills-section">
        <div class="skills-label">🎓 Teaches</div>
        <div class="skill-tags">${teachTags}</div>
        <div class="skills-label">📚 Wants to Learn</div>
        <div class="skill-tags">${learnTags}</div>
      </div>
      <div class="user-card-footer">
        <span class="user-joined">${joined}</span>
        <button class="connect-btn" onclick="event.stopPropagation(); openConnectModal('${user._id}')">
          Connect →
        </button>
      </div>
    </div>
  `;
}

async function searchUsers() {
  const searchVal = document.getElementById('searchInput').value.trim();
  const grid = document.getElementById('usersGrid');
  const countEl = document.getElementById('resultsCount');

  grid.innerHTML = `<div class="loading-spinner"><div class="spinner"></div><p>Searching...</p></div>`;

  try {
    const params = {};
    if (searchVal) params.search = searchVal;
    if (currentCategory) params.category = currentCategory;

    const result = await API.getUsers(params);
    allUsers = result.users || [];
    renderUsers(allUsers);
  } catch (error) {
    countEl.textContent = 'Search failed';
  }
}

function filterByCategory(category, chipEl) {
  currentCategory = category;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  chipEl.classList.add('active');
  document.getElementById('searchInput').value = '';
  loadUsers();
}

// Connect Modal
let selectedUser = null;

async function openConnectModal(userId) {
  try {
    const user = await API.getUserById(userId);
    selectedUser = user;

    const initials = getInitials(user.name);
    const contactEmail = user.contactEmail || user.email || 'Not provided';
    const phone = user.phone || 'Not provided';

    const modalHtml = `
      <div class="modal-overlay" id="connectModal" onclick="closeConnectModal(event)">
        <div class="modal" onclick="event.stopPropagation()">
          <div class="modal-header">
            <h3>Connect with ${escapeHtml(user.name)}</h3>
            <button class="modal-close" onclick="document.getElementById('connectModal').remove()">✕</button>
          </div>
          <div class="modal-body">
            <div class="connect-modal-profile">
              <div class="connect-modal-avatar">${initials}</div>
              <div class="connect-modal-name">${escapeHtml(user.name)}</div>
              <div class="connect-modal-city">${user.city ? '📍 ' + user.city : ''}</div>
            </div>
            ${user.bio ? `<p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:20px;text-align:center;">${escapeHtml(user.bio)}</p>` : ''}
            <div class="connect-info">
              <div class="connect-info-row">
                <span>✉️</span>
                <div>
                  <div class="connect-info-label">Contact Email</div>
                  <div class="connect-info-value">${escapeHtml(contactEmail)}</div>
                </div>
              </div>
              ${user.phone ? `<div class="connect-info-row">
                <span>📞</span>
                <div>
                  <div class="connect-info-label">Phone</div>
                  <div class="connect-info-value">${escapeHtml(user.phone)}</div>
                </div>
              </div>` : ''}
              <div class="connect-info-row">
                <span>🎓</span>
                <div>
                  <div class="connect-info-label">Teaches</div>
                  <div class="connect-info-value">${(user.teachSkills || []).map(s => s.name).join(', ') || 'None listed'}</div>
                </div>
              </div>
              <div class="connect-info-row">
                <span>📚</span>
                <div>
                  <div class="connect-info-label">Wants to Learn</div>
                  <div class="connect-info-value">${(user.learnSkills || []).map(s => s.name).join(', ') || 'None listed'}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-ghost" onclick="document.getElementById('connectModal').remove()">Close</button>
            <a href="mailto:${escapeHtml(contactEmail)}" class="btn btn-primary">Send Email →</a>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
  } catch (error) {
    alert('Could not load user profile. Please try again.');
  }
}

function closeConnectModal(event) {
  if (event.target.id === 'connectModal') {
    document.getElementById('connectModal').remove();
  }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
