// Sample user data for initial display
const sampleUsers = [
  {
    name: 'Marc Demo',
    profilePhoto: '',
    skillsOffered: ['JavaScript', 'Python', 'React'],
    skillsWanted: ['Photoshop', 'Graphic Design'],
    rating: 3.9,
    availability: 'weekends',
  },
  {
    name: 'Michell Chen',
    profilePhoto: '',
    skillsOffered: ['UI/UX Design', 'Figma', 'Adobe Creative Suite'],
    skillsWanted: ['JavaScript', 'Web Development'],
    rating: 4.2,
    availability: 'evenings',
  },
  {
    name: 'Joe Williams',
    profilePhoto: '',
    skillsOffered: ['JavaScript', 'Python', 'Node.js'],
    skillsWanted: ['Digital Marketing', 'SEO'],
    rating: 4.0,
    availability: 'anytime',
  },
  {
    name: 'Sarah Johnson',
    profilePhoto: '',
    skillsOffered: ['Content Writing', 'SEO', 'Social Media'],
    skillsWanted: ['Web Design', 'CSS'],
    rating: 3.7,
    availability: 'weekends',
  },
  {
    name: 'Alex Rodriguez',
    profilePhoto: '',
    skillsOffered: ['Mobile Development', 'Swift', 'React Native'],
    skillsWanted: ['Backend Development', 'Database Design'],
    rating: 4.5,
    availability: 'evenings',
  },
  {
    name: 'Emma Wilson',
    profilePhoto: '',
    skillsOffered: ['Photography', 'Video Editing', 'Adobe Premiere'],
    skillsWanted: ['Web Development', 'JavaScript'],
    rating: 3.8,
    availability: 'anytime',
  }
];

// Global users array to store fetched data
let users = [...sampleUsers];

// API base URL
const API_BASE_URL = 'http://localhost:5000/api';

function renderUsers(userArr) {
  const userList = document.getElementById('userList');
  userList.innerHTML = '';
  
  if (userArr.length === 0) {
    userList.innerHTML = '<p class="no-results">No users found matching your criteria.</p>';
    return;
  }
  
  userArr.forEach(user => {
    const card = document.createElement('div');
    card.className = 'user-card';
    card.innerHTML = `
      <div class="profile-photo">${user.profilePhoto ? `<img src="${user.profilePhoto}" alt="Profile">` : user.name[0]}</div>
      <div class="user-info">
        <h2>${user.name}</h2>
        <div class="skills">
          <span class="skill-tag">Skills Offered:</span>
          ${user.skillsOffered && user.skillsOffered.length > 0 ? user.skillsOffered.map(skill => `<span class="skill-tag">${skill}</span>`).join(' ') : '<span class="no-skills">None specified</span>'}
        </div>
        <div class="skills">
          <span class="skill-tag">Skills Wanted:</span>
          ${user.skillsWanted && user.skillsWanted.length > 0 ? user.skillsWanted.map(skill => `<span class="skill-tag">${skill}</span>`).join(' ') : '<span class="no-skills">None specified</span>'}
        </div>
        <div class="rating">Rating: ${user.rating ? user.rating.toFixed(1) : '0.0'}/5</div>
        <div class="availability">Available: ${user.availability || 'Not specified'}</div>
      </div>
      <button class="request-btn">Request</button>
    `;
    userList.appendChild(card);
  });
}

// Fetch users from API or use sample data
async function fetchUsers(searchParams = {}) {
  // For now, use sample data. Uncomment the API call when backend is ready
  if (Object.keys(searchParams).length === 0) {
    // Initial load - show all sample users
    users = [...sampleUsers];
    renderUsers(users);
    return;
  }
  
  // Filter sample data based on search parameters
  let filteredUsers = [...sampleUsers];
  
  if (searchParams.skill) {
    const searchTerm = searchParams.skill.toLowerCase();
    filteredUsers = filteredUsers.filter(user => {
      const allSkills = [...(user.skillsOffered || []), ...(user.skillsWanted || [])];
      return allSkills.some(skill => skill.toLowerCase().includes(searchTerm));
    });
  }
  
  if (searchParams.availability) {
    filteredUsers = filteredUsers.filter(user => 
      user.availability === searchParams.availability
    );
  }
  
  users = filteredUsers;
  renderUsers(users);
  
  /* Uncomment this when backend is ready:
  try {
    const url = new URL(`${API_BASE_URL}/users/search`);
    Object.keys(searchParams).forEach(key => {
      if (searchParams[key]) {
        url.searchParams.append(key, searchParams[key]);
      }
    });
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    
    const data = await response.json();
    users = data;
    renderUsers(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    document.getElementById('userList').innerHTML = '<p class="error">Error loading users. Please try again.</p>';
  }
  */
}

// Search and filter handlers
const searchInput = document.getElementById('searchInput');
const availabilityFilter = document.getElementById('availabilityFilter');
const searchBtn = document.getElementById('searchBtn');

function performSearch() {
  const searchParams = {};
  
  if (searchInput.value.trim()) {
    searchParams.skill = searchInput.value.trim();
  }
  
  if (availabilityFilter.value) {
    searchParams.availability = availabilityFilter.value;
  }
  
  fetchUsers(searchParams);
}

// Initial load
fetchUsers();

// Event listeners
searchBtn.addEventListener('click', performSearch);
availabilityFilter.addEventListener('change', performSearch);
searchInput.addEventListener('keyup', e => { 
  if (e.key === 'Enter') performSearch(); 
});

// Pagination (placeholder, not functional yet)
// You can implement real pagination when backend is ready 

document.getElementById('loginBtn').addEventListener('click', function() {
  window.location.href = 'login.html';
}); 