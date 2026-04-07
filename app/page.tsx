import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* ─── Hero ─── */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-16">

        {/* Ornament top */}
        <div className="divider-ornament mb-8 w-48 mx-auto">
          <span>✦</span>
        </div>

        {/* Eyebrow */}
        <p className="label-museum mb-4">Cabinet de Curiosités Mondial — Est. 2025</p>

        {/* Title */}
        <h1 className="font-display text-5xl sm:text-7xl font-bold text-[var(--brown)] leading-none tracking-tight mb-4">
          Taxifail
        </h1>
        <p className="font-display italic text-xl sm:text-2xl text-[var(--gold)] mb-8">
          &ldquo;Les animaux empaillés de travers méritent mieux que l&apos;oubli.&rdquo;
        </p>

        {/* Description */}
        <p className="font-mono-dm text-sm text-[var(--brown-light)] max-w-md leading-relaxed mb-12">
          Explorez les taxidermies les plus ratées du monde entier. Adoptez vos favorites,
          abandonnez les autres, et constituez votre cabinet personnel de spécimens improbables.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/swipe"
            className="inline-flex items-center gap-2 bg-[var(--brown)] text-[var(--cream)] font-mono-dm text-xs tracking-widest uppercase px-8 py-4 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors border border-[var(--brown)]"
          >
            ❤️ Commencer à swiper
          </Link>
          <Link
            href="/map"
            className="inline-flex items-center gap-2 bg-transparent text-[var(--brown)] font-mono-dm text-xs tracking-widest uppercase px-8 py-4 hover:bg-[var(--brown)] hover:text-[var(--cream)] transition-colors border border-[var(--brown)]"
          >
            🗺️ Explorer la carte
          </Link>
        </div>

        {/* Ornament bottom */}
        <div className="divider-ornament mt-16 w-48 mx-auto">
          <span>✦</span>
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="font-display text-3xl text-center text-[var(--brown)] mb-12">
          Comment ça marche ?
        </h2>
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              icon: "👁️",
              title: "Examinez",
              text: "Chaque spécimen vous est présenté avec son histoire, son espèce et son lieu de découverte.",
            },
            {
              icon: "❤️",
              title: "Adoptez ou Abandonnez",
              text: "Glissez à droite pour adopter, à gauche pour abandonner. Le destin du spécimen est entre vos mains.",
            },
            {
              icon: "🗺️",
              title: "Explorez l'Atlas",
              text: "Tous les spécimens sont géolocalisés. Découvrez où dans le monde se cachent les plus grands ratés.",
            },
          ].map(({ icon, title, text }) => (
            <div key={title} className="card-frame p-6 text-center">
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className="font-display text-lg text-[var(--brown)] mb-2">{title}</h3>
              <p className="font-mono-dm text-xs text-[var(--brown-light)] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA bottom ─── */}
      <section className="py-16 px-6 text-center border-t border-[var(--gold)] border-opacity-30">
        <p className="font-display text-2xl text-[var(--brown)] mb-6">
          Vous avez trouvé un spécimen ?
        </p>
        <Link
          href="/submit"
          className="inline-flex items-center gap-2 border border-[var(--gold)] text-[var(--gold)] font-mono-dm text-xs tracking-widest uppercase px-8 py-4 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors"
        >
          + Soumettre une taxidermie ratée
        </Link>
      </section>
    </div>
  );
}
