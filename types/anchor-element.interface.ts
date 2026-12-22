import type { ExtractedElement } from "./extracted-element.interface.js";

export interface AnchorElement {
    tagName: 'a',
    href?: string,
    children?: ExtractedElement 
}