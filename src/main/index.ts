import { app, BrowserWindow } from "electron";
import { electronApp, optimizer } from "@electron-toolkit/utils";
import { DatabaseManager } from "./core/DatabaseManager";
import { WindowManager } from "./core/WindowManager";
import { Logger } from "./core/Logger";
import { setupIpcHandlers } from "./ipc";
import { BackupManager } from "./services/infrastructure/BackupManager";

// Initialize logger early
Logger.initialize();

app.whenReady().then(async () => {
  Logger.info("App", "Application starting...");
  electronApp.setAppUserModelId("com.lifeos");

  try {
    BackupManager.initialize();
    await DatabaseManager.initializeDatabase();
    setupIpcHandlers();

    app.on("browser-window-created", (_, window) => {
      optimizer.watchWindowShortcuts(window);
    });

    WindowManager.createMainWindow();

    app.on("activate", function () {
      if (BrowserWindow.getAllWindows().length === 0)
        WindowManager.createMainWindow();
    });
  } catch (error) {
    Logger.error("App", `Failed to initialize: ${error}`);
    app.quit();
  }
});

app.on("window-all-closed", async () => {
  if (process.platform !== "darwin") {
    await DatabaseManager.disconnect();
    app.quit();
  }
});
