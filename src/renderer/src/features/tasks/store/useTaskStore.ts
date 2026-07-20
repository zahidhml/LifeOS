import { create } from "zustand";
import { Task, CreateTaskPayload, UpdateTaskPayload } from "../types";

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchTasks: () => Promise<void>;
  addTask: (payload: CreateTaskPayload) => Promise<void>;
  updateTask: (id: string, payload: UpdateTaskPayload) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskStatus: (
    id: string,
    currentStatus: Task["status"],
  ) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  isLoading: false,
  error: null,

  fetchTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      // @ts-expect-error - ipc fix - Electron IPC bridge
      const tasks = await window.api.tasks.getAll();
      set({ tasks, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  addTask: async (payload) => {
    try {
      // @ts-expect-error - ipc fix
      const newTask = await window.api.tasks.create(payload);
      set((state) => ({ tasks: [newTask, ...state.tasks] }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  updateTask: async (id, payload) => {
    try {
      // @ts-expect-error - ipc fix
      const updatedTask = await window.api.tasks.update(id, payload);
      set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? updatedTask : t)),
      }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  deleteTask: async (id) => {
    try {
      // @ts-expect-error - ipc fix
      await window.api.tasks.delete(id);
      // Optimistic delete
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
      }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  toggleTaskStatus: async (id, currentStatus) => {
    const newStatus = currentStatus === "DONE" ? "TODO" : "DONE";
    await get().updateTask(id, {
      status: newStatus,
      completedAt: newStatus === "DONE" ? new Date() : null,
    });
  },
}));
