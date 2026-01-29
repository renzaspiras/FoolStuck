import { Component } from "./Component.js";

export class Pagination extends Component {
  constructor(totalPages, currentPage = 1, onPageChange) {
    super(document.createElement("nav"));
    // this.addClass("pagination"); // we'll put class on the ul
    this.totalPages = totalPages;
    this.currentPage = currentPage;
    this.onPageChange = onPageChange;
    
    this.list = document.createElement("ul");
    this.list.className = "pagination";
    this.element.appendChild(this.list);

    this.render();
  }

  render() {
    this.list.innerHTML = "";
    
    // Simple responsive logic: if many pages, show condensed view
    // For a robust implementation, we'd calculate available width.
    // Here we'll show: Prev, 1, ..., Current-1, Current, Current+1, ..., Last, Next
    
    // Prev
    this.addBtn("Prev", this.currentPage === 1, () => this.setPage(this.currentPage - 1));

    const range = [];
    const delta = 1; // How many pages around current
    const left = this.currentPage - delta;
    const right = this.currentPage + delta + 1;
    let rangeWithDots = [];
    let l;

    for (let i = 1; i <= this.totalPages; i++) {
        if (i == 1 || i == this.totalPages || (i >= left && i < right)) {
            range.push(i);
        }
    }

    range.forEach(i => {
        if (l) {
            if (i - l === 2) {
                rangeWithDots.push(l + 1);
            } else if (i - l !== 1) {
                rangeWithDots.push("...");
            }
        }
        rangeWithDots.push(i);
        l = i;
    });

    rangeWithDots.forEach(i => {
        if (i === "...") {
            const li = document.createElement("li");
            li.className = "pagination-item";
            li.textContent = "...";
            li.style.padding = "0 0.5rem";
            li.style.display = "flex";
            li.style.alignItems = "center";
            this.list.appendChild(li);
        } else {
             this.addBtn(i.toString(), false, () => this.setPage(i), i === this.currentPage);
        }
    });

    // Next
    this.addBtn("Next", this.currentPage === this.totalPages, () => this.setPage(this.currentPage + 1));
  }

  addBtn(text, disabled, onClick, isActive = false) {
      const li = document.createElement("li");
      li.className = "pagination-item";
      
      const btn = document.createElement("button");
      btn.className = "pagination-btn";
      if (isActive) btn.classList.add("active");
      
      btn.textContent = text;
      btn.disabled = disabled;
      btn.onclick = onClick;

      li.appendChild(btn);
      this.list.appendChild(li);
  }

  setPage(page) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.render();
    if (this.onPageChange) this.onPageChange(page);
  }
}
