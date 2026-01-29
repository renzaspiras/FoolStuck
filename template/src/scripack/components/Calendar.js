import { Component } from "./Component.js";
import { Select } from "./Select.js";

export class Calendar extends Component {
  constructor(onDateSelect) {
    super(document.createElement("div"));
    this.addClass("calendar");
    
    this.currentDate = new Date();
    this.selectedDate = null;
    this.onDateSelect = onDateSelect;
    
    // Header
    this.header = document.createElement("div");
    this.header.className = "calendar-header";
    
    this.prevBtn = document.createElement("button");
    this.prevBtn.className = "calendar-nav-btn";
    this.prevBtn.innerHTML = "&lt;"; // <
    this.prevBtn.onclick = () => this.changeMonth(-1);

    this.nextBtn = document.createElement("button");
    this.nextBtn.className = "calendar-nav-btn";
    this.nextBtn.innerHTML = "&gt;"; // >
    this.nextBtn.onclick = () => this.changeMonth(1);

    // Month/Year Selectors Container
    this.selectors = document.createElement("div");
    this.selectors.className = "calendar-selectors";

    // Month Select
    this.monthSelect = new Select();
    this.monthSelect.addClass("calendar-select"); // Apply custom class if needed or use global styles
    // Override select default border/background if desired for calendar integration

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthNames.forEach((name, index) => {
        this.monthSelect.addOption(name, index.toString());
    });
    
    // Attach listener
    this.monthSelect.element.addEventListener("change", (e) => {
        this.currentDate.setMonth(parseInt(e.target.value));
        this.render();
    });

    // Year Select
    this.yearSelect = new Select();
    this.yearSelect.addClass("calendar-select");
    const currentYear = new Date().getFullYear();
    for (let i = currentYear - 50; i <= currentYear + 50; i++) {
        this.yearSelect.addOption(i.toString(), i.toString());
    }
    
    this.yearSelect.element.addEventListener("change", (e) => {
        this.currentDate.setFullYear(parseInt(e.target.value));
        this.render();
    });

    this.selectors.append(this.monthSelect.element, this.yearSelect.element);

    // Rebuild Header: Prev | Selectors | Next
    this.header.innerHTML = "";
    this.header.append(this.prevBtn, this.selectors, this.nextBtn);

    // Grid
    this.grid = document.createElement("div");
    this.grid.className = "calendar-grid";

    // Weekdays
    const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    this.weekdaysRow = document.createElement("div");
    this.weekdaysRow.className = "calendar-weekdays";
    weekdays.forEach(day => {
        const d = document.createElement("div");
        d.className = "calendar-weekday";
        d.textContent = day;
        this.weekdaysRow.appendChild(d);
    });

    this.daysContainer = document.createElement("div");
    this.daysContainer.className = "calendar-days";

    this.element.append(this.header, this.grid);
    this.grid.append(this.weekdaysRow, this.daysContainer);

    this.render();
  }

  changeMonth(delta) {
      this.currentDate.setMonth(this.currentDate.getMonth() + delta);
      this.render();
  }

  render() {
      // Sync Selectors
      this.monthSelect.element.value = this.currentDate.getMonth();
      this.yearSelect.element.value = this.currentDate.getFullYear();

      this.daysContainer.innerHTML = "";

      const year = this.currentDate.getFullYear();
      const month = this.currentDate.getMonth();

      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      // Empty slots for previous month
      for (let i = 0; i < firstDay; i++) {
          const empty = document.createElement("div");
          this.daysContainer.appendChild(empty);
      }

      // Days
      for (let day = 1; day <= daysInMonth; day++) {
          const btn = document.createElement("button");
          btn.className = "calendar-day";
          btn.textContent = day;
          
          const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();
          if (isToday) btn.classList.add("today");

          if (this.selectedDate && 
              this.selectedDate.getDate() === day && 
              this.selectedDate.getMonth() === month && 
              this.selectedDate.getFullYear() === year) {
              btn.classList.add("selected");
          }

          btn.onclick = () => {
              this.selectedDate = new Date(year, month, day);
              this.render(); // re-render to show selection
              if (this.onDateSelect) this.onDateSelect(this.selectedDate);
          };

          this.daysContainer.appendChild(btn);
      }
  }
}