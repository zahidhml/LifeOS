import log from "electron-log";

export class CrashReporter {
  public static initialize(): void {
    // Configure electron-log for uncaught exceptions
    log.transports.file.level = "info";
    log.errorHandler.startCatching();

    process.on("uncaughtException", (error) => {
      log.error("Uncaught Exception:", error);
    });

    process.on("unhandledRejection", (reason, promise) => {
      log.error("Unhandled Rejection at:", promise, "reason:", reason);
    });

    log.info("CrashReporter initialized");
  }
}
