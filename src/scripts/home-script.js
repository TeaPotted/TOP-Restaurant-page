import "../styles.css";
import {createElem, createImg, createLink} from "./createElement.js"
import clockPng from "../images/home-images/clock.png"
import locationPng from "../images/home-images/location.png"

export default function() {
  // remove the "currentTab" class from the previous tab
  document.querySelector(".currentTab").classList.remove("currentTab");
  
  // add a class of currentTab to #home
  const homeBtn = document.getElementById("home")
  homeBtn.classList.add("currentTab");
  
  // #content start
  const contentDiv = document.getElementById("content"); // get the contentDiv
  contentDiv.textContent = ""; // reset #content

  const h1 = createElem("h1", "", "My Restaurant");
  const descPara = createElem("p", "desc", "Here to serve you our very own family recipes that have been passed down from generations, with a cozy atmosphere, and friendly customer service. We guarantee a satisfied experience!");

  // .container start
  const divContainer = createElem("div", "container", "");
  divContainer.classList.add("home");
  
    // .hours-open start
    const hoursOpenDiv = createElem("div", "hours-open", "");
      const clockImg = createImg(clockPng, "clock icon");
      const daysAndHoursH3 = createElem("h3", "", "Days & Hours Open");

      // .hours-open > div start
      const hoursDaysDiv  = createElem("div", "", "");
        const daysP = createElem("p", "", "Days: Tuesday - Sunday");
        const hoursP = createElem("p", "", "Hours: 6:30 AM - 8:00 PM");
      hoursDaysDiv.append(daysP, hoursP);
      // .hours-open > div end

    hoursOpenDiv.append(clockImg, daysAndHoursH3, hoursDaysDiv)
    // .hours-open end

    // .location start
    const locationDiv = createElem("div", "location", "");
      const locationImg = createImg(locationPng, "location icon");
      const locationH3 = createElem("h3", "", "Location");
      const locationP = createElem("p", "", "88 East Path, Mineral Town")
    locationDiv.append(locationImg, locationH3, locationP);
    // .location end

  divContainer.append(hoursOpenDiv, locationDiv);
  // .container end
  
  contentDiv.append(h1, descPara, divContainer);
  // #content end

  // footer start
  const footer = document.querySelector("footer");
    footer.textContent = ""; // reset the footer
    const backgroundLink = createLink("Background image from freepik.com", "https://www.freepik.com/free-vector/pixel-art-rural-landscape-background_49685498.htm#fromView=search&page=1&position=16&uuid=88b9d472-d3f9-42af-ab6b-540f2606da95&query=pixel+art+farm");
    const clockLink = createLink("Clock image from flaticon.com", "https://www.flaticon.com/free-icon/clock_13158949?term=pixel+clock&page=1&position=1&origin=search&related_id=13158949");
    const locationLink = createLink("Location image from icons8.com", "https://icons8.com/icon/q50sIDWr3VXA/location");

  footer.append(backgroundLink, clockLink, locationLink);
  // footer end
};