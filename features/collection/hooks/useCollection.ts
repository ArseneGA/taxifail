"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "taxifail_collection";

export function useCollection() {
  const [adopted, setAdopted] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try { setAdopted(JSON.parse(stored)); } catch {}
    }
  }, []);

  const persist = useCallback((ids: string[]) => {
    setAdopted(ids);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, []);

  const adopt = useCallback((id: string) => {
    setAdopted((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const unadopt = useCallback((id: string) => {
    setAdopted((prev) => {
      const next = prev.filter((x) => x !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isAdopted = useCallback((id: string) => adopted.includes(id), [adopted]);

  return { adopted, adopt, unadopt, isAdopted, persist };
}
