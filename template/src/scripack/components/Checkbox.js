import { Component } from "./Component.js";

export class Checkbox extends Component {
  constructor(label = "") {
    super(document.createElement("label"));
    this.addClass("flex items-center gap-2"); // wrapper

    this.input = document.createElement("input");
    this.input.type = "checkbox";
    // basecoat uses .input[type="checkbox"] or input[type="checkbox"]
    this.input.classList.add("input");

    this.text = document.createTextNode(label);

    this.element.append(this.input, this.text);
  }

  setChecked(checked) {
    this.input.checked = checked;
  }

  isChecked() {
    return this.input.checked;
  }

  // Override func to listen to input change if needed, or bubble up
  func(event, callback) {
    if (event === "change") {
      this.input.addEventListener(event, callback);
    } else {
      super.func(event, callback);
    }
  }
}
