// ============================================================
// TOAST NOTIFICATION SYSTEM – HomeSer
// Xuất hiện giữa màn hình, glass effect, có icon đẹp
// ============================================================

/**
 * Hiển thị toast notification
 * @param {string} type  - 'success' | 'error' | 'warning' | 'info'
 * @param {string} title - Tiêu đề
 * @param {string} msg   - Nội dung (tuỳ chọn)
 */
function showToast(type = 'info', title = '', msg = '') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = {
    success: '<i class="fas fa-check"></i>',
    error:   '<i class="fas fa-times"></i>',
    warning: '<i class="fas fa-exclamation"></i>',
    info:    '<i class="fas fa-utensils"></i>',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type} relative`;
  toast.innerHTML = `
    <div class="toast-icon">${icons[type] || icons.info}</div>
    <div class="flex-1">
      <div class="toast-title">${title}</div>
      ${msg ? `<div class="toast-msg">${msg}</div>` : ''}
    </div>
    <button onclick="this.closest('.toast').remove()" class="text-gray-500 hover:text-white transition-colors ml-2 flex-shrink-0">
      <i class="fas fa-times text-xs"></i>
    </button>
    <div class="toast-progress"></div>
  `;

  container.prepend(toast);

  // Auto remove sau 3 giây
  const timeout = setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  }, 3000);

  // Cancel auto-remove khi hover
  toast.addEventListener('mouseenter', () => clearTimeout(timeout));
  toast.addEventListener('mouseleave', () => {
    const t = setTimeout(() => {
      toast.classList.add('hiding');
      setTimeout(() => toast.remove(), 300);
    }, 1500);
  });
}

// Shortcut helpers
const toast = {
  success: (title, msg) => showToast('success', title, msg),
  error:   (title, msg) => showToast('error',   title, msg),
  warning: (title, msg) => showToast('warning', title, msg),
  info:    (title, msg) => showToast('info',    title, msg),
};