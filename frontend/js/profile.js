// ============================================
// Profile Page Logic
// ============================================

let currentUser = null;
let addingSkillType = ''; // 'teach' or 'learn'

document.addEventListener('DOMContentLoaded', async () => {
  // Redirect if not logged in
  const token = getToken();
  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  await loadProfile();
});

async function loadProfile() {
  try {
    currentUser = await API.getMe();
    renderProfile(currentUser);
  } catch (error) {
    alert('Session expired. Please login again.');
    logout();
  }
}

function renderProfile(user) {
  // Avatar
  const avatarEl = document.getElementById('profileAvatar');
  avatarEl.textContent = getInitials(user.name);

  // Available badge
  const availBadge = document.getElementById('availBadge');
  if (!user.isAvailable) {
    availBadge.textContent = 'Busy';
    availBadge.style.background = 'rgba(100, 116, 139, 0.2)';
    availBadge.style.borderColor = '#64748b';
    availBadge.style.color = 'var(--text-muted)';
  }

  // Name & info
  document.getElementById('profileName').textContent = user.name;
  document.getElementById('profileCity').textContent = user.city ? `📍 ${user.city}` : '📍 City not set';
  document.getElementById('profileEmail').textContent = user.contactEmail ? `✉️ ${user.contactEmail}` : `✉️ ${user.email}`;
  document.getElementById('profileBio').textContent = user.bio || 'No bio added yet. Click Edit Profile to add one!';

  // Render skills
  renderSkillsList('teachSkillsList', user.teachSkills || [], 'teach');
  renderSkillsList('learnSkillsList', user.learnSkills || [], 'learn');
}

function renderSkillsList(containerId, skills, type) {
  const container = document.getElementById(containerId);

  if (skills.length === 0) {
    container.innerHTML = `<p class="empty-skills">No ${type === 'teach' ? 'teaching' : 'learning'} skills added yet.</p>`;
    return;
  }

  container.innerHTML = skills.map((skill, index) => `
    <div class="skill-item">
      <div class="skill-item-info">
        <div class="skill-item-name">${categoryIcons[skill.category] || '✨'} ${escapeHtml(skill.name)}</div>
        <div class="skill-item-cat">${skill.category}</div>
      </div>
      <button class="skill-remove" onclick="removeSkill('${type}', ${index})" title="Remove skill">✕</button>
    </div>
  `).join('');
}

// Edit Profile Modal
function openEditModal() {
  const user = currentUser;
  document.getElementById('editName').value = user.name || '';
  document.getElementById('editCity').value = user.city || '';
  document.getElementById('editBio').value = user.bio || '';
  document.getElementById('editContactEmail').value = user.contactEmail || '';
  document.getElementById('editPhone').value = user.phone || '';
  document.getElementById('editAvailable').checked = user.isAvailable !== false;
  document.getElementById('editError').style.display = 'none';
  document.getElementById('editSuccess').style.display = 'none';
  document.getElementById('editModal').style.display = 'flex';
}

function closeEditModal() {
  document.getElementById('editModal').style.display = 'none';
}

async function saveProfile() {
  const name = document.getElementById('editName').value.trim();
  const city = document.getElementById('editCity').value.trim();
  const bio = document.getElementById('editBio').value.trim();
  const contactEmail = document.getElementById('editContactEmail').value.trim();
  const phone = document.getElementById('editPhone').value.trim();
  const isAvailable = document.getElementById('editAvailable').checked;

  const errorEl = document.getElementById('editError');
  const successEl = document.getElementById('editSuccess');

  if (!name) {
    errorEl.textContent = 'Name cannot be empty.';
    errorEl.style.display = 'block';
    return;
  }

  errorEl.style.display = 'none';
  successEl.style.display = 'none';

  try {
    const result = await API.updateProfile({ name, city, bio, contactEmail, phone, isAvailable });
    currentUser = result.user;
    saveUser(currentUser);
    renderProfile(currentUser);

    successEl.textContent = '✅ Profile updated successfully!';
    successEl.style.display = 'block';
    setTimeout(() => closeEditModal(), 1500);
  } catch (error) {
    errorEl.textContent = error.message;
    errorEl.style.display = 'block';
  }
}

// Add Skill Modal
function openAddSkillModal(type) {
  addingSkillType = type;
  const title = type === 'teach' ? 'Add Teaching Skill' : 'Add Learning Skill';
  document.getElementById('addSkillModalTitle').textContent = title;
  document.getElementById('skillNameInput').value = '';
  document.getElementById('skillCategoryInput').value = 'Technology';
  document.getElementById('addSkillModal').style.display = 'flex';
  setTimeout(() => document.getElementById('skillNameInput').focus(), 100);
}

function closeSkillModal() {
  document.getElementById('addSkillModal').style.display = 'none';
}

async function addSkill() {
  const name = document.getElementById('skillNameInput').value.trim();
  const category = document.getElementById('skillCategoryInput').value;

  if (!name) {
    alert('Please enter a skill name.');
    return;
  }

  const skillObj = { name, category };
  const updatedSkills = addingSkillType === 'teach'
    ? [...(currentUser.teachSkills || []), skillObj]
    : [...(currentUser.learnSkills || []), skillObj];

  const updateData = addingSkillType === 'teach'
    ? { teachSkills: updatedSkills }
    : { learnSkills: updatedSkills };

  try {
    const result = await API.updateProfile(updateData);
    currentUser = result.user;
    saveUser(currentUser);
    renderProfile(currentUser);
    closeSkillModal();
  } catch (error) {
    alert('Failed to add skill: ' + error.message);
  }
}

async function removeSkill(type, index) {
  if (!confirm('Remove this skill?')) return;

  const skills = type === 'teach'
    ? [...(currentUser.teachSkills || [])]
    : [...(currentUser.learnSkills || [])];

  skills.splice(index, 1);

  const updateData = type === 'teach' ? { teachSkills: skills } : { learnSkills: skills };

  try {
    const result = await API.updateProfile(updateData);
    currentUser = result.user;
    saveUser(currentUser);
    renderProfile(currentUser);
  } catch (error) {
    alert('Failed to remove skill: ' + error.message);
  }
}

// Close modals on overlay click
document.getElementById('editModal').addEventListener('click', (e) => {
  if (e.target.id === 'editModal') closeEditModal();
});
document.getElementById('addSkillModal').addEventListener('click', (e) => {
  if (e.target.id === 'addSkillModal') closeSkillModal();
});

// Enter key to add skill
document.getElementById('skillNameInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addSkill();
});

// Escape key to close modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeEditModal();
    closeSkillModal();
  }
});

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
