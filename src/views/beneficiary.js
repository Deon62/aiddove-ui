/**
 * Beneficiary dashboard - Sticky sidebar, nav links, main content.
 */

import { attachHeaderListeners } from '../components/page-header.js';

const MOCK_VENDORS = ['GABC...VENDOR1', 'GDEF...VENDOR2', 'GHIJ...VENDOR3'];

const BENEFICIARY_NAV = [
  { id: 'overview', label: 'Overview', comingSoon: false },
  { id: 'redeem', label: 'Redeem', comingSoon: true },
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
      <div class="panel-card-secondary space-y-6">
        <h3 class="text-lg font-medium text-text">Voucher Balance</h3>
        <div>
          <label class="label-text">Your balance</label>
          <div id="balance-display" class="text-3xl font-semibold text-primary py-2">
            ${state.mockBalance}
          </div>
          <p class="text-text/50 text-sm mt-1">Available vouchers to redeem</p>
        </div>
      </div>

      <div class="panel-card-secondary space-y-6">
        <h3 class="text-lg font-medium text-text">Redeem Vouchers</h3>
        <div>
          <label class="label-text" for="vendor-select">Approved vendor</label>
          <select id="vendor-select" class="input-field">
            <option value="">Select vendor</option>
            ${MOCK_VENDORS.map((v) => `<option value="${v}">${v}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="label-text" for="redeem-amount">Redeem amount</label>
          <input
            id="redeem-amount"
            type="number"
            class="input-field"
            placeholder="10"
            min="1"
          />
        </div>
        <button id="redeem-btn" class="btn-outline-secondary">Redeem Vouchers</button>
      </div>
    </div>
  `;
}

export function renderBeneficiary(state, onStateChange) {
  const app = document.getElementById('app');
  if (!app) return;

  const activeNav = state.beneficiaryNav || 'overview';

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
            ${BENEFICIARY_NAV.map(
              (item) => `
              <li>
                <button
                  data-beneficiary-nav="${item.id}"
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
          <div id="beneficiary-content">
            ${activeNav === 'overview' ? renderOverviewContent(state) : renderComingSoon()}
          </div>
        </div>
      </main>
    </div>
  `;

  attachHeaderListeners(state, onStateChange);

  BENEFICIARY_NAV.forEach((item) => {
    document.querySelector(`[data-beneficiary-nav="${item.id}"]`)?.addEventListener('click', () => {
      state.beneficiaryNav = item.id;
      onStateChange?.();
    });
  });

  if (activeNav === 'overview') {
    document.getElementById('redeem-btn')?.addEventListener('click', () => {
      const vendor = document.getElementById('vendor-select')?.value;
      const amount = parseInt(document.getElementById('redeem-amount')?.value, 10);
      if (!vendor || !amount || amount < 1) {
        alert('Please select a vendor and enter a valid amount.');
        return;
      }
      if (amount > state.mockBalance) {
        alert('Insufficient balance.');
        return;
      }
      state.mockBalance -= amount;
      document.getElementById('balance-display').textContent = state.mockBalance;
      document.getElementById('redeem-amount').value = '';
      console.log('Redeem (mock):', { vendor, amount });
      alert(`Mock: Redeemed ${amount} vouchers at ${vendor}`);
    });
  }
}
