/**
 * Role selection page - Admin, Beneficiary, or Vendor.
 */

import { navigateTo, ROUTES } from '../router.js';
import rolesImg from '../../assets/roles.svg';

const ROLES = [
  { id: 'admin', label: 'Admin', path: ROUTES.ADMIN, description: 'Mint vouchers and manage vendors' },
  { id: 'beneficiary', label: 'Beneficiary', path: ROUTES.BENEFICIARY, description: 'Receive and redeem vouchers' },
  { id: 'vendor', label: 'Vendor', path: ROUTES.VENDOR, description: 'Accept voucher redemptions' },
];

export function renderRoleSelect() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div class="min-h-screen bg-background flex flex-col lg:flex-row">
      <div class="flex-1 lg:min-h-screen lg:flex lg:items-center lg:justify-center bg-background p-8 lg:p-12">
        <img
          src="${rolesImg}"
          alt="Roles illustration"
          class="w-full max-w-md mx-auto lg:max-w-lg"
        />
      </div>
      <div class="flex-1 flex flex-col justify-center px-6 py-12 lg:py-16 lg:pl-16 lg:pr-24">
        <a href="#/" class="text-primary hover:underline text-sm mb-6 inline-block">Back</a>
        <h1 class="text-2xl sm:text-3xl font-semibold text-text mb-2">
          Continue as
        </h1>
        <p class="text-text/70 mb-10">
          Select your role to access the relevant dashboard
        </p>
        <div class="space-y-4">
          ${ROLES.map(
            (role) => `
            <button
              data-role="${role.id}"
              class="role-card w-full text-left"
            >
              <div class="font-medium text-text text-lg">${role.label}</div>
              <div class="text-sm text-text/70 mt-1">${role.description}</div>
            </button>
          `
          ).join('')}
        </div>
      </div>
    </div>
  `;

  ROLES.forEach((role) => {
    document.querySelector(`[data-role="${role.id}"]`)?.addEventListener('click', () => {
      navigateTo(role.path);
    });
  });
}
