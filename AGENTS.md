# DevRoast - Padrões do Projeto

## Stack
- Next.js 16 (App Router)
- Tailwind CSS v4
- Biome (lint + format)
- Shiki (syntax highlighting)

## Estrutura
```
src/
├── app/           # Next.js App Router
├── components/ui/ # Componentes de UI genéricos
```

## Componentes UI
Componentes em `src/components/ui/` seguem o padrão de composição:
```tsx
<Component>
  <Component.Sub />
</Component>
```

## Padrões
- Named exports apenas
- Props estendem elementos HTML nativos
- Usar `forwardRef` quando necessário
- Tailwind-variants para variantes
- TwMerge para merging de classes
- tw/cn helper: `twMerge(clsx(...))`

##CSS
- Variáveis no `@theme` do Tailwind
- Classes customizadas em `@layer components`
- Cores: `bg-accent-green`, `text-text-primary`, etc.
