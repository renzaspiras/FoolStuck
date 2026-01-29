import { Home } from "./page/Home.js";

// config
const currentPage = window.location.pathname.split("/")[1] || "/";

switch (currentPage) {
  case "/":
    Home();
    break;
  case "about":
    console.log("About page");
    break;
  default:
    console.log("Page not found");
    break;
}
