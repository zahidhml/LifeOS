import { app } from "electron";
import { IpcRouter } from "./core/IpcRouter";
import { IpcChannel } from "../../shared/ipc/types";
import { BackupManager } from "../services/infrastructure/BackupManager";
import { backupRestoreSchema } from "../../shared/ipc/validators";

export function setupIpcHandlers() {
  // App Domain
  IpcRouter.register(IpcChannel.APP_GET_VERSION, () => {
    return app.getVersion();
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

  // Future Domains will be imported and registered here
}
