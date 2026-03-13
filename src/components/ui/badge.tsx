import { type HTMLAttributes, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const badge = tv({
  base: "badge",
  variants: {
    variant: {
      critical: "badge-critical",
      warning: "badge-warning",
      good: "badge-good",
      verdict: "badge-verdict",
    },
  },
  defaultVariants: {
    variant: "good",
  },
});

interface BadgeProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof badge> {
  dot?: boolean;
}

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, dot = true, children, ...props }, ref) => {
    return (
      <div ref={ref} className={badge({ variant, className })} {...props}>
        {dot && <span className="badge-dot" />}
        <span>{children}</span>
      </div>
    );
  }
);

Badge.displayName = "Badge";
