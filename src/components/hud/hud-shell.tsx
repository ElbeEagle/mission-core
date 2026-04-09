"use client";

import { AdjutantTerminal } from "@/components/hud/adjutant-terminal";
import { MainView } from "@/components/hud/main-view";
import { Sidebar } from "@/components/hud/sidebar";
import { TopBar } from "@/components/hud/top-bar";
import { useMissionStore } from "@/store/mission-store";

export function HudShell() {
  const resources = useMissionStore((state) => state.resources);
  const activeNode = useMissionStore((state) => state.activeNode);
  const activeBuff = useMissionStore((state) => state.activeBuff);
  const projects = useMissionStore((state) => state.projects);
  const logs = useMissionStore((state) => state.logs);

  return (
    <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col gap-4 p-4 md:p-6">
      <TopBar resources={resources} activeNode={activeNode} activeBuff={activeBuff} />
      <div className="grid flex-1 gap-4 lg:grid-cols-[1.5fr_0.9fr]">
        <MainView projects={projects} />
        <Sidebar logs={logs} />
      </div>
      <AdjutantTerminal />
    </div>
  );
}
