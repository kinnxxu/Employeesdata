# Design System Document: The Executive Ethereal

## 1. Overview & Creative North Star: "The Digital Curator"
The objective of this design system is to transcend the "cold utility" of traditional HR and Admin dashboards. Instead of a rigid, spreadsheet-like interface, we are building a **Digital Curator**. This North Star represents an environment that feels authoritative yet breathable—a space where high-stakes administrative data is treated with editorial elegance.

To break the "template" look, we move away from traditional grid systems. We utilize **intentional asymmetry**, where sidebars and content blocks do not always align on a single axis, and **tonal depth**, where hierarchy is defined by the weight of the light rather than the weight of a line. This is a system of "Soft Power"—trustworthy and official, but sophisticated enough to feel custom-tailored.

---

## 2. Colors: Tonal Architecture
Color in this system is not just decorative; it is structural. We use a palette of "Living Grays" and "Deep Blues" to create a sense of calm reliability.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. 
*   **How to define boundaries:** Use background color shifts. A `surface-container-low` section sitting on a `surface` background provides enough contrast to the eye without the "visual noise" of a line.
*   **Why:** Lines create cognitive friction. Background shifts create flow.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers, similar to stacked sheets of high-grade vellum.
*   **Base:** `surface` (#f8f9fb)
*   **Secondary Sections:** `surface-container-low` (#f1f4f7)
*   **Primary Cards:** `surface-container-lowest` (#ffffff)
*   **Active Overlays:** `surface-container-high` (#e2e9ee)

### The "Glass & Gradient" Rule
To elevate the "Modern" requirement, floating elements (modals, dropdowns) must use **Glassmorphism**. Use semi-transparent surface colors with a `backdrop-filter: blur(20px)`. 
*   **Signature Textures:** For primary CTAs, do not use flat hex codes. Apply a subtle linear gradient from `primary` (#0c56d0) to `primary_dim` (#004aba) at a 135-degree angle. This adds "soul" and depth to the action.

---

## 3. Typography: The Editorial Voice
We utilize a pairing of **Manrope** (Display/Headlines) and **Inter** (Body/Labels) to balance character with legibility.

*   **Display & Headlines (Manrope):** These are the "headlines" of the brand. Use `display-lg` to `headline-sm` to create an authoritative, editorial feel. The wider tracking and geometric nature of Manrope feel modern and "designed."
*   **Body & Titles (Inter):** Inter is the workhorse. It ensures that complex HR data remains readable at small scales.
*   **Hierarchy as Identity:** Use high-contrast scaling. A `display-md` headline next to a `body-md` description creates a professional, "high-end magazine" layout rather than a standard form.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too heavy for an official HR tool. We achieve depth through the **Layering Principle**.

*   **Tonal Stacking:** Place a `surface-container-lowest` (pure white) card on a `surface-container-low` (pale gray) section. This creates a natural "lift" that feels integrated into the environment.
*   **Ambient Shadows:** If an element must float (e.g., a notification), use an extra-diffused shadow: `box-shadow: 0 12px 40px rgba(43, 52, 56, 0.05);`. Note the color: we use a 5% opacity version of `on-surface` (#2b3438) to mimic natural light.
*   **The "Ghost Border" Fallback:** For accessibility in high-density data, use a "Ghost Border": `outline-variant` (#aab3b9) at **15% opacity**. Never use 100% opaque borders.

---

## 5. Components: Fluid Primitives

### Buttons
*   **Primary:** Gradient of `primary` to `primary_dim`, `9999px` (Full) roundedness. No border. White text.
*   **Secondary:** `secondary_container` background with `on_secondary_container` text.
*   **Tertiary:** Ghost style. No background; text only in `primary`.

### Input Fields
*   **Structure:** `surface-container-lowest` background with a `Ghost Border` (15% `outline-variant`).
*   **Shape:** `md` (0.75rem) roundedness.
*   **States:** On focus, the border transitions to 100% `primary` with a 4px soft outer "glow" of `primary_container`.

### Cards & Lists
*   **The Divider Ban:** Strictly forbid `<hr>` lines. 
*   **Separation:** Use `spacing-lg` (vertical white space) or alternate row colors using `surface` and `surface-container-low`.
*   **HR Contextual Component (The Profile Lockup):** Use an asymmetrical layout for employee profiles—large `display-sm` name on the left, with `label-md` metadata stacked vertically on the right, separated by a wide gutter.

### Chips
*   **Style:** Small, `full` roundedness. Use `secondary_fixed_dim` for a muted, professional appearance that doesn't compete with the primary actions.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use whitespace as a functional tool. If a screen feels cluttered, increase the padding, don't add more lines.
*   **Do** use `manrope` for numbers in dashboards; its geometric shape feels more "financial" and "precise."
*   **Do** nest containers (Lowest on Low) to create a sense of organization.

### Don’t:
*   **Don’t** use pure black (#000000) for text. Always use `on_surface` (#2b3438) to maintain a soft, premium feel.
*   **Don’t** use standard `0.5rem` rounding for everything. Use `full` rounding for buttons/chips and `xl` (1.5rem) for large parent cards to create a "container-within-a-pill" aesthetic.
*   **Don’t** use high-saturation red for errors. Use `error` (#9f403d) which is more "official" and less "alarmist."

---

## 7. Interaction Note
All transitions should use a `cubic-bezier(0.2, 0, 0, 1)` easing function. This ensures that hover states and page transitions feel "weighted" and deliberate, moving with the grace of a high-end physical folder rather than a digital glitch.