export type Opera = {
  slug: string;
  titolo: string;
  anno: number;
  tecnica: string;
  descrizione: string;
  immagine: string;
};

// Per aggiungere un'opera: aggiungi un blocco qui sotto e metti la foto in public/opere/
export const opere: Opera[] = [
  {
    slug: "prima-opera",
    titolo: "Prima opera",
    anno: 2024,
    tecnica: "Scultura incisa",
    descrizione: "Descrizione della tua opera. Sostituisci questo testo e la foto.",
    immagine: "/opere/prima-opera.svg",
  },
  {
    slug: "seconda-opera",
    titolo: "Seconda opera",
    anno: 2025,
    tecnica: "Scultura incisa",
    descrizione: "Descrizione della seconda opera. Sostituisci questo testo e la foto.",
    immagine: "/opere/seconda-opera.svg",
  },
  {
    slug: "terza-opera",
    titolo: "Terza opera",
    anno: 2025,
    tecnica: "Scultura incisa",
    descrizione: "Descrizione della terza opera. Sostituisci questo testo e la foto.",
    immagine: "/opere/terza-opera.svg",
  },
];
