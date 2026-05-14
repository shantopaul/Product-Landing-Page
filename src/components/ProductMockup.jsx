import {
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  FolderKanban,
  MessageSquareText,
  TrendingUp,
  UsersRound,
} from "lucide-react";

const projects = [
  { name: "Website redesign", progress: "82%", status: "On track" },
  { name: "Launch campaign", progress: "64%", status: "Review" },
  { name: "Mobile sprint", progress: "48%", status: "Active" },
];

const activity = [
  "Amina approved the automation flow",
  "James moved onboarding to review",
  "Sarah added notes to analytics sprint",
];

function ProductMockup() {
  return (
    <div
      id="demo"
      className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft"
      aria-label="FlowPilot dashboard preview"
    >
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-950 px-5 py-4 text-white">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-amber-300" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
          FlowPilot workspace
        </span>
      </div>

      <div className="grid bg-slate-50 md:grid-cols-[190px_1fr]">
        <aside className="hidden border-r border-slate-200 bg-white p-5 md:block">
          <div className="mb-6 text-sm font-bold text-slate-950">BrightLabs</div>
          <nav className="space-y-2 text-sm font-semibold text-slate-500">
            {[
              ["Dashboard", BarChart3],
              ["Projects", FolderKanban],
              ["Team", UsersRound],
              ["Messages", MessageSquareText],
            ].map(([label, Icon]) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl px-3 py-2 first:bg-brand-50 first:text-brand-700"
              >
                <Icon aria-hidden="true" size={16} />
                {label}
              </div>
            ))}
          </nav>
        </aside>

        <div className="space-y-5 p-4 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Tasks done", "248", CheckCircle2, "text-emerald-600"],
              ["Hours saved", "76", Clock3, "text-brand-600"],
              ["Due this week", "12", CalendarCheck, "text-amber-600"],
            ].map(([label, value, Icon, color]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
                <Icon aria-hidden="true" className={color} size={18} />
                <div className="mt-3 text-2xl font-bold text-slate-950">{value}</div>
                <div className="text-xs font-semibold text-slate-500">{label}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-950">Project progress</h2>
                  <p className="text-sm text-slate-500">Live workload overview</p>
                </div>
                <TrendingUp aria-hidden="true" className="text-emerald-500" size={20} />
              </div>
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-700">{project.name}</span>
                      <span className="text-slate-500">{project.status}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-brand-600"
                        style={{ width: project.progress }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5 text-white">
              <h2 className="text-base font-bold">Team activity</h2>
              <div className="mt-4 space-y-4">
                {activity.map((item) => (
                  <div key={item} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-mint-500" />
                    <p className="text-sm leading-6 text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-white/10 p-4">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-sm text-slate-300">customer satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductMockup;
