"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCollection } from "@/features/collection/hooks/useCollection";
import { getTaxidermyById } from "@/features/taxidermy/services/taxidermy.service";
import type { Taxidermy } from "@/features/taxidermy/types";

export default function CollectionPage() {
  const { adopted, unadopt } = useCollection();
  const [items, setItems] = useState<Taxidermy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (adopted.length === 0) { setLoading(false); return; }
    Promise.all(adopted.map((id) => getTaxidermyById(id)))
      .then((results) => setItems(results.filter(Boolean) as Taxidermy[]))
      .finally(() => setLoading(false));
  }, [adopted]);

  function copyShareLink() {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    alert("Lien copié !");
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <p className="label-museum mb-2">Ma Collection</p>
        <h1 className="font-display text-4xl text-[var(--brown)]">Mes Spécimens Adoptés</h1>
        <p className="font-mono-dm text-sm text-[var(--brown-light)] mt-2">
          {adopted.length} spécimen{adopted.length > 1 ? "s" : ""} dans votre cabinet
        </p>
        {adopted.length > 0 && (
          <button
            onClick={copyShareLink}
            className="mt-4 border border-[var(--gold)] text-[var(--gold)] font-mono-dm text-xs tracking-widest uppercase px-6 py-2 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors"
          >
            Partager ma collection
          </button>
        )}
      </div>

      {loading && (
        <p className="text-center font-mono-dm text-sm text-[var(--brown-light)] animate-pulse">
          Chargement du cabinet…
        </p>
      )}

      {!loading && adopted.length === 0 && (
        <div className="text-center py-24">
          <p className="font-display text-5xl mb-4">🪣</p>
          <p className="font-display text-2xl text-[var(--brown)] mb-2">Cabinet vide</p>
          <p className="font-mono-dm text-sm text-[var(--brown-light)] mb-8">
            Adoptez votre premier spécimen pour commencer votre collection.
          </p>
          <Link
            href="/swipe"
            className="inline-flex items-center gap-2 bg-[var(--brown)] text-[var(--cream)] font-mono-dm text-xs tracking-widest uppercase px-8 py-4 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors"
          >
            ❤️ Commencer à swiper
          </Link>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {items.map((t) => (
          <div key={t.id} className="card-frame overflow-hidden group">
            <Link href={`/${t.id}`}>
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={t.photoUrl}
                  alt={t.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
              </div>
              <div className="p-2">
                <p className="font-display text-xs font-semibold text-[var(--brown)] line-clamp-1">{t.title}</p>
                <p className="font-mono-dm text-xs text-[var(--brown-light)] opacity-70">{t.species}</p>
              </div>
            </Link>
            <button
              onClick={() => unadopt(t.id)}
              className="w-full border-t border-[var(--gold)] border-opacity-30 py-1 font-mono-dm text-xs text-red-800 hover:bg-red-50 transition-colors"
            >
              Abandonner
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
