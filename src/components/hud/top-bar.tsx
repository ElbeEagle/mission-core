import { Badge } from "@/components/ui/badge";
import { ResourcePool } from "@/types/domain";

const resourceMeta: Array<{ key: keyof ResourcePool; label: string; delta: string }> = [
  { key: "AP", label: "Action", delta: "-12" },
  { key: "SC", label: "Science", delta: "+18" },
  { key: "PR", label: "Production", delta: "+6" },
  { key: "IN", label: "Influence", delta: "+2" },
];

interface TopBarProps {
  resources: ResourcePool;
  activeNode: string;
  activeBuff: string;
}

export function TopBar({ resources, activeNode, activeBuff }: TopBarProps) {
  return (
    <header className="hud-panel px-4 py-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {resourceMeta.map((item) => (
            <div
              key={item.key}
              className="rounded border border-sky-400/20 bg-slate-950/60 px-3 py-2"
            >
              <p className="hud-title text-[10px]">{item.label}</p>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="hud-readout text-xl">{resources[item.key]}</span>
                <span className="font-mono text-xs text-slate-400">{item.delta}/t</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="border-sky-400/40 bg-sky-400/10 text-sky-200 font-mono"
          >
            Active Node: {activeNode}
          </Badge>
          <Badge
            variant="outline"
            className="border-orange-400/40 bg-orange-400/10 text-orange-100 font-mono"
          >
            Buff: {activeBuff}
          </Badge>
        </div>
      </div>
    </header>
  );
}
