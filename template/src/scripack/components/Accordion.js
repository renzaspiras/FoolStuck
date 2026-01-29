import { Component } from "./Component.js";

export class Accordion extends Component {
  constructor() {
    super(document.createElement("div"));
    // basecoat might not have a specific .accordion class, but we can keep it as a wrapper.
    this.addClass("accordion flex flex-col gap-2");
  }

  addItem(title, content) {
    // Use native <details> and <summary> for basecoat compatibility
    const details = document.createElement("details");
    details.className = "group"; 

    const summary = document.createElement("summary");
    summary.textContent = title;
    
    const body = document.createElement("div");
    body.className = "accordion-body"; // Updated for global.css styling
    body.appendChild(this._resolveChild(content));

    details.append(summary, body);
    this.element.appendChild(details);
  }
}
