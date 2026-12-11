import fs from "node:fs";
import path from "node:path";

// Legge il file descrizioni/<slug>.txt e lo divide in paragrafi
// (un paragrafo termina con una riga vuota).
export function leggiDescrizione(slug: string): string[] {
  const file = path.join(process.cwd(), "descrizioni", `${slug}.txt`);
  try {
    return fs
      .readFileSync(file, "utf8")
      .split(/\r?\n\s*\r?\n/)
      .map((p) => p.trim())
      .filter(Boolean);
  } catch {
    return [];
  }
}