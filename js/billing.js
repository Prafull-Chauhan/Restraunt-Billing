/**
 * Billing Module: Cart state machine, discount calculations, and payment completion.
 */
const Billing = (() => {
  let cart = []; // Array of { id, name, category, tag, price, qty }
  let selectedPaymentMethod = 'CASH';

  function init() {
    setupCheckoutModal();
    recalculate();
  }

  function addItem(itemId) {
    const menuItems = StorageEngine.get(StorageEngine.KEYS.MENU_ITEMS) || [];
    const product = menuItems.find(m => m.id === itemId);
    if (!product) return;

    if (product.available === false) {
      App.showToast(`${product.name} is currently Sold Out.`, 'warning');
      return;
    }

    const existing = cart.find(c => c.id === itemId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        category: product.category || '',
        tag: product.tag || 'VEG',
        price: Number(product.price),
        qty: 1
      });
    }

    recalculate();
    App.showToast(`Added ${product.name} to ticket`, 'success');
  }

  function updateQty(itemId, delta) {
    const item = cart.find(c => c.id === itemId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(c => c.id !== itemId);
    }

    recalculate();
  }

  function removeItem(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    recalculate();
  }

  function clearCart() {
    cart = [];
    recalculate();
  }

  function recalculate() {
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';
    const taxRate = settings.taxRate !== undefined ? Number(settings.taxRate) : 5;

    const discountInput = document.getElementById('pos-discount-input');
    const discountPct = discountInput ? Math.min(100, Math.max(0, Number(discountInput.value) || 0)) : 0;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const discountAmount = (subtotal * discountPct) / 100;
    const taxableBase = Math.max(0, subtotal - discountAmount);
    const taxAmount = (taxableBase * taxRate) / 100;
    const grandTotal = taxableBase + taxAmount;

    // Render cart items UI
    const container = document.getElementById('cart-items-container');
    if (container) {
      if (cart.length === 0) {
        container.innerHTML = `
          <div class="empty-cart-state">
            <i class="fa-solid fa-basket-shopping"></i>
            <p>Order cart is empty</p>
            <small class="text-muted">Select dishes from the menu to populate this ticket.</small>
          </div>
        `;
      } else {
        container.innerHTML = cart.map(item => `
          <div class="cart-item-row">
            <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-unit-price">${sym}${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-qty-ctrls">
              <button class="qty-btn" onclick="Billing.updateQty('${item.id}', -1)">-</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn" onclick="Billing.updateQty('${item.id}', 1)">+</button>
            </div>
            <div class="cart-item-total">${sym}${(item.price * item.qty).toFixed(2)}</div>
            <button class="text-btn text-danger" style="margin-left: 6px;" onclick="Billing.removeItem('${item.id}')">&times;</button>
          </div>
        `).join('');
      }
    }

    // Update Totals DOM
    const elSubtotal = document.getElementById('pos-subtotal');
    const elDiscount = document.getElementById('pos-discount-amount');
    const elTaxLabel = document.getElementById('pos-tax-rate-label');
    const elTaxAmount = document.getElementById('pos-tax-amount');
    const elGrandTotal = document.getElementById('pos-grand-total');

    if (elSubtotal) elSubtotal.textContent = `${sym}${subtotal.toFixed(2)}`;
    if (elDiscount) elDiscount.textContent = `-${sym}${discountAmount.toFixed(2)}`;
    if (elTaxLabel) elTaxLabel.textContent = `${taxRate}%`;
    if (elTaxAmount) elTaxAmount.textContent = `${sym}${taxAmount.toFixed(2)}`;
    if (elGrandTotal) elGrandTotal.textContent = `${sym}${grandTotal.toFixed(2)}`;

    return { subtotal, discountAmount, taxAmount, grandTotal };
  }

  function setupCheckoutModal() {
    const trigger = document.getElementById('btn-checkout-modal-trigger');
    const modal = document.getElementById('checkout-modal');
    const discountInput = document.getElementById('pos-discount-input');

    if (discountInput) {
      discountInput.addEventListener('input', recalculate);
    }

    if (trigger && modal) {
      trigger.onclick = () => {
        if (cart.length === 0) {
          App.showToast('Please add items to ticket before checkout.', 'warning');
          return;
        }
        const { grandTotal } = recalculate();
        const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
        const sym = settings.currency || '₹';

        document.getElementById('modal-checkout-total').textContent = `${sym}${grandTotal.toFixed(2)}`;
        modal.classList.remove('hidden');
      };
    }

    // Payment method pills
    const pMethods = document.querySelectorAll('.payment-method-card');
    const splitContainer = document.getElementById('split-payment-fields');

    pMethods.forEach(card => {
      card.onclick = () => {
        pMethods.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        selectedPaymentMethod = card.getAttribute('data-method');

        if (selectedPaymentMethod === 'SPLIT') {
          splitContainer.classList.remove('hidden');
        } else {
          splitContainer.classList.add('hidden');
        }
      };
    });

    const confirmPaymentBtn = document.getElementById('btn-confirm-payment-complete');
    if (confirmPaymentBtn) {
      confirmPaymentBtn.onclick = handleFinalizePayment;
    }
  }

  function handleFinalizePayment() {
    const totals = recalculate();
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';
    const activeTypeBtn = document.querySelector('.pos-type-btn.active');
    const orderType = activeTypeBtn ? activeTypeBtn.getAttribute('data-order-type') : 'DINE_IN';
    const tableSelect = document.getElementById('pos-table-select');
    const customerSelect = document.getElementById('pos-customer-select');

    if (selectedPaymentMethod === 'SPLIT') {
      const cashVal = Number(document.getElementById('split-cash-amount').value) || 0;
      const digVal = Number(document.getElementById('split-digital-amount').value) || 0;
      const diff = Math.abs((cashVal + digVal) - totals.grandTotal);
      if (diff > 0.05) {
        document.getElementById('split-validation-msg').textContent = `Total must equal ${sym}${totals.grandTotal.toFixed(2)}. Difference: ${sym}${diff.toFixed(2)}`;
        return;
      }
    }

    // Build new Order Record
    const orderId = `ORD-${Date.now().toString().slice(-4)}`;
    const newOrder = {
      id: orderId,
      branchId: StorageEngine.get(StorageEngine.KEYS.ACTIVE_BRANCH_ID) || 'BR-101',
      orderType,
      table: orderType === 'DINE_IN' && tableSelect ? tableSelect.value : 'N/A',
      customerName: customerSelect ? customerSelect.value : 'Walk-in Guest',
      items: [...cart],
      subtotal: totals.subtotal,
      discount: totals.discountAmount,
      tax: totals.taxAmount,
      total: totals.grandTotal,
      status: 'PENDING',
      paymentMethod: selectedPaymentMethod,
      createdAt: new Date().toISOString()
    };

    // Save to Orders
    const allOrders = StorageEngine.get(StorageEngine.KEYS.ORDERS) || [];
    allOrders.push(newOrder);
    StorageEngine.set(StorageEngine.KEYS.ORDERS, allOrders);

    // Generate Invoice Record
    const invoiceId = `INV-${Date.now().toString().slice(-6)}`;
    const newInvoice = {
      id: invoiceId,
      orderId: newOrder.id,
      date: new Date().toLocaleString(),
      customerName: newOrder.customerName,
      items: newOrder.items,
      subtotal: newOrder.subtotal,
      discount: newOrder.discount,
      tax: newOrder.tax,
      total: newOrder.total,
      paymentMethod: selectedPaymentMethod
    };

    const allInvoices = StorageEngine.get(StorageEngine.KEYS.INVOICES) || [];
    allInvoices.push(newInvoice);
    StorageEngine.set(StorageEngine.KEYS.INVOICES, allInvoices);

    // Hide Modal & Clear
    document.getElementById('checkout-modal').classList.add('hidden');
    clearCart();

    App.showToast(`Order #${orderId} authorized & finalized!`, 'success');

    // Trigger Print
    Invoices.print(invoiceId);
  }

  return {
    init,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    recalculate
  };
})();