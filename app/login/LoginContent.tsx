"use client";

import { useRouter } from "next/navigation";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { getAuth } from "@/shared/lib/firebase";

export default function LoginContent() {
  const router = useRouter();

  async function loginWithGoogle() {
    try {
      await signInWithPopup(getAuth(), new GoogleAuthProvider());
      router.push("/collection");
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="divider-ornament mb-8 w-48 mx-auto"><span>✦</span></div>
      <p className="label-museum mb-4">Espace membre</p>
      <h1 className="font-display text-3xl text-[var(--brown)] mb-4">Connectez-vous</h1>
      <p className="font-mono-dm text-sm text-[var(--brown-light)] max-w-sm mb-8">
        Créez un compte pour synchroniser votre collection sur tous vos appareils et partager vos spécimens.
      </p>
      <button
        onClick={loginWithGoogle}
        className="flex items-center gap-3 bg-[var(--brown)] text-[var(--cream)] font-mono-dm text-xs tracking-widest uppercase px-8 py-4 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors border border-[var(--brown)]"
      >
        Continuer avec Google
      </button>
      <p className="font-mono-dm text-xs text-[var(--brown-light)] mt-6 opacity-60">
        Sans compte, votre collection est sauvegardée localement.
      </p>
    </div>
  );
}
