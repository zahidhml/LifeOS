import { ipcMain, IpcMainInvokeEvent } from "electron";
import { IpcChannel, IpcResponse } from "../../../shared/ipc/types";
import { Logger } from "../../core/Logger";

export type IpcHandler<T = any, P = any> = (
  event: IpcMainInvokeEvent,
  payload: P,
) => Promise<T> | T;

export class IpcRouter {
  static register<T, P>(channel: IpcChannel, handler: IpcHandler<T, P>): void {
    ipcMain.handle(
      channel,
      async (event, payload: P): Promise<IpcResponse<T>> => {
        try {
          Logger.info("IpcRouter", `Handling command: ${channel}`);
          const data = await handler(event, payload);
          return { success: true, data };
        } catch (error: any) {
          Logger.error("IpcRouter", `Error handling ${channel}: ${error}`);
          return {
            success: false,
            error: error.message || "Internal IPC Error",
          };
        }
      },
    );
  }

  static clear(): void {
    // Used for tests or hot-reloading
    ipcMain.removeAllListeners();
  }
}
