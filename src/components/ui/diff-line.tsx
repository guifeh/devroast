import { type HTMLAttributes, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const diffLine = tv({
  base: "diff-line",
  variants: {
    type: {
      removed: "diff-removed",
      added: "diff-added",
      context: "diff-context",
    },
  },
  defaultVariants: {
    type: "context",
  },
});

interface DiffLineProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof diffLine> {
  code: string;
}

export const DiffLine = forwardRef<HTMLDivElement, DiffLineProps>(
  ({ className, type = "context", code, ...props }, ref) => {
    const prefix = type === "removed" ? "-" : type === "added" ? "+" : " ";

    return (
      <div ref={ref} className={diffLine({ type, className })} {...props}>
        <span className="diff-prefix">{prefix}</span>
        <span className="diff-code">{code}</span>
      </div>
    );
  }
);

DiffLine.displayName = "DiffLine";
