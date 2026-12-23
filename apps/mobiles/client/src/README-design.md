# Pelleto client

Run `npx nx dev @org/client` from the repository root and open http://localhost:4200. Check types with `npx tsc -p apps/mobiles/client/tsconfig.app.json --noEmit`.

## Screens and design

Both entry points mount app/App.tsx. The four tabs, local page stack and Android back handling share one account. design/theme.ts defines the palette, type scale, spacing and radii. components/index.tsx and Art.tsx supply the original primitives and illustrations. Feedback.tsx adds fades, toasts, loading states and the shared timeline.

Home.tsx filters partners by service area, availability and response time. Search accepts company names, sectors or a numbered address for confirmation. Try Rue Masson for Rosemont or Rue Wellington for Verdun. Other addresses default to Le Plateau-Mont-Royal. Order.tsx owns six partner profiles and two plans per company. Checkout and receipts split all-in prices into service, fee and illustrative TPS/TVQ in cents before deducting credits.

## Account and storage

lib/dispatch.ts defines Account, Job and Visit. Checkout snapshots the service address, sector, driver, price, credit and optional plan. It deducts credit once and saves the latest signed contract independently of subsequent one-off jobs. Only one passage runs at a time. Starting another while busy opens Suivi. After completion, Suivi keeps the proof until the next order. Historique combines saved visits with two examples.

lib/storage.ts uses the origin-local key `pelleto.client.v1`. The account includes onboarding, address, alert preferences, unread status, selected company, contract, credits, referral copy/share count, job and visits. The page stack, search and filter choices are transient. Reload opens Home. Storage is plain demo data. Without accessible localStorage, including on native, the fallback lasts only for the current JS runtime. Profil → Réinitialiser la démo removes this key and restores onboarding, example history and the initial $25 credit.

## Clock and walkthrough

Confirm an address, choose Déneiger maintenant and pay the simulated balance. The $49 example costs $24 after the starting credit. App samples elapsed time every 500 ms, even on other tabs. Only the start timestamp needs saving for progress. Reloading or returning from a suspended tab catches up to wall time.

| Elapsed seconds | What happens |
| --- | --- |
| 0–4 | Search with spinner and skeleton |
| 4–8 | Crew, vehicle, distance and ETA |
| 8–32 | En route, one simulated minute per two seconds |
| 32–37 | Sur place |
| 37–46 | Déneigement en cours |
| 46 onward | Terminé, illustrated proof, receipt and referral share prompt |

Suivi controls move the saved start time to the next phase. MapView.tsx interpolates distance along SVG street segments with RN Animated and rotates the marker to the segment heading. Completion records the scheduled end time and checks the reference against the latest visit to prevent duplicate history entries. Use Déneiger à nouveau to repeat.

## Simulation limits

No backend, real GPS, dispatch, photos, push delivery, signatures, charges or reward redemption. Companies, weather, street geometry, reviews, friends and payment details are fixtures. Sharing uses the device chooser or browser fallback. The post-visit message contains only the caption and referral URL, never the proof or address. Gift and referral URLs are examples. CAMPAIGN_ENABLED remains false pending legal review, the RACJ filing gate and final rules. No real entries or draw.
