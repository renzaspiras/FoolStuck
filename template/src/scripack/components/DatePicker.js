import { Component } from "./Component.js";
import { Popover } from "./Popover.js";
import { Calendar } from "./Calendar.js";
import { Button } from "./Button.js";

export class DatePicker extends Component {
  constructor(placeholder = "Pick a date") {
    super(document.createElement("div"));
    this.addClass("datepicker");
    this.placeholder = placeholder;
    this.selectedDate = null;
    
    // Trigger Button
    this.triggerBtn = new Button(placeholder);
    this.triggerBtn.addClass("w-full justify-start text-left font-normal"); // Tailwind/Basecoat utility-like classes
    // Add an icon if possible, but text is fine for now.
    
    // Calendar Content
    this.calendar = new Calendar((date) => this.handleSelect(date));
    
    // Popover
    this.popover = new Popover(this.triggerBtn, this.calendar);
    
    // We append the popover element (which wraps trigger + content) to this component
    this.element.appendChild(this.popover.element);
  }

  handleSelect(date) {
      this.selectedDate = date;
      this.triggerBtn.element.textContent = date.toDateString();
      // Close popover using the method we just exposed
      if (this.popover.close) {
          this.popover.close();
      } else {
          this.popover.content.style.display = "none"; 
      }
      
      if (this.onDateChange) {
          this.onDateChange(date);
      }
  }

  onChange(callback) {
      this.onDateChange = callback;
  }
}