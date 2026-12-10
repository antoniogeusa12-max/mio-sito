import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { NOME } from "@/data/sito";

export const metadata: Metadata = {
  title: `${NOME} – Sculture`,
  description: "Vetrina delle mie sculture e configuratore 3D.",
};

const voci = [
  { href: "/opere/", testo: "Opere" },
  { href: "/configuratore/", testo: "Configuratore" },
  { href: "/chi-siamo/", testo: "Chi sono" },
  { href: "/contatti/", testo: "Contatti" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <header className="border-b border-inchiostro/15">
          <nav className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-5 py-5">
            <Link href="/" className="font-serif text-xl">{NOME}</Link>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              {voci.map((v) => (
                <li key={v.href}>
                  <Link href={v.href} className="hover:underline underline-offset-4">{v.testo}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl px-5 py-10">{children}</main>
        <footer className="mx-auto mt-16 max-w-6xl border-t border-inchiostro/15 px-5 py-6 text-sm text-pietra">
          © {new Date().getFullYear()} {NOME}
        </footer>
      </body>
    </html>
  );
}
