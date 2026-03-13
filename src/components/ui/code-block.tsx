import { useState, useEffect, type ReactNode } from "react";
import { codeToHtml } from "shiki";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CodeBlockProps {
  children?: ReactNode;
}

export function CodeBlock({ children }: CodeBlockProps) {
  return (
    <div className="code-block">
      {children}
    </div>
  );
}

CodeBlock.displayName = "CodeBlock";

interface CodeBlockHeaderProps {
  children?: ReactNode;
}

function CodeBlockHeader({ children }: CodeBlockHeaderProps) {
  if (children) {
    return (
      <div className="code-block-header">
        {children}
      </div>
    );
  }
  return (
    <div className="code-block-header">
      <CodeBlock.Dots />
    </div>
  );
}

CodeBlock.Header = CodeBlockHeader;

interface CodeBlockDotsProps extends React.HTMLAttributes<HTMLDivElement> {}

function CodeBlockDots({ className, ...props }: CodeBlockDotsProps) {
  return (
    <div className={cn("code-block-dots", className)} {...props}>
      <span className="code-block-dot code-block-dot-red" />
      <span className="code-block-dot code-block-dot-amber" />
      <span className="code-block-dot code-block-dot-green" />
    </div>
  );
}

CodeBlock.Dots = CodeBlockDots;

interface CodeBlockFilenameProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
}

function CodeBlockFilename({ className, children, ...props }: CodeBlockFilenameProps) {
  return (
    <span className={cn("code-block-filename", className)} {...props}>
      {children}
    </span>
  );
}

CodeBlock.Filename = CodeBlockFilename;

interface CodeBlockBodyProps {
  children?: ReactNode;
  code?: string;
  language?: string;
}

function CodeBlockBody({ children, code, language = "javascript" }: CodeBlockBodyProps) {
  const [html, setHtml] = useState("");

  useEffect(() => {
    if (code) {
      codeToHtml(code, {
        lang: language,
        theme: "vesper",
      }).then(setHtml);
    }
  }, [code, language]);

  if (children) {
    return (
      <div className="code-block-body">
        {children}
      </div>
    );
  }

  return (
    <div
      className="code-block-body"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: shiki output is safe
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

CodeBlock.Body = CodeBlockBody;
