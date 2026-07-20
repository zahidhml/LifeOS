import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Info } from "lucide-react";
import { useShellStore } from "../shared/stores/useShellStore";
import { Button } from "../shared/components/ui/Button";

export const RightPanel: React.FC = () => {
  const { rightPanelOpen, toggleRightPanel } = useShellStore();

  return (
    <AnimatePresence>
      {rightPanelOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 300, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="h-full shrink-0 border-l border-default bg-surface overflow-hidden flex flex-col"
        >
          <div className="flex h-12 w-[300px] items-center justify-between border-b border-default px-4 shrink-0">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-muted" />
              <span className="font-medium text-sm text-primary">Context</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={toggleRightPanel}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 w-[300px]">
            {/* Future Content: Details, Properties, Notes, Comments, Stats */}
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Info className="h-8 w-8 text-muted mb-2 opacity-50" />
              <p className="text-sm text-muted">
                Select an item to view its properties.
              </p>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
