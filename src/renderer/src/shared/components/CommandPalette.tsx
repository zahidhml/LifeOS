import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  LayoutDashboard,
  CheckSquare,
  Repeat,
  FolderKanban,
  Target,
  Moon,
  Sun,
  Monitor,
} from "lucide-react";
import { useCommandStore } from "../store/useCommandStore";
import { cn } from "../utils/cn";

interface Command {
  id: string;
  title: string;
  icon: any;
  action: () => void;
  category: "Navigation" | "Actions" | "Theme";
}

export function CommandPalette() {
  const { isOpen, close, toggle } = useCommandStore();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const commands: Command[] = [
    // Navigation
    {
      id: "nav-home",
      title: "Go to Dashboard",
      icon: LayoutDashboard,
      category: "Navigation",
      action: () => navigate("/"),
    },
    {
      id: "nav-tasks",
      title: "Go to Tasks",
      icon: CheckSquare,
      category: "Navigation",
      action: () => navigate("/tasks"),
    },
    {
      id: "nav-habits",
      title: "Go to Habits",
      icon: Repeat,
      category: "Navigation",
      action: () => navigate("/habits"),
    },
    {
      id: "nav-projects",
      title: "Go to Projects",
      icon: FolderKanban,
      category: "Navigation",
      action: () => navigate("/projects"),
    },
    {
      id: "nav-goals",
      title: "Go to Goals",
      icon: Target,
      category: "Navigation",
      action: () => navigate("/goals"),
    },

    // Theme (Simulated actions for now until ThemeEngine is built)
    {
      id: "theme-dark",
      title: "Switch to Dark Mode",
      icon: Moon,
      category: "Theme",
      action: () => document.documentElement.classList.add("dark"),
    },
    {
      id: "theme-light",
      title: "Switch to Light Mode",
      icon: Sun,
      category: "Theme",
      action: () => document.documentElement.classList.remove("dark"),
    },
    {
      id: "theme-system",
      title: "Switch to System Theme",
      icon: Monitor,
      category: "Theme",
      action: () => {
        if (window.matchMedia("(prefers-color-scheme: dark)").matches)
          document.documentElement.classList.add("dark");
        else document.documentElement.classList.remove("dark");
      },
    },
  ];

  // Filter commands
  const filteredCommands =
    query === ""
      ? commands
      : commands.filter(
          (command) =>
            command.title.toLowerCase().includes(query.toLowerCase()) ||
            command.category.toLowerCase().includes(query.toLowerCase()),
        );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        close();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, toggle, close]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Handle keyboard navigation within the palette
  useEffect(() => {
    if (!isOpen) return;

    const handleListNavigation = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex(
          (prev) =>
            (prev - 1 + filteredCommands.length) % filteredCommands.length,
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
          close();
        }
      }
    };

    window.addEventListener("keydown", handleListNavigation);
    return () => window.removeEventListener("keydown", handleListNavigation);
  }, [isOpen, filteredCommands, selectedIndex, close]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] sm:pt-[20vh]">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={close}
      />

      {/* Modal */}
      <div className="relative w-full max-w-xl transform overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl transition-all animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[60vh]">
        {/* Search Input */}
        <div className="relative border-b border-slate-100 dark:border-slate-800 shrink-0">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            size={20}
          />
          <input
            ref={inputRef}
            type="text"
            className="w-full h-14 pl-12 pr-4 bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-0 text-lg"
            placeholder="Search commands, navigate, or create..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0); // reset selection on type
            }}
          />
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-2 flex-1 scroll-smooth">
          {filteredCommands.length === 0 ? (
            <div className="py-14 text-center text-sm text-slate-500">
              No results found for &quot;{query}&quot;
            </div>
          ) : (
            <div className="space-y-1">
              {filteredCommands.map((command, idx) => {
                const Icon = command.icon;
                const isSelected = idx === selectedIndex;

                return (
                  <button
                    key={command.id}
                    onClick={() => {
                      command.action();
                      close();
                    }}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-colors duration-100",
                      isSelected
                        ? "bg-primary text-white"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",
                    )}
                  >
                    <Icon
                      size={18}
                      className={cn(
                        isSelected ? "text-white" : "text-slate-400",
                      )}
                    />
                    <span className="text-sm font-medium">{command.title}</span>
                    <span
                      className={cn(
                        "ml-auto text-[10px] uppercase tracking-wider font-semibold",
                        isSelected ? "text-primary-100" : "text-slate-400",
                      )}
                    >
                      {command.category}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 flex items-center gap-4 shrink-0">
          <span className="flex items-center gap-1">
            <kbd className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded">
              ↑
            </kbd>{" "}
            <kbd className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded">
              ↓
            </kbd>{" "}
            to navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded">
              Enter
            </kbd>{" "}
            to select
          </span>
          <span className="flex items-center gap-1">
            <kbd className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded">
              Esc
            </kbd>{" "}
            to close
          </span>
        </div>
      </div>
    </div>
  );
}
