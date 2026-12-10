/**
 * Settings Module: Profile metadata and demonstration fiscal parameters.
 */
const Settings = (() => {
  function render() {
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};

    const nameEl = document.getElementById('setting-restaurant-name');
    const phoneEl = document.getElementById('setting-phone');
    const emailEl = document.getElementById('setting-email');
    const addrEl = document.getElementById('setting-address');
    const currEl = document.getElementById('setting-currency');
    const taxEl = document.getElementById('setting-tax-rate');

    if (nameEl) nameEl.value = settings.restaurantName || 'The Hazelnut Factory (THF)';
    if (phoneEl) phoneEl.value = settings.phone || '';
    if (emailEl) emailEl.value = settings.email || '';
    if (addrEl) addrEl.value = settings.address || 'Haldwani, Uttarakhand';
    if (currEl) currEl.value = settings.currency || '₹';
    if (taxEl) taxEl.value = settings.taxRate !== undefined ? settings.taxRate : 5;

    const form = document.getElementById('system-settings-form');
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const updated = {
          restaurantName: nameEl.value.trim(),
          phone: phoneEl.value.trim(),
          email: emailEl.value.trim(),
          address: addrEl.value.trim(),
          currency: currEl.value.trim() || '₹',
          taxRate: parseFloat(taxEl.value) || 0
        };
        StorageEngine.set(StorageEngine.KEYS.SETTINGS, updated);
        App.showToast('System configuration saved.', 'success');
        Billing.recalculate();
      };
    }
  }

  return { render };
})();