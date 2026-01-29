import { Component } from "./Component.js";

export class RadioGroup extends Component {
  constructor(name) {
    super(document.createElement("div"));
    this.addClass("radio-group flex flex-col gap-2"); // Add some default spacing
    this.name = name;
  }

  addOption(label, value) {
    const wrapper = document.createElement("label");
    wrapper.className = "flex items-center gap-2";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = this.name;
    input.value = value;
    // basecoat uses .input[type="radio"] or just input[type="radio"] inside .field
    // Let's add .input class to be safe as per basecoat CSS
    input.classList.add("input"); 

    const text = document.createTextNode(label);

    wrapper.append(input, text);
    this.element.appendChild(wrapper);
  }

  getValue() {
    const checked = this.element.querySelector('input:checked');
    return checked ? checked.value : null;
  }
}
