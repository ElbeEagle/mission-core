"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AdjutantTerminal() {
  const [input, setInput] = useState("");
  const [echo, setEcho] = useState(
    "ADJUTANT-01 ONLINE. Awaiting commander settlement input..."
  );

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    setEcho(`LOG ACCEPTED :: ${input.trim()}`);
    setInput("");
  };

  return (
    <section className="hud-panel-critical p-3">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="hud-title text-xs text-orange-300">Adjutant Terminal</h2>
        <span className="font-mono text-[11px] text-orange-200/80">Phase 1 / Local Echo</span>
      </div>
      <p className="rounded border border-orange-400/20 bg-slate-950/80 px-3 py-2 font-mono text-xs text-orange-100/90">
        {echo}
      </p>
      <form onSubmit={onSubmit} className="mt-3 flex gap-2">
        <Input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="输入自然语言结算日志..."
          className="font-mono border-slate-600/70 bg-slate-950 text-slate-100"
        />
        <Button type="submit" className="font-mono bg-orange-500 hover:bg-orange-400 text-slate-950">
          Commit
        </Button>
      </form>
    </section>
  );
}
