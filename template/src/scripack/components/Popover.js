import { Component } from "./Component.js";

export class Popover extends Component {
  constructor(triggerComponent, contentComponent) {
    super(document.createElement("div"));
    this.addClass("popover"); // basecoat .popover wrapper
    this.element.style.position = "relative";
    this.element.style.display = "inline-block";

    // Trigger
    this.trigger = this._resolveChild(triggerComponent);
    
    // Content Container [data-popover]
    this.content = document.createElement("div");
    this.content.setAttribute("data-popover", "");
    // Default styles for popover visibility usually handled by basecoat + popover API,
    // but without full popover API support we manually toggle display
    this.content.style.display = "none"; 
    this.content.style.position = "absolute";
    this.content.style.zIndex = "50";
    
    this.content.appendChild(this._resolveChild(contentComponent));

    // Toggle logic
    this.trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isVisible = this.content.style.display === "block";
      this.content.style.display = isVisible ? "none" : "block";
    });

    // Close on click outside
    document.addEventListener("click", (e) => {
      if (!this.element.contains(e.target)) {
        this.close();
      }
    });

    this.element.append(this.trigger, this.content);
  }

  close() {
      this.content.style.display = "none";
  }
}
