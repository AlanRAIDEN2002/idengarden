export function replaceMainGalleryImage(
  prevGallery: string[],
  previousMain: string,
  nextMain: string
): string[] {
  const cleaned = prevGallery.filter((src) => {
    if (!src || src === nextMain) return false;
    if (previousMain && src === previousMain && prevGallery[0] === previousMain) return false;
    return true;
  });
  return [nextMain, ...cleaned];
}

function drawResizedJpeg(
  img: HTMLImageElement,
  maxDimension: number,
  quality: number
): string | null {
  const srcWidth = img.naturalWidth || img.width || 1;
  const srcHeight = img.naturalHeight || img.height || 1;
  const scale = Math.min(1, maxDimension / Math.max(srcWidth, srcHeight));
  const width = Math.max(1, Math.round(srcWidth * scale));
  const height = Math.max(1, Math.round(srcHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Fill warm ivory backdrop in case the uploaded PNG has transparency
  ctx.fillStyle = '#F5F1E9';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  try {
    return canvas.toDataURL('image/jpeg', quality);
  } catch {
    return null;
  }
}

/**
 * Reads an uploaded image file and produces a compact browser-persistent JPEG data URL
 * so custom uploads fit comfortably inside localStorage across reloads.
 */
export function optimizeUploadedImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (JPG, PNG, or WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawUrl) {
        reject(new Error('The selected image file appears to be empty.'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        // Step down dimensions/quality until payload is comfortably under ~220 KB
        const passes: Array<[number, number]> = [
          [960, 0.78],
          [820, 0.7],
          [680, 0.62],
          [560, 0.56],
        ];
        let best: string | null = null;
        for (const [maxDim, quality] of passes) {
          const encoded = drawResizedJpeg(img, maxDim, quality);
          if (encoded) {
            best = encoded;
            if (encoded.length <= 220_000) {
              resolve(encoded);
              return;
            }
          }
        }
        if (best) {
          resolve(best);
          return;
        }
        if (rawUrl.length <= 450_000) {
          resolve(rawUrl);
          return;
        }
        reject(
          new Error('This image is too large to save in browser storage. Please choose a smaller JPG or PNG.')
        );
      };
      img.onerror = () => {
        reject(
          new Error(
            'Your browser could not decode this image format. Please upload a JPG, PNG, or WebP photo.'
          )
        );
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}
