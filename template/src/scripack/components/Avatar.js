import { Component } from "./Component.js";

export class Avatar extends Component {
  constructor(src, alt = "Avatar") {
    super(document.createElement("div"));
    this.addClass("avatar");

    this.img = document.createElement("img");
    this.img.src = src;
    this.img.alt = alt;

    this.element.appendChild(this.img);
  }
}
