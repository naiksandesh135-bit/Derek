// app.js — regenerated with strict category-specific product data
// Categories: bats, balls, gear, kits, accessories
// Distribution: bats 20, balls 8, gear 7, kits 8, accessories 7  => total 50

const CATEGORIES = ['bats', 'balls', 'gear', 'kits', 'accessories'];

function rnd(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min }
function rand(arr) { return arr[Math.floor(Math.random() * arr.length)] }

function formatRupee(n) { return '₹' + n.toLocaleString('en-IN') }

const BRANDS = ['SG', 'SS', 'DSC', 'GM', 'Kookaburra', 'Gray-Nicolls'];

// Specific name pools per category
const BAT_MODELS = [
  "Alpha Kashmir Willow", "Signature Limited Edition", "Pro English Willow",
  "Youth Kashmir Willow", "Power Series", "Classic Pro", "Endurance 2025",
  "Speed-X", "Champion Edition", "Heritage Plus"
];

const BALL_TYPES = [
  "Leather Red Ball", "Leather White Ball", "Practice Tennis Ball",
  "Training Ball (Hard)", "Seamless Practice Ball", "Innings Match Ball",
  "Club Leather Ball", "Soft Practice Ball"
];

const GEAR_TYPES = [
  "Helmet Pro", "Chest Guard", "Thigh Guard", "Arm Guard", "Batting Pads",
  "Wicket-Keeper Helmet", "Abdominal Guard"
];

const KITS_TYPES = [
  "Beginner Kit", "Advanced Kit", "Training Kit", "Travel Kit", "Team Kit",
  "Coach Pack", "Player Combo Bag", "Gear Bag"
];

const ACCESSORIES_TYPES = [
  "Batting Gloves", "Wicket-Keeper Gloves", "Inner Gloves", "Running Shoes",
  "Cricket Shoes (Spiked)", "Grip Tape", "Cricket Socks"
];

// Helper to generate image URL with a search term for better variety
function imgFor(term) {
  const key = encodeURIComponent(term.split(' ').slice(0, 2).join(' '));
  return `https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=${Math.floor(Math.random() * 999999)}&q=80`;
}

// Build products array with exact category membership
const products = [];
let idCounter = 1;

// BATS (20)
for (let i = 0; i < 20; i++) {
  const brand = rand(BRANDS);
  const model = BAT_MODELS[i % BAT_MODELS.length];
  const name = `${brand} ${model} ${2025 - (i % 5)}`; // varied name
  const price = rnd(2500, 15000);
  const discount = i < 15 ? rnd(10, 50) : (Math.random() < 0.12 ? rnd(5, 25) : 0);
  const mrp = discount ? Math.round(price / (1 - discount / 100)) : price;
  const soldOut = Math.random() < 0.06;
  const willow = Math.random() < 0.65 ? 'Kashmir Willow' : 'English Willow';
  const weight = rnd(1050, 1250);
  products.push({
    id: 'p' + (idCounter++),
    name, category: 'bats', brand,
    price, mrp, discount, soldOut,
    rating: +((Math.random() * 1.2 + 3.8).toFixed(1)),
    willow, weight,
    willow, weight,
    img: `assets/bat${i + 1}.jpg`
  });
}

// BALLS (8)
for (let i = 0; i < 8; i++) {
  const t = BALL_TYPES[i % BALL_TYPES.length];
  const brand = rand(BRANDS);
  const price = rnd(200, 1200);
  const discount = Math.random() < 0.2 ? rnd(5, 25) : 0;
  const mrp = discount ? Math.round(price / (1 - discount / 100)) : price;
  const soldOut = Math.random() < 0.05;
  products.push({
    id: 'p' + (idCounter++),
    name: `${brand} ${t}`,
    category: 'balls', brand,
    price, mrp, discount, soldOut,
    rating: +((Math.random() * 1.2 + 3.6).toFixed(1)),
    // ball-specific props
    ballType: t,
    // ball-specific props
    ballType: t,
    img: `assets/ball${i + 1}.jpg`
  });
}

// PROTECTIVE GEAR (7) -> helmets, guards, pads, chest guard
for (let i = 0; i < 7; i++) {
  const t = GEAR_TYPES[i % GEAR_TYPES.length];
  const brand = rand(BRANDS);
  const price = rnd(800, 6000);
  const discount = Math.random() < 0.25 ? rnd(5, 30) : 0;
  const mrp = discount ? Math.round(price / (1 - discount / 100)) : price;
  const soldOut = Math.random() < 0.07;
  products.push({
    id: 'p' + (idCounter++),
    name: `${brand} ${t}`,
    category: 'gear', brand,
    price, mrp, discount, soldOut,
    rating: +((Math.random() * 1.3 + 3.7).toFixed(1)),
    gearType: t,
    gearType: t,
    img: `assets/gear${i + 1}.jpg`
  });
}

// KITS (8) -> kits and bags
for (let i = 0; i < 8; i++) {
  const t = KITS_TYPES[i % KITS_TYPES.length];
  const brand = rand(BRANDS);
  const price = rnd(1200, 9000);
  const discount = Math.random() < 0.3 ? rnd(5, 35) : 0;
  const mrp = discount ? Math.round(price / (1 - discount / 100)) : price;
  const soldOut = Math.random() < 0.05;
  products.push({
    id: 'p' + (idCounter++),
    name: `${brand} ${t}`,
    category: 'kits', brand,
    price, mrp, discount, soldOut,
    rating: +((Math.random() * 1.2 + 3.5).toFixed(1)),
    kitType: t,
    kitType: t,
    img: `assets/kit${i + 1}.jpg`
  });
}

// ACCESSORIES (7) -> gloves and shoes and related accessories
for (let i = 0; i < 7; i++) {
  const t = ACCESSORIES_TYPES[i % ACCESSORIES_TYPES.length];
  const brand = rand(BRANDS);
  const price = rnd(199, 6200);
  const discount = Math.random() < 0.2 ? rnd(5, 30) : 0;
  const mrp = discount ? Math.round(price / (1 - discount / 100)) : price;
  const soldOut = Math.random() < 0.06;
  products.push({
    id: 'p' + (idCounter++),
    name: `${brand} ${t}`,
    category: 'accessories', brand,
    price, mrp, discount, soldOut,
    rating: +((Math.random() * 1.3 + 3.6).toFixed(1)),
    accessoryType: t,
    accessoryType: t,
    img: `assets/accessory${i + 1}.jpg`
  });
}

// ---------- Application state ----------
let state = {
  products,
  cart: JSON.parse(localStorage.getItem('cart') || '[]'),
  address: JSON.parse(localStorage.getItem('address') || 'null'),
  filter: '',
  categoryFilter: null,
  filters: {
    brands: new Set(),
    categories: new Set(),
    minPrice: null,
    maxPrice: null,
    minRating: 0,
    inStockOnly: false,
    willow: ''
  }
};

// ---------- DOM refs ----------
const homeProducts = document.getElementById('homeProducts');
const allProducts = document.getElementById('allProducts');
const productCount = document.getElementById('productCount');
const cartCountBadge = document.getElementById('cartCountBadge');
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsDiv = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const deliveryEl = document.getElementById('delivery');
const totalPayEl = document.getElementById('totalPay');
const checkoutBtn = document.getElementById('checkoutBtn');
const closeCart = document.getElementById('closeCart');
const editAddressBtn = document.getElementById('editAddressBtn');
const addressForm = document.getElementById('addressForm');
const savedAddressDiv = document.getElementById('savedAddress');
const saveAddressBtn = document.getElementById('saveAddress');
const addrName = document.getElementById('addrName');
const addrLine1 = document.getElementById('addrLine1');
const addrCity = document.getElementById('addrCity');

const addrPincode = document.getElementById('addrPincode');
const addrPhone = document.getElementById('addrPhone');

const paymentModal = document.getElementById('paymentModal');
const paymentAddress = document.getElementById('paymentAddress');
const payMethodCards = Array.from(document.querySelectorAll('.payment-card'));
const upiSection = document.getElementById('upiSection');
const cardSection = document.getElementById('cardSection');
const codSection = document.getElementById('codSection');
const upiBtns = Array.from(document.querySelectorAll('.upiBtn'));
const payUpiBtn = document.getElementById('payUpiBtn');
const upiIdInput = document.getElementById('upiId');
const payCardBtn = document.getElementById('payCardBtn');
const cardNum = document.getElementById('cardNum');
const cardExp = document.getElementById('cardExp');
const cardCvv = document.getElementById('cardCvv');
const confirmCod = document.getElementById('confirmCod');
const closePayment = document.getElementById('closePayment');

const successModal = document.getElementById('successModal');
const successTitle = document.getElementById('successTitle');
const successMsg = document.getElementById('successMsg');
const closeSuccess = document.getElementById('closeSuccess');

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const allView = document.getElementById('allView');
const homeView = document.getElementById('homeView');
const customizeView = document.getElementById('customizeView');
const aboutView = document.getElementById('aboutView');
const productView = document.getElementById('productView');


const sortSelect = document.getElementById('sortSelect');

const toggleFiltersBtn = document.getElementById('toggleFiltersBtn');
const filtersPanel = document.getElementById('filtersPanel');
const brandFiltersDiv = document.getElementById('brandFilters');
const categoryFiltersDiv = document.getElementById('categoryFilters');
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
const minRatingSelect = document.getElementById('minRating');
const inStockOnlyChk = document.getElementById('inStockOnly');
const willowFilterSel = document.getElementById('willowFilter');
const applyFiltersBtn = document.getElementById('applyFilters');
const clearFiltersBtn = document.getElementById('clearFilters');

const brandSelect = document.getElementById('brandSelect');
const willowSelect = document.getElementById('willowSelect');
const weightSelect = document.getElementById('weightSelect');
const handleSelect = document.getElementById('handleSelect');
const stickerSelect = document.getElementById('stickerSelect');
const colorInput = document.getElementById('colorInput');
const batPreview = document.getElementById('batPreview');
const batSpecs = document.getElementById('batSpecs');
const addCustomToCart = document.getElementById('addCustomToCart');
const customQty = document.getElementById('customQty');

// ---------- render card ----------
function renderCard(p) {
  const div = document.createElement('div');
  div.className = 'card';
  // Open product details on card click
  div.addEventListener('click', () => {
    location.hash = `product?p=${p.id}`;
  });


  const media = document.createElement('div');
  media.className = 'media';
  media.style.backgroundImage = `url("${p.img}")`;


  if (p.discount) {
    const b = document.createElement('div'); b.className = 'badge'; b.textContent = `Save ${p.discount}%`; media.appendChild(b);
  }
  const r = document.createElement('div'); r.className = 'rating-badge'; r.innerHTML = `★ <span style="margin-left:6px">${p.rating.toFixed(1)}</span>`; media.appendChild(r);
  if (p.soldOut) { const s = document.createElement('div'); s.className = 'soldout'; s.textContent = 'Sold Out'; media.appendChild(s); }
  const overlay = document.createElement('div'); overlay.className = 'overlay-choose'; overlay.textContent = p.soldOut ? 'Unavailable' : 'Choose options'; media.appendChild(overlay);
  div.appendChild(media);

  const body = document.createElement('div'); body.className = 'body';
  const nameEl = document.createElement('h4'); nameEl.textContent = p.name;
  const metaSmall = document.createElement('div'); metaSmall.className = 'meta-small';

  // meta varies by category
  if (p.category === 'bats') metaSmall.textContent = `${p.brand} • ${p.willow} • ${p.weight}g`;
  else if (p.category === 'balls') metaSmall.textContent = `${p.brand} • ${p.ballType || ''}`;
  else if (p.category === 'gear') metaSmall.textContent = `${p.brand} • ${p.gearType || ''}`;
  else if (p.category === 'kits') metaSmall.textContent = `${p.brand} • ${p.kitType || ''}`;
  else if (p.category === 'accessories') metaSmall.textContent = `${p.brand} • ${p.accessoryType || ''}`;
  else metaSmall.textContent = p.brand;

  const priceRow = document.createElement('div'); priceRow.innerHTML = `<span class="price">${formatRupee(p.price)}</span><span class="mrp">${p.mrp > p.price ? formatRupee(p.mrp) : ''}</span>`;
  const actions = document.createElement('div'); actions.className = 'actions'; actions.innerHTML = `<div>⭐ ${p.rating.toFixed(1)}</div><div><button class="addBtn" data-id="${p.id}" ${p.soldOut ? 'disabled' : ''}>Add to cart</button></div>`;
  // Prevent Add to Cart click from opening product modal
  body.appendChild(nameEl); body.appendChild(metaSmall); body.appendChild(priceRow); body.appendChild(actions);
  div.appendChild(body);
  const addBtn = div.querySelector('.addBtn');
  addBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // 🔥 THIS IS THE KEY
    addToCartByProductId(p.id, 1);
    showCart();
  });

  return div;
}

// ---------- filters population ----------
function populateFilterLists() {
  // brands
  const brands = [...new Set(products.map(p => p.brand))].sort();
  brandFiltersDiv.innerHTML = '';
  brands.forEach(b => {
    const id = 'brand-' + b.replace(/\s+/g, '');
    const wrapper = document.createElement('label');
    wrapper.innerHTML = `<input type="checkbox" data-brand="${b}" id="${id}" /> ${b}`;
    brandFiltersDiv.appendChild(wrapper);
  });

  // categories (for the filters panel — checkboxes apply only when not using nav category)
  const cats = [...new Set(products.map(p => p.category))];
  categoryFiltersDiv.innerHTML = '';
  cats.forEach(c => {
    const id = 'cat-' + c;
    const wrapper = document.createElement('label');
    wrapper.innerHTML = `<input type="checkbox" data-cat="${c}" id="${id}" /> ${c.charAt(0).toUpperCase() + c.slice(1)}`;
    categoryFiltersDiv.appendChild(wrapper);
  });
}
populateFilterLists();

// ---------- filter logic ----------
function applyFiltersToList(list) {
  const f = state.filters;
  return list.filter(p => {
    // If a nav category was selected, enforce it strictly
    if (state.categoryFilter && p.category !== state.categoryFilter) return false;

    if (state.filter && !p.name.toLowerCase().includes(state.filter.toLowerCase())) return false;

    // Only consider checkbox category filters when no nav category is active
    if (!state.categoryFilter && f.categories.size > 0 && !f.categories.has(p.category)) return false;
    if (f.brands.size > 0 && !f.brands.has(p.brand)) return false;
    if (f.minPrice !== null && p.price < f.minPrice) return false;
    if (f.maxPrice !== null && p.price > f.maxPrice) return false;
    if (f.inStockOnly && p.soldOut) return false;
    if (f.minRating && p.rating < f.minRating) return false;
    if (f.willow && p.willow && p.willow !== f.willow) return false;
    return true;
  });
}

// ---------- renderers ----------
function renderHome() {
  homeProducts.innerHTML = '';
  // feature top 15 highest discount items (or if fewer, take ones with discounts)
  const discounted = products.filter(p => p.discount > 0).sort((a, b) => b.discount - a.discount).slice(0, 15);
  discounted.forEach(p => homeProducts.appendChild(renderCard(p)));
}

function renderAll() {
  allProducts.innerHTML = '';
  let list = [...products];
  list = applyFiltersToList(list);

  const sortVal = sortSelect.value;
  if (sortVal === 'low') list.sort((a, b) => a.price - b.price);
  if (sortVal === 'high') list.sort((a, b) => b.price - a.price);

  productCount.textContent = `${list.length} products`;
  // ensure CSS grid rules control layout (styles.css)
  list.forEach(p => allProducts.appendChild(renderCard(p)));
}

// ---------- cart functions ----------
function saveState() { localStorage.setItem('cart', JSON.stringify(state.cart)); localStorage.setItem('address', JSON.stringify(state.address)); }
function renderCart() {
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);
  cartCountBadge.textContent = cartCount;

  if (state.cart.length === 0) {
    cartItemsDiv.innerHTML = `
      <div style="text-align:center; padding: 40px 20px;">
        <div style="font-size:48px; margin-bottom:16px;">🛒</div>
        <h3 style="margin-bottom:8px;">Your cart is empty!</h3>
        <p style="color:#666; margin-bottom:24px;">Add items to it now.</p>
        <button onclick="hideCart(); navigateTo('all');" class="primary" style="padding:10px 24px;">Shop Now</button>
      </div>`;
    // Hide footer info if empty
    subtotalEl.parentElement.parentElement.classList.add('hidden');
    document.querySelector('.cart-footer').classList.add('hidden');
    // Remove header count
    document.querySelector('.drawer-header h3').textContent = 'My Cart';
    return;
  }

  // Show footer info
  subtotalEl.parentElement.parentElement.classList.remove('hidden');
  document.querySelector('.cart-footer').classList.remove('hidden');
  document.querySelector('.drawer-header h3').textContent = `My Cart (${cartCount})`;

  cartItemsDiv.innerHTML = '';
  let totalMRP = 0;
  let totalDiscount = 0;
  let subtotal = 0;

  state.cart.forEach(item => {
    const p = products.find(x => x.id === item.productId) || item;

    // Calculate accurate prices
    const itemMRP = (p.mrp || p.price) * item.qty;
    const itemPrice = (p.price) * item.qty;

    totalMRP += itemMRP;
    subtotal += itemPrice;

    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${p.img}" alt="${item.name || p.name}">
      <div class="cart-item-info" style="flex:1">
        <h4>${item.name || p.name}</h4>
        <div class="cart-item-meta">${item.options ? Object.entries(item.options).map(([k, v]) => `${k}:${v}`).join(', ') : p.brand || ''}</div>
        <div class="cart-item-bottom">
          <div class="qty-controls">
             <button class="qty-btn dec" data-id="${item.uid}">-</button>
             <div class="qty-val">${item.qty}</div>
             <button class="qty-btn inc" data-id="${item.uid}">+</button>
          </div>
          <div class="item-price">
             ${formatRupee(item.price * item.qty)}
             ${p.mrp > p.price ? `<span style="font-size:12px; color:#999; text-decoration:line-through; font-weight:400; margin-left:4px">${formatRupee(p.mrp * item.qty)}</span>` : ''}
          </div>
        </div>
        <div class="cart-item-actions" style="margin-top:8px; text-align:right">
           <span class="remove-link rm" data-id="${item.uid}">Remove</span>
        </div>
      </div>`;
    cartItemsDiv.appendChild(el);
  });

  // Calculate Price Details
  const delivery = subtotal > 2000 ? 0 : 50;
  const totalPayable = subtotal + delivery;
  const totalSavings = totalMRP - subtotal;

  // Render Price Details Block
  const detailsHTML = `
    <div class="price-details">
      <h4 style="margin:0 0 16px 0; border-bottom:1px solid #eee; padding-bottom:8px;">Price Details</h4>
      <div class="price-row">
        <span>Price (${cartCount} items)</span>
        <span>${formatRupee(totalMRP)}</span>
      </div>
      <div class="price-row discount">
        <span>Discount</span>
        <span>-${formatRupee(totalSavings)}</span>
      </div>
      <div class="price-row">
        <span>Delivery Charges</span>
        <span style="color:${delivery === 0 ? '#2e7d32' : '#111'}">${delivery === 0 ? 'Free' : formatRupee(delivery)}</span>
      </div>
      <div class="price-row total">
        <span>Total Amount</span>
        <span>${formatRupee(totalPayable)}</span>
      </div>
      ${totalSavings > 0 ? `<div class="savings-highlight">You will save ${formatRupee(totalSavings)} on this order</div>` : ''}
    </div>
  `;

  // Append details AFTER the items list
  const detailsEl = document.createElement('div');
  detailsEl.innerHTML = detailsHTML;
  cartItemsDiv.appendChild(detailsEl);

  // Update Footer Button Text
  totalPayEl.textContent = formatRupee(totalPayable); // Keeping old ref logic for modal if needed, but UI is largely replaced
  document.querySelector('.checkout-btn').innerHTML = `Place Order • ${formatRupee(totalPayable)}`;
}

function addToCartByProductId(id, qty = 1, options = null, nameOverride = null) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const uid = `${id}-${JSON.stringify(options || {})}`;
  const existing = state.cart.find(c => c.uid === uid);
  if (existing) existing.qty += qty;
  else state.cart.push({ uid, productId: id, qty, price: p.price, name: nameOverride || p.name, options });
  saveState(); renderCart();
}

function addCustomToCartObj(custom) { const uid = `custom-${Date.now()}-${Math.floor(Math.random() * 9999)}`; state.cart.push({ ...custom, uid }); saveState(); renderCart(); }
function changeQty(uid, delta) { const idx = state.cart.findIndex(c => c.uid === uid); if (idx < 0) return; state.cart[idx].qty += delta; if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1); saveState(); renderCart(); }
function removeCart(uid) { state.cart = state.cart.filter(c => c.uid !== uid); saveState(); renderCart(); }

// ---------- events ----------
document.addEventListener('click', (e) => {
  if (e.target.matches('.addBtn')) { addToCartByProductId(e.target.dataset.id, 1, null); showCart(); }
  if (e.target.matches('#cartBtn')) showCart();
  if (e.target.matches('#closeCart')) hideCart();
  if (e.target.matches('.inc')) changeQty(e.target.dataset.id, 1);
  if (e.target.matches('.dec')) changeQty(e.target.dataset.id, -1);
  if (e.target.matches('.rm')) removeCart(e.target.dataset.id);
});

cartBtn.addEventListener('click', showCart);
closeCart.addEventListener('click', hideCart);
function showCart() {
  cartDrawer.classList.remove('hidden');
  // slight delay to allow display:flex to apply before adding open class for transition
  setTimeout(() => cartDrawer.classList.add('open'), 10);
  renderCart();
}
function hideCart() {
  cartDrawer.classList.remove('open');
  // wait for transition to finish before hiding
  setTimeout(() => cartDrawer.classList.add('hidden'), 300);
}

editAddressBtn.addEventListener('click', () => addressForm.classList.toggle('hidden'));
saveAddressBtn.addEventListener('click', () => {
  state.address = {
    name: addrName.value || 'Customer',
    line1: addrLine1.value || '',
    city: addrCity.value || '',
    pincode: addrPincode.value || '',
    phone: addrPhone.value || ''
  };
  saveState();
  updateAddressUI();
  addressForm.classList.add('hidden');
});
function updateAddressUI() {
  if (state.address) {
    savedAddressDiv.innerHTML = `
      <strong>${state.address.name}</strong>
      <div style="margin-top:6px; color:#555;">${state.address.line1}, ${state.address.city} - ${state.address.pincode}</div>
      <div style="margin-top:4px; font-weight:500;">📞 ${state.address.phone || ''}</div>
    `;
  } else {
    savedAddressDiv.innerHTML = '<em>No address added</em>';
  }
}
updateAddressUI();

// Checkout & payment (unchanged behavior)
checkoutBtn.addEventListener('click', () => {
  if (state.cart.length === 0) { alert('Cart is empty'); return; }
  if (!state.address) { alert('Please add a delivery address first'); addressForm.classList.remove('hidden'); return; }
  paymentAddress.innerHTML = `
    <strong>Deliver to:</strong><br>
    ${state.address.name}<br>
    ${state.address.line1}, ${state.address.city} - ${state.address.pincode}<br>
    Phone: ${state.address.phone || 'N/A'}
  `;
  paymentModal.classList.remove('hidden');
});

// New Payment Card Logic
payMethodCards.forEach(card => {
  card.addEventListener('click', () => {
    // UI selection
    payMethodCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');

    // Show section
    upiSection.classList.add('hidden');
    cardSection.classList.add('hidden');
    codSection.classList.add('hidden');

    const v = card.dataset.opt;
    if (v === 'upi') upiSection.classList.remove('hidden');
    if (v === 'card') cardSection.classList.remove('hidden');
    if (v === 'cod') codSection.classList.remove('hidden');
  });
});
closePayment.addEventListener('click', () => paymentModal.classList.add('hidden'));

// UPI/Card/COD simulation
upiBtns.forEach(b => b.addEventListener('click', () => upiIdInput.value = b.dataset.upi + '@upi'));
payUpiBtn.addEventListener('click', () => { const id = upiIdInput.value.trim(); if (!id) { alert('Enter or select UPI ID'); return; } simulatePayment('UPI', `Paid using ${id}`); });
payCardBtn.addEventListener('click', () => { const num = cardNum.value.replace(/\s+/g, ''); if (num.length < 12) { alert('Enter a valid card number'); return; } if (!cardExp.value || !cardCvv.value) { alert('Enter expiry and cvv'); return; } simulatePayment('Card', `Card ****${num.slice(-4)}`); });
confirmCod.addEventListener('click', () => simulatePayment('COD', 'Cash on Delivery'));
function simulatePayment(method, note) { const orderId = 'ORD' + Date.now(); const amount = state.cart.reduce((s, it) => s + (it.price || it.amount || 0) * it.qty, 0); state.cart = []; saveState(); renderCart(); paymentModal.classList.add('hidden'); successTitle.textContent = 'Order placed successfully!'; successMsg.innerHTML = `Order <strong>${orderId}</strong> placed using <strong>${method}</strong>.<br/>Amount: <strong>${formatRupee(amount)}</strong>.<br/>${note}`; successModal.classList.remove('hidden'); }
closeSuccess.addEventListener('click', () => successModal.classList.add('hidden'));

// SEARCH: search across all categories, clears nav category
function performSearch() {
  state.filter = searchInput.value.trim();
  state.categoryFilter = null; // show across all categories
  clearCategoryCheckboxes();
  setActiveNav('all');
  navigateTo('all');
  renderAll();
}

searchBtn.addEventListener('click', performSearch);

// Add Enter key support for search
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    performSearch();
  }
});

// SORT: Add event listener for sort dropdown
sortSelect.addEventListener('change', () => {
  renderAll();
});

// NAV handlers: enforce strict category content and clear conflicting filters
document.querySelectorAll('.nav-link').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const href = a.getAttribute('href').replace('#', '');
    // if nav route is a category, set strict categoryFilter and clear other filters/search
    if (CATEGORIES.includes(href)) {
      state.categoryFilter = href;
      state.filter = '';
      state.filters = { brands: new Set(), categories: new Set(), minPrice: null, maxPrice: null, minRating: 0, inStockOnly: false, willow: '' };
      clearCategoryCheckboxes();
      setActiveNav(href);
      navigateTo(href);
      renderAll();
      history.replaceState(null, '', '#' + href);
      return;
    }
    setActiveNav(href);
    navigateTo(href);
    history.replaceState(null, '', '#' + href);
  });
});

function setActiveNav(route) {
  document.querySelectorAll('.nav-link').forEach(n => {
    n.classList.remove('active');
    const href = n.getAttribute('href').replace('#', '');
    if (href === route) n.classList.add('active');
  });
}

function navigateTo(route) {
  // hide views first
  homeView.classList.add('hidden');
  allView.classList.add('hidden');
  customizeView.classList.add('hidden');
  aboutView.classList.add('hidden');
  productView.classList.add('hidden'); // 🔥 ADD THIS LINE


  if (route === 'home') { state.categoryFilter = null; setActiveNav(''); homeView.classList.remove('hidden'); }
  else if (route === 'all') {
    state.categoryFilter = null;
    setActiveNav('all');
    document.getElementById('categoryBanner').classList.add('hidden'); // Hide banner on 'All'
    allView.classList.remove('hidden');
    renderAll();
  }
  else if (route === 'customize') { state.categoryFilter = null; setActiveNav('customize'); customizeView.classList.remove('hidden'); }
  else if (CATEGORIES.includes(route)) {
    state.categoryFilter = route;
    setActiveNav(route);

    // Dynamic banner logic
    const banner = document.getElementById('categoryBanner');
    if (route === 'bats') {
      banner.style.backgroundImage = "url('assets/bat%20background.jpg')";
      banner.classList.remove('hidden');
    } else if (route === 'balls') {
      banner.style.backgroundImage = "url('assets/ball%20background.jpg')";
      banner.classList.remove('hidden');
    } else if (route === 'gear') {
      banner.style.backgroundImage = "url('assets/protetctive%20background.jpg')";
      banner.classList.remove('hidden');
    } else if (route === 'kits') {
      banner.style.backgroundImage = "url('assets/kitsbackground.jpg')";
      banner.classList.remove('hidden');
    } else if (route === 'accessories') {
      banner.style.backgroundImage = "url('assets/accessories.jpg')";
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }

    allView.classList.remove('hidden');
    renderAll();
  }
  else if (route === 'about') { state.categoryFilter = null; setActiveNav('about'); aboutView.classList.remove('hidden'); }
  else { state.categoryFilter = null; homeView.classList.remove('hidden'); }
}

function clearCategoryCheckboxes() {
  state.filters.categories = new Set();
  if (categoryFiltersDiv) categoryFiltersDiv.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
}

// FILTER PANEL wiring
toggleFiltersBtn.addEventListener('click', () => filtersPanel.classList.toggle('hidden'));
function collectFiltersFromUI() {
  // brands
  const brandChecks = brandFiltersDiv.querySelectorAll('input[type="checkbox"]');
  state.filters.brands = new Set();
  brandChecks.forEach(cb => { if (cb.checked) state.filters.brands.add(cb.dataset.brand) });
  // categories checkboxes (apply only when no nav category)
  const catChecks = categoryFiltersDiv.querySelectorAll('input[type="checkbox"]');
  state.filters.categories = new Set();
  catChecks.forEach(cb => { if (cb.checked) state.filters.categories.add(cb.dataset.cat) });
  // price
  const minp = parseInt(minPriceInput.value || '', 10);
  const maxp = parseInt(maxPriceInput.value || '', 10);
  state.filters.minPrice = isNaN(minp) ? null : minp;
  state.filters.maxPrice = isNaN(maxp) ? null : maxp;
  // rating
  state.filters.minRating = parseFloat(minRatingSelect.value || 0);
  // in stock
  state.filters.inStockOnly = inStockOnlyChk.checked;
  // willow
  state.filters.willow = willowFilterSel.value || '';
}

applyFiltersBtn.addEventListener('click', () => {
  collectFiltersFromUI();
  // when applying from filter panel, unset nav category so checkboxes apply
  state.categoryFilter = null;
  setActiveNav('all');
  navigateTo('all');
  renderAll();
});

clearFiltersBtn.addEventListener('click', () => {
  brandFiltersDiv.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  categoryFiltersDiv.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  minPriceInput.value = '';
  maxPriceInput.value = '';
  minRatingSelect.value = '0';
  inStockOnlyChk.checked = false;
  willowFilterSel.value = '';
  state.filters = { brands: new Set(), categories: new Set(), minPrice: null, maxPrice: null, minRating: 0, inStockOnly: false, willow: '' };
  state.categoryFilter = null;
  setActiveNav('all');
  navigateTo('all');
  renderAll();
});

// CUSTOMIZER preview & add
function updateCustomizerPreview() {
  // Apply color to bat blade using CSS variable
  const batImageEl = batPreview.querySelector('.bat-image');
  batImageEl.style.setProperty('--bat-color-start', colorInput.value);
  batImageEl.style.setProperty('--bat-color-end', lightenColor(colorInput.value, 20));

  // Update specs
  batSpecs.innerHTML = `
    <div><strong>Brand:</strong> ${brandSelect.value}</div>
    <div><strong>Willow:</strong> ${willowSelect.value}</div>
    <div><strong>Weight:</strong> ${weightSelect.value}g</div>
    <div><strong>Handle:</strong> ${handleSelect.value}</div>
    <div><strong>Sticker:</strong> ${stickerSelect.value}</div>
  `;
}

// Helper to lighten color
function lightenColor(color, percent) {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = (num >> 8 & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 + (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

// Event listeners
['change', 'input'].forEach(ev => {
  brandSelect.addEventListener(ev, updateCustomizerPreview);
  willowSelect.addEventListener(ev, updateCustomizerPreview);
  weightSelect.addEventListener(ev, updateCustomizerPreview);
  handleSelect.addEventListener(ev, updateCustomizerPreview);
  stickerSelect.addEventListener(ev, updateCustomizerPreview);
  colorInput.addEventListener(ev, updateCustomizerPreview);
});

// Initialize preview
updateCustomizerPreview();

addCustomToCart.addEventListener('click', () => {
  const custom = {
    productId: null,
    name: `${brandSelect.value} Custom Bat (${willowSelect.value})`,
    qty: parseInt(customQty.value || 1, 10),
    price: rnd(2500, 12000),
    options: {
      brand: brandSelect.value,
      willow: willowSelect.value,
      weight: weightSelect.value,
      handle: handleSelect.value,
      sticker: stickerSelect.value,
      color: colorInput.value
    },
    img: imgFor('cricket bat')
  };
  addCustomToCartObj(custom);
  alert('Custom bat added to cart');
  showCart();
});

// routing & initial render
window.addEventListener('hashchange', () => {
  const h = location.hash.replace('#', '');

  // PRODUCT DETAILS PAGE
  if (h.startsWith('product')) {
    const params = h.split('?')[1];
    if (!params) return;
    const id = new URLSearchParams(params).get('p');
    renderProductPage(id);
    return;
  }

  // ALL OTHER ROUTES (including empty hash)
  setActiveNav(h || 'home');
  navigateTo(h || 'home');
});

if (location.hash) { const h = location.hash.replace('#', ''); setActiveNav(h); navigateTo(h); }

populateFilterLists();
navigateTo('home');
renderHome();
renderAll();
renderCart();
/* ==============================
   PRODUCT DETAILS MODAL
============================== */

const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const pmImg = document.getElementById('pmImg');
const pmName = document.getElementById('pmName');
const pmMeta = document.getElementById('pmMeta');
const pmPrice = document.getElementById('pmPrice');
const pmAddBtn = document.getElementById('pmAddBtn');

let selectedProduct = null;

function openProductModal(p) {
  selectedProduct = p;
  pmImg.src = p.img;
  pmName.textContent = p.name;
  pmPrice.textContent = formatRupee(p.price);

  if (p.category === 'bats')
    pmMeta.textContent = `${p.willow} • ${p.weight}g`;
  else
    pmMeta.textContent = p.brand;

  productModal.classList.remove('hidden');
}

closeProductModal.onclick = () => {
  productModal.classList.add('hidden');
};

pmAddBtn.onclick = () => {
  if (!selectedProduct) return;
  addToCartByProductId(selectedProduct.id, 1, null);
  productModal.classList.add('hidden');
  showCart();
};
function hideAllViews() {
  homeView.classList.add('hidden');
  allView.classList.add('hidden');
  customizeView.classList.add('hidden');
  aboutView.classList.add('hidden');
  productView.classList.add('hidden');
}

function renderProductPage(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  hideAllViews();

  // show product page
  productView.classList.remove('hidden');

  document.getElementById('productImage').style.backgroundImage = `url("${p.img}")`;
  document.getElementById('productName').textContent = p.name;
  document.getElementById('productRating').textContent = p.rating.toFixed(1);

  let meta = p.brand;
  if (p.category === 'bats') meta += ` • ${p.willow} • ${p.weight}g`;
  if (p.category === 'balls') meta += ` • ${p.ballType}`;
  if (p.category === 'gear') meta += ` • ${p.gearType}`;
  if (p.category === 'kits') meta += ` • ${p.kitType}`;
  if (p.category === 'accessories') meta += ` • ${p.accessoryType}`;

  document.getElementById('productMeta').textContent = meta;

  document.getElementById('productPrice').textContent = formatRupee(p.price);
  document.getElementById('productMrp').textContent =
    p.mrp > p.price ? formatRupee(p.mrp) : '';
  document.getElementById('productDiscount').textContent =
    p.discount ? `(${p.discount}% OFF)` : '';

  const btn = document.getElementById('productAddBtn');
  btn.disabled = p.soldOut;
  btn.textContent = p.soldOut ? 'Out of Stock' : 'Add to Cart';

  btn.onclick = () => {
    addToCartByProductId(p.id, 1);
    showCart();
  };
}
//
document.addEventListener('click', (e) => {
  if (e.target.id === 'backBtn') {
    location.hash = '#home';
  }
});




