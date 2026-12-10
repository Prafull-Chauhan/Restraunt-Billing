/**
 * Customer Management Module: CRM profiles and loyalty metrics.
 */
const Customers = (() => {
  function render() {
    const tbody = document.getElementById('customers-table-body');
    if (!tbody) return;

    const customers = StorageEngine.get(StorageEngine.KEYS.CUSTOMERS) || [];
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';

    tbody.innerHTML = customers.map(c => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.phone}</td>
        <td>${c.email}</td>
        <td>${c.ordersCount}</td>
        <td>${sym}${Number(c.totalSpent).toFixed(2)}</td>
        <td><span class="badge badge-warning">${c.loyaltyPoints} pts</span></td>
        <td>
          <button class="btn btn-sm btn-outline-secondary" onclick="Customers.addBonusPoints('${c.id}')">
            +50 Pts
          </button>
        </td>
      </tr>
    `).join('');

    setupModal();
  }

  function setupModal() {
    const addBtn = document.getElementById('btn-add-customer');
    const modal = document.getElementById('customer-modal');
    const form = document.getElementById('customer-form');

    if (addBtn) {
      addBtn.onclick = () => {
        form.reset();
        modal.classList.remove('hidden');
      };
    }

    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const list = StorageEngine.get(StorageEngine.KEYS.CUSTOMERS) || [];
        const newCust = {
          id: `CST-${Date.now().toString().slice(-4)}`,
          name: document.getElementById('cust-name').value.trim(),
          phone: document.getElementById('cust-phone').value.trim(),
          email: document.getElementById('cust-email').value.trim(),
          ordersCount: 0,
          totalSpent: 0.00,
          loyaltyPoints: 10
        };
        list.push(newCust);
        StorageEngine.set(StorageEngine.KEYS.CUSTOMERS, list);
        modal.classList.add('hidden');
        App.showToast('Customer record created.', 'success');
        render();
      };
    }
  }

  function addBonusPoints(id) {
    const list = StorageEngine.get(StorageEngine.KEYS.CUSTOMERS) || [];
    const cust = list.find(c => c.id === id);
    if (cust) {
      cust.loyaltyPoints += 50;
      StorageEngine.set(StorageEngine.KEYS.CUSTOMERS, list);
      App.showToast(`50 Loyalty points credited to ${cust.name}`, 'success');
      render();
    }
  }

  return { render, addBonusPoints };
})();