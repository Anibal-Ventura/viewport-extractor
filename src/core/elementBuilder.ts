import type { AnchorElement } from "../types/anchor-element.interface.js";
import type { ExtractedElement } from "../types/extracted-element.interface.js";
import type { Form } from "../types/form-element.interface.js";
import type { ImgElement } from "../types/img-element.interface.js";
import type { InputElement } from "../types/input-element.interface.js";

export class ElementBuilder {
  constructor () {}

  static create(element: HTMLElement, children: ExtractedElement[], text: string[]) {
    const tagName = element.localName;
    switch(tagName) {
      case 'a': {
        const anchor: AnchorElement = {
          tagName: "a",
          text,
          href: (element as HTMLAnchorElement).href,
          ...children
        };
        return anchor;
      }

      case 'form': {
        const form: Form = {
          tagName: 'form',
          action: (element as HTMLFormElement).action,
          method: (element as HTMLFormElement).method === 'post' ? 'post' : 'get',
          children: [...children]
          
        }
        return form;
      }
      case 'img': {
        const img: ImgElement = {
          tagName: 'img',
          src: (element as HTMLImageElement).src,
          alt: (element as HTMLImageElement).alt,
        }
        return img;
      }
      case 'input': {
        const input = element as HTMLInputElement;
        return {
          tagName: 'input',
          type: input.type,
          placeholder: input.placeholder
        } as InputElement;
      }
      

      default:
        return {
          tagName: element.localName,
          text,
          ...( children.length > 0 ? { children }: {})
        };
      }
  }
}