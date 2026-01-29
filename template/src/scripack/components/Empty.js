import { Component } from "./Component.js";

export class Empty extends Component {
  constructor(message = "No data available") {
    super(document.createElement("div"));
    this.addClass("empty-state");
    
    this.messageEl = document.createElement("p");
    this.messageEl.textContent = message;
    
    this.element.appendChild(this.messageEl);
  }
}
