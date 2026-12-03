import { z } from "zod";
import { docSchema, DOC_TYPES } from "../docs/types";
import type { SavedDoc } from "./db";

const recordSchema = z.object({ id: z.string().min(1).max(60), type: z.enum(DOC_TYPES), title: z.string().max(300), updatedAt: z.number().finite(), data: docSchema });
const fileSchema = z.object({ app: z.literal("finoraflow"), version: z.literal(1), exportedAt: z.string(), documents: z.array(recordSchema).max(1000) });

export function exportJson(docs: SavedDoc[]): string {
  return JSON.stringify({ app: "finoraflow", version: 1, exportedAt: new Date().toISOString(), documents: docs }, null, 2);
}

export type ImportResult = { ok: true; docs: SavedDoc[] } | { ok: false; error: string };
/** Validates untrusted JSON before anything is stored. Rejects wrong files with a readable message. */
export function parseImport(text: string): ImportResult {
  if (text.length > 25_000_000) return { ok: false, error: "That file is too large to import." };
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return { ok: false, error: "That file is not valid JSON." }; }
  const r = fileSchema.safeParse(raw);
  if (!r.success) return { ok: false, error: "That file is not a FinoraFlow export, or it is damaged." };
  return { ok: true, docs: r.data.documents as SavedDoc[] };
}
