# Sahulat Web UI — Home Services Screens

**Saylani IT · FemHack 2026 (Task Paper MWAD-B)**

A responsive, accessible front-end web application for **Sahulat** ("one app for everyday services"), built with semantic HTML5, CSS3, and vanilla JavaScript.

## Features Implemented

### Core Tasks
1. **Landing Page**: Header with Sahulat logo & navigation, hero section with live search bar & popular tags, 4 service category cards (*Home Services*, *Health*, *Bills & Top-ups*, *Education*), and footer.
2. **Provider Listing**: Responsive paginated grid loaded from the official Sahulat Data Pack (`providers.json` and `data.js` are static front-end assets so `file://` works offline with all **180** providers across **17** services and **12** Karachi areas), showing provider name, service, served areas, rating, years of experience, PKR price range, and Verified badge, with live category, service, area, search, sort, verified-only, and saved favorites filtering.
3. **Provider Profile Modal**: Displays Provider ID, joined date, years of experience, PKR price range, areas served, sample availability slots (`Dec 6–12, 2026`), customer reviews, and a **Book Now** action.
4. **Booking Form & Validation**: Validates every field (Name, Pakistani phone number, Area, non-past Date, schedule-aware Time Slot, and Service Notes) with inline errors and confirmation states. No payment is taken and no server request is sent.
5. **My Bookings (`localStorage`)**: Bookings, status updates (`Pending`, `Confirmed`, `Completed`, `Cancelled`), favorites, and user reviews persist locally in the browser's `localStorage`.
6. **Responsive Layout**: Verified across `320px` (compact mobile), `375px` (mobile), `768px` (tablet), and `1280px` (desktop) in both English (LTR) and Urdu (RTL) with zero horizontal overflow.

### Stretch Goals
- **Urdu / English Toggle**: Full bilingual UI with automatic RTL (`dir="rtl"`) switching.
- **Dark-Mode-Safe Theme Toggle**: Preserves light mode as default while offering an accessible high-contrast dark mode.
- **Accessibility**: Semantic landmarks, `aria-live` announcements & toast notifications, modal focus trap (`role="dialog"`, `aria-modal`, `aria-hidden` background, Escape key, focus restoration), `44px` coarse-pointer touch targets, and `prefers-reduced-motion` support.

## Sahulat Design System Tokens
- **Sahulat Green**: `#1E7A3E` (buttons, links)
- **Fresh Green**: `#2E9B4F` (accents, success)
- **Sahulat Blue**: `#1D5FA8` (secondary, info)
- **Ink**: `#0F2A4A` (headings)
- **Mint Surface**: `#F3F8F4` (cards)
- **White**: `#FFFFFF` (page background)
- **Body Text**: `#2B3644`
- **Font**: Inter (Google Fonts), with Noto Sans Arabic fallback for Urdu

## How to Run
100% front-end HTML, CSS, and JavaScript. No backend, API, database, authentication, or real payment processing is included:

- **Direct Browser Open (`file://`)**: Double-click `index.html` to open it in any browser; all 180 providers and schedules load natively from `data.js`.
- **Static Hosting / Live Server**: Deploy directly to GitHub Pages, Netlify, or Vercel (or open with VS Code Live Server), where `providers.json` is also fetched dynamically over HTTP.

## AI Tools Used
- **Antigravity (Gemini)**: Used to scaffold and refine the HTML/CSS/JS implementation, synthetic `providers.json` data, bilingual translations, and automated browser verification.
- **ChatGPT**: Used for limited help with the card UI and Urdu section only; it was not used to build the entire project.

## Supplied data pack

`catalog-data.js` adds the 17 clean service price ranges and the 2,274 supplied reviews, joined to providers through booking records. Reviews are shown without customer names or booking IDs. The existing `data.js` continues to provide the 180-provider catalogue and 3,166 availability slots.

The pack also contains 8,073 bookings, 5,088 payments, 1,200 customer profiles, 40 support requests, and booking lookup examples. Safe row totals and anonymous booking-status, payment-method, and language-preference summaries are retained in `catalog-data.js`. Individual records are not loaded into this public frontend: those files include customer contact details, support messages, and transaction-level information. The data is synthetic, but publishing those fields in browser code would still make them visible to every visitor. No backend, account, API, or payment flow is added.


https://zainabirfannn.github.io/Saylani-hackathon/