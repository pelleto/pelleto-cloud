# Pelleto client

Run `npx nx dev @org/client` from the repository root and open http://localhost:4200. To test on a phone on the same Wi-Fi, run `npx nx dev @org/client --host 0.0.0.0` and open the Network address it prints. Check types with `npx tsc -p apps/mobiles/client/tsconfig.app.json --noEmit`.

## Screens and design

The app follows Apple's interface guidelines: system font and text sizes, inset grouped lists, bottom sheets, large titles and a page stack with swipe back.

- design/theme.ts: colours for the light and dark themes, sizes and safe areas. `primary` fills behind white text, `accent` is for violet text and icons.
- design/appearance.ts: applies the theme chosen in Profil > Apparence (Automatique, Clair, Sombre). On the web, colours are CSS variables. Android stays dark for now.
- components/index.tsx: buttons, lists, form rows, toggles, segmented control.
- components/Navigator.tsx: page stack, scrolling page and top bar. components/Sheet.tsx: bottom sheet.
- components/TabBar.tsx: floating bar, icons only, with badges and the person's initials for the profile.

App.tsx owns the page stack. Instant.tsx and Start.tsx have their own layouts.

Prices, companies and offers are examples. So are the membership perks in lib/memberships.ts: there is no agreement with Scène+ or CAA-Québec, so do not add their logos or present the perks as real.

Pictures in assets/ are cut from the owner's mockup, so they are small. Replace them with full-size photos before launch.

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
| 46 onward | Terminé, photo placeholder, receipt and referral share prompt |

Google Maps runs in the web preview: lib/google.web.ts (loading, suggestions, geocoding, trip), components/GoogleMap.web.tsx (the map) and app/Start.tsx (address search, then a pin on the driveway). Put the key in `.env.local`, see `.env.example`. Phone builds and previews without a key fall back to a plain address form and to MapView.tsx, which draws real streets as SVG from lib/streets.ts and lib/routes.ts. Those two files come from OpenStreetMap: keep the credit.

Any address in Canada is accepted, but the example companies only cover three areas, so lib/place.ts picks the closest one.

## Simulation limits

No backend, real GPS, dispatch, photos, push delivery, signatures, charges or reward redemption. Companies, weather, reviews, friends and payment details are fixtures. Sharing uses the device chooser or browser fallback. The post-visit message contains only the caption and referral URL, never the proof or address. Gift and referral URLs are examples. CAMPAIGN_ENABLED remains false pending legal review, the RACJ filing gate and final rules. No real entries or draw.
