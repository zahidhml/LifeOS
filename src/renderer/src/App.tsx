import { HashRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./app/Layout";
import { Dashboard } from "./features/dashboard/Dashboard";
import { Tasks } from "./features/tasks/Tasks";
import { Habits } from "./features/habits/Habits";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="habits" element={<Habits />} />
          <Route
            path="journal"
            element={
              <div className="p-8 text-slate-500">
                Journal Module (Coming Soon)
              </div>
            }
          />
          <Route
            path="goals"
            element={
              <div className="p-8 text-slate-500">
                Goals Module (Coming Soon)
              </div>
            }
          />
          <Route
            path="projects"
            element={
              <div className="p-8 text-slate-500">
                Projects Module (Coming Soon)
              </div>
            }
          />
          <Route
            path="settings"
            element={
              <div className="p-8 text-slate-500">
                Settings Page (Coming Soon)
              </div>
            }
          />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
