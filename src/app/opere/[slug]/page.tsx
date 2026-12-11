import Link from "next/link";
import { notFound } from "next/navigation";
import { opere } from "@/data/opere";
import { leggiDescrizione } from "@/data/descrizioni";
import Galleria from "@/components/Galleria";

export function generateStaticParams() {
  return opere.map((o) => ({ slug: o.slug }));
}

export default async function Scheda({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = opere.find((x) => x.slug === slug);
  if (!o) notFound();
  const paragrafi = leggiDescrizione(o.slug);

  return (
    <article className="grid gap-10 md:grid-cols-2">
      <Galleria immagini={o.immagini} titolo={o.titolo} />
      <div>
        <h1 className="text-4xl">{o.titolo}</h1>
        <p className="mt-2 text-pietra">{o.tecnica}, {o.anno}</p>
        <div className="mt-6 max-w-prose space-y-4 whitespace-pre-line">
          {paragrafi.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <Link href="/opere/" className="mt-8 inline-block underline underline-offset-4">Tutte le opere</Link>
      </div>
    </article>
  );
}