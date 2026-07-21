# AyuDirect

A fraud-resistant government aid disbursement system — built as a client-only hackathon presentation MVP.

## Run locally

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Use an HTTPS URL when testing the physical-device camera. If camera access is unavailable, both capture steps provide a file picker and a clearly labeled demo-capture fallback.

## Presentation path

1. Select **Reset Demo**, then continue as Maria Santos.
2. Open **Calamity Cash Assistance**, apply, consent, and confirm the fictional profile.
3. Complete the document and selfie captures by camera, file picker, or demo fallback.
4. Submit, remain on the application status screen, and switch **Demo role** to Admin.
5. Open Maria's queue record and approve the simulated ₱5,000 disbursement.
6. Switch back to Beneficiary; the same status URL now shows **Disbursed**.
7. Open the notification, wallet, ₱5,000 transaction, and simulated audit receipt.
8. Return to the program and attempt another claim to show the event-scoped duplicate block.

All profiles, verification results, notifications, funds, and audit references are fictional or simulated. Captured images remain temporary and are never persisted.

## Verify

```bash
npm test
npm run build
```
