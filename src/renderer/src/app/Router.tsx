import React, { Suspense } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./Layout";
import { ROUTES } from "../shared/constants/routes";
import { Spinner } from "../shared/components/ui/Spinner";

// Lazy Loaded Feature Modules (Phase 7 placeholders)
const Dashboard = React.lazy(() =>
  import("../features/dashboard/Dashboard").then((m) => ({
    default: m.Dashboard,
  })),
);
const Tasks = React.lazy(() =>
  import("../features/tasks/Tasks").then((m) => ({ default: m.Tasks })),
);
const Habits = React.lazy(() =>
  import("../features/habits/Habits").then((m) => ({ default: m.Habits })),
);

const LoadingPage = () => (
  <div className="flex h-full w-full items-center justify-center">
    <Spinner size="lg" />
  </div>
);

const NotFoundPage = () => (
  <div className="flex h-full flex-col items-center justify-center space-y-4">
    <h1 className="text-4xl font-bold">404</h1>
    <p className="text-slate-500">Page not found.</p>
  </div>
);

export const AppRouter = () => {
  return (
    <HashRouter>
      <Suspense fallback={<LoadingPage />}>
        <Routes>
          <Route path={ROUTES.DASHBOARD} element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path={ROUTES.TASKS.replace("/", "")} element={<Tasks />} />
            <Route path={ROUTES.HABITS.replace("/", "")} element={<Habits />} />

            {/* 404 Fallback inside layout */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  );
};
