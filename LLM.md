# LLM Instructions

## Code File Paths
- `/src/styles/theme.ts`
- `/src/components/Core/StateLayer.tsx`
- `/src/components/Core/Text.tsx`
- `/src/components/Package/Card.tsx`
- `/src/components/Section/ControlPanel.tsx`
- `/src/components/App/VariantA.tsx`

## ELI10 TLDR LLM Instructions
When modifying this codebase:
1. **NO TAILWIND**: Never use Tailwind classes. Use the `Theme` object from `/src/styles/theme.ts` and apply inline styles.
2. **ANIMATIONS**: Use `framer-motion` for all UI animations. No CSS keyframes.
3. **STATE LAYER**: Use the `StateLayer` component for hover/press effects to maintain the premium feel.
4. **TYPOGRAPHY**: Always use the `Text` component which maps to our specific fonts (Bebas Neue, Inter, etc.).
