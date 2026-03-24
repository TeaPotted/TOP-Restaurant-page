import "./styles.css"
import displayHome from "./scripts/home-script.js";
import displayMenu from "./scripts/menu-script.js";

// when #home button is clicked, call displayHome()
document.getElementById("home").addEventListener("click", displayHome);

// when #menu button is clicked, call displayMenu()
document.getElementById("menu").addEventListener("click", displayMenu);