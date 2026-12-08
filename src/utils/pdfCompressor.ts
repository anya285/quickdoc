import { PDFDocument } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface CompressionProgress {
  percent: number;
  stage: string;
}

export interface CompressionResult {
  blob: Blob;
  originalSize: number;
  compressedSize: number;
  pageCount: number;
  hitTarget: boolean;
  alreadyUnderTarget: boolean;
  usedGrayscale: boolean;
}

interface RenderedPage {
  canvas: HTMLCanvasElement;
  widthPt: number;
  heightPt: number;
}

function toPdfBlob(bytes: Uint8Array): Blob {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return new Blob([copy], { type: 'application/pdf' });
}

function canvasToJpegBytes(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to encode PDF page image.'));
          return;
        }
        blob
          .arrayBuffer()
          .then((buf) => resolve(new Uint8Array(buf)))
          .catch(reject);
      },
      'image/jpeg',
      quality
    );
  });
}

function applyGrayscale(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
    data[i] = lum;
    data[i + 1] = lum;
    data[i + 2] = lum;
  }
  ctx.putImageData(imgData, 0, 0);
}

async function buildPdfFromPages(
  pages: RenderedPage[],
  jpegQuality: number
): Promise<Uint8Array> {
  const outDoc = await PDFDocument.create();
  outDoc.setProducer('QuickDoc Browser PDF Compressor');
  outDoc.setCreator('QuickDoc');

  for (const page of pages) {
    const jpegBytes = await canvasToJpegBytes(page.canvas, jpegQuality);
    const embedded = await outDoc.embedJpg(jpegBytes);
    const pdfPage = outDoc.addPage([page.widthPt, page.heightPt]);
    pdfPage.drawImage(embedded, {
      x: 0,
      y: 0,
      width: page.widthPt,
      height: page.heightPt,
    });
  }

  return outDoc.save({ useObjectStreams: true });
}

async function renderAllPages(
  pdfDoc: pdfjsLib.PDFDocumentProxy,
  scale: number,
  grayscale: boolean
): Promise<RenderedPage[]> {
  const rendered: RenderedPage[] = [];
  for (let i = 1; i <= pdfDoc.numPages; i++) {
    const page = await pdfDoc.getPage(i);
    const baseViewport = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      throw new Error('Could not initialize canvas context for PDF rendering.');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport }).promise;

    if (grayscale) {
      applyGrayscale(canvas);
    }

    rendered.push({
      canvas,
      widthPt: baseViewport.width,
      heightPt: baseViewport.height,
    });
  }
  return rendered;
}

export interface PdfInspection {
  pageCount: number;
  thumbnailUrl: string;
}

export async function inspectPdfFile(file: File): Promise<PdfInspection> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: buffer.slice(0) });
  const pdfDoc = await loadingTask.promise;
  const pageCount = pdfDoc.numPages;

  let thumbnailUrl = '';
  try {
    const firstPage = await pdfDoc.getPage(1);
    const baseVp = firstPage.getViewport({ scale: 1 });
    const thumbScale = Math.min(0.45, 140 / Math.max(1, baseVp.width));
    const viewport = firstPage.getViewport({ scale: thumbScale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext('2d', { alpha: false });
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await firstPage.render({ canvasContext: ctx, viewport }).promise;
      thumbnailUrl = canvas.toDataURL('image/jpeg', 0.78);
    }
  } finally {
    await pdfDoc.destroy();
  }

  return { pageCount, thumbnailUrl };
}

export async function compressPdfToTarget(
  file: File,
  targetKb: number,
  options: {
    grayscale?: boolean;
    onProgress?: (progress: CompressionProgress) => void;
  } = {}
): Promise<CompressionResult> {
  const { grayscale = false, onProgress } = options;
  const targetBytes = Math.floor(targetKb * 1024 * 0.985); // small safety margin under target KB
  const originalBuffer = await file.arrayBuffer();
  const originalSize = originalBuffer.byteLength;

  onProgress?.({ percent: 8, stage: 'Inspecting PDF structure...' });

  // Step 1: Try lossless structural optimization with pdf-lib
  let losslessBytes: Uint8Array | null = null;
  let pageCount = 1;

  try {
    const srcDoc = await PDFDocument.load(originalBuffer, { ignoreEncryption: true });
    pageCount = srcDoc.getPageCount();
    srcDoc.setTitle('');
    srcDoc.setAuthor('');
    srcDoc.setSubject('');
    srcDoc.setKeywords([]);
    srcDoc.setProducer('QuickDoc');
    srcDoc.setCreator('QuickDoc');
    losslessBytes = await srcDoc.save({ useObjectStreams: true });
  } catch {
    // Some PDFs with exotic xref tables fail pdf-lib load; fall through to pdf.js rasterization
  }

  if (originalSize <= targetKb * 1024) {
    const best =
      losslessBytes && losslessBytes.byteLength < originalSize
        ? losslessBytes
        : new Uint8Array(originalBuffer);
    onProgress?.({ percent: 100, stage: 'Already under target size!' });
    return {
      blob: toPdfBlob(best),
      originalSize,
      compressedSize: best.byteLength,
      pageCount,
      hitTarget: true,
      alreadyUnderTarget: true,
      usedGrayscale: false,
    };
  }

  if (losslessBytes && losslessBytes.byteLength <= targetBytes) {
    onProgress?.({ percent: 100, stage: 'Optimized without quality loss!' });
    return {
      blob: toPdfBlob(losslessBytes),
      originalSize,
      compressedSize: losslessBytes.byteLength,
      pageCount,
      hitTarget: true,
      alreadyUnderTarget: false,
      usedGrayscale: false,
    };
  }

  // Step 2: Load with PDF.js for adaptive page re-encoding
  onProgress?.({ percent: 16, stage: 'Loading pages in browser...' });
  const loadingTask = pdfjsLib.getDocument({ data: originalBuffer.slice(0) });
  const pdfDoc = await loadingTask.promise;
  pageCount = pdfDoc.numPages;

  // Choose scale tiers based on KB budget per page
  const kbPerPage = targetKb / Math.max(1, pageCount);
  const allScales = [1.6, 1.3, 1.05, 0.85, 0.68, 0.54, 0.42];
  let startIdx = 0;
  if (kbPerPage < 45) startIdx = 3;
  else if (kbPerPage < 90) startIdx = 2;
  else if (kbPerPage < 180) startIdx = 1;

  const scalesToTry = allScales.slice(startIdx);

  let bestUnderTarget: Uint8Array | null = null;
  let smallestOverall: Uint8Array | null = losslessBytes;

  for (let sIdx = 0; sIdx < scalesToTry.length; sIdx++) {
    const scale = scalesToTry[sIdx];
    const progressBase = 20 + Math.round((sIdx / scalesToTry.length) * 72);
    onProgress?.({
      percent: progressBase,
      stage: `Rendering ${pageCount} ${pageCount === 1 ? 'page' : 'pages'} (${Math.round(
        scale * 72
      )} DPI)...`,
    });

    const pages = await renderAllPages(pdfDoc, scale, grayscale);

    // Quick check at min quality to see if this scale can even fit the target
    const minQ = 0.24;
    const maxQ = 0.86;

    const minAttempt = await buildPdfFromPages(pages, minQ);
    if (!smallestOverall || minAttempt.byteLength < smallestOverall.byteLength) {
      smallestOverall = minAttempt;
    }

    if (minAttempt.byteLength > targetBytes) {
      // Even lowest quality at this DPI is too large — move down to next scale tier
      continue;
    }

    // This scale fits! Binary search for highest quality that still fits under targetBytes
    bestUnderTarget = minAttempt;
    let low = minQ;
    let high = maxQ;

    onProgress?.({
      percent: Math.min(95, progressBase + 12),
      stage: `Tuning quality to fit under ${targetKb} KB...`,
    });

    for (let iter = 0; iter < 5; iter++) {
      const mid = (low + high) / 2;
      const attempt = await buildPdfFromPages(pages, mid);

      if (attempt.byteLength <= targetBytes) {
        bestUnderTarget = attempt;
        low = mid;
      } else {
        high = mid;
      }
    }

    // Found the highest-DPI, highest-quality PDF under targetBytes!
    break;
  }

  await pdfDoc.destroy();

  const finalBytes = bestUnderTarget ?? smallestOverall ?? new Uint8Array(originalBuffer);
  const hitTarget = finalBytes.byteLength <= targetKb * 1024;

  onProgress?.({
    percent: 100,
    stage: hitTarget ? 'Compression complete!' : 'Compressed to smallest readable size.',
  });

  return {
    blob: toPdfBlob(finalBytes),
    originalSize,
    compressedSize: finalBytes.byteLength,
    pageCount,
    hitTarget,
    alreadyUnderTarget: false,
    usedGrayscale: grayscale,
  };
}
