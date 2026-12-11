import Link from "next/link";
import Image from "next/image";
import { opere } from "@/data/opere";

export default function Home() {
  return (
    <>
      <section className="grid items-end gap-10 py-10 md:grid-cols-[3fr_2fr]">
        <div>
          <h1 className="max-w-xl text-4xl leading-tight md:text-6xl">
            Sculture incise, una per una.
          </h1>
          <p className="mt-6 max-w-md text-lg text-inchiostro/80">
            Guarda le opere e componi la tua: scegli la forma, le incisioni e la dimensione.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/configuratore/" className="bg-muschio px-6 py-3 text-white hover:bg-inchiostro">
              Crea la tua scultura
            </Link>
            <Link href="/opere/" className="border border-inchiostro px-6 py-3 hover:bg-inchiostro hover:text-carta">
              Guarda le opere
            </Link>
          </div>
        </div>
        <Image src={opere[0].immagini[0]} alt={opere[0].titolo} width={600} height={600} className="w-full" />
      </section>
    </>
  );
}
