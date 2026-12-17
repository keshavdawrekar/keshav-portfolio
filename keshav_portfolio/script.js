// 1. ANIMATED PARTICLE NETWORK BACKGROUND
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', e => {
  mouse.x = e.x;
  mouse.y = e.y;
});

for (let i = 0; i < 55; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
    r: Math.random() * 2 + 1
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#00f5d4';

  particles.forEach((p, idx) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = accentColor;
    ctx.fill();

    // Connect nearby particles
    for (let j = idx + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
      if (dist < 120) {
        ctx.strokeStyle = accentColor + '26';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }

    // Connect to mouse cursor
    if (mouse.x && mouse.y) {
      const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (mDist < 150) {
        ctx.strokeStyle = accentColor + '55';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// 2. LIVE TYPING ROLE ANIMATION
const roles = [
  "Java & C++ Software Developer",
  "DSA Problem Solver & Programmer",
  "Power BI & Data Analytics Builder",
  "Microsoft Azure Cloud Explorer"
];
let roleIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
  const el = document.getElementById('typingRole');
  if (!el) return;
  const current = roles[roleIdx];
  el.textContent = deleting ? current.slice(0, charIdx--) : current.slice(0, charIdx++);

  if (!deleting && charIdx > current.length) {
    deleting = true;
    setTimeout(typeLoop, 1400);
    return;
  }
  if (deleting && charIdx < 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    charIdx = 0;
  }
  setTimeout(typeLoop, deleting ? 40 : 75);
}
typeLoop();

// 3. 3D TILT CARD INTERACTION
document.addEventListener('mousemove', e => {
  document.querySelectorAll('.tilt-card').forEach(card => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
      const rotateX = ((y / rect.height) - 0.5) * -8;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    } else {
      card.style.transform = '';
    }
  });
});

// 4. INTERACTIVE TERMINAL COMMANDS
function handleTerminalKey(e) {
  if (e.key === 'Enter') {
    const val = e.target.value.trim();
    if (val) runCommand(val);
    e.target.value = '';
  }
}

function runCommand(cmd) {
  const out = document.getElementById('terminalOutput');
  const c = cmd.toLowerCase();
  if (c === 'clear') {
    out.innerHTML = `<div class="term-line"><span class="t-accent">keshav@portfolio:~$</span> Terminal cleared.</div>`;
    return;
  }

  let response = '';
  if (c === 'skills') {
    response = `[Languages]: C, C++, Core Java, Advance Java (In Progress), JavaScript | [Web]: HTML5, CSS3 | [Data/Cloud]: Power BI, Microsoft Azure, DSA`;
  } else if (c === 'projects') {
    response = `1. Carbon Sense (Power BI + Web)  |  2. HealthTech Smart Care (Java + DSA)  |  3. DSA & Core Logic Suite (C/C++)`;
  } else if (c === 'education') {
    response = `B.Tech in Computer Science & Engineering — Chameli Devi Group of Institutions (CDGI), Indore.`;
  } else {
    response = `Command '${cmd}' executed. Try: skills, projects, education, or clear.`;
  }

  out.innerHTML += `
    <div class="term-line"><span class="t-accent">keshav@portfolio:~$</span> ${cmd}</div>
    <div class="term-resp">${response}</div>
  `;
  out.scrollTop = out.scrollHeight;
}

// 5. PAGE SWITCHING
function switchPage(pageName) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById('page-' + pageName).classList.add('active');
  const activeBtn = document.querySelector(`.nav-btn[data-page="${pageName}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  document.getElementById('navLinks').classList.remove('show');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  document.getElementById('navLinks').classList.toggle('show');
}

// 6. GLOBAL SEARCH
const searchIndex = [
  { title: 'Carbon Sense (Power BI + Web)', page: 'projects' },
  { title: 'HealthTech Smart Care (Java + DSA)', page: 'projects' },
  { title: 'DSA & Core Logic Suite (C / C++)', page: 'projects' },
  { title: 'Core Java & Advance Java Skills', page: 'projects' },
  { title: 'Microsoft Azure Fundamentals Certificate', page: 'about' },
  { title: 'Power BI Analytics Certificate', page: 'about' },
  { title: 'About Keshav Dawrekar (CDGI Indore)', page: 'about' }
];

function handleSearch(query) {
  const box = document.getElementById('searchResults');
  const q = query.trim().toLowerCase();
  if (!q) return box.classList.add('hidden');

  const matches = searchIndex.filter(i => i.title.toLowerCase().includes(q));
  box.innerHTML = matches.length
    ? matches.map(m => `<div class="search-item" onclick="selectSearch('${m.page}')">⚡ ${m.title}</div>`).join('')
    : `<div class="search-item">No results found</div>`;
  box.classList.remove('hidden');
}

function selectSearch(page) {
  document.getElementById('searchResults').classList.add('hidden');
  document.getElementById('globalSearch').value = '';
  switchPage(page);
}

// 7. FILTER & ADMIN ADD PROJECT
function filterProjects(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    card.style.display = (category === 'all' || card.dataset.category === category) ? 'block' : 'none';
  });
}

function openAddProjectModal() {
  openModal(`
    <h3 style="margin-bottom:12px;">➕ Add New Portfolio Project</h3>
    <input type="text" id="newProjTitle" placeholder="Project Title (e.g., Smart Attendance Java App)" />
    <input type="text" id="newProjStack" placeholder="Tech Stack (e.g., Java, MySQL, HTML/CSS)" />
    <textarea id="newProjDesc" rows="3" placeholder="Short description of what this project does..."></textarea>
    <button class="primary-btn" onclick="saveNewProject()">Publish Project</button>
  `);
}

function saveNewProject() {
  const title = document.getElementById('newProjTitle').value.trim();
  const stack = document.getElementById('newProjStack').value.trim() || 'Java • Web';
  const desc = document.getElementById('newProjDesc').value.trim();
  if (!title || !desc) return showToast('Please enter title and description');

  const grid = document.getElementById('projectsGrid');
  const card = document.createElement('div');
  card.className = 'glass-card project-card tilt-card';
  card.dataset.category = 'java';
  card.innerHTML = `
    <div class="card-top-row"><span class="tag">${stack}</span><span class="proj-badge">NEW</span></div>
    <h3>${title}</h3>
    <p>${desc}</p>
    <div class="card-footer-row">
      <button class="primary-btn small-btn" onclick="openProjectModal('${title}', '${stack}', '${desc}')">Inspect Architecture ⚡</button>
    </div>
  `;
  grid.prepend(card);
  document.getElementById('globalModal').classList.add('hidden');
  showToast('New Project Added Live!');
}

// 8. SETTINGS, THEME, ACCENT & PHOTO
function toggleSettings() {
  document.getElementById('settingsDrawer').classList.toggle('hidden');
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('kd_theme', isLight ? 'light' : 'dark');
  showToast(isLight ? 'Light Glass Theme Enabled' : 'Dark Cyber Theme Enabled');
}

function setAccent(c1, c2) {
  document.documentElement.style.setProperty('--accent', c1);
  document.documentElement.style.setProperty('--accent-2', c2);
  localStorage.setItem('kd_accent_1', c1);
  localStorage.setItem('kd_accent_2', c2);
  showToast('Accent Glow Updated!');
}

function uploadProfilePhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('heroProfileImg').src = e.target.result;
    localStorage.setItem('kd_photo', e.target.result);
    showToast('Profile Photo Updated!');
  };
  reader.readAsDataURL(file);
}

function resetPhoto() {
  localStorage.removeItem('kd_photo');
  document.getElementById('heroProfileImg').src = './keshav.jpg';
  showToast('Restored keshav.jpg');
}

function handleImgError(img) {
  img.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><rect width='100%25' height='100%25' fill='%230f172a'/><text x='50%25' y='54%25' font-size='64' font-family='Arial' font-weight='bold' fill='%2300f5d4' text-anchor='middle'>KD</text></svg>";
}

// 9. AUTH LOGIN / LOGOUT
let isLoggedIn = false;

function handleAuthClick() {
  if (isLoggedIn) {
    isLoggedIn = false;
    document.getElementById('authBtn').innerText = 'Login';
    document.getElementById('userBadge').classList.add('hidden');
    document.getElementById('addProjectBtn').classList.add('hidden');
    showToast('Logged out');
  } else {
    openModal(`
      <h3 style="margin-bottom:10px;">🔐 Admin Studio Login</h3>
      <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:14px;">Login as Keshav Dawrekar to unlock live project publishing.</p>
      <input type="text" value="Keshav Dawrekar" />
      <input type="password" value="keshav@2026" />
      <button class="primary-btn" onclick="confirmLogin()">Unlock Admin Mode 🚀</button>
    `);
  }
}

function confirmLogin() {
  isLoggedIn = true;
  document.getElementById('authBtn').innerText = 'Logout';
  document.getElementById('userBadge').classList.remove('hidden');
  document.getElementById('addProjectBtn').classList.remove('hidden');
  document.getElementById('globalModal').classList.add('hidden');
  showToast('Admin Mode Unlocked! You can now add projects.');
}

// 10. MODALS & TOAST
function openProjectModal(title, stack, desc) {
  openModal(`
    <span class="tag">${stack}</span>
    <h3 style="margin:10px 0; font-size:1.4rem;">${title}</h3>
    <p style="color:var(--text-muted); line-height:1.65; margin-bottom:20px;">${desc}</p>
    <button class="primary-btn small-btn" onclick="document.getElementById('globalModal').classList.add('hidden')">Done</button>
  `);
}

function openCertModal(certTitle, issuer, certId) {
  openModal(`
    <div style="border:2px solid var(--accent); padding:24px; border-radius:16px; text-align:center; background:rgba(0,245,212,0.04);">
      <p style="font-size:0.78rem; color:var(--accent); letter-spacing:2px; font-weight:700;">VERIFIED CERTIFICATE</p>
      <h3 style="margin:14px 0; font-size:1.3rem;">${certTitle}</h3>
      <p style="color:var(--text-muted); font-size:0.9rem;">Proudly Awarded To</p>
      <h2 style="margin:8px 0; color:var(--accent); font-size:1.6rem;">Keshav Dawrekar</h2>
      <p style="font-size:0.84rem; color:var(--text-muted); margin-top:12px;">Issued by ${issuer} • Credential ID: ${certId}</p>
    </div>
    <div style="text-align:right; margin-top:16px;">
      <button class="outline-btn small-btn" onclick="document.getElementById('globalModal').classList.add('hidden')">Close Preview</button>
    </div>
  `);
}

function openModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('globalModal').classList.remove('hidden');
}

function closeModal(e) {
  if (e.target.id === 'globalModal') document.getElementById('globalModal').classList.add('hidden');
}

function submitContact(e) {
  e.preventDefault();
  const name = document.getElementById('senderName').value;
  e.target.reset();
  showToast(`Message sent to Keshav from ${name}!`);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3200);
}

window.onload = () => {
  if (localStorage.getItem('kd_theme') === 'light') document.body.classList.add('light-mode');
  const c1 = localStorage.getItem('kd_accent_1');
  const c2 = localStorage.getItem('kd_accent_2');
  if (c1 && c2) {
    document.documentElement.style.setProperty('--accent', c1);
    document.documentElement.style.setProperty('--accent-2', c2);
  }
  const savedPhoto = localStorage.getItem('kd_photo');
  if (savedPhoto) document.getElementById('heroProfileImg').src = savedPhoto;
};
