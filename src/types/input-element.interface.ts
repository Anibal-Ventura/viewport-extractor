import type { BaseElement } from "./base-element.interface.js";

export interface InputElement extends BaseElement {
    tagName: 'input',
    type?: string,
    placeholder?: string
}