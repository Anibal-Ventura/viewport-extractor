import type { AnchorElement } from "./anchor-element.interface.js";
import type { DivElement } from "./div-element.interface.js";
import type { Form } from "./form-element.interface.js";
import type { HeadingElement } from "./heading-element.interface.js";
import type { ImgElement } from "./img-element.interface.js";
import type { InputElement } from "./input-element.interface.js";
import type { ListElement } from "./list-element.interface.js";
import type { ListItemElement } from "./list-item-element.interface.js";
import type { ParagraphElement } from "./paragraph-element.interface.js";
import type { SpanElement } from "./span-element.interface.js";
import type { UnknowElement } from "./unknow-element.interface.js";

export type ExtractedElement =
    | AnchorElement
    | DivElement
    | Form
    | HeadingElement
    | ImgElement
    | InputElement
    | ListElement
    | ListItemElement
    | ParagraphElement
    | SpanElement
    | UnknowElement