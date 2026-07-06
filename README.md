# NexusProxy Frontend

A good frontend ready to be used.
Yes, i used AI, i'm not ashamed of it. Joking aparts used AI for the most texts: Docs, Privacy, Terms etc
Feel free to use the code for your business or idk something
Leave a star for more frontend sites thx.

## Architecture & Stack

- **Framework**: React 19 + React Router DOM v7
- **Build Tool**: Vite 8 + Bun
- **Styling**: Tailwind CSS v4 + Vanilla CSS (Glassmorphism & Custom Tokens)
- **Animation**: Framer Motion 12
- **3D Rendering**: React Three Fiber + Three.js
- **Icons**: Feather Icons (`react-icons/fi`) + Custom SVGs

## Project Structure

```text
src/
├── index.css            # Global design tokens, resets, and glass utilities
├── App.jsx              # Application routing (Home, Docs, Privacy, Terms)
├── components/          # Reusable UI modules
│   ├── Hero.jsx         # Hero section with CTA and stats
│   ├── HeroCanvas.jsx   # R3F WebGL Fibonacci sphere and interactive torus
│   ├── Features.jsx     # Bento-box grid with radial mouse-tracking glow
│   ├── Pricing.jsx      # Pricing cards
│   ├── CTA.jsx          # Final conversion banner
│   ├── Navbar.jsx       # Sticky navigation, mobile drawer, cross-page smooth scroll
│   └── Footer.jsx       # Multi-column footer and social links
└── pages/               # Route endpoints
    ├── Home.jsx         # Landing page assembly
    ├── Docs.jsx         # API reference with sticky sidebar & copyable snippets
    ├── Privacy.jsx      # Privacy policy
    └── Terms.jsx        # Terms of Service
```

## Design System

The UI relies on a strict custom palette to establish a distinct, premium identity:

- **Background**: `Eigengrau` (`#0C0C0E`)
- **Primary Accent**: `Folly Red` (`#E63946`)
- **Secondary Accent**: `Spanish Crimson` (`#C1121F`)
- **Highlights**: `Light Rose` (`#FF8C96`)
- **Typography**: `Bone White` (`#F5F0EB`)
- **Fonts**: Space Grotesk (Display) & Inter (Body)

## Core Features

- **WebGL Interactive Globe**: A 3,200-particle Fibonacci sphere (`HeroCanvas.jsx`) reacting to cursor coordinates, engineered for low-overhead rendering.
- **Cross-Page Hash Routing**: Navigation intercepts hash links (e.g., `#pricing`) across routes, handles the scroll, and triggers a timed CSS-driven glow ring on the target element.
- **Performant Animations**: Heavily relies on Framer Motion and native CSS transitions to hardware-accelerate transforms and opacities, avoiding reflows.
- **Responsive Layout**: Fluid breakpoints down to `320px`, implementing a mobile-first philosophy for navigation drawers and grid collapsing.

## Quick Start

Ensure you have [Bun](https://bun.sh/) installed.

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build
```

## Contact & Links

- **Telegram**: [@bxnnyzzz](https://t.me/bxnnyzzz)
- **GitHub**: [bxnnyzzz](https://github.com/bxnnyzzz)
