/**
 * Storage Engine: Manages mock persistence with localStorage.
 * Initializes default demo state aligned with The Hazelnut Factory (THF) Haldwani.
 */
const StorageEngine = (() => {
  const STORAGE_KEYS = {
    AUTH_USER: 'ros_auth_user',
    BRANCHES: 'ros_branches',
    ACTIVE_BRANCH_ID: 'ros_active_branch_id',
    CATEGORIES: 'ros_categories',
    MENU_ITEMS: 'ros_menu_items',
    ORDERS: 'ros_orders',
    INVOICES: 'ros_invoices',
    INVENTORY: 'ros_inventory',
    EMPLOYEES: 'ros_employees',
    CUSTOMERS: 'ros_customers',
    SETTINGS: 'ros_settings',
    SUBSCRIPTION: 'ros_subscription'
  };

  const DEFAULT_BRANCHES = [
    { id: 'BR-101', name: 'THF Haldwani Flagship', address: 'Nainital Road, Haldwani, Uttarakhand', phone: '+91 5946-221400', status: 'ACTIVE', salesTotal: 148500.00 },
    { id: 'BR-102', name: 'THF Kathgodam Express', address: 'Station Road, Kathgodam, Haldwani', phone: '+91 5946-265890', status: 'ACTIVE', salesTotal: 84200.00 },
    { id: 'BR-103', name: 'THF Nainital Mall Road', address: 'Mallital, Nainital, Uttarakhand', phone: '+91 5942-235110', status: 'INACTIVE', salesTotal: 32500.00 }
  ];

  const DEFAULT_CATEGORIES = [
    'All-Day Breakfast & Toasties',
    'Wholesome Bowls',
    'Sandwiches & Rolls',
    'Pasta & Pizza (12-Inch Thin Crust)',
    'Bakery, Eggless Cakes & Pastries',
    'Cookies & Biscotti (Retail Packs)',
    'Artisanal Mithai & Beverages'
  ];

  const DEFAULT_CUSTOMERS = [
    { id: 'CST-01', name: 'Aarav Sharma', phone: '+91 98370-11223', email: 'aarav.sharma@example.com', ordersCount: 14, totalSpent: 8450.00, loyaltyPoints: 420 },
    { id: 'CST-02', name: 'Priya Joshi', phone: '+91 94120-44556', email: 'priya.joshi@example.com', ordersCount: 9, totalSpent: 5280.00, loyaltyPoints: 260 },
    { id: 'CST-03', name: 'Walk-in Guest', phone: '00000-00000', email: 'walkin@thfhaldwani.demo', ordersCount: 1, totalSpent: 450.00, loyaltyPoints: 0 }
  ];

  const DEFAULT_INVENTORY = [
    { id: 'INV-01', name: 'Roasted Turkish Hazelnuts', image: 'images/inv-01-roasted-turkish-hazelnuts.svg', stock: 18, minThreshold: 5, unit: 'kg', supplier: 'Gourmet Nut Imports' },
    { id: 'INV-02', name: 'Belgian Dark Couverture Chocolate', image: 'images/inv-02-belgian-dark-couverture-chocolate.svg', stock: 6.5, minThreshold: 8, unit: 'kg', supplier: 'Cocoa Craft India' },
    { id: 'INV-03', name: 'Fresh Hass Avocados', image: 'images/inv-03-fresh-hass-avocados.svg', stock: 4.0, minThreshold: 6, unit: 'kg', supplier: 'Kumaon Fresh Produce' },
    { id: 'INV-04', name: 'Specialty Arabica Espresso Beans', image: 'images/inv-04-specialty-arabica-espresso-beans.svg', stock: 22, minThreshold: 8, unit: 'kg', supplier: 'Blue Tokai Roasters' }
  ];

  const DEFAULT_EMPLOYEES = [
    { id: 'EMP-01', name: 'Sofia Rodriguez', email: 'manager@restaurant.com', phone: '+91 98371-22334', role: 'Manager', branchId: 'BR-101', salary: 45000, status: 'Active' },
    { id: 'EMP-02', name: 'Marco Rossi', email: 'kitchen@restaurant.com', phone: '+91 98371-44556', role: 'Head Chef', branchId: 'BR-101', salary: 42000, status: 'Active' },
    { id: 'EMP-03', name: 'David Kim', email: 'cashier@restaurant.com', phone: '+91 98371-66778', role: 'Cashier', branchId: 'BR-101', salary: 26000, status: 'Active' }
  ];

  const DEFAULT_SETTINGS = {
    restaurantName: 'The Hazelnut Factory (THF)',
    phone: '+91 5946-221400',
    email: 'haldwani@thehazelnutfactory.demo',
    address: 'Nainital Road, Haldwani, Uttarakhand 263139',
    currency: '₹',
    taxRate: 5
  };

  const DEFAULT_SUBSCRIPTION = {
    tier: 'Professional',
    monthlyPrice: 12499.00,
    status: 'ACTIVE',
    startDate: '2026-01-01',
    expiryDate: '2027-01-01',
    branchLimit: 5,
    userLimit: 25
  };

  function init() {
    if (!localStorage.getItem(STORAGE_KEYS.BRANCHES)) {
      localStorage.setItem(STORAGE_KEYS.BRANCHES, JSON.stringify(DEFAULT_BRANCHES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACTIVE_BRANCH_ID)) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_BRANCH_ID, DEFAULT_BRANCHES[0].id);
    }
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
    }
    // Delegate menu items initialization to Menu.init() if available
    if (!localStorage.getItem(STORAGE_KEYS.MENU_ITEMS)) {
      localStorage.setItem(STORAGE_KEYS.MENU_ITEMS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CUSTOMERS)) {
      localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(DEFAULT_CUSTOMERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.INVENTORY)) {
      localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(DEFAULT_INVENTORY));
    } else if (typeof ImageRegistry !== 'undefined' && ImageRegistry.getInventoryImage) {
      // Backfill images on existing localStorage inventory items
      const savedInv = get(STORAGE_KEYS.INVENTORY) || [];
      let updated = false;
      const syncedInv = savedInv.map(item => {
        if (!item.image) {
          updated = true;
          return { ...item, image: ImageRegistry.getInventoryImage(item) };
        }
        return item;
      });
      if (updated) {
        set(STORAGE_KEYS.INVENTORY, syncedInv);
      }
    }
    if (!localStorage.getItem(STORAGE_KEYS.EMPLOYEES)) {
      localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(DEFAULT_EMPLOYEES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SUBSCRIPTION)) {
      localStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, JSON.stringify(DEFAULT_SUBSCRIPTION));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      const seedOrders = [
        {
          id: 'ORD-501',
          branchId: 'BR-101',
          orderType: 'DINE_IN',
          table: 'T-01',
          customerName: 'Aarav Sharma',
          items: [
            { id: 'THF-106', name: 'Avocado Toastie', category: 'All-Day Breakfast & Toasties', image: 'images/thf-106-avocado-toastie.svg', price: 500, qty: 1 },
            { id: 'THF-705', name: 'Signature Hazelnut Thick Shake', category: 'Artisanal Mithai & Beverages', image: 'images/thf-705-signature-hazelnut-thick-shake.svg', price: 325, qty: 1 }
          ],
          subtotal: 825.00,
          discount: 0,
          tax: 41.25,
          total: 866.25,
          status: 'READY',
          paymentMethod: 'UPI',
          createdAt: new Date(Date.now() - 18 * 60000).toISOString()
        },
        {
          id: 'ORD-502',
          branchId: 'BR-101',
          orderType: 'DINE_IN',
          table: 'T-04',
          customerName: 'Priya Joshi',
          items: [
            { id: 'THF-406', name: 'Farm Fresh Pizza (12-Inch Thin Crust)', category: 'Pasta & Pizza (12-Inch Thin Crust)', image: 'images/thf-406-farm-fresh-pizza-12-inch-thin-crust.svg', price: 520, qty: 1 },
            { id: 'THF-518', name: 'Dutch Truffle Pastry', category: 'Bakery, Eggless Cakes & Pastries', image: 'images/thf-518-dutch-truffle-pastry.svg', price: 205, qty: 2 }
          ],
          subtotal: 930.00,
          discount: 0,
          tax: 46.50,
          total: 976.50,
          status: 'PREPARING',
          paymentMethod: 'CARD',
          createdAt: new Date(Date.now() - 9 * 60000).toISOString()
        }
      ];
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(seedOrders));
    }
    if (!localStorage.getItem(STORAGE_KEYS.INVOICES)) {
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify([]));
    }
  }

  function get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('StorageEngine get parse error:', e);
      return null;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('StorageEngine set error:', e);
      return false;
    }
  }

  return {
    KEYS: STORAGE_KEYS,
    init,
    get,
    set
  };
})();
