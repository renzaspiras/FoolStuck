import { Component } from "./Component.js";

export class Table extends Component {
  constructor(headers = []) {
    super(document.createElement("table"));
    this.addClass("table");

    this.thead = document.createElement("thead");
    const tr = document.createElement("tr");
    headers.forEach(h => {
      const th = document.createElement("th");
      th.textContent = h;
      tr.appendChild(th);
    });
    this.thead.appendChild(tr);

    this.tbody = document.createElement("tbody");
    this.element.append(this.thead, this.tbody);
  }

  addRow(cells = []) {
    const tr = document.createElement("tr");
    cells.forEach(c => {
      const td = document.createElement("td");
      td.appendChild(this._resolveChild(c));
      tr.appendChild(td);
    });
    this.tbody.appendChild(tr);
  }
}
