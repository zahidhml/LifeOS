import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  Repeat,
  BookOpen,
  Target,
  FolderKanban,
  Settings,
} from "lucide-react";
import { cn } from "../shared/utils/cn";

const NAV_ITEMS = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Habits", path: "/habits", icon: Repeat },
  { name: "Journal", path: "/journal", icon: BookOpen },
  { name: "Goals", path: "/goals", icon: Target },
  { name: "Projects", path: "/projects", icon: FolderKanban },
];

export function Sidebar() {
  return (
    <aside className="w-64 h-full bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col pt-14 pb-4">
      <div className="px-4 mb-6">
        <h2 className="text-xs font-semibold text-slate-400 tracking-wider uppercase mb-3">
          Modules
        </h2>
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-primary/10 text-primary dark:text-blue-400"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200",
                  )
                }
              >
                <Icon size={18} strokeWidth={2} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto px-4">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200",
            )
          }
        >
          <Settings size={18} strokeWidth={2} />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}
