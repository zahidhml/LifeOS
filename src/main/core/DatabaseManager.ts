import { PrismaClient } from "@prisma/client";
import { app } from "electron";
import { join } from "path";
import { is } from "@electron-toolkit/utils";
import { Logger } from "./Logger";

// Determine DB Path
const dbPath = is.dev
  ? join(__dirname, "../../dev.db")
  : join(app.getPath("userData"), "lifeos.db");

export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: `file:${dbPath}`,
    },
  },
});

export class DatabaseManager {
  static async initializeDatabase(): Promise<void> {
    try {
      await prisma.$connect();
      Logger.info("DatabaseManager", `Database connected at ${dbPath}`);
    } catch (error) {
      Logger.error(
        "DatabaseManager",
        `Failed to initialize database: ${error}`,
      );
      throw error;
    }
  }

  static async disconnect(): Promise<void> {
    await prisma.$disconnect();
    Logger.info("DatabaseManager", "Database disconnected");
  }
}
