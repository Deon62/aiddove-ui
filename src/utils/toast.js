/**
 * Toast notifications - custom success/error messages.
 * Replaces system alerts with styled, non-blocking toasts.
 */

const TOAST_DURATION = 4000;

function ensureContainer() {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm';
    document.body.appendChild(container);
  }
  return container;
}

/**
 * Show a toast notification.
 * @param {string} message - Message to display
 * @param {'success'|'error'|'info'} type - Toast type (affects styling)
 */
export function showToast(message, type = 'info') {
  const container = ensureContainer();
  const toast = document.createElement('div');
  toast.className = `toast toast-${type} px-4 py-3 rounded-lg border-2 shadow-lg animate-toast-in`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 300);
  }, TOAST_DURATION);
}
