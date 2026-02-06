# AidDive UI

Web frontend for the AidDive humanitarian aid voucher system. Connects to the Stellar network via the Freighter browser wallet extension. Role-based dashboards: Admin, Beneficiary, Vendor.

This UI lives in its own repository. To push to a separate remote:

```bash
cd ui
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-ui-repo-url>
git push -u origin main
```

## Prerequisites

- Node.js 18+
- [Freighter](https://www.freighter.app/) browser extension installed (Chrome, Firefox, Edge)

## Setup

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`) in a desktop browser with Freighter installed.

## Features

- **Wallet connection**: Connect via Freighter; displays shortened address when connected
- **Freighter detection**: Clear message if the extension is not installed
- **Admin panel**: Mint vouchers, approve vendors (mock logic)
- **Beneficiary panel**: View balance, redeem at approved vendors (mock logic)
- **Vendor panel**: View redemption stats, confirm redemption (mock logic)

## Tech Stack

- Vite (vanilla JavaScript)
- Tailwind CSS
- @stellar/freighter-api
- @stellar/stellar-sdk (for future Soroban contract calls)

## Project Structure

```
ui/
├── index.html
├── package.json
├── vite.config.js
├── postcss.config.cjs
├── tailwind.config.js
├── src/
│   ├── main.js      # Wallet connection + mock logic
│   └── styles.css
└── README.md
```

## Contract Integration

Contract calls are prepared as TODO placeholders in `src/main.js`. Replace mock logic with Soroban client invocations when the contract is deployed.
