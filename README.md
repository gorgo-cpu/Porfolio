# PolyFlow — Studio Site

Marketing and case-study site for **PolyFlow SRL** (Voluntari, Ilfov · CAEN 7022).

## Stack

- **Vite 6** (`root: 'src/'`, `publicDir: '../static/'`)
- **React 19** + **Motion** + **GSAP**
- **Three.js** + **React Three Fiber 9** + **Drei** + custom GLSL
- **Tailwind CSS v4** (`@tailwindcss/vite`, design tokens declared in `src/style.css` via `@theme`)

## Commands

```bash
npm install
npm run dev      # dev server
npm run build    # production build → dist/
npm run preview  # preview dist/
```

## Layout

```text
src/
├── index.html
├── main.jsx
├── App.jsx                        # Root layout, hash routing, layer stack
├── style.css                      # Tailwind v4 @theme tokens & utilities
├── data/
│   └── content.js                 # All studio, case-study, service & founder copy
├── lib/
│   ├── runtime.js                 # Scroll / pointer state shared with R3F (no re-renders)
│   └── useHashRoute.js            # #/section and #/work/<id> deep links
├── components/
│   ├── webgl/
│   │   ├── SpatialCanvas.jsx      # Single WebGL context (z-0)
│   │   ├── GridScan.jsx           # Full-screen GLSL tunnel + scan pulse
│   │   ├── ExplodedAssembly.jsx   # Scroll-driven exploded SY-style yacht assembly
│   │   └── shaders.js             # GLSL sources (GridScan + Blueprint material)
│   └── ui/
│       ├── FlowingMenu.jsx        # Edge-aware marquee navigation
│       ├── OptionWheel.jsx        # 3D cylindrical selector (drag, wheel, keyboard)
│       ├── MagnetLines.jsx        # Pointer-tracking field
│       ├── SiteChrome.jsx         # Fixed bar, progress rail, menu overlay
│       ├── CaseFile.jsx           # Full-screen case study drawer + loader wipe
│       └── primitives.jsx
└── sections/
    ├── Hero.jsx
    ├── Work.jsx
    ├── Services.jsx
    ├── Founder.jsx
    ├── Process.jsx
    └── Contact.jsx
```

Before going live, check the `TODO` in `src/data/content.js` (`studio.email`).
