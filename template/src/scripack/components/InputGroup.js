import { Component } from "./Component.js";

export class InputGroup extends Component {
  constructor() {
    super(document.createElement("div"));
    this.addClass("input-group");
  }

  add(child) {
    this.element.appendChild(this._resolveChild(child));
  }
}
