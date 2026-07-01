# Design System: Tarneit Fresh Meats Website
**Project ID:** tarneit-fresh-meats-website

## 1. Visual Theme & Atmosphere
The Tarneit Fresh Meats website is designed around a **dark, premium, artisanal, and authentic** aesthetic. It moves away from generic, clinical white butcher designs in favor of a rich, moody dining-room atmosphere that showcases premium meat preparation as an expert craft. 
The system enforces:
- **Visual Density:** Level 4 (Airy/Art Gallery). Generous margins, lots of negative space, and large header paddings.
- **Design Variance:** Level 8 (Asymmetric). Integrates staggered cards, masonry-style layouts, and offset content grids.
- **Materiality:** Light frosted glassmorphism overlays with subtle refracting borders are used on scrolling banners and floating highlights, resting over content layers.

## 2. Color Palette & Roles
The color system relies on desaturated warm neutrals paired with bold, focused brand colors. No neon or purple gradients are permitted. A global **Brick Red** scale is established:
- **Global Brick Red Scale:**
  - `50`: `#fdf4f3`
  - `100`: `#fce9e7`
  - `200`: `#f8d4d3`
  - `300`: `#f2b1af`
  - `400`: `#ea8282`
  - `500`: `#dd5659`
  - `600`: `#cb3d47` (Brand Red Primary)
  - `700`: `#a82834` (Brand Red Dark)
  - `800`: `#8d2431`
  - `900`: `#792230`
  - `950`: `#430e15` (Deep Cacao Wine accent)
- **Deep Off-Black Cacao (#120808):** The universal dark background canvas.
- **Dark Chocolate Cacao (#2A1515):** The card, panel, and content container background base.
- **Brand Red Primary (Brick Red 600 - #cb3d47):** The primary interactive accent. Used for main CTA fills, buttons, and high-priority action frames.
- **Brand Red Dark (Brick Red 700 - #a82834):** Used as a hover/active state shift for primary brand red actions.
- **Halal Accent Gold (#D4AF37):** Used for premium status borders, badge frames, and headers requiring traditional authority.
- **Spiritual Halal Green (#2C5F2D):** Dedicated exclusively to halal trust markings, certification badges, and product availability states.
- **Soft Linen White (#FFF5F0):** High-contrast header and title typography.
- **Warm Linen Beige (#E5DDD5):** Default body copy, descriptions, and secondary labels.

## 3. Typography Rules
A curated two-font pairing is enforced to establish visual hierarchy between creative/editorial headings and clean user interface copy:
- **Display & Headings:** Set in **Roboto Slab** (serif). Used at weights `600` and `700` with tracking tightened (`tracking-tight`) to evoke the feel of premium traditional butcher menus and editorial recipes.
- **Body & Interface UI:** Set in **Nunito** (rounded sans-serif). Used at weight `400` (body) and `600` (bold UI states) for buttons, forms, metadata tags, and paragraph copy.

## 4. Component Stylings
- **Buttons:** Fills are solid brand red (#cb3d47) with a scaling transform (`hover:scale-[1.02] active:scale-[0.98]`) for tactile push feedback. Shapes are either rounded rectangles (`rounded-lg`) or capsules (`rounded-full`).
- **Cards/Containers:** Styled with rounded corners (`rounded-2xl` or `rounded-3xl`), border outlines in brand red or gold at low opacity (10–20%), and a wide-spreading soft shadow.
- **Inputs/Forms:** Input labels must sit above input fields in small, uppercase bold letters. Inputs use a rich dark background (`bg-[#120808]/90`), subtle red outline (`border-brand-red/20`), and focus border transitions (`focus:border-[#D4AF37]`).
- **Glassmorphism Panels:** Frosted cards are styled using semi-transparent white backgrounds (`bg-white/85` or `bg-white/80`), backdrop blur (`backdrop-blur-md`), and a subtle 1px border (`border-white/40`) that mimics physical edge refraction.

## 5. Layout Principles
- **Asymmetry & Bento Grids:** Grid components use fractional structures (e.g. 6 columns split into 4-column and 2-column cells) to display featured items.
- **Staggered Orchestration:** Rows of equal cards are broken up using vertical offset classes (`lg:translate-y-4`, `lg:-translate-y-4`) to make layouts feel alive.
- **Mobile Safe Fallback:** On viewport sizes `< 768px` (mobile), layouts aggressively collapse to a single-column layout (`w-full`, `px-4`, `py-8`) to prevent overflow issues.
