import { Component } from "./Component.js";

export class Command extends Component {
  constructor(placeholder = "Type a command...") {
    super(document.createElement("div"));
    this.addClass("command");

    this.input = document.createElement("input");
    this.input.type = "text";
    this.input.placeholder = placeholder;
    this.input.classList.add("input"); // Basecoat input style
    this.input.classList.add("command-input"); // specific override if needed

    this.list = document.createElement("ul");
    this.list.classList.add("command-list");

    this.input.addEventListener("input", (e) => this.filter(e.target.value));

    this.element.append(this.input, this.list);
  }

  filter(query) {
    const filterValue = query.toLowerCase();
    const items = this.list.querySelectorAll(".command-item");
    
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (text.includes(filterValue)) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  }

  addItem(text, callback) {
    const li = document.createElement("li");
    li.textContent = text;
    li.classList.add("command-item");
    li.addEventListener("click", callback);
    this.list.appendChild(li);
  }
}
