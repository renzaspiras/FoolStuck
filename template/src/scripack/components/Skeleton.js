import { Component } from "./Component.js";

export class Skeleton extends Component {
  constructor(width = "100%", height = "1em") {
    super(document.createElement("div"));
    this.addClass("skeleton");
    this.element.style.width = width;
    this.element.style.height = height;
  }
}
