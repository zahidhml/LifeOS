export type IpcResponse<T = any> =
  { success: true; data: T } | { success: false; error: string; code?: string };

export enum IpcChannel {
  // Application
  APP_GET_VERSION = "app:getVersion",

  // Database / Backup
  BACKUP_CREATE = "backup:create",
  BACKUP_RESTORE = "backup:restore",

  // Window Controls
  WINDOW_MINIMIZE = "window:minimize",
  WINDOW_MAXIMIZE = "window:maximize",
  WINDOW_CLOSE = "window:close",
  WINDOW_IS_MAXIMIZED = "window:isMaximized",

  // Theme
  THEME_GET = "theme:get",
  THEME_SET = "theme:set",

  // Deployment / Updates
  UPDATE_CHECK = "update:check",
  UPDATE_INSTALL = "update:install",

  // Module domains will be added here as needed
}
