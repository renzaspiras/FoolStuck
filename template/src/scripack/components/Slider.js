import { Component } from "./Component.js";

export class Slider extends Component {
  constructor(min = 0, max = 100, step = 1, value = 50) {
    super(document.createElement("input"));
    this.addClass("input"); 
    this.element.type = "range";
    this.element.min = min;
    this.element.max = max;
    this.element.step = step;
    this.element.value = value;
    
    // Basecoat uses --slider-value for fill effect
    this._updateStyle();
    this.element.addEventListener("input", () => this._updateStyle());
  }
  
  _updateStyle() {
      const min = parseFloat(this.element.min);
      const max = parseFloat(this.element.max);
      const val = parseFloat(this.element.value);
      const percentage = ((val - min) / (max - min)) * 100;
      this.element.style.setProperty("--slider-value", `${percentage}%`);
  }

  getValue() {
    return this.element.value;
  }
}
