import { render as renderer } from "../../lib.js"

const root = document.querySelector("main");

export function render(temp){
    renderer(temp, root)
}