import {createElem, createLink} from "./createElement.js"


export default function() {
  // remove the "currentTab" class from the previous tab
  document.querySelector(".currentTab").classList.remove("currentTab");
  
  // add a class of currentTab to #contact
  const homeBtn = document.getElementById("contact")
  homeBtn.classList.add("currentTab");

  // #content start
  const contentDiv = document.getElementById("content"); // get the contentDiv
  contentDiv.textContent = ""; // reset #content
  contentDiv.append(createElem("h1", "", "Contact"), createElem("p", "desc", "Have any other questions and want to know more? Contact us!"));

  // .container start
  const container = createElem("div", "container", "");
  container.classList.add("contact");

  // contact1 start
  const contact1 = createElem("div", "contact", "");
    contact1.append(createElem("h3", "", "Owner"));
    const contact1Div = createElem("div", "", "");
    contact1Div.append(createElem("p", "", "123-456-7890"), createElem("p", "", "ownerEmail@restaurant.com"));
  contact1.append(contact1Div);
  // contact1 end

  // contact2 start
  const contact2 = createElem("div", "contact", "");
    contact2.append(createElem("h3", "", "Manager"));
    const contact2Div = createElem("div", "", "");
    contact2Div.append(createElem("p", "", "011-110-0001"), createElem("p", "", "managerEmail@restaurant.com"));
  contact2.append(contact2Div);
  // contact2 end

  // contact3 start
  const contact3 = createElem("div", "contact", "");
    contact3.append(createElem("h3", "", "Chef"));
    const contact3Div = createElem("div", "", "");
    contact3Div.append(createElem("p", "", "232-333-2223"), createElem("p", "", "chefEmail@restaurant.com"));
  contact3.append(contact3Div);
  // contact1 end
  
  container.append(contact1, contact2, contact3);
  // .container end

  contentDiv.append(container);
  // #content end

  // footer start
  const footer = document.querySelector("footer");
    footer.textContent = ""; // reset the footer
    const backgroundLink = createLink("Background image from freepik.com", "https://www.freepik.com/free-vector/pixel-art-rural-landscape-background_49685498.htm#fromView=search&page=1&position=16&uuid=88b9d472-d3f9-42af-ab6b-540f2606da95&query=pixel+art+farm");
  footer.append(backgroundLink)
  // footer end
};