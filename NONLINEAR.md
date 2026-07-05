# Nonlinear Experience Engine — Project Instructions

Read this before making product, copy, design, or code changes. This file is the source of truth for direction when working in this repo.

---

## What this is

The **Nonlinear Experience Engine** is an interactive self-understanding experience for **Nonlinear Minds**. It is **not** a quiz, assessment, or diagnostic tool.

The goal is to help people move from **confusion to understanding** through calm, curious, nonjudgmental interactions.

**North star question:** Would someone finish this feeling more understood than when they started?

---

## Product philosophy

### Core idea

Experiences are built from reusable building blocks:

| Layer | Role |
|-------|------|
| **Moments** | Short, focused interactions (e.g. “The Uncertainty Loop”) with a single emotional and insight goal |
| **Atoms** | Reusable interaction patterns (questions, reflections, choices) |
| **Artifacts** | Saved outputs the user can keep (insight cards, pattern maps) |
| **Engine** | State, progress, personalization, and flow logic |

See `docs/moments/` and `docs/product/vision.md` for moment specs and product vision.

### How it should feel

- **Quiet and spacious** — one idea at a time, no clutter
- **Curious, not corrective** — invite noticing, not fixing
- **Validating, not judging** — reduce self-criticism; create room for hope
- **Personal, not prescriptive** — reflect what the user described; never tell them who they are

### What to avoid

- Quiz framing (“right/wrong answers,” scores, grades, pass/fail)
- Clinical or corporate UI (sterile whites, dashboard density, form-wizard energy)
- Diagnosis or labeling (“you have…,” “you are…,” disorder names as conclusions)
- Overwhelming screens (multiple questions, sidebars, progress guilt-tripping)
- Hustle/productivity tone (“optimize,” “level up,” “unlock your potential”)

---

## Design principles

### Layout

- **One idea per screen** — a single question, reflection, or insight beat
- **Centered, calm composition** — generous whitespace; content max-width ~28rem
- **Mobile-first and responsive** — use `clamp()` for padding and type; test small viewports

### Visual language

- **Soft dreamy gradients** — lavender, soft blue, warm cream (see design tokens)
- **Glassmorphism cards** — translucent surfaces, blur, subtle borders, soft shadows
- **Sage green accent** — growth and calm (aligned with 🌱); avoid harsh primaries
- **Minimal chrome** — no nav bars, side panels, or dense UI unless explicitly needed

### Motion

- Motion should feel **gentle and optional** — slow eases, subtle hover lifts
- Avoid bouncy, gamified, or attention-grabbing animations
- Prefer `framer-motion` only when it serves emotional pacing (future screens)

### Accessibility

- Semantic HTML (`main`, headings, buttons)
- Visible focus states on interactive elements
- Decorative emoji marked `aria-hidden="true"`
- Sufficient color contrast on text atop glass surfaces

---

## Voice and tone

Write like a thoughtful companion — not a therapist issuing findings, and not a coach selling transformation. Sound **observant**, not wise. Avoid language that feels overly profound or “AI therapist.”

### Insight step pattern

Every insight screen should follow this sequence:

1. **Reflect what the user shared** — quote or list their actual answers before interpreting
2. **Offer context** — one short, grounded observation (use “for many people,” not “you are”)
3. **Ask one concrete question** — a single reflection prompt, not multiple prompts
4. **Do not over-interpret** — name themes; don’t explain the user’s inner life for them

Use “Can we get curious about…?” only on the welcome screen. Do not reuse “curious” in insight steps.

### Preferred phrasing

| Use | Example |
|-----|---------|
| Invitation (welcome only) | “Can we get curious about…?” |
| Gentle noticing | “Here’s what I’m noticing…” / “Based on what you shared…” |
| Reflecting answers | “You mentioned:” + bullet list of their choices |
| Open reflection | “If your mind could get one answer right now, what would it want to know?” |
| Permission | “There aren’t any right or wrong answers.” / “There’s no perfect answer — just write what comes to mind.” |
| Grounded context | “For many people, overthinking is not just ‘thinking too much.’” |

### Avoid

| Don’t use | Why |
|-----------|-----|
| “You have [condition/trait]” | Sounds like diagnosis |
| “You are [label]” | Defines the person instead of describing a moment |
| “Correct / incorrect” | Quiz framing |
| “Diagnosis,” “symptoms,” “disorder” | Clinical language |
| “Fix,” “overcome,” “cure” | Implies something is broken |
| Urgency or hype | Breaks the calm tone |
| Repeated “curious” after welcome | Feels repetitive and performative |
| Profound or therapeutic framing | “Your brain is trying to tell you…” / wisdom-dispensing tone |

### Copy checklist (before shipping text)

- [ ] Does the insight reflect what the user actually shared before offering context?
- [ ] Is there only one concrete reflection question?
- [ ] Could someone feel more understood after reading it?
- [ ] Is there only one main idea on this screen?
- [ ] Would this feel at home in a quiet room, not a doctor’s office or a SaaS dashboard?
- [ ] Does it sound observant rather than wise?

---

## Coding preferences

### Stack

- **React + TypeScript + Vite** in `apps/explorer`
- **Plain CSS** — no Tailwind
- **CSS variables (design tokens)** in `apps/explorer/src/index.css`
- Co-located component CSS files (e.g. `Button.css` next to `Button.tsx`)

### Project structure

```
apps/explorer/src/
  index.css          # Global design tokens + base styles
  main.tsx           # App entry
  App.tsx            # Top-level screen composition (for now)
  App.css            # Screen-specific layout (BEM-style classes)
  components/
    Button/
    GlassCard/
    …                # One folder per reusable component
```

Future packages (`packages/design-system`, `packages/engine`, etc.) should follow the same visual and voice rules when added.

### Component conventions

- **Reusable components** live in `src/components/<Name>/`
- Export named functions: `export function Button …`
- Extend native HTML props where appropriate (`ButtonHTMLAttributes`, etc.)
- Keep components presentational; flow/state logic belongs in the engine layer later
- Optional `className` prop for composition; don’t require Tailwind-style utility strings

### CSS conventions

- **Design tokens** — always use `var(--…)` from `index.css`; don’t hardcode one-off colors in components
- **BEM-like naming** for screen layouts: `.welcome`, `.welcome__content`, `.welcome__action`
- **Component classes** — simple names tied to the component: `.button`, `.glass-card`
- Responsive values via `clamp()` and token-based spacing
- No CSS-in-JS unless there is a strong reason

### TypeScript

- Prefer explicit prop types over `any`
- Use `type` for props; keep components small and focused
- Match existing `tsconfig` strictness; don’t disable lint rules to ship faster

### Scope and quality

- **Minimal diffs** — solve the requested task; don’t refactor unrelated code
- **Match existing patterns** — read surrounding code before adding new files
- **Reuse** — extend `Button`, `GlassCard`, and tokens before creating one-off styles
- **Tests** — add only when they cover meaningful behavior; skip trivial assertions
- **Comments** — only for non-obvious logic; good copy and class names should carry most meaning

### Dependencies

Current app dependencies: React, React DOM. Root workspace may include `framer-motion`, `react-router-dom`, `lucide-react`, `clsx` for future use. Prefer CSS over new UI libraries. Don’t add Tailwind.

---

## Reference implementation

The welcome screen in `apps/explorer/src/App.tsx` is the baseline for look, feel, and copy tone:

- Glass card with seedling, headline, two short body paragraphs, single CTA
- Dreamy gradient background with subtle radial glow
- “Begin →” pill button using sage accent tokens

When adding new screens, mirror this calm density and visual system.

---

## Related docs

| File | Contents |
|------|----------|
| `README.md` | Repo structure and package overview |
| `docs/product/vision.md` | Product vision and north star |
| `docs/moments/*.md` | Individual moment specs (purpose, questions, goals) |

When moment content conflicts with this file on **voice or UX**, follow **NONLINEAR.md**. When moment specs define **specific questions or insight goals**, follow the moment doc.
