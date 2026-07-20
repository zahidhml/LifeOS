import { useState, KeyboardEvent } from "react";
import { useTaskStore } from "../store/useTaskStore";
import { Plus } from "lucide-react";

export function TaskInput() {
  const [title, setTitle] = useState("");
  const { addTask } = useTaskStore();

  const handleKeyDown = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && title.trim()) {
      await addTask({
        title: title.trim(),
        description: null,
        priority: "MEDIUM",
        categoryId: null,
        projectId: null,
      });
      setTitle("");
    }
  };

  return (
    <div className="relative mb-6">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
        <Plus size={18} />
      </div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a new task... (Press Enter)"
        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm"
      />
    </div>
  );
}
