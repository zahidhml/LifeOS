import { autoUpdater } from "electron-updater";
import log from "electron-log";
import { BrowserWindow } from "electron";

export class AutoUpdateEngine {
  public static initialize(mainWindow: BrowserWindow): void {
    log.info("Initializing AutoUpdateEngine...");

    autoUpdater.logger = log;
    (autoUpdater.logger as any).transports.file.level = "info";

    // Download silently in the background
    autoUpdater.autoDownload = true;
    autoUpdater.autoInstallOnAppQuit = true;

    autoUpdater.on("checking-for-update", () => {
      log.info("Checking for update...");
    });

    autoUpdater.on("update-available", (info) => {
      log.info("Update available.", info);
      mainWindow.webContents.send("update-available", info);
    });

    autoUpdater.on("update-not-available", (info) => {
      log.info("Update not available.", info);
    });

    autoUpdater.on("error", (err) => {
      log.error("Error in auto-updater.", err);
    });

    autoUpdater.on("download-progress", (progressObj) => {
      let log_message = "Download speed: " + progressObj.bytesPerSecond;
      log_message = log_message + " - Downloaded " + progressObj.percent + "%";
      log_message =
        log_message +
        " (" +
        progressObj.transferred +
        "/" +
        progressObj.total +
        ")";
      log.info(log_message);
      mainWindow.webContents.send("update-download-progress", progressObj);
    });

    autoUpdater.on("update-downloaded", (info) => {
      log.info("Update downloaded", info);
      mainWindow.webContents.send("update-downloaded", info);
    });
  }

  public static checkForUpdates(): void {
    if (process.env.NODE_ENV === "production") {
      autoUpdater.checkForUpdatesAndNotify();
    }
  }

  public static installUpdateAndRestart(): void {
    autoUpdater.quitAndInstall();
  }
}
