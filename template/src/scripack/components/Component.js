export class Component {
  constructor(element) {
    this.element = element;
  }

  addClass(className) {
    if (!className) return;
    const classes = className.split(" ").filter(c => c.trim().length > 0);
    this.element.classList.add(...classes);
  }

  removeClass(className) {
    if (!className) return;
    const classes = className.split(" ").filter(c => c.trim().length > 0);
    this.element.classList.remove(...classes);
  }

  func(event, callback) {
    this.element.addEventListener(event, callback);
  }

  // helper: converts string / DOM / component to a DOM node
  _resolveChild(child) {
    if (typeof child === "string") {
      return document.createTextNode(child); // handle plain text
    } else if (child instanceof Node) {
      return child; // handle plain DOM nodes
    } else if (child instanceof Component) {
      return child.element; // handle your component instances
    } else if (child.element instanceof Node) {
       // Fallback for components that might not extend Component yet but have an element
      return child.element;
    } else {
      throw new Error("Invalid child type passed to Component");
    }
  }
}
