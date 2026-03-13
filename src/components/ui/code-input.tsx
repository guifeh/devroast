"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import { codeToHtml } from "shiki";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CodeInputProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export function CodeInput({ value: initialValue = "", onChange, placeholder = "paste your code here..." }: CodeInputProps) {
  const [value, setValue] = useState(initialValue);
  const [highlightedHtml, setHighlightedHtml] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    onChange?.(newValue);
  };

  useEffect(() => {
    if (value.trim()) {
      codeToHtml(value, {
        lang: "javascript",
        theme: "vesper",
      }).then(setHighlightedHtml);
    } else {
      setHighlightedHtml("");
    }
  }, [value]);

  const lines = value.split("\n").length;
  const lineNumbers = Array.from({ length: Math.max(lines, 16) }, (_, i) => i + 1);

  const handleScroll = () => {
    if (textareaRef.current && codeRef.current) {
      codeRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  return (
    <div className="border border-border-primary bg-bg-input rounded-none w-[780px]">
      <CodeInput.Header />
      <CodeInput.Body>
        <CodeInput.LineNumbers lines={lineNumbers} />
        <CodeInput.Content 
          value={value} 
          onChange={handleChange} 
          placeholder={placeholder} 
          highlightedHtml={highlightedHtml} 
          textareaRef={textareaRef}
          codeRef={codeRef}
          handleScroll={handleScroll}
        />
      </CodeInput.Body>
    </div>
  );
}

CodeInput.displayName = "CodeInput";

interface CodeInputHeaderProps {
  children?: ReactNode;
}

function CodeInputHeader({ children }: CodeInputHeaderProps) {
  if (children) {
    return (
      <div className="flex items-center h-10 px-4 border-b border-border-primary">
        {children}
      </div>
    );
  }
  return (
    <div className="flex items-center h-10 px-4 border-b border-border-primary">
      <CodeInput.Dots />
    </div>
  );
}

CodeInput.Header = CodeInputHeader;

interface CodeInputDotsProps extends React.HTMLAttributes<HTMLDivElement> {}

function CodeInputDots({ className, ...props }: CodeInputDotsProps) {
  return (
    <div className={cn("flex items-center gap-2", className)} {...props}>
      <span className="w-3 h-3 rounded-full bg-accent-red" />
      <span className="w-3 h-3 rounded-full bg-accent-amber" />
      <span className="w-3 h-3 rounded-full bg-accent-green" />
    </div>
  );
}

CodeInput.Dots = CodeInputDots;

interface CodeInputBodyProps {
  children?: ReactNode;
}

function CodeInputBody({ children }: CodeInputBodyProps) {
  return (
    <div className="flex h-[360px]">
      {children}
    </div>
  );
}

CodeInput.Body = CodeInputBody;

interface CodeInputLineNumbersProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: number[];
}

function CodeInputLineNumbers({ className, lines = [], ...props }: CodeInputLineNumbersProps) {
  return (
    <div className={cn("flex flex-col gap-1.5 px-3 py-3 border-r border-border-primary min-w-12 text-right bg-bg-surface", className)} {...props}>
      {lines.map((num) => (
        <span key={num} className="font-mono text-xs text-text-tertiary">
          {num}
        </span>
      ))}
    </div>
  );
}

CodeInput.LineNumbers = CodeInputLineNumbers;

interface CodeInputContentProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  highlightedHtml?: string;
  textareaRef?: React.RefObject<HTMLTextAreaElement | null>;
  codeRef?: React.RefObject<HTMLDivElement | null>;
  handleScroll?: () => void;
  className?: string;
}

function CodeInputContent({ className, value = "", onChange, placeholder, highlightedHtml = "", textareaRef, codeRef, handleScroll }: CodeInputContentProps) {
  return (
    <div className={cn("relative flex-1 overflow-hidden", className)}>
      <div
        ref={codeRef as React.RefObject<HTMLDivElement>}
        className="absolute inset-0 p-4 overflow-auto font-mono text-xs pointer-events-none"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: shiki output is safe
        dangerouslySetInnerHTML={{ __html: highlightedHtml }}
        style={{ color: "#E5E5E5" }}
      />
      <textarea
        ref={textareaRef as React.RefObject<HTMLTextAreaElement>}
        value={value}
        onChange={onChange}
        onScroll={handleScroll}
        placeholder={placeholder}
        className="absolute inset-0 w-full h-full p-4 bg-transparent font-mono text-xs text-transparent caret-text-primary resize-none outline-none"
        spellCheck={false}
      />
    </div>
  );
}

CodeInput.Content = CodeInputContent;
