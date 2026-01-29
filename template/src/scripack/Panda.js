// Panda Script

/*
 * Why still creating pandascript
 * even thou there is already a far superior framework stacks like
 * (react, nextjs, laravel, and so on?)
 *
 * first and for most, I wanna push the most minimal setup as possible,
 * first runtime, and engine,
 * - just imagine someone who has low internet trying to load a heavy framework,
 *   imagine a backend compiled into 1 single binary,
 *
 *   imagine a ui, too lightweight, it could easily load even in the most slowest internet.
 * */
import { Component } from "./components/Component.js";
import { theme } from "./Theme.js";

export class PandaS extends Component {
  constructor() {
    super(document.createElement("div"));
    this.element.id = "root";
    this.children = [];
  }

  setTitle(title) {
    document.title = title;
  }

  setTheme(name) {
    theme.set(name);
  }

  setDarkMode(isDark) {
    if (typeof isDark !== "boolean") return;
    document.documentElement.classList.toggle("dark", isDark);
  }

  add(child) {
    this.children.push(child);
    // Add the child's element to root div
    this.element.appendChild(this._resolveChild(child));
  }

  display(parent = document.body) {
    parent.appendChild(this.element);
  }
}
