/**
 * Branches Module: Multi-outlet network tracking and configuration.
 */
const Branches = (() => {
  function render() {
    const container = document.getElementById('branches-cards-container');
    if (!container) return;

    const branches = StorageEngine.get(StorageEngine.KEYS.BRANCHES) || [];
    const activeBranchId = StorageEngine.get(StorageEngine.KEYS.ACTIVE_BRANCH_ID);
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';

    container.innerHTML = branches.map(br => `
      <div class="card p-4">
        <div class="d-flex justify-between mb-3">
          <h5>${br.name}</h5>
          <span class="badge ${br.status === 'ACTIVE' ? 'badge-success' : 'badge-danger'}">${br.status}</span>
        </div>
        <p class="text-muted"><i class="fa-solid fa-location-dot"></i> ${br.address}</p>
        <p class="text-muted"><i class="fa-solid fa-phone"></i> ${br.phone}</p>
        <div class="d-flex justify-between align-center mt-3 pt-3" style="border-top: 1px solid var(--border-color);">
          <div>
            <small class="text-muted">Total Sales</small>
            <div class="fw-bold">${sym}${Number(br.salesTotal || 0).toLocaleString('en-IN')}</div>
          </div>
          ${br.id === activeBranchId ? `
            <span class="badge badge-info">Current Active</span>
          ` : `
            <button class="btn btn-sm btn-outline-primary" onclick="Branches.setActive('${br.id}')">Switch Here</button>
          `}
        </div>
      </div>
    `).join('');

    setupModal();
  }

  function setupModal() {
    const addBtn = document.getElementById('btn-add-branch');
    const modal = document.getElementById('branch-modal');
    const form = document.getElementById('branch-form');

    if (addBtn) {
      addBtn.onclick = () => {
        form.reset();
        modal.classList.remove('hidden');
      };
    }

    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const branches = StorageEngine.get(StorageEngine.KEYS.BRANCHES) || [];
        const newBranch = {
          id: `BR-${Date.now().toString().slice(-3)}`,
          name: document.getElementById('branch-name').value.trim(),
          address: document.getElementById('branch-address').value.trim(),
          phone: document.getElementById('branch-phone').value.trim(),
          status: document.getElementById('branch-status').value,
          salesTotal: 0
        };
        branches.push(newBranch);
        StorageEngine.set(StorageEngine.KEYS.BRANCHES, branches);
        modal.classList.add('hidden');
        App.showToast('New branch location registered.', 'success');
        render();
      };
    }
  }

  function setActive(id) {
    const branches = StorageEngine.get(StorageEngine.KEYS.BRANCHES) || [];
    const target = branches.find(b => b.id === id);
    if (target) {
      StorageEngine.set(StorageEngine.KEYS.ACTIVE_BRANCH_ID, id);
      const branchLabel = document.getElementById('current-active-branch-name');
      if (branchLabel) branchLabel.textContent = target.name;
      App.showToast(`Switched active workspace to ${target.name}`, 'info');
      render();
    }
  }

  return { render, setActive };
})();