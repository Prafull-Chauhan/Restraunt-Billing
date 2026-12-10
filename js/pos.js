/**
 * POS Module: Manages menu rendering, category filtering, and cart coordination.
 */
const POS = (() => {
  let activeCategory = 'ALL';
  let searchTerm = '';

  function resolveProductImage(item) {
    if (typeof ImageRegistry !== 'undefined' && ImageRegistry.getMenuImage) {
      return ImageRegistry.getMenuImage(item);
    }
    return (item && item.image) || 'images/placeholder.svg';
  }

  function getPlaceholder() {
    return (typeof ImageRegistry !== 'undefined' && ImageRegistry.PLACEHOLDER)
      ? ImageRegistry.PLACEHOLDER
      : 'images/placeholder.svg';
  }

  function render() {
    if (typeof Menu !== 'undefined' && Menu.init) {
      Menu.init(false);
    }
    renderCategoryPills();
    renderCustomerSelector();
    renderProducts();
    setupEventListeners();
    Billing.recalculate();
  }

  function setupEventListeners() {
    const searchInput = document.getElementById('pos-search-input');
    if (searchInput) {
      searchInput.oninput = (e) => {
        searchTerm = e.target.value.toLowerCase().trim();
        renderProducts();
      };
    }

    const typeButtons = document.querySelectorAll('.pos-type-btn');
    typeButtons.forEach(btn => {
      btn.onclick = () => {
        typeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const orderType = btn.getAttribute('data-order-type');
        const displayLabel = document.getElementById('cart-order-type-display');
        const tableSelect = document.getElementById('pos-table-select');
        if (displayLabel) {
          displayLabel.textContent = `${orderType} • ${orderType === 'DINE_IN' && tableSelect ? tableSelect.value : 'Direct'}`;
        }
      };
    });

    const tableSelect = document.getElementById('pos-table-select');
    if (tableSelect) {
      tableSelect.onchange = () => {
        const activeBtn = document.querySelector('.pos-type-btn.active');
        const activeType = activeBtn ? activeBtn.getAttribute('data-order-type') : 'DINE_IN';
        const displayLabel = document.getElementById('cart-order-type-display');
        if (displayLabel && activeType === 'DINE_IN') {
          displayLabel.textContent = `Dine-In • ${tableSelect.value}`;
        }
      };
    }

    const clearCartBtn = document.getElementById('btn-clear-cart');
    if (clearCartBtn) {
      clearCartBtn.onclick = () => Billing.clearCart();
    }
  }

  function renderCategoryPills() {
    const container = document.getElementById('pos-category-pills');
    if (!container) return;

    const categories = ['ALL', ...(StorageEngine.get(StorageEngine.KEYS.CATEGORIES) || [])];
    container.innerHTML = categories.map(cat => `
      <button type="button" class="category-pill ${cat === activeCategory ? 'active' : ''}" data-cat="${cat.replace(/"/g, '&quot;')}">
        ${cat}
      </button>
    `).join('');

    container.querySelectorAll('.category-pill').forEach(btn => {
      btn.onclick = () => {
        activeCategory = btn.getAttribute('data-cat');
        renderCategoryPills();
        renderProducts();
      };
    });
  }

  function renderCustomerSelector() {
    const select = document.getElementById('pos-customer-select');
    if (!select) return;

    const customers = StorageEngine.get(StorageEngine.KEYS.CUSTOMERS) || [];
    select.innerHTML = customers.map(c => `
      <option value="${c.name}">${c.name} (${c.phone})</option>
    `).join('');
  }

  function renderProducts() {
    const grid = document.getElementById('pos-product-grid');
    if (!grid) return;

    const items = StorageEngine.get(StorageEngine.KEYS.MENU_ITEMS) || [];
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';
    const fallback = getPlaceholder();

    const filtered = items.filter(item => {
      const matchCat = (activeCategory === 'ALL' || item.category === activeCategory);
      const desc = (item.description || '').toLowerCase();
      const cat = (item.category || '').toLowerCase();
      const matchSearch = item.name.toLowerCase().includes(searchTerm) || desc.includes(searchTerm) || cat.includes(searchTerm);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-cart-state" style="grid-column: 1/-1;"><p>No items found matching your selection.</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const isAvailable = item.available !== false;
      const imgSrc = resolveProductImage(item);
      return `
        <div class="product-card ${isAvailable ? '' : 'sold-out'}"
             style="${isAvailable ? '' : 'opacity: 0.55; cursor: not-allowed;'}"
             onclick="${isAvailable ? `Billing.addItem('${item.id}')` : `App.showToast('${item.name.replace(/'/g, "\\'")} is currently Sold Out.', 'warning')`}">
          <div class="product-img-wrapper">
            <img
              src="${imgSrc}"
              alt="${item.name}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${fallback}';"
            />
            <span class="tag-badge ${item.tag === 'NON_VEG' ? 'non-veg' : 'veg'}">${isAvailable ? item.tag : 'SOLD OUT'}</span>
          </div>
          <div class="product-content">
            <div class="product-name" title="${item.name}">${item.name}</div>
            <div class="product-desc">${item.description || ''}</div>
            <div class="product-bottom-row">
              <span class="product-price">${sym}${Number(item.price).toFixed(2)}</span>
              <div class="btn-add-cart-icon"><i class="fa-solid ${isAvailable ? 'fa-plus' : 'fa-ban'}"></i></div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  return {
    render,
    renderProducts
  };
})();
