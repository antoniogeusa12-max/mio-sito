import Configuratore from "@/components/Configuratore";

export const metadata = { title: "Configuratore" };

export default function Pagina() {
  return (
    <>
      <h1 className="mb-2 text-4xl">Crea la tua scultura</h1>
      <p className="mb-8 max-w-prose text-inchiostro/80">
        Scegli forma, incisioni e dimensione. Trascina per ruotare, scorri per ingrandire.
      </p>
      <Configuratore />
    </>
  );
}
