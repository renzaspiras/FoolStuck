import { Component } from "./Component.js";

export class Breadcrumb extends Component {
  constructor() {
    super(document.createElement("nav"));
    this.addClass("breadcrumb");
    this.element.setAttribute("aria-label", "Breadcrumb");
    
    this.list = document.createElement("ol");
    this.list.className = "breadcrumb-list";
    this.element.appendChild(this.list);
    
    this.items = [];
  }

  addItem(text, href = null) {
    // If not first item, add separator
    if (this.items.length > 0) {
        const separator = document.createElement("li");
        separator.className = "breadcrumb-separator";
        separator.setAttribute("aria-hidden", "true");
        // SVG Chevron Right
        separator.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
        this.list.appendChild(separator);
    }

    const li = document.createElement("li");
    li.classList.add("breadcrumb-item");

    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.className = "breadcrumb-link";
      a.textContent = text;
      li.appendChild(a);
    } else {
      const span = document.createElement("span");
      span.className = "breadcrumb-page";
      span.textContent = text;
      span.setAttribute("aria-current", "page");
      li.appendChild(span);
    }

    this.list.appendChild(li);
    this.items.push(li);
  }
}
