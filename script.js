const STORAGE_KEYS = {
  projects: 'elan-projects-v1',
  saved: 'elan-saved-v1',
  profiles: 'songa-profiles-v1',
  ownProfile: 'songa-own-profile-v1'
};

const demoProjects = [
  {
    id: 'demo-1',
    name: 'Amina O.',
    initials: 'AM',
    field: 'Education',
    location: 'Tamale, Ghana',
    title: 'Making science click offline',
    type: 'Project',
    description: 'Low-cost, hands-on science activities that help junior high learners explore STEM, even with limited internet access.',
    skill: 'Learning design',
    email: 'amina@example.com',
    color: 'green',
    avatar: 'avatar-green'
  },
  {
    id: 'demo-2',
    name: 'Sarah K.',
    initials: 'SK',
    field: 'Entrepreneurship',
    location: 'Accra, Ghana',
    title: 'Women building local businesses',
    type: 'Research',
    description: 'A student-led study on the opportunities and barriers facing women entrepreneurs in Ghana’s informal markets.',
    skill: 'Community research',
    email: 'sarah@example.com',
    color: 'pink',
    avatar: 'avatar-peach'
  },
  {
    id: 'demo-3',
    name: 'Jules N.',
    initials: 'JN',
    field: 'Digital & tech',
    location: 'Kigali, Rwanda',
    title: 'Mapping cooler walking routes',
    type: 'Thesis',
    description: 'Mapping shaded routes and urban heat to help Kigali residents find more comfortable ways to get around.',
    skill: 'GIS mapping',
    email: 'jules@example.com',
    color: 'lilac',
    avatar: 'avatar-lilac'
  },
  {
    id: 'demo-4',
    name: 'Mariam D.',
    initials: 'MD',
    field: 'Climate & environment',
    location: 'Nairobi, Kenya',
    title: 'Giving plastic a second life',
    type: 'Project',
    description: 'A campus initiative turning locally collected plastic waste into useful, durable products.',
    skill: 'Circular economy',
    email: 'mariam@example.com',
    color: 'blue',
    avatar: 'avatar-blue'
  },
  {
    id: 'demo-5',
    name: 'Fatou B.',
    initials: 'FB',
    field: 'Creative arts',
    location: 'Dakar, Senegal',
    title: 'Stories in Wolof and Pulaar',
    type: 'Thesis',
    description: 'Exploring how accessible digital storytelling can help young people share local languages and oral histories.',
    skill: 'UX design',
    email: 'fatou@example.com',
    color: 'yellow',
    avatar: 'avatar-yellow'
  },
  {
    id: 'demo-6',
    name: 'Nadia T.',
    initials: 'NT',
    field: 'Health',
    location: 'Kampala, Uganda',
    title: 'Health information people can use',
    type: 'Skill',
    description: 'I design clear, inclusive visual materials that make trusted public health information easier to understand.',
    skill: 'Illustration',
    email: 'nadia@example.com',
    color: 'peach',
    avatar: 'avatar-peach'
  },
  {
    id: 'demo-7',
    name: 'Grâce N.',
    initials: 'GN',
    field: 'Creative arts',
    location: 'Kinshasa, Democratic Republic of the Congo',
    title: 'Kinshasa stories through motion',
    type: 'Project',
    description: 'A student-led animation project sharing Kinshasa neighbourhood stories with young audiences across the DRC.',
    skill: 'Animation',
    email: 'grace@example.com',
    color: 'green',
    avatar: 'avatar-green'
  }
];

const visualIcons = {
  Project: '✳',
  Research: '⌕',
  Thesis: '✦',
  Skill: '✎'
};

const avatarColors = ['avatar-green', 'avatar-peach', 'avatar-lilac', 'avatar-blue', 'avatar-yellow'];
const demoProfiles = [
  { id: 'profile-1', name: 'Amina O.', initials: 'AO', field: 'Education technology', location: 'Tamale, Ghana', level: 'Final year', skills: ['Learning design', 'STEM', 'Facilitation'], bio: 'Building accessible offline science resources for junior high learners.', lookingFor: 'Project collaborators', email: 'amina@example.com', color: 'green' },
  { id: 'profile-2', name: 'Sarah K.', initials: 'SK', field: 'Business & entrepreneurship', location: 'Accra, Ghana', level: 'Master’s student', skills: ['Market research', 'Data analysis', 'Community research'], bio: 'Studying how women-led businesses grow in local African markets.', lookingFor: 'Investors / mentors', email: 'sarah@example.com', color: 'peach' },
  { id: 'profile-3', name: 'Jules N.', initials: 'JN', field: 'Urban technology', location: 'Kigali, Rwanda', level: 'Final year', skills: ['GIS mapping', 'JavaScript', 'Urban research'], bio: 'Turning urban data into practical tools for cooler, more walkable cities.', lookingFor: 'Job opportunities', email: 'jules@example.com', color: 'lilac' },
  { id: 'profile-4', name: 'Mariam D.', initials: 'MD', field: 'Environmental engineering', location: 'Nairobi, Kenya', level: 'Graduate student', skills: ['Circular economy', 'CAD', 'Field research'], bio: 'Designing low-cost ways to reuse local plastic waste in useful products.', lookingFor: 'Internships', email: 'mariam@example.com', color: 'blue' },
  { id: 'profile-5', name: 'Grâce N.', initials: 'GN', field: 'Animation & storytelling', location: 'Kinshasa, DRC', level: 'Final year', skills: ['Animation', 'Illustration', 'Wolof & French'], bio: 'Creating animated stories that bring Congolese neighbourhood culture to young audiences.', lookingFor: 'Research partners', email: 'grace@example.com', color: 'yellow' }
];
const grid = document.querySelector('#project-grid');
const searchInput = document.querySelector('#search-input');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#publish-dialog');
const form = document.querySelector('#publish-form');
const toast = document.querySelector('#toast');
const profileGrid = document.querySelector('#profile-grid');
const profileSearch = document.querySelector('#profile-search');
const profileDialog = document.querySelector('#profile-dialog');
const profileForm = document.querySelector('#profile-form');
const deleteProfileButton = document.querySelector('#delete-profile');

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.error(`Could not read Songa data (${key}).`, error);
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save Songa data (${key}).`, error);
    showToast('Could not save your changes. Check your browser storage settings.');
    return false;
  }
}

let userProjects = readStorage(STORAGE_KEYS.projects, []);
let savedProjects = readStorage(STORAGE_KEYS.saved, []);
let ownProfile = readStorage(STORAGE_KEYS.ownProfile, null);
if (!Array.isArray(userProjects)) userProjects = [];
if (!Array.isArray(savedProjects)) savedProjects = [];
// Convert posts created in the earlier French version into English labels.
const legacyTypes = { Projet: 'Project', Recherche: 'Research', Mémoire: 'Thesis', Compétence: 'Skill' };
const legacyFields = {
  'Tech & numérique': 'Digital & tech',
  Éducation: 'Education',
  Santé: 'Health',
  Environnement: 'Climate & environment',
  Entrepreneuriat: 'Entrepreneurship',
  'Arts & design': 'Creative arts',
  Autre: 'Other'
};
userProjects = userProjects.map(project => ({
  ...project,
  type: legacyTypes[project.type] || project.type,
  field: legacyFields[project.field] || project.field
}));
let activeFilter = 'All';
let toastTimer;
let lastFocusedElement = null;

function allProjects() {
  return [...userProjects, ...demoProjects];
}

function allProfiles() {
  return ownProfile ? [ownProfile, ...demoProfiles] : demoProfiles;
}

function renderProfiles() {
  const query = profileSearch.value.trim().toLocaleLowerCase('en');
  const profiles = allProfiles().filter(profile => {
    const skills = Array.isArray(profile.skills) ? profile.skills.join(' ') : profile.skills;
    const searchable = `${profile.name} ${profile.field} ${profile.location} ${profile.level || ''} ${skills} ${profile.lookingFor} ${profile.bio}`.toLocaleLowerCase('en');
    return searchable.includes(query);
  });

  profileGrid.innerHTML = profiles.map(profile => {
    const skillList = Array.isArray(profile.skills)
      ? profile.skills
      : profile.skills.split(',').map(skill => skill.trim()).filter(Boolean);
    return `
      <article class="profile-card">
        <div class="profile-card-top">
          <span class="profile-avatar avatar-${escapeHTML(profile.color || 'green')}">${escapeHTML(profile.initials || profile.name.split(/\s+/).map(part => part[0]).slice(0, 2).join('').toUpperCase())}</span>
          ${profile.ownProfile ? '<span class="your-profile-label">My profile</span>' : ''}
        </div>
        <h3>${escapeHTML(profile.name)}</h3>
        <p class="profile-field">${escapeHTML(profile.field)}</p>
        <p class="profile-location">⌖ ${escapeHTML(profile.location)}</p>
        ${profile.level ? `<p class="profile-level">${escapeHTML(profile.level)}</p>` : ''}
        <p class="profile-bio">${escapeHTML(profile.bio)}</p>
        <div class="profile-skills">${skillList.slice(0, 5).map(skill => `<span>${escapeHTML(skill)}</span>`).join('')}</div>
        <p class="looking-for"><small>Looking for</small><strong>${escapeHTML(profile.lookingFor)}</strong></p>
        <a class="profile-contact" href="mailto:${encodeURIComponent(profile.email).replace(/%40/gi, '@')}?subject=${encodeURIComponent(`Let’s connect: ${profile.name}`)}">View / contact profile <span aria-hidden="true">↗</span></a>
      </article>`;
  }).join('');

  if (profiles.length === 0) {
    profileGrid.innerHTML = '<div class="profile-empty"><strong>No student profile found.</strong><span>Try a skill, field or location.</span></div>';
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function renderProjects() {
  const query = searchInput.value.trim().toLocaleLowerCase('en');
  const projects = allProjects().filter(project => {
    const matchesType = activeFilter === 'All'
      || (activeFilter === 'Saved' && savedProjects.includes(project.id))
      || project.type === activeFilter;
    const searchableText = `${project.title} ${project.description} ${project.name} ${project.field} ${project.location || ''} ${project.skill} ${project.type}`.toLocaleLowerCase('en');
    return matchesType && searchableText.includes(query);
  });

  grid.innerHTML = projects.map((project, index) => {
    const isSaved = savedProjects.includes(project.id);
    const avatarClass = project.avatar || avatarColors[index % avatarColors.length];
    const initials = project.initials || project.name.split(/\s+/).map(part => part[0]).slice(0, 2).join('').toUpperCase();
    return `
      <article class="project-card">
        <div class="card-visual visual-${escapeHTML(project.color || 'green')}">
          <span class="visual-shape shape-a" aria-hidden="true"></span>
          <span class="visual-shape shape-b" aria-hidden="true"></span>
          <span class="visual-icon" aria-hidden="true">${visualIcons[project.type] || '✳'}</span>
          <span class="card-type">${escapeHTML(project.type)}</span>
          <button class="save-button${isSaved ? ' saved' : ''}" type="button" data-save="${escapeHTML(project.id)}" aria-label="${isSaved ? 'Remove from saved projects' : 'Save project'}" aria-pressed="${isSaved}">${isSaved ? '♥' : '♡'}</button>
        </div>
        <div class="card-content">
          <p class="card-field">${escapeHTML(project.location ? `${project.field} · ${project.location}` : project.field)}</p>
          <h3>${escapeHTML(project.title)}</h3>
          <p class="card-description">${escapeHTML(project.description)}</p>
          <div class="card-tags"><span class="card-tag">${escapeHTML(project.skill || project.type)}</span><span class="card-tag">Open to connect</span></div>
          <div class="card-footer">
            <div class="student-info">
              <span class="student-avatar ${escapeHTML(avatarClass)}">${escapeHTML(initials)}</span>
              <span class="student-meta"><strong>${escapeHTML(project.name)}</strong><span>Student</span></span>
            </div>
            <a class="contact-link" href="mailto:${encodeURIComponent(project.email).replace(/%40/gi, '@')}?subject=${encodeURIComponent(`About: ${project.title}`)}">Get in touch ↗</a>
          </div>
        </div>
      </article>`;
  }).join('');

  emptyState.hidden = projects.length > 0;
  document.querySelector('#all-count').textContent = allProjects().length;
  document.querySelector('#saved-count').textContent = savedProjects.length;
  document.querySelector('#member-count').textContent = allProjects().length;
  document.querySelector('#results-label').textContent = `${projects.length} ${projects.length === 1 ? 'project' : 'projects'} to discover`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 3200);
}

function openDialog() {
  lastFocusedElement = document.activeElement;
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

function closeDialog() {
  if (typeof dialog.close === 'function') {
    dialog.close();
  } else {
    dialog.removeAttribute('open');
  }
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function openProfileDialog() {
  if (ownProfile) {
    profileForm.elements.name.value = ownProfile.name;
    profileForm.elements.location.value = ownProfile.location;
    profileForm.elements.field.value = ownProfile.field;
    profileForm.elements.level.value = ownProfile.level || '';
    profileForm.elements.skills.value = Array.isArray(ownProfile.skills) ? ownProfile.skills.join(', ') : ownProfile.skills;
    profileForm.elements.bio.value = ownProfile.bio;
    profileForm.elements.lookingFor.value = ownProfile.lookingFor;
    profileForm.elements.email.value = ownProfile.email;
    deleteProfileButton.hidden = false;
  } else {
    profileForm.reset();
    deleteProfileButton.hidden = true;
  }
  if (typeof profileDialog.showModal === 'function') profileDialog.showModal();
  else profileDialog.setAttribute('open', '');
}

function closeProfileDialog() {
  if (typeof profileDialog.close === 'function') profileDialog.close();
  else profileDialog.removeAttribute('open');
}

document.querySelectorAll('#open-publish, #hero-publish, #section-publish, #empty-publish, #banner-publish').forEach(button => {
  button.addEventListener('click', openDialog);
});

document.querySelector('#close-dialog').addEventListener('click', closeDialog);
dialog.addEventListener('click', event => {
  if (event.target === dialog) closeDialog();
});
document.querySelector('#open-profile').addEventListener('click', openProfileDialog);
document.querySelector('#close-profile-dialog').addEventListener('click', closeProfileDialog);
profileDialog.addEventListener('click', event => {
  if (event.target === profileDialog) closeProfileDialog();
});

profileSearch.addEventListener('input', renderProfiles);
document.querySelector('#clear-profile-search').addEventListener('click', () => {
  profileSearch.value = '';
  renderProfiles();
  profileSearch.focus();
});

profileForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!profileForm.reportValidity()) return;

  const data = new FormData(profileForm);
  const name = data.get('name').trim();
  const skills = data.get('skills').split(',').map(skill => skill.trim()).filter(Boolean);
  ownProfile = {
    id: 'own-profile',
    ownProfile: true,
    name,
    initials: name.split(/\s+/).map(part => part[0]).slice(0, 2).join('').toUpperCase(),
    location: data.get('location').trim(),
    field: data.get('field').trim(),
    level: data.get('level').trim(),
    skills,
    bio: data.get('bio').trim(),
    lookingFor: data.get('lookingFor'),
    email: data.get('email').trim(),
    color: 'green'
  };

  if (!saveStorage(STORAGE_KEYS.ownProfile, ownProfile)) return;
  closeProfileDialog();
  renderProfiles();
  showToast('Your student profile is saved and visible.');
});

deleteProfileButton.addEventListener('click', () => {
  if (!ownProfile) return;
  if (!window.confirm('Delete your student profile? This cannot be undone in this browser.')) return;
  try {
    localStorage.removeItem(STORAGE_KEYS.ownProfile);
  } catch (error) {
    console.error('Could not delete Songa profile.', error);
    showToast('Could not delete the profile. Check your browser storage settings.');
    return;
  }
  ownProfile = null;
  profileForm.reset();
  closeProfileDialog();
  renderProfiles();
  showToast('Your student profile was deleted.');
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const name = formData.get('name').trim();
  const project = {
    id: `student-${Date.now()}`,
    name,
    initials: name.split(/\s+/).map(part => part[0]).slice(0, 2).join('').toUpperCase(),
    field: formData.get('field'),
    location: formData.get('location').trim(),
    title: formData.get('title').trim(),
    type: formData.get('type'),
    description: formData.get('description').trim(),
    skill: formData.get('skill').trim() || 'Emerging talent',
    email: formData.get('email').trim(),
    color: ['green', 'pink', 'lilac', 'blue', 'yellow', 'peach'][userProjects.length % 6],
    avatar: avatarColors[userProjects.length % avatarColors.length]
  };

  const updatedProjects = [project, ...userProjects];
  if (!saveStorage(STORAGE_KEYS.projects, updatedProjects)) return;
  userProjects = updatedProjects;
  form.reset();
  closeDialog();
  activeFilter = 'All';
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.classList.toggle('selected', chip.dataset.filter === 'All');
  });
  searchInput.value = '';
  renderProjects();
  showToast('Your work is live. Thanks for sharing it with the community!');
  document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('.filter-row').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.classList.toggle('selected', chip === button);
  });
  renderProjects();
});

searchInput.addEventListener('input', renderProjects);

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-save]');
  if (!button) return;
  const projectId = button.dataset.save;
  const isSaved = savedProjects.includes(projectId);
  const updatedSaved = isSaved
    ? savedProjects.filter(id => id !== projectId)
    : [...savedProjects, projectId];

  if (!saveStorage(STORAGE_KEYS.saved, updatedSaved)) return;
  savedProjects = updatedSaved;
  renderProjects();
  showToast(isSaved ? 'Removed from your saved projects.' : 'Added to your saved projects.');
});

document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

renderProjects();
renderProfiles();
