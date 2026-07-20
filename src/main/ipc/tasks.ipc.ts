import { ipcMain } from "electron";
import { prisma } from "../core/DatabaseManager";

export function registerTaskHandlers() {
  // CREATE
  ipcMain.handle("tasks:create", async (_, payload) => {
    return await prisma.task.create({
      data: {
        title: payload.title,
        description: payload.description,
        priority: payload.priority,
        categoryId: payload.categoryId,
        projectId: payload.projectId,
      },
    });
  });

  // READ (Active only)
  ipcMain.handle("tasks:getAll", async () => {
    return await prisma.task.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        project: true,
      },
    });
  });

  // UPDATE
  ipcMain.handle("tasks:update", async (_, { id, payload }) => {
    return await prisma.task.update({
      where: { id },
      data: {
        ...payload,
        version: { increment: 1 },
      },
    });
  });

  // SOFT DELETE
  ipcMain.handle("tasks:delete", async (_, id) => {
    return await prisma.task.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        version: { increment: 1 },
      },
    });
  });
}
