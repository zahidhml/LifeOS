import { contextBridge, ipcRenderer } from "electron";
import { electronAPI } from "@electron-toolkit/preload";

const api = {
  // Tasks Module
  tasks: {
    getAll: () => ipcRenderer.invoke("tasks:getAll"),
    create: (payload: any) => ipcRenderer.invoke("tasks:create", payload),
    update: (id: string, payload: any) =>
      ipcRenderer.invoke("tasks:update", { id, payload }),
    delete: (id: string) => ipcRenderer.invoke("tasks:delete", id),
  },

  // Habits Module
  habits: {
    getAll: () => ipcRenderer.invoke("habits:getAll"),
    create: (payload: any) => ipcRenderer.invoke("habits:create", payload),
    toggleCompletion: (habitId: string, date: string) =>
      ipcRenderer.invoke("habits:toggleCompletion", { habitId, date }),
    delete: (id: string) => ipcRenderer.invoke("habits:delete", id),
  },
};

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("electron", electronAPI);
    contextBridge.exposeInMainWorld("api", api);
  } catch (error) {
    console.error(error);
  }
} else {
  // @ts-expect-error - ipc fix (define in dts)
  window.electron = electronAPI;
  // @ts-expect-error - ipc fix (define in dts)
  window.api = api;
}
