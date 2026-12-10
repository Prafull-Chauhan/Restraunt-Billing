/**
 * Reports & Analytics Module: KPI metrics and Chart.js dashboards.
 */
const Reports = (() => {
  let trendChartInstance = null;
  let paymentChartInstance = null;

  function render() {
    renderKPIs();
    renderCharts();

    const refreshBtn = document.getElementById('btn-refresh-reports');
    if (refreshBtn) refreshBtn.onclick = render;
  }

  function renderKPIs() {
    const container = document.getElementById('reports-kpi-cards');
    if (!container) return;

    const orders = StorageEngine.get(StorageEngine.KEYS.ORDERS) || [];
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';

    const grossSales = orders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
    const estCOGS = grossSales * 0.32; // Demo benchmark: 32% food cost
    const estGrossProfit = grossSales - estCOGS;

    container.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-icon-badge" style="background:#DCFCE7; color:#16A34A;"><i class="fa-solid fa-arrow-trend-up"></i></div>
        <div>
          <div class="text-muted">Gross Revenue</div>
          <div class="kpi-val">${sym}${grossSales.toFixed(2)}</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon-badge" style="background:#FEE2E2; color:#DC2626;"><i class="fa-solid fa-cubes-stacked"></i></div>
        <div>
          <div class="text-muted">Est. Food Cost (32%)</div>
          <div class="kpi-val">${sym}${estCOGS.toFixed(2)}</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon-badge" style="background:#E0F2FE; color:#0284C7;"><i class="fa-solid fa-scale-balanced"></i></div>
        <div>
          <div class="text-muted">Est. Gross Margin</div>
          <div class="kpi-val">${sym}${estGrossProfit.toFixed(2)}</div>
        </div>
      </div>
    `;
  }

  function renderCharts() {
    if (typeof Chart === 'undefined') return;

    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';

    // Trend Line Chart
    const ctxTrend = document.getElementById('revenueTrendChart');
    if (ctxTrend) {
      if (trendChartInstance) trendChartInstance.destroy();
      trendChartInstance = new Chart(ctxTrend, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: `Sales (${sym})`,
            data: [18500, 24200, 21900, 28400, 36500, 54800, 48900],
            borderColor: '#0F766E',
            backgroundColor: 'rgba(15, 118, 110, 0.1)',
            fill: true,
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } }
        }
      });
    }

    // Payment Method Doughnut
    const ctxPayment = document.getElementById('paymentMethodChart');
    if (ctxPayment) {
      if (paymentChartInstance) paymentChartInstance.destroy();
      paymentChartInstance = new Chart(ctxPayment, {
        type: 'doughnut',
        data: {
          labels: ['Cash', 'Credit / Debit Card', 'UPI / QR', 'Split'],
          datasets: [{
            data: [25, 30, 40, 5],
            backgroundColor: ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    }
  }

  return { render };
})();