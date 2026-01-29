import { Component } from "./Component.js";

export class Toast extends Component {
  constructor(message, duration = 3000) {
    super(document.createElement("div"));
    this.addClass("toast");
    this.element.setAttribute("aria-hidden", "true"); // Start hidden
    this.duration = duration;

    // Structure based on basecoat.css
    // .toast > .toast-content > section > h2/p
    const content = document.createElement("div");
    content.className = "toast-content";

    const section = document.createElement("section");
    const p = document.createElement("p");
    p.textContent = message;
    section.appendChild(p);

    const footer = document.createElement("footer");
    // Optional: Add close button or actions here if needed

    content.append(section, footer);
    this.element.appendChild(content);
    
    // Ensure container exists
    let container = document.querySelector(".toaster");
    if (!container) {
      container = document.createElement("div");
      container.className = "toaster";
      // data-align defaults to bottom-right or similar based on CSS, 
      // can set data-align="end" or "center" if desired.
      document.body.appendChild(container);
    }
    this.container = container;
  }

  show() {
    this.container.appendChild(this.element);
    
    // Animate in
    // basecoat uses aria-hidden="false" to show
    requestAnimationFrame(() => {
        this.element.removeAttribute("aria-hidden");
    });

    setTimeout(() => {
      this.dismiss();
    }, this.duration);
  }

  dismiss() {
    this.element.setAttribute("aria-hidden", "true");
    // Wait for transition (0.3s in CSS)
    setTimeout(() => {
      this.element.remove();
      // Remove container if empty? Optional.
      if (this.container.childNodes.length === 0) {
          this.container.remove();
      }
    }, 300);
  }
}
