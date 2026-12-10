/**
 * Navigation & Shell Routing Module
 * Handles responsive sidebar drawer behavior, backdrop overlays,
 * role-based menu filtering, and dynamic view routing.
 */
const Navigation = (() => {
  let sidebarEl = null;
  let backdropEl = null;

  function init() {
    sidebarEl = document.getElementById('app-sidebar');
    backdropEl = document.getElementById('sidebar-backdrop');

    window.addEventListener('hashchange', handleRoute);
    window.addEventListener('resize', handleWindowResize);
    document.addEventListener('keydown', handleGlobalKeydown);

    setupSidebarToggle();
    handleRoute(); // Initialize default view on load
  }

  function openSidebar() {
    if (!sidebarEl) return;
    sidebarEl.classList.add('mobile-open');
    if (backdropEl) {
      backdropEl.style.display = 'block';
    }
    document.body.style.overflow = window.innerWidth <= 768 ? 'hidden' : '';
  }

  function closeSidebar() {
    if (!sidebarEl) return;
    sidebarEl.classList.remove('mobile-open');
    if (backdropEl) {
      backdropEl.style.display = 'none';
    }
    document.body.style.overflow = '';
  }

  function toggleSidebar() {
    if (!sidebarEl) return;
    if (sidebarEl.classList.contains('mobile-open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  function setupSidebarToggle() {
    const toggleBtn = document.getElementById('sidebar-toggle-btn');
    const closeBtn = document.getElementById('sidebar-close-btn');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSidebar();
      });
    }

    // Dismiss sidebar when tapping the blurred backdrop
    if (backdropEl) {
      backdropEl.addEventListener('click', () => {
        closeSidebar();
      });
    }

    // Dismiss sidebar when tapping any navigation item on mobile
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          closeSidebar();
        }
      });
    });
  }

  function handleWindowResize() {
    // If resized to desktop/tablet landscape width, close mobile drawer and clear backdrop
    if (window.innerWidth > 768) {
      closeSidebar();
    }
  }

  function handleGlobalKeydown(e) {
    if (e.key === 'Escape' && sidebarEl && sidebarEl.classList.contains('mobile-open')) {
      closeSidebar();
    }
  }

  function filterMenuByRole(role) {
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item[data-roles]');
    navItems.forEach(item => {
      const allowedRoles = item.getAttribute('data-roles').split(',').map(r => r.trim());
      if (allowedRoles.includes(role)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });

    // Automatically hide empty navigation section titles
    const groups = ['OVERVIEW', 'RESTAURANT', 'MANAGEMENT', 'BUSINESS', 'SYSTEM'];
    groups.forEach(grp => {
      const header = document.querySelector(`.nav-section-title[data-nav-group="${grp}"]`);
      if (header) {
        let hasVisible = false;
        let sibling = header.nextElementSibling;
        while (
          sibling &&
          !sibling.classList.contains('nav-section-title') &&
          !sibling.classList.contains('logout-nav-item')
        ) {
          if (sibling.style.display !== 'none') {
            hasVisible = true;
          }
          sibling = sibling.nextElementSibling;
        }
        header.style.display = hasVisible ? 'block' : 'none';
      }
    });
  }

  function handleRoute() {
    const rawHash = window.location.hash.replace('#', '').trim() || 'dashboard';
    const targetView = document.getElementById(`view-${rawHash}`);

    // Update active highlight on sidebar links
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
      if (item.getAttribute('data-page') === rawHash) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Switch visible view sections
    document.querySelectorAll('.content-view').forEach(view => {
      view.classList.remove('active');
    });

    if (targetView) {
      targetView.classList.add('active');
      triggerViewLoad(rawHash);
    } else {
      const defaultView = document.getElementById('view-dashboard');
      if (defaultView) defaultView.classList.add('active');
      triggerViewLoad('dashboard');
    }

    // Reset viewport scroll position when switching routes
    const viewport = document.getElementById('main-viewport');
    if (viewport) {
      viewport.scrollTop = 0;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Dismiss drawer on route changes
    closeSidebar();
  }

  function triggerViewLoad(route) {
    const viewHandlers = {
      dashboard: typeof Dashboard !== 'undefined' ? Dashboard.render : null,
      pos: typeof POS !== 'undefined' ? POS.render : null,
      orders: typeof Orders !== 'undefined' ? Orders.render : null,
      kitchen: typeof Kitchen !== 'undefined' ? Kitchen.render : null,
      menu: typeof Menu !== 'undefined' ? Menu.render : null,
      invoices: typeof Invoices !== 'undefined' ? Invoices.render : null,
      inventory: typeof Inventory !== 'undefined' ? Inventory.render : null,
      employees: typeof Employees !== 'undefined' ? Employees.render : null,
      customers: typeof Customers !== 'undefined' ? Customers.render : null,
      branches: typeof Branches !== 'undefined' ? Branches.render : null,
      reports: typeof Reports !== 'undefined' ? Reports.render : null,
      subscriptions: typeof Subscriptions !== 'undefined' ? Subscriptions.render : null,
      settings: typeof Settings !== 'undefined' ? Settings.render : null
    };

    const handler = viewHandlers[route];
    if (typeof handler === 'function') {
      try {
        handler();
      } catch (err) {
        console.error(`Error rendering view "${route}":`, err);
      }
    }
  }

  return {
    init,
    filterMenuByRole,
    handleRoute,
    openSidebar,
    closeSidebar,
    toggleSidebar
  };
})();