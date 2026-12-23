# Pelleto client

Both main.tsx and main-web.tsx mount app/App.tsx. The app uses a local page stack, four bottom tabs and Android back handling. No new native dependencies are required.

- design/theme.ts defines the brand palette, spacing, radii, weights and seven type variants. Change fontFamily after bundling Sofia Sans. Cobalt drives actions, nuit sets text, frost and snow separate surfaces, and plough and window highlight illustrations.
- components/index.tsx contains safe-area, typography, form, card and list primitives. components/Art.tsx draws icons and the winter scene with react-native-svg.
- app/App.tsx owns onboarding, home, profile, credits, the dispatch queue and completed visits. Street keywords simulate Montréal sector detection. All state resets on reload.
- app/Order.tsx contains company fixtures, seasonal consent, estimates and mock checkout. Both paths apply available credits up to the price. A subscription starts a demo first visit.
- app/Tracking.tsx draws the route and illustrated proof. Use the simulation buttons in Suivi to advance the truck and open the share prompt. Historique reopens proof and receipts. Only the caption and referral URL are shared.
- app/Invite.tsx contains referrals, gifts and the seasonal campaign. Channel buttons open the generic system share sheet, with browser sharing or copy fallback. URLs are examples without redemption services. CAMPAIGN_ENABLED stays false pending legal review, the requested RACJ filing gate and final rules. Entry counts are local examples independent of purchases. No draw runs.

Addresses, partners, GPS, photos, signatures, notifications, payment methods, charges and rewards are simulated. There is no backend or persistent storage.

From the repository root run `npx tsc -p apps/mobiles/client/tsconfig.app.json --noEmit` to check types.