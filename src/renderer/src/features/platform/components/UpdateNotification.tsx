import React, { useEffect, useState } from "react";
import { DownloadCloud, RefreshCw } from "lucide-react";

export const UpdateNotification: React.FC = () => {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [updateDownloaded, setUpdateDownloaded] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    // @ts-expect-error - Custom API injected via preload
    if (window.api && window.api.deployment) {
      // @ts-expect-error - Custom API injected via preload
      window.api.deployment.onUpdateAvailable(() => {
        setUpdateAvailable(true);
      });

      // @ts-expect-error - Custom API injected via preload
      window.api.deployment.onUpdateProgress((info: any) => {
        setProgress(Math.round(info.percent));
      });

      // @ts-expect-error - Custom API injected via preload
      window.api.deployment.onUpdateDownloaded(() => {
        setUpdateDownloaded(true);
        setProgress(null);
      });
    }
  }, []);

  if (!updateAvailable && !updateDownloaded) return null;

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-surface-600 border border-surface-500 rounded-lg shadow-lg p-4 z-50 animate-in slide-in-from-bottom-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-primary">
            {updateDownloaded ? "Update Ready" : "Downloading Update..."}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            {updateDownloaded
              ? "A new version of LifeOS has been downloaded. Restart to install."
              : `Downloading... ${progress !== null ? progress + "%" : ""}`}
          </p>

          {progress !== null && !updateDownloaded && (
            <div className="w-full h-1.5 bg-surface-700 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-primary-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
        <div className="ml-3 text-primary-500">
          {updateDownloaded ? (
            <RefreshCw className="h-5 w-5" />
          ) : (
            <DownloadCloud className="h-5 w-5 animate-pulse" />
          )}
        </div>
      </div>

      {updateDownloaded && (
        <button
          // @ts-expect-error - Custom API injected via preload
          onClick={() => window.api?.deployment?.installUpdate()}
          className="mt-4 w-full bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium py-2 rounded transition-colors"
        >
          Restart Now
        </button>
      )}
    </div>
  );
};
