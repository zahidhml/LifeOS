import { BrowserWindow, shell } from "electron";
import * as path from "path";
import { is } from "@electron-toolkit/utils";
import { Logger } from "./Logger";

export class WindowManager {
  private static mainWindow: BrowserWindow | null = null;

  static createMainWindow(): BrowserWindow {
    Logger.info("WindowManager", "Creating main window");

    this.mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      minWidth: 800,
      minHeight: 600,
      show: false,
      autoHideMenuBar: true,
      frame: false,
      transparent: true,
      webPreferences: {
        preload: path.join(__dirname, "../preload/index.js"),
        sandbox: false,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });

    this.mainWindow.on("ready-to-show", () => {
      this.mainWindow?.show();
    });

    this.mainWindow.webContents.setWindowOpenHandler((details) => {
      shell.openExternal(details.url);
      return { action: "deny" };
    });

    if (is.dev && process.env["ELECTRON_RENDERER_URL"]) {
      this.mainWindow.loadURL(process.env["ELECTRON_RENDERER_URL"]);
    } else {
      this.mainWindow.loadFile(path.join(__dirname, "../renderer/index.html"));
    }

    this.mainWindow.on("closed", () => {
      this.mainWindow = null;
    });

    return this.mainWindow;
  }

  static getMainWindow(): BrowserWindow | null {
    return this.mainWindow;
  }

  static minimize(): void {
    if (this.mainWindow) this.mainWindow.minimize();
  }

  static toggleMaximize(): void {
    if (!this.mainWindow) return;
    if (this.mainWindow.isMaximized()) {
      this.mainWindow.unmaximize();
    } else {
      this.mainWindow.maximize();
    }
  }

  static close(): void {
    if (this.mainWindow) this.mainWindow.close();
  }

  static isMaximized(): boolean {
    return this.mainWindow ? this.mainWindow.isMaximized() : false;
  }
}
