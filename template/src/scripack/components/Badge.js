import { Component } from "./Component.js";

export class Badge extends Component {
  constructor(text) {
    super(document.createElement("span"));
    this.addClass("badge");
    this.element.textContent = text;
  }

  setVariant(variant) {
    this.element.classList.add(`badge-${variant}`);
  }
}
