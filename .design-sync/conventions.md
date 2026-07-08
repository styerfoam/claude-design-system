## Dark canvas — required host background

This DS is built for a **dark canvas**, not a white page. The shipped stylesheet includes `body { background: var(--color-canvas) }` (a near-black neutral-900) — any page that loads it gets the dark canvas automatically on `<body>`. When composing inside a container that ISN'T `<body>` itself, set the background explicitly with the token, not a utility class (there is no `bg-canvas` utility — this DS never uses one as a class, only as the raw CSS variable on `body`):

```tsx
<div style={{ background: "var(--color-canvas)" }} className="text-fg min-h-screen p-6">
  {/* composition goes here */}
</div>
```

For elevated panels (cards, inputs) use the real utility class `bg-surface` instead — that one IS a generated Tailwind class.

Several component states are translucent (CSS opacity or alpha-channel fills) and only read correctly against this dark canvas — on a light background they wash out or vanish:
- `Button` `outline` / `ghost` variants (`bg-transparent`, light border/text)
- `Button` `disabled` state and `Input` `disabled` state (`disabled:opacity-50`)
- `Badge` variants other than `neutral` (`bg-<color>-500/15` translucent fills)

None of this is a rendering bug — it's the DS's actual look on its intended background. Always compose on the dark canvas (or `bg-surface` for panels), never bare white.

## Styling idiom: Tailwind v4 utility classes + CSS custom-property tokens

No CSS-in-JS, no styled-props — components take a plain `className` (merged via `tailwind-merge`) and are styled with Tailwind utilities that resolve to this DS's own `@theme` tokens. Only classes already exercised by this repo's own components/stories are compiled into the shipped CSS — stick to the ones below rather than guessing at additional Tailwind defaults, since anything uncompiled simply won't render:

| Purpose | Classes |
|---|---|
| Brand accent (cyan scale) | `bg-brand-50` … `bg-brand-900`, `text-brand-300` (500 is the base accent) |
| Neutral scale | `bg-neutral-0` … `bg-neutral-900` |
| Semantic surfaces | `bg-surface` (card/input/elevated bg), `border-border`, `text-fg` (primary text), `text-fg-muted` (secondary text); page canvas is `var(--color-canvas)` (see above, not a class) |
| Status colors | `success` / `warning` / `danger` / `info` — each has a `-500` (solid) and `-100` (light) step; badges use `bg-<status>-500/15` + `text-<status>-500` |
| Radius | `rounded-md` (8px) `rounded-lg` (12px) `rounded-full` |
| Shadow | `shadow-sm` |

## Where the truth lives

- `src/index.css` — the `@theme` block defining every token above; read this before styling anything custom.
- This bundle's root `styles.css` — the shipped, compiled form of the same tokens; always reachable via its `@import` closure.
- Per-component `.prompt.md` / `.d.ts` in this bundle — real prop contracts, generated from this repo's own TypeScript.

## Example composition

```tsx
import { Card, CardTitle, CardDescription, Button, Badge } from "design-system";

<div style={{ background: "var(--color-canvas)" }} className="min-h-screen p-8">
  <Card className="max-w-sm">
    <Badge variant="brand">New</Badge>
    <CardTitle>Project Alpha</CardTitle>
    <CardDescription>A short description inside a card.</CardDescription>
    <Button variant="primary">View details</Button>
  </Card>
</div>
```
