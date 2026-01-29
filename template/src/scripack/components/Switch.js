import { Component } from "./Component.js";

export class Switch extends Component {
  constructor(label = "") {
    super(document.createElement("label"));
    this.addClass("switch");

    this.input = document.createElement("input");
    this.input.type = "checkbox";
    
    // The slider/track for the switch visual
    this.slider = document.createElement("span");
    this.slider.classList.add("slider");

    this.text = document.createTextNode(label);

    this.element.append(this.input, this.slider, this.text);
  }

  setChecked(checked) {
    this.input.checked = checked;
  }

  isChecked() {
    return this.input.checked;
  }
  
  func(event, callback) {
    if (event === "change") {
      this.input.addEventListener(event, callback);
    } else {
      super.func(event, callback);
    }
  }
}
