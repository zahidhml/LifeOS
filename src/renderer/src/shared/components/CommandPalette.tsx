import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { useShellStore } from "../stores/useShellStore";

export const CommandPalette: React.FC = () => {
  const { commandPaletteOpen, setCommandPaletteOpen } = useShellStore();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      if (e.key === "Escape" && commandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <React.Fragment>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-app/80 backdrop-blur-sm"
            onClick={() => setCommandPaletteOpen(false)}
          />

          {/* Palette Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: "-40%" }}
            animate={{ opacity: 1, scale: 1, y: "-50%" }}
            exit={{ opacity: 0, scale: 0.95, y: "-40%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-1/2 top-1/2 z-[201] w-full max-w-2xl -translate-x-1/2 rounded-2xl border border-default bg-surface shadow-xl overflow-hidden"
          >
            <div className="flex items-center border-b border-default px-4">
              <Search className="h-5 w-5 text-muted shrink-0" />
              <input
                autoFocus
                placeholder="Type a command or search..."
                className="flex h-14 w-full rounded-md bg-transparent py-3 pl-3 pr-4 text-primary placeholder:text-muted focus:outline-none"
              />
              <kbd className="inline-flex h-6 items-center rounded border border-default bg-app px-2 font-mono text-xs font-medium text-muted shrink-0">
                ESC
              </kbd>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              <div className="px-2 py-4 text-center text-sm text-muted">
                No recent searches. Architecture stubbed for future FTS indices.
              </div>
            </div>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
};
