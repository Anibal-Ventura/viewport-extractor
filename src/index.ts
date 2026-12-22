import { Scanner } from "./core/scanner.js";

const root = document.querySelector('body') as HTMLElement;

const scanner = new Scanner();

const result = scanner.scan(root);

console.log(result);