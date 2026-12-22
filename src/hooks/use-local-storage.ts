import { useCallback, useSyncExternalStore } from "react";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener("local-storage", onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("local-storage", onChange);
  };
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const rawValue = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(key),
    () => null,
  );

  const value: T = rawValue === null ? initialValue : (JSON.parse(rawValue) as T);

  const setValue = useCallback(
    (nextValue: T) => {
      window.localStorage.setItem(key, JSON.stringify(nextValue));
      window.dispatchEvent(new Event("local-storage"));
    },
    [key],
  );

  return [value, setValue] as const;
}
