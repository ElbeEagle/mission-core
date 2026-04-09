import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TechNode } from "@/types/domain";

interface MainViewProps {
  projects: TechNode[];
}

export function MainView({ projects }: MainViewProps) {
  return (
    <section className="space-y-3">
      <h2 className="hud-title text-xs">Core Projects</h2>
      <div className="grid gap-3">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="bg-slate-950/75 border-sky-500/20 shadow-[inset_0_0_24px_rgba(56,189,248,0.08)]"
          >
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-slate-100 font-mono text-sm">
                <span>{project.title}</span>
                <span className="text-sky-300 text-xs">Tier {project.tier}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Progress value={project.progress} className="h-2 bg-slate-800" />
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-slate-400 uppercase">{project.status}</span>
                <span className="text-sky-200">{project.progress}%</span>
              </div>
              <p className="text-xs text-orange-200/90">Unlock Buff: {project.buff ?? "N/A"}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
