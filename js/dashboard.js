/**
 * Dashboard Module: Handles Super Admin vs Restaurant Owner KPI layouts.
 */
const Dashboard = (() => {
  function render() {
    const user = Auth.getUser();
    if (!user) return;

    const container = document.getElementById('view-dashboard');
    if (!container) return;

    if (user.role === 'superadmin') {
      renderSuperAdminDashboard(container);
    } else {
      renderRestaurantDashboard(container);
    }
  }

  function renderSuperAdminDashboard(container) {
    const branches = StorageEngine.get(StorageEngine.KEYS.BRANCHES) || [];
    const employees = StorageEngine.get(StorageEngine.KEYS.EMPLOYEES) || [];
    
    container.innerHTML = `
      <div class="view-header">
        <div>
          <h3>Super Admin System Overview</h3>
          <p class="text-muted">Multi-tenant telemetry, global revenue, and SaaS ecosystem analytics</p>
        </div>
        <span class="badge badge-info">Platform Scope</span>
      </div>

      <div class="stats-overview-grid">
        <div class="kpi-card">
          <div class="kpi-icon-badge" style="background:#E0F2FE; color:#0284C7;"><i class="fa-solid fa-hotel"></i></div>
          <div>
            <div class="text-muted">Total Restaurants</div>
            <div class="kpi-val">12</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon-badge" style="background:#DCFCE7; color:#16A34A;"><i class="fa-solid fa-shop"></i></div>
          <div>
            <div class="text-muted">Total Branches</div>
            <div class="kpi-val">${branches.length}</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon-badge" style="background:#FEF3C7; color:#F59E0B;"><i class="fa-solid fa-users"></i></div>
          <div>
            <div class="text-muted">Active Users</div>
            <div class="kpi-val">${employees.length + 15}</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon-badge" style="background:#FEE2E2; color:#DC2626;"><i class="fa-solid fa-dollar-sign"></i></div>
          <div>
            <div class="text-muted">MRR (Demo)</div>
            <div class="kpi-val">$8,940</div>
          </div>
        </div>
      </div>

      <div class="card p-4">
        <h5 class="mb-3">Recent Tenant Registrations</h5>
        <table class="data-table">
          <thead>
            <tr>
              <th>Tenant Name</th>
              <th>Primary Contact</th>
              <th>Subscription Plan</th>
              <th>Status</th>
              <th>MRR</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bistro & Grill OS</strong></td>
              <td>julian@restaurant.com</td>
              <td><span class="badge badge-success">Professional</span></td>
              <td><span class="badge badge-success">Active</span></td>
              <td>$149.00</td>
            </tr>
            <tr>
              <td><strong>Azure Coast Seafood</strong></td>
              <td>elena@azurecoast.demo</td>
              <td><span class="badge badge-warning">Starter</span></td>
              <td><span class="badge badge-success">Active</span></td>
              <td>$79.00</td>
            </tr>
            <tr>
              <td><strong>Tokyo Express Ramen</strong></td>
              <td>kenji@tokyoexp.demo</td>
              <td><span class="badge badge-info">Enterprise</span></td>
              <td><span class="badge badge-success">Active</span></td>
              <td>$299.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function renderRestaurantDashboard(container) {
    const orders = StorageEngine.get(StorageEngine.KEYS.ORDERS) || [];
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '$';

    const completed = orders.filter(o => o.status === 'COMPLETED');
    const pending = orders.filter(o => o.status === 'PENDING' || o.status === 'PREPARING');
    const totalSales = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const avgOrderVal = orders.length ? (totalSales / orders.length).toFixed(2) : '0.00';

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h3>Restaurant Operations Overview</h3>
          <p class="text-muted">Real-time daily turnover, order count, and branch activity</p>
        </div>
      </div>

      <div class="stats-overview-grid">
        <div class="kpi-card">
          <div class="kpi-icon-badge" style="background:#DCFCE7; color:#16A34A;"><i class="fa-solid fa-cash-register"></i></div>
          <div>
            <div class="text-muted">Today's Sales</div>
            <div class="kpi-val">${sym}${totalSales.toFixed(2)}</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon-badge" style="background:#E0F2FE; color:#0284C7;"><i class="fa-solid fa-receipt"></i></div>
          <div>
            <div class="text-muted">Total Orders</div>
            <div class="kpi-val">${orders.length}</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon-badge" style="background:#FEF3C7; color:#F59E0B;"><i class="fa-solid fa-clock"></i></div>
          <div>
            <div class="text-muted">Pending Orders</div>
            <div class="kpi-val">${pending.length}</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon-badge" style="background:#F3E8FF; color:#9333EA;"><i class="fa-solid fa-chart-pie"></i></div>
          <div>
            <div class="text-muted">Average Order Value</div>
            <div class="kpi-val">${sym}${avgOrderVal}</div>
          </div>
        </div>
      </div>

      <div class="card p-4">
        <h5 class="mb-3">Live Order Stream</h5>
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Channel</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${orders.slice(-5).reverse().map(o => `
                <tr>
                  <td><strong>#${o.id}</strong></td>
                  <td>${o.orderType} (${o.table || 'N/A'})</td>
                  <td>${o.customerName || 'Walk-in Guest'}</td>
                  <td>${sym}${Number(o.total).toFixed(2)}</td>
                  <td><span class="badge ${o.status === 'COMPLETED' ? 'badge-success' : o.status === 'CANCELLED' ? 'badge-danger' : 'badge-warning'}">${o.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  return { render };
})();