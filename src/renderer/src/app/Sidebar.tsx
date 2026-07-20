import React from "react";
import { motion } from "framer-motion";
import {
  Home,
  CheckSquare,
  GraduationCap,
  User,
  LineChart,
  Settings,
  HelpCircle,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useShellStore } from "../shared/stores/useShellStore";
import { cn } from "../shared/utils/cn";
import { Button } from "../shared/components/ui/Button";

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  expanded: boolean;
}

const NavItem: React.FC<NavItemProps> = ({
  icon: Icon,
  label,
  active,
  expanded,
}) => {
  return (
    <button
      className={cn(
        "flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50",
        active
          ? "bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400"
          : "text-muted hover:bg-neutral-100 dark:hover:bg-neutral-800",
        !expanded && "justify-center px-0",
      )}
      title={!expanded ? label : undefined}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {expanded && (
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          className="ml-3 truncate"
        >
          {label}
        </motion.span>
      )}
    </button>
  );
};

export const Sidebar: React.FC = () => {
  const { sidebarExpanded, toggleSidebar } = useShellStore();

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarExpanded ? 240 : 64 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="flex h-full shrink-0 flex-col border-r border-default bg-surface py-4 overflow-hidden"
    >
      <div className="flex px-4 mb-4 items-center justify-between">
        {sidebarExpanded && (
          <span className="text-xs font-semibold uppercase text-muted tracking-wider">
            Navigation
          </span>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 ml-auto shrink-0"
          onClick={toggleSidebar}
        >
          {sidebarExpanded ? (
            <PanelLeftClose className="h-4 w-4" />
          ) : (
            <PanelLeftOpen className="h-4 w-4" />
          )}
        </Button>
      </div>

      <nav className="flex-1 space-y-1 px-2 overflow-y-auto">
        <NavItem icon={Home} label="Home" active expanded={sidebarExpanded} />

        {sidebarExpanded && (
          <div className="mt-4 mb-2 px-3 text-xs font-semibold text-muted">
            Core
          </div>
        )}
        <NavItem
          icon={CheckSquare}
          label="Productivity"
          expanded={sidebarExpanded}
        />
        <NavItem
          icon={GraduationCap}
          label="Learning"
          expanded={sidebarExpanded}
        />
        <NavItem icon={User} label="Personal" expanded={sidebarExpanded} />
        <NavItem
          icon={LineChart}
          label="Analytics"
          expanded={sidebarExpanded}
        />

        {sidebarExpanded && (
          <div className="mt-4 mb-2 px-3 text-xs font-semibold text-muted">
            System
          </div>
        )}
        <NavItem icon={Package} label="Features" expanded={sidebarExpanded} />
        <NavItem icon={Settings} label="Settings" expanded={sidebarExpanded} />
        <NavItem icon={HelpCircle} label="Support" expanded={sidebarExpanded} />
      </nav>

      <div className="mt-auto px-4 pb-2 border-t border-default pt-4">
        {sidebarExpanded ? (
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
              <User className="h-4 w-4 text-primary-600 dark:text-primary-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-primary leading-none">
                Architect
              </span>
              <span className="text-xs text-muted">Lvl 14 · 350 XP</span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="h-8 w-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
              <User className="h-4 w-4 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
        )}
      </div>
    </motion.aside>
  );
};
