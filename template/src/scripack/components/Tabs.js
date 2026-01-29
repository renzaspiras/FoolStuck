import { Component } from "./Component.js";

export class Tabs extends Component {
  constructor() {
    super(document.createElement("div"));
    this.addClass("tabs");

    this.header = document.createElement("div");
    this.header.classList.add("tabs-header");
    
    this.content = document.createElement("div");
    this.content.classList.add("tabs-content");

    this.element.append(this.header, this.content);
    this.tabs = [];
  }

  addTab(title, contentComponent) {
    const index = this.tabs.length;
    
    // Tab Button
    const btn = document.createElement("button");
    btn.textContent = title;
    btn.classList.add("tab-btn");
    btn.onclick = () => this.activateTab(index);

    // Tab Content Panel
    const panel = document.createElement("div");
    panel.classList.add("tab-panel");
    panel.style.display = "none";
    panel.appendChild(this._resolveChild(contentComponent));

    this.header.appendChild(btn);
    this.content.appendChild(panel);
    
    this.tabs.push({ btn, panel });

    // Activate first tab by default
    if (index === 0) this.activateTab(0);
  }

  activateTab(index) {
    this.tabs.forEach((tab, i) => {
      if (i === index) {
        tab.btn.classList.add("active");
        tab.panel.style.display = "block";
      } else {
        tab.btn.classList.remove("active");
        tab.panel.style.display = "none";
      }
    });
  }
}
