# CLAUDE.md — Wild-Guess (Carbon Weigh-In)

## What This App Does

An interactive quiz game where players guess which everyday choice has a higher carbon footprint. After answering, the app reveals the correct answer with a visual balance scale animation and CO₂ emission facts. Designed to make climate education engaging through competition.

## Who It's For

- **Family mode:** Families playing together (Friday night activity)
- **Teacher mode:** Educators running classroom sessions

Up to 10 players can compete simultaneously. Each player picks an emoji avatar and color, then taps their avatar + answer each round.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript 5 |
| Build tool | Vite 5 (SWC plugin, port 8080) |
| Styling | Tailwind CSS 3 + CSS variables |
| UI components | shadcn-ui (Radix UI primitives) |
| Animations | Framer Motion 12 |
| Routing | React Router DOM 6 |
| State | Custom hook (`useGameState`) — no Redux/Zustand |
| Icons | Lucide React |
| QR codes | qrcode.react |
| Toasts | Sonner |
| Testing | Vitest (unit) + Playwright (E2E) |

## How to Run

```bash
npm install
npm run dev       # http://localhost:8080

npm run build     # Production build
npm run test      # Vitest unit tests
npm run lint      # ESLint
```

## Game Flow

`home` → `setup` → `lobby` → `countdown` → `question` → `reveal` → `facts` → `scores` → `final`

Phase is managed in `useGameState.ts`; `Index.tsx` switches on `game.phase` to render the correct screen component.

## Key Files

- `src/hooks/useGameState.ts` — all game state and logic
- `src/pages/Index.tsx` — phase router (renders screens)
- `src/data/questions.ts` — question database (30+ CO₂ quiz items)
- `src/components/` — one file per game screen (e.g. `QuestionScreen.tsx`, `RevealScreen.tsx`)
- `src/components/ui/` — shadcn-ui components (auto-generated, avoid heavy edits)
- `tailwind.config.ts` — design tokens including 10 player colors
- `src/index.css` — CSS variables, fonts (Arvo display / Public Sans body)

## Design Style

### Approach & Visual Tone

"Electric Natural" — nature-sourced colours with game-level energy. Four guiding words: **Electric, Natural, Alive, Urgent**.

- **TV-first legibility:** UI lives on a screen across the room. Text is large, contrast is high, touch targets are ≥ 48px.
- **Game energy:** Glows, gradients, and animation punctuate key moments (correct answer reveal, winner card, Magic Moment). They are not decorative — every wow-moment is earned.
- **Nature-sourced palette:** Every accent has a real-world origin (bioluminescent plankton → green, glacier melt → blue, spring growth → lime, wildfire → amber).
- **Accessible by default:** All colour pairs clear WCAG AA (4.5:1+). Both dark and light modes ship.

### Colours

Two complete token sets (dark + light). Use the dark-mode values as the primary reference.

| Token | Dark | Light | Usage |
|---|---|---|---|
| `bg` | `#0c1610` | `#f2f9f4` | Root/page background |
| `surface` | `#132018` | `#ffffff` | Cards, panels, inputs |
| `surfaceHigh` | `#192a1e` | `#f7fdf8` | Hover states, nested panels |
| `border` | `#254830` | `#b0d4ba` | All card/input outlines |
| `borderStrong` | `#357040` | `#6aaa7a` | Focus rings, active states |
| `textPrimary` | `#dff0e4` | `#0f2016` | Headlines, values |
| `textSecondary` | `#a8ceb2` | `#2d5c38` | Body copy, descriptions |
| `textMuted` | `#8fba9a` | `#4a7a58` | Labels, metadata |
| `aurora1` (green) | `#2dff8f` | `#0a8a42` | Primary CTA, correct answer, scores |
| `aurora2` (blue) | `#3dd9f5` | `#0878a0` | Timer, join UI, glacier accents |
| `aurora3` (lime) | `#b8f050` | `#4a7a00` | Gradient partner, progress bars |
| `ember` (amber) | `#ffb347` | `#b85a00` | **"Did You Know" fact cards ONLY** |
| `bloom` (pink) | `#ff7eb3` | `#a0005a` | Player avatars, optional accent |

### Fonts

```
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap');
```

| Role | Font | Size | Weight | Notes |
|---|---|---|---|---|
| Display | Syne | 52–72px | 800 | Letter-spacing: -2px. Logo and hero only. |
| Title | Syne | 34px | 800 | Letter-spacing: -1px. Screen headings. |
| Title Sm | Syne | 26px | 800 | Letter-spacing: -0.5px. Question prompts. |
| Large | DM Sans | 22px | 700 | Option labels, score numbers. |
| Body | DM Sans | 18px | 500 | Line-height: 1.65. Fact cards, descriptions. |
| Label | DM Sans | 13px | 700 | Always UPPERCASE, letter-spacing: 1.5px. Tags, status pills. |
| Caption | DM Sans | 13px | 400 | Metadata, nav items. |
| Mono | Courier New | 12px | 400 | Code/hex values only. |

### Spacing & Radius

**Spacing** — 4px base grid: `4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 64px`

**Border radius by component size:**

| Token | Value | Use |
|---|---|---|
| sm | 8px | Badges, pills, nav buttons |
| md | 12px | Inputs, small cards |
| lg | 14px | Buttons (CTA) |
| xl | 18px | Standard cards |
| 2xl | 20px | Choice/option cards |
| 3xl | 24px | Screen frames, main containers |
| full | 9999px | Pills, avatars, timer circle |

### UI Patterns

**Buttons**
- Primary CTA: `linear-gradient(120deg, aurora1, aurora3)`, 14px radius, min-height 52px, green glow shadow
- Secondary: transparent bg, 2px border (`border`), same size
- Disabled: 50% opacity, `not-allowed` cursor

**Cards**
- Default: `surface` bg, 1.5px `border`, 18px radius, 20–24px padding
- Winner/correct: aurora1 border (2px), green gradient bg overlay, `0 0 32px rgba(45,255,143,0.22)` glow
- Fact ("Did You Know"): ember-tinted bg + ember border — **ember is reserved for this card type only**

**Inputs**
- `surfaceHigh` bg, 1.5px border, 12px radius, 12px/16px padding, 48px min-height
- Focus: 2px aurora1 border + `0 0 0 3px rgba(45,255,143,0.22)` ring

**Avatars / Player chips**
- 48px circle, aurora accent bg at 22% opacity, 2.5px border at 60% opacity, initial letter or emoji centered

**Labels / Status pills**
- Rounded-full, uppercase, 1.5px letter-spacing, tight padding (6px 14px)
- Colour matches the semantic state: green = correct/score, blue = timer, ember = fact, muted = neutral

**Nav header**
- 58px height, sticky, `backdrop-filter: blur(16px)`, 2px bottom border
- Active nav item: aurora1 bg with `onAurora1` text; inactive: muted text + faint border

**Gradients — use purposefully, not decoratively**
- Primary CTA: `linear-gradient(120deg, aurora1, aurora3)`
- Hero wash: subtle radial from aurora1 at 12% opacity fading to transparent
- Winner card overlay: `linear-gradient(150deg, aurora1 16%, aurora2 8%)`
- Fact card: `linear-gradient(90deg, ember 14%, ember 6%)`
- Never stack multiple glow effects on the same element

**Glows / Shadows**
- Structural elevation: `0 8px 24px rgba(0,0,0,0.22)` (cards), `0 16px 48px rgba(0,0,0,0.28)` (screens)
- Colour glows: aurora1/aurora2/ember at 20–22% opacity — only on active/winner states
- Focus ring: `0 0 0 3px rgba(45,255,143,0.40)`
- Never add glows to static decorative elements

## Conventions

- **One screen component per game phase** — `HomeScreen`, `SetupScreen`, etc.
- **Props + callbacks** — screens receive state and callback functions as props from `Index.tsx`; no context consumers in screen components
- **Framer Motion animations** — standard pattern: `initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}`
- **Player colors** — 10 named colors (terracotta, ocean, ochre, …) defined as CSS variables and mapped via `COLOR_CLASSES` in `useGameState.ts`
- **Constants** in UPPER_CASE: `PLAYER_COLORS`, `DEFAULT_EMOJIS`, `COLOR_CLASSES`
- **Component props** typed as `interface ComponentNameProps { ... }` at the top of each file
- **Tailwind-only styling** — no CSS modules or styled-components; custom classes added to `index.css` with `@layer`
- `src/components/ui/` is shadcn-generated — prefer adding new components in `src/components/` rather than modifying `ui/`
