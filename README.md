# Raheela Sultana — Developer Portfolio

A premium, animated MERN-stack developer portfolio built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, **GSAP-ready structure**, and **Lenis** smooth scrolling.

---

## 1. Getting Started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build       # production build → /dist
npm run preview     # preview the production build
```

Add your resume as `public/resume.pdf` — the "Download Resume" button already links to `/resume.pdf`.

---

## 2. Project Structure

```
src/
├── main.jsx                # App entry — mounts ThemeProvider + App
├── App.jsx                 # Composes layout + all sections in order
├── index.css                # Global styles, Tailwind layers, design tokens as CSS
│
├── context/
│   └── ThemeContext.jsx     # Dark/Light mode state + localStorage persistence
│
├── hooks/
│   ├── useLenis.js           # Initializes smooth scrolling (respects reduced motion)
│   ├── useMousePosition.js   # Tracks cursor position (used for parallax/cursor fx)
│   └── useActiveSection.js   # IntersectionObserver-based scroll-spy for nav highlighting
│
├── animations/
│   └── variants.js           # Shared Framer Motion variants (fadeUp, slideIn, stagger…)
│
├── constants/
│   └── index.js               # Name, title, email, phone, nav links — edit once, updates everywhere
│
├── data/                      # Content lives here — NOT hardcoded in components
│   ├── experience.js
│   ├── skills.js
│   ├── certifications.js
│   ├── projects.js
│   ├── services.js
│   └── achievements.js
│
├── components/
│   ├── common/                # Small, generic, reusable building blocks
│   │   ├── SectionHeading.jsx
│   │   ├── GlowCard.jsx
│   │   ├── MagneticButton.jsx
│   │   └── AnimatedCounter.jsx
│   └── layout/                 # Structural / page-chrome components
│       ├── Navbar.jsx
│       ├── Footer.jsx
│       ├── CustomCursor.jsx
│       ├── ParticlesBackground.jsx
│       ├── ScrollRail.jsx       # The signature scroll-progress "current" thread
│       ├── ThemeToggle.jsx
│       ├── BackToTop.jsx
│       └── Loader.jsx
│
└── sections/                   # One file per page section, in scroll order
    ├── Hero.jsx
    ├── About.jsx
    ├── Experience.jsx
    ├── Skills.jsx
    ├── Certifications.jsx
    ├── Projects.jsx
    ├── Services.jsx
    ├── Achievements.jsx
    └── Contact.jsx
```

### Why this structure?

- **`data/` is the single source of truth.** To add a project, certification, or skill, edit the relevant file in `data/` — no JSX editing required.
- **`sections/` vs `components/`.** Sections are page-specific and composed once in `App.jsx`. Components are reusable and imported by multiple sections.
- **`constants/index.js`** holds your name, title, email, phone, and nav links so a rebrand only touches one file.
- Adding a new section: create `sections/NewSection.jsx`, add its data file if needed, import it into `App.jsx`, and add a nav link in `constants/index.js`.

---

## 3. Design System

| Token | Value | Usage |
|---|---|---|
| `void` | `#07040D` | Page background (dark mode) |
| `surface` | `#0F0919` | Section/panel backgrounds |
| `amethyst` | `#7C3AED` / `light #A855F7` / `bright #C084FC` | Primary purple accent |
| `aurum` | `#D4AF37` / `soft #E8CE7A` | Muted gold — the "luxury" accent, used sparingly |
| `ink` | `#F5F3FF` / `muted #A79BC7` / `faint #6E6284` | Text hierarchy |
| `pearl` | `#FBF9FF` / `surface #F1ECFB` | Light mode surfaces |

**Typography:** `Clash Display` (headings), `General Sans` (body), `JetBrains Mono` (labels, stats, badges) — loaded via Fontshare/Google Fonts in `index.html`.

**Signature element — "The Current":** a glowing vertical thread (`ScrollRail.jsx`) running down the left edge of the viewport that fills as the visitor scrolls, symbolizing current/data flowing through the page. Hidden on mobile for clarity.

All colors, shadows, and animation keyframes are defined in `tailwind.config.js` — change a hex value there and it propagates everywhere.

---

## 4. Animation Architecture

| Type | Tool | Where |
|---|---|---|
| Scroll-reveal (fade/slide/scale on view) | Framer Motion (`whileInView`) | Every section, via `animations/variants.js` |
| Hero typing effect | Custom hook (`useTypingEffect` in `Hero.jsx`) | Hero |
| Page load sequence | Framer Motion `AnimatePresence` | `Loader.jsx` |
| Scroll progress | Framer Motion `useScroll` + `useSpring` | `ScrollRail.jsx` |
| Magnetic hover buttons | Framer Motion spring physics | `MagneticButton.jsx` |
| Cursor-follow glow on cards | Vanilla JS + CSS variables (perf-friendly, no re-render) | `GlowCard.jsx` |
| Custom cursor | Framer Motion + `useSpring` | `CustomCursor.jsx` (auto-disabled on touch devices) |
| Ambient particle network | Canvas 2D (no dependency) | `ParticlesBackground.jsx` |
| Counters | Framer Motion `useSpring` + `useInView` | `AnimatedCounter.jsx` |
| Smooth scrolling | Lenis | `useLenis.js`, wired into Navbar/BackToTop scroll calls |

**Performance & accessibility:**
- All heavy motion respects `prefers-reduced-motion` (Lenis skips smoothing, CSS animations collapse to 1ms).
- Particle count scales with viewport area, capped at a sane maximum.
- Vite manually chunks `react/react-dom` and `framer-motion/gsap` for better caching (`vite.config.js`).
- Focus-visible outlines are preserved for keyboard navigation.

---

## 5. Customization Cheatsheet

| I want to... | Edit this file |
|---|---|
| Change name, email, phone, resume link | `src/constants/index.js` |
| Add/remove a project | `src/data/projects.js` |
| Add/remove a skill | `src/data/skills.js` |
| Edit experience timeline | `src/data/experience.js` |
| Add a certification | `src/data/certifications.js` |
| Change colors/theme | `tailwind.config.js` |
| Change fonts | `index.html` (font links) + `tailwind.config.js` (`fontFamily`) |
| Reorder sections | `src/App.jsx` |
| Wire up the contact form | `src/sections/Contact.jsx` → `handleSubmit` (plug in Formspree/EmailJS/your API) |

---

## 6. Tech Stack

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion 11 · Lenis · React Icons

GSAP is installed and ready to use for any timeline-based animations you want to add beyond what Framer Motion covers (e.g. complex pinned scroll sequences).
