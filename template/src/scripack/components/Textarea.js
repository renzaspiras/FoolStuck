import { Component } from "./Component.js";

export class Textarea extends Component {
  constructor(placeholder = "") {
    super(document.createElement("textarea"));
    this.addClass("textarea");
    this.element.placeholder = placeholder;
  }

  setValue(value) {
    this.element.value = value;
  }

  getValue() {
    return this.element.value;
  }
}
