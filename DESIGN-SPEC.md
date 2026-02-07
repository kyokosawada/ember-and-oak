# Restaurant Site - Design Specification

## Concept

An upscale fine-dining restaurant and cocktail bar. Think moody, atmospheric, and luxurious — the kind of place with dim lighting, exposed brick, craft cocktails, and a tasting menu. The website should feel like stepping into the restaurant itself: intimate, refined, and sensory.

**Inspiration:** Canlis, Noma, Eleven Madison Park, Le Bernardin websites. Award-winning restaurants that use dramatic photography, restrained typography, and dark palettes to convey exclusivity.

---

## Color Palette

| Role | Color | Hex | Tailwind Config Key |
|------|-------|-----|---------------------|
| Background (Primary) | Near Black | `#0A0A0A` | `bg-primary` |
| Background (Secondary) | Charcoal | `#1A1A1A` | `bg-secondary` |
| Background (Card/Surface) | Dark Gray | `#242424` | `bg-surface` |
| Text (Primary) | Warm White | `#F5F0EB` | `text-primary` |
| Text (Secondary) | Muted Cream | `#B8AFA6` | `text-secondary` |
| Accent (Gold) | Antique Gold | `#C9A96E` | `accent` |
| Accent (Gold Light) | Light Gold | `#D4B98A` | `accent-light` |
| Accent (Burgundy) | Deep Burgundy | `#6B1D2A` | `accent-burgundy` |
| Border | Subtle Gray | `#333333` | `border-subtle` |
| Overlay | Black 70% | `rgba(0,0,0,0.7)` | `overlay` |

### Usage Guidelines
- Gold is used sparingly for headings, dividers, hover states, and CTAs
- Burgundy appears as accent on wine-related sections and subtle gradients
- The dominant palette is dark backgrounds with warm white text
- Never use pure white (#FFFFFF) — always warm cream tones

---

## Typography

### Font Pairing
- **Headings:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) — Elegant high-contrast serif with dramatic curves
- **Body / UI:** [Lato](https://fonts.google.com/specimen/Lato) — Clean, warm humanist sans-serif with excellent readability

### Scale

| Element | Font | Size (Desktop) | Size (Mobile) | Weight | Tracking |
|---------|------|----------------|---------------|--------|----------|
| Hero Title | Playfair Display | 72px / 4.5rem | 40px / 2.5rem | 700 | 0.02em |
| Section Title | Playfair Display | 48px / 3rem | 32px / 2rem | 700 | 0.01em |
| Subsection Title | Playfair Display | 32px / 2rem | 24px / 1.5rem | 600 | 0.01em |
| Menu Item Name | Playfair Display | 20px / 1.25rem | 18px / 1.125rem | 600 | 0 |
| Body Text | Lato | 16px / 1rem | 16px / 1rem | 400 | 0 |
| Body Small | Lato | 14px / 0.875rem | 14px / 0.875rem | 400 | 0.01em |
| Button Text | Lato | 14px / 0.875rem | 14px / 0.875rem | 600 | 0.15em |
| Nav Links | Lato | 14px / 0.875rem | 16px / 1rem | 400 | 0.1em |
| Caption / Label | Lato | 12px / 0.75rem | 12px / 0.75rem | 400 | 0.15em |

### Typography Rules
- All button text and nav links are UPPERCASE with wide letter-spacing
- Headings use normal case (capitalize first word only for elegance)
- Line height for body: 1.7; for headings: 1.2
- Menu prices aligned right with Lato tabular numbers

---

## Layout Structure

### 1. Navigation (Fixed/Sticky)
- Transparent on hero, transitions to solid dark background on scroll
- Logo (text-based, Playfair Display) centered or left-aligned
- Nav links: Menu, Reservations, Gallery, About, Contact
- "Reserve a Table" CTA button with gold border on far right
- Mobile: Hamburger menu with full-screen overlay, items fade in staggered

### 2. Hero Section
- Full-viewport height (100vh)
- Dramatic background: dark, atmospheric restaurant interior photo
- Subtle parallax or slow ken-burns zoom effect on the image
- Centered text overlay: Restaurant name in large Playfair Display
- Tagline underneath in Lato (e.g., "Modern American Fine Dining")
- Scroll indicator (subtle animated chevron at bottom)
- Optional: Soft gradient overlay from bottom for text legibility

### 3. Introduction / Philosophy
- Split layout: Image on one side, text on the other
- Chef's philosophy or restaurant story (2-3 short paragraphs)
- Gold decorative divider (thin line or minimal ornament)
- Pull quote in italic Playfair Display

### 4. Menu Highlights
- Section title: "The Menu" or "A Taste of What Awaits"
- 2-3 menu categories shown (Starters, Mains, Desserts) as tabs or accordion
- Each item: Name (Playfair), Description (Lato), Price (right-aligned)
- Gold separator lines between items
- "View Full Menu" CTA button at bottom
- Optional: Subtle background texture (dark linen or grain)

### 5. Gallery / Atmosphere
- Masonry or asymmetric grid of photos (food, drinks, interior, ambiance)
- Images reveal on scroll with fade-up animation
- Hover: Slight zoom with overlay caption
- 6-8 images, mix of landscape and portrait
- Optional lightbox on click

### 6. Reservations
- Prominent section with contrasting background (slightly lighter dark or with subtle texture)
- Reservation form: Date, Time, Party Size, Name, Email, Special Requests
- Gold-bordered input fields on dark background
- Submit button: Solid gold background with dark text
- Alternative: "Call to Reserve" with phone number
- Decorative element: Small illustration or gold border frame

### 7. Testimonials / Press
- 2-3 rotating quotes from critics, Michelin, or guests
- Large italic Playfair Display text
- Star ratings in gold
- Source attribution below each quote

### 8. Location & Hours
- Split: Google Maps embed (dark-styled) on one side, hours + address on the other
- Operating hours in clean tabular format
- Address with subtle map pin icon
- "Get Directions" link

### 9. Footer
- Minimal, dark
- Logo, address, phone, email
- Social media icons (Instagram, Facebook) in gold
- Newsletter signup (small inline form)
- Copyright notice
- Links: Privacy Policy, Accessibility

---

## Key UI Components

### Buttons
- **Primary:** Gold border, transparent background, gold text. On hover: fills gold with dark text. Transition: 300ms ease
- **Secondary:** White/cream border, transparent background. On hover: fills white with dark text
- **CTA:** Solid gold background, dark text. On hover: slightly lighter gold

### Cards
- Dark surface background (#242424)
- Subtle border (#333333) or no border with soft shadow
- Rounded corners: 4px (subtle)
- Hover: Slight lift with box-shadow enhancement

### Dividers
- Thin gold lines (1px), sometimes with a small diamond or dot ornament in center
- Used between menu items and sections

### Input Fields
- Dark background (#1A1A1A)
- Gold border on focus, subtle gray border default
- Cream text, muted placeholder
- No harsh focus rings — use gold glow/border

### Navigation Overlay (Mobile)
- Full-screen dark overlay with centered nav links
- Links appear staggered with fade-in animation
- Close button (X) in top-right

---

## Animation & Interaction Ideas

### Page Load
- Logo fades in first (0.5s delay)
- Hero text fades up with slight translate-y (staggered, 0.3s between elements)
- Navigation slides in from top

### Scroll Animations (use Intersection Observer or Framer Motion)
- **Fade Up:** Default for all section entries — opacity 0 to 1, translate-y 30px to 0
- **Stagger:** Menu items, gallery images, and testimonials stagger in (100ms delay each)
- **Parallax:** Hero image subtle parallax (background-attachment or transform)
- **Scale reveal:** Gallery images scale from 0.95 to 1 on enter

### Hover Effects
- **Navigation links:** Underline slides in from left (width animation)
- **Gallery images:** Scale 1.05 with dark overlay and caption text appearing
- **Buttons:** Background fill transition (300ms ease-in-out)
- **Menu items:** Subtle gold highlight on the item name

### Transitions
- Page sections: `transition-all duration-700 ease-out`
- Buttons: `transition-all duration-300 ease-in-out`
- Navigation background: `transition-colors duration-500`

### Special Effects
- Subtle grain/noise texture overlay on hero (CSS background with low opacity)
- Cursor: Consider custom cursor on desktop (small gold dot) — optional, test for usability
- Scroll-linked navigation opacity change

---

## Image Direction

### Photography Style
- **Mood:** Dark, warm, atmospheric — think candlelit, shallow depth of field
- **Color grading:** Warm highlights, deep shadows, desaturated midtones
- **Composition:** Close-ups of plated dishes, wide shots of moody interiors

### Placeholder Sources (Unsplash search terms)
- `fine dining` — Plated dishes with artistic presentation
- `restaurant interior dark` — Moody atmospheric shots
- `cocktail bar` — Craft cocktails with dramatic lighting
- `chef cooking` — Behind the scenes kitchen moments
- `wine cellar` — Rows of bottles, candlelit ambiance
- `table setting elegant` — Place settings, linen, glassware

### Image Specifications
- Hero: 1920x1080 minimum, optimized WebP with fallback
- Gallery: Mix of 16:9 and 4:5 aspect ratios
- Menu/food photos: Square or 4:3
- All images should use `object-fit: cover` and have subtle dark overlay when used as backgrounds

---

## Inspiration References

- **[Canlis](https://canlis.com)** — Minimalist fine dining, stunning photography, restrained layout
- **[Noma](https://noma.dk)** — Seasonal photography, calm and clean, nature-connected
- **[Eleven Madison Park](https://www.elevenmadisonpark.com)** — Elegant, dark palette, refined type
- **[Awwwards Restaurant Category](https://www.awwwards.com/websites/hotel-restaurant/)** — Award-winning hospitality designs
- **[Girl & The Goat](https://www.girlandthegoat.com)** — Engaging narrative, compelling imagery

---

## Technical Notes

- Use Next.js Image component for all images (automatic optimization)
- Implement lazy loading for gallery section
- Hero video (optional) should be muted autoplay with poster image fallback
- Dark-themed Google Maps using Snazzy Maps or Google Maps styling API
- Consider using Framer Motion for scroll animations (lightweight, React-native)
- Reservation form can be static (no backend needed for portfolio — just show the UI)
- Ensure contrast ratios meet WCAG AA for all text on dark backgrounds
