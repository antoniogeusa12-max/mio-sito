import { EMAIL, WHATSAPP } from "@/data/sito";

export const metadata = { title: "Contatti" };

export default function Contatti() {
  return (
    <>
      <h1 className="mb-6 text-4xl">Contatti</h1>
      <p className="max-w-prose">Scrivimi per informazioni, commissioni o per un preventivo.</p>
      <ul className="mt-6 space-y-2">
        <li><a className="underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        <li><a className="underline underline-offset-4" href={`https://wa.me/${WHATSAPP}`}>Scrivimi su WhatsApp</a></li>
      </ul>
    </>
  );
}
