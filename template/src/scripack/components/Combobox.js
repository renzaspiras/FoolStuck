import { Component } from "./Component.js";

export class Combobox extends Component {
  constructor(placeholder = "Select...") {
    super(document.createElement("div"));
    this.addClass("combobox");

    this.input = document.createElement("input");
    this.input.type = "text";
    this.input.placeholder = placeholder;
    this.input.classList.add("input"); // Basecoat input
    this.input.autocomplete = "off";

    this.list = document.createElement("ul");
    this.list.classList.add("combobox-list");

    // Toggle list on focus/click
    this.input.addEventListener("focus", () => this.openList());
    this.input.addEventListener("click", () => this.openList());
    
    // Close on click outside
    document.addEventListener("click", (e) => {
      if (!this.element.contains(e.target)) {
        this.closeList();
      }
    });

    // Filtering
    this.input.addEventListener("input", (e) => {
      this.openList();
      this.filter(e.target.value);
    });

    this.element.append(this.input, this.list);
  }

  addOption(value) {
    const li = document.createElement("li");
    li.textContent = value;
    li.classList.add("combobox-item");
    
    li.addEventListener("click", () => {
        this.input.value = value;
        this.closeList();
        // Reset filter
        this.filter(""); 
    });

    this.list.appendChild(li);
  }

  filter(query) {
    const filterValue = query.toLowerCase();
    const items = this.list.querySelectorAll(".combobox-item");
    
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (text.includes(filterValue)) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  }

  openList() {
    this.list.classList.add("open");
  }

  closeList() {
    this.list.classList.remove("open");
  }
  
  getValue() {
      return this.input.value;
  }
}
