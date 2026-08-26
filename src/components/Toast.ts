export function showToast(message: string, icon = 'check_circle') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className =
    'animate-toast flex items-center gap-3 bg-[#1a1a1a] text-[#fef8f3] px-5 py-3.5 rounded-full shadow-2xl border border-white/10 text-sm font-medium tracking-wide';
  toast.innerHTML = `
    <span class="material-symbols-outlined text-[#f4c2c2] text-lg">${icon}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-8px) scale(0.96)';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}
