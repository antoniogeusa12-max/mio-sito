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
    slug: "rosone-uno",
    titolo: "Rosone 1",
    anno: 2025,
    tecnica: "Pietra leccese incisa",
    descrizione: "Scrivi qui la descrizione dell'opera.",
    immagine: "/opere/rosone-uno.jpg",
  },
  ];