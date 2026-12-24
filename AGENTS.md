# AGENTS.md — IDEN Project Constitution & Permanent Engineering Rules

This document is the permanent source of truth for **IDEN**. Every contributor and coding agent working in this repository must follow these rules strictly across all future sessions and feature iterations.

---

## 1. Brand Identity

- **Brand Name:** IDEN
- **Tagline:** *"Bring Nature Closer."*
- **Category:** Premium botanical lifestyle and e-commerce brand
- **Core Product Pillars:**
  1. Indoor plants
  2. Balcony garden setups
  3. Decorative pots and planters
  4. Gardening accessories
  5. Plant care products
- **Primary Audience:** Apartment residents, working professionals, new homeowners, and families in **Bengaluru, India** (tailored to urban apartments, varied balcony sunlight conditions, Bengaluru's mild climate, INR `₹` pricing, and local delivery/care realities).
- **Brand Tone & Personality:** Premium, natural, elegant, modern, and welcoming. Copy should feel calm, knowledgeable, and grounded—never loud, gimmicky, discount-spammy, or overly technical.

---

## 2. Design Direction & Visual Inspiration

- **Primary Visual Reference:** `/public/assets/aistudio/image_cad84e9e.png` (supplied NESTORA website screenshot).
- **Strict Non-Copying Rule:** Use the screenshot strictly for **layout rhythm, whitespace, editorial composition, framing, card hierarchy, and tactile warmth**. **Never** copy NESTORA's brand name, logo mark, tagline, candle/textile copy, or exact content. Everything must be authentically authored for IDEN's botanical universe.
- **Key Structural & Compositional Patterns Adopted from the Reference:**
  - **Clean Minimal Header:** Brand mark + tagline on the left, uncluttered centered top-level navigation (`Home`, `Shop`, `Collections`, `Balcony Setups`, `Plant Care`, `About`), and minimal icon utilities on the right (search, account, wishlist, shopping bag with item count badge).
  - **Editorial Split Hero:** Generous ivory canvas with an eyebrow label, bold stacked display serif headline, concise supporting copy, paired primary filled CTA + secondary outlined CTA, and compact Bengaluru social proof on the left; luminous large-scale botanical photography anchored on natural stone/planter surfaces on the right; complemented by refined floating overlay cards (seasonal collection preview with carousel controls + Bengaluru delivery/plant-health trust badges).
  - **Category Quick-Browse Grid:** Spacious 4-column rounded cards on soft warm-tinted surfaces with isolated editorial product imagery and a clean bottom bar (category title + circular arrow trigger).
  - **Moody Editorial Feature Banner:** Full-width rounded dark/botanical photography banner with high-contrast ivory typography, left-aligned storytelling copy, pill CTA, and subtle carousel navigation controls.
  - **Warm, Tactile Editorial Aesthetic:** Natural textures (terracotta, travertine, stoneware, raw linen, lush foliage), generous breathing room, and calm luxury pacing.

---

## 3. Colour Palette (Design Tokens)

All UI surfaces, typography, borders, and accents must adhere strictly to the IDEN palette (configured as Tailwind CSS v4 `@theme` tokens in `src/index.css`):

| Role | Token Name | Hex | Typical Usage |
| :--- | :--- | :--- | :--- |
| **Warm Ivory** | `ivory` (`#F5F1E9`) | `#F5F1E9` | Main background canvas |
| **Forest Green** | `forest` (`#294638`) | `#294638` | Primary brand colour, key CTAs, botanical highlights, footer |
| **Sage Green** | `sage` (`#A6AE92`) | `#A6AE92` | Secondary botanical accents |
| **Terracotta** | `terracotta` (`#B47A55`) | `#B47A55` | Buttons, warm ceramic accents, highlights |
| **Warm Beige** | `warm-beige` (`#DED1C0`) | `#DED1C0` | Secondary backgrounds, cards, subtle surfaces |
| **Charcoal** | `charcoal` (`#25231F`) | `#25231F` | Main typography, high-contrast icons |
| **Soft White** | `soft-white` (`#FFFDF9`) | `#FFFDF9` | Elevated content surfaces and cards |

### Palette Guardrails
- Maintain WCAG AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large headings and UI controls).
- Avoid bright artificial greens, pure harsh black (`#000000`), neon tones, or excessive gradients.

---

## 4. Typography

- **Display & Large Headings (`font-serif`):** **Cormorant Garamond** — an elegant editorial serif used for hero headlines, section titles, featured collection headers, and editorial quotes.
- **Body, Navigation, Prices & Labels (`font-sans`):** **Manrope** — a clean, modern sans-serif used for navigation links, product descriptions, INR pricing (`tabular-nums`), buttons, forms, and metadata.
- **Scale & Hierarchy:**
  - Every page must have one clear `<h1>` and a logical heading hierarchy (`h1` -> `h2` -> `h3`).
  - Keep body copy readable (`15px–16px` desktop baseline, relaxed line-height) and avoid cramped uppercase paragraphs.

---

## 5. Visual Style Standards

- **Photography:** Prioritize large, high-resolution editorial photography and authentic indoor/balcony plant imagery with natural daylight, warm tones, and uncluttered backdrops. Never ship broken images or generic placeholder boxes.
- **Spacious Layouts:** Use generous vertical rhythm between sections and balanced container padding so the storefront feels calm and unhurried.
- **Containers & Surfaces:** Use consistent rounded containers (`rounded-2xl` / `rounded-3xl` for cards and editorial banners; `rounded-full` for primary CTA buttons and circular arrow controls).
- **Borders & Shadows:** Use refined hairline borders (e.g. Charcoal or Warm Sand at low opacity) and soft, diffused natural shadows—never heavy dark drop shadows.
- **Premium Product Cards:** Each product card should clearly present clean photography, concise title, botanical/care metadata (e.g. light requirement, pot size, pet-friendliness), INR pricing (`₹`), and clear interactive actions (quick add, view details, wishlist) without clutter.
- **Clear Visual Hierarchy:** One unmistakable primary action per section/screen; secondary actions remain visually subordinate.

---

## 6. Animation & Motion Guidelines

- **Library:** Use Framer Motion (`motion/react` from the installed `motion` package) where appropriate for layout transitions, drawer/modal entrances, hero reveals, and subtle hover micro-interactions.
- **Character:** Prefer subtle, organic, smooth transitions (gentle opacity/translate reveals, soft spring/ease-out curves `200ms–500ms`) that evoke calm natural movement.
- **Restraint:** Avoid excessive, bouncy, looping, or distracting animations that compete with photography or slow down browsing.
- **Reduced Motion (Mandatory):** Always respect `prefers-reduced-motion: reduce` both in CSS (`src/index.css`) and via Framer Motion (`<MotionConfig reducedMotion="user">` or `useReducedMotion()`), gracefully disabling non-essential movement when requested by the user's OS/browser.

---

## 7. Technical Rules & Workspace Alignment

### Core Stack Standards
- **Target Architecture Standard:** Next.js App Router conventions (file/route-aligned pages, shared layouts, SEO-friendly slugs, server/client data boundaries), **React**, **TypeScript**, and **Tailwind CSS**.
- **Inspected Workspace Runtime Note:** Upon inspecting this repository, the active sandbox runtime is configured with **Vite 8 + React 19 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + `motion` v12 + `lucide-react`**.
  - Until/unless migrated to a Next.js runtime, keep the Vite + React runtime working cleanly on port `3000` while mirroring **Next.js App Router architectural discipline**:
    - Clean, SEO-friendly URLs (e.g. `/shop`, `/shop/indoor-plants`, `/products/:slug`, `/collections/:slug`, `/balcony-setups`, `/plant-care`, `/about`, `/cart`, `/checkout`).
    - Dedicated layout wrappers (Header, Footer, Cart Drawer) separated from page views.
    - Clean data-access boundaries so server components or API routes can drop in cleanly when moving to Next.js App Router + Supabase.
- **Code Quality Standards:**
  - **Reusable components:** Small, focused, composable components with clean props.
  - **Strong typing:** Strict TypeScript interfaces and discriminated unions for products, categories, variants, cart items, balcony packages, and filters; avoid `any`.
  - **Responsive layouts:** Mobile-first responsiveness across mobile (`390px`), tablet, and desktop (`1440px`) viewports with zero horizontal overflow.
  - **Accessible interactions:** Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<button>`, `<a href>`, labeled `<input>`s), keyboard navigation, visible focus rings, and descriptive `aria-label`s on icon-only controls.
  - **SEO-friendly URLs & metadata:** Human-readable lowercase hyphenated slugs (`monstera-deliciosa-ceramic-planter`, `east-facing-balcony-oasis`) and synchronized document titles/meta tags.

---

## 8. Architecture & Future Supabase Readiness

Separate concerns strictly across dedicated folders (to be created as features are implemented):

```text
src/
├── components/
│   ├── layout/        # Navbar, Footer, PageShell, CartDrawer
│   ├── ui/            # Reusable primitives (Button, Badge, Card, Container, MotionWrappers)
│   └── sections/      # Domain-specific sections (Hero, CategoryGrid, ProductCard, FeaturedBanner)
├── pages/             # Route-level page views (aligned with App Router route structure)
├── data/              # Single source of truth for static catalog, categories, collections, balcony setups
├── services/          # Data-access abstraction layer (currently backed by local data; Supabase-ready interface)
├── types/             # Shared TypeScript interfaces & domain models (Product, Category, CartItem, etc.)
├── utils/             # Pure utilities (INR currency formatting, slug helpers, filter/sort/cart logic)
└── context/           # Client state providers (Cart, Wishlist, UI drawers)
```

### Data & Supabase Rules
- **Single Source of Truth:** Never duplicate product names, prices, slugs, descriptions, or image paths across components. Every product card, featured banner, category count, cart line item, and product detail page must reference the shared catalog data/service layer by canonical `id` or `slug`.
- **Prepare for Future Supabase Integration:**
  - Design domain models (`Product`, `ProductVariant`, `Category`, `Collection`, `BalconyPackage`, `CartItem`, `OrderDraft`, `Inquiry`) with clean relational IDs, slugs, timestamps, and normalized shapes that map directly to PostgreSQL/Supabase tables (`products`, `categories`, `collections`, `product_variants`, `orders`, `balcony_consultations`).
  - Access catalog data through thin async/typed repository helpers in `src/services/` so swapping mock/seed modules for `@supabase/supabase-js` queries later requires zero UI rewrites.
- **Do NOT Connect Supabase Yet:** Do not install Supabase SDKs, provision Supabase projects, or add placeholder database credentials until explicitly instructed.

---

## 9. Permanent Development Rules

1. **Protect Approved Pages:** Never redesign or alter visually approved pages or sections without explicit user permission.
2. **Preserve Working Features:** Never delete, break, or regress existing working functionality when adding new features.
3. **No Fake Interactions:** Never replace real implementations with dead/fake buttons, static alerts, or placeholder no-op handlers. Every interactive element rendered in the UI must perform its real intended behavior.
4. **Verify Every Significant Change:** Always run lint (`npm run lint` / `tsc --noEmit`) and production build (`npm run build`) checks after significant changes, and resolve all errors before finishing.
5. **Explain Major File Changes:** Clearly summarize major files created or modified and the purpose of each change when reporting work.

---

## 10. Current Foundation Status

- **Inspected Project Baseline:** Clean starter workspace (`index.html`, `package.json`, `vite.config.ts`, `tsconfig.json`, `metadata.json`, `src/main.tsx`, `src/index.css`, `src/App.tsx`).
- **Prepared Foundation Assets:**
  - `AGENTS.md` — Permanent brand, design, technical, architectural, and workflow rules.
  - `metadata.json` — Configured for IDEN (*"Bring Nature Closer."*).
  - `index.html` — Synced title/SEO metadata and loaded Google Fonts (`Cormorant Garamond` + `Plus Jakarta Sans`).
  - `src/index.css` — Defined Tailwind CSS v4 `@theme` design tokens for IDEN's colour palette, typography, and reduced-motion baseline.
- **Frontend Pages:** Intentionally not built yet, awaiting the next phase instructions.
