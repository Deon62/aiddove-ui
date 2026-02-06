/**
 * Vendor dashboard - Sticky sidebar, nav links, main content.
 */

import { attachHeaderListeners } from '../components/page-header.js';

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
  return `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="panel-card space-y-6">
        <h3 class="text-lg font-medium text-text">Today's Redemptions</h3>
        <div>
          <label class="label-text">Total vouchers redeemed today</label>
          <div id="redeemed-display" class="text-3xl font-semibold text-primary py-2">
            ${state.mockRedeemedToday}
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
          <div id="vendor-content">
            ${activeNav === 'overview' ? renderOverviewContent(state) : renderComingSoon()}
          </div>
        </div>
      </main>
    </div>
  `;

  attachHeaderListeners(state, onStateChange);

  VENDOR_NAV.forEach((item) => {
    document.querySelector(`[data-vendor-nav="${item.id}"]`)?.addEventListener('click', () => {
      state.vendorNav = item.id;
      onStateChange?.();
    });
  });

  if (activeNav === 'overview') {
    document.getElementById('confirm-redemption-btn')?.addEventListener('click', () => {
      console.log('Confirm redemption (mock)');
      alert('Mock: Redemption confirmed.');
    });
  }
}
