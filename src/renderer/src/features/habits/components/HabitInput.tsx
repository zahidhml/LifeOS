import { useState, KeyboardEvent } from "react";
import { useHabitStore } from "../store/useHabitStore";
import { Plus } from "lucide-react";

export function HabitInput() {
  const [title, setTitle] = useState("");
  const { addHabit } = useHabitStore();

  const handleKeyDown = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && title.trim()) {
      await addHabit({
        title: title.trim(),
        description: null,
        frequency: "DAILY",
        categoryId: null,
      });
      setTitle("");
    }
  };

  return (
    <div className="relative mb-6">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-secondary/50">
        <Plus size={18} />
      </div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Build a new habit... (Press Enter)"
        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all shadow-sm"
      />
    </div>
  );
}
