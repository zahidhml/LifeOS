export interface HabitCompletion {
  id: string;
  habitId: string;
  date: string; // ISO string of the day
  notes: string | null;
  value: number | null;
  createdAt: Date;
}

export interface Habit {
  id: string;
  title: string;
  description: string | null;
  frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "CUSTOM";
  customDays: string | null;
  color: string | null;
  icon: string | null;
  currentStreak: number;
  longestStreak: number;
  categoryId: string | null;
  completions: HabitCompletion[]; // Injected by include in Prisma
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
  syncStatus: string;
  isArchived: boolean;
}

export type CreateHabitPayload = Pick<
  Habit,
  "title" | "description" | "frequency" | "categoryId"
>;
