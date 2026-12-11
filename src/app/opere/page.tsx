import Link from "next/link";
import Image from "next/image";
import { opere } from "@/data/opere";

export const metadata = { title: "Opere" };

export default function Opere() {
  return (
    <>
      <h1 className="mb-8 text-4xl">Opere</h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {opere.map((o) => (
          <Link key={o.slug} href={`/opere/${o.slug}/`} className="group block">
            <Image src={o.immagini[0]} alt={o.titolo} width={600} height={600}
              className="aspect-square w-full object-cover transition group-hover:opacity-80" />
            <h2 className="mt-3 text-xl">{o.titolo}</h2>
            <p className="text-sm text-pietra">{o.tecnica}, {o.anno}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
