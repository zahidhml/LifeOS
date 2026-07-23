import { app } from "electron";
import { IpcRouter } from "./core/IpcRouter";
import { IpcChannel } from "../../shared/ipc/types";
import { BackupManager } from "../services/infrastructure/BackupManager";
import { backupRestoreSchema } from "../../shared/ipc/validators";
import { WindowManager } from "../core/WindowManager";
import { ReleaseManager } from "../core/platform/deployment/ReleaseManager";

export function setupIpcHandlers() {
  // App Domain
  IpcRouter.register(IpcChannel.APP_GET_VERSION, () => {
    return app.getVersion();
  });

  // Window Domain
  IpcRouter.register(IpcChannel.WINDOW_MINIMIZE, () => {
    WindowManager.minimize();
  });

  IpcRouter.register(IpcChannel.WINDOW_MAXIMIZE, () => {
    WindowManager.toggleMaximize();
  });

  IpcRouter.register(IpcChannel.WINDOW_CLOSE, () => {
    WindowManager.close();
  });

  IpcRouter.register(IpcChannel.WINDOW_IS_MAXIMIZED, () => {
    return WindowManager.isMaximized();
  });

  // Backup Domain
  IpcRouter.register(IpcChannel.BACKUP_CREATE, async () => {
    return await BackupManager.createBackup();
  });

  IpcRouter.register(IpcChannel.BACKUP_RESTORE, async (_, payload) => {
    // Re-validate in Main Process (Defense in depth)
    const parsed = backupRestoreSchema.parse(payload);
    return await BackupManager.restoreBackup(parsed.path);
  });

  IpcRouter.register(IpcChannel.UPDATE_CHECK, () => {
    ReleaseManager.checkForUpdates();
  });

  IpcRouter.register(IpcChannel.UPDATE_INSTALL, () => {
    ReleaseManager.installUpdate();
  });

  // Future Domains will be imported and registered here
}
