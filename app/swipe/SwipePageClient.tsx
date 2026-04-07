"use client";

import { useEffect, useState } from "react";
import { getTaxidermies } from "@/features/taxidermy/services/taxidermy.service";
import SwipeDeck from "@/features/swipe/components/SwipeDeck";
import type { Taxidermy } from "@/features/taxidermy/types";

export default function SwipePageClient() {
  const [deck, setDeck] = useState<Taxidermy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTaxidermies(30)
      .then(setDeck)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="py-8 px-4">
      <div className="text-center mb-6">
        <p className="label-museum mb-2">Mode Swipe</p>
        <h1 className="font-display text-3xl text-[var(--brown)]">Adoptez ou Abandonnez</h1>
        <p className="font-mono-dm text-xs text-[var(--brown-light)] mt-2 tracking-wide">
          Glissez à droite pour adopter ❤️ — à gauche pour abandonner 💀
        </p>
      </div>

      {loading ? (
        <p className="text-center font-mono-dm text-sm text-[var(--brown-light)] animate-pulse py-20">
          Chargement des spécimens…
        </p>
      ) : (
        <SwipeDeck initialDeck={deck} />
      )}
    </div>
  );
}
