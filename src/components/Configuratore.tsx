"use client";
import { Suspense, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import {
  forme, decorazioniCentro, decorazioniEsterno, dimensioni,
  DIMENSIONE_MODELLO_CM, USA_MODELLI_REALI,
} from "@/data/configuratore";
import { WHATSAPP } from "@/data/sito";

const S = 0.75;  // lato/diametro del modello (m)
const T = 0.06;  // spessore (m)
const ZF = T / 2 + 0.002; // piano delle incisioni segnaposto

/* ---------- Modelli reali (.glb esportati da Blender) ---------- */
function Modello({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const copia = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={copia} />;
}

/* ---------- Forme provvisorie, usate finché USA_MODELLI_REALI = false ---------- */
const scuro = <meshStandardMaterial color="#2a2622" roughness={1} />;

function Fessure({ n, r, l, w }: { n: number; r: number; l: number; w: number }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, ZF]} rotation={[0, 0, a]}>
            <boxGeometry args={[l, w, 0.004]} />
            {scuro}
          </mesh>
        );
      })}
    </>
  );
}

function Quadretti({ n, r, lato }: { n: number; r: number; lato: number }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, ZF]} rotation={[0, 0, a]}>
            <boxGeometry args={[lato, lato, 0.004]} />
            {scuro}
          </mesh>
        );
      })}
    </>
  );
}

function Griglia() {
  const pos = [-1, 0, 1];
  return (
    <>
      {pos.flatMap((x) =>
        pos.map((y) => (
          <mesh key={`${x}${y}`} position={[x * 0.075, y * 0.075, ZF]}>
            <boxGeometry args={[0.04, 0.055, 0.004]} />
            {scuro}
          </mesh>
        ))
      )}
    </>
  );
}

function Base({ forma }: { forma: string }) {
  return forma === "rotonda" ? (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[S / 2, S / 2, T, 96]} />
      <meshStandardMaterial color="#c9c6bd" roughness={0.95} />
    </mesh>
  ) : (
    <mesh>
      <boxGeometry args={[S, S, T]} />
      <meshStandardMaterial color="#c9c6bd" roughness={0.95} />
    </mesh>
  );
}

function CentroSegnaposto({ id }: { id: string }) {
  return id === "1" ? <Fessure n={12} r={0.1} l={0.075} w={0.014} /> : <Griglia />;
}

function EsternoSegnaposto({ id }: { id: string }) {
  return id === "1" ? <Fessure n={32} r={0.29} l={0.06} w={0.012} /> : <Quadretti n={16} r={0.3} lato={0.03} />;
}

/* ---------- Interfaccia ---------- */
function Scelta({ titolo, elementi, valore, onChange }: {
  titolo: string;
  elementi: { id: string; nome: string }[];
  valore: string;
  onChange: (id: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 font-serif text-lg">{titolo}</legend>
      <div className="flex flex-wrap gap-2">
        {elementi.map((e) => (
          <button
            key={e.id}
            type="button"
            aria-pressed={valore === e.id}
            onClick={() => onChange(e.id)}
            className={`border px-4 py-2 text-sm ${
              valore === e.id
                ? "border-muschio bg-muschio text-white"
                : "border-inchiostro/40 hover:border-inchiostro"
            }`}
          >
            {e.nome}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Configuratore() {
  const [forma, setForma] = useState(forme[0].id);
  const [centro, setCentro] = useState(decorazioniCentro[0].id);
  const [esterno, setEsterno] = useState(decorazioniEsterno[0].id);
  const [dim, setDim] = useState(dimensioni[1].id);

  const cm = dimensioni.find((d) => d.id === dim)!.cm;
  const scala = cm / DIMENSIONE_MODELLO_CM;
  const etichetta = (c: number) => (forma === "rotonda" ? `Ø ${c} cm` : `${c} × ${c} cm`);

  const nomeForma = forme.find((f) => f.id === forma)!.nome;
  const nomeCentro = decorazioniCentro.find((d) => d.id === centro)!.nome;
  const nomeEsterno = decorazioniEsterno.find((d) => d.id === esterno)!.nome;

  const riepilogo = `Forma ${nomeForma.toLowerCase()}, centro "${nomeCentro}", esterno "${nomeEsterno}", dimensione ${etichetta(cm)}, spessore 6 cm`;
  const messaggio = encodeURIComponent(`Ciao, vorrei un preventivo per questa scultura: ${riepilogo}`);

  return (
    <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
      <div className="h-[420px] bg-inchiostro/10 md:h-[560px]">
        <Canvas camera={{ position: [0.4, 0.25, 1.7], fov: 35 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[2, 3, 4]} intensity={2.2} />
          <Suspense fallback={null}>
            {/* scala solo larghezza e altezza: lo spessore resta 6 cm */}
            <group scale={[scala, scala, 1]}>
              {USA_MODELLI_REALI ? (
                <>
                  <Modello key={`c-${forma}-${centro}`} url={`/modelli/${forma}/centro-${centro}.glb`} />
                  <Modello key={`e-${forma}-${esterno}`} url={`/modelli/${forma}/esterno-${esterno}.glb`} />
                </>
              ) : (
                <>
                  <Base forma={forma} />
                  <CentroSegnaposto id={centro} />
                  <EsternoSegnaposto id={esterno} />
                </>
              )}
            </group>
          </Suspense>
          <OrbitControls enablePan={false} minDistance={0.8} maxDistance={3} />
        </Canvas>
      </div>

      <div className="space-y-7">
        <Scelta titolo="Forma" elementi={forme} valore={forma} onChange={setForma} />
        <Scelta titolo="Incisione al centro" elementi={decorazioniCentro} valore={centro} onChange={setCentro} />
        <Scelta titolo="Incisione esterna" elementi={decorazioniEsterno} valore={esterno} onChange={setEsterno} />
        <Scelta
          titolo="Dimensione"
          elementi={dimensioni.map((d) => ({ id: d.id, nome: etichetta(d.cm) }))}
          valore={dim}
          onChange={setDim}
        />
        <div className="border-t border-inchiostro/20 pt-5">
          <p className="text-sm">{riepilogo}</p>
          <a
            href={`https://wa.me/${WHATSAPP}?text=${messaggio}`}
            className="mt-4 inline-block bg-muschio px-5 py-3 text-white hover:bg-inchiostro"
          >
            Chiedi un preventivo su WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
