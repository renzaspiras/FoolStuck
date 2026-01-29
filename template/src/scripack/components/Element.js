import { Component } from "./Component.js";

export class Element extends Component {
  constructor(tag = "div") {
    super(document.createElement(tag));
  }

  setText(text) {
    this.element.textContent = text;
    return this;
  }

  setHTML(html) {
    this.element.innerHTML = html;
    return this;
  }

  add(child) {
    this.element.appendChild(this._resolveChild(child));
    return this;
  }
}
