import { Minus, Square, X } from "lucide-react";

export function TitleBar() {
  const handleClose = () => window.close();
  // Since we're keeping it simple for the UI shell, we will just use basic window controls
  // In a full implementation we would invoke IPC to minimize/maximize

  return (
    <div className="h-10 w-full flex items-center justify-between bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 drag select-none fixed top-0 z-50">
      <div className="flex items-center pl-4 h-full">
        <span className="text-xs font-semibold tracking-widest text-slate-500 dark:text-slate-400 uppercase">
          LifeOS
        </span>
      </div>

      <div className="flex h-full no-drag">
        <button className="h-full px-4 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors">
          <Minus size={14} />
        </button>
        <button className="h-full px-4 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors">
          <Square size={12} />
        </button>
        <button
          onClick={handleClose}
          className="h-full px-4 hover:bg-red-500 hover:text-white text-slate-500 transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
