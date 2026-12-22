import type { BaseElement } from "./base-element.interface.js";

export interface HeadingElement extends BaseElement {
    tagName: 'h',
    level: number
}