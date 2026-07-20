import React, { useEffect, useState } from "react";
import { Database, Clock, CheckCircle2, CloudOff, Code } from "lucide-react";
import { useTheme } from "../shared/hooks/useTheme";

export const StatusBar: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [version, setVersion] = useState("1.0.0");
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Fetch version from IPC
    if (window.api && window.api.getVersion) {
      window.api.getVersion().then((res: any) => {
        if (res.success && res.data) setVersion(res.data);
      });
    }

    // Clock ticker
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="flex h-8 w-full shrink-0 items-center justify-between border-t border-default bg-surface px-4 text-[11px] font-medium text-muted">
      <div className="flex items-center gap-4">
        {/* Version */}
        <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-default">
          <Code className="h-3.5 w-3.5" />
          <span>v{version}</span>
        </div>

        {/* Database Status */}
        <div className="flex items-center gap-1.5 hover:text-success-500 transition-colors cursor-default">
          <Database className="h-3.5 w-3.5" />
          <span>SQLite Connected</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Offline Indicator */}
        <div
          className="flex items-center gap-1.5 text-warning-500 hover:text-warning-600 transition-colors cursor-default"
          title="Offline First Mode Active"
        >
          <CloudOff className="h-3.5 w-3.5" />
          <span>Offline</span>
        </div>

        {/* Sync Status Placeholder */}
        <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-default">
          <CheckCircle2 className="h-3.5 w-3.5 text-success-500" />
          <span>All changes saved</span>
        </div>

        {/* Theme */}
        <div className="flex items-center gap-1.5 capitalize cursor-default">
          {isDarkMode ? "Dark" : "Light"} Mode
        </div>

        {/* Clock */}
        <div className="flex items-center gap-1.5 border-l border-default pl-4 tabular-nums">
          <Clock className="h-3.5 w-3.5" />
          <span>
            {time.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>
    </footer>
  );
};
