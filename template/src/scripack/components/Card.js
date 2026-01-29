import { Component } from "./Component.js";

export class Card extends Component {
  constructor() {
    super(document.createElement("div"));
    this.addClass("card");

    // structure
    this.header = document.createElement("header");
    this.body = document.createElement("section");
    this.footer = document.createElement("footer");

    this.element.append(this.header, this.body, this.footer);

    // logical children
    this.headerChildren = [];
    this.bodyChildren = [];
    this.footerChildren = [];
  }

  addHeader(child) {
    this.headerChildren.push(child);
    this.header.appendChild(this._resolveChild(child));
  }

  addContent(child) {
    this.bodyChildren.push(child);
    this.body.appendChild(this._resolveChild(child));
  }

  addFooter(child) {
    this.footerChildren.push(child);
    this.footer.appendChild(this._resolveChild(child));
  }


}
