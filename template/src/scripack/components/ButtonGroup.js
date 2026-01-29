import { Component } from "./Component.js";

export class ButtonGroup extends Component {
  constructor() {
    super(document.createElement("div"));
    this.addClass("btn-group");
  }

  addButton(button) {
    this.element.appendChild(this._resolveChild(button));
  }
}
