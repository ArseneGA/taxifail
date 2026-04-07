"use client";

import { useEffect, useState } from "react";
import { getAllForMap } from "@/features/taxidermy/services/taxidermy.service";
import TaxifailMap from "@/features/map/components/TaxifailMap";
import type { Taxidermy } from "@/features/taxidermy/types";

export default function MapPageClient() {
  const [taxidermies, setTaxidermies] = useState<Taxidermy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllForMap()
      .then(setTaxidermies)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="px-6 py-4 border-b border-[var(--gold)] border-opacity-40 flex items-center gap-4 shrink-0">
        <div>
          <p className="label-museum">Atlas Mondial</p>
          <h1 className="font-display text-2xl text-[var(--brown)]">Carte des spécimens</h1>
        </div>
        <span className="ml-auto font-mono-dm text-xs text-[var(--brown-light)]">
          {loading ? "Chargement…" : `${taxidermies.length} spécimen${taxidermies.length > 1 ? "s" : ""} géolocalisé${taxidermies.length > 1 ? "s" : ""}`}
        </span>
      </div>
      <div className="flex-1 relative">
        {loading ? (
          <div className="w-full h-full flex items-center justify-center">
            <p className="font-mono-dm text-sm text-[var(--brown-light)] animate-pulse">Chargement de la carte…</p>
          </div>
        ) : (
          <TaxifailMap taxidermies={taxidermies} />
        )}
      </div>
    </div>
  );
}
