import React from "react";
import {
  Search,
  Bell,
  Settings,
  Minus,
  Square,
  X,
  Command,
  Moon,
  Sun,
} from "lucide-react";
import { Button } from "../shared/components/ui/Button";
import { useTheme } from "../shared/hooks/useTheme";

export const TitleBar: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  const handleMinimize = () => window.api.window.minimize();
  const handleMaximize = () => window.api.window.maximize();
  const handleClose = () => window.api.window.close();

  return (
    <header className="drag flex h-14 w-full shrink-0 items-center justify-between border-b border-default bg-surface px-4 z-50">
      {/* Left Area: Logo & App Name */}
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-white shadow-sm">
          <span className="font-bold text-sm">L</span>
        </div>
        <span className="font-semibold text-primary">LifeOS</span>
      </div>

      {/* Center Area: Global Search / Command Palette stub */}
      <div className="no-drag flex items-center justify-center flex-1 max-w-md px-4">
        <button
          className="flex h-9 w-full items-center justify-between rounded-md border border-default bg-app px-3 text-sm text-muted transition-colors hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
          onClick={() => {
            /* Trigger Command Palette later */
          }}
        >
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            <span>Search LifeOS...</span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="inline-flex h-5 items-center rounded border border-default bg-surface px-1.5 font-mono text-[10px] font-medium text-muted">
              Ctrl
            </kbd>
            <kbd className="inline-flex h-5 items-center rounded border border-default bg-surface px-1.5 font-mono text-[10px] font-medium text-muted">
              K
            </kbd>
          </div>
        </button>
      </div>

      {/* Right Area: Actions & Window Controls */}
      <div className="no-drag flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={toggleTheme}
        >
          {isDarkMode ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Command className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Bell className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Settings className="h-4 w-4" />
        </Button>

        <div className="ml-2 flex items-center border-l border-default pl-2 space-x-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-none"
            onClick={handleMinimize}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-none"
            onClick={handleMaximize}
          >
            <Square className="h-3 w-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:bg-danger-500 hover:text-white rounded-none"
            onClick={handleClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};
