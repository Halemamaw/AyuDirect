# AyuDirect

**A clear path from applying for financial assistance to seeing the decision and simulated payment.**

AyuDirect is an interactive demo for people applying for public assistance and the staff reviewing their requests. It walks through one 4Ps assistance application, shows each change in status, and lets a reviewer record a decision. Visitors can follow the same case from application to a simulated wallet credit and audit receipt.

Try the web demo: [ayudirect.k1taru.space](https://ayudirect.k1taru.space)

## What you can explore

- **Apply step by step.** Review the program, accept the privacy notice, confirm a prefilled profile, and complete document and selfie capture steps. Camera, image upload, and sample capture options are available.
- **Follow the decision.** See submission and review updates in the beneficiary portal while a reviewer opens the case, approves it, or rejects it.
- **Trace the outcome.** An approval adds one simulated ₱5,000 credit to the demo wallet, sends an in-app notification, and creates an audit record. A second claim for the same assistance event is blocked.

## Tech stack

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![React](https://img.shields.io/badge/React-149ECA?logo=react&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)

| Technology | Role |
| --- | --- |
| React and React Router | Beneficiary and reviewer screens and navigation |
| Tailwind CSS | Responsive interface styling |
| Zustand | Demo state, browser storage, and cross-tab updates |
| Vite | Local development and production build |
| Vitest | Tests for application state and wallet behavior |

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, then choose **Open beneficiary portal**. Open **Open reviewer portal** in a second tab to follow both sides of the same case. Use **Reset workspace** in either portal to return to the initial state.

For camera access on a physical device, serve the app over HTTPS. The document and selfie steps also offer an image picker and a labeled sample capture when a camera is unavailable.

## Try the complete flow

1. From the beneficiary portal, open **4Ps Financial Assistance** and complete the application for the seeded profile, Maria Santos.
2. Submit the application and keep its status page open.
3. In the reviewer portal, open Maria's record and approve the simulated ₱5,000 disbursement.
4. Return to the beneficiary tab to see **Disbursed**, then inspect the notification, wallet transaction, and audit receipt.
5. Try applying for the same assistance event again to see the duplicate-claim check.

## How the demo works

This is a client-only prototype with one seeded beneficiary, reviewer, and assistance program. Identity checks, liveness checks, transfers, notifications, and audit references use simulated adapters; no real government service or payment system is connected. Application state is saved in the browser's local storage and shared between tabs. Captured images are used only for temporary previews and are not saved with the application state.

## Verify

```bash
npm test
npm run build
```

The state tests cover duplicate claims, approval and rejection outcomes, single wallet credit, reset behavior, and excluding captured media from saved state.

## License

The repository is licensed under [MIT](LICENSE).
