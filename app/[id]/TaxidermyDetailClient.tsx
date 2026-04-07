"use client";

import { useEffect, useState } from "react";
import { getTaxidermyById } from "@/features/taxidermy/services/taxidermy.service";
import type { Taxidermy } from "@/features/taxidermy/types";
import Image from "next/image";
import Link from "next/link";
import AdoptButton from "./AdoptButton";
import ReportButton from "./ReportButton";

export default function TaxidermyDetailClient({ id }: { id: string }) {
  const [t, setT] = useState<Taxidermy | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTaxidermyById(id)
      .then(setT)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <p className="font-mono-dm text-sm text-[var(--brown-light)] animate-pulse">Chargement du spécimen…</p>
      </div>
    );
  }

  if (!t) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4 text-center px-6">
        <p className="font-display text-3xl text-[var(--brown)]">Spécimen introuvable</p>
        <p className="font-mono-dm text-sm text-[var(--brown-light)]">Ce spécimen a peut-être été abandonné définitivement.</p>
        <Link href="/swipe" className="border border-[var(--gold)] text-[var(--gold)] font-mono-dm text-xs tracking-widest uppercase px-6 py-3 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors">
          Retour au swipe
        </Link>
      </div>
    );
  }

  const total = t.adoptedCount + t.abandonedCount;
  const adoptPercent = total > 0 ? Math.round((t.adoptedCount / total) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link href="/swipe" className="font-mono-dm text-xs text-[var(--brown-light)] hover:text-[var(--brown)] tracking-widest uppercase mb-8 inline-block">
        ← Retour au swipe
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Photo */}
        <div className="card-frame overflow-hidden">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={t.photoUrl}
              alt={t.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-6">
          <div>
            <p className="label-museum mb-2">{t.species}</p>
            <h1 className="font-display text-3xl font-bold text-[var(--brown)] leading-tight mb-2">{t.title}</h1>
            <p className="font-mono-dm text-xs text-[var(--gold)]">
              📍 {t.foundAt}{t.country ? ` · ${t.country}` : ""}
            </p>
          </div>

          {/* Stats */}
          <div className="card-frame p-4">
            <p className="label-museum mb-3">Verdict de la communauté</p>
            <div className="flex gap-6 mb-3">
              <div className="text-center">
                <p className="font-display text-2xl font-bold text-[var(--moss)]">{t.adoptedCount}</p>
                <p className="font-mono-dm text-xs text-[var(--brown-light)]">❤️ Adoptés</p>
              </div>
              <div className="text-center">
                <p className="font-display text-2xl font-bold text-red-800">{t.abandonedCount}</p>
                <p className="font-mono-dm text-xs text-[var(--brown-light)]">💀 Abandonnés</p>
              </div>
              <div className="text-center">
                <p className="font-display text-2xl font-bold text-[var(--gold)]">{adoptPercent}%</p>
                <p className="font-mono-dm text-xs text-[var(--brown-light)]">taux d&apos;adoption</p>
              </div>
            </div>
            <div className="w-full h-2 bg-[var(--cream-dark)] rounded-full overflow-hidden">
              <div className="h-full bg-[var(--moss)] rounded-full transition-all" style={{ width: `${adoptPercent}%` }} />
            </div>
          </div>

          {t.description && (
            <div>
              <p className="label-museum mb-2">Description</p>
              <p className="font-mono-dm text-sm text-[var(--brown-light)] leading-relaxed">{t.description}</p>
            </div>
          )}

          {t.funFact && (
            <div className="card-frame p-4">
              <p className="label-museum mb-1">Anecdote</p>
              <p className="font-display italic text-sm text-[var(--brown)]">&ldquo;{t.funFact}&rdquo;</p>
            </div>
          )}

          <div className="flex gap-3 flex-wrap">
            <AdoptButton taxidermyId={t.id} />
            <ReportButton taxidermyId={t.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
