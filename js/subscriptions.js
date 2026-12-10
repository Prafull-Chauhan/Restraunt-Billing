/**
 * Subscription Module: SaaS plan tiers and upgrade simulations.
 */
const Subscriptions = (() => {
  const PLANS = [
    { name: 'Starter', price: 4999, branches: '1 Branch', users: 'Up to 3 Users', recommended: false },
    { name: 'Professional', price: 12499, branches: 'Up to 5 Branches', users: 'Up to 25 Users', recommended: true },
    { name: 'Enterprise', price: 24999, branches: 'Unlimited Branches', users: 'Unlimited Users', recommended: false }
  ];

  function render() {
    const banner = document.getElementById('subscription-status-card');
    const container = document.getElementById('pricing-tiers-container');
    if (!banner || !container) return;

    const sub = StorageEngine.get(StorageEngine.KEYS.SUBSCRIPTION) || {};
    const settings = StorageEngine.get(StorageEngine.KEYS.SETTINGS) || {};
    const sym = settings.currency || '₹';

    banner.innerHTML = `
      <div>
        <h4>Current Tier: ${sub.tier} Plan</h4>
        <p class="text-muted" style="color: #94A3B8 !important;">Renews automatically on ${sub.expiryDate} at ${sym}${Number(sub.monthlyPrice).toLocaleString('en-IN')}/mo</p>
      </div>
      <div>
        <span class="badge badge-success">License Active</span>
      </div>
    `;

    container.innerHTML = PLANS.map(plan => `
      <div class="pricing-card ${plan.name === sub.tier ? 'current-plan' : ''}">
        ${plan.recommended ? `<span class="badge badge-info" style="position:absolute; top:12px; right:12px;">Recommended</span>` : ''}
        <h4>${plan.name}</h4>
        <div class="my-3">
          <span class="fs-lg fw-bold">${sym}${plan.price.toLocaleString('en-IN')}</span> <small class="text-muted">/ month</small>
        </div>
        <p class="text-muted">${plan.branches}</p>
        <p class="text-muted">${plan.users}</p>
        <button class="btn ${plan.name === sub.tier ? 'btn-outline-secondary' : 'btn-primary'} btn-block mt-3"
                onclick="Subscriptions.selectPlan('${plan.name}', ${plan.price})">
          ${plan.name === sub.tier ? 'Current Tier' : 'Switch Tier'}
        </button>
      </div>
    `).join('');
  }

  function selectPlan(name, price) {
    const sub = StorageEngine.get(StorageEngine.KEYS.SUBSCRIPTION) || {};
    sub.tier = name;
    sub.monthlyPrice = price;
    StorageEngine.set(StorageEngine.KEYS.SUBSCRIPTION, sub);
    App.showToast(`Plan successfully shifted to ${name}`, 'success');
    render();
  }

  return { render, selectPlan };
})();