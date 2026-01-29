import { Component } from "./Component.js";

export class Alert extends Component {
  constructor(title, message) {
    super(document.createElement("div"));
    this.addClass("alert");

    // Optional: Add an icon if you want to match "alert-destructive" style often seen
    // For now, simple structure:
    // .alert > h5 (title)
    // .alert > section (content)

    const titleEl = document.createElement("h5");
    titleEl.textContent = title;

    const section = document.createElement("section");
    const p = document.createElement("p");
    p.textContent = message;
    section.appendChild(p);

    this.element.append(titleEl, section);
  }

  setVariant(variant) {
    // basecoat has .alert (default) and .alert-destructive
    if (variant === "destructive") {
        this.element.classList.remove("alert");
        this.element.classList.add("alert-destructive");
    } else {
        this.element.classList.add("alert");
        this.element.classList.remove("alert-destructive");
    }
  }
}
