import { Habit } from "../types";
import { useHabitStore } from "../store/useHabitStore";
import { cn } from "../../../shared/utils/cn";
import { Trash2 } from "lucide-react";

interface HabitRowProps {
  habit: Habit;
  days: Date[];
}

export function HabitRow({ habit, days }: HabitRowProps) {
  const { toggleCompletion, deleteHabit } = useHabitStore();

  const checkIsCompleted = (date: Date) => {
    return habit.completions.some((c) => {
      const cDate = new Date(c.date);
      return (
        cDate.getFullYear() === date.getFullYear() &&
        cDate.getMonth() === date.getMonth() &&
        cDate.getDate() === date.getDate()
      );
    });
  };

  const handleToggle = (date: Date) => {
    // Format YYYY-MM-DD for consistency
    const dateStr = date.toISOString();
    toggleCompletion(habit.id, dateStr);
  };

  return (
    <div className="group flex items-center justify-between p-3 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      {/* Habit Details */}
      <div className="flex-1 pr-4">
        <h4 className="text-sm font-medium text-slate-800 dark:text-slate-200">
          {habit.title}
        </h4>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
            {habit.frequency}
          </span>
          <span className="text-xs text-slate-400">
            Streak: {habit.completions.length}
          </span>
        </div>
      </div>

      {/* Completion Matrix (Last N Days) */}
      <div className="flex items-center gap-2">
        {days.map((day, idx) => {
          const isCompleted = checkIsCompleted(day);
          const isToday = day.toDateString() === new Date().toDateString();

          return (
            <button
              key={idx}
              onClick={() => handleToggle(day)}
              title={day.toDateString()}
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300",
                isCompleted
                  ? "bg-secondary text-white shadow-sm scale-100"
                  : isToday
                    ? "bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 scale-100"
                    : "bg-slate-100 dark:bg-slate-800/50 scale-95 hover:scale-100 hover:bg-slate-200 dark:hover:bg-slate-700",
              )}
            >
              {/* Optional: Add a tiny check icon or just color fill */}
              {isCompleted && (
                <div className="w-2 h-2 rounded-full bg-white opacity-80" />
              )}
            </button>
          );
        })}

        {/* Actions */}
        <div className="w-8 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity ml-2">
          <button
            onClick={() => deleteHabit(habit.id)}
            className="p-1.5 text-slate-400 hover:text-red-500 rounded transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
