import { autoUpdater } from "electron-updater";

export class ReleaseNotesEngine {
  public static getReleaseNotes(): string {
    // Attempt to pull from autoUpdater update info or local file
    // @ts-expect-error - electron-updater types might not be perfectly aligned
    if (autoUpdater.updateInfo && autoUpdater.updateInfo.releaseNotes) {
      // @ts-expect-error - electron-updater types might not be perfectly aligned
      return autoUpdater.updateInfo.releaseNotes;
    }
    return "No release notes available.";
  }
}
