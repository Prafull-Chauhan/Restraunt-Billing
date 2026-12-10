/**
 * Inventory Module: Ingredients, safety thresholds, and alerts.
 */
const Inventory = (() => {
  function resolveInventoryImage(item) {
    if (typeof ImageRegistry !== 'undefined' && ImageRegistry.getInventoryImage) {
      return ImageRegistry.getInventoryImage(item);
    }
    return (item && item.image) || 'images/placeholder.svg';
  }

  function getPlaceholder() {
    return (typeof ImageRegistry !== 'undefined' && ImageRegistry.PLACEHOLDER)
      ? ImageRegistry.PLACEHOLDER
      : 'images/placeholder.svg';
  }

  function render() {
    const grid = document.getElementById('inventory-cards-grid');
    if (!grid) return;

    const inventory = StorageEngine.get(StorageEngine.KEYS.INVENTORY) || [];
    const fallback = getPlaceholder();

    if (inventory.length === 0) {
      grid.innerHTML = `
        <div class="empty-cart-state" style="grid-column: 1 / -1;">
          <i class="fa-solid fa-boxes-stacked"></i>
          <p>No ingredients in inventory yet.</p>
        </div>
      `;
      setupModal();
      return;
    }

    grid.innerHTML = inventory.map(item => {
      const isLow = Number(item.stock) <= Number(item.minThreshold);
      const imgSrc = resolveInventoryImage(item);
      return `
        <div class="product-card catalog-card">
          <div class="product-img-wrapper">
            <img
              src="${imgSrc}"
              alt="${item.name}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${fallback}';"
            />
            <span class="tag-badge ${isLow ? 'non-veg' : 'veg'}">
              ${isLow ? 'LOW STOCK' : 'IN STOCK'}
            </span>
          </div>
          <div class="product-content">
            <div class="product-category-label"><i class="fa-solid fa-truck-field"></i> ${item.supplier || 'Direct Supplier'}</div>
            <div class="product-name" title="${item.name}">${item.name}</div>
            <div class="product-desc">Min threshold: ${item.minThreshold} ${item.unit} • Unit: ${item.unit}</div>
            <div class="product-bottom-row">
              <span class="product-price ${isLow ? 'text-danger' : ''}">${item.stock} ${item.unit}</span>
              <button type="button" class="btn btn-sm btn-outline-primary" onclick="Inventory.quickRestock('${item.id}')">
                <i class="fa-solid fa-plus"></i> Restock
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    setupModal();
  }

  function setupModal() {
    const addBtn = document.getElementById('btn-add-stock-item');
    const modal = document.getElementById('inventory-modal');
    const form = document.getElementById('inventory-form');

    if (addBtn) {
      addBtn.onclick = () => {
        form.reset();
        document.getElementById('inv-item-id').value = '';
        modal.classList.remove('hidden');
      };
    }

    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const items = StorageEngine.get(StorageEngine.KEYS.INVENTORY) || [];
        const imgInput = document.getElementById('inv-image');
        const newId = `INV-${Date.now().toString().slice(-4)}`;
        const name = document.getElementById('inv-name').value.trim();
        const customImg = imgInput ? imgInput.value.trim() : '';

        const newItem = {
          id: newId,
          name,
          image: customImg || resolveInventoryImage({ id: newId, name }),
          stock: parseFloat(document.getElementById('inv-stock').value),
          minThreshold: parseFloat(document.getElementById('inv-min').value),
          unit: document.getElementById('inv-unit').value,
          supplier: document.getElementById('inv-supplier').value.trim()
        };
        items.push(newItem);
        StorageEngine.set(StorageEngine.KEYS.INVENTORY, items);
        modal.classList.add('hidden');
        App.showToast('Ingredient added to stock register.', 'success');
        render();
      };
    }
  }

  function quickRestock(itemId) {
    const inventory = StorageEngine.get(StorageEngine.KEYS.INVENTORY) || [];
    const item = inventory.find(i => i.id === itemId);
    if (item) {
      item.stock = parseFloat((Number(item.stock) + 5).toFixed(1));
      StorageEngine.set(StorageEngine.KEYS.INVENTORY, inventory);
      App.showToast(`Restocked +5 ${item.unit} to ${item.name}`, 'success');
      render();
    }
  }

  return { render, quickRestock };
})();
