# NexusFlow — Enterprise-Grade AI Data Automation Platform

NexusFlow is a premium, high-performance, and accessible AI SaaS landing page built as an entry for the frontend engineering competition. It showcases clean component architecture, original minimal-futuristic design aesthetics, and advanced React rendering optimization.

## 🚀 Quick Start

Ensure you have [Node.js](https://nodejs.org/) installed, then run the following:

```bash
# 1. Install dependencies
npm install

# 2. Run the development server (runs locally on http://localhost:5173)
npm run dev

# 3. Build production bundle (tests compilation and builds for deployment)
npm run build
```

---

## 🛠 Tech Stack & Architecture

- **Core**: React 19, Vite
- **Styling**: Tailwind CSS v4 (configured natively via index.css `@theme`)
- **Language**: JavaScript (Strict ESM)
- **UI & Animations**: 100% handcrafted (zero external UI, animation, or icon packages used)

### Folder Structure

```
src/
├── assets/                 # SVGs, icons, and logo assets
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx      # Floating glass panel, mobile drawer, keyboard-navigable
│   │   └── Footer.jsx      # Multi-column links, local newsletter subscribe state
│   └── sections/
│       ├── hero/
│       │   └── Hero.jsx    # Custom 60fps HTML5 Canvas particle backdrop, code terminal
│       ├── features/
│       │   ├── Features.jsx # Controller syncing bento grids and mobile accordions
│       │   ├── BentoGrid.jsx # Desktop asymmetric cards with SVG visuals
│       │   ├── Accordion.jsx # Mobile slide-down layout with grid-rows transition
│       │   └── FeatureVisuals.jsx # Responsive custom SVGs with traveling data packets
│       ├── pricing/
│       │   ├── Pricing.jsx # Section entry point
│       │   ├── PricingContext.jsx # Local Context isolating billing and currency state
│       │   ├── PricingControls.jsx # Custom sliding pill segment switches
│       │   ├── PricingCardsGrid.jsx # Grid instantiating memoized cards
│       │   ├── PricingCard.jsx # React.memo card displaying static features and CTA
│       │   └── PriceDisplay.jsx # Isolated component consuming context to update prices
│       ├── testimonials/
│       │   └── Testimonials.jsx # Two-tier marquee scrolling reviews (CSS-only)
│       └── faq/
│           └── FAQ.jsx     # Accessible QA accordion with keyboard navigation
├── constants/
│   └── pricingConfig.js    # Multi-dimensional currency rates and billing configs
├── utils/
│   └── pricingCalc.js      # Dynamic price computation function
├── App.jsx                 # Root container coordinating page layouts
├── index.css               # Design system tokens, variables, and global keyframes
└── main.jsx                # React DOM render mounting point
```

---

## ⚡ Key Engineering Designs

### 1. High-Performance Pricing State Isolation
* **Problem**: Standard React apps re-render the entire page (or major sections) when setting global values like Currency or Billing frequency, resulting in performance drops and layout shifts.
* **Solution**: The state for Currency (USD/EUR/INR) and Billing Cycle (Monthly/Annually) is kept inside a localized `PricingProvider` context that wraps *only* the pricing section. 
  - Sibling sections (`Hero`, `Features`, `Testimonials`, `FAQ`) and layout structures (`Navbar`, `Footer`) are **completely isolated** and execute **0 re-renders** during toggling.
  - Sibling components inside the pricing section itself are optimized: `PricingCard` is wrapped in `React.memo` and does not consume the context.
  - Price text is rendered via a dedicated `<PriceDisplay>` component which is the *only* subscriber of the context. As a result, when a user changes settings, **only the specific text spans containing prices re-render**, achieving sub-millisecond updates and 0 layout shifts.

### 2. State-Synchronized Bento-to-Accordion Layout
* **Problem**: Transforming a complex desktop Bento Grid into a mobile Accordion on screen resize often leads to detached states where active focus items are lost.
* **Solution**: The `Features` container holds a unified `activeIndex` state. Both `BentoGrid` (desktop) and `Accordion` (mobile) are rendered concurrently in the JSX tree, visible conditionally via CSS media queries (`hidden md:block` vs `block md:hidden`).
  - Because they exist in the same React tree, resizing the viewport naturally preserves the state.
  - If a user interacts with Bento card 4 (indexing state to `3`) and resizes to mobile, accordion item 4 is already open automatically.
  - Accordion panels animate height smoothly using CSS Grid `grid-rows-[0fr]` to `grid-rows-[1fr]` transitions, resolving the classic dynamic-height animation hurdle without Javascript calculations.

### 3. GPU-Accelerated Motion System
* **Canvas Backdrop**: The Hero features a network mesh particle background rendering on a `<canvas>` context using native `requestAnimationFrame` loops. Mouse coordinates create a magnetic displacement force field. All calculations run natively on the DOM canvas, bypassing React's render loop entirely.
* **CSS Marquee**: Testimonials run on dual scrolling rows moving in opposite directions. The animation is powered by hardware-accelerated CSS translation keyframes that automatically pause on hover via `hover:[animation-play-state:paused]`, preserving CPU usage.

### 4. SEO & Accessibility (A11y)
* **Accessibility**: Fully keyboard-navigable. Interactive nodes (Accordions, Toggles, Drawer headers) use semantic `<button>` tags with matching `aria-expanded` and `aria-controls` bindings. Custom focus visible indicators (`focus-visible:outline-forsythia`) provide high-contrast keyboard navigation paths.
* **SEO**: Built with semantic structure (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`). Includes standard title/description meta tags, OpenGraph sharing tags, Canonical links, and structured JSON-LD schema metadata to boost Google indexing.
