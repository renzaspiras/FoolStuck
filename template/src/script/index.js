// config
const currentPage = window.location.pathname.split("/")[1] || "/";

switch (currentPage) {
  case "/":
    console.log("Home page");
    break;
  case "about":
    console.log("About page");
    break;
  default:
    console.log("Page not found");
    break;
}
