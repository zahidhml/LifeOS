import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { TitleBar } from "./TitleBar";
import { Sidebar } from "./Sidebar";
import { RightPanel } from "./RightPanel";
import { StatusBar } from "./StatusBar";
import { CommandPalette } from "../shared/components/CommandPalette";
import { Spinner } from "../shared/components/ui/Spinner";

import { UpdateNotification } from "../features/platform/components/UpdateNotification";

export const Layout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-app text-primary selection:bg-primary-500/30">
      {/* 1. Custom Frameless Title Bar */}
      <TitleBar />

      {/* 2. Main Flex Container */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left: Sidebar Navigation */}
        <Sidebar />

        {/* Center: Main Content Area */}
        <main className="flex-1 overflow-y-auto relative">
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <Spinner size="lg" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>

        {/* Right: Context Panel */}
        <RightPanel />
      </div>

      {/* 3. Bottom Status Bar */}
      <StatusBar />

      {/* 4. Global Overlays */}
      <CommandPalette />
      <UpdateNotification />
    </div>
  );
};
