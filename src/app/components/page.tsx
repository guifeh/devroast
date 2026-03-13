"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import { DiffLine } from "@/components/ui/diff-line";
import { ScoreRing } from "@/components/ui/score-ring";

export default function ComponentsPage() {
  const [toggleOn, setToggleOn] = useState(false);

  const codeExample = `function calculateTotal() {
  const total = 0;
  return total;
}`;

  return (
    <main className="min-h-screen bg-bg-page p-8">
      <div className="mx-auto max-w-4xl space-y-12">
        <h1 className="font-mono text-3xl font-bold text-text-primary">UI Components</h1>

        <section className="space-y-4">
          <h2 className="font-mono text-xl font-semibold text-text-secondary">Button</h2>
          <div className="space-y-6 rounded-lg border border-border-primary bg-bg-surface p-6">
            <div className="space-y-2">
              <h3 className="font-mono text-sm text-text-tertiary">Variants</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">$ roast_my_code</Button>
                <Button variant="secondary">$ share_roast</Button>
                <Button variant="outline">$ view_all &gt;&gt;</Button>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xl font-semibold text-text-secondary">Toggle</h2>
          <div className="space-y-6 rounded-lg border border-border-primary bg-bg-surface p-6">
            <div className="space-y-2">
              <h3 className="font-mono text-sm text-text-tertiary">States</h3>
              <div className="flex flex-wrap items-center gap-6">
                <Toggle checked={toggleOn} onCheckedChange={setToggleOn}>roast mode</Toggle>
                <Toggle checked={!toggleOn} onCheckedChange={(v) => setToggleOn(!v)}>roast mode</Toggle>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xl font-semibold text-text-secondary">Badge</h2>
          <div className="space-y-6 rounded-lg border border-border-primary bg-bg-surface p-6">
            <div className="space-y-2">
              <h3 className="font-mono text-sm text-text-tertiary">Variants</h3>
              <div className="flex flex-wrap gap-6">
                <Badge variant="critical">critical</Badge>
                <Badge variant="warning">warning</Badge>
                <Badge variant="good">good</Badge>
                <Badge variant="verdict">needs_serious_help</Badge>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xl font-semibold text-text-secondary">Card</h2>
          <div className="space-y-6 rounded-lg border border-border-primary bg-bg-surface p-6">
            <Card>
              <CardHeader>
                <span className="w-2 h-2 rounded-full bg-accent-red" />
                <Badge variant="critical">critical</Badge>
              </CardHeader>
              <CardTitle>using var instead of const/let</CardTitle>
              <CardDescription>
                the var keyword is function-scoped rather than block-scoped, which can lead to unexpected behavior and bugs.
              </CardDescription>
            </Card>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xl font-semibold text-text-secondary">CodeBlock</h2>
          <div className="space-y-6 rounded-lg border border-border-primary bg-bg-surface p-6">
            <CodeBlock>
              <CodeBlock.Header>
                <CodeBlock.Dots />
                <CodeBlock.Filename>calculate.js</CodeBlock.Filename>
              </CodeBlock.Header>
              <CodeBlock.Body code={codeExample} language="javascript" />
            </CodeBlock>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xl font-semibold text-text-secondary">DiffLine</h2>
          <div className="space-y-6 rounded-lg border border-border-primary bg-bg-surface p-6">
            <div className="flex flex-col">
              <DiffLine type="removed" code="var total = 0;" />
              <DiffLine type="added" code="const total = 0;" />
              <DiffLine type="context" code="for (let i = 0; i &lt; items.length; i++) {" />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xl font-semibold text-text-secondary">ScoreRing</h2>
          <div className="space-y-6 rounded-lg border border-border-primary bg-bg-surface p-6">
            <ScoreRing score={3.5} maxScore={10} />
          </div>
        </section>
      </div>
    </main>
  );
}
