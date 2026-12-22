import type { BaseElement } from "./base-element.interface.js";


export interface Form extends BaseElement {
    tagName: 'form',
    action: string,
    method: 'post' | 'get'
}