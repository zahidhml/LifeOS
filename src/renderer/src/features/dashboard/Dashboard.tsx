export function Dashboard() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Good Morning!
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Here&apos;s what&apos;s happening today.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Dummy Dashboard Cards */}
        <div className="glass-card p-6 border-l-4 border-l-primary">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-500 mb-1">
            Tasks
          </h3>
          <p className="text-3xl font-bold">12</p>
          <p className="text-xs text-slate-400 mt-2">4 due today</p>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-secondary">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-500 mb-1">
            Habits
          </h3>
          <p className="text-3xl font-bold">100%</p>
          <p className="text-xs text-slate-400 mt-2">Perfect streak!</p>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-blue-400">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-500 mb-1">
            Focus
          </h3>
          <p className="text-3xl font-bold">2h 45m</p>
          <p className="text-xs text-slate-400 mt-2">Deep work today</p>
        </div>
      </div>

      <div className="mt-12 glass-card h-64 p-6 flex items-center justify-center text-slate-400">
        <p>Activity Chart Placeholder</p>
      </div>
    </div>
  );
}
