import { Component } from "./Component.js";

export class Label extends Component {
  constructor(text) {
    super(document.createElement("label"));
    this.addClass("label");
    this.element.textContent = text;
  }

  setFor(id) {
    this.element.htmlFor = id;
  }
}
