# Design System Specification: The Artisanal Blueprint

## 1. Overview & Creative North Star
**Creative North Star: "The Architectural Editorial"**

This design system moves away from the "industrial warehouse" aesthetic common in construction and instead adopts the feel of a high-end architectural firm. We are blending the raw reliability of BTP (Bâtiment et Travaux Publics) with the precision of a master craftsman.

The system breaks the standard "bootstrap" grid by utilizing **intentional asymmetry** and **tonal layering**. Rather than rigid columns, we use wide gutters and overlapping elements to mimic architectural blueprints. This creates a sense of "planned space" and local authenticity, reflecting the skilled work of Le Gall Eric in Pont-Audemer.

---

## 2. Colors: Tonal Depth & Soul
We avoid the flat, sterile look of digital templates. Our palette is rooted in the "No-Line Rule," where hierarchy is established through surface transitions rather than harsh strokes.

### Core Palette
*   **Background (`#faf8ff`):** Our canvas. It is a warm, "paper-white" that feels more organic and less digital than pure hex white.
*   **Primary (`#0037b0` / `#1d4ed8`):** Representing the "Strong Blue" of structural integrity. Used for the most critical actions.
*   **On-Surface (`#131b2e` / `#0f172a`):** A Deep Navy for text, providing high-contrast readability that feels more premium than standard black.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to separate sections.
Boundaries must be defined through background shifts. For instance, a section showcasing a project should transition from `surface` to `surface_container_low`. This creates a seamless, "molded" look rather than a fragmented one.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. To create depth without shadows:
1.  **Base:** `surface` (`#faf8ff`)
2.  **Sectioning:** `surface_container_low` (`#f2f3ff`)
3.  **Floating Elements/Cards:** `surface_container_highest` (`#dae2fd`)

### The Glass & Gradient Rule
To inject "visual soul," primary CTAs should not be flat. Use a subtle linear gradient from `primary` to `primary_container` (Top-Left to Bottom-Right) to give buttons a slight metallic or polished stone sheen. For floating navigation or over-image labels, apply **Glassmorphism**: `surface` color at 70% opacity with a `20px` backdrop-blur.

---

## 3. Typography: The Editorial Scale
We use **Inter** exclusively, but we manipulate its weight and tracking to create a sophisticated hierarchy.

*   **Display (Large Scale):** Use `display-lg` (3.5rem) with `-0.02em` letter-spacing. This mimics the bold headers of an architectural magazine.
*   **Headlines:** Use `headline-md` (1.75rem) for service titles. These should feel authoritative and grounded.
*   **Body:** `body-lg` (1rem) is our workhorse. Ensure a line-height of `1.6` to provide the "breathing room" required for a premium experience.
*   **Labels:** `label-md` (0.75rem) should be used in All Caps with `0.05em` letter-spacing for small metadata or "since 19XX" tags, adding a touch of traditional craftsmanship.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are forbidden unless specified. We use **Tonal Layering** to convey importance.

*   **The Layering Principle:** Place a `surface_container_lowest` card on a `surface_container_low` section. The subtle shift in blue-tinted grays provides a soft, natural lift.
*   **Ambient Shadows:** For the primary "Devis gratuit" button or a featured project card, use an "Ambient Shadow": `color: hsla(222, 47%, 13%, 0.06)`, `blur: 32px`, `y-offset: 16px`. This mimics natural light falling on a physical object.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility (e.g., in high-contrast modes), use `outline_variant` at **15% opacity**. Never use a 100% opaque border.

---

## 5. Components

### Buttons: The Tools of the Trade
*   **Primary ("Devis gratuit"):** Heavyweight and "sturdy."
    *   **Style:** `primary` background with `on_primary` text.
    *   **Shape:** `lg` corner radius (0.5rem).
    *   **Interaction:** On hover, shift to `primary_container`. It should feel like a solid tool—substantial and reliable.
*   **Secondary:** `surface_container_high` with `primary` text. No border.

### Elegant Service Cards
*   **Style:** No borders. Use `surface_container_highest` background.
*   **Layout:** Generous padding (2rem). Use asymmetrical image placement (e.g., an image that breaks the top bound of the card slightly).
*   **Separation:** No dividers. Use `3rem` of vertical whitespace to separate the card's title from its description.

### Clean Form Fields (Contact Section)
*   **Input Field:** Use `surface_container_low` as the background.
*   **Focus State:** A 2px "Ghost Border" using `primary` at 40% opacity.
*   **Labels:** Use `title-sm` directly above the field, never inside as placeholder text. This respects the user's intelligence and enhances accessibility.

### Craftsmanship Chips
*   **Usage:** For tags like "Plomberie," "Maçonnerie," or "Local."
*   **Style:** `secondary_container` background with `on_secondary_container` text. Use `full` (pill) radius.

---

## 6. Do’s and Don’ts

### Do:
*   **DO** use whitespace as a structural element. If a section feels crowded, increase the margin rather than adding a line.
*   **DO** use high-quality photography of actual job sites in Pont-Audemer. The "craftsmanship" feel relies on seeing real materials (wood, stone, metal).
*   **DO** align text to a generous left margin to create an editorial "ragged-right" look that feels less like a corporate template.

### Don’t:
*   **DON'T** use 100% black (`#000000`). It is too harsh for the "Warm Craftsmanship" vibe. Always use `on_surface`.
*   **DON'T** use standard "Material Design" shadows. Keep them diffused, light, and tinted with the brand's navy.
*   **DON'T** use dividers or horizontal rules. Use background color blocks or spacing to define content ends.
*   **DON'T** use "Click Here." Always use action-oriented language like "Demander mon devis gratuit."