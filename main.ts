import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Jawaban satu baris: apakah semua air sama, dan kenapa?
// Dibangun dari bagian-bagian kecil agar mudah disunting.
const jawaban = "Tidak";
const alasan = "air hujan, air laut, dan air matamu sama-sama bening";
const twist = "bedanya, cuma air mata yang kamu teguk sambil menyesal";

const entry = `${jawaban} — ${alasan}; ${twist}.`;

// Gate: UTF-8, 1-140 karakter, satu baris, bukan hanya spasi.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`Panjang baris harus 1-140 karakter, didapat ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("Baris tidak boleh hanya spasi");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry harus satu baris");
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
