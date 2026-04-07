"use client";

import { useEffect, useRef, useState } from "react";
import type { Taxidermy } from "@/features/taxidermy/types";
import Link from "next/link";

interface Props {
  taxidermies: Taxidermy[];
}

export default function MapInner({ taxidermies }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<unknown>(null);
  const [selected, setSelected] = useState<Taxidermy | null>(null);

  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;

    // Dynamic import to avoid SSR issues
    import("leaflet").then((L) => {
      // Fix default icon paths
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapRef.current!, {
        center: [20, 0],
        zoom: 2,
        minZoom: 1,
      });

      // Tile layer (CartoDB Voyager — warm, readable)
      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);

      // Custom circle marker per taxidermy
      taxidermies.forEach((t) => {
        if (!t.lat || !t.lng) return;
        const radius = 8 + t.adoptedCount * 0.5;
        const color = t.score > 0.6 ? "#4A5240" : t.score > 0.4 ? "#C9A84C" : "#7A2020";

        const marker = L.circleMarker([t.lat, t.lng], {
          radius: Math.min(radius, 24),
          color,
          fillColor: color,
          fillOpacity: 0.75,
          weight: 2,
        }).addTo(map);

        marker.on("click", () => setSelected(t));
        marker.bindTooltip(t.title, { direction: "top", className: "leaflet-vintage-tooltip" });
      });

      leafletMapRef.current = map;
    });

    return () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (leafletMapRef.current as any)?.remove();
      leafletMapRef.current = null;
    };
  }, [taxidermies]);

  return (
    <div className="relative w-full h-full">
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <div ref={mapRef} className="w-full h-full" />

      {/* Side panel */}
      {selected && (
        <div className="absolute top-4 right-4 w-72 card-frame p-4 z-[1000] bg-[var(--cream)] shadow-xl">
          <button
            onClick={() => setSelected(null)}
            className="absolute top-2 right-2 text-[var(--brown-light)] hover:text-[var(--brown)] font-mono-dm text-xs"
          >
            ✕
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={selected.photoUrl}
            alt={selected.title}
            className="w-full h-36 object-cover mb-3"
          />
          <h3 className="font-display text-base font-semibold text-[var(--brown)] mb-1">{selected.title}</h3>
          <p className="label-museum mb-2">{selected.species}</p>
          <p className="font-mono-dm text-xs text-[var(--brown-light)] mb-3">
            📍 {selected.foundAt}
          </p>
          <div className="flex gap-3 font-mono-dm text-xs text-[var(--brown-light)] mb-3">
            <span>❤️ {selected.adoptedCount} adoptés</span>
            <span>💀 {selected.abandonedCount} abandons</span>
          </div>
          <Link
            href={`/${selected.id}`}
            className="block text-center border border-[var(--gold)] text-[var(--gold)] font-mono-dm text-xs tracking-widest uppercase py-2 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors"
          >
            Voir la fiche →
          </Link>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 card-frame px-3 py-2 z-[1000]">
        <p className="font-mono-dm text-xs text-[var(--brown-light)] mb-1 uppercase tracking-widest">Légende</p>
        <div className="flex flex-col gap-1">
          <span className="font-mono-dm text-xs flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#4A5240] inline-block" /> Très adopté</span>
          <span className="font-mono-dm text-xs flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#C9A84C] inline-block" /> Mitigé</span>
          <span className="font-mono-dm text-xs flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#7A2020] inline-block" /> Abandonné</span>
        </div>
      </div>
    </div>
  );
}
