import { Component } from "./Component.js";

export class Sidebar extends Component {
  constructor() {
    super(document.createElement("aside"));
    this.addClass("sidebar");
    
    // Critical attributes for Basecoat
    this.element.setAttribute("data-sidebar-initialized", "true");
    this.element.setAttribute("data-side", "left");
    this.element.setAttribute("aria-hidden", "false");

    this.nav = document.createElement("nav");
    this.element.appendChild(this.nav);

    // Container for sections to ensure they stay between header/footer
    this.sectionsContainer = document.createElement("div");
    this.sectionsContainer.style.flex = "1"; // Push footer down if flex used
    this.sectionsContainer.style.display = "flex";
    this.sectionsContainer.style.flexDirection = "column";
    this.sectionsContainer.style.gap = "0.5rem";
    
    this.nav.appendChild(this.sectionsContainer);

    this.defaultSection = this._createSection();
    this.sectionsContainer.appendChild(this.defaultSection);
    this.defaultList = this.defaultSection.querySelector("ul");
  }

  _createSection() {
      const section = document.createElement("section");
      const ul = document.createElement("ul");
      section.appendChild(ul);
      return section;
  }

  addBrand(child) {
      if (!this.header) {
          this.header = document.createElement("header");
          // Insert at the top of nav
          this.nav.insertBefore(this.header, this.nav.firstChild);
      }
      this.header.innerHTML = ""; // Clear existing
      this.header.appendChild(this._resolveChild(child));
  }

  addFooter(child) {
      if (!this.footer) {
          this.footer = document.createElement("footer");
          this.nav.appendChild(this.footer);
      }
      this.footer.innerHTML = ""; // Clear existing
      this.footer.appendChild(this._resolveChild(child));
  }

  addItem(child, href = "#", icon = null) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = href;
      
      if (icon) {
         // If icon is string, assume emoji or svg string? 
         // For simplicity, let's assume it's a Node or Component
         const iconNode = this._resolveChild(icon);
         if (iconNode) {
             // Add class for spacing if needed, or wrap
             const iconSpan = document.createElement("span");
             iconSpan.className = "sidebar-icon mr-2";
             iconSpan.appendChild(iconNode);
             a.appendChild(iconSpan);
         }
      }
      
      const textSpan = document.createElement("span");
      textSpan.appendChild(this._resolveChild(child));
      a.appendChild(textSpan);
      
      li.appendChild(a);
      this.defaultList.appendChild(li);
  }
  
  addHeader(title) {
     const newSection = this._createSection();
     
     const newHeader = document.createElement("h3");
     newHeader.textContent = title;
     
     newSection.insertBefore(newHeader, newSection.firstChild);
     
     this.sectionsContainer.appendChild(newSection);
     this.defaultList = newSection.querySelector("ul"); 
  }
}
