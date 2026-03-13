import { type HTMLAttributes, forwardRef, type ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TableRowProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const TableRow = forwardRef<HTMLDivElement, TableRowProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("flex items-center gap-6 px-5 py-4 border-b border-border-primary", className)} {...props}>
        {children}
      </div>
    );
  }
);

TableRow.displayName = "TableRow";

interface TableRowRankProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  highlight?: boolean;
}

export const TableRowRank = forwardRef<HTMLDivElement, TableRowRankProps>(
  ({ className, children, highlight = false, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("w-12", className)} {...props}>
        <span className={cn("font-mono text-sm", highlight ? "text-accent-amber" : "text-text-tertiary")}>
          {children}
        </span>
      </div>
    );
  }
);

TableRowRank.displayName = "TableRowRank";

interface TableRowScoreProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "bad" | "medium" | "good";
}

export const TableRowScore = forwardRef<HTMLDivElement, TableRowScoreProps>(
  ({ className, children, variant = "good", ...props }, ref) => {
    return (
      <div ref={ref} className={cn("w-16", className)} {...props}>
        <span className={cn("font-mono text-sm font-bold", 
          variant === "bad" ? "text-accent-red" : 
          variant === "medium" ? "text-accent-amber" : "text-accent-green"
        )}>
          {children}
        </span>
      </div>
    );
  }
);

TableRowScore.displayName = "TableRowScore";

interface TableRowCodeProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const TableRowCode = forwardRef<HTMLDivElement, TableRowCodeProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("flex-1", className)} {...props}>
        <span className="font-mono text-sm text-text-primary line-clamp-1">
          {children}
        </span>
      </div>
    );
  }
);

TableRowCode.displayName = "TableRowCode";

interface TableRowLanguageProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const TableRowLanguage = forwardRef<HTMLDivElement, TableRowLanguageProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("w-24", className)} {...props}>
        <span className="font-mono text-sm text-text-secondary">
          {children}
        </span>
      </div>
    );
  }
);

TableRowLanguage.displayName = "TableRowLanguage";
