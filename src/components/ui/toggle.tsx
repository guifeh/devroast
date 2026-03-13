"use client";

import { useState, type ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ToggleProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
}

export function Toggle({
  checked: controlledChecked,
  onCheckedChange,
  disabled = false,
  children,
  className,
}: ToggleProps) {
  const [internalChecked, setInternalChecked] = useState(false);
  const isControlled = controlledChecked !== undefined;
  const isChecked = isControlled ? controlledChecked : internalChecked;

  const handleToggle = () => {
    if (disabled) return;
    const newValue = !isChecked;
    if (!isControlled) {
      setInternalChecked(newValue);
    }
    onCheckedChange?.(newValue);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={disabled}
      className={cn("toggle-wrapper", className)}
    >
      <div className={cn("toggle-track", isChecked ? "toggle-checked" : "toggle-unchecked")}>
        <span className={cn("toggle-knob", isChecked ? "toggle-knob-on" : "toggle-knob-off")} />
      </div>
      {children && <span className={cn("toggle-label-text", isChecked && "text-accent-green")}>{children}</span>}
    </button>
  );
}
