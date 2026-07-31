// South Spice Restaurant - App Logic

const STORAGE_KEYS = {
  menu: 'southSpice_menu',
  sales: 'southSpice_sales',
  billCounter: 'southSpice_billCounter'
};

const DEFAULT_MENU = [
  {
    id: '1',
    name: 'Idly',
    price: 40,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1589301760018-f217f0a221a8?w=400&h=300&fit=crop'
  },
  {
    id: '2',
    name: 'Puttu',
    price: 50,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866858657?w=400&h=300&fit=crop'
  },
  {
    id: '3',
    name: 'Poori',
    price: 45,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop'
  },
  {
    id: '4',
    name: 'Coffee',
    price: 25,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop'
  },
  {
    id: '5',
    name: 'Dosai',
    price: 60,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1630384060420-c2860024233f?w=400&h=300&fit=crop'
  },
  {
    id: '6',
    name: 'Vada',
    price: 35,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1601050690117-3f888482f902?w=400&h=300&fit=crop'
  },
  {
    id: '7',
    name: 'Pazhampori',
    price: 30,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476f?w=400&h=300&fit=crop'
  }
];

// State
let menu = [];
let cart = [];
let editingId = null;

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const manageList = document.getElementById('manageList');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const itemForm = document.getElementById('itemForm');
const formTitle = document.getElementById('formTitle');
const formSubmit = document.getElementById('formSubmit');
const formCancel = document.getElementById('formCancel');
const payModal = document.getElementById('payModal');
const qrContainer = document.getElementById('qrContainer');
const payAmount = document.getElementById('payAmount');
const printArea = document.getElementById('printArea');
const reportMonth = document.getElementById('reportMonth');
const reportSummary = document.getElementById('reportSummary');
const reportBody = document.getElementById('reportBody');

// Initialize
function init() {
  loadMenu();
  setDefaultReportMonth();
  renderMenu();
  renderManageList();
  renderCart();
  bindEvents();
}

function loadMenu() {
  const stored = localStorage.getItem(STORAGE_KEYS.menu);
  menu = stored ? JSON.parse(stored) : [...DEFAULT_MENU];
  if (!stored) saveMenu();
}

function saveMenu() {
  localStorage.setItem(STORAGE_KEYS.menu, JSON.stringify(menu));
}

function getSales() {
  const stored = localStorage.getItem(STORAGE_KEYS.sales);
  return stored ? JSON.parse(stored) : [];
}

function saveSales(sales) {
  localStorage.setItem(STORAGE_KEYS.sales, JSON.stringify(sales));
}

function getNextBillNumber() {
  let counter = parseInt(localStorage.getItem(STORAGE_KEYS.billCounter) || '1000', 10);
  counter++;
  localStorage.setItem(STORAGE_KEYS.billCounter, counter.toString());
  return counter;
}

function setDefaultReportMonth() {
  const now = new Date();
  reportMonth.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

// Tab Navigation
function switchTab(tabId) {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.toggle('active', tab.id === `${tabId}Tab`);
  });
}

// Render Menu
function renderMenu() {
  menuGrid.innerHTML = menu.map(item => `
    <div class="menu-card" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(item.name)}'">
      <div class="menu-card-body">
        <span class="category">${item.category}</span>
        <h4>${item.name}</h4>
        <div class="price">₹${item.price}</div>
        <div class="add-hint">Click to add →</div>
      </div>
    </div>
  `).join('');

  menuGrid.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('click', () => addToCart(card.dataset.id));
  });
}

// CRUD Operations
function renderManageList() {
  manageList.innerHTML = menu.map(item => `
    <div class="manage-item">
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/50?text=?'">
      <div class="manage-item-info">
        <h4>${item.name}</h4>
        <span>₹${item.price} · ${item.category}</span>
      </div>
      <div class="manage-item-actions">
        <button class="btn btn-secondary btn-sm edit-btn" data-id="${item.id}">Edit</button>
        <button class="btn btn-danger btn-sm delete-btn" data-id="${item.id}">Delete</button>
      </div>
    </div>
  `).join('');

  manageList.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', () => editItem(btn.dataset.id));
  });
  manageList.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => deleteItem(btn.dataset.id));
  });
}

function resetForm() {
  editingId = null;
  itemForm.reset();
  formTitle.textContent = 'Add New Item';
  formSubmit.textContent = 'Add Item';
  formCancel.style.display = 'none';
}

function editItem(id) {
  const item = menu.find(m => m.id === id);
  if (!item) return;

  editingId = id;
  document.getElementById('itemId').value = id;
  document.getElementById('itemName').value = item.name;
  document.getElementById('itemPrice').value = item.price;
  document.getElementById('itemImage').value = item.image;
  document.getElementById('itemCategory').value = item.category;
  formTitle.textContent = 'Edit Item';
  formSubmit.textContent = 'Update Item';
  formCancel.style.display = 'inline-block';
}

function deleteItem(id) {
  if (!confirm('Delete this menu item?')) return;
  menu = menu.filter(m => m.id !== id);
  saveMenu();
  renderMenu();
  renderManageList();
}

function handleFormSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('itemName').value.trim();
  const price = parseInt(document.getElementById('itemPrice').value, 10);
  const image = document.getElementById('itemImage').value.trim() ||
    `https://via.placeholder.com/400x300?text=${encodeURIComponent(name)}`;
  const category = document.getElementById('itemCategory').value;

  if (editingId) {
    const index = menu.findIndex(m => m.id === editingId);
    if (index !== -1) {
      menu[index] = { ...menu[index], name, price, image, category };
    }
  } else {
    menu.push({
      id: Date.now().toString(),
      name,
      price,
      image,
      category
    });
  }

  saveMenu();
  renderMenu();
  renderManageList();
  resetForm();
}

// Cart Operations
function addToCart(itemId) {
  const item = menu.find(m => m.id === itemId);
  if (!item) return;

  const existing = cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  renderCart();
  openCart();
}

function updateQty(itemId, delta) {
  const item = cart.find(c => c.id === itemId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== itemId);
  }
  renderCart();
}

function clearCart() {
  if (cart.length === 0) return;
  if (!confirm('Clear all items from cart?')) return;
  cart = [];
  renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;
  cartTotal.textContent = `₹${getCartTotal()}`;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Cart is empty. Add items from the menu!</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>₹${item.price} × ${item.qty}</span>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
        <span class="cart-item-price">₹${item.price * item.qty}</span>
      </div>
    </div>
  `).join('');

  cartItems.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updateQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
    });
  });
}

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
}

// Pay Now with QR Code
function showPayModal() {
  if (cart.length === 0) {
    alert('Cart is empty. Add items first!');
    return;
  }

  const total = getCartTotal();
  payAmount.textContent = `₹${total}`;
  qrContainer.innerHTML = '';

  const upiString = `upi://pay?pa=restaurant@southspice&pn=South%20Spice&am=${total}&cu=INR`;

  QRCode.toCanvas(document.createElement('canvas'), upiString, { width: 200 }, (err, canvas) => {
    if (!err) qrContainer.appendChild(canvas);
  });

  payModal.classList.add('open');
}

function confirmPayment() {
  const total = getCartTotal();
  const billNumber = getNextBillNumber();
  const now = new Date();

  const sale = {
    id: Date.now().toString(),
    billNumber,
    date: now.toISOString(),
    items: cart.map(c => ({ name: c.name, price: c.price, qty: c.qty })),
    total
  };

  const sales = getSales();
  sales.push(sale);
  saveSales(sales);

  printBillContent(billNumber, now);
  window.print();

  cart = [];
  renderCart();
  payModal.classList.remove('open');
  closeCart();

  alert(`Payment received! Bill #${billNumber} saved.`);
}

// Print Bill
function printBillContent(billNumber, date) {
  const d = date || new Date();
  const dateStr = d.toLocaleDateString('en-IN');
  const timeStr = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  printArea.innerHTML = `
    <div class="print-bill">
      <h2>South Spice Restaurant</h2>
      <div class="bill-meta">Bill #${billNumber || 'DRAFT'}<br>${dateStr} ${timeStr}</div>
      <hr>
      ${cart.map(item => `
        <div class="bill-row">
          <span>${item.name} × ${item.qty}</span>
          <span>₹${item.price * item.qty}</span>
        </div>
      `).join('')}
      <hr>
      <div class="bill-row bill-total">
        <span>TOTAL</span>
        <span>₹${getCartTotal()}</span>
      </div>
      <div class="thank-you">Thank you! Visit again 🙏</div>
    </div>
  `;
}

function printBill() {
  if (cart.length === 0) {
    alert('Cart is empty. Nothing to print!');
    return;
  }
  printBillContent('DRAFT', new Date());
  window.print();
}

// Sales Reports
function generateReport() {
  const month = reportMonth.value;
  if (!month) return;

  const sales = getSales().filter(s => s.date.startsWith(month));

  const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
  const totalBills = sales.length;
  const avgBill = totalBills > 0 ? Math.round(totalSales / totalBills) : 0;

  reportSummary.innerHTML = `
    <div class="summary-card">
      <div class="value">₹${totalSales}</div>
      <div class="label">Total Sales</div>
    </div>
    <div class="summary-card">
      <div class="value">${totalBills}</div>
      <div class="label">Total Bills</div>
    </div>
    <div class="summary-card">
      <div class="value">₹${avgBill}</div>
      <div class="label">Average Bill</div>
    </div>
  `;

  reportBody.innerHTML = sales.length === 0
    ? '<tr><td colspan="5" style="text-align:center;color:#6b6358">No sales for this month</td></tr>'
    : sales.map(s => {
        const d = new Date(s.date);
        const itemsStr = s.items.map(i => `${i.name}×${i.qty}`).join(', ');
        return `
          <tr>
            <td>${d.toLocaleDateString('en-IN')}</td>
            <td>#${s.billNumber}</td>
            <td>${itemsStr}</td>
            <td>₹${s.total}</td>
            <td><button class="btn btn-danger btn-sm delete-sale" data-id="${s.id}">Delete</button></td>
          </tr>
        `;
      }).join('');

  reportBody.querySelectorAll('.delete-sale').forEach(btn => {
    btn.addEventListener('click', () => deleteSale(btn.dataset.id));
  });
}

function deleteSale(id) {
  if (!confirm('Delete this sales record?')) return;
  const sales = getSales().filter(s => s.id !== id);
  saveSales(sales);
  generateReport();
}

function clearAllReports() {
  if (!confirm('Clear ALL sales reports? This cannot be undone.')) return;
  saveSales([]);
  generateReport();
}

// Event Bindings
function bindEvents() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('cartToggle').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  itemForm.addEventListener('submit', handleFormSubmit);
  formCancel.addEventListener('click', resetForm);

  document.getElementById('clearCart').addEventListener('click', clearCart);
  document.getElementById('printBill').addEventListener('click', printBill);
  document.getElementById('payNow').addEventListener('click', showPayModal);
  document.getElementById('closePayModal').addEventListener('click', () => payModal.classList.remove('open'));
  document.getElementById('confirmPayment').addEventListener('click', confirmPayment);

  document.getElementById('generateReport').addEventListener('click', generateReport);
  document.getElementById('clearReports').addEventListener('click', clearAllReports);

  generateReport();
}

init();
