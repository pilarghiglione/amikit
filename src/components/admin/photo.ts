import { PHOTO_MAX_CHARS } from '../../domain';

const MAX_SIDE = 480;

function load(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('No pudimos leer esa imagen. Probá con un JPG o PNG.'));
    };
    img.src = url;
  });
}

/**
 * Shrinks a chosen image into a small JPEG data URL so it fits in localStorage.
 * Tries smaller sizes until it is under the cap; rejects with a Spanish message.
 */
export async function fileToDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Elegí un archivo de imagen.');
  const img = await load(file);
  for (const [side, quality] of [
    [MAX_SIDE, 0.8],
    [320, 0.7],
    [200, 0.6],
  ] as const) {
    const scale = Math.min(1, side / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Tu navegador no pudo procesar la imagen.');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL('image/jpeg', quality);
    if (url.length <= PHOTO_MAX_CHARS) return url;
  }
  throw new Error('La foto es demasiado pesada para guardarla en este dispositivo. Elegí una más chica.');
}
