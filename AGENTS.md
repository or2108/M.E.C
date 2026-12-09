
# M.E.C Medical Esthetic · Shirley Yamin — Web Design, 3D & UI Guidelines

## 1. Core Brand Identity & Creative Direction
- **Aesthetic:** Ultra-luxury clinical medical aesthetics (Aesop meets modern dermatological luxury). Never use generic templates or "AI slop" patterns.
- **Skills Standards:**
  - **`taste-skill`:** High-taste visual curation, dramatic editorial typography, intentional whitespace, and restrained, purposeful motion (one hero entrance, one dealt moment per section).
  - **`impeccable`:** Flawless spatial hierarchy, crisp `1px` subtle hairline borders, high contrast legibility, and zero visual overlaps across viewports.
  - **`emilkowalski/skills`:** Tactile, hardware-accelerated physics-based micro-interactions (`cubic-bezier` spring curves), magnetic CTAs, and smooth 60fps scroll choreography.

## 2. Color Palette & Materials
- **Primary Dark:** Deep Charcoal (`#0A0F0C`)
- **Primary Light:** Warm Alabaster (`#FDFBF5`)
- **Accents:** Burnished Champagne Gold (`#B8956A`), Stone (`#D4C9B8`), Clinical Pearl (`#E8E4DD`), Deep Sage (`#3D4E43`)
- **Liquid Glass:** Multi-layer translucent surfaces (`backdrop-filter: blur`), subtle caustic light reflections, and specular hover glares—never flat opacity boxes.

## 3. Hebrew RTL & Editorial Typography
- **Document Root:** Always enforce `dir="rtl"` and `lang="he"` on `<html>`.
- **Fonts:**
  - Hebrew Display / Headings: `Frank Ruhl Libre` at dramatic editorial scale.
  - Hebrew UI / Body: `Heebo` / `Assistant` with generous line-height and high contrast.
  - Latin / Brand Marks (`M.E.C`): `Cormorant` serif/display accents.
- **RTL Layout Discipline:**
  - Header alignment: Place the circular `M.` brand emblem on the **right**, and the hamburger menu + shopping bag icons on the **left**.
  - All arrows, badges, and step numbers (`01`–`06`) must align naturally to Hebrew RTL flow.

## 4. 3D World & Scroll Choreography
- **Hero Centerpiece:** Lightweight, interactive 3D serum sphere / cellular droplet with subsurface scattering and subtle golden wireframe accents, driven by mouse movement and `GSAP ScrollTrigger`.
- **Mobile 3D & Legibility Rules (Critical):**
  - Keep golden 3D wireframe lines behind text at low opacity (`<= 0.18`) or blurred so Hebrew headlines and paragraphs remain 100% crisp and readable.
  - Maintain clear vertical spacing between the 3D sphere and subtitles underneath it—never allow text to collide with the orb's lower edge.
  - Simplify heavy shaders on mobile devices to guarantee smooth 60fps performance.

## 5. Layout, Spacing & Floating Controls
- **Mobile-First Responsive:** Built with modern CSS Flexbox and Grid, generous negative space, and clean `1px` borders.
- **Floating Widgets Clearance:** Add sufficient bottom padding (`padding-bottom`) to Hero and Footer sections, and position floating WhatsApp and Accessibility buttons cleanly so they **never overlap** primary/secondary CTA buttons (such as *"לתפריט הטיפולים"*).
- **Interactive Cards:** Apply subtle 3D perspective tilt (`rotateX/Y`) and cursor-following light glares on the 6 treatment cards, 3-step protocol, and product cards.

## 6. Content & Business Integrity
- Preserve 100% of Shirley Yamin's exact Hebrew copy, clinical treatments, starting prices (`₪`), product catalog (`Dr. Kadir`, `PHD`, `Pharm Foot`), Google reviews (`4.8★`), and Kfar Yona clinic contact details (`054-441-0760`, שדרות מנחם בגין 56). Do not alter or invent medical claims.
