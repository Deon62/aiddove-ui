/**
 * Create a new Stellar testnet wallet and fund it via Friendbot.
 * Used for beneficiaries and vendors (admin uses Freighter).
 */

import { Keypair } from '@stellar/stellar-sdk';

const FRIENDBOT_URL = 'https://friendbot.stellar.org';

/**
 * Generate a new keypair and fund it with Friendbot (Stellar testnet).
 * @returns {Promise<{address: string, secret: string}>} Public address and secret key
 */
export async function createAndFundWallet() {
  const keypair = Keypair.random();
  const address = keypair.publicKey();
  const secret = keypair.secret();

  const res = await fetch(`${FRIENDBOT_URL}/?addr=${address}`);
  if (!res.ok) {
    throw new Error('Friendbot funding failed. Try again.');
  }

  return { address, secret };
}
