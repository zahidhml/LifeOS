import { create } from "zustand";
import { Habit, CreateHabitPayload } from "../types";

interface HabitState {
  habits: Habit[];
  isLoading: boolean;
  error: string | null;

  fetchHabits: () => Promise<void>;
  addHabit: (payload: CreateHabitPayload) => Promise<void>;
  toggleCompletion: (habitId: string, date: string) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
}

export const useHabitStore = create<HabitState>((set) => ({
  habits: [],
  isLoading: false,
  error: null,

  fetchHabits: async () => {
    set({ isLoading: true, error: null });
    try {
      // @ts-expect-error - ipc fix
      const habits = await window.api.habits.getAll();
      set({ habits, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  addHabit: async (payload) => {
    try {
      // @ts-expect-error - ipc fix
      const newHabit = await window.api.habits.create(payload);
      // Since it's new, it has no completions yet. We append empty array.
      set((state) => ({
        habits: [{ ...newHabit, completions: [] }, ...state.habits],
      }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  toggleCompletion: async (habitId, date) => {
    try {
      // @ts-expect-error - ipc fix
      const result = await window.api.habits.toggleCompletion(habitId, date);

      set((state) => {
        const habits = state.habits.map((habit) => {
          if (habit.id !== habitId) return habit;

          let newCompletions = [...habit.completions];
          if (result.status === "completed") {
            newCompletions.push({
              id: "temp-" + Date.now(),
              habitId,
              date: result.date,
              notes: null,
              value: null,
              createdAt: new Date(),
            });
          } else {
            newCompletions = newCompletions.filter(
              (c) =>
                new Date(c.date).getTime() !== new Date(result.date).getTime(),
            );
          }

          return { ...habit, completions: newCompletions };
        });
        return { habits };
      });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  deleteHabit: async (id) => {
    try {
      // @ts-expect-error - ipc fix
      await window.api.habits.delete(id);
      set((state) => ({
        habits: state.habits.filter((h) => h.id !== id),
      }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },
}));
