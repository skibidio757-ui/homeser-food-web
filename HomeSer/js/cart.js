// ============================================================
// CART MODULE – HomeSer
// Giỏ hàng: thêm, xóa, cập nhật, đặt hàng
// ============================================================

let cart = JSON.parse(localStorage.getItem('hs_cart') || '[]');

// ============================================================
// CART STATE
// ============================================================
function saveCart() {
  localStorage.setItem('hs_cart', JSON.stringify(cart));
  renderCart();
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const total = cart.reduce((s, i) => s + i.qty, 0);
  if (total > 0) {
    badge.textContent = total;
    badge.classList.remove('hidden');
    badge.classList.add('flex');
  } else {
    badge.classList.add('hidden');
    badge.classList.remove('flex');
  }
}

// ============================================================
// ADD TO CART
// ============================================================
function addToCart(food, qty = 1) {
  // Tìm item trùng (cùng id và size)
  const existing = cart.find(i => i.id === food.id && i.size === food.size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: food.id,
      name: food.name,
      image: food.image,
      size: food.size,
      unitPrice: food.unitPrice,
      qty,
    });
  }
  saveCart();
  toast.success('Đã thêm vào giỏ hàng!', `${food.name} (Size ${food.size})`);
}

// ============================================================
// UPDATE QUANTITY
// ============================================================
function updateCartQty(id, size, delta) {
  const item = cart.find(i => i.id === id && i.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id, size);
    return;
  }
  saveCart();
}

// ============================================================
// REMOVE ITEM
// ============================================================
function removeFromCart(id, size) {
  const name = cart.find(i => i.id === id && i.size === size)?.name || '';
  cart = cart.filter(i => !(i.id === id && i.size === size));
  saveCart();
  toast.warning('Đã xóa sản phẩm', name);
}

// ============================================================
// CLEAR CART
// ============================================================
function clearCart() {
  if (!cart.length) return;
  cart = [];
  saveCart();
  toast.info('Đã dọn sạch giỏ hàng');
}

// ============================================================
// RENDER CART
// ============================================================
function renderCart() {
  const itemsEl   = document.getElementById('cart-items');
  const emptyEl   = document.getElementById('cart-empty');
  const footerEl  = document.getElementById('cart-footer');
  const totalEl   = document.getElementById('cart-total');
  if (!itemsEl) return;

  if (cart.length === 0) {
    // Remove non-empty items, show empty state
    const extras = itemsEl.querySelectorAll('.cart-item');
    extras.forEach(el => el.remove());
    emptyEl?.classList.remove('hidden');
    footerEl?.classList.add('hidden');
    return;
  }

  emptyEl?.classList.add('hidden');
  footerEl?.classList.remove('hidden');

  // Render items
  // Remove old items first
  itemsEl.querySelectorAll('.cart-item').forEach(el => el.remove());

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img"
           onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&h=100&fit=crop'" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">Size ${item.size}</div>
        <div class="cart-item-price">${formatPrice(item.unitPrice)}</div>
      </div>
      <div class="flex flex-col items-center gap-2">
        <div class="flex items-center gap-1">
          <button class="cart-qty-btn" onclick="updateCartQty(${item.id},'${item.size}',-1)">−</button>
          <span class="text-sm font-bold w-6 text-center">${item.qty}</span>
          <button class="cart-qty-btn" onclick="updateCartQty(${item.id},'${item.size}',1)">+</button>
        </div>
        <button class="cart-remove-btn" onclick="removeFromCart(${item.id},'${item.size}')">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    `;
    itemsEl.appendChild(div);
  });

  // Total
  const total = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

// ============================================================
// CART SIDEBAR TOGGLE
// ============================================================
function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  const isOpen  = !sidebar.classList.contains('translate-x-full');

  if (isOpen) {
    sidebar.classList.add('translate-x-full');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  } else {
    sidebar.classList.remove('translate-x-full');
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderCart();
  }
}

// ============================================================
// CHECKOUT
// ============================================================
function openCheckout() {
  if (cart.length === 0) {
    toast.warning('Giỏ hàng trống!', 'Hãy thêm món ăn trước.');
    return;
  }

  // Check login
  if (!auth.currentUser) {
    toast.info('Vui lòng đăng nhập', 'Bạn cần đăng nhập để đặt hàng.');
    setTimeout(() => { window.location.href = 'pages/login.html'; }, 1200);
    return;
  }

  // Populate checkout summary
  const itemsEl = document.getElementById('checkout-items');
  const totalEl = document.getElementById('checkout-total');
  if (itemsEl) {
    itemsEl.innerHTML = cart.map(item => `
      <div class="flex justify-between text-gray-300">
        <span>${item.name} <span class="text-gray-500">(Size ${item.size} × ${item.qty})</span></span>
        <span class="text-primary font-semibold">${formatPrice(item.unitPrice * item.qty)}</span>
      </div>
    `).join('');
  }

  const total = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  if (totalEl) totalEl.textContent = formatPrice(total);

  // Pre-fill name from user
  const user = auth.currentUser;
  if (user) {
    const nameInput = document.getElementById('order-name');
    if (nameInput && user.displayName) nameInput.value = user.displayName;
  }

  // Show checkout overlay
  const overlay = document.getElementById('checkout-overlay');
  if (overlay) overlay.style.display = 'flex';

  // Close cart sidebar
  document.getElementById('cart-sidebar')?.classList.add('translate-x-full');
  document.getElementById('cart-overlay')?.classList.add('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  const overlay = document.getElementById('checkout-overlay');
  if (overlay) overlay.style.display = 'none';
  document.body.style.overflow = '';
  addrValidated = false;
}

// ============================================================
// ADDRESS VALIDATION (Google Maps Geocoding)
// ============================================================
let addrValidated = false;
let addrTimeout = null;

function validateAddress(value) {
  const statusEl = document.getElementById('addr-status');
  const msgEl    = document.getElementById('addr-msg');
  if (!statusEl || !msgEl) return;

  clearTimeout(addrTimeout);
  addrValidated = false;

  if (value.length < 10) {
    statusEl.classList.add('hidden');
    msgEl.classList.add('hidden');
    return;
  }

  statusEl.innerHTML = '<i class="fas fa-spinner fa-spin text-gray-400"></i>';
  statusEl.classList.remove('hidden');

  addrTimeout = setTimeout(async () => {
    try {
      const encoded = encodeURIComponent(value + ', Việt Nam');
      const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encoded}&key=${GOOGLE_MAPS_API_KEY}&language=vi&region=VN`;
      const res  = await fetch(url);
      const data = await res.json();

      if (data.status === 'OK' && data.results.length > 0) {
        statusEl.innerHTML = '<i class="fas fa-check-circle text-green-500"></i>';
        msgEl.textContent  = '✓ ' + data.results[0].formatted_address;
        msgEl.className    = 'text-xs mt-1 text-green-500';
        msgEl.classList.remove('hidden');
        addrValidated = true;
        document.getElementById('order-address').classList.remove('error');
        document.getElementById('order-address').classList.add('success');
      } else {
        statusEl.innerHTML = '<i class="fas fa-times-circle text-red-500"></i>';
        msgEl.textContent  = '✗ Địa chỉ không hợp lệ hoặc không tìm thấy.';
        msgEl.className    = 'text-xs mt-1 text-red-500';
        msgEl.classList.remove('hidden');
        addrValidated = false;
        document.getElementById('order-address').classList.add('error');
        document.getElementById('order-address').classList.remove('success');
      }
    } catch (err) {
      // If Maps API not configured, allow order anyway
      addrValidated = true;
      statusEl.innerHTML = '<i class="fas fa-check-circle text-yellow-500"></i>';
      msgEl.textContent  = '⚠ Không thể xác thực địa chỉ (Maps API chưa được cấu hình).';
      msgEl.className    = 'text-xs mt-1 text-yellow-500';
      msgEl.classList.remove('hidden');
    }
  }, 800);
}

// ============================================================
// PLACE ORDER
// ============================================================
async function placeOrder() {
  const name    = document.getElementById('order-name')?.value.trim();
  const phone   = document.getElementById('order-phone')?.value.trim();
  const address = document.getElementById('order-address')?.value.trim();
  const note    = document.getElementById('order-note')?.value.trim();

  if (!name || !phone || !address) {
    toast.error('Thiếu thông tin!', 'Vui lòng điền đầy đủ thông tin.');
    return;
  }

  if (!addrValidated && GOOGLE_MAPS_API_KEY !== 'YOUR_GOOGLE_MAPS_API_KEY') {
    toast.error('Địa chỉ không hợp lệ!', 'Vui lòng nhập địa chỉ hợp lệ.');
    return;
  }

  const btn = document.getElementById('place-order-btn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Đang xử lý...';
  }

  try {
    const user  = auth.currentUser;
    const total = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const now   = getGMT7Time();

    // Save order to Firestore
    await db.collection('orders').add({
      userId:    user ? user.uid : null,
      email:     user ? user.email : '',
      name, phone, address, note,
      items:     cart.map(i => ({
        name: i.name,
        size: i.size,
        qty:  i.qty,
        unitPrice: i.unitPrice,
        subtotal: i.unitPrice * i.qty,
      })),
      total,
      status:    'pending',
      orderTime: now,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    });

    // Clear cart
    cart = [];
    saveCart();
    closeCheckout();
    toast.success('Đặt hàng thành công! 🎉', `Đơn hàng đã được ghi nhận. Giao trong 30 phút.`);

  } catch (err) {
    console.error(err);
    toast.error('Lỗi đặt hàng!', 'Vui lòng thử lại.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-check-circle"></i> Xác Nhận Đặt Hàng';
    }
  }
}

// ============================================================
// GMT+7 Helper
// ============================================================
function getGMT7Time() {
  const now = new Date();
  const gmt7 = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const pad  = n => String(n).padStart(2, '0');
  return `${gmt7.getUTCFullYear()}-${pad(gmt7.getUTCMonth()+1)}-${pad(gmt7.getUTCDate())} ` +
         `${pad(gmt7.getUTCHours())}:${pad(gmt7.getUTCMinutes())}:${pad(gmt7.getUTCSeconds())} GMT+7`;
}

// Close checkout on overlay click
document.getElementById('checkout-overlay')?.addEventListener('click', function(e) {
  if (e.target === this) closeCheckout();
});

// Init cart badge on load
document.addEventListener('DOMContentLoaded', updateCartBadge);