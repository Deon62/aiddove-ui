/**
 * Persist AidDive state to localStorage.
 * Survives page refresh and tab close.
 */

const PREFIX = 'aidDive_';

export function loadState() {
  try {
    const beneficiaryAddress = localStorage.getItem(PREFIX + 'beneficiaryAddress');
    const vendorAddress = localStorage.getItem(PREFIX + 'vendorAddress');
    const mintsRaw = localStorage.getItem(PREFIX + 'mints');
    const redemptionsRaw = localStorage.getItem(PREFIX + 'redemptions');

    const mints = mintsRaw ? JSON.parse(mintsRaw) : {};
    const redemptions = redemptionsRaw ? JSON.parse(redemptionsRaw) : [];

    return {
      beneficiaryAddress: beneficiaryAddress || null,
      vendorAddress: vendorAddress || null,
      mints,
      redemptions,
    };
  } catch (err) {
    console.warn('Failed to load state:', err);
    return { beneficiaryAddress: null, vendorAddress: null, mints: {}, redemptions: [] };
  }
}

export function saveBeneficiaryAddress(address) {
  if (address) localStorage.setItem(PREFIX + 'beneficiaryAddress', address);
  else localStorage.removeItem(PREFIX + 'beneficiaryAddress');
}

export function saveVendorAddress(address) {
  if (address) localStorage.setItem(PREFIX + 'vendorAddress', address);
  else localStorage.removeItem(PREFIX + 'vendorAddress');
}

export function addMint(beneficiaryAddress, amount) {
  const { mints } = loadState();
  const current = (mints[beneficiaryAddress] || 0) + Number(amount);
  mints[beneficiaryAddress] = current;
  localStorage.setItem(PREFIX + 'mints', JSON.stringify(mints));
}

export function addRedemption(beneficiaryAddress, vendorAddress, amount) {
  const { redemptions } = loadState();
  redemptions.push({ beneficiaryAddress, vendorAddress, amount, date: new Date().toISOString() });
  localStorage.setItem(PREFIX + 'redemptions', JSON.stringify(redemptions));
}

export function getBalance(beneficiaryAddress) {
  const { mints, redemptions } = loadState();
  const minted = mints[beneficiaryAddress] || 0;
  const redeemed = redemptions
    .filter((r) => r.beneficiaryAddress === beneficiaryAddress)
    .reduce((sum, r) => sum + r.amount, 0);
  return minted - redeemed;
}

export function getRedeemedToday(vendorAddress) {
  if (!vendorAddress) return 0;
  const { redemptions } = loadState();
  const today = new Date().toDateString();
  return redemptions
    .filter((r) => r.vendorAddress === vendorAddress && new Date(r.date).toDateString() === today)
    .reduce((sum, r) => sum + r.amount, 0);
}

export function getApprovedVendors() {
  try {
    const raw = localStorage.getItem(PREFIX + 'approvedVendors');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addApprovedVendor(address) {
  const vendors = getApprovedVendors();
  if (!vendors.includes(address)) {
    vendors.push(address);
    localStorage.setItem(PREFIX + 'approvedVendors', JSON.stringify(vendors));
  }
}
