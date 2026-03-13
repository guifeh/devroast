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

## Padrões
- Named exports apenas
- Props estendem elementos HTML nativos
- Usar `forwardRef` quando necessário
- Tailwind-variants para variantes
- TwMerge para merging de classes

##CSS
- Variáveis no `@theme` do Tailwind
- Classes customizadas em `@layer components`
