import { Component } from "./Component.js";

export class Kbd extends Component {
  constructor(key) {
    super(document.createElement("kbd"));
    this.addClass("kbd");
    this.element.textContent = key;
  }
}
