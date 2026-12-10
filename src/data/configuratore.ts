// Scelte del configuratore. Per aggiungere una decorazione:
// 1) aggiungi una riga qui sotto, 2) metti i file .glb in public/modelli/<forma>/
//    chiamati centro-<id>.glb ed esterno-<id>.glb

export const forme = [
  { id: "quadrata", nome: "Quadrata" },
  { id: "rotonda", nome: "Rotonda" },
];

export const decorazioniCentro = [
  { id: "1", nome: "Corona di fessure" },
  { id: "2", nome: "Fori rettangolari" },
];

export const decorazioniEsterno = [
  { id: "1", nome: "Fessure radiali" },
  { id: "2", nome: "Cornice incisa" },
];

export const dimensioni = [
  { id: "33", cm: 33 },
  { id: "50", cm: 50 },
  { id: "75", cm: 75 },
];

// Dimensione (cm) a cui hai modellato i pezzi in Blender
export const DIMENSIONE_MODELLO_CM = 75;

// false = anteprima con forme provvisorie (nessun file .glb necessario)
// true  = usa i tuoi modelli .glb da public/modelli/
export const USA_MODELLI_REALI = false;
