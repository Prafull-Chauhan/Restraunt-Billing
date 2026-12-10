/**
 * Authentication Module: Manages demo user simulation and role access.
 */
const Auth = (() => {
  const DEMO_ACCOUNTS = {
    superadmin: {
      id: 'USR-SA',
      name: 'System Admin',
      email: 'admin@restaurantos.demo',
      password: 'password123',
      role: 'superadmin',
      roleTitle: 'Super Administrator'
    },
    owner: {
      id: 'USR-OWN',
      name: 'Julian Vance',
      email: 'owner@restaurant.com',
      password: 'password123',
      role: 'owner',
      roleTitle: 'Restaurant Owner'
    },
    manager: {
      id: 'USR-MGR',
      name: 'Sofia Rodriguez',
      email: 'manager@restaurant.com',
      password: 'password123',
      role: 'manager',
      roleTitle: 'Branch Manager'
    },
    cashier: {
      id: 'USR-CSH',
      name: 'David Kim',
      email: 'cashier@restaurant.com',
      password: 'password123',
      role: 'cashier',
      roleTitle: 'Lead Cashier'
    },
    kitchen: {
      id: 'USR-KTC',
      name: 'Marco Rossi',
      email: 'kitchen@restaurant.com',
      password: 'password123',
      role: 'kitchen',
      roleTitle: 'Kitchen Station Chef'
    }
  };

  let currentUser = null;

  function init() {
    currentUser = StorageEngine.get(StorageEngine.KEYS.AUTH_USER);
    setupEventListeners();
  }

  function setupEventListeners() {
    const quickSelect = document.getElementById('demo-role-quickselect');
    const emailInput = document.getElementById('login-email');
    const passInput = document.getElementById('login-password');
    const loginForm = document.getElementById('login-form');
    const pwdToggle = document.getElementById('toggle-password-visibility');

    if (quickSelect) {
      quickSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        if (DEMO_ACCOUNTS[val]) {
          emailInput.value = DEMO_ACCOUNTS[val].email;
          passInput.value = DEMO_ACCOUNTS[val].password;
        }
      });
    }

    if (pwdToggle && passInput) {
      pwdToggle.addEventListener('click', () => {
        const isPwd = passInput.getAttribute('type') === 'password';
        passInput.setAttribute('type', isPwd ? 'text' : 'password');
        pwdToggle.innerHTML = isPwd ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    }

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLoginSubmit(emailInput.value.trim(), passInput.value.trim());
      });
    }

    const logoutButtons = [
      document.getElementById('sidebar-logout-btn'),
      document.getElementById('dropdown-logout-btn')
    ];
    logoutButtons.forEach(btn => {
      if (btn) btn.addEventListener('click', logout);
    });
  }

  function handleLoginSubmit(email, password) {
    const emailErr = document.getElementById('email-error');
    const passErr = document.getElementById('password-error');
    emailErr.textContent = '';
    passErr.textContent = '';

    if (!email) {
      emailErr.textContent = 'Please enter an email address.';
      return;
    }
    if (!password) {
      passErr.textContent = 'Please enter a password.';
      return;
    }

    // Match against simulated accounts
    const match = Object.values(DEMO_ACCOUNTS).find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (match) {
      currentUser = match;
      StorageEngine.set(StorageEngine.KEYS.AUTH_USER, match);
      App.showToast(`Welcome back, ${match.name}!`, 'success');
      App.evaluateAuthState();
    } else {
      passErr.textContent = 'Invalid credentials. Choose a demo role from the loader dropdown.';
    }
  }

  function logout() {
    currentUser = null;
    localStorage.removeItem(StorageEngine.KEYS.AUTH_USER);
    App.showToast('You have signed out.', 'warning');
    App.evaluateAuthState();
  }

  function getUser() {
    return currentUser;
  }

  return {
    init,
    getUser,
    logout,
    DEMO_ACCOUNTS
  };
})();