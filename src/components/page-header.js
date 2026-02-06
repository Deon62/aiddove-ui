/**
 * Shared page header for role dashboards.
 * Wallet status, connect button, and back navigation.
 */

import { isConnected, requestAccess } from '@stellar/freighter-api';
import { navigateTo, ROUTES } from '../router.js';
import { showToast } from '../utils/toast.js';

function shortenAddress(address) {
  if (!address || address.length < 12) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export async function checkFreighterInstalled() {
  try {
    const result = await isConnected();
    return result?.isConnected === true;
  } catch (err) {
    console.warn('Freighter check failed:', err);
    return false;
  }
}

export async function connectWallet() {
  try {
    const result = await requestAccess();
    if (result?.error) {
      console.error('Freighter requestAccess error:', result.error);
      return null;
    }
    return result?.address ?? null;
  } catch (err) {
    console.error('Freighter connect failed:', err);
    return null;
  }
}

/**
 * Render the shared header HTML.
 * @param {Object} state - App state with connectedAddress
 * @returns {string} HTML string
 */
export function renderPageHeader(state) {
  const walletStatus = state.connectedAddress
    ? `Connected: ${shortenAddress(state.connectedAddress)}`
    : 'Wallet not connected. Install Freighter to connect.';

  return `
    <header class="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div class="flex items-center gap-4">
        <a href="#/role" class="text-primary hover:underline text-sm">Back</a>
        <span class="text-text/50">|</span>
        <a href="#/" class="text-primary hover:underline text-sm">AidDive</a>
      </div>
      <div class="flex items-center gap-4">
        <span id="wallet-status" class="text-sm text-text/80">${walletStatus}</span>
        <button id="connect-btn" class="btn-outline">
          ${state.connectedAddress ? 'Disconnect' : 'Connect Wallet'}
        </button>
      </div>
    </header>
  `;
}

/**
 * Attach Freighter wallet listeners (admin only).
 * @param {Object} state - App state (mutated on connect/disconnect)
 * @param {Function} onStateChange - Callback when state changes (e.g. re-render)
 */
export function attachAdminWalletListeners(state, onStateChange) {
  const connectBtn = document.getElementById('connect-btn');
  const statusEl = document.getElementById('wallet-status');

  connectBtn?.addEventListener('click', async () => {
    if (state.connectedAddress) {
      state.connectedAddress = null;
      onStateChange?.();
      return;
    }
    const installed = await checkFreighterInstalled();
    if (!installed) {
      showToast('Freighter wallet extension is not installed. Install it to connect.', 'error');
      return;
    }
    const address = await connectWallet();
    if (address) {
      state.connectedAddress = address;
      showToast('Wallet connected successfully.', 'success');
      onStateChange?.();
    } else {
      showToast('Could not connect. User may have cancelled or Freighter is unavailable.', 'error');
    }
  });
}

/**
 * Attach Create Wallet listeners (beneficiary/vendor).
 * Generates keypair, funds via Friendbot, shows address with copy.
 * @param {Object} state - App state with beneficiaryAddress or vendorAddress
 * @param {string} addressKey - Key in state for the address (e.g. 'beneficiaryAddress')
 * @param {Function} onStateChange - Callback when state changes
 */
export function attachCreateWalletListeners(state, addressKey, onStateChange) {
  const createBtn = document.getElementById('create-wallet-btn');
  const copyBtn = document.getElementById('copy-address-btn');

  createBtn?.addEventListener('click', async () => {
    createBtn.disabled = true;
    createBtn.textContent = 'Creating...';
    try {
      const { createAndFundWallet } = await import('../utils/create-wallet.js');
      const { saveBeneficiaryAddress, saveVendorAddress } = await import('../utils/storage.js');
      const { address } = await createAndFundWallet();
      state[addressKey] = address;
      if (addressKey === 'beneficiaryAddress') saveBeneficiaryAddress(address);
      else if (addressKey === 'vendorAddress') saveVendorAddress(address);
      showToast('Wallet created and funded successfully.', 'success');
      onStateChange?.();
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Failed to create wallet. Try again.', 'error');
    } finally {
      createBtn.disabled = false;
      createBtn.textContent = 'Create Wallet';
    }
  });

  copyBtn?.addEventListener('click', () => {
    const address = state[addressKey];
    if (!address) return;
    navigator.clipboard.writeText(address).then(() => {
      copyBtn.textContent = 'Copied';
      setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1500);
    });
  });
}
