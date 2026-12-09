# M.E.C – שירלי ימין | Medical Esthetic

אתר תדמית וקליניקה לקוסמטיקה רפואית וחנות מוצרי טיפוח מתקדמת.

## 🎨 Design System - Clinical Luxury Aesthetic (2026)

### Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| `--bg-main` | `#FDFBF7` | Primary background (Alabaster) |
| `--bg-card` | `#FFFFFF` | Cards, modals, surfaces |
| `--bg-secondary` | `#F3EFE9` | Section alternates (Warm Stone) |
| `--bg-tertiary` | `#EBE6DD` | Deeper accents |
| `--bg-dark` | `#1C1A18` | Dark CTAs, header text (Deep Charcoal) |
| `--text-main` | `#1C1A18` | Primary text |
| `--text-muted` | `#4A443E` | Secondary text |
| `--text-light` | `#8A8176` | Muted/caption text |
| `--gold` | `#B8965E` | Primary accent (Champagne Gold) |
| `--gold-dark` | `#9D7D4A` | Gold hover states |
| `--gold-subtle` | `rgba(184,150,94,0.08)` | Gold backgrounds |
| `--gold-border` | `rgba(184,150,94,0.35)` | Gold borders |
| `--sage` | `#6B8E7E` | Clinical trust accent |
| `--border-whisper` | `rgba(28,26,24,0.06)` | Subtle borders |
| `--border-soft` | `rgba(28,26,24,0.10)` | Standard borders |

### Typography
- **Headings (Hebrew)**: `Frank Ruhl Libre` — 300–800 weights
- **Body/UI (Hebrew)**: `Heebo` — 300–700 weights
- **Latin/English**: `Cormorant Garamond` — 300–600, italic

### Fluid Type Scale
```css
--fs-xs: 0.75rem   (12px)
--fs-sm: 0.875rem  (14px)
--fs-base: 1rem    (16px)
--fs-md: 1.125rem  (18px)
--fs-lg: 1.25rem   (20px)
--fs-xl: 1.5rem    (24px)
--fs-2xl: 2rem     (32px)
--fs-3xl: 2.5rem   (40px)
--fs-4xl: 3.5rem   (56px)
--fs-5xl: 5rem     (80px)
```

### Border Radius
```css
--radius-xs: 4px
--radius-sm: 8px
--radius-md: 12px
--radius-lg: 18px
--radius-xl: 28px
--radius-2xl: 40px
--radius-pill: 100px
```

### Shadows
```css
--shadow-whisper: 0 1px 3px rgba(28,26,24,0.02)
--shadow-subtle:  0 4px 12px rgba(28,26,24,0.035)
--shadow-soft:    0 8px 24px rgba(28,26,24,0.05)
--shadow-card:    0 12px 32px rgba(28,26,24,0.06)
--shadow-hover:   0 20px 48px rgba(28,26,24,0.09)
--shadow-gold:    0 12px 32px rgba(184,150,94,0.15)
```

### Transitions
```css
--transition-fast:  0.15s cubic-bezier(0.16, 1, 0.3, 1)
--transition-base:  0.3s  cubic-bezier(0.16, 1, 0.3, 1)
--transition-smooth: 0.45s cubic-bezier(0.16, 1, 0.3, 1)
--transition-slow:  0.6s  cubic-bezier(0.16, 1, 0.3, 1)
```

## 📁 File Structure

```
├── index.html          # Homepage - Editorial luxury hero, treatments overview, trust signals
├── about.html          # About Shirley - Bio, philosophy, 3 pillars, clinic location
├── treatments.html     # Treatment menu - 6 typographic cards with pricing
├── pricing.html        # Full price list - Clean table with value proposition
├── shop.html           # E-commerce - Filterable product grid, cart, WhatsApp checkout
├── product.html        # Product detail - Image, specs, ingredients, add to cart
├── booking.html        # 4-step booking wizard - Service, calendar, details, WhatsApp send
├── contact.html        # Contact methods - WhatsApp, phone, map, hours
├── updating.html       # Maintenance page
├── shared.css          # Complete design system + all components (single source of truth)
├── nav.js              # All interactions: nav, cart, modals, a11y, booking wizard
├── products.js         # Product catalog (1000+ items across Dr. Kadir, PHD, Pharm Foot)
├── images/             # Product images organized by brand
└── AGENTS.md           # Development guidelines
```

## ♿ Accessibility (WCAG 2.1 AA)

Built-in accessibility panel with:
- **Font Scaling**: 100% → 110% → 120% → 130%
- **High Contrast Mode**: WCAG AAA dark theme
- **Grayscale Mode**: Full desaturation
- **Highlight Links**: Underline + outline all interactive elements
- **Readable Font**: System font stack with increased letter-spacing

All settings persist in `localStorage` and apply immediately via `html` attribute modifiers.

## 🛒 E-Commerce Features

- **Client-side cart** with `localStorage` persistence
- **Product modal** with full details, ingredients, usage
- **WhatsApp checkout** - Pre-filled order message with line items
- **Real-time search & filtering** by brand (Dr. Kadir / PHD / Pharm Foot)
- **Sticky filter bar** (collapsible on mobile)
- **Responsive product grid**: 4 / 3 / 2 / 1 columns

## 📱 Responsive Breakpoints

| Breakpoint | Columns | Notes |
|------------|---------|-------|
| ≥ 1280px | 4 | Full desktop |
| 1024–1279px | 3 | Tablet landscape |
| 768–1023px | 2 | Tablet portrait |
| 480–767px | 2 | Large mobile |
| < 480px | 1 | Mobile |

## 🚀 Key Components

### Header
- Fixed, backdrop-blur, scroll-aware
- Personal notice bar (collapses on scroll)
- RTL mobile drawer (slide from right)
- Cart badge + WhatsApp CTA

### Hero (index.html)
- Editorial split layout (content + visual)
- Floating trust badges with gentle animation
- Multi-CTA group (WhatsApp primary)
- Trust indicator strip

### Treatment Cards
- Typographic minimalist (no stock photos)
- Accent border animation on hover
- Price + CTA aligned bottom

### Product Cards
- 1:1 image container with zoom on hover
- Truncated name/description (line-clamp)
- Add to cart + details link

### Booking Wizard (booking.html)
- 4 steps: Service → Date/Time → Details → Confirm
- Hebrew calendar with disabled past/weekend days
- Time slot grid
- WhatsApp handoff with pre-filled message

## 🔧 JavaScript Architecture

**nav.js** — Single module handling:
- Header scroll state & CSS variable sync
- Mobile drawer (RTL, scroll lock, focus trap)
- IntersectionObserver reveal animations
- Smooth scroll for anchor links
- Toast notifications
- Cart drawer (open/close, render, quantity, WhatsApp send)
- Product modal (open/close, render, add to cart)
- Accessibility panel (5 features, localStorage, focus trap)
- Netlify badge auto-removal

**booking.html inline script** — Wizard state machine:
- Step validation & navigation
- Calendar rendering (Hebrew months/days)
- Time slot selection
- Summary building & WhatsApp URL generation

## 📦 Deployment Notes

- **No build step** — Pure HTML/CSS/JS
- **Static hosting ready** (Netlify, Vercel, GitHub Pages, Apache, Nginx)
- **Images**: Product images in `images/products/[Brand]/`
- **Fonts**: Google Fonts (preconnect in HTML)
- **Icons**: Font Awesome 6.5.1 (CDN)

## 🛡️ Browser Support

- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Uses modern CSS: `clamp()`, `:focus-visible`, `aspect-ratio`, `grid`, `backdrop-filter`
- Graceful degradation for older browsers via progressive enhancement

## 📝 Development Guidelines

See `AGENTS.md` for:
- RTL & Hebrew typography requirements
- Visual hierarchy & layout principles
- Component polish standards
- Code organization principles