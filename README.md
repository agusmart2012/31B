# 31B — web

Next.js + TypeScript + Tailwind CSS + shadcn/ui.

## LiquidEffectAnimation

Componente en:

```
src/components/ui/liquid-effect-animation.tsx
```

Import:

```tsx
import { LiquidEffectAnimation } from "@/components/ui/liquid-effect-animation"
```

Demo en la home (`/`) vía `src/components/demo-liquid.tsx`.

El efecto carga **threejs-components** desde CDN (sin dependencia npm extra). La imagen del plano líquido viene de un blob de Vercel incluido en el componente.

## Scripts

```bash
npm install
npm run dev    # http://localhost:3000
npm run build
npm start
```

## Estructura shadcn

| Path | Rol |
|------|-----|
| `src/components/ui/` | Componentes UI (shadcn) |
| `src/lib/utils.ts` | `cn()` helper |
| `src/app/globals.css` | Estilos + tokens Tailwind v4 |
| `components.json` | Config shadcn |
