import { type HTMLAttributes, forwardRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ScoreRingProps extends HTMLAttributes<HTMLDivElement> {
  score: number;
  maxScore?: number;
}

export const ScoreRing = forwardRef<HTMLDivElement, ScoreRingProps>(
  ({ className, score, maxScore = 10, ...props }, ref) => {
    const percentage = (score / maxScore) * 100;
    const circumference = 2 * Math.PI * 86;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div ref={ref} className={cn("score-ring", className)} {...props}>
        <svg className="score-ring-svg" viewBox="0 0 180 180" aria-label={`Score: ${score} out of ${maxScore}`}>
          <circle
            className="stroke-border-primary"
            cx="90"
            cy="90"
            r="86"
            fill="none"
            strokeWidth="4"
          />
          <circle
            className="stroke-accent-green"
            cx="90"
            cy="90"
            r="86"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 90 90)"
            style={{
              stroke: `url(#score-gradient)`,
            }}
          />
          <defs>
            <linearGradient id="score-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="35%" stopColor="#F59E0B" />
              <stop offset="36%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
        <div className="score-ring-content">
          <span className="score-ring-number">{score}</span>
          <span className="score-ring-denominator">/{maxScore}</span>
        </div>
      </div>
    );
  }
);

ScoreRing.displayName = "ScoreRing";
