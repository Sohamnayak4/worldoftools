import { EngineCancelled, EngineError } from "./runner";
import { pageFileName, parsePageList } from "./pages";
import type { EngineResult } from "./types";

// PDF to JPG. PDF.js reads the file in its own worker, and each page is
// drawn on a canvas here, one at a time, with a pause between pages so the
// page stays responsive. PDF.js draws to an on-page canvas, so this part
// cannot run inside our own worker.

const MAX_PAGES = 100;
const MAX_PIXELS = 16_000_000;

export function pdfToJpg(
  file: File,
  settings: Record<string, string>,
  signal: AbortSignal,
  onProgress: (value: number, note?: string) => void,
): Promise<EngineResult> {
  return pdfToImages(file, settings, signal, onProgress, "jpg");
}

export function pdfToPng(
  file: File,
  settings: Record<string, string>,
  signal: AbortSignal,
  onProgress: (value: number, note?: string) => void,
): Promise<EngineResult> {
  return pdfToImages(file, settings, signal, onProgress, "png");
}

async function openPdf(file: File) {
  // This module also starts the PDF.js worker. It is loaded only now.
  const pdfjs = await import("pdfjs-dist/webpack.mjs");
  const data = new Uint8Array(await file.arrayBuffer());
  const task = pdfjs.getDocument({ data });
  try {
    return { task, pdf: await task.promise };
  } catch (error) {
    await task.destroy();
    const name = error instanceof Error ? error.name : "";
    if (name === "PasswordException") {
      throw new EngineError(
        "This PDF is protected with a password.",
        "Remove the password in your PDF app, save a copy, then try again.",
      );
    }
    throw new EngineError(
      "This file could not be read as a PDF.",
      "It may be damaged. Open it in a PDF app, save a new copy, and try that.",
    );
  }
}

type PdfPage = Awaited<ReturnType<Awaited<ReturnType<typeof openPdf>>["pdf"]["getPage"]>>;

// Draws one page on a canvas at `dpi`, kept under the pixel cap, and
// returns it encoded. The canvas is freed straight after.
async function drawPage(
  page: PdfPage,
  dpi: number,
  type: "image/jpeg" | "image/png",
  quality: number,
): Promise<{ blob: Blob; shrunk: boolean }> {
  let scale = dpi / 72;
  let viewport = page.getViewport({ scale });
  const pixels = viewport.width * viewport.height;
  let shrunk = false;
  if (pixels > MAX_PIXELS) {
    scale *= Math.sqrt(MAX_PIXELS / pixels);
    viewport = page.getViewport({ scale });
    shrunk = true;
  }
  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);
  // "print" draws the page as it would print, and does not wait for
  // animation frames, so the work keeps going in a background tab.
  await page.render({ canvas, viewport, intent: "print", background: "#ffffff" }).promise;
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
  page.cleanup();
  canvas.width = 0;
  canvas.height = 0;
  if (!blob) {
    throw new EngineError("A page could not be saved as a picture.", "Try a lower resolution.");
  }
  return { blob, shrunk };
}

async function pdfToImages(
  file: File,
  settings: Record<string, string>,
  signal: AbortSignal,
  onProgress: (value: number, note?: string) => void,
  format: "jpg" | "png",
): Promise<EngineResult> {
  onProgress(0.02, "Loading the PDF reader");
  const { task, pdf } = await openPdf(file);

  try {
    const count = pdf.numPages;
    let pages: number[];
    const typed = (settings.pages ?? "").trim();
    if (typed === "") {
      pages = Array.from({ length: count }, (_, index) => index + 1);
    } else {
      const list = parsePageList(typed, count);
      if (!list.ok) throw new EngineError(list.message, "Fix the pages field and try again.");
      pages = list.pages;
    }
    if (pages.length > MAX_PAGES) {
      throw new EngineError(
        `That is ${pages.length} pages. Up to ${MAX_PAGES} can be converted at once.`,
        `Type a range in the Pages field, like 1-${MAX_PAGES}, and do the rest after.`,
      );
    }

    const dpi = Number(settings.dpi ?? 150);
    const outputs: { name: string; data: Uint8Array }[] = [];
    let shrunk = false;
    let single: Blob | null = null;

    for (let index = 0; index < pages.length; index++) {
      if (signal.aborted) throw new EngineCancelled();
      const number = pages[index];
      onProgress(index / pages.length, `Page ${index + 1} of ${pages.length}`);

      const page = await pdf.getPage(number);
      const drawn = await drawPage(page, dpi, format === "png" ? "image/png" : "image/jpeg", 0.9);
      if (drawn.shrunk) shrunk = true;
      const blob = drawn.blob;
      if (pages.length === 1) single = blob;
      else outputs.push({ name: pageFileName(number, format), data: new Uint8Array(await blob.arrayBuffer()) });

      // Give the page a moment to respond between pages.
      await new Promise((resolve) => setTimeout(resolve, 0));
    }

    const base = file.name.replace(/\.[^.]+$/, "") || "document";
    const details = [
      pages.length === 1
        ? `Page ${pages[0]} at ${dpi} DPI.`
        : `${pages.length} pages at ${dpi} DPI, in one ZIP file.`,
    ];
    if (shrunk) details.push("Some pages were reduced to stay under about 16 million pixels.");

    if (single) {
      return {
        blob: single,
        fileName: count === 1 ? `${base}.${format}` : `${base}-page-${pages[0]}.${format}`,
        details,
      };
    }
    const { zipStore } = await import("./pack");
    return {
      blob: new Blob([zipStore(outputs)], { type: "application/zip" }),
      fileName: `${base}-${format}.zip`,
      details,
    };
  } finally {
    // Ends the document and frees its memory in the PDF.js worker.
    await task.destroy();
  }
}

// ---- Compress PDF ----

// Each level is a resolution and a JPEG quality. Lower means smaller.
const COMPRESS_LEVELS: Record<string, { dpi: number; quality: number }> = {
  strong: { dpi: 72, quality: 0.5 },
  medium: { dpi: 110, quality: 0.6 },
  light: { dpi: 150, quality: 0.75 },
};
const MAX_COMPRESS_PAGES = 300;

// Makes a PDF smaller by drawing every page as a JPEG picture and building
// a new PDF from them, page sizes kept. Works best on scans and photos.
// Text becomes part of the picture, which the page says up front.
export async function compressPdf(
  file: File,
  settings: Record<string, string>,
  signal: AbortSignal,
  onProgress: (value: number, note?: string) => void,
): Promise<EngineResult> {
  onProgress(0.02, "Loading the PDF reader");
  const level = COMPRESS_LEVELS[settings.level ?? "medium"] ?? COMPRESS_LEVELS.medium;
  const { task, pdf } = await openPdf(file);
  try {
    const count = pdf.numPages;
    if (count > MAX_COMPRESS_PAGES) {
      throw new EngineError(
        `This PDF has ${count} pages. Up to ${MAX_COMPRESS_PAGES} can be compressed at once.`,
        "Split it into parts with the split PDF tool, compress each part, then merge them.",
      );
    }
    const { PDFDocument } = await import("@cantoo/pdf-lib");
    const out = await PDFDocument.create();
    for (let number = 1; number <= count; number++) {
      if (signal.aborted) throw new EngineCancelled();
      onProgress((number - 1) / count, `Page ${number} of ${count}`);
      const page = await pdf.getPage(number);
      // Size in points, with the page's own rotation applied.
      const size = page.getViewport({ scale: 1 });
      const { blob } = await drawPage(page, level.dpi, "image/jpeg", level.quality);
      const image = await out.embedJpg(new Uint8Array(await blob.arrayBuffer()));
      const target = out.addPage([size.width, size.height]);
      target.drawImage(image, { x: 0, y: 0, width: size.width, height: size.height });
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
    onProgress(0.97, "Writing the PDF");
    const bytes = await out.save();
    const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
    if (blob.size >= file.size) {
      throw new EngineError(
        "This PDF did not get smaller.",
        "It is probably mostly text, which is already compact. Keep the original, or press Start over and pick the Strong level.",
      );
    }
    const saved = Math.round((1 - blob.size / file.size) * 100);
    const base = file.name.replace(/\.[^.]+$/, "") || "document";
    return {
      blob,
      fileName: `${base}-compressed.pdf`,
      details: [
        `${count} ${count === 1 ? "page" : "pages"} saved as pictures at ${level.dpi} DPI, JPEG quality ${Math.round(level.quality * 100)}.`,
        `${saved} percent smaller than the original.`,
        "Text in the result is part of the picture, so it can no longer be selected or searched.",
      ],
    };
  } finally {
    await task.destroy();
  }
}
