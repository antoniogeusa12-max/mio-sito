import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { opere } from "@/data/opere";

export function generateStaticParams() {
  return opere.map((o) => ({ slug: o.slug }));
}

export default async function Scheda({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = opere.find((x) => x.slug === slug);
  if (!o) notFound();

  return (
    <article className="grid gap-10 md:grid-cols-2">
      <Image src={o.immagine} alt={o.titolo} width={900} height={900} className="w-full" />
      <div>
        <h1 className="text-4xl">{o.titolo}</h1>
        <p className="mt-2 text-pietra">{o.tecnica}, {o.anno}</p>
        <p className="mt-6 max-w-prose">{o.descrizione}</p>
        <Link href="/opere/" className="mt-8 inline-block underline underline-offset-4">Tutte le opere</Link>
      </div>
    </article>
  );
}
