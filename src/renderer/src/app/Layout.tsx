import { Outlet } from "react-router-dom";
import { TitleBar } from "./TitleBar";
import { Sidebar } from "./Sidebar";
import { CommandPalette } from "../shared/components/CommandPalette";

export function Layout() {
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-bgLight dark:bg-bgDark text-slate-900 dark:text-slate-100 relative">
      <CommandPalette />
      <TitleBar />
      <div className="flex flex-1 overflow-hidden pt-10">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-white dark:bg-[#0B1120] relative">
          <div className="h-full w-full max-w-6xl mx-auto p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
