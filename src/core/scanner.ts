import type { AnchorElement } from "../types/anchor-element.interface.js";
import type { ExtractedElement } from "../types/extracted-element.interface.js";
import { ElementBuilder } from "./elementBuilder.js";
import { ignoredTags } from "./ignoredTags.js";

export class Scanner {
    
  scan(root: HTMLElement) {
    if(!root)
      return [];
    
    const traverse = (element: HTMLElement): ExtractedElement | null => {
      if(ignoredTags.includes(element.localName))
          return null;

      const children = Array.from(element.children)
        .map((e) => traverse(e as HTMLElement))
        .filter((child): child is ExtractedElement => child !== null)

      const text = Array.from(element.childNodes)
          .filter(node => node.nodeType === Node.TEXT_NODE)
          .map(node => node.textContent?.trim() ?? "")
          .filter(text => text.length > 0);

      return ElementBuilder.create(element, children, text);
      
    }

    const result = traverse(root);

    return result ? [result] : [];
  }

}