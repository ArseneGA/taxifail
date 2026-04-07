"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { submitTaxidermy } from "@/features/taxidermy/services/taxidermy.service";

const SPECIES_OPTIONS = [
  "Renard", "Cerf", "Sanglier", "Ours", "Lapin", "Chien", "Chat",
  "Écureuil", "Raton laveur", "Hibou", "Autre",
];

export default function SubmitPage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    funFact: "",
    species: "",
    foundAt: "",
    lat: "",
    lng: "",
    country: "",
  });

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function useGPS() {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        set("lat", String(pos.coords.latitude.toFixed(5)));
        set("lng", String(pos.coords.longitude.toFixed(5)));
      },
      () => alert("Impossible d'obtenir votre position.")
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) { alert("Veuillez sélectionner une photo."); return; }
    if (!form.title || !form.species || !form.foundAt) {
      alert("Remplissez au minimum le titre, l'espèce et le lieu.");
      return;
    }
    setLoading(true);
    try {
      const id = await submitTaxidermy(
        {
          title:       form.title,
          description: form.description,
          funFact:     form.funFact,
          photoUrl:    "",
          species:     form.species,
          foundAt:     form.foundAt,
          lat:         parseFloat(form.lat) || 0,
          lng:         parseFloat(form.lng) || 0,
          country:     form.country,
          submittedBy: null,
        },
        file
      );
      router.push(`/${id}`);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la soumission. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full bg-[var(--cream)] border border-[var(--gold)] border-opacity-60 px-3 py-2 font-mono-dm text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--gold)] placeholder:text-[var(--brown-light)] placeholder:opacity-50";

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <p className="label-museum mb-2">Nouvelle soumission</p>
        <h1 className="font-display text-4xl text-[var(--brown)]">Soumettre un Spécimen</h1>
        <p className="font-mono-dm text-xs text-[var(--brown-light)] mt-2">
          Vous avez trouvé un chef-d&apos;œuvre du raté ? La communauté doit le savoir.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Photo upload */}
        <div className="card-frame p-6 flex flex-col items-center gap-4 cursor-pointer" onClick={() => fileRef.current?.click()}>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Preview" className="w-full max-h-64 object-cover" />
          ) : (
            <>
              <p className="text-4xl">📷</p>
              <p className="font-mono-dm text-sm text-[var(--brown-light)] tracking-wide">
                Cliquez pour sélectionner une photo
              </p>
              <p className="label-museum">JPG, PNG, WEBP</p>
            </>
          )}
        </div>

        {/* Titre */}
        <div>
          <label className="label-museum block mb-1">Titre du spécimen *</label>
          <input
            type="text"
            placeholder="ex: Le renard aux yeux divergents"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {/* Espèce */}
        <div>
          <label className="label-museum block mb-1">Espèce *</label>
          <select
            value={form.species}
            onChange={(e) => set("species", e.target.value)}
            className={inputClass}
            required
          >
            <option value="">Sélectionnez une espèce</option>
            {SPECIES_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="label-museum block mb-1">Description</label>
          <textarea
            rows={3}
            placeholder="Décrivez le chef-d'œuvre en quelques mots…"
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* Fun fact */}
        <div>
          <label className="label-museum block mb-1">Anecdote / Fun fact</label>
          <input
            type="text"
            placeholder="ex: Les yeux ont été remplacés par des billes de jeu"
            value={form.funFact}
            onChange={(e) => set("funFact", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Lieu de découverte */}
        <div>
          <label className="label-museum block mb-1">Où l&apos;avez-vous trouvé ? *</label>
          <input
            type="text"
            placeholder="ex: Vide-grenier à Lyon, Musée de Bordeaux…"
            value={form.foundAt}
            onChange={(e) => set("foundAt", e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {/* Pays */}
        <div>
          <label className="label-museum block mb-1">Pays</label>
          <input
            type="text"
            placeholder="ex: France"
            value={form.country}
            onChange={(e) => set("country", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Coordonnées GPS */}
        <div>
          <label className="label-museum block mb-2">Coordonnées GPS (pour la carte)</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Latitude"
              value={form.lat}
              onChange={(e) => set("lat", e.target.value)}
              step="0.00001"
              className={`${inputClass} flex-1`}
            />
            <input
              type="number"
              placeholder="Longitude"
              value={form.lng}
              onChange={(e) => set("lng", e.target.value)}
              step="0.00001"
              className={`${inputClass} flex-1`}
            />
          </div>
          <button
            type="button"
            onClick={useGPS}
            className="mt-2 font-mono-dm text-xs text-[var(--gold)] hover:underline"
          >
            📍 Utiliser ma position actuelle
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-[var(--brown)] text-[var(--cream)] font-mono-dm text-xs tracking-widest uppercase py-4 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Soumission en cours…" : "Soumettre le spécimen →"}
        </button>
      </form>
    </div>
  );
}
