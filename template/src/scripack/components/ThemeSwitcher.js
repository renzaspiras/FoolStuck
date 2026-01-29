import { Component } from "./Component.js";
import { theme } from "../Theme.js";
import { Select } from "./Select.js";

export class ThemeSwitcher extends Component {
  constructor() {
    super(document.createElement("div"));
    this.addClass("theme-switcher flex gap-2 items-center");
    
    // Theme Select Dropdown
    this.select = new Select();
    this.select.addClass("w-40");
    
    theme.list.forEach(t => {
        this.select.addOption(t, t);
    });
    
    // Set initial value (check localStorage or default)
    const current = localStorage.getItem("pandastack-theme") || "default";
    this.select.element.value = current;

    this.select.element.addEventListener("change", (e) => {
        theme.set(e.target.value);
    });

    // Dark Mode Toggle
    this.toggleBtn = document.createElement("button");
    this.toggleBtn.className = "btn btn-outline btn-sm"; 
    this.toggleBtn.textContent = "🌙";
    this.toggleBtn.onclick = () => {
        const isDark = document.documentElement.classList.toggle("dark");
        this.toggleBtn.textContent = isDark ? "☀️" : "🌙";
    };

    this.element.append(this.select.element, this.toggleBtn);
  }
}
