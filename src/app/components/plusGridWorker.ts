/// <reference lib="webworker" />

import { generatePlusGridSVG } from "../plusGridSVG";
import type { PlusGridSettings } from "../plusGridSVG";

type WorkerRequest = {
  id: number;
  settings: PlusGridSettings;

  // if provided, worker will build sampleBrightness from this
  imageData?: {
    width: number;
    height: number;
    pixels: Uint8ClampedArray; // RGBA
  };
};

type WorkerResponse =
  | { id: number; ok: true; svg: string }
  | { id: number; ok: false; error: string };

self.onmessage = (evt: MessageEvent<WorkerRequest>) => {
  try {
    const { id, settings, imageData } = evt.data;

    // If image pixels are provided, build sampleBrightness INSIDE the worker.
    // This avoids sending a function across threads (not possible),
    // and avoids recaching pixels for every slider change.
    const sampleBrightness =
      imageData
        ? (x: number, y: number) => {
            const w = imageData.width;
            const h = imageData.height;
            const pixels = imageData.pixels;

            const ix = Math.max(0, Math.min(w - 1, Math.floor(x)));
            const iy = Math.max(0, Math.min(h - 1, Math.floor(y)));
            const idx = (iy * w + ix) * 4;

            const r = pixels[idx];
            const g = pixels[idx + 1];
            const b = pixels[idx + 2];

            return 0.299 * r + 0.587 * g + 0.114 * b;
          }
        : undefined;

    const svg = generatePlusGridSVG({
      ...settings,
      sampleBrightness,
    });

    const msg: WorkerResponse = { id, ok: true, svg };
    (self as unknown as DedicatedWorkerGlobalScope).postMessage(msg);
  } catch (err) {
    const msg: WorkerResponse = {
      id: evt.data?.id ?? -1,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
    (self as unknown as DedicatedWorkerGlobalScope).postMessage(msg);
  }
};