# Design System: The Kinetic Monolith

## 1. Overview & Creative North Star
**Creative North Star: The Kinetic Monolith**
This design system moves away from the "generic electronics store" aesthetic and toward a high-end, editorial digital experience. It treats high-performance hardware as art. The "Kinetic Monolith" philosophy relies on heavy, dark atmospheric volumes (the Monolith) pierced by precise, vibrant data-light (the Kinetic). 

We break the standard commercial "box-on-grid" layout through **intentional asymmetry**. Hero sections should feature overlapping elements—where typography passes behind hardware renders and glass navigation panels float independently of the background. The goal is to make the user feel they are operating a high-end terminal, not just browsing a shop.

---

## 2. Colors
The palette is rooted in deep space visuals, utilizing a range of navies and "electric" accents to simulate illuminated hardware in a dark room.

### The Palette (Material Design Tokens)
*   **Surface/Background:** `surface` (#0c1324) – The base vacuum.
*   **Primary/Action:** `primary` (#adc6ff) – The electric pulse.
*   **Secondary/Support:** `secondary` (#b7c6f1) – Subdued technical accents.
*   **Accents/States:** `tertiary` (#ffb4a9) for high-alert/sale states; `success` (#22c55e) for availability.

### The "No-Line" Rule
**Strict Prohibition:** Do not use 1px solid borders to separate sections. Structure must be defined through:
1.  **Background Shifts:** Transition from `surface` to `surface-container-low` (#151b2d) to define a new content area.
2.  **Tonal Transitions:** Use large, soft radial gradients of `primary-container` (#4d8eff) at 5% opacity to "spotlight" specific content zones.

### The "Glass & Gradient" Rule
To achieve the premium futuristic feel, all navigation and floating overlays must utilize **Glassmorphism**. 
*   **Value:** Use `surface-container-highest` (#2e3447) at 60% opacity.
*   **Effect:** Apply a `backdrop-blur` of 12px–20px. 
*   **Signature Texture:** Use a linear gradient for main CTAs transitioning from `primary` (#adc6ff) to `primary-container` (#4d8eff) at a 45-degree angle. This adds "soul" and depth that a flat fill cannot provide.

---

## 3. Typography
The typography strategy creates a high-contrast hierarchy, blending the technical rigidity of "Space Grotesk" with the modern legibility of "Inter."

*   **Display & Headlines (`display-lg` to `headline-sm`):** Utilizes **Space Grotesk**. This typeface provides a brutalist, futuristic edge. Use wide letter-spacing (-0.02em) and uppercase for `headline-sm` to mimic technical readouts.
*   **Body & Titles (`title-lg` to `body-sm`):** Utilizes **Inter**. This is our workhorse for readability. 
*   **Editorial Polish:** Pair a massive `display-lg` product name with a tiny, high-contrast `label-md` serial number or spec-tag. The extreme difference in scale is what creates the "Editorial" feel.

---

## 4. Elevation & Depth
In this system, depth is biological and ambient, not artificial.

*   **The Layering Principle:** 
    *   **Base:** `surface` (#0c1324)
    *   **Sectioning:** `surface-container-low` (#151b2d)
    *   **Interactive Cards:** `surface-container-highest` (#2e3447)
    *   By stacking these, we create hierarchy through value shifts rather than lines.
*   **Ambient Shadows:** For elements that must float (Modals/Hovering Cards), use a 40px blur shadow colored with a 10% opacity version of `primary`. This mimics the "glow" of a monitor reflecting off a surface.
*   **The "Ghost Border" Fallback:** If accessibility requires a container edge, use the `outline-variant` token (#424754) at **15% opacity**. It should be felt, not seen.
*   **Glow Effects:** Primary buttons and active states should have a `box-shadow: 0 0 15px 2px rgba(173, 198, 255, 0.3)`. This "pulse" makes the UI feel powered-on.

---

## 5. Components

### Buttons (The "Power Cells")
*   **Primary:** Sharp corners (`rounded-none` or `md: 4px`). Gradient fill (`primary` to `primary-container`). Hover state triggers a `glow` animation.
*   **Secondary:** No background. A "Ghost Border" (15% opacity `outline-variant`) that becomes 100% opaque on hover.
*   **Tertiary:** All caps `label-md` text with a small `primary` square icon prefix.

### Cards & Lists (The "Data Sheets")
*   **Cards:** Forbid divider lines. Use `surface-container-low` for the card body and `surface-container-high` for the header/footer area.
*   **Spacing:** Use generous internal padding (`24px` to `32px`) to let high-end product photography breathe.
*   **Interactions:** On hover, the card should scale slightly (1.02x) and the "Ghost Border" opacity should increase.

### Input Fields (The "Command Line")
*   **Styling:** Bottom-border only or a very subtle `surface-container-lowest` fill. 
*   **Focus:** When active, the bottom border glows `primary` and a subtle radial gradient appears behind the text.

### Glass Navigation
*   Fixed at the top, using the Glassmorphism rule. The active link is indicated by a `primary` glow dot beneath the text, not an underline.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical layouts. Place a product image off-center and let the text wrap into the negative space.
*   **Do** use "Orbitron" (or Space Grotesk) sparingly for impact—it is a spice, not the main ingredient.
*   **Do** ensure high-contrast ratios. In a dark theme, `on-surface` (#dce1fb) must remain crisp against all surface tiers.

### Don't:
*   **Don't** use standard "Material Design" rounded buttons (24px+). Keep it sharp (4px-8px) to maintain the "Technical" edge.
*   **Don't** use 100% white (#FFFFFF) for body text. Use `on-surface-variant` (#c2c6d6) to reduce eye strain and maintain the atmospheric mood.
*   **Don't** ever use a standard grey drop shadow. Shadows must always be tinted with the background navy or accent blue.

### Technical Note on Animations
All interactive transitions should use a `cubic-bezier(0.16, 1, 0.3, 1)` easing curve. This "out-heavy" easing feels precise and engineered, like high-end camera shutter or hydraulic movement.