import "./styles.css"
import displayHome from "./scripts/home-script.js";
import displayMenu from "./scripts/menu-script.js";
import displayContact from "./scripts/contacts-script.js";


// when #home button is clicked, call displayHome()
document.getElementById("home").addEventListener("click", displayHome);

// when #menu button is clicked, call displayMenu()
document.getElementById("menu").addEventListener("click", displayMenu);

// when #contact button is clicked, call displayContact()
document.getElementById("contact").addEventListener("click", displayContact);

// call displayHome() initially
displayHome();