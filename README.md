# Nikhil Rawat // 3D Systems, Ventures & Photography Portfolio

An editorial dark-and-cream 3D interactive portfolio built with **React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + Three.js (`@react-three/fiber` & `@react-three/drei`) + GSAP ScrollTrigger + Lenis Smooth Scroll**.

---

## Architecture & Chapters

```mermaid
flowchart TB
    STAGE["CinemaStage3D (Persistent WebGL Backdrop)\nScroll-reactive Three.js wireframe mountain ridges + metallic monoliths + orbital rings"]
    HERO["00 // PrologueHero\nStacked Syne display typography + Himalayan Peak interactive 3D arch portrait + 8-artifact Orbit Stage"]
    ABOUT["01 // AboutChapter\nAsymmetric curved arch studio portrait + editorial serif-sans manifesto"]
    WORK["02 // WorkChapter\nScroll-drawn vermilion SVG spline + alternating showcases:\nBoB AI OS · Find Me · Bloom · Pookie Wishes · Yagya Foods · The Falcon Tour · Abracore Global\n+ Interactive BobTelemetryStage UI"]
    SKILLS["03 // SkillsChapter\nExpandable engineering capability accordion & ABESEC CSE profile"]
    LENS["04-05 // LensChapter\nInverted cream certification ledger + Interactive 3D Spatial Photo Exhibition + Hyperframes Film Reel"]
    CONTACT["06 // ContactFooterChapter\nRising cream circular dome canvas + Print-ready ATS Resume Spec modal"]

    STAGE -.-> HERO --> ABOUT --> WORK --> SKILLS --> LENS --> CONTACT
```

---

## Highlights

- **Interactive Three.js 3D Stages:** Above-the-fold draggable 8-artifact 3D ring (`HeroCanvas3D.tsx`), curved 3D museum exhibition (`PhotoCarousel3D.tsx`), cursor-tracked 3D card tilt (`PerspectiveCard3D.tsx`), and scroll-driven 3D terrain backdrop (`CinemaStage3D.tsx`), all capped at `dpr={[1, 1.5]}` with `WebGLErrorBoundary`, `IntersectionObserver` idle pausing, and `prefers-reduced-motion` fallbacks.
- **Kinetic Scroll Choreography:** Lenis (`autoRaf: false`) synchronized to `gsap.ticker`, powering the scroll-drawn SVG spline in `WorkChapter.tsx` and horizontal desktop Light Table strip in `LensChapter.tsx`.
- **Authentic Media Showcase:** Embedded live captures and `.mp4` reels across **BoB**, **Find Me**, **Bloom**, **Pookie Wishes**, **Yagya Foods**, **The Falcon Tour**, and **Abracore Global Pvt. Ltd.**
- **Print-Ready ATS Resume Spec:** Instant 1-page printable resume modal (`ResumeSpecModal.tsx`).

---

## Local Development & Build

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build -> dist/
```
