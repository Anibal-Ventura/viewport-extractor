import type { BaseElement } from "./base-element.interface.js";
import type { ExtractedElement } from "./extracted-element.interface.js";

export interface AnchorElement extends BaseElement {
    tagName: 'a',
    href?: string,
}