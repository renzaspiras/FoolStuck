import { Component } from "./Component.js";

export class DropdownMenu extends Component {
  constructor(triggerComponent) {
    super(document.createElement("div"));
    this.addClass("dropdown");
    this.element.style.position = "relative";
    this.element.style.display = "inline-block";

    this.trigger = this._resolveChild(triggerComponent);
    this.trigger.onclick = (e) => {
        e.stopPropagation();
        this.toggle();
    };

    this.menu = document.createElement("ul");
    this.menu.className = "dropdown-menu-list";
    this.menu.style.display = "none";
    this.menu.style.position = "absolute";

    this.element.append(this.trigger, this.menu);

    document.addEventListener("click", () => this.close());
  }

  addItem(text, callback) {
    const li = document.createElement("li");
    li.className = "dropdown-item";
    li.textContent = text;
    li.onclick = (e) => {
        e.stopPropagation();
        if (callback) callback();
        this.close();
    }
    this.menu.appendChild(li);
  }

  toggle() {
      this.menu.style.display = this.menu.style.display === "block" ? "none" : "block";
  }

  close() {
      this.menu.style.display = "none";
  }
}
