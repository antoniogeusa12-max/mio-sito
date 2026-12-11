"use client";
import { useState } from "react";
import Image from "next/image";

export default function Galleria({ immagini, titolo }: { immagini: string[]; titolo: string }) {
  const [attiva, setAttiva] = useState(0);

  return (
    <div>
      <Image
        src={immagini[attiva]}
        alt={`${titolo}, foto ${attiva + 1}`}
        width={1200}
        height={1200}
        className="w-full"
        priority
      />
      {immagini.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {immagini.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Mostra foto ${i + 1}`}
              aria-pressed={i === attiva}
              onClick={() => setAttiva(i)}
              className={`border-2 ${
                i === attiva ? "border-muschio" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" width={240} height={240} className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}