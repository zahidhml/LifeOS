import { contextBridge, ipcRenderer } from "electron";
import { electronAPI } from "@electron-toolkit/preload";
import { IpcChannel, IpcResponse } from "../shared/ipc/types";
import {
  BackupRestorePayload,
  ThemeSetPayload,
  backupRestoreSchema,
  themeSetSchema,
} from "../shared/ipc/validators";

// Helper to standardise IPC Invocation and error catching
async function invoke<T>(
  channel: IpcChannel,
  payload?: any,
): Promise<IpcResponse<T>> {
  try {
    const response = await ipcRenderer.invoke(channel, payload);
    return response as IpcResponse<T>;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || "Unknown IPC error",
    };
  }
}

const api = {
  // Application
  getVersion: () => invoke<string>(IpcChannel.APP_GET_VERSION),

  // Window
  window: {
    minimize: () => invoke<void>(IpcChannel.WINDOW_MINIMIZE),
    maximize: () => invoke<void>(IpcChannel.WINDOW_MAXIMIZE),
    close: () => invoke<void>(IpcChannel.WINDOW_CLOSE),
    isMaximized: () => invoke<boolean>(IpcChannel.WINDOW_IS_MAXIMIZED),
  },

  // Theme
  theme: {
    get: () => invoke<string>(IpcChannel.THEME_GET),
    set: (payload: ThemeSetPayload) => {
      // Validate in preload before crossing process boundary
      const parsed = themeSetSchema.safeParse(payload);
      if (!parsed.success)
        return Promise.resolve({
          success: false,
          error: "Invalid theme payload",
        });
      return invoke<void>(IpcChannel.THEME_SET, parsed.data);
    },
  },

  // Infrastructure / Backup
  backup: {
    create: () => invoke<string>(IpcChannel.BACKUP_CREATE),
    restore: (payload: BackupRestorePayload) => {
      const parsed = backupRestoreSchema.safeParse(payload);
      if (!parsed.success)
        return Promise.resolve({
          success: false,
          error: "Invalid backup restore payload",
        });
      return invoke<boolean>(IpcChannel.BACKUP_RESTORE, parsed.data);
    },
  },

  // Deployment
  deployment: {
    checkForUpdates: () => invoke<void>(IpcChannel.UPDATE_CHECK),
    installUpdate: () => invoke<void>(IpcChannel.UPDATE_INSTALL),
    onUpdateAvailable: (callback: (info: any) => void) => {
      ipcRenderer.on("update-available", (_, info) => callback(info));
    },
    onUpdateDownloaded: (callback: (info: any) => void) => {
      ipcRenderer.on("update-downloaded", (_, info) => callback(info));
    },
    onUpdateProgress: (callback: (info: any) => void) => {
      ipcRenderer.on("update-download-progress", (_, info) => callback(info));
    },
  },
};

// Export the type so the renderer can consume it for full typesafety
export type AppApi = typeof api;

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("electron", electronAPI);
    contextBridge.exposeInMainWorld("api", api);
  } catch (error) {
    console.error("Failed to expose Context Bridge:", error);
  }
} else {
  // @ts-expect-error - ipc fix
  window.electron = electronAPI;
  // @ts-expect-error - ipc fix
  window.api = api;
}
