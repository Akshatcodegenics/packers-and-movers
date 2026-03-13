// FatShe™ Auth System
// Demo credentials:
// Customer: customer@fatshe.com / customer123
// Admin:    admin@fatshe.com    / admin123

const AUTH_KEY = 'fatshe_user';

const USERS = [
  { id: 1, email: 'customer@fatshe.com', password: 'customer123', role: 'customer', name: 'Ramesh Sharma', avatar: 'R' },
  { id: 2, email: 'admin@fatshe.com',    password: 'admin123',    role: 'admin',    name: 'Amit Sharma',  avatar: 'A' },
];

function getUser() {
  try { return JSON.parse(sessionStorage.getItem(AUTH_KEY)); } catch { return null; }
}
function setUser(u) { sessionStorage.setItem(AUTH_KEY, JSON.stringify(u)); }
function clearUser() { sessionStorage.removeItem(AUTH_KEY); }

function login(email, password) {
  const u = USERS.find(x => x.email === email && x.password === password);
  if (!u) return null;
  const { password: _, ...safe } = u;
  setUser(safe);
  return safe;
}
function logout() {
  clearUser();
  window.location.href = getRootPath() + 'index.html';
}

function getRootPath() {
  // If we are in pages/, step up one level
  return window.location.pathname.includes('/pages/') ? '../' : '';
}

// Guard: admin-only pages
function requireAdmin() {
  const u = getUser();
  if (!u || u.role !== 'admin') {
    window.location.href = getRootPath() + 'pages/login.html?redirect=' + encodeURIComponent(window.location.href) + '&need=admin';
    return false;
  }
  return true;
}

// Guard: any logged-in user
function requireAuth() {
  const u = getUser();
  if (!u) {
    window.location.href = getRootPath() + 'pages/login.html?redirect=' + encodeURIComponent(window.location.href);
    return false;
  }
  return true;
}

// Render the nav auth section based on login state
function renderNavAuth(isAdminPage) {
  const u = getUser();
  const containers = document.querySelectorAll('.nav-auth-slot');
  containers.forEach(slot => {
    if (!u) {
      slot.innerHTML = `
        <a href="${getRootPath()}pages/login.html" class="btn btn-primary nav-login-btn">
          <span class="material-symbols-outlined">login</span> Login
        </a>`;
    } else {
      slot.innerHTML = `
        <div class="nav-user-menu" id="nav-user-menu">
          <button class="nav-user-btn" id="nav-user-btn" onclick="toggleUserMenu()">
            <div class="nav-user-avatar">${u.avatar}</div>
            <span class="nav-user-name">${u.name.split(' ')[0]}</span>
            <span class="material-symbols-outlined nav-user-chevron">expand_more</span>
          </button>
          <div class="nav-user-dropdown" id="nav-user-dropdown">
            <div class="nav-user-info">
              <div class="nav-user-info-avatar">${u.avatar}</div>
              <div>
                <div class="nav-user-info-name">${u.name}</div>
                <div class="nav-user-info-role">${u.role === 'admin' ? 'Administrator' : 'Customer'}</div>
              </div>
            </div>
            <div class="nav-dropdown-divider"></div>
            ${u.role === 'admin'
              ? `<a href="${getRootPath()}pages/admin.html" class="nav-dropdown-item"><span class="material-symbols-outlined">admin_panel_settings</span> Admin Dashboard</a>`
              : `<a href="${getRootPath()}pages/dashboard.html" class="nav-dropdown-item"><span class="material-symbols-outlined">dashboard</span> My Dashboard</a>`
            }
            <a href="${getRootPath()}index.html" class="nav-dropdown-item"><span class="material-symbols-outlined">home</span> Home</a>
            <div class="nav-dropdown-divider"></div>
            <button class="nav-dropdown-item nav-logout-btn" onclick="logout()">
              <span class="material-symbols-outlined">logout</span> Logout
            </button>
          </div>
        </div>`;
    }
  });
}

function toggleUserMenu() {
  const dd = document.getElementById('nav-user-dropdown');
  if (dd) dd.classList.toggle('open');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  const menu = document.getElementById('nav-user-menu');
  if (menu && !menu.contains(e.target)) {
    const dd = document.getElementById('nav-user-dropdown');
    if (dd) dd.classList.remove('open');
  }
});

// Inject nav auth styles
(function injectAuthStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-user-menu { position: relative; }
    .nav-user-btn {
      display: flex; align-items: center; gap: 0.5rem;
      background: #f1f5f9; border: none; border-radius: 2rem;
      padding: 0.375rem 0.875rem 0.375rem 0.375rem;
      cursor: pointer; font-family: inherit; font-size: 0.875rem;
      font-weight: 600; color: #334155;
      transition: background 0.2s, box-shadow 0.2s;
    }
    .nav-user-btn:hover { background: #e2e8f0; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .nav-user-avatar {
      width: 2rem; height: 2rem; border-radius: 50%;
      background: var(--primary); color: white;
      display: flex; align-items: center; justify-content: center;
      font-weight: 800; font-size: 0.875rem; flex-shrink: 0;
    }
    .nav-user-name { color: #334155; }
    .nav-user-chevron { font-size: 1.1rem; color: #64748b; transition: transform 0.2s; }
    .nav-user-dropdown {
      position: absolute; top: calc(100% + 0.5rem); right: 0;
      background: white; border: 1px solid #e2e8f0; border-radius: 0.75rem;
      box-shadow: 0 8px 32px rgba(0,0,0,0.12); min-width: 220px;
      display: none; flex-direction: column; overflow: hidden;
      z-index: 999; animation: dropIn 0.18s ease;
    }
    .nav-user-dropdown.open { display: flex; }
    @keyframes dropIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
    .nav-user-info { display:flex;align-items:center;gap:0.75rem;padding:1rem; }
    .nav-user-info-avatar { width:2.5rem;height:2.5rem;border-radius:50%;background:var(--primary);color:white;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;flex-shrink:0; }
    .nav-user-info-name { font-weight:700;font-size:0.9rem; }
    .nav-user-info-role { font-size:0.75rem;color:#64748b;text-transform:capitalize; }
    .nav-dropdown-divider { height:1px;background:#f1f5f9;margin:0; }
    .nav-dropdown-item {
      display:flex;align-items:center;gap:0.75rem;
      padding:0.75rem 1rem;font-size:0.875rem;font-weight:500;color:#334155;
      text-decoration:none;background:none;border:none;cursor:pointer;
      font-family:inherit;width:100%;text-align:left;
      transition:background 0.15s;
    }
    .nav-dropdown-item:hover { background:#f8fafc; }
    .nav-dropdown-item .material-symbols-outlined { font-size:1.1rem;color:#64748b; }
    .nav-logout-btn { color:#dc2626; }
    .nav-logout-btn .material-symbols-outlined { color:#dc2626; }
    .nav-login-btn { display:flex;align-items:center;gap:0.375rem; }
  `;
  document.head.appendChild(style);
})();
