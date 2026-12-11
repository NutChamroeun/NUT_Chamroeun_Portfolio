# NUT CHAMROEUN — React.js Portfolio

A modular React.js (Vite) portfolio featuring an editorial studio aesthetic, 60fps Eldritch cursor canvas, 3D motion portrait stage with IndexedDB persistence, scroll-velocity kinetic marquee, interactive sparkline, filterable project showcase, and glassmorphic modals.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

## Project Structure

```text
nut-chamroeun-portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/
    │   └── portfolioData.js
    ├── utils/
    │   └── storage.js
    └── components/
        ├── AboutSection.jsx
        ├── AchievementsSection.jsx
        ├── BentoBar.jsx
        ├── BusinessSection.jsx
        ├── ContactModal.jsx
        ├── EldritchCursorCanvas.jsx
        ├── Footer.jsx
        ├── HeroSection.jsx
        ├── IntroCurtain.jsx
        ├── KineticMarquee.jsx
        ├── Navbar.jsx
        ├── PortraitStage.jsx
        ├── ProjectModal.jsx
        ├── ProjectsSection.jsx
        ├── SkillsSection.jsx
        └── Toast.jsx
```

## Features

- **Click-to-Edit Hero Name**: Click on `NUT` or `CHAMROEUN` to edit inline; persists in `localStorage` and syncs with the Navbar and Footer.
- **3D Portrait Stage**: Hover for 3D tilt & glare, drag-and-drop an image, paste from clipboard (`Ctrl+V`), or click the bottom-right camera button. Persists locally via `IndexedDB`.
- **Eldritch Cursor Canvas**: Always-on 60fps Canvas cursor with hover focus expansion and click-and-hold Time Stone emerald surge.
- **Interactive Weather Sparkline**: Hover/scrub across the chart in the Bento bar to inspect daily accuracy and temperature points.
- **Filterable Projects & Modals**: Filter across `All`, `Backend`, `Frontend`, and `Full-Stack` with a morphing pill indicator and detail modals.
