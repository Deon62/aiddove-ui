/**
 * AidDive - Humanitarian aid voucher system on Stellar.
 * Connects via Freighter wallet. Role-based dashboards.
 */

import './styles.css';
import { initRouter, ROUTES } from './router.js';
import { renderLanding } from './views/landing.js';
import { renderRoleSelect } from './views/role-select.js';
import { renderAdmin } from './views/admin.js';
import { renderBeneficiary } from './views/beneficiary.js';
import { renderVendor } from './views/vendor.js';

// =============================================================================
// App State (shared across role pages)
// =============================================================================

const state = {
  connectedAddress: null,
  mockBalance: 42,
  mockRedeemedToday: 127,
};

// =============================================================================
// Router
// =============================================================================

function rerenderCurrentPage() {
  const route = window.location.hash.slice(1) || '/';
  const path = route.startsWith('/') ? route : `/${route}`;

  if (path === ROUTES.ADMIN) renderAdmin(state, rerenderCurrentPage);
  else if (path === ROUTES.BENEFICIARY) renderBeneficiary(state, rerenderCurrentPage);
  else if (path === ROUTES.VENDOR) renderVendor(state, rerenderCurrentPage);
}

initRouter({
  [ROUTES.LANDING]: renderLanding,
  [ROUTES.ROLE_SELECT]: renderRoleSelect,
  [ROUTES.ADMIN]: () => renderAdmin(state, rerenderCurrentPage),
  [ROUTES.BENEFICIARY]: () => renderBeneficiary(state, rerenderCurrentPage),
  [ROUTES.VENDOR]: () => renderVendor(state, rerenderCurrentPage),
});
