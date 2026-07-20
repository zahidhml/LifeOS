export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: "TODO" | "IN_PROGRESS" | "DONE" | "CANCELLED";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  dueDate: Date | null;
  completedAt: Date | null;
  categoryId: string | null;
  projectId: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
  syncStatus: string;
  isArchived: boolean;
  isFavorite: boolean;
  tags: string | null;
}

export type CreateTaskPayload = Pick<
  Task,
  "title" | "description" | "priority" | "categoryId" | "projectId"
>;
export type UpdateTaskPayload = Partial<
  Omit<
    Task,
    "id" | "createdAt" | "updatedAt" | "deletedAt" | "version" | "syncStatus"
  >
>;
