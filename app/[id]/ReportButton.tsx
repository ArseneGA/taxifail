"use client";

import { useState } from "react";
import { reportTaxidermy } from "@/features/taxidermy/services/taxidermy.service";

export default function ReportButton({ taxidermyId }: { taxidermyId: string }) {
  const [done, setDone] = useState(false);

  async function handleReport() {
    if (done) return;
    await reportTaxidermy(taxidermyId).catch(console.error);
    setDone(true);
  }

  return (
    <button
      onClick={handleReport}
      disabled={done}
      className="font-mono-dm text-xs tracking-widest uppercase py-3 px-4 border border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {done ? "Signalé ✓" : "Signaler"}
    </button>
  );
}
