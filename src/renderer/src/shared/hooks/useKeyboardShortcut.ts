import { useEffect } from "react";

type KeyCombo = {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
};

export const useKeyboardShortcut = (combo: KeyCombo, callback: () => void) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const matchKey = event.key.toLowerCase() === combo.key.toLowerCase();
      const matchCtrl = combo.ctrlKey ? event.ctrlKey : true;
      const matchMeta = combo.metaKey ? event.metaKey : true;
      const matchShift = combo.shiftKey ? event.shiftKey : true;
      const matchAlt = combo.altKey ? event.altKey : true;

      if (matchKey && matchCtrl && matchMeta && matchShift && matchAlt) {
        event.preventDefault();
        callback();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [combo, callback]);
};
