"use client";

import { useEffect, useState } from "react";
import { getTopAdopted, getTopAbandoned } from "@/features/taxidermy/services/taxidermy.service";
import type { Taxidermy } from "@/features/taxidermy/types";
import Image from "next/image";
import Link from "next/link";

function Medal({ rank }: { rank: number }) {
  if (rank === 1) return <span className="text-2xl">🥇</span>;
  if (rank === 2) return <span className="text-2xl">🥈</span>;
  if (rank === 3) return <span className="text-2xl">🥉</span>;
  return <span className="font-mono-dm text-sm text-[var(--brown-light)]">#{rank}</span>;
}

function RankList({ items, label, countKey, icon }: {
  items: Taxidermy[];
  label: string;
  countKey: "adoptedCount" | "abandonedCount";
  icon: string;
}) {
  return (
    <section>
      <div className="divider-ornament mb-6"><span>{icon} {label}</span></div>
      <ol className="flex flex-col gap-3">
        {items.map((t, i) => (
          <li key={t.id}>
            <Link href={`/${t.id}`} className="card-frame flex items-center gap-3 p-3 hover:border-[var(--gold)] transition-colors group">
              <div className="w-8 text-center shrink-0"><Medal rank={i + 1} /></div>
              <div className="relative w-12 h-12 shrink-0 overflow-hidden">
                <Image src={t.photoUrl} alt={t.title} fill className="object-cover" sizes="48px" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-sm font-semibold text-[var(--brown)] line-clamp-1 group-hover:text-[var(--gold)] transition-colors">{t.title}</p>
                <p className="font-mono-dm text-xs text-[var(--brown-light)]">{t.species}</p>
              </div>
              <span className={`shrink-0 font-mono-dm text-xs font-medium ${countKey === "adoptedCount" ? "text-[var(--moss)]" : "text-red-800"}`}>
                {t[countKey]} {icon}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function RankingPageClient() {
  const [topAdopted, setTopAdopted] = useState<Taxidermy[]>([]);
  const [topAbandoned, setTopAbandoned] = useState<Taxidermy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getTopAdopted(10), getTopAbandoned(10)])
      .then(([a, b]) => { setTopAdopted(a); setTopAbandoned(b); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <p className="label-museum mb-2">Classement Officiel</p>
        <h1 className="font-display text-4xl text-[var(--brown)]">Hall of Shame</h1>
        <p className="font-mono-dm text-sm text-[var(--brown-light)] mt-3">
          Les spécimens qui ont marqué l&apos;histoire de la taxidermie ratée.
        </p>
      </div>

      {loading ? (
        <p className="text-center font-mono-dm text-sm text-[var(--brown-light)] animate-pulse py-20">
          Calcul des résultats…
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-12">
          <RankList items={topAdopted} label="Les Plus Adoptés" countKey="adoptedCount" icon="❤️" />
          <RankList items={topAbandoned} label="Les Plus Abandonnés" countKey="abandonedCount" icon="💀" />
        </div>
      )}
    </div>
  );
}
