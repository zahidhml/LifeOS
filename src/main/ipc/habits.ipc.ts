import { ipcMain } from "electron";
import { prisma } from "../core/DatabaseManager";

export function registerHabitHandlers() {
  // CREATE
  ipcMain.handle("habits:create", async (_, payload) => {
    return await prisma.habit.create({
      data: {
        title: payload.title,
        description: payload.description,
        frequency: payload.frequency || "DAILY",
        categoryId: payload.categoryId,
      },
    });
  });

  // READ (Active only)
  ipcMain.handle("habits:getAll", async () => {
    return await prisma.habit.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: "desc" },
      include: {
        completions: true,
      },
    });
  });

  // TOGGLE COMPLETION
  ipcMain.handle("habits:toggleCompletion", async (_, { habitId, date }) => {
    // Check if completion exists for this exact date (date string is normalized to YYYY-MM-DD on frontend)
    const normalizedDate = new Date(date);
    normalizedDate.setHours(0, 0, 0, 0);

    const existing = await prisma.habitCompletion.findUnique({
      where: {
        habitId_date: {
          habitId,
          date: normalizedDate,
        },
      },
    });

    if (existing) {
      await prisma.habitCompletion.delete({
        where: { id: existing.id },
      });
      return { status: "uncompleted", date: normalizedDate };
    } else {
      await prisma.habitCompletion.create({
        data: {
          habitId,
          date: normalizedDate,
        },
      });
      return { status: "completed", date: normalizedDate };
    }
  });

  // SOFT DELETE
  ipcMain.handle("habits:delete", async (_, id) => {
    return await prisma.habit.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        version: { increment: 1 },
      },
    });
  });
}
