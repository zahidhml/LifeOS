import { app } from "electron";
import * as path from "path";
import * as fs from "fs";

export class Logger {
  private static logDirectory = path.join(app.getPath("userData"), "logs");

  static initialize(): void {
    if (!fs.existsSync(this.logDirectory)) {
      fs.mkdirSync(this.logDirectory, { recursive: true });
    }
  }

  static info(context: string, message: string): void {
    this.write("INFO", context, message);
  }

  static error(context: string, error: Error | string): void {
    const message =
      error instanceof Error ? error.stack || error.message : error;
    this.write("ERROR", context, message);
  }

  static warn(context: string, message: string): void {
    this.write("WARN", context, message);
  }

  private static write(
    level: "INFO" | "ERROR" | "WARN",
    context: string,
    message: string,
  ): void {
    const timestamp = new Date().toISOString();
    const logLine = `[${timestamp}] [${level}] [${context}] ${message}\n`;

    // In production, we write to file. In dev, we also log to console.
    if (!app.isPackaged) {
      if (level === "ERROR") console.error(logLine);
      else if (level === "WARN") console.warn(logLine);
      else console.log(logLine);
    }

    const logFile = path.join(
      this.logDirectory,
      `lifeos-${new Date().toISOString().split("T")[0]}.log`,
    );
    fs.appendFileSync(logFile, logLine, "utf8");
  }
}
