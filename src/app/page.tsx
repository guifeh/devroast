import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { CodeInput } from "@/components/ui/code-input";
import { TableRow, TableRowRank, TableRowScore, TableRowCode, TableRowLanguage } from "@/components/ui/table-row";

export const metadata: Metadata = {
  title: "devroast - brutally honest code review",
  description: "drop your code below and we'll rate it",
};

export default function HomePage() {
  const leaderboardData = [
    { rank: 1, score: 1.2, code: "eval(prompt('enter code'))", language: "javascript" },
    { rank: 2, score: 1.8, code: "if (x == true) { return true; }", language: "typescript" },
    { rank: 3, score: 2.1, code: "SELECT * FROM users WHERE 1=1", language: "sql" },
  ];

  const staticCode = `function calculateTotal(items) {
  var total = 0;
  // TODO: handle tax calculation
  // TODO: handle currency conversion
  return total;
}`;

  return (
    <main className="min-h-screen bg-bg-page">
      <div className="flex flex-col items-center gap-8 mx-auto max-w-4xl pt-20">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="font-mono text-[36px] font-bold">
            <span className="text-accent-green">$</span>
            <span className="text-text-primary"> paste your code. get roasted.</span>
          </h1>
          <span className="font-mono text-sm text-text-secondary">
            {"// drop your code below and we'll rate it — brutally honest or full roast mode"}
          </span>
        </div>

        <CodeInput value={staticCode} />

        <div className="flex items-center justify-between w-full max-w-[780px]">
          <div className="flex items-center gap-4">
            <Toggle>roast mode</Toggle>
            <span className="font-mono text-xs text-text-tertiary">
              {"// maximum sarcasm enabled"}
            </span>
          </div>
          <Button variant="primary">$ roast_my_code</Button>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs text-text-tertiary">
          <span>2,847 codes roasted</span>
          <span>·</span>
          <span>avg score: 4.2/10</span>
        </div>

        <div className="h-15" />

        <div className="w-full max-w-[960px]">
          <div className="flex flex-col gap-1 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-accent-green">{"//"}</span>
                <span className="font-mono text-sm font-bold text-text-primary">shame_leaderboard</span>
              </div>
              <Link
                href="/leaderboard"
                className="flex items-center gap-1 px-3 py-1.5 border border-border-primary font-mono text-xs text-text-secondary hover:bg-bg-surface"
              >
                $ view_all &gt;&gt;
              </Link>
            </div>
            <span className="font-mono text-xs text-text-tertiary">
              {"// the worst code on the internet, ranked by shame"}
            </span>
          </div>

          <div className="border border-border-primary">
            <div className="flex items-center gap-6 px-5 py-2.5 bg-bg-surface border-b border-border-primary">
              <div className="w-12">
                <span className="font-mono text-xs text-text-tertiary font-medium">rank</span>
              </div>
              <div className="w-16">
                <span className="font-mono text-xs text-text-tertiary font-medium">score</span>
              </div>
              <div className="flex-1">
                <span className="font-mono text-xs text-text-tertiary font-medium">code</span>
              </div>
              <div className="w-24">
                <span className="font-mono text-xs text-text-tertiary font-medium">lang</span>
              </div>
            </div>

            {leaderboardData.map((item, index) => (
              <TableRow key={item.rank} className={index === 0 ? "bg-bg-surface" : ""}>
                <TableRowRank highlight>#{item.rank}</TableRowRank>
                <TableRowScore variant={item.score <= 2 ? "bad" : "medium"}>{item.score.toFixed(1)}</TableRowScore>
                <TableRowCode>{item.code}</TableRowCode>
                <TableRowLanguage>{item.language}</TableRowLanguage>
              </TableRow>
            ))}
          </div>

          <div className="flex justify-center py-4 font-mono text-xs text-text-tertiary">
            <Link href="/leaderboard" className="hover:underline">
              showing top 3 of 2,847 · view full leaderboard &gt;&gt;
            </Link>
          </div>
        </div>

        <div className="h-15" />
      </div>
    </main>
  );
}
