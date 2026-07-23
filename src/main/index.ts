import { app, BrowserWindow } from "electron";
import { electronApp, optimizer } from "@electron-toolkit/utils";
import { DatabaseManager } from "./core/DatabaseManager";
import { WindowManager } from "./core/WindowManager";
import { Logger } from "./core/Logger";
import { setupIpcHandlers } from "./ipc";
import { BackupManager } from "./services/infrastructure/BackupManager";
import { CrashReporter } from "./core/platform/deployment/CrashReporter";
import { HealthCheckEngine } from "./core/platform/deployment/HealthCheckEngine";
import { AutoUpdateEngine } from "./core/platform/deployment/AutoUpdateEngine";
import { MigrationVerifier } from "./core/platform/deployment/MigrationVerifier";
import { InstallerEngine } from "./core/platform/deployment/InstallerEngine";

// Initialize logger and crash reporter early
Logger.initialize();
CrashReporter.initialize();

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    const mainWindow = WindowManager.getMainWindow();
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    Logger.info("App", "Application starting...");
    electronApp.setAppUserModelId("com.lifeos");

    try {
      InstallerEngine.handleFirstRun();
      await MigrationVerifier.verify();

      const isHealthy = await HealthCheckEngine.runDiagnostics();
      if (!isHealthy) {
        Logger.error("App", "Startup health check failed!");
      }

      BackupManager.initialize();
      await DatabaseManager.initializeDatabase();
      setupIpcHandlers();

      app.on("browser-window-created", (_, window) => {
        optimizer.watchWindowShortcuts(window);
      });

      WindowManager.createMainWindow();

      const mainWindow = WindowManager.getMainWindow();
      if (mainWindow) {
        AutoUpdateEngine.initialize(mainWindow);
        AutoUpdateEngine.checkForUpdates();
      }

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
}
