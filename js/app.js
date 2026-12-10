/**
 * Main Application Orchestrator: Connects modules, bootstraps lifecycle,
 * and coordinates global modals, notifications, and theme settings.
 */
const App = (() => {
  function init() {
    StorageEngine.init();
    if (typeof Menu !== 'undefined' && Menu.init) {
      Menu.init(false);
    }
    Auth.init();
    Navigation.init();
    Billing.init();
    setupThemeToggle();
    setupDropdowns();
    setupGlobalModalDismissals();
    evaluateAuthState();
  }

  function evaluateAuthState() {
    const user = Auth.getUser();
    const authScreen = document.getElementById('auth-screen');
    const appShell = document.getElementById('app-shell');

    if (!user) {
      if (authScreen) authScreen.classList.remove('hidden');
      if (appShell) appShell.classList.add('hidden');
      window.location.hash = '';
    } else {
      if (authScreen) authScreen.classList.add('hidden');
      if (appShell) appShell.classList.remove('hidden');

      // Populate user info in header
      const avatarEl = document.getElementById('current-user-avatar');
      const nameEl = document.getElementById('current-user-name');
      const roleEl = document.getElementById('current-user-role');
      const dropNameEl = document.getElementById('dropdown-user-fullname');
      const dropEmailEl = document.getElementById('dropdown-user-email');

      if (avatarEl) avatarEl.textContent = user.name.slice(0, 2).toUpperCase();
      if (nameEl) nameEl.textContent = user.name;
      if (roleEl) roleEl.textContent = user.roleTitle || user.role;
      if (dropNameEl) dropNameEl.textContent = user.name;
      if (dropEmailEl) dropEmailEl.textContent = user.email;

      // Filter sidebar according to current role
      Navigation.filterMenuByRole(user.role);

      // Route to kitchen directly if kitchen user; otherwise to dashboard
      if (user.role === 'kitchen') {
        window.location.hash = 'kitchen';
      } else {
        if (!window.location.hash || window.location.hash === '#') {
          window.location.hash = 'dashboard';
        }
      }

      Navigation.handleRoute();
    }
  }

  function setupThemeToggle() {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;

    btn.onclick = () => {
      document.body.classList.toggle('dark-theme');
      const isDark = document.body.classList.contains('dark-theme');
      btn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    };
  }

  function setupDropdowns() {
    const notifBtn = document.getElementById('notification-btn');
    const notifPanel = document.getElementById('notification-panel');
    const profileBtn = document.getElementById('profile-btn');
    const profilePanel = document.getElementById('profile-panel');

    if (notifBtn && notifPanel) {
      notifBtn.onclick = (e) => {
        e.stopPropagation();
        notifPanel.classList.toggle('hidden');
        if (profilePanel) profilePanel.classList.add('hidden');
      };
    }

    if (profileBtn && profilePanel) {
      profileBtn.onclick = (e) => {
        e.stopPropagation();
        profilePanel.classList.toggle('hidden');
        if (notifPanel) notifPanel.classList.add('hidden');
      };
    }

    window.addEventListener('click', () => {
      if (notifPanel) notifPanel.classList.add('hidden');
      if (profilePanel) profilePanel.classList.add('hidden');
    });

    const clearNotifs = document.getElementById('clear-notifications');
    if (clearNotifs) {
      clearNotifs.onclick = () => {
        const list = document.getElementById('notification-list');
        if (list) list.innerHTML = '<li class="p-4 text-muted text-center"><small>No notifications</small></li>';
        const badge = document.getElementById('notification-count');
        if (badge) badge.style.display = 'none';
      };
    }
  }

  function setupGlobalModalDismissals() {
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.onclick = () => {
        const modalId = btn.getAttribute('data-close-modal');
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('hidden');
      };
    });
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="d-flex align-center gap-2">
        <i class="fa-solid ${
          type === 'success' ? 'fa-circle-check text-success' :
          type === 'danger' ? 'fa-circle-xmark text-danger' :
          type === 'warning' ? 'fa-triangle-exclamation text-warning' : 'fa-circle-info text-accent'
        }"></i>
        <span class="toast-msg-body">${message}</span>
      </div>
      <button class="text-btn text-muted" style="margin-left: 10px;">&times;</button>
    `;

    toast.querySelector('button').onclick = () => toast.remove();
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  return {
    init,
    evaluateAuthState,
    showToast
  };
})();

// Bootstrap on DOM ready
document.addEventListener('DOMContentLoaded', App.init);