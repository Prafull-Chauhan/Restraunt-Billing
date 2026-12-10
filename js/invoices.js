/**
 * Invoices Module: Manages invoice log rendering, search, and thermal printing.
 */
const Invoices = (() => {
  function render() {
    const tbody = document.getElementById('invoices-table-body');
    const searchInput = document.getElementById('invoice-search-input');
    if (!tbody) return;

    const invoices = StorageEngine.get(StorageEngine.KEYS.INVOICES) || [];
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';

    function draw(filterTxt = '') {
      const filtered = invoices.filter(inv =>
        inv.id.toLowerCase().includes(filterTxt) ||
        inv.customerName.toLowerCase().includes(filterTxt)
      );

      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="text-center text-muted">No invoices found. Complete checkout to create invoices.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(inv => `
        <tr>
          <td><strong>#${inv.id}</strong></td>
          <td>${inv.date}</td>
          <td>#${inv.orderId}</td>
          <td>${inv.customerName}</td>
          <td>${sym}${Number(inv.subtotal).toFixed(2)}</td>
          <td>${sym}${Number(inv.tax).toFixed(2)}</td>
          <td><strong>${sym}${Number(inv.total).toFixed(2)}</strong></td>
          <td><span class="badge badge-info">${inv.paymentMethod}</span></td>
          <td>
            <button class="btn btn-sm btn-outline-secondary" onclick="Invoices.print('${inv.id}')">
              <i class="fa-solid fa-print"></i> Print
            </button>
          </td>
        </tr>
      `).join('');
    }

    if (searchInput) {
      searchInput.oninput = (e) => draw(e.target.value.toLowerCase().trim());
    }

    draw();
  }

  function print(invoiceId) {
    const invoices = StorageEngine.get(StorageEngine.KEYS.INVOICES) || [];
    const inv = invoices.find(i => i.id === invoiceId);
    if (!inv) {
      App.showToast('Invoice record not found.', 'danger');
      return;
    }

    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';
    const printArea = document.getElementById('printable-bill');

    if (!printArea) return;

    printArea.innerHTML = `
      <div class="print-center">
        <h3>${settings.restaurantName || 'The Hazelnut Factory (THF)'}</h3>
        <p>${settings.address || 'Haldwani, Uttarakhand'}</p>
        <p>Tel: ${settings.phone || 'N/A'}</p>
        <div class="print-divider"></div>
        <p><strong>TAX INVOICE</strong></p>
        <p>Inv: #${inv.id} | Ord: #${inv.orderId}</p>
        <p>Date: ${inv.date}</p>
        <p>Customer: ${inv.customerName}</p>
      </div>
      <div class="print-divider"></div>
      <table class="print-table">
        <thead>
          <tr>
            <th>Item</th>
            <th class="text-right">Qty</th>
            <th class="text-right">Amt</th>
          </tr>
        </thead>
        <tbody>
          ${inv.items.map(it => `
            <tr>
              <td>${it.name}</td>
              <td class="text-right">${it.qty}</td>
              <td class="text-right">${sym}${(it.price * it.qty).toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div class="print-divider"></div>
      <div>
        <div class="d-flex justify-between"><span>Subtotal:</span><span>${sym}${Number(inv.subtotal).toFixed(2)}</span></div>
        ${Number(inv.discount) > 0 ? `<div class="d-flex justify-between"><span>Discount:</span><span>-${sym}${Number(inv.discount).toFixed(2)}</span></div>` : ''}
        <div class="d-flex justify-between"><span>Tax (GST):</span><span>${sym}${Number(inv.tax).toFixed(2)}</span></div>
        <div class="print-divider"></div>
        <div class="d-flex justify-between print-total-row"><span>GRAND TOTAL:</span><span>${sym}${Number(inv.total).toFixed(2)}</span></div>
        <div class="d-flex justify-between"><small>Tender: ${inv.paymentMethod}</small><small>Status: PAID</small></div>
      </div>
      <div class="print-divider"></div>
      <div class="print-footer">
        <p>The Hazelnut Factory — Haldwani</p>
        <p>Thank You For Dining With Us!</p>
      </div>
    `;

    window.print();
  }

  return {
    render,
    print
  };
})();