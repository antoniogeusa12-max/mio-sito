# Il mio sito

Sito vetrina + configuratore 3D (Next.js, esportazione statica: nessun costo di hosting).

## Provarlo sul tuo computer
```bash
npm install
npm run dev
```
Apri http://localhost:3000

## Cosa modificare
- `src/data/sito.ts` → nome, email, numero WhatsApp
- `src/data/opere.ts` → elenco opere (foto in `public/opere/`)
- `src/data/configuratore.ts` → forme, decorazioni, dimensioni
- Pagine di testo: `src/app/chi-siamo/page.tsx`, `src/app/contatti/page.tsx`

## Usare i tuoi modelli 3D (.glb da Blender)
1. Metti i file in `public/modelli/quadrata/` e `public/modelli/rotonda/`
   con nomi `centro-1.glb`, `esterno-1.glb`, `centro-2.glb`, ...
2. Gli id (1, 2, ...) devono coincidere con quelli in `src/data/configuratore.ts`
3. Sempre in quel file, cambia `USA_MODELLI_REALI` da `false` a `true`

## Pubblicare
```bash
git init
git add .
git commit -m "Primo sito"
git branch -M main
git remote add origin https://github.com/TUO-UTENTE/mio-sito.git
git push -u origin main
```
Poi su Cloudflare Pages: Connect to Git → Build command `npm run build` → Output directory `out`.

## Aggiornare
Modifica i file, poi `git add .`, `git commit -m "descrizione"`, `git push`.
