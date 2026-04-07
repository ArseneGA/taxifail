"use client";

import { useState, useCallback } from "react";
import type { Taxidermy } from "@/features/taxidermy/types";
import { recordSwipe } from "@/features/taxidermy/services/taxidermy.service";
import { getSessionId } from "@/shared/lib/session";
import { useCollection } from "@/features/collection/hooks/useCollection";

export function useSwipe(initialDeck: Taxidermy[]) {
  const [deck, setDeck] = useState<Taxidermy[]>(initialDeck);
  const [history, setHistory] = useState<{ taxidermy: Taxidermy; action: "adopted" | "abandoned" }[]>([]);
  const [sessionAdopted, setSessionAdopted] = useState(0);
  const [sessionSeen, setSessionSeen] = useState(0);
  const { adopt } = useCollection();

  const current = deck[deck.length - 1] ?? null;

  const swipe = useCallback(
    (action: "adopted" | "abandoned") => {
      if (!current) return;
      const taxidermy = current;

      // Optimistic UI
      setDeck((prev) => prev.slice(0, -1));
      setHistory((prev) => [...prev, { taxidermy, action }]);
      setSessionSeen((n) => n + 1);
      if (action === "adopted") {
        setSessionAdopted((n) => n + 1);
        adopt(taxidermy.id);
      }

      // Fire & forget Firestore
      recordSwipe({ sessionId: getSessionId(), taxidermyId: taxidermy.id, action }).catch(console.error);
    },
    [current, adopt]
  );

  const undo = useCallback(() => {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((prev) => prev.slice(0, -1));
    setDeck((prev) => [...prev, last.taxidermy]);
    setSessionSeen((n) => Math.max(0, n - 1));
    if (last.action === "adopted") setSessionAdopted((n) => Math.max(0, n - 1));
  }, [history]);

  return { current, deck, swipe, undo, canUndo: history.length > 0, sessionAdopted, sessionSeen };
}
