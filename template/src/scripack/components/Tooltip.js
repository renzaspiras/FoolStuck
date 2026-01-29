import { Component } from "./Component.js";

export class Tooltip extends Component {
  constructor(triggerComponent, text) {
    // basecoat uses [data-tooltip="text"] on the element itself.
    // We wrap the trigger in a span that has the tooltip data.
    super(document.createElement("span"));
    // this.addClass("tooltip-wrapper"); // Not needed if CSS handles [data-tooltip]
    this.element.setAttribute("data-tooltip", text);
    this.element.style.display = "inline-block"; // Ensure it wraps correctly

    this.trigger = this._resolveChild(triggerComponent);
    this.element.appendChild(this.trigger);
  }
}
