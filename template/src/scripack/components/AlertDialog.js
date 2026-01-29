import { Component } from "./Component.js";

export class AlertDialog extends Component {
  constructor(title, message, onConfirm) {
    super(document.createElement("dialog"));
    this.addClass("dialog"); // Basecoat uses .dialog for modals

    // Wrapper for positioning/styling
    this.wrapper = document.createElement("div");
    this.wrapper.className = "alert-dialog-content"; // specific class if needed, or just rely on dialog styles

    const header = document.createElement("header");
    const h3 = document.createElement("h3");
    h3.textContent = title;
    header.appendChild(h3);

    const body = document.createElement("section");
    const p = document.createElement("p");
    p.textContent = message;
    body.appendChild(p);

    const footer = document.createElement("footer");
    footer.className = "flex justify-end gap-2 mt-4"; // Tailwind utility for layout

    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    // Assuming 'btn' and 'btn-ghost' or similar exist in basecoat, or just standard button styling
    cancelBtn.className = "btn"; 
    cancelBtn.onclick = () => this.close();

    const confirmBtn = document.createElement("button");
    confirmBtn.textContent = "Confirm";
    confirmBtn.className = "btn btn-destructive"; // standardized danger button class
    confirmBtn.onclick = () => {
      if (onConfirm) onConfirm();
      this.close();
    };

    footer.append(cancelBtn, confirmBtn);

    this.wrapper.append(header, body, footer);
    this.element.appendChild(this.wrapper);
  }

  show() {
    this.element.showModal();
  }

  close() {
    this.element.close();
  }
}
