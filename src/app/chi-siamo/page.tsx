import Image from "next/image";
import { leggiDescrizione } from "@/data/descrizioni";
import { NOME } from "@/data/sito";

export const metadata = { title: "Chi sono" };

// Foto della pagina: copiale in public/chi-sono/ e scrivi qui i nomi.
// Togli le // davanti a una riga quando il file esiste.
const foto: string[] = [
  "/chi-sono/lavorazione0.jpg",
  "/chi-sono/lavorazione1.jpg",
  "/chi-sono/lavorazione2.jpg",
  "/chi-sono/lavorazione3.jpg",
];

export default function ChiSono() {
  const paragrafi = leggiDescrizione("chi-sono");

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <h1 className="mb-6 text-4xl">Chi sono</h1>
        <div className="max-w-prose space-y-4 whitespace-pre-line">
          {paragrafi.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
      {foto.length > 0 && (
        <div className="space-y-6">
          {foto.map((src, i) => (
            <Image key={src} src={src} alt={`${NOME}, foto ${i + 1}`} width={900} height={900} className="h-auto w-full" />
          ))}
        </div>
      )}
    </div>
  );
}