import { app } from "electron";

export class VersionEngine {
  public static getAppVersion(): string {
    return app.getVersion();
  }

  public static getNodeVersion(): string {
    return process.versions.node;
  }

  public static getElectronVersion(): string {
    return process.versions.electron;
  }
}
