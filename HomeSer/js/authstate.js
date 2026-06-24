// ============================================================
// AUTH STATE – HomeSer
// Theo dõi trạng thái đăng nhập, cập nhật UI
// ============================================================

auth.onAuthStateChanged(user => {
  const authArea = document.getElementById('auth-area');
  if (!authArea) return;

  if (user) {
    // Đã đăng nhập: hiển thị avatar + tên + logout
    const name = user.displayName || user.email.split('@')[0];
    authArea.innerHTML = `
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-danger flex items-center justify-center text-sm font-bold text-white">
          ${name.charAt(0).toUpperCase()}
        </div>
        <span class="hidden md:block text-sm font-semibold text-white max-w-[100px] truncate">${name}</span>
        <button onclick="signOut()" class="text-xs text-gray-400 hover:text-red-400 transition-colors ml-1 hidden md:block">
          <i class="fas fa-sign-out-alt"></i>
        </button>
      </div>
    `;
  } else {
    // Chưa đăng nhập: hiển thị nút đăng nhập
    authArea.innerHTML = `
      <a href="pages/login.html" class="btn-primary hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold">
        <i class="fas fa-user"></i> Đăng Nhập
      </a>
    `;
  }
});

// Đăng xuất
function signOut() {
  auth.signOut().then(() => {
    toast.info('Đã đăng xuất', 'Hẹn gặp lại bạn!');
  });
}

// ============================================================
// CONTACT FORM SUBMIT
// ============================================================
async function submitContact(e) {
  e.preventDefault();

  const name    = document.getElementById('ct-name')?.value.trim();
  const email   = document.getElementById('ct-email')?.value.trim();
  const phone   = document.getElementById('ct-phone')?.value.trim();
  const message = document.getElementById('ct-message')?.value.trim();

  if (!name || !email || !message) {
    toast.error('Thiếu thông tin!', 'Vui lòng điền đầy đủ.');
    return;
  }

  // Basic email validate
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    toast.error('Email không hợp lệ!');
    return;
  }

  const btn = e.target.querySelector('button[type=submit]');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Đang gửi...';
  }

  try {
    await db.collection('contacts').add({
      name, email, phone, message,
      sentAt: getGMT7Time(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    });

    toast.success('Gửi thành công! 🎉', 'Chúng tôi sẽ liên hệ lại trong 24h.');
    e.target.reset();
  } catch (err) {
    console.error(err);
    toast.error('Lỗi!', 'Không thể gửi tin nhắn. Thử lại sau.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Gửi Tin Nhắn';
    }
  }
}

// Fallback getGMT7Time if cart.js not loaded (e.g. other pages)
if (typeof getGMT7Time === 'undefined') {
  function getGMT7Time() {
    const now  = new Date();
    const gmt7 = new Date(now.getTime() + 7 * 60 * 60 * 1000);
    const pad  = n => String(n).padStart(2, '0');
    return `${gmt7.getUTCFullYear()}-${pad(gmt7.getUTCMonth()+1)}-${pad(gmt7.getUTCDate())} ` +
           `${pad(gmt7.getUTCHours())}:${pad(gmt7.getUTCMinutes())}:${pad(gmt7.getUTCSeconds())} GMT+7`;
  }
}