
import { encode } from "@toon-format/toon";
import { Scanner } from "./core/scanner.js";
import type { ExtractedElement } from "./types/extracted-element.interface.js";

export { Scanner };
export type { ExtractedElement };
export type * from "./types/index.js";

export type ViewportOutputFormat = "json" | "toon";

export interface ExtractViewportOptions {
  root?: HTMLElement | null;
  format?: ViewportOutputFormat;
}

export function extractViewport(
  options: ExtractViewportOptions & { format: "toon" }
): string;
export function extractViewport(
  options?: ExtractViewportOptions & { format?: "json" }
): ExtractedElement[];
export function extractViewport(
  options: ExtractViewportOptions = {}
): ExtractedElement[] | string {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return options.format === "toon" ? "" : [];
  }

  const target = options.root ?? (document.body as HTMLElement | null);
  if (!target) {
    return options.format === "toon" ? "" : [];
  }

  const scanner = new Scanner();
  const data = scanner.scan(target);

  if (options.format === "toon") {
    return encode(data);
  }

  return data;
}