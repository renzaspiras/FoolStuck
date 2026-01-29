import { Component } from "./Component.js";

export class Dialog extends Component {
  constructor(title = "") {
    super(document.createElement("dialog"));
    this.addClass("dialog");

    // Wrapper for basecoat styling (it expects .dialog > * to be the modal box)
    this.wrapper = document.createElement("div");
    
    this.header = document.createElement("header");
    // Basecoat might target header directly, but let's stick to standard structure
    // If basecoat.css has .dialog > * > header, this works.
    
    const h2 = document.createElement("h2");
    h2.textContent = title;
    this.header.appendChild(h2);

    this.body = document.createElement("section");

    this.footer = document.createElement("footer");

    this.wrapper.append(this.header, this.body, this.footer);
    this.element.appendChild(this.wrapper);
  }

  show() {
    this.element.showModal();
  }

  close() {
    this.element.close();
  }

  addContent(child) {
    this.body.appendChild(this._resolveChild(child));
  }

  addFooter(child) {
    this.footer.appendChild(this._resolveChild(child));
  }
}
