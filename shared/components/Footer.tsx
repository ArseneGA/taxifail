export default function Footer() {
  return (
    <footer className="border-t border-[var(--gold)] border-opacity-40 mt-auto py-6 px-4 text-center">
      <p className="font-mono-dm text-xs text-[var(--brown-light)] tracking-widest uppercase opacity-70">
        Taxifail — Cabinet mondial des taxidermies ratées &mdash; {new Date().getFullYear()}
      </p>
    </footer>
  );
}
