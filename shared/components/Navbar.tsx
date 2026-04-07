"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/swipe",      label: "Swipe"       },
  { href: "/map",        label: "Carte"        },
  { href: "/ranking",    label: "Classement"   },
  { href: "/collection", label: "Collection"   },
  { href: "/submit",     label: "+ Soumettre"  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--gold)] bg-[var(--cream)] bg-opacity-95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
        {/* Logo */}
        <Link href="/" className="font-display text-xl font-bold text-[var(--brown)] tracking-tight hover:text-[var(--gold)] transition-colors">
          Taxifail
        </Link>

        {/* Nav links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`font-mono-dm text-xs tracking-widest uppercase px-3 py-1.5 transition-colors ${
                    active
                      ? "text-[var(--gold)] border-b border-[var(--gold)]"
                      : "text-[var(--brown-light)] hover:text-[var(--brown)]"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger placeholder */}
        <button className="md:hidden text-[var(--brown)] text-sm" aria-label="Menu">
          ☰
        </button>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden border-t border-[var(--gold)] border-opacity-30">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 px-4 py-2">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`font-mono-dm text-xs tracking-widest uppercase py-1 transition-colors ${
                    active ? "text-[var(--gold)]" : "text-[var(--brown-light)]"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
