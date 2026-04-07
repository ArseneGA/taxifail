"use client";

import { useSwipe } from "../hooks/useSwipe";
import SwipeCard from "./SwipeCard";
import type { Taxidermy } from "@/features/taxidermy/types";
import Link from "next/link";

interface Props {
  initialDeck: Taxidermy[];
}

export default function SwipeDeck({ initialDeck }: Props) {
  const { current, deck, swipe, undo, canUndo, sessionAdopted, sessionSeen } = useSwipe(initialDeck);

  if (deck.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-24 text-center px-4">
        <p className="font-display text-3xl text-[var(--brown)]">Vous avez tout vu !</p>
        <p className="font-mono-dm text-sm text-[var(--brown-light)]">
          {sessionAdopted} spécimen{sessionAdopted > 1 ? "s" : ""} adopté{sessionAdopted > 1 ? "s" : ""} sur {sessionSeen} examiné{sessionSeen > 1 ? "s" : ""}.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <Link href="/collection" className="btn-primary">Voir ma collection</Link>
          <Link href="/submit"     className="btn-secondary">Soumettre un spécimen</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-8 py-8 px-4">
      {/* Counter */}
      <div className="flex gap-6 font-mono-dm text-xs text-[var(--brown-light)] tracking-widest uppercase">
        <span>❤️ {sessionAdopted} adoptés</span>
        <span>·</span>
        <span>📋 {sessionSeen} vus</span>
        <span>·</span>
        <span>🗂️ {deck.length} restants</span>
      </div>

      {/* Card pile */}
      <div className="relative" style={{ width: "min(360px, 90vw)", height: "min(480px, 80vh)" }}>
        {deck.slice(-3).map((t, i, arr) => {
          const isTop = i === arr.length - 1;
          const offset = (arr.length - 1 - i) * 6;
          return (
            <div
              key={t.id}
              className="absolute inset-0"
              style={{
                transform: `translateY(${offset}px) scale(${1 - (arr.length - 1 - i) * 0.03})`,
                zIndex: i,
              }}
            >
              <SwipeCard
                taxidermy={t}
                onSwipe={swipe}
                isTop={isTop}
                zIndex={i}
              />
            </div>
          );
        })}
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => swipe("abandoned")}
          className="w-16 h-16 rounded-full border-2 border-red-800 text-red-800 text-2xl hover:bg-red-800 hover:text-white transition-colors flex items-center justify-center shadow-md"
          aria-label="Abandonner"
        >
          💀
        </button>

        <button
          onClick={undo}
          disabled={!canUndo}
          className="w-10 h-10 rounded-full border border-[var(--gold)] text-[var(--gold)] text-sm hover:bg-[var(--gold)] hover:text-white transition-colors flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Annuler"
        >
          ↩
        </button>

        <button
          onClick={() => swipe("adopted")}
          className="w-16 h-16 rounded-full border-2 border-[var(--moss)] text-[var(--moss)] text-2xl hover:bg-[var(--moss)] hover:text-white transition-colors flex items-center justify-center shadow-md"
          aria-label="Adopter"
        >
          ❤️
        </button>
      </div>

      {/* Swipe hint */}
      <p className="font-mono-dm text-xs text-[var(--brown-light)] opacity-50 tracking-wider">
        Glissez la carte ou utilisez les boutons
      </p>
    </div>
  );
}
