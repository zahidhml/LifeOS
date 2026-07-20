export type IpcResponse<T = any> =
  { success: true; data: T } | { success: false; error: string; code?: string };

export enum IpcChannel {
  // Application
  APP_GET_VERSION = "app:getVersion",

  // Database / Backup
  BACKUP_CREATE = "backup:create",
  BACKUP_RESTORE = "backup:restore",

  // Theme
  THEME_GET = "theme:get",
  THEME_SET = "theme:set",

  // Module domains will be added here as needed
}
