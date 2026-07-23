import log from "electron-log";

export class InstallerEngine {
  public static handleFirstRun(): void {
    log.info("Handling first run configuration...");
    // Future logic: set up portable mode, create shortcuts, etc.
  }
}
