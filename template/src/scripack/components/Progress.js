import { Component } from "./Component.js";

export class Progress extends Component {
  constructor(value = 0, max = 100) {
    super(document.createElement("progress"));
    // basecoat targets progress directly, no specific class needed usually,
    // but adding .progress won't hurt if we want to add custom styles later.
    // However, basecoat.css didn't show a .progress class, only progress element selector.
    // So we can remove the class add or leave it.
    // this.addClass("progress"); 
    this.element.max = max;
    this.element.value = value;
  }

  setValue(value) {
    this.element.value = value;
  }
}
