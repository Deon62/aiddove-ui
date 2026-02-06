/**
 * Admin dashboard - Sticky sidebar, nav links, main content.
 */

import { attachAdminWalletListeners } from '../components/page-header.js';
import { addMint, addApprovedVendor } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';

const ADMIN_NAV = [
  { id: 'overview', label: 'Overview', comingSoon: false },
  { id: 'mint', label: 'Mint Vouchers', comingSoon: true },
  { id: 'vendors', label: 'Vendors', comingSoon: true },
  { id: 'settings', label: 'Settings', comingSoon: true },
];

function renderComingSoon() {
  return `
    <div class="flex flex-col items-center justify-center py-24 px-6">
      <p class="text-text/70 text-lg mb-2">Coming soon</p>
      <p class="text-text/50 text-sm">This section is under development.</p>
    </div>
  `;
}

function renderOverviewContent() {
  return `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="panel-card space-y-6">
          <h3 class="text-lg font-medium text-text">Mint Vouchers</h3>
          <div>
            <label class="label-text" for="beneficiary-address">Beneficiary address</label>
            <input
              id="beneficiary-address"
              type="text"
              class="input-field"
              placeholder="G..."
            />
          </div>
          <div>
            <label class="label-text" for="mint-amount">Voucher amount</label>
            <input
              id="mint-amount"
              type="number"
              class="input-field"
              placeholder="100"
              min="1"
            />
          </div>
          <button id="mint-btn" class="btn-outline">Mint Vouchers</button>
        </div>

        <div class="panel-card space-y-6">
          <h3 class="text-lg font-medium text-text">Approve Vendor</h3>
          <div>
            <label class="label-text" for="vendor-address">Vendor address</label>
            <input
              id="vendor-address"
              type="text"
              class="input-field"
              placeholder="G..."
            />
          </div>
          <button id="approve-vendor-btn" class="btn-outline">Approve Vendor</button>
        </div>
      </div>
  `;
}

export function renderAdmin(state, onStateChange) {
  const app = document.getElementById('app');
  if (!app) return;

  const activeNav = state.adminNav || 'overview';

  app.innerHTML = `
    <div class="min-h-screen flex">
      <aside class="sidebar-panel w-56 lg:w-64 shrink-0 sticky top-0 h-screen flex flex-col border-r border-primary/20">
        <div class="p-6 border-b border-primary/10">
          <a href="#/role" class="text-primary hover:underline text-sm">Back</a>
          <span class="text-text/50 mx-2">|</span>
          <a href="#/" class="text-primary hover:underline text-sm">AidDive</a>
        </div>
        <nav class="p-4 flex-1">
          <ul class="space-y-1">
            ${ADMIN_NAV.map(
              (item) => `
              <li>
                <button
                  data-admin-nav="${item.id}"
                  class="admin-nav-link w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors
                    ${activeNav === item.id ? 'bg-primary/10 text-primary border border-primary/30' : 'text-text/80 hover:bg-primary/5 hover:text-text'}
                    ${item.comingSoon ? 'opacity-75' : ''}"
                >
                  ${item.label}
                  ${item.comingSoon ? ' <span class="text-xs text-text/50">(soon)</span>' : ''}
                </button>
              </li>
            `
            ).join('')}
          </ul>
        </nav>
      </aside>

      <main class="flex-1 min-h-screen bg-background flex flex-col">
        <header class="sticky top-0 z-10 bg-background border-b border-primary/10 px-6 py-4 flex justify-end">
          <div class="flex items-center gap-4">
            <span id="wallet-status" class="text-sm text-text/80">
              ${state.connectedAddress ? `Connected: ${state.connectedAddress.slice(0, 6)}...${state.connectedAddress.slice(-4)}` : 'Wallet not connected. Install Freighter to connect.'}
            </span>
            <button id="connect-btn" class="btn-outline">
              ${state.connectedAddress ? 'Disconnect' : 'Connect Wallet'}
            </button>
          </div>
        </header>

        <div class="flex-1 p-6 lg:p-10 w-full">
          <div id="admin-content">
            ${activeNav === 'overview' ? renderOverviewContent() : renderComingSoon()}
          </div>
        </div>
      </main>
    </div>
  `;

  attachAdminWalletListeners(state, onStateChange);

  ADMIN_NAV.forEach((item) => {
    document.querySelector(`[data-admin-nav="${item.id}"]`)?.addEventListener('click', () => {
      state.adminNav = item.id;
      onStateChange?.();
    });
  });

  if (activeNav === 'overview') {
    document.getElementById('mint-btn')?.addEventListener('click', () => {
      const beneficiary = document.getElementById('beneficiary-address')?.value?.trim();
      const amount = document.getElementById('mint-amount')?.value;
      if (!beneficiary || !amount) {
        showToast('Please enter beneficiary address and amount.', 'error');
        return;
      }
      addMint(beneficiary, amount);
      document.getElementById('mint-amount').value = '';
      showToast(`Minted ${amount} vouchers successfully.`, 'success');
    });

    document.getElementById('approve-vendor-btn')?.addEventListener('click', () => {
      const vendor = document.getElementById('vendor-address')?.value?.trim();
      if (!vendor) {
        showToast('Please enter vendor address.', 'error');
        return;
      }
      addApprovedVendor(vendor);
      document.getElementById('vendor-address').value = '';
      showToast('Vendor approved successfully.', 'success');
    });
  }
}
