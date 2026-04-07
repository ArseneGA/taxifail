"use client";

import { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { getAuth } from "@/shared/lib/firebase";
import { useCollection } from "@/features/collection/hooks/useCollection";
import Link from "next/link";
import Image from "next/image";

export default function ProfileContent() {
  const { adopted } = useCollection();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const auth = getAuth();
    setUser(auth.currentUser);
    return auth.onAuthStateChanged((u) => setUser(u));
  }, []);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-6">
        <p className="font-display text-2xl text-[var(--brown)]">Non connecté</p>
        <Link
          href="/login"
          className="border border-[var(--gold)] text-[var(--gold)] font-mono-dm text-xs tracking-widest uppercase px-8 py-3 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors"
        >
          Se connecter
        </Link>
      </div>
    );
  }

  const title =
    adopted.length >= 10 ? "Conservateur" :
    adopted.length >= 5  ? "Collectionneur" :
    "Novice";

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        {user.photoURL && (
          <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-2 border-[var(--gold)]">
            <Image src={user.photoURL} alt="Avatar" fill className="object-cover" sizes="80px" />
          </div>
        )}
        <h1 className="font-display text-3xl text-[var(--brown)]">{user.displayName}</h1>
        <p className="font-mono-dm text-xs text-[var(--brown-light)] mt-1">{user.email}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="card-frame p-6 text-center">
          <p className="font-display text-3xl font-bold text-[var(--brown)]">{adopted.length}</p>
          <p className="font-mono-dm text-xs text-[var(--brown-light)] uppercase tracking-widest mt-1">Spécimens adoptés</p>
        </div>
        <div className="card-frame p-6 text-center">
          <p className="font-display text-3xl font-bold text-[var(--gold)]">{title}</p>
          <p className="font-mono-dm text-xs text-[var(--brown-light)] uppercase tracking-widest mt-1">Titre</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Link href="/collection" className="card-frame p-4 flex items-center justify-between hover:border-[var(--gold)] transition-colors">
          <span className="font-mono-dm text-sm text-[var(--brown)]">Voir ma collection</span>
          <span className="text-[var(--gold)]">→</span>
        </Link>
        <Link href="/submit" className="card-frame p-4 flex items-center justify-between hover:border-[var(--gold)] transition-colors">
          <span className="font-mono-dm text-sm text-[var(--brown)]">Soumettre un spécimen</span>
          <span className="text-[var(--gold)]">→</span>
        </Link>
        <button
          onClick={() => getAuth().signOut()}
          className="font-mono-dm text-xs text-red-800 hover:underline mt-4 text-center"
        >
          Se déconnecter
        </button>
      </div>
    </div>
  );
}
