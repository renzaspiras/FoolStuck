import { Component } from "./Component.js";

export class Spinner extends Component {
  constructor() {
    super(document.createElement("div"));
    this.addClass("spinner");
  }
}
