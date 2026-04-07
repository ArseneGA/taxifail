"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { Taxidermy } from "@/features/taxidermy/types";

// Leaflet must be loaded client-side only (no SSR)
const MapInner = dynamic(() => import("./MapInner"), { ssr: false, loading: () => (
  <div className="w-full h-full flex items-center justify-center bg-[var(--cream-dark)]">
    <p className="font-mono-dm text-sm text-[var(--brown-light)] animate-pulse">Chargement de la carte…</p>
  </div>
)});

interface Props {
  taxidermies: Taxidermy[];
}

export default function TaxifailMap({ taxidermies }: Props) {
  return (
    <div className="w-full h-full">
      <MapInner taxidermies={taxidermies} />
    </div>
  );
}
