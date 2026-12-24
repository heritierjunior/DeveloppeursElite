# Implementation Plan - Festive Christmas/New Year Banner (Auto-expiring 02/01/2027)

Integrate the festive image from the `NOEL` folder onto the home page (`LandingPage`), configured with an automatic expiration check so that it disappears on or after January 2nd, 2027 (`02/01/2027`).

## User Review Required

> [!IMPORTANT]
> - **Asset Copying**: `NOEL/NOEL IMAGE.jpeg` will be copied to `public/noel-banner.jpeg` so the web app can serve it.
> - **Expiration Logic**: A date check (`new Date() < new Date('2027-01-02T00:00:00')`) will ensure the festive banner displays during the holiday season and automatically vanishes after January 2nd, 2027.

## Open Questions

- Should the festive banner be a prominent modal popup on arrival or a gorgeous header/hero banner on the home page? *(Proposed: A gorgeous interactive festive greeting banner/modal on the home page with a close button and auto-expiration)*.

## Proposed Changes

### Asset Management
#### [NEW / COPY] [noel-banner.jpeg](file:///C:/Users/HERITIER/Desktop/JHJ/public/noel-banner.jpeg)
- Copy `NOEL/NOEL IMAGE.jpeg` into `public/noel-banner.jpeg`.

### Component Layer
#### [NEW] [FestiveBanner.jsx](file:///C:/Users/HERITIER/Desktop/JHJ/src/components/FestiveBanner.jsx)
- Component checking current date against `2027-01-02`. If valid, displays the festive image banner/modal with holiday greetings.

#### [MODIFY] [App.jsx](file:///C:/Users/HERITIER/Desktop/JHJ/src/App.jsx)
- Import and render `<FestiveBanner />` on the landing page.

## Verification Plan

### Automated Tests
- Run `npm run build` to verify clean compilation.

### Manual Verification
- Verify banner displays correctly on the home page and can be toggled/closed.
- Test date logic by simulating expiration date if needed.
