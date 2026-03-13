# Padrões de Componentes UI

Este documento define os padrões para criação de componentes de UI genéricos.

## Estrutura de Arquivos

```
src/components/ui/
├── button.tsx
├── agents.md
└── [outros-componentes].tsx
```

## Padrões Obrigatórios

### 1. Named Exports
Sempre usar named exports, nunca default exports.

```tsx
// ✅ Correto
export const Button = ...

// ❌ Errado
export default Button
```

### 2. Props Estendidas
Estender as props nativas do elemento HTML correspondente.

```tsx
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}
```

### 3. Ref Forwarding
Usar `forwardRef` para permitir ref外passthrough.

```tsx
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => {
    return <button ref={ref} {...props} />;
  }
);
```

### 4. Tailwind Variants
Usar `tailwind-variants` (tv) para gerenciar variantes. Não usar `twMerge` com variants - o `tv` já faz o merge automaticamente.

```tsx
import { tv, type VariantProps } from "tailwind-variants";

const button = tv({
  base: "classes-base",
  variants: {
    variant: {
      primary: "classes-primary",
      secondary: "classes-secondary",
    },
    size: {
      sm: "classes-sm",
      md: "classes-md",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

type ButtonProps = VariantProps<typeof button>;
```

### 5. Estilos no globals.css
Colocar estilos Tailwind em `src/app/globals.css` usando `@layer components`.

```css
@layer components {
  .btn {
    @apply classes-comuns;
  }

  .btn-primary {
    @apply classes-variant;
  }
}
```

### 6. Nomenclatura
- Arquivo: `kebab-case.tsx`
- Componente: `PascalCase`
- Props interface: `NomeComponenteProps`

## Checklist de Criação

- [ ] Criar componente em `src/components/ui/[nome].tsx`
- [ ] Adicionar estilos em `src/app/globals.css`
- [ ] Usar named export
- [ ] Estender props nativas do HTML
- [ ] Usar forwardRef
- [ ] Usar tailwind-variants
- [ ] Adicionar exemplo na página de showcase
- [ ] Rodar `pnpm lint` para verificar erros
- [ ] Rodar `pnpm build` para verificar types
