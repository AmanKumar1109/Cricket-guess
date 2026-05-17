# Endless Horizons - UI Design & Color Palette

## Design Concept
**Endless Horizons** employs a "Modern Alpine Minimalist" aesthetic. The design system heavily utilizes expansive, high-quality background imagery (like snowy mountains) to create an immersive, cinematic experience. It contrasts this with clean, white, pill-shaped UI elements and crisp sans-serif typography to give the application a premium, modern, and highly legible feel.

## Color Palette

### Core Background & Surfaces
The foundational colors rely on transparency to let the rich background imagery shine through.
- **Primary Overlay:** `rgba(0, 0, 0, 0.20)` (bg-black/20) - Used over images to ensure text readability.
- **Surface (Solid):** `#FFFFFF` (White) - Used for crisp, high-contrast navigation pills and primary buttons.
- **Surface (Translucent Border):** `rgba(255, 255, 255, 0.20)` (bg-white/20) - Used for subtle dividers and structural lines.

### Accent Colors
Minimal accents are used sparingly to draw attention without cluttering the interface.
- **Alert Orange:** `#F97316` (bg-orange-500) - Used specifically for micro-interactions like notification dots.
- **Hover Gray:** `#F3F4F6` (bg-gray-100) - Used for button hover states.

### Text & Icons
- **Primary Headline (On-Image):** `#FFFFFF` (White) - For maximum contrast against the background image.
- **Secondary Text (On-Image):** `rgba(255, 255, 255, 0.90)` (text-white/90) - For slightly de-emphasized text.
- **On-Surface (On-White):** `#1F2937` (text-gray-800) - Dark gray for high legibility inside white pill containers.
- **Solid Button Text:** `#000000` (Black) - Stark black for maximum contrast on primary call-to-action buttons.
- **Hover Text:** `#6B7280` (text-gray-500) - Subtle color shift for interactive links.

## Typography
The application uses a clean, default modern sans-serif typography stack:
- **Headlines:** Clean sans-serif, extremely large (`text-6xl` to `text-[5.5rem]`), tight tracking (`tracking-tight`), and medium weight. Used for bold, immersive hero titles.
- **Navigation & Buttons:** Smaller (`text-sm`), medium to semi-bold weights, optimizing for crispness inside small containers.
- **Logomark:** A blend of normal weight and bold weights (e.g., `font-normal` next to `font-bold`) with tight tracking.

## UI Components & Effects

### Navigation Pills
The navigation system eschews traditional full-width navbars for floating, pill-shaped components:
- **Style:** `rounded-full` (fully rounded borders)
- **Background:** Solid white (`bg-white`)
- **Shadow:** Subtle drop shadow (`shadow-sm`) to lift the pills off the background image.
- **Spacing:** Generous internal padding (`px-8 py-3`) and item spacing (`space-x-8`).

### Buttons
Buttons are designed to look premium and understated:
- **Primary CTA:** Solid white background, stark black text, fully rounded (`rounded-full`), with a subtle hover transition to a very light gray.
- **Icon Buttons:** Minimalist stroke icons (using `lucide-react`) with a `strokeWidth={2}`, utilizing subtle color shifts on hover instead of background changes.

### Minimalist Dividers
- Extremely thin (`h-[1px]`) and translucent (`bg-white/20`) dividers are used to ground the footer content without creating harsh visual breaks.
