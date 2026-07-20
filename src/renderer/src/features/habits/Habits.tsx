import { useEffect, useMemo } from "react";
import { useHabitStore } from "./store/useHabitStore";
import { HabitRow } from "./components/HabitRow";
import { HabitInput } from "./components/HabitInput";
import { Repeat } from "lucide-react";

export function Habits() {
  const { habits, isLoading, error, fetchHabits } = useHabitStore();

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  // Generate the last 7 days for the column headers
  const last7Days = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      d.setHours(0, 0, 0, 0);
      return d;
    });
  }, []);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out h-full flex flex-col">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
            <Repeat className="text-secondary" size={28} />
            Habits
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Track consistency and build discipline.
          </p>
        </div>
      </header>

      <div className="max-w-4xl w-full flex-1 flex flex-col">
        <HabitInput />

        {error && (
          <div className="p-4 mb-4 text-sm text-red-500 bg-red-50 dark:bg-red-500/10 rounded-lg">
            Error loading habits: {error}
          </div>
        )}

        <div className="flex-1 overflow-y-auto pr-2 pb-12">
          {isLoading && habits.length === 0 ? (
            <div className="text-center text-slate-400 py-12">
              Loading habits...
            </div>
          ) : habits.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400">
              <Repeat
                size={48}
                className="mx-auto text-slate-300 dark:text-slate-700 mb-4"
              />
              <p>No habits tracked yet.</p>
              <p className="text-sm">
                Press Enter in the input above to create one.
              </p>
            </div>
          ) : (
            <div className="glass-card overflow-hidden">
              {/* Matrix Header */}
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                <div className="flex-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Habit
                </div>
                <div className="flex items-center gap-2 pr-10">
                  {last7Days.map((day, idx) => (
                    <div key={idx} className="w-8 text-center">
                      <div className="text-[10px] text-slate-400 uppercase font-medium">
                        {day.toLocaleDateString("en-US", { weekday: "narrow" })}
                      </div>
                      <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {day.getDate()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {habits.map((habit) => (
                  <HabitRow key={habit.id} habit={habit} days={last7Days} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
