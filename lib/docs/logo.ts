// Browser-only logo processing. The file never leaves the device.
export const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const LOGO_MAX_BYTES = 5 * 1024 * 1024;
const MAX_SIDE = 480;

export class LogoError extends Error {}

/** Validates, decodes, downsizes (aspect ratio preserved) and re-encodes a logo as PNG (or JPEG for photos). */
export async function processLogo(file: File): Promise<string> {
  if (!LOGO_TYPES.includes(file.type)) throw new LogoError("Please choose a PNG, JPG or WebP image.");
  if (file.size > LOGO_MAX_BYTES) throw new LogoError("That image is larger than 5 MB. Please choose a smaller file.");
  const bitmap = await createImageBitmap(file).catch(() => { throw new LogoError("That image could not be read. Try another file."); });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale)), h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new LogoError("Your browser cannot process images.");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  const png = canvas.toDataURL("image/png");
  // PNG keeps transparency; fall back to JPEG when the PNG would be large (photos).
  const out = png.length > 600_000 ? canvas.toDataURL("image/jpeg", 0.85) : png;
  if (out.length > 1_400_000) throw new LogoError("That image is too detailed. Try a smaller or simpler logo.");
  return out;
}

/** Fit a w x h box inside maxW x maxH without distortion. */
export function fitBox(w: number, h: number, maxW: number, maxH: number) {
  const s = Math.min(maxW / w, maxH / h, 1e6);
  return { w: w * s, h: h * s };
}
