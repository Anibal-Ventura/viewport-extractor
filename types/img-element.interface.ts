import type { BaseElement } from "./base-element.interface.js";

export interface ImgElement extends BaseElement{
    tagName: 'img',
    src: string,
    alt: string
}