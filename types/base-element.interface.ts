import type { ExtractedElement } from "./extracted-element.interface.js";

export interface BaseElement {
    tagName: string, 
    id?: string,
    text?: string[],
    children?: ExtractedElement[]
}