import { Component } from "./Component.js";

export class Form extends Component {
  constructor() {
    super(document.createElement("form"));
    this.addClass("form");
    
    this.element.onsubmit = (e) => {
      e.preventDefault();
      if (this.onSubmitCallback) {
        this.onSubmitCallback(new FormData(this.element));
      }
    };
  }

  addField(child) {
    this.element.appendChild(this._resolveChild(child));
  }

  onSubmit(callback) {
    this.onSubmitCallback = callback;
  }
}
