# Nikhil Rawat — Portfolio

> AI Systems Engineer, Freelance Product Builder & Street/Mountain Photographer.

An editorial dark-and-cream interactive portfolio built with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, **Three.js (`@react-three/fiber` & `@react-three/drei`)**, **Motion**, **GSAP ScrollTrigger**, and **Lenis Smooth Scroll**.

---

## Architecture & Flow

```mermaid
flowchart TB
    PRE["LaptopPreloader\nStarfield + Curved Unibody Laptop + #EDEADF Keystrokes\nSimulated git add/commit/push while preloading 3D & WebP assets"]
    STAGE["CinemaStage3D (Persistent WebGL Backdrop)\nScroll-reactive Three.js wireframe terrain & orbital artifacts"]
    HERO["00 // PrologueHero\nScroll-split display typography + smoky editorial reveal"]
    ABOUT["01 // AboutChapter\nEngineering manifesto & studio profile"]
    WORK["02 // WorkChapter\nScroll-drawn vermilion SVG spline + Flagship Systems & Freelance Productions"]
    SKILLS["03 // SkillsChapter\nExpandable capability matrix + cursor-tracking GitHubOctocatStage"]
    LENS["04 // LensChapter\nHonors & certifications ledger + 46-photo organic pinboard & archive"]
    CONTACT["05 // ContactFooterChapter\nInteractive 3D flip portrait card + Himalayan horizon aurora footer"]

    PRE -->|Upward Curtain Pull| HERO --> ABOUT --> WORK --> SKILLS --> LENS --> CONTACT
    STAGE -.-> HERO
```

---

## Key Features

- **Curved Laptop Git-Deploy Preloader (`LaptopPreloader.tsx`):**
  - Full-screen `#0C0B09` canvas with a twinkling `#EDEADF` starfield behind a curved unibody laptop.
  - Light `#EDEADF` QWERTY keyboard deck with live `#E8521A` key illumination and press depression synced to typed `git add`, `git commit`, and `git push` commands.
  - Concurrently preloads `CinemaStage3D`, web fonts, and critical `.webp` media before pulling upward to reveal `PrologueHero`.
- **Cursor-Tracking GitHub Stage (`GitHubOctocatStage.tsx`):**
  - Interactive Octocat card with spring-interpolated eye tracking, head/ear parallax, natural blinking, and live `TRACK // LOCKED` telemetry.
- **Persistent 3D Stage & Kinetic Scroll (`CinemaStage3D.tsx`, `SmoothScroll.tsx`):**
  - Lenis (`autoRaf: false`) synchronized to `gsap.ticker` for scroll-linked 3D camera/terrain motion, `PrologueHero` split typography, and `WorkChapter` SVG spline drawing.
- **WebP Asset Pipeline (`public/assets/`, `tools/optimize_images.py`):**
  - All raster photography and project media are optimized to `.webp` (`191.27 MB` → `9.47 MB` across 79 converted images; `16.5 MB` total `dist/assets/`).

---

## Featured Work & Ventures

| Category | Projects |
| --- | --- |
| **Flagship AI Systems** | **BoB (Bob & Builder)** · **Find Me** (ArcFace 512-D + FAISS) · **Bloom** |
| **Digital Venture** | **Pookie Wishes** |
| **Freelance Productions** | **Yagya Foods** · **The Falcon Tour** · **Abracore Global Pvt. Ltd.** |

---

## Project Structure

```text
├── public/
│   ├── assets/          # Optimized .webp photos, project media & PDF certificates
│   ├── js/photos.js     # Photography archive metadata
│   └── photos.html      # Dedicated street & mountain gallery page
├── src/
│   ├── components/
│   │   ├── chapters/    # PrologueHero, AboutChapter, WorkChapter, SkillsChapter, LensChapter, ContactFooterChapter
│   │   ├── three/       # CinemaStage3D, WebGLErrorBoundary
│   │   └── ui/          # LaptopPreloader, GitHubOctocatStage, PerspectiveCard3D, ProjectOrbitShowcase, EditorialCursor
│   ├── data/            # portfolio.ts (projects, skills, honors, pinboard photos)
│   └── App.tsx
└── tools/
    └── optimize_images.py
```

---

## Local Development & Build

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Type-check (tsc -b) + production bundle -> dist/
npm run preview  # Preview production build locally
```
