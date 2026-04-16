# Design System Specification: The Living Garden

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Living Garden."** 

We are moving away from the sterile, clinical feel of traditional calorie trackers. Instead, we are building a space that feels organic, rhythmic, and high-end. This is "Editorial Vitality"—a fusion of high-fashion typography and the breathing room of a luxury wellness retreat. 

To break the "template" look, we use **intentional asymmetry**. Do not center-align every card; allow elements to "float" with varying margins. We leverage high-contrast typography scales where massive headlines sit alongside tiny, precise labels to create a sense of professional curation rather than a basic data-entry tool.

---

## 2. Colors & Surface Philosophy
The palette is built on a foundation of growth and luminosity. We use the interplay of `primary` (a deep, grounding green) and `primary_container` (an electric lime) to create energy.

### The "No-Line" Rule
**Explicit Instruction:** You are prohibited from using 1px solid borders for sectioning. Boundaries must be defined solely through background color shifts. 
- A card should never have an outline. Instead, place a `surface_container_lowest` card on a `surface_container_low` background. 
- Use the shift from `#f5f7f9` (Surface) to `#eef1f3` (Container Low) to guide the eye.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers of fine, frosted paper.
- **Base Layer:** `surface` (#f5f7f9)
- **Sectioning Layer:** `surface_container_low` (#eef1f3)
- **Interactive Card Layer:** `surface_container_lowest` (#ffffff)
- **Overlay/Modal Layer:** `surface_bright` (#f5f7f9)

### The "Glass & Gradient" Rule
To ensure the app feels "fresh," use Glassmorphism for floating elements. Apply `surface_container_lowest` at 80% opacity with a 20px backdrop blur. For main Action Buttons or Hero Macro Cards, use a subtle linear gradient from `primary` (#3f6600) to `primary_container` (#b1fe4d) to add "soul" and depth.

---

## 3. Typography
We use a dual-font strategy to balance character with readability.

*   **Headlines & Displays (Plus Jakarta Sans):** This is our "Editorial Voice." Use `display-lg` for daily calorie totals to make them feel like a proud achievement. The geometric nature of Plus Jakarta Sans provides the "Modern" edge.
*   **Body & Titles (Be Vietnam Pro):** This is our "Functional Voice." It’s highly legible at small scales. Use `title-md` for food entry names to ensure they feel grounded and clear.

**Rhythm Tip:** Use `label-sm` in all-caps with increased letter spacing (0.05em) for category headers to create a premium, "magazine" feel.

---

## 4. Elevation & Depth
In this design system, depth is earned through **Tonal Layering**, not structural lines.

-   **The Layering Principle:** Avoid shadows where color shifts can do the work. If you put a White card (`surface_container_lowest`) on a Light Gray background (`surface_container_low`), the eye perceives depth naturally.
-   **Ambient Shadows:** When a card must "float" (like a nutrition summary), use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(44, 47, 49, 0.06)`. The shadow color is a tinted version of `on_surface` to look like natural light.
-   **The "Ghost Border":** If accessibility requires a stroke, use `outline_variant` at 15% opacity. It should be felt, not seen.

---

## 5. Components

### Food Entry Cards
- **Structure:** No dividers. Use `surface_container_lowest` with a `lg` (2rem) corner radius.
- **Content:** Place the food name in `title-md` and the calorie count in `headline-sm`.
- **Spacing:** Use 24px internal padding to provide "luxury" whitespace.

### Macro Progress Halos
- Instead of flat bars, use variable-stroke circular tracks. 
- **Protein:** `primary` (#3f6600).
- **Carbs:** `secondary` (#426500).
- **Fats:** `tertiary` (#3e6353).
- **Background Track:** `surface_container_highest` (#d9dde0).

### The Hero Voice Button (Signature Component)
- This is the "Sun" of the interface. 
- **Shape:** Perfect circle (`full` radius).
- **Size:** 80x80dp.
- **Style:** Gradient from `primary_container` to `secondary_fixed`. 
- **Elevation:** Use a `primary` tinted shadow (12% opacity) to make it radiate energy.

### Input Fields
- **Background:** `surface_container_low`. 
- **Radius:** `md` (1.5rem).
- **States:** On focus, the background shifts to `surface_container_lowest` with a `primary` ghost border (20% opacity).

---

## 6. Do's and Don'ts

### Do:
- **Use "White Space" as a functional element.** If the screen feels crowded, increase the vertical gap between cards to 32px.
- **Embrace the "Lime."** Use the `primary_container` (#b1fe4d) as a highlight color behind text or as a background for high-priority numbers.
- **Soft Corners:** Use the `xl` (3rem) corner radius for large top-of-screen containers to create a soft, friendly embrace.

### Don't:
- **Don't use pure black.** Always use `on_surface` (#2c2f31) for text to maintain a soft, premium look.
- **Don't use 1px dividers.** Never separate food items with a line. Use a 12px vertical gap or a subtle color shift.
- **Don't use standard "Drop Shadows."** If it looks like a 2010 Photoshop effect, it’s wrong. Shadows must be wide, soft, and nearly invisible.
- **Don't center-align everything.** If a headline is `headline-lg`, try left-aligning it with a generous 32px left margin to create an editorial layout.