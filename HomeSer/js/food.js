// ============================================================
// FOOD DATA & MENU – HomeSer
// 12 món ăn với hình ảnh thật từ Unsplash
// ============================================================

const FOODS = [
  {
    id: 1, cat: 'pizza',
    name: 'Pizza Hải Sản',
    desc: 'Pizza đế giòn, phủ đầy tôm, mực, nghêu tươi cùng phô mai béo ngậy.',
    detail: 'Pizza đế mỏng giòn kiểu Ý, sốt cà chua tươi, phủ tôm sú, mực ống, nghêu, cá hồi hun khói cùng lớp phô mai mozzarella tan chảy. Nướng trong lò 300°C để đế giòn hoàn hảo.',
    ingredients: '🍕 Đế pizza, sốt cà chua, tôm, mực, nghêu, cá hồi, mozzarella, húng quế',
    price: 129000,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=350&fit=crop',
    rating: 4.8, reviews: 234,
  },
  {
    id: 2, cat: 'pizza',
    name: 'Pizza Phô Mai 4 Loại',
    desc: 'Bốn loại phô mai cao cấp, béo ngậy, kéo sợi không giới hạn.',
    detail: 'Sự kết hợp hoàn hảo giữa Mozzarella, Parmesan, Gorgonzola và Cheddar. Mỗi miếng cắt ra là chuỗi phô mai vàng óng kéo dài không ngừng.',
    ingredients: '🧀 Đế pizza, mozzarella, parmesan, gorgonzola, cheddar, tỏi, dầu olive',
    price: 109000,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=350&fit=crop',
    rating: 4.9, reviews: 312,
  },
  {
    id: 3, cat: 'burger',
    name: 'Burger Bò Wagyu',
    desc: 'Patty bò Wagyu 180g, phô mai cheddar tan chảy, rau tươi, sốt đặc biệt.',
    detail: 'Bánh burger cao cấp với patty bò Wagyu nhập khẩu, nướng than hoa vừa chín tới. Kết hợp phô mai cheddar Mỹ, rau xà lách tươi, cà chua, dưa leo, và sốt HomeSer độc quyền.',
    ingredients: '🍔 Bò Wagyu, phô mai cheddar, xà lách, cà chua, dưa leo, sốt đặc biệt, bánh brioche',
    price: 99000,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=350&fit=crop',
    rating: 4.7, reviews: 189,
  },
  {
    id: 4, cat: 'snack',
    name: 'Gà Rán Crispy',
    desc: 'Gà rán vàng giòn, cay nhẹ, ăn kèm sốt mù tạt hoặc sốt BBQ.',
    detail: 'Ức gà tươi được tẩm ướp gia vị 24h, phủ lớp bột giòn rụm đặc biệt. Chiên ngập dầu ở 175°C cho lớp da vàng giòn hoàn hảo. Ăn kèm khoai tây và cole slaw.',
    ingredients: '🍗 Ức gà, bột chiên giòn, gia vị bí mật, khoai tây chiên, cole slaw',
    price: 79000,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&h=350&fit=crop',
    rating: 4.6, reviews: 456,
  },
  {
    id: 5, cat: 'rice',
    name: 'Cơm Gà Xối Mỡ',
    desc: 'Cơm trắng dẻo, gà vàng giòn xối mỡ, nước mắm gừng chua ngọt.',
    detail: 'Gà ta thả vườn luộc chín tới, da vàng bóng mượt. Xối mỡ sôi nóng tạo lớp da giòn rụm. Ăn kèm cơm trắng dẻo, dưa chua và nước mắm gừng pha chế bí truyền.',
    ingredients: '🍚 Gà ta, cơm tấm, dưa cải, hành phi, nước mắm, gừng, ớt',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&h=350&fit=crop',
    rating: 4.8, reviews: 521,
  },
  {
    id: 6, cat: 'noodle',
    name: 'Mì Ý Sốt Bò Bằm',
    desc: 'Spaghetti mềm vừa, sốt bolognese bò bằm đậm đà, phô mai bào.',
    detail: 'Spaghetti số 5 nấu al dente, sốt bolognese từ bò Úc bằm nhuyễn, cà chua hầm 2 tiếng với thảo mộc Ý. Rắc parmesan bào và lá húng tươi trước khi phục vụ.',
    ingredients: '🍝 Spaghetti, bò Úc, cà chua, hành tây, tỏi, basil, parmesan, wine đỏ',
    price: 89000,
    image: 'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=500&h=350&fit=crop',
    rating: 4.5, reviews: 178,
  },
  {
    id: 7, cat: 'drink',
    name: 'Trà Sữa Trân Châu',
    desc: 'Trà sữa Đài Loan chính gốc, trân châu đen mềm dẻo, ngọt vừa.',
    detail: 'Trà Assam đậm hương, pha cùng sữa tươi Anchor béo ngậy. Trân châu đen tự nấu, mềm dẻo đúng vị. Có thể điều chỉnh độ ngọt và đá theo sở thích.',
    ingredients: '🧋 Trà Assam, sữa tươi Anchor, trân châu đen, đường đen, đá',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=350&fit=crop',
    rating: 4.7, reviews: 634,
  },
  {
    id: 8, cat: 'snack',
    name: 'Khoai Tây Chiên Vàng',
    desc: 'Khoai tây cắt sợi to, chiên giòn ngoài mềm trong, rắc muối biển.',
    detail: 'Khoai tây Đà Lạt tươi, cắt sợi dày 1cm, chiên 2 lần để đạt độ giòn hoàn hảo. Rắc muối biển Pháp, phục vụ kèm tương cà và sốt mayonnaise Nhật.',
    ingredients: '🍟 Khoai tây Đà Lạt, dầu chiên, muối biển, tương cà, mayo',
    price: 39000,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&h=350&fit=crop',
    rating: 4.4, reviews: 823,
  },
  {
    id: 9, cat: 'rice',
    name: 'Bánh Mì Đặc Biệt',
    desc: 'Bánh mì giòn Sài Gòn, nhân thịt nướng, pate, dưa leo, ngò rí.',
    detail: 'Bánh mì Sài Gòn đặc trưng, vỏ giòn tan ruột mềm. Nhân gồm thịt heo nướng sả ớt, pate gan mịn, chả lụa, dưa leo, cà rốt ngâm chua, ngò rí và tương hoisin.',
    ingredients: '🥖 Bánh mì, thịt nướng, pate, chả lụa, dưa leo, cà rốt, ngò rí, ớt',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&h=350&fit=crop',
    rating: 4.9, reviews: 1024,
  },
  {
    id: 10, cat: 'noodle',
    name: 'Bún Bò Huế',
    desc: 'Bún bò Huế chuẩn vị, nước dùng đỏ đậm, chả cua, huyết heo.',
    detail: 'Nước dùng hầm bò xương 8 tiếng, nêm mắm ruốc Huế, sả ớt, tạo màu đỏ đẹp tự nhiên. Topping gồm bắp bò, chả Huế, huyết heo, giò heo. Ăn kèm rau sống Huế.',
    ingredients: '🍜 Bún, bắp bò, chả Huế, giò heo, huyết, mắm ruốc, sả, ớt',
    price: 69000,
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=500&h=350&fit=crop',
    rating: 4.8, reviews: 387,
  },
  {
    id: 11, cat: 'noodle',
    name: 'Phở Bò Đặc Biệt',
    desc: 'Phở Hà Nội truyền thống, nước dùng thanh ngọt, thịt bò tươi mềm.',
    detail: 'Nước dùng phở hầm xương bò ống 12 tiếng cùng quế, hồi, thảo quả. Bánh phở tươi trần qua nước sôi. Topping gồm tái, chín, gân, gầu. Thêm hành trần và ngò gai.',
    ingredients: '🍜 Bánh phở, xương bò, thịt bò tái, gầu, gân, hành, gừng, quế, hồi',
    price: 75000,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=350&fit=crop',
    rating: 4.9, reviews: 892,
  },
  {
    id: 12, cat: 'rice',
    name: 'Cơm Tấm Sườn Bì',
    desc: 'Cơm tấm Sài Gòn chuẩn vị, sườn nướng thơm, bì giòn, chả trứng.',
    detail: 'Gạo tấm Sài Gòn vo kỹ nấu dẻo vừa. Sườn heo tẩm sả ớt nướng than hoa thơm lừng. Bì heo thái sợi trộn thính. Chả trứng hấp mịn. Nước mắm pha ngọt chua đặc trưng.',
    ingredients: '🍚 Cơm tấm, sườn bì, chả trứng, dưa cải, hành phi, nước mắm đặc biệt',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&h=350&fit=crop',
    rating: 4.8, reviews: 743,
  },
];

// ============================================================
// RENDER FOOD GRID
// ============================================================
function renderFoodGrid(foods = FOODS) {
  const grid = document.getElementById('food-grid');
  if (!grid) return;

  if (foods.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-20 text-gray-500">
        <i class="fas fa-search text-4xl mb-4 block"></i>
        <p>Không tìm thấy món ăn phù hợp.</p>
      </div>`;
    return;
  }

  grid.innerHTML = foods.map((food, i) => `
    <div class="food-card"
         data-aos="fade-up"
         data-aos-delay="${(i % 4) * 80}"
         onclick="openFoodModal(${food.id})">
      <div class="overflow-hidden relative">
        <img src="${food.image}"
             alt="${food.name}"
             class="food-card-img"
             loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=350&fit=crop'" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      </div>
      <div class="food-card-body relative z-10">
        <div class="food-card-name">${food.name}</div>
        <div class="food-card-desc">${food.desc}</div>
        <div class="food-card-footer">
          <div>
            <div class="food-price">${formatPrice(food.price)}</div>
            <div class="food-stars mt-0.5">
              ${renderStars(food.rating)}
              <span class="text-gray-500 text-xs ml-1">(${food.reviews})</span>
            </div>
          </div>
          <button class="food-add-btn" onclick="event.stopPropagation(); quickAdd(${food.id})">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Refresh AOS
  if (window.AOS) AOS.refresh();
}

// Render star rating
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// Format price VND
function formatPrice(price) {
  return price.toLocaleString('vi-VN') + '₫';
}

// ============================================================
// CATEGORY FILTER
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  renderFoodGrid();

  // Category buttons
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      const filtered = cat === 'all' ? FOODS : FOODS.filter(f => f.cat === cat);
      renderFoodGrid(filtered);
    });
  });
});

// ============================================================
// FOOD MODAL
// ============================================================
let currentFood = null;
let currentSize = 'S';
let currentQty = 1;

function openFoodModal(foodId) {
  currentFood = FOODS.find(f => f.id === foodId);
  if (!currentFood) return;

  currentSize = 'S';
  currentQty = 1;

  // Populate modal
  document.getElementById('modal-img').src = currentFood.image;
  document.getElementById('modal-img').alt = currentFood.name;
  document.getElementById('modal-name').textContent = currentFood.name;
  document.getElementById('modal-badge').textContent = getCatLabel(currentFood.cat);
  document.getElementById('modal-desc').textContent = currentFood.detail;
  document.getElementById('modal-ingredients').textContent = currentFood.ingredients;
  document.getElementById('modal-qty').textContent = '1';
  document.getElementById('modal-rating').innerHTML = renderStars(currentFood.rating);

  updateModalPrice();
  resetSizeButtons();

  // Show modal
  const overlay = document.getElementById('food-modal-overlay');
  const modal   = document.getElementById('food-modal');
  overlay.style.display = 'flex';
  setTimeout(() => {
    modal.style.opacity = '1';
    modal.style.transform = 'scale(1)';
  }, 10);

  document.body.style.overflow = 'hidden';
}

function closeFoodModal() {
  const overlay = document.getElementById('food-modal-overlay');
  const modal   = document.getElementById('food-modal');
  modal.style.opacity = '0';
  modal.style.transform = 'scale(0.95)';
  setTimeout(() => {
    overlay.style.display = 'none';
    document.body.style.overflow = '';
  }, 300);
}

function selectSize(size) {
  currentSize = size;
  resetSizeButtons();
  document.querySelector(`.size-btn[data-size="${size}"]`).classList.add('active');
  updateModalPrice();
}

function resetSizeButtons() {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.size-btn[data-size="${currentSize}"]`)?.classList.add('active');
}

function changeModalQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById('modal-qty').textContent = currentQty;
  updateModalPrice();
}

function updateModalPrice() {
  if (!currentFood) return;
  const mult = currentSize === 'S' ? 1 : currentSize === 'M' ? 1.2 : 1.4;
  const total = Math.round(currentFood.price * mult) * currentQty;
  document.getElementById('modal-total-price').textContent = formatPrice(total);
}

function addModalToCart() {
  if (!currentFood) return;
  const mult = currentSize === 'S' ? 1 : currentSize === 'M' ? 1.2 : 1.4;
  const unitPrice = Math.round(currentFood.price * mult);
  addToCart({ ...currentFood, size: currentSize, unitPrice }, currentQty);
  closeFoodModal();
}

// Quick add from card (S size, qty 1)
function quickAdd(foodId) {
  const food = FOODS.find(f => f.id === foodId);
  if (!food) return;
  addToCart({ ...food, size: 'S', unitPrice: food.price }, 1);
}

function getCatLabel(cat) {
  const labels = { pizza:'Pizza', burger:'Burger', rice:'Cơm', noodle:'Bún Phở', drink:'Đồ Uống', snack:'Ăn Vặt' };
  return labels[cat] || cat;
}

// Close modal on overlay click
document.getElementById('food-modal-overlay')?.addEventListener('click', function(e) {
  if (e.target === this) closeFoodModal();
});