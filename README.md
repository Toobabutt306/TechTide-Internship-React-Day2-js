# Meridian Labs — React Day 2: Props & Reusable Components

**TechTide Corporation — Internship Program**
**React.js – Day 2 Assignment**

## Project Description

A responsive tech-company landing page for a fictional infrastructure
startup, **Meridian Labs**, built to practice passing data between React
components with **props**. Every card on the page — profile cards, skill
cards, product cards, and team cards — is rendered from a single reusable
component fed with different data, instead of being hand-copied for each
instance.

The page is themed around a "contour line / meridian" visual identity: a
deep pine-green and plum palette with a terracotta accent, paired with a
serif display face (Fraunces) and a geometric sans body face (Sora).

## Technologies Used

- **React 19** (function components + hooks)
- **Vite** (build tool / dev server)
- **Tailwind CSS v4** (utility-first styling, `@theme` design tokens)
- **JavaScript (ES6+)** — no TypeScript
- No React UI component libraries — every component is hand-built

## React Concepts Learned

- **Props** — passing data from a parent component into a child component
  as attributes (`<ProfileCard name="..." role="..." />`)
- **Receiving props** — destructuring props directly in the function
  signature (`function Button({ text, variant, size })`)
- **Dynamic props** — rendering different UI/content per instance just by
  changing the prop values passed in
- **Props with objects** — passing a whole object as a single prop, e.g.
  `TeamCard`'s `socials` prop (`{ GitHub: "#", LinkedIn: "#" }`)
- **Default props** — using default parameter values for optional props
  (e.g. `variant = "primary"`, `size = "md"`)
- **Reusable components** — one component definition, many rendered
  instances, each configured entirely through props
- **`.map()` for dynamic rendering** — storing card content in arrays and
  rendering a component per array item, with a stable `key`
- **Component composition** — larger sections (`ProductCard`) composing
  smaller reusable pieces (`Button`)

## Component Structure

```
react-day-2/
│
├── src/
│   ├── components/
│   │   ├── Button.jsx        # Task 4 — reusable CTA button (text, variant, size)
│   │   ├── ProfileCard.jsx   # Task 1 — profile card (name, role, university, image, description)
│   │   ├── SkillCard.jsx     # Task 2 — skill card (skillName, level, experience, icon)
│   │   ├── ProductCard.jsx   # Task 3 — product card (image, name, category, price, rating, availability, button)
│   │   ├── TeamCard.jsx      # Task 5 — team member card (name, position, department, image, socials)
│   │   ├── Navbar.jsx        # Mini Project — logo, nav links, CTA
│   │   ├── Hero.jsx          # Mini Project — heading, description, CTA, image
│   │   ├── FeatureCard.jsx   # Mini Project — feature card (icon, title, description)
│   │   └── Footer.jsx        # Mini Project — company info, links, socials
│   │
│   ├── App.jsx                # Assembles every section, holds all data arrays
│   ├── main.jsx
│   └── index.css              # Tailwind import + design tokens (@theme)
│
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

### How data flows

All content lives in plain arrays at the top of `App.jsx`
(`PROFILES`, `SKILLS`, `PRODUCTS`, `TEAM`, `FEATURES`). Each array is
rendered with `.map()`, spreading each object straight into the matching
component as props:

```jsx
{PRODUCTS.map((product) => (
  <ProductCard key={product.name} {...product} />
))}
```

Adding a 7th product or an 8th team member only means adding one object to
an array — never writing a new component.

## Task Checklist

| Task | Component | Requirement | Status |
|------|-----------|-------------|--------|
| 1 | `ProfileCard.jsx` | 3+ profile cards, same component | ✅ 3 cards |
| 2 | `SkillCard.jsx` | 5+ skill cards | ✅ 5 cards |
| 3 | `ProductCard.jsx` | 6+ products via `.map()` | ✅ 6 products |
| 4 | `Button.jsx` | Reused for Buy Now / Learn More / Contact Us / View Details | ✅ all 4 |
| 5 | Team section | `TeamCard.jsx`, 6+ members via `.map()` | ✅ 6 members |
| Mini Project | Full landing page | Navbar, Hero, Features, Products, Team, Footer | ✅ complete |

## How to Run the Project

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (usually http://localhost:5173)

# To build for production
npm run build

# To preview the production build
npm run preview
```

## Responsive Behavior

The layout is built mobile-first with Tailwind's `sm:` / `md:` / `lg:`
breakpoints:

- **Mobile** — single-column stacked cards, hamburger navigation menu
- **Tablet** — 2-column card grids, nav links visible
- **Desktop** — 3–5 column grids depending on section, full nav bar

---
*Submitted for the TechTide Summer Internship 2026 — React.js Day 2.*
