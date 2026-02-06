/**
 * Landing page - AidDive hero with image.
 */

import { navigateTo, ROUTES } from '../router.js';
import homeImg from '../../assets/home.jpg';

export function renderLanding() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div class="min-h-screen bg-background flex flex-col lg:flex-row lg:items-center lg:min-h-screen">
      <div class="flex-1 px-6 py-12 lg:py-16 lg:pl-12 lg:pr-16 xl:pl-24">
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-semibold text-text tracking-tight mb-6">
          Welcome to AidDive
        </h1>
        <p class="text-xl sm:text-2xl text-text/80 font-medium mb-4">
          We aim to put more than 1 million smiles on faces by 2030.
        </p>
        <p class="text-text/70 text-lg mb-10 max-w-lg">
          One voucher at a time, one community at a time. Humanitarian aid meets blockchain transparency.
        </p>
        <button id="landing-cta" class="btn-outline px-8 py-3 text-lg">
          Continue
        </button>
      </div>
      <div class="flex-1 lg:min-h-screen lg:flex lg:items-center lg:justify-end">
        <img
          src="${homeImg}"
          alt="Community members sharing joy"
          class="w-full h-64 sm:h-80 lg:h-screen lg:min-h-screen object-cover object-center"
        />
      </div>
    </div>
  `;

  document.getElementById('landing-cta')?.addEventListener('click', () => {
    navigateTo(ROUTES.ROLE_SELECT);
  });
}
