import { app } from "electron";
import { AutoUpdateEngine } from "./AutoUpdateEngine";

export class ReleaseManager {
  public static getVersion(): string {
    return app.getVersion();
  }

  public static checkForUpdates(): void {
    AutoUpdateEngine.checkForUpdates();
  }

  public static installUpdate(): void {
    AutoUpdateEngine.installUpdateAndRestart();
  }
}
