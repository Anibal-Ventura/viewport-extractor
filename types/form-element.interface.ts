import type { BaseElement } from "./base-element.interface.js";


export interface Form extends BaseElement {
    tagName: 'table',
    action: string,
    method: 'POST' | 'GET'
}