import { useEffect } from "react";
import { useTaskStore } from "./store/useTaskStore";
import { TaskItem } from "./components/TaskItem";
import { TaskInput } from "./components/TaskInput";
import { CheckSquare } from "lucide-react";

export function Tasks() {
  const { tasks, isLoading, error, fetchTasks } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out h-full flex flex-col">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
            <CheckSquare className="text-primary" size={28} />
            Tasks
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Manage your daily priorities.
          </p>
        </div>
      </header>

      <div className="max-w-3xl w-full flex-1 flex flex-col">
        <TaskInput />

        {error && (
          <div className="p-4 mb-4 text-sm text-red-500 bg-red-50 dark:bg-red-500/10 rounded-lg">
            Error loading tasks: {error}
          </div>
        )}

        <div className="flex-1 overflow-y-auto pr-2 pb-12">
          {isLoading && tasks.length === 0 ? (
            <div className="text-center text-slate-400 py-12">
              Loading tasks...
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400">
              <CheckSquare
                size={48}
                className="mx-auto text-slate-300 dark:text-slate-700 mb-4"
              />
              <p>You have no tasks yet.</p>
              <p className="text-sm">
                Press Enter in the input above to create one.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {tasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
