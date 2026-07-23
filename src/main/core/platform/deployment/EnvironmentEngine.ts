import { app } from "electron";
import path from "path";

export class EnvironmentEngine {
  public static isDevelopment(): boolean {
    return process.env.NODE_ENV === "development" || !app.isPackaged;
  }

  public static getAppResourcesPath(): string {
    if (this.isDevelopment()) {
      return path.join(__dirname, "../../..");
    }
    return process.resourcesPath;
  }
}
