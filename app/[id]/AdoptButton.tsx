"use client";

import { useCollection } from "@/features/collection/hooks/useCollection";

export default function AdoptButton({ taxidermyId }: { taxidermyId: string }) {
  const { isAdopted, adopt, unadopt } = useCollection();
  const adopted = isAdopted(taxidermyId);

  return (
    <button
      onClick={() => adopted ? unadopt(taxidermyId) : adopt(taxidermyId)}
      className={`flex-1 font-mono-dm text-xs tracking-widest uppercase py-3 border transition-colors ${
        adopted
          ? "bg-[var(--moss)] text-white border-[var(--moss)] hover:bg-transparent hover:text-[var(--moss)]"
          : "border-[var(--moss)] text-[var(--moss)] hover:bg-[var(--moss)] hover:text-white"
      }`}
    >
      {adopted ? "❤️ Dans ma collection" : "❤️ Adopter"}
    </button>
  );
}
