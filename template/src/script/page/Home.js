import { PandaS } from "../../scripack/Panda.js";
import { Button } from "../../scripack/components/Button.js";

export const Home = () => {
  const root = new PandaS();
  const button = new Button("hey");
  button.func("click", () => {
    window.location = "/about";
  });
  root.setTheme("claude");
  root.add(button);
  root.setDarkMode(true);
  root.display();
};
