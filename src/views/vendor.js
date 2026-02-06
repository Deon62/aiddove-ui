/**
 * Vendor dashboard - Sticky sidebar, nav links, main content.
 * Uses Create Wallet (Friendbot) instead of Freighter.
 */

import { attachCreateWalletListeners } from '../components/page-header.js';
import { getRedeemedToday } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';

function shortenAddress(address) {
  if (!address || address.length < 12) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

const VENDOR_NAV = [
  { id: 'overview', label: 'Overview', comingSoon: false },
  { id: 'redemptions', label: 'Redemptions', comingSoon: true },
  { id: 'history', label: 'History', comingSoon: true },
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

function renderOverviewContent(state) {
  const redeemedToday = state.vendorAddress ? getRedeemedToday(state.vendorAddress) : 0;
  return `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="panel-card space-y-6">
        <h3 class="text-lg font-medium text-text">Today's Redemptions</h3>
        <div>
          <label class="label-text">Total vouchers redeemed today</label>
          <div id="redeemed-display" class="text-3xl font-semibold text-primary py-2">
            ${redeemedToday}
          </div>
          <p class="text-text/50 text-sm mt-1">Vouchers redeemed at your location</p>
        </div>
      </div>

      <div class="panel-card space-y-6">
        <h3 class="text-lg font-medium text-text">Confirm Redemption</h3>
        <p class="text-text/70 text-sm">Record a voucher redemption after serving a beneficiary.</p>
        <button id="confirm-redemption-btn" class="btn-outline">Confirm Redemption</button>
      </div>
    </div>
  `;
}

export function renderVendor(state, onStateChange) {
  const app = document.getElementById('app');
  if (!app) return;

  const activeNav = state.vendorNav || 'overview';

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
            ${VENDOR_NAV.map(
              (item) => `
              <li>
                <button
                  data-vendor-nav="${item.id}"
                  class="w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors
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
          <div id="vendor-wallet-area" class="flex items-center gap-4">
            ${state.vendorAddress
              ? `
              <span class="text-sm text-text/80 font-mono">${shortenAddress(state.vendorAddress)}</span>
              <button id="copy-address-btn" class="btn-outline text-sm">Copy</button>
              `
              : `
              <button id="create-wallet-btn" class="btn-outline">Create Wallet</button>
              <span class="text-sm text-text/50">Funded with Friendbot (testnet)</span>
              `
            }
          </div>
        </header>

        <div class="flex-1 p-6 lg:p-10 w-full">
          <div id="vendor-content">
            ${activeNav === 'overview' ? renderOverviewContent(state) : renderComingSoon()}
          </div>
        </div>
      </main>
    </div>
  `;

  attachCreateWalletListeners(state, 'vendorAddress', onStateChange);

  VENDOR_NAV.forEach((item) => {
    document.querySelector(`[data-vendor-nav="${item.id}"]`)?.addEventListener('click', () => {
      state.vendorNav = item.id;
      onStateChange?.();
    });
  });

  if (activeNav === 'overview') {
    document.getElementById('confirm-redemption-btn')?.addEventListener('click', () => {
      showToast('Redemption confirmed.', 'success');
    });
  }
}
