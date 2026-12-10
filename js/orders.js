/**
 * Orders Module: Order lifecycle, real-time status transitions.
 */
const Orders = (() => {
  function resolveOrderItemImage(item) {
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
    const grid = document.getElementById('orders-cards-grid');
    const searchInput = document.getElementById('order-search-input');
    const filterSelect = document.getElementById('order-filter-status');
    if (!grid) return;

    const orders = StorageEngine.get(StorageEngine.KEYS.ORDERS) || [];
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';
    const fallback = getPlaceholder();

    function draw() {
      const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
      const st = filterSelect ? filterSelect.value : 'ALL';

      const filtered = orders.filter(o => {
        const matchesQuery =
          o.id.toLowerCase().includes(q) ||
          (o.customerName && o.customerName.toLowerCase().includes(q)) ||
          (o.table && o.table.toLowerCase().includes(q));
        const matchesStatus = (st === 'ALL' || o.status === st);
        return matchesQuery && matchesStatus;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-cart-state" style="grid-column: 1 / -1;">
            <i class="fa-solid fa-receipt"></i>
            <p>No orders match criteria.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.slice().reverse().map(o => {
        const badgeClass =
          o.status === 'COMPLETED' ? 'badge-success' :
          o.status === 'PREPARING' ? 'badge-info' :
          o.status === 'READY' ? 'badge-warning' :
          o.status === 'CANCELLED' ? 'badge-danger' : 'badge-warning';

        const timeLabel = new Date(o.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        return `
          <div class="order-grid-card">
            <div class="order-card-header">
              <div>
                <strong>#${o.id}</strong>
                <small class="d-block text-muted">${o.orderType} • ${o.table || 'Counter'}</small>
              </div>
              <div class="order-card-meta-right">
                <span class="badge ${badgeClass}">${o.status}</span>
                <small class="d-block text-muted mt-1"><i class="fa-regular fa-clock"></i> ${timeLabel}</small>
              </div>
            </div>

            <div class="order-card-customer">
              <i class="fa-regular fa-user text-muted"></i>
              <span>${o.customerName || 'Walk-in Guest'}</span>
            </div>

            <div class="order-card-items">
              ${o.items.map(i => `
                <div class="order-card-item-row">
                  <div class="kds-item-with-thumb">
                    <img
                      src="${resolveOrderItemImage(i)}"
                      alt="${i.name}"
                      class="item-thumb-sm"
                      loading="lazy"
                      onerror="this.onerror=null;this.src='${fallback}';"
                    />
                    <div>
                      <div class="order-item-title"><strong>${i.qty}x</strong> ${i.name}</div>
                      ${i.price !== undefined ? `<small class="text-muted">${sym}${Number(i.price).toFixed(2)} each</small>` : ''}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="order-card-footer">
              <div>
                <small class="text-muted d-block">Total</small>
                <strong class="product-price">${sym}${Number(o.total).toFixed(2)}</strong>
              </div>
              <div class="d-flex gap-2">
                ${o.status !== 'COMPLETED' && o.status !== 'CANCELLED' ? `
                  <button class="btn btn-sm btn-primary" onclick="Orders.updateStatus('${o.id}', 'COMPLETED')">Complete</button>
                  <button class="btn btn-sm btn-outline-danger" onclick="Orders.updateStatus('${o.id}', 'CANCELLED')">Cancel</button>
                ` : `<span class="badge badge-info">Archived</span>`}
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    if (searchInput) searchInput.oninput = draw;
    if (filterSelect) filterSelect.onchange = draw;

    draw();
  }

  function updateStatus(orderId, newStatus) {
    const orders = StorageEngine.get(StorageEngine.KEYS.ORDERS) || [];
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      StorageEngine.set(StorageEngine.KEYS.ORDERS, orders);
      App.showToast(`Order #${orderId} moved to ${newStatus}`, 'success');
      render();
      if (typeof Kitchen !== 'undefined' && Kitchen.render) Kitchen.render();
    }
  }

  return {
    render,
    updateStatus
  };
})();
