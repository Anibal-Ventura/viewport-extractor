import type { BaseElement } from "./base-element.interface.js";
import type { ListItemElement } from "./list-item-element.interface.js";

export interface ListElement extends BaseElement {
    tagName: 'ul' | 'ol',
    item: ListItemElement[]
}