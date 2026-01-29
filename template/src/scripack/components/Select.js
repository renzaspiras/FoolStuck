import { Component } from "./Component.js";

export class Select extends Component {
  constructor(options = []) {
    super(document.createElement("select"));
    this.addClass("select");

    options.forEach(opt => this.addOption(opt.label, opt.value));
  }

  addOption(label, value) {
    const option = document.createElement("option");
    option.textContent = label;
    option.value = value;
    this.element.appendChild(option);
  }

  getValue() {
    return this.element.value;
  }
}
