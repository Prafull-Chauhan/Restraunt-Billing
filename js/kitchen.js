/**
 * Kitchen Display System (KDS): Live kitchen queue pipeline.
 */
const Kitchen = (() => {
  function resolveDishImage(item) {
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
    const container = document.getElementById('kds-cards-container');
    if (!container) return;

    const orders = StorageEngine.get(StorageEngine.KEYS.ORDERS) || [];
    const fallback = getPlaceholder();
    // Only show live orders (PENDING, PREPARING, READY)
    const activeKitchenOrders = orders.filter(o => ['PENDING', 'PREPARING', 'READY'].includes(o.status));

    if (activeKitchenOrders.length === 0) {
      container.innerHTML = `
        <div class="empty-cart-state" style="grid-column: 1/-1;">
          <i class="fa-solid fa-mug-hot"></i>
          <h4>Kitchen Line All Clear</h4>
          <p class="text-muted">No pending preparation tickets in the queue.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = activeKitchenOrders.map(order => {
      const minutesAgo = Math.max(0, Math.floor((Date.now() - new Date(order.createdAt).getTime()) / 60000));
      return `
        <div class="kds-card">
          <div class="kds-card-header ${order.status === 'PREPARING' ? 'prep' : order.status === 'READY' ? 'ready' : ''}">
            <div>
              <strong>#${order.id}</strong>
              <small class="d-block">${order.orderType} • ${order.table || 'Counter'}</small>
            </div>
            <div class="text-right">
              <span><i class="fa-regular fa-clock"></i> ${minutesAgo}m ago</span>
              <span class="badge ${order.status === 'READY' ? 'badge-success' : 'badge-warning'} d-block mt-1">${order.status}</span>
            </div>
          </div>
          <div class="kds-body">
            ${order.items.map(it => `
              <div class="kds-item-row">
                <div class="kds-item-with-thumb">
                  <img
                    src="${resolveDishImage(it)}"
                    alt="${it.name}"
                    class="item-thumb-sm"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='${fallback}';"
                  />
                  <div>
                    <span><strong>${it.qty}x</strong> ${it.name}</span>
                    ${it.category ? `<small class="d-block text-muted">${it.category}</small>` : ''}
                  </div>
                </div>
                <i class="fa-solid fa-check text-muted"></i>
              </div>
            `).join('')}
          </div>
          <div class="kds-footer d-flex gap-2">
            ${order.status === 'PENDING' ? `
              <button class="btn btn-primary btn-sm btn-block" onclick="Orders.updateStatus('${order.id}', 'PREPARING')">
                <i class="fa-solid fa-fire"></i> Start Prep
              </button>
            ` : order.status === 'PREPARING' ? `
              <button class="btn btn-success btn-sm btn-block" onclick="Orders.updateStatus('${order.id}', 'READY')">
                <i class="fa-solid fa-bell"></i> Mark Ready
              </button>
            ` : `
              <button class="btn btn-secondary btn-sm btn-block" onclick="Orders.updateStatus('${order.id}', 'COMPLETED')">
                <i class="fa-solid fa-check-double"></i> Complete & Handoff
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');
  }

  return { render };
})();
