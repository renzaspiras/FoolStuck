import { Component } from "./Component.js";

export class Input extends Component {
  constructor(placeholder) {
    super(document.createElement("input"));
    this.element.type = "text";
    this.addClass("input");
    this.element.placeholder = placeholder;
  }

  setPlaceholder(placeholder) {
    this.element.placeholder = placeholder;
  }

  setType(type) {
    this.element.type = type;
  }

  setValidity(validity) {
    this.element.ariaInvalid = !validity;
  }

  setDisabled(disabled) {
    this.element.disabled = disabled;
  }



  getValue() {
    return this.element.value;
  }
}
