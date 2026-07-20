import { Task } from "../types";
import { useTaskStore } from "../store/useTaskStore";
import { Check, Trash2, GripVertical } from "lucide-react";
import { cn } from "../../../shared/utils/cn";

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const { toggleTaskStatus, deleteTask } = useTaskStore();
  const isCompleted = task.status === "DONE";

  return (
    <div
      className={cn(
        "group flex items-center gap-3 p-3 mb-2 rounded-xl border transition-all duration-200",
        isCompleted
          ? "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
          : "bg-white dark:bg-slate-800 border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-md",
      )}
    >
      {/* Drag Handle (Visual Only for now) */}
      <button className="text-slate-300 dark:text-slate-600 cursor-grab hover:text-slate-500 transition-colors">
        <GripVertical size={16} />
      </button>

      {/* Checkbox */}
      <button
        onClick={() => toggleTaskStatus(task.id, task.status)}
        className={cn(
          "flex items-center justify-center w-5 h-5 rounded border transition-all",
          isCompleted
            ? "bg-primary border-primary text-white"
            : "border-slate-300 dark:border-slate-600 hover:border-primary dark:hover:border-primary",
        )}
      >
        {isCompleted && <Check size={12} strokeWidth={3} />}
      </button>

      {/* Title */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm font-medium truncate transition-colors duration-200",
            isCompleted
              ? "text-slate-400 dark:text-slate-500 line-through"
              : "text-slate-700 dark:text-slate-200",
          )}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-slate-400 truncate mt-0.5">
            {task.description}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => deleteTask(task.id)}
          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-md transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
