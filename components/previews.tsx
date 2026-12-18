import {
  User,
  LayoutDashboard,
  Users,
  CalendarCheck,
  Folder,
  Orbit,
} from "lucide-react";
export function HeroPreview() {
  return (
    <div aria-hidden="true" className="min-w-0 lg:col-span-7">
      <div className="hidden sm:block">
        {" "}
        <div className="relative mx-auto grid max-w-[540px] grid-cols-[1.08fr_1fr] gap-4 py-6">
          <div
            className="absolute inset-0 rounded-card dot-grid opacity-80"
            aria-hidden="true"
          ></div>
          <div
            className="absolute -top-6 right-8 w-72 h-72 rounded-full bg-light-primary-soft/60 dark:bg-dark-primary-soft/40 blur-3xl pointer-events-none"
            aria-hidden="true"
          ></div>

          <div className="relative col-span-2 w-full bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-card shadow-lg p-lg z-10">
            <div className="flex items-center justify-between pb-md border-b border-light-border dark:border-dark-border">
              <div className="flex items-center gap-sm">
                <div className="w-7 h-7 rounded-badge bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-display text-badge">
                  MP
                </div>
                <div>
                  <p className="font-title text-body-md font-semibold text-light-on-card dark:text-dark-on-card">
                    My People HRMS
                  </p>
                  <p className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    Dashboard Overview
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-sm">
                <span className="px-2.5 py-1 rounded-badge bg-light-primary-soft text-light-on-primary-soft dark:bg-dark-primary-soft dark:text-dark-on-primary-soft font-badge text-label-sm tabular-nums">
                  400 Users
                </span>
                <div className="w-7 h-7 rounded-full bg-light-surface-secondary dark:bg-dark-surface-secondary border border-light-border dark:border-dark-border flex items-center justify-center">
                  <User size={16} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-md pt-md">
              <div className="col-span-3 flex flex-col gap-xs border-r border-light-border dark:border-dark-border pr-sm">
                <div className="flex items-center gap-xs py-1.5 rounded-badge bg-light-primary-soft text-light-on-primary-soft dark:bg-dark-primary-soft dark:text-dark-on-primary-soft">
                  <LayoutDashboard size={16} />
                  <span className="font-badge text-[11px]">Overview</span>
                </div>
                <div className="flex items-center gap-xs py-1.5 rounded-badge text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <Users size={16} />
                  <span className="font-badge text-[11px]">Directory</span>
                </div>
                <div className="flex items-center gap-xs py-1.5 rounded-badge text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <CalendarCheck size={16} />
                  <span className="font-badge text-[11px]">Attendance</span>
                </div>
                <div className="flex items-center gap-xs py-1.5 rounded-badge text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <Folder size={16} />
                  <span className="font-badge text-[11px]">Docs</span>
                </div>
              </div>

              <div className="col-span-9 flex flex-col gap-md">
                <div className="grid grid-cols-2 gap-sm">
                  <div className="p-3 rounded-button bg-light-surface-secondary dark:bg-dark-surface-secondary border border-light-border dark:border-dark-border">
                    <span className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted block">
                      Attendance Rate
                    </span>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="font-display text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        96.4%
                      </span>
                      <span className="font-badge text-label-sm text-light-primary dark:text-dark-primary">
                        +1.8%
                      </span>
                    </div>

                    <svg
                      className="w-full h-10 mt-2 text-light-primary dark:text-dark-primary"
                      viewBox="0 0 140 36"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 28 C22 24, 34 14, 54 18 C74 22, 92 8, 114 11 C124 12, 132 6, 138 4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      ></path>
                    </svg>
                  </div>

                  <div className="p-3 rounded-button bg-light-surface-secondary dark:bg-dark-surface-secondary border border-light-border dark:border-dark-border">
                    <span className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted block">
                      Dept. Distribution
                    </span>
                    <span className="font-display text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums block mt-1">
                      400
                    </span>
                    <div
                      className="flex items-end gap-1.5 h-10 mt-2"
                      aria-hidden="true"
                    >
                      <div className="flex-1 h-5 rounded-sm bg-light-primary-soft dark:bg-dark-primary-soft"></div>
                      <div className="flex-1 h-8 rounded-sm bg-light-primary dark:bg-dark-primary"></div>
                      <div className="flex-1 h-6 rounded-sm bg-light-primary-soft dark:bg-dark-primary-soft"></div>
                      <div className="flex-1 h-9 rounded-sm bg-light-primary dark:bg-dark-primary"></div>
                      <div className="flex-1 h-4 rounded-sm bg-light-primary-soft dark:bg-dark-primary-soft"></div>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-button bg-light-surface-secondary dark:bg-dark-surface-secondary border border-light-border dark:border-dark-border flex items-center justify-between">
                  <div className="flex items-center gap-sm">
                    <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary"></span>
                    <span className="font-body text-badge text-light-on-surface dark:text-dark-on-surface">
                      Shift Check-ins Active
                    </span>
                  </div>
                  <span className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                    384 / 400
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-w-0 bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-card shadow-xl p-md z-20">
            <div className="flex items-center justify-between mb-sm">
              <span className="font-title text-body-md font-semibold text-light-on-card dark:text-dark-on-card">
                MyRecruit
              </span>
              <span className="font-badge text-label-sm px-2 py-0.5 rounded-badge bg-light-primary-soft text-light-on-primary-soft dark:bg-dark-primary-soft dark:text-dark-on-primary-soft">
                ATS
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1 text-center">
              <div className="py-1.5 rounded-badge bg-light-surface-secondary dark:bg-dark-surface-secondary">
                <span className="font-badge text-label-sm text-light-on-surface dark:text-dark-on-surface block tabular-nums">
                  24
                </span>
                <span className="font-body text-[10px] text-light-on-surface-muted dark:text-dark-on-surface-muted block">
                  Applied
                </span>
              </div>
              <div className="py-1.5 rounded-badge bg-light-surface-secondary dark:bg-dark-surface-secondary">
                <span className="font-badge text-label-sm text-light-on-surface dark:text-dark-on-surface block tabular-nums">
                  12
                </span>
                <span className="font-body text-[10px] text-light-on-surface-muted dark:text-dark-on-surface-muted block">
                  Screen
                </span>
              </div>
              <div className="py-1.5 rounded-badge bg-light-primary-soft dark:bg-dark-primary-soft">
                <span className="font-badge text-label-sm text-light-on-primary-soft dark:text-dark-on-primary-soft block tabular-nums">
                  5
                </span>
                <span className="font-body text-[10px] text-light-on-primary-soft dark:text-dark-on-primary-soft block">
                  Interview
                </span>
              </div>
              <div className="py-1.5 rounded-badge bg-light-surface-secondary dark:bg-dark-surface-secondary">
                <span className="font-badge text-label-sm text-light-on-surface dark:text-dark-on-surface block tabular-nums">
                  2
                </span>
                <span className="font-body text-[10px] text-light-on-surface-muted dark:text-dark-on-surface-muted block">
                  Offer
                </span>
              </div>
            </div>
          </div>

          <div className="relative min-w-0 bg-dark-surface-secondary text-dark-on-surface border border-dark-border rounded-card shadow-xl p-md z-20">
            <div className="flex items-center justify-between pb-sm mb-sm border-b border-dark-border">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-dark-border"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-dark-border"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-dark-primary"></span>
              </div>
              <span className="font-badge text-label-sm text-dark-on-surface-muted">
                TS · dashboard.tsx
              </span>
            </div>
            <pre className="font-badge text-badge leading-relaxed overflow-hidden">
              <code>
                <span className="text-dark-primary">const</span> Dashboard = ()
                =&gt; &#123;{"\n  "}
                <span className="text-dark-primary">return</span> &lt;Overview
                users=&#123;<span className="text-dark-primary">400</span>&#125;
                /&gt;
                <span className="inline-block w-1.5 h-3.5 bg-dark-primary align-middle ml-0.5"></span>
                ;{"\n"}&#125;;
              </code>
            </pre>
          </div>
        </div>{" "}
      </div>
      <div className="sm:hidden">
        {" "}
        <div className="flex flex-col gap-sm pt-sm">
          <div className="bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-card p-card-mobile shadow-sm flex flex-col gap-md">
            <div className="flex items-center justify-between pb-sm border-b border-light-border dark:border-dark-border">
              <span className="font-title text-body-md font-semibold">
                My People HRMS
              </span>
              <span className="px-2.5 py-0.5 rounded-badge bg-light-primary-soft text-light-on-primary-soft dark:bg-dark-primary-soft dark:text-dark-on-primary-soft font-badge text-badge-mobile tabular-nums">
                400 Users
              </span>
            </div>
            <div className="grid grid-cols-2 gap-sm">
              <div className="p-3 rounded-button bg-light-surface-secondary dark:bg-dark-surface-secondary">
                <span className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted block">
                  Attendance
                </span>
                <span className="font-display text-title-md-mobile text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  96.4%
                </span>
              </div>
              <div className="p-3 rounded-button bg-light-surface-secondary dark:bg-dark-surface-secondary">
                <span className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted block">
                  MyRecruit
                </span>
                <span className="font-display text-title-md-mobile text-light-primary dark:text-dark-primary">
                  4 Stages
                </span>
              </div>
            </div>
          </div>

          <div className="bg-dark-surface-secondary text-dark-on-surface border border-dark-border rounded-card p-md">
            <div className="flex items-center justify-between pb-xs mb-xs border-b border-dark-border">
              <span className="font-badge text-label-sm text-dark-on-surface-muted">
                dashboard.tsx
              </span>
              <span className="w-2 h-2 rounded-full bg-dark-primary"></span>
            </div>
            <pre className="font-badge text-badge-mobile overflow-x-auto">
              <code>
                <span className="text-dark-primary">const</span> Dashboard = ()
                =&gt; &lt;Overview users=&#123;
                <span className="text-dark-primary">400</span>&#125; /&gt;;
              </code>
            </pre>
          </div>
        </div>{" "}
      </div>
    </div>
  );
}
function People() {
  return (
    <div className="rounded-button border border-dark-border bg-dark-surface-secondary overflow-hidden p-md">
      <div className="flex items-center justify-between pb-sm mb-sm border-b border-dark-border">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-dark-border"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-dark-border"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-dark-primary"></span>
        </div>
        <span className="font-badge text-label-sm text-dark-on-surface-muted">
          My People · Enterprise HRMS
        </span>
      </div>
      <div className="grid grid-cols-3 gap-sm">
        <div className="col-span-2 p-3 rounded-badge bg-dark-card border border-dark-border">
          <span className="font-badge text-label-sm text-dark-on-surface-muted block">
            Active Employees
          </span>
          <span className="font-display text-title-md text-dark-on-surface tabular-nums">
            400
          </span>
          <div className="mt-2 flex items-center gap-2">
            <span className="h-1.5 flex-1 rounded-full bg-dark-primary-soft overflow-hidden">
              <span className="block w-4/5 h-full bg-dark-primary"></span>
            </span>
            <span className="font-badge text-label-sm text-dark-primary">
              96%
            </span>
          </div>
        </div>
        <div className="p-3 rounded-badge bg-dark-card border border-dark-border flex flex-col justify-between">
          <span className="font-badge text-label-sm text-dark-on-surface-muted">
            Calendar
          </span>
          <span className="font-badge text-badge text-dark-primary">
            Dec 2026
          </span>
        </div>
      </div>
    </div>
  );
}
function Recruit() {
  return (
    <div className="rounded-button border border-light-border dark:border-dark-border bg-light-surface-secondary dark:bg-dark-surface-secondary overflow-hidden p-md">
      <div className="flex items-center justify-between pb-sm mb-sm border-b border-light-border dark:border-dark-border">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-light-border dark:bg-dark-border"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-light-border dark:bg-dark-border"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-light-primary dark:bg-dark-primary"></span>
        </div>
        <span className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
          MyRecruit · Recruiter Pipeline
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-sm">
        <div className="p-2.5 rounded-badge bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border">
          <span className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted block">
            Applied
          </span>
          <span className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
            38
          </span>
        </div>
        <div className="p-2.5 rounded-badge bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border">
          <span className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted block">
            Screening
          </span>
          <span className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
            14
          </span>
        </div>
        <div className="p-2.5 rounded-badge bg-light-primary-soft dark:bg-dark-primary-soft border border-light-border dark:border-dark-border">
          <span className="font-badge text-label-sm text-light-on-primary-soft dark:text-dark-on-primary-soft block">
            Interview
          </span>
          <span className="font-title text-body-md font-semibold text-light-on-primary-soft dark:text-dark-on-primary-soft tabular-nums">
            6
          </span>
        </div>
        <div className="p-2.5 rounded-badge bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border">
          <span className="font-badge text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted block">
            Offer
          </span>
          <span className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
            3
          </span>
        </div>
      </div>
    </div>
  );
}
function Alpha() {
  return (
    <div className="rounded-button border border-dark-border bg-dark-surface overflow-hidden p-md relative">
      <div className="flex items-center justify-between pb-sm mb-sm border-b border-dark-border">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-dark-border"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-dark-border"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-dark-primary"></span>
        </div>
        <span className="font-badge text-label-sm text-dark-primary">
          AlphaGe · Interactive Marketing
        </span>
      </div>
      <div className="p-3 rounded-badge bg-dark-primary-soft/50 border border-dark-border flex items-center justify-between">
        <div>
          <span className="font-badge text-label-sm text-dark-primary block">
            Scroll-Driven Showcase
          </span>
          <span className="font-title text-body-md font-semibold text-dark-on-surface">
            Interactive Product Experience
          </span>
        </div>
        <Orbit size={16} />
      </div>
    </div>
  );
}
function Flow() {
  return (
    <div className="rounded-button border border-light-border bg-light-surface overflow-hidden p-md">
      <div className="flex items-center justify-between pb-sm mb-sm border-b border-light-border">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-light-border"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-light-border"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-light-primary"></span>
        </div>
        <span className="px-2 py-0.5 rounded-badge bg-light-primary-soft text-light-on-primary-soft font-badge text-label-sm">
          Concept Preview
        </span>
      </div>
      <div className="grid grid-cols-2 gap-sm">
        <div className="p-3 rounded-badge bg-light-card border border-light-border">
          <span className="font-badge text-label-sm text-light-on-surface-muted block">
            Client Portfolio
          </span>
          <span className="font-title text-body-md font-semibold text-light-primary">
            Compliance Hub
          </span>
        </div>
        <div className="p-3 rounded-badge bg-light-card border border-light-border">
          <span className="font-badge text-label-sm text-light-on-surface-muted block">
            Deadlines
          </span>
          <span className="font-title text-body-md font-semibold text-light-on-surface">
            ITR &amp; GST
          </span>
        </div>
      </div>
    </div>
  );
}
export const previews = {
  mypeople: People,
  myrecruit: Recruit,
  alphage: Alpha,
  caflow: Flow,
};
