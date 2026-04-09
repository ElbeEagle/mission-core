import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { OBSERVATION_NODES } from "@/lib/constants/mock-data";
import { MissionLogEntry } from "@/types/domain";

interface SidebarProps {
  logs: MissionLogEntry[];
}

export function Sidebar({ logs }: SidebarProps) {
  return (
    <aside className="hud-panel p-3">
      <h2 className="hud-title text-xs">Strategic Queue</h2>
      <div className="mt-2 space-y-2 rounded border border-slate-700/70 bg-slate-950/70 p-2">
        {OBSERVATION_NODES.map((node) => (
          <div key={node.id} className="font-mono text-xs text-slate-300">
            [{node.type}] {node.name}
          </div>
        ))}
      </div>

      <Separator className="my-3 bg-slate-700/80" />

      <h2 className="hud-title text-xs">System Log</h2>
      <ScrollArea className="mt-2 h-[320px] rounded border border-slate-700/70 bg-slate-950/80 p-2">
        <div className="space-y-2">
          {logs.map((entry) => (
            <article key={entry.id} className="font-mono text-xs text-slate-300">
              <p className="text-slate-500">{entry.timestamp}</p>
              <p>{entry.message}</p>
            </article>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
