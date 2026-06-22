# 🪑 CodesRaft — Premium Furniture E-Commerce Frontend

A production-ready, highly interactive, and visually stunning furniture e-commerce web application. Built on the cutting-edge **React 19** ecosystem, **Vite 6**, **Tailwind CSS v4** (utilising its new lightning-fast Rust engine), and **Framer Motion** for fluid, native-feeling micro-interactions.

---

## 🌐 Live Demo

Experience the live deployment, optimized for global performance and fluid UI interactions:
👉 **[Live Application Link](https://artisanfurniture.netlify.app/)**

---

## ✨ Enterprise-Grade Features

* **📱 Edge-to-Edge Responsive Architecture:** Fully adaptive fluid layouts meticulously engineered for mobile, tablet, and ultra-wide desktop displays.
* **🎭 Kinetic Motion Design:** Physics-based page transitions, micro-interactions, layout morphing, and smart scroll animations powered exclusively by `framer-motion`.
* **🔍 Algorithmic Filtering & Dynamic Search:** High-performance client-side catalog queries featuring real-time compound filtering (by category, price range, and sorting matrices).
* **🛍️ Atomic Cart Architecture:** Atomic state management for live cart computations, item increments, absolute totals, and persistent local caching hooks.
* **💳 Multi-Step Checkout Funnel:** Highly intuitive, validated, multi-stage checkout pipeline designed to minimize user friction.
* **⚡ Next-Gen Engine Compilation:** Leveraging the pure speed of Vite 6 paired with Tailwind CSS v4's CSS-first configuration and hyper-optimized build times.
* **🔔 Non-Blocking Context Feedback:** Seamless, asynchronous action responses via localized toast notices powered by `react-hot-toast`.

---

## 🛠️ Tech Stack & Engineering Core

| Layer | Technology | Key Advantage |
| --- | --- | --- |
| **UI Framework** | React 19 | Leveraging concurrent rendering capabilities & asset loading optimizations. |
| **Build Tooling** | Vite 6 | Instant Hot Module Replacement (HMR) and optimized Rollup bundling. |
| **Styles Engine** | Tailwind CSS v4 | Native CSS variables, modern theme syntax, and unparalleled compilation speeds. |
| **Routing Matrix** | React Router DOM v7 | Declared decoupled client-side routing with memory-efficient layout nested trees. |
| **Animations** | Framer Motion | Declarative, hardware-accelerated orchestration engine. |
| **State Management** | Custom React Context | Centralized, clean data layer separating presentation from business logic. |
| **API Client** | Axios | Configured instance wrapper with base routing capability for backend parity. |

---

## 🚀 Local Installation & Developer Setup

Follow these streamlined instructions to clone and run the development environment locally.

### 📋 Prerequisites

* **Node.js:** `v18.x` or higher (Recommended: `v20+`)
* **Package Manager:** `pnpm` is highly recommended for atomic node_modules management.

### 📥 Getting Started

1. **Clone the Repository:**
```bash
git clone https://github.com/shazid25/CodesRaft-Task.git
cd CodesRaft-Task

```


2. **Install Dependencies:**
Using the optimized lockfile configuration:
```bash
pnpm install
# Alternative fallback environments:
# npm install  |  yarn install

```


3. **Boot the Local Micro-Server:**
```bash
pnpm dev

```


Your application will immediately spin up on a local network node, typically at `http://localhost:5173`.
4. **Production Compilation:**
Compile and minify your assets into a production-ready static build bundle inside the `/dist` directory:
```bash
pnpm build

```



---

## 📂 Architecture & Component Topology

```text
FURNITURE_SELLING_WEB_FRONTEND/
├── public/                  # Pure static assets & manifest configurations
├── src/
│   ├── assets/              # Compressed SVG iconography, branding logos, and base layers
│   ├── components/          # Pure presentational & smart reusable UI blocks
│   │   ├── Navbar.jsx       # Global responsive header featuring persistent action tokens
│   │   ├── Footer.jsx       # Global informational layout with declarative newsletter inputs
│   │   ├── Hero.jsx         # Contextual storefront landing presentation 
│   │   └── ProductCard.jsx  # Individual modular catalog card using layout-id animations
│   ├── context/
│   │   └── AppContext.jsx   # Global application engine (Cart mutation, global search state)
│   ├── data/
│   │   ├── products.js      # Formatted schema for product mock documents
│   │   └── reviews.js       # Customer assessment dataset structured for slides
│   ├── pages/               # Routed high-level screen configurations
│   │   ├── Home.jsx         # Component composition for storefront overview
│   │   ├── Products.jsx     # Complex state grid for product catalog arrays
│   │   ├── SingleProduct.jsx# Deep isolation detail routing with isolated gallery scopes
│   │   ├── Cart.jsx         # Line-item calculation and quantity dispatch managers
│   │   └── Checkout.jsx     # Multi-phase transaction step pipelines
│   ├── App.jsx              # Application router registry & global configuration shell
│   ├── index.css            # Tailwind directive inputs & custom keyframe overrides
│   └── main.jsx             # React Virtual DOM root mounting entrypoint
├── index.html               # Main application template node
├── package.json             # Manifest configurations, dependencies scripts
└── vite.config.js           # Build pipeline modifiers & Tailwind compiler integration

```

---

## 📜 Continuous Delivery & Available Scripts

The project pipeline exposes standard script entries for orchestration:

* `pnpm dev` — Spawns the local development runtime using Vite's fast server instance.
* `pnpm build` — Compiles optimized production chunks using Rollup tree-shaking methodologies.
* `pnpm lint` — Static code analysis check execution using strict ESLint rulesets.
* `pnpm preview` — Spawns a local node server to test distribution output prior to live deployment stages.

---

## 🎨 Design Systems & Theme Compilation

This storefront utilizes the modern features of **Tailwind CSS v4** paired with the official `@tailwindcss/vite` plugin. The design system completely removes legacy JavaScript configuration files, handling design tokens via vanilla CSS properties inside `src/index.css` for instant build times and clean maintainability.