import { Component } from "./Component.js";

export class Button extends Component {
  constructor(text) {
    super(document.createElement("button"));
    this.element.textContent = text;
    this.addClass("btn");
  }

  setVariant(variant) {
    this.element.classList.remove("btn");
    this.element.classList.add(`btn-${variant}`);
  }

  setSize(size) {
    this.element.classList.remove("btn-sm", "btn-md", "btn-lg");
    this.element.classList.add(`btn-${size}`);
  }


}
