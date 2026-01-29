import { Component } from "./Component.js";

export class Field extends Component {
  constructor(label, inputComponent, helperText = "") {
    super(document.createElement("div"));
    this.addClass("field");

    const labelEl = document.createElement("label");
    labelEl.className = "field-label";
    labelEl.textContent = label;
    
    const inputEl = this._resolveChild(inputComponent);

    this.element.append(labelEl, inputEl);

    if (helperText) {
      const helpEl = document.createElement("span");
      helpEl.className = "field-helper";
      helpEl.textContent = helperText;
      this.element.appendChild(helpEl);
    }
  }
}
