import { z } from "zod";

// Base schemas for scalable IPC payloads
export const backupRestoreSchema = z.object({
  path: z.string().min(1, "Backup path is required"),
});

export const themeSetSchema = z.object({
  theme: z.enum(["light", "dark", "system"]),
});

export type BackupRestorePayload = z.infer<typeof backupRestoreSchema>;
export type ThemeSetPayload = z.infer<typeof themeSetSchema>;
