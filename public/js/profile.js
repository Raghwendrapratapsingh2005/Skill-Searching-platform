// --- Profile Photo ---
const profilePhoto = document.getElementById('profilePhoto');
const addEditPhotoBtn = document.getElementById('addEditPhotoBtn');
const removePhotoBtn = document.getElementById('removePhotoBtn');

addEditPhotoBtn.addEventListener('click', () => {
  // Placeholder: Simulate photo upload
  profilePhoto.textContent = '';
  const img = document.createElement('img');
  img.src = 'images/user-avatar.png';
  img.alt = 'Profile';
  img.style.width = '100%';
  img.style.height = '100%';
  img.style.borderRadius = '50%';
  profilePhoto.appendChild(img);
});

removePhotoBtn.addEventListener('click', () => {
  profilePhoto.textContent = 'A';
});

// --- Skills Offered ---
const skillsOfferedDiv = document.getElementById('skillsOffered');
const addSkillOffered = document.getElementById('addSkillOffered');

addSkillOffered.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && this.value.trim()) {
    e.preventDefault();
    addSkillTag(this.value, skillsOfferedDiv);
    this.value = '';
  }
});

// --- Skills Wanted ---
const skillsWantedDiv = document.getElementById('skillsWanted');
const addSkillWanted = document.getElementById('addSkillWanted');

addSkillWanted.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && this.value.trim()) {
    e.preventDefault();
    addSkillTag(this.value, skillsWantedDiv);
    this.value = '';
  }
});

function addSkillTag(skill, container) {
  const tag = document.createElement('span');
  tag.className = 'skill-tag-edit';
  tag.innerHTML = `${skill} <span class="remove-skill">&times;</span>`;
  container.insertBefore(tag, container.lastElementChild);
  tag.querySelector('.remove-skill').addEventListener('click', () => tag.remove());
}

// Remove skill tags (for initial tags)
[...document.querySelectorAll('.remove-skill')].forEach(btn => {
  btn.addEventListener('click', e => {
    btn.parentElement.remove();
  });
});

// --- Discard Button ---
document.getElementById('discardBtn').addEventListener('click', () => {
  window.location.reload();
}); 