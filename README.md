# AyuDirect

A fraud-resistant government aid application and disbursement interface.

## Run locally

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Use an HTTPS URL when testing the physical-device camera. If camera access is unavailable, both capture steps provide a file picker and a clearly labeled sample-capture fallback.

## Portal workflow

1. Open `/beneficiary/home` in the primary tab and `/admin/dashboard` in a second tab.
2. Select **Reset workspace** in either portal, then open **Calamity Cash Assistance** from the beneficiary portal.
3. Apply, accept the privacy notice, confirm the profile, and complete the document and selfie captures by camera, file picker, or sample capture.
4. Submit and leave the beneficiary tab on the application status screen.
5. In the reviewer tab, open Maria's queue record and approve the ₱5,000 disbursement.
6. Return to the beneficiary tab; the same status URL now shows **Disbursed** and the wallet balance is updated.
7. Open the notification, wallet, ₱5,000 transaction, and simulated audit receipt.
8. Return to the program and attempt another claim to show the event-scoped duplicate block.

The application is client-only. External identity, transfer, notification, and audit services are represented by deterministic adapters. Captured images remain temporary and are never persisted.

## Verify

```bash
npm test
npm run build
```
