import { Component } from "./Component.js";

export class Item extends Component {
  constructor(content) {
    super(document.createElement("div"));
    this.addClass("item");
    this.element.appendChild(this._resolveChild(content));
  }
}
