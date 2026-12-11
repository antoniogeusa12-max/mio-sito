export type Opera = {
  slug: string;
  titolo: string;
  anno: number;
  tecnica: string;
  immagini: string[]; // la prima è la foto di copertina
};

// Per aggiungere un'opera: copia un blocco, incollalo sotto l'ultimo e modificalo.
// Le foto vanno in public/opere/, la descrizione in descrizioni/<slug>.txt
export const opere: Opera[] = [
  {
    slug: "rosone-uno",
    titolo: "Rosone 1",
    anno: 2025,
    tecnica: "Pietra leccese incisa",
    immagini: [
      "/opere/rosone-uno.jpg",
      "/opere/finito6.jpg",
      "/opere/finito7.jpg",
    ],
  },
];