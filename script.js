const STORAGE_KEYS = {
  projects: 'elan-projects-v1',
  saved: 'elan-saved-v1',
  profiles: 'songa-profiles-v1',
  ownProfile: 'songa-own-profile-v1',
  requests: 'songa-join-requests-v1'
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
    avatar: 'avatar-green',
    stage: 'School pilot',
    impact: 'Junior high learners can practise science with materials their schools already have, even when the internet is down.',
    needs: ['Science facilitator', 'Illustrator'],
    participants: [
      { name: 'Amina O.', initials: 'AO', role: 'Project lead', avatar: 'avatar-green' },
      { name: 'Kwame A.', initials: 'KA', role: 'Workshop facilitator', avatar: 'avatar-yellow' },
      { name: 'Lea M.', initials: 'LM', role: 'Lesson writer', avatar: 'avatar-peach' }
    ]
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
    avatar: 'avatar-peach',
    stage: 'Field study',
    impact: 'Support programmes can reach women in informal markets earlier, using evidence from the traders themselves.',
    needs: ['Interviewer', 'Data analyst'],
    participants: [
      { name: 'Sarah K.', initials: 'SK', role: 'Lead researcher', avatar: 'avatar-peach' },
      { name: 'Efua M.', initials: 'EM', role: 'Market interviewer', avatar: 'avatar-lilac' },
      { name: 'Kojo S.', initials: 'KS', role: 'Data analyst', avatar: 'avatar-green' }
    ]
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
    avatar: 'avatar-lilac',
    stage: 'Thesis',
    impact: 'Residents get shaded walking options for hotter months instead of relying on the most exposed routes.',
    needs: ['GIS assistant'],
    participants: [
      { name: 'Jules N.', initials: 'JN', role: 'Author', avatar: 'avatar-lilac' },
      { name: 'Aline U.', initials: 'AU', role: 'Field mapper', avatar: 'avatar-green' }
    ]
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
    avatar: 'avatar-blue',
    stage: 'Campus pilot',
    impact: 'Plastic collected on campus becomes durable products, so useful material stays in local circulation.',
    needs: ['Materials tester', 'Outreach lead'],
    participants: [
      { name: 'Mariam D.', initials: 'MD', role: 'Project lead', avatar: 'avatar-blue' },
      { name: 'Peter O.', initials: 'PO', role: 'Materials', avatar: 'avatar-yellow' },
      { name: 'Wanjiku N.', initials: 'WN', role: 'Campus outreach', avatar: 'avatar-peach' }
    ]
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
    avatar: 'avatar-yellow',
    stage: 'Prototype',
    impact: 'Young people can record and share Wolof and Pulaar stories in a format that is easy to pass on.',
    needs: ['Audio editor', 'Community storyteller'],
    participants: [
      { name: 'Fatou B.', initials: 'FB', role: 'Designer & author', avatar: 'avatar-yellow' },
      { name: 'Ibrahima S.', initials: 'IS', role: 'Audio', avatar: 'avatar-green' },
      { name: 'Awa D.', initials: 'AD', role: 'Story collection', avatar: 'avatar-lilac' }
    ]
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
    avatar: 'avatar-peach',
    stage: 'Open to collaborate',
    impact: 'Clear visuals help families act on trusted health advice without needing a long leaflet or a clinic visit.',
    needs: ['Health reviewer', 'Translator'],
    participants: [
      { name: 'Nadia T.', initials: 'NT', role: 'Illustrator', avatar: 'avatar-peach' },
      { name: 'Brian K.', initials: 'BK', role: 'Health reviewer', avatar: 'avatar-green' }
    ]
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
    avatar: 'avatar-green',
    stage: 'In production',
    impact: 'Young audiences see Kinshasa neighbourhood stories on screen, told by students who live there.',
    needs: ['Animator', 'Writer'],
    participants: [
      { name: 'Grâce N.', initials: 'GN', role: 'Director', avatar: 'avatar-green' },
      { name: 'Patrick M.', initials: 'PM', role: 'Animator', avatar: 'avatar-lilac' },
      { name: 'Chantal B.', initials: 'CB', role: 'Writer', avatar: 'avatar-yellow' }
    ]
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
const projectPage = document.querySelector('#project-page');
const siteMain = document.querySelector('#main-content');
const siteFooter = document.querySelector('.footer');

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
let joinRequests = readStorage(STORAGE_KEYS.requests, {});
let listScroll = 0;
if (!Array.isArray(userProjects)) userProjects = [];
if (!Array.isArray(savedProjects)) savedProjects = [];
if (!joinRequests || typeof joinRequests !== 'object' || Array.isArray(joinRequests)) joinRequests = {};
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

function asList(value, fallback) {
  if (Array.isArray(value) && value.length) return value;
  if (typeof value === 'string' && value.trim()) {
    return value.split(',').map(item => item.trim()).filter(Boolean);
  }
  return fallback;
}

function projectTeam(project) {
  if (Array.isArray(project.participants) && project.participants.length) return project.participants;
  return [{
    name: project.name,
    initials: project.initials,
    role: 'Project lead',
    avatar: project.avatar || 'avatar-green'
  }];
}

function projectNeeds(project) {
  return asList(project.needs, ['Collaborator']);
}

function projectStage(project) {
  if (project.stage) return project.stage;
  if (project.type === 'Thesis') return 'In progress';
  if (project.type === 'Research') return 'Study';
  if (project.type === 'Skill') return 'Open to collaborate';
  return 'Early stage';
}

function projectImpact(project) {
  return project.impact || project.description;
}

function requestsFor(projectId) {
  return Array.isArray(joinRequests[projectId]) ? joinRequests[projectId] : [];
}

function projectIdFromHash() {
  const match = location.hash.match(/^#project=(.+)$/);
  return match ? decodeURIComponent(match[1]) : '';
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
      <article class="project-card" data-open="${escapeHTML(project.id)}" tabindex="0" aria-label="Open project: ${escapeHTML(project.title)}">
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
          <div class="card-tags"><span class="card-tag">${escapeHTML(project.skill || project.type)}</span><span class="card-tag">${projectTeam(project).length} ${projectTeam(project).length === 1 ? 'participant' : 'participants'}</span></div>
          <p class="open-project">View team and impact <span aria-hidden="true">↗</span></p>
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
    impact: formData.get('impact').trim(),
    needs: asList(formData.get('needs'), ['Collaborator']),
    stage: formData.get('type') === 'Thesis' ? 'In progress' : formData.get('type') === 'Research' ? 'Study' : formData.get('type') === 'Skill' ? 'Open to collaborate' : 'Early stage',
    participants: [{
      name,
      initials: name.split(/\s+/).map(part => part[0]).slice(0, 2).join('').toUpperCase(),
      role: 'Project lead',
      avatar: avatarColors[userProjects.length % avatarColors.length]
    }],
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

function renderProjectPage(project) {
  const team = projectTeam(project);
  const needs = projectNeeds(project);
  const requests = requestsFor(project.id);
  const facts = [project.type, projectStage(project), project.field, project.location, project.skill].filter(Boolean);

  projectPage.innerHTML = `
    <button class="back-button" type="button" data-back>← Back to projects</button>
    <p class="project-kicker">${escapeHTML(project.type)} · ${escapeHTML(project.location || project.field)}</p>
    <h1>${escapeHTML(project.title)}</h1>
    <div class="project-facts">${facts.map(fact => `<span>${escapeHTML(fact)}</span>`).join('')}</div>
    <div class="project-layout">
      <div>
        <section class="detail-block">
          <h2>About this work</h2>
          <p class="detail-copy">${escapeHTML(project.description)}</p>
        </section>
        <section class="detail-block">
          <div class="impact-box">
            <small>SHORT IMPACT</small>
            <p>${escapeHTML(projectImpact(project))}</p>
          </div>
        </section>
        <section class="detail-block">
          <h2>Open roles</h2>
          <ul class="role-list">${needs.map(role => `<li>${escapeHTML(role)}</li>`).join('')}</ul>
        </section>
        <section class="detail-block">
          <h2>Participants <span class="participant-count">${team.length + requests.length}</span></h2>
          <ul class="participant-list">
            ${team.map(person => `
              <li>
                <span class="participant-avatar ${escapeHTML(person.avatar || 'avatar-green')}">${escapeHTML(person.initials || person.name.split(/\s+/).map(part => part[0]).slice(0, 2).join('').toUpperCase())}</span>
                <span class="participant-meta"><strong>${escapeHTML(person.name)}</strong><span>${escapeHTML(person.role || 'Participant')}</span></span>
                <em class="member-status">Team</em>
              </li>`).join('')}
            ${requests.map(request => `
              <li>
                <span class="participant-avatar avatar-yellow">${escapeHTML(request.initials)}</span>
                <span class="participant-meta"><strong>${escapeHTML(request.name)}</strong><span>${escapeHTML(request.role)}</span></span>
                <em class="member-status pending">Request sent</em>
              </li>`).join('')}
          </ul>
        </section>
        <section class="detail-block">
          <h2>Project lead</h2>
          <p class="detail-copy">${escapeHTML(project.name)} · ${escapeHTML(project.email)}</p>
          <a class="contact-link" href="mailto:${encodeURIComponent(project.email).replace(/%40/gi, '@')}?subject=${encodeURIComponent(`About: ${project.title}`)}">Email ${escapeHTML(project.name)} ↗</a>
        </section>
      </div>
      <aside class="join-panel">
        <p class="eyebrow">JOIN THE TEAM</p>
        <h2>Request to join</h2>
        <p class="dialog-intro">Tell the team how you can help. Your request stays in this browser, with the rest of the prototype.</p>
        <form id="join-form">
          <label>Your name *<input name="name" type="text" maxlength="40" required placeholder="e.g. Amina"></label>
          <label>Email *<input name="email" type="email" maxlength="100" required placeholder="you@example.com"></label>
          <label>Role you can take *<input name="role" type="text" maxlength="40" required placeholder="e.g. ${escapeHTML(needs[0] || 'Collaborator')}"></label>
          <label>Why you want to join *<textarea name="message" rows="3" maxlength="240" required placeholder="What can you contribute?"></textarea></label>
          <button class="button button-dark submit-button" type="submit">Send my request <span aria-hidden="true">↗</span></button>
        </form>
        <p class="join-note">The project lead can be reached at ${escapeHTML(project.email)}. This demo does not send the request to a server.</p>
        ${requests.length ? `<ul class="request-list">${requests.map(request => `
          <li>
            <strong>${escapeHTML(request.name)} · ${escapeHTML(request.role)}</strong>
            <span>${escapeHTML(request.email)} · ${escapeHTML(request.date)}</span>
            <p>${escapeHTML(request.message)}</p>
          </li>`).join('')}</ul>` : ''}
      </aside>
    </div>`;
}

function openProject(id, fromHistory = false) {
  const project = allProjects().find(item => item.id === id);
  if (!project) {
    if (projectIdFromHash()) history.replaceState({ view: 'list' }, '', location.pathname + location.search);
    showToast('This project could not be found.');
    return;
  }
  if (!document.body.classList.contains('view-project')) listScroll = window.scrollY;
  if (!fromHistory) {
    history.pushState({ view: 'project', id }, '', `#project=${encodeURIComponent(id)}`);
  }
  renderProjectPage(project);
  siteMain.hidden = true;
  siteFooter.hidden = true;
  projectPage.hidden = false;
  document.body.classList.add('view-project');
  window.scrollTo(0, 0);
  const backButton = projectPage.querySelector('[data-back]');
  if (backButton) backButton.focus();
}

function closeProject(fromHistory = false) {
  const wasOpen = !projectPage.hidden;
  projectPage.hidden = true;
  projectPage.innerHTML = '';
  siteMain.hidden = false;
  siteFooter.hidden = false;
  document.body.classList.remove('view-project');
  if (!fromHistory && projectIdFromHash()) {
    history.pushState({ view: 'list' }, '', location.pathname + location.search);
  }
  if (wasOpen) window.scrollTo(0, listScroll);
}

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-save]');
  if (button) {
    const projectId = button.dataset.save;
    const isSaved = savedProjects.includes(projectId);
    const updatedSaved = isSaved
      ? savedProjects.filter(id => id !== projectId)
      : [...savedProjects, projectId];

    if (!saveStorage(STORAGE_KEYS.saved, updatedSaved)) return;
    savedProjects = updatedSaved;
    renderProjects();
    showToast(isSaved ? 'Removed from your saved projects.' : 'Added to your saved projects.');
    return;
  }

  if (event.target.closest('a')) return;
  const card = event.target.closest('[data-open]');
  if (!card) return;
  openProject(card.dataset.open);
});

grid.addEventListener('keydown', event => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  if (event.target.closest('a, button')) return;
  const card = event.target.closest('[data-open]');
  if (!card) return;
  event.preventDefault();
  openProject(card.dataset.open);
});

projectPage.addEventListener('click', event => {
  if (event.target.closest('[data-back]')) closeProject();
});

projectPage.addEventListener('submit', event => {
  if (event.target.id !== 'join-form') return;
  event.preventDefault();
  const formElement = event.target;
  if (!formElement.reportValidity()) return;

  const projectId = projectIdFromHash();
  const project = allProjects().find(item => item.id === projectId);
  if (!project) return;

  const data = new FormData(formElement);
  const email = data.get('email').trim().toLocaleLowerCase('en');
  const existing = requestsFor(projectId);
  if (existing.some(request => request.email.toLocaleLowerCase('en') === email)) {
    showToast('A request from this email is already on this project.');
    return;
  }

  const name = data.get('name').trim();
  const request = {
    id: `req-${Date.now()}`,
    name,
    initials: name.split(/\s+/).map(part => part[0]).slice(0, 2).join('').toUpperCase(),
    email,
    role: data.get('role').trim(),
    message: data.get('message').trim(),
    date: new Date().toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' })
  };
  const updated = { ...joinRequests, [projectId]: [...existing, request] };
  if (!saveStorage(STORAGE_KEYS.requests, updated)) return;
  joinRequests = updated;
  const scrollY = window.scrollY;
  renderProjectPage(project);
  window.scrollTo(0, scrollY);
  showToast('Your request to join was saved for this project.');
});

document.querySelectorAll('a.brand, a[href="#discover"], a[href="#profiles"], a[href="#community"], a[href="#projects"]').forEach(link => {
  link.addEventListener('click', event => {
    if (projectPage.hidden) return;
    event.preventDefault();
    const href = link.getAttribute('href');
    closeProject();
    if (href && href.startsWith('#') && href.length > 1) {
      document.querySelector(href)?.scrollIntoView();
    }
  });
});

window.addEventListener('popstate', () => {
  const id = projectIdFromHash();
  if (id) openProject(id, true);
  else closeProject(true);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !projectPage.hidden && !dialog.open && !profileDialog.open) {
    closeProject();
    return;
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    if (!projectPage.hidden) return;
    event.preventDefault();
    searchInput.focus();
    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

renderProjects();
renderProfiles();
if (projectIdFromHash()) openProject(projectIdFromHash(), true);
