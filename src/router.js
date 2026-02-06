/**
 * Hash-based client-side router.
 * Maps URL hash to page views for a professional, expandable structure.
 */

export const ROUTES = {
  LANDING: '/',
  ROLE_SELECT: '/role',
  ADMIN: '/admin',
  BENEFICIARY: '/beneficiary',
  VENDOR: '/vendor',
};

/**
 * Get current route from window.location.hash.
 * @returns {string} Current route path
 */
export function getCurrentRoute() {
  const hash = window.location.hash.slice(1) || '/';
  const path = hash.startsWith('/') ? hash : `/${hash}`;
  return path === '' ? ROUTES.LANDING : path;
}

/**
 * Navigate to a route by updating the hash.
 * @param {string} path - Route path (e.g. ROUTES.ADMIN)
 */
export function navigateTo(path) {
  window.location.hash = path === ROUTES.LANDING ? '' : path;
}

/**
 * Initialize the router. Calls the appropriate render function when hash changes.
 * @param {Object} handlers - Map of route path -> render function
 */
export function initRouter(handlers) {
  function handleRoute() {
    const route = getCurrentRoute();
    const handler = handlers[route] || handlers[ROUTES.LANDING];
    if (handler) handler();
  }

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}
