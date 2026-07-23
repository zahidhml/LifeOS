import React from "react";
import { AlertTriangle } from "lucide-react";

interface HealthDiagnosticsProps {
  issues: string[];
}

export const HealthDiagnostics: React.FC<HealthDiagnosticsProps> = ({
  issues,
}) => {
  if (issues.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-surface-800 border border-red-500/50 rounded-xl shadow-2xl p-6 max-w-md w-full animate-in fade-in zoom-in-95">
        <div className="flex items-center space-x-3 text-red-500 mb-4">
          <AlertTriangle className="h-6 w-6" />
          <h2 className="text-xl font-bold">Startup Diagnostics Failed</h2>
        </div>

        <p className="text-slate-300 mb-4 text-sm">
          LifeOS encountered critical issues during startup and may not function
          correctly.
        </p>

        <ul className="space-y-2 mb-6 bg-surface-900 p-3 rounded-lg border border-surface-700">
          {issues.map((issue, i) => (
            <li
              key={i}
              className="text-sm text-red-400 flex items-start space-x-2"
            >
              <span className="mt-1">•</span>
              <span>{issue}</span>
            </li>
          ))}
        </ul>

        <div className="flex justify-end space-x-3">
          <button
            onClick={() => window.close()}
            className="px-4 py-2 bg-surface-700 hover:bg-surface-600 rounded text-sm font-medium transition-colors"
          >
            Quit
          </button>
        </div>
      </div>
    </div>
  );
};
