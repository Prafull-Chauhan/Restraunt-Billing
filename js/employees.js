/**
 * Employees Module: Directory management and branch assignments.
 */
const Employees = (() => {
  function render() {
    const tbody = document.getElementById('employees-table-body');
    if (!tbody) return;

    const employees = StorageEngine.get(StorageEngine.KEYS.EMPLOYEES) || [];
    const branches = StorageEngine.get(StorageEngine.KEYS.BRANCHES) || [];
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';

    tbody.innerHTML = employees.map(emp => {
      const branch = branches.find(b => b.id === emp.branchId);
      return `
        <tr>
          <td><strong>#${emp.id}</strong></td>
          <td>
            <strong>${emp.name}</strong>
            <small class="d-block text-muted">${emp.email} • ${emp.phone}</small>
          </td>
          <td><span class="badge badge-info">${emp.role}</span></td>
          <td>${branch ? branch.name : 'All Outlets'}</td>
          <td>${sym}${Number(emp.salary).toLocaleString('en-IN')}/mo</td>
          <td><span class="badge badge-success">${emp.status}</span></td>
          <td>
            <button class="btn btn-sm btn-outline-danger" onclick="Employees.remove('${emp.id}')">
              <i class="fa-solid fa-trash"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');

    setupModal();
  }

  function setupModal() {
    const addBtn = document.getElementById('btn-add-employee');
    const modal = document.getElementById('employee-modal');
    const form = document.getElementById('employee-form');

    if (addBtn) {
      addBtn.onclick = () => {
        form.reset();
        modal.classList.remove('hidden');
      };
    }

    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const list = StorageEngine.get(StorageEngine.KEYS.EMPLOYEES) || [];
        const newEmp = {
          id: `EMP-${Date.now().toString().slice(-4)}`,
          name: document.getElementById('emp-name').value.trim(),
          email: document.getElementById('emp-email').value.trim(),
          phone: document.getElementById('emp-phone').value.trim(),
          role: document.getElementById('emp-role').value,
          branchId: StorageEngine.get(StorageEngine.KEYS.ACTIVE_BRANCH_ID) || 'BR-101',
          salary: parseFloat(document.getElementById('emp-salary').value),
          status: 'Active'
        };
        list.push(newEmp);
        StorageEngine.set(StorageEngine.KEYS.EMPLOYEES, list);
        modal.classList.add('hidden');
        App.showToast('Staff member registered.', 'success');
        render();
      };
    }
  }

  function remove(id) {
    if (!confirm('Remove employee record?')) return;
    let list = StorageEngine.get(StorageEngine.KEYS.EMPLOYEES) || [];
    list = list.filter(e => e.id !== id);
    StorageEngine.set(StorageEngine.KEYS.EMPLOYEES, list);
    render();
    App.showToast('Employee removed.', 'warning');
  }

  return { render, remove };
})();