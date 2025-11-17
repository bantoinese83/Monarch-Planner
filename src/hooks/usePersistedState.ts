import { useCallback, useEffect, useState } from "react";

export const usePersistedState = <T>(key: string, initialValue: T) => {
  const readValue = () => {
    if (typeof window === "undefined") {
      return initialValue;
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return initialValue;
    }
    try {
      return JSON.parse(raw) as T;
    } catch {
      window.localStorage.removeItem(key);
      return initialValue;
    }
  };

  const [state, setState] = useState<T>(readValue);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.warn("Failed to persist state", { key, error });
    }
  }, [key, state]);

  const update = useCallback((value: T | ((prev: T) => T)) => {
    setState((prev) => (value instanceof Function ? value(prev) : value));
  }, []);

  return [state, update] as const;
};
