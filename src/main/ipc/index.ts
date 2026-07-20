import { registerTaskHandlers } from "./tasks.ipc";
import { registerHabitHandlers } from "./habits.ipc";

export function setupIpcHandlers() {
  // Module 2: Task Management
  registerTaskHandlers();

  // Module 3: Habit Tracking
  registerHabitHandlers();
}
