import {createElem, createImg, createLink} from "./createElement.js"
import coinPng from "../images/menu-images/coins.png"

import pizzaPng from "../images/menu-images/main-dishes/pizza.png";
import noodlesPng from "../images/menu-images/main-dishes/tempura-noodles.png";
import saladPng from "../images/menu-images/main-dishes/salad.png";
import pancakePng from "../images/menu-images/main-dishes/savory-pancake.png";

import fishStickPng from "../images/menu-images/sides/fish-sticks.png";
import grilledFishPng from "../images/menu-images/sides/grilled-fish.png";
import stewPng from "../images/menu-images/sides/stew.png";
import stirFryPng from "../images/menu-images/sides/stir-fry.png";

import pineappleJuicePng from "../images/menu-images/drinks/pineapple-juice.png";
import strawberryMilkPng from "../images/menu-images/drinks/strawberry-milk.png";
import teaPng from "../images/menu-images/drinks/tea.png";
import winePng from "../images/menu-images/drinks/wine.png";

import cakePng from "../images/menu-images/desserts/cake.png";
import FrenchtoastPng from "../images/menu-images/desserts/french-toast.png";
import iceCreamPng from "../images/menu-images/desserts/ice-cream.png";
import puddingPng from "../images/menu-images/desserts/pudding.png";


export default function() {
  // remove the "currentTab" class from the previous tab
  document.querySelector(".currentTab").classList.remove("currentTab");
  
  // add a class of currentTab to #menu
  const menuBtn = document.getElementById("menu")
  menuBtn.classList.add("currentTab");


  // #content start
  const content = document.getElementById("content");
  content.textContent = ""; // reset #content
    const coinImg = createImg(coinPng, "coins");
    const h1 = createElem("h1", "","Menu")

    // .main-dishes start
    const mainDishes = createElem("div", "main-dishes", "");
      const mainDishesH3 = createElem("h3", "", "Main Dishes");

      // .dishes start
      const dishes = createElem("div", "dishes", "");
        
        // dish1 start
        const dish1 = createElem("div", "dish", "");
          const pizzaImg = createImg(pizzaPng, "pizza image");
          const pizzaP = createElem("p", "", "Pizza");

          const pizzaPriceDiv = createElem("div", "price", "");
            pizzaPriceDiv.append(createElem("p", "", "20"), coinImg.cloneNode(1));
            // append a deep clone of coinImg to the price div
                    
        dish1.append(pizzaImg, pizzaP, pizzaPriceDiv);  
        // dish1 end
        

        // dish2 start
        const dish2 = createElem("div", "dish", "");
        const noodlesImg = createImg(noodlesPng, "tempura noodles image");
          const noodlesP = createElem("p", "", "Tempura Noodles");

          const noodlesPriceDiv = createElem("div", "price", "");
            noodlesPriceDiv.append(createElem("p", "", "15"), coinImg.cloneNode(1));
  
                    
        dish2.append(noodlesImg, noodlesP, noodlesPriceDiv);
        // dish2 end

        // dish3 start
          const dish3 = createElem("div", "dish", "");
          const saladImg = createImg(saladPng, "salad image");
            const saladP = createElem("p", "", "Salad");

            const saladPriceDiv = createElem("div", "price", "");         
              saladPriceDiv.append(createElem("p", "", "13"), coinImg.cloneNode(1));

                      
          dish3.append(saladImg, saladP, saladPriceDiv)
        // dish3 end

        // dish4 start
        const dish4 = createElem("div", "dish", "");
          const pancakeImg = createImg(pancakePng, "savory pancake image");
            const pancakeP = createElem("p", "", "Savory Pancake");

            const pancakePriceDiv = createElem("div", "price", "");             
              pancakePriceDiv.append(createElem("p", "", "20"), coinImg.cloneNode(1));
    
                      
          dish4.append(pancakeImg, pancakeP, pancakePriceDiv)
        // dish4 end
        
      dishes.append(dish1, dish2, dish3, dish4)
      // .dishes end

    mainDishes.append(mainDishesH3, dishes);
    // .main-dishes end

    // .sides-container start
    const sidesContainer = createElem("div", "sides-container", "");
      const sidesH3 = createElem("h3", "", "Sides");
      
      // .sides start
      const sides = createElem("div", "sides", "");

        // side1 start
        const side1 = createElem("div", "side", "");
          const side1Img = createImg(fishStickPng, "fish sticks image");
          const side1P = createElem("p", "", "Fish Sticks");
          const side1PriceDiv = createElem("div", "price", "");
            side1PriceDiv.append(createElem("p", "", "5"), coinImg.cloneNode(1));
        side1.append(side1Img, side1P, side1PriceDiv);
        // side1 end

        // side2 start
        const side2 = createElem("div", "side", "");
          const side2Img = createImg(grilledFishPng, "grilled fish image");
          const side2P = createElem("p", "", "Grilled Fish");
          const side2PriceDiv = createElem("div", "price", "");
            side2PriceDiv.append(createElem("p", "", "7"), coinImg.cloneNode(1));
        
        side2.append(side2Img, side2P, side2PriceDiv);
        // side2 end

        // side3 start
        const side3 = createElem("div", "side", "");
          const side3Img = createImg(stewPng, "stew image");
          const side3P = createElem("p", "", "Stew");
          const side3PriceDiv = createElem("div", "price");
            side3PriceDiv.append(createElem("p", "", "10"), coinImg.cloneNode(1));
        
        side3.append(side3Img, side3P, side3PriceDiv);
        // side3 end

        // side4 start
        const side4 = createElem("div", "side", "");
          const side4Img = createImg(stirFryPng, "stir-fry image");
          const side4P = createElem("p", "", "Stir-fry");
          const side4PriceDiv = createElem("div", "price");
            side4PriceDiv.append(createElem("p", "", "10"), coinImg.cloneNode(1));
        
        side4.append(side4Img, side4P, side4PriceDiv);
        // side4 end
          
      sides.append(side1, side2, side3, side4);
      // .sides end

    sidesContainer.append(sidesH3, sides)
    // .sides-container end

    // .drinks-container start
    const drinksContainer = createElem("div", "drinks-container", "");
      const drinksH3 = createElem("h3", "", "Drinks");

      // .drinks start
      const drinks = createElem("div", "drinks", "");

        // drink1 start
        const drink1 = createElem("div", "drink", "");
          const drink1Img = createImg(pineappleJuicePng, "pineapple juice image");
          const drink1P = createElem("p", "", "Pineapple Juice");
          const drink1PriceDiv = createElem("div", "price", "");
          drink1PriceDiv.append(createElem("p", "", "4"), coinImg.cloneNode(1));

        drink1.append(drink1Img, drink1P, drink1PriceDiv); 
        // drink1 end

        // drink2 start
        const drink2 = createElem("div", "drink", "");
          const drink2Img = createImg(strawberryMilkPng, "strawberry milk image");
          const drink2P = createElem("p", "", "Strawberry Milk");
          const drink2PriceDiv = createElem("div", "price", "");
          drink2PriceDiv.append(createElem("p", "", "4"), coinImg.cloneNode(1));

        drink2.append(drink2Img, drink2P, drink2PriceDiv);
        // drink2 end

        // drink3 start
        const drink3 = createElem("div", "drink", "");
          const drink3Img = createImg(teaPng, "tea image");
          const drink3P = createElem("p", "", "Tea");
          const drink3PriceDiv = createElem("div", "price", "");
          drink3PriceDiv.append(createElem("p", "", "5"), coinImg.cloneNode(1));

        drink3.append(drink3Img, drink3P, drink3PriceDiv);
        // drink3 end

        // drink4 start
        // drink4 end
        const drink4 = createElem("div", "drink", "");
          const drink4Img = createImg(winePng, "wine image");
          const drink4P = createElem("p", "", "Wine");
          const drink4PriceDiv = createElem("div", "price", "");
          drink4PriceDiv.append(createElem("p", "", "12"), coinImg.cloneNode(1));

        drink4.append(drink4Img, drink4P, drink4PriceDiv);

      drinks.append(drink1, drink2, drink3, drink4)
      // .drinks end

    drinksContainer.append(drinksH3, drinks);
    // .drinks-container end

    // .desserts-container start
    const dessertsContainer = createElem("div", "desserts-container");
      const dessertsH3 = createElem("h3", "", "Desserts");

      // .desserts start
      const desserts = createElem("div", "drinks", "");

        // dessert1 start
        const dessert1 = createElem("div", "dessert", "");
          const dessert1Img = createImg(cakePng, "cake image");
          const dessert1P = createElem("p", "", "Cake");
          const dessert1PriceDiv = createElem("div", "price", "");
          dessert1PriceDiv.append(createElem("p", "", "15"), coinImg.cloneNode(1))

        dessert1.append(dessert1Img, dessert1P, dessert1PriceDiv);
        // dessert1 end

        // dessert2 start
        const dessert2 = createElem("div", "dessert", "");
          const dessert2Img = createImg(FrenchtoastPng, "french toast image");
          const dessert2P = createElem("p", "", "French Toast");
          const dessert2PriceDiv = createElem("div", "price", "");
          dessert2PriceDiv.append(createElem("p", "", "12"), coinImg.cloneNode(1))

        dessert2.append(dessert2Img, dessert2P, dessert2PriceDiv);
        // dessert2 end

        // dessert3 start
        const dessert3 = createElem("div", "dessert", "");
          const dessert3Img = createImg(iceCreamPng, "ice cream image");
          const dessert3P = createElem("p", "", "Ice Cream");
          const dessert3PriceDiv = createElem("div", "price", "");
          dessert3PriceDiv.append(createElem("p", "", "9"), coinImg.cloneNode(1))

        dessert3.append(dessert3Img, dessert3P, dessert3PriceDiv);
        // dessert3 end

        // dessert4 start
        const dessert4 = createElem("div", "dessert", "");
          const dessert4Img = createImg(puddingPng, "pudding image");
          const dessert4P = createElem("p", "", "Pudding");
          const dessert4PriceDiv = createElem("div", "price", "");
          dessert4PriceDiv.append(createElem("p", "", "15"), coinImg.cloneNode(1))

        dessert4.append(dessert4Img, dessert4P, dessert4PriceDiv);
        // dessert4 end

      desserts.append(dessert1, dessert2, dessert3, dessert4);
      // .desserts end

    dessertsContainer.append(dessertsH3, desserts);
    // .desserts-container end
    
  const container = createElem("div", "container", "");
  container.classList.add("menu");
  container.append(mainDishes, sidesContainer, drinksContainer, dessertsContainer);
  content.append(h1,container);
  // #content end

  // footer start
  const footer = document.querySelector("footer");
    footer.textContent = "";
    const backgroundLink = createLink("Background image from freepik.com", "https://www.freepik.com/free-vector/pixel-art-rural-landscape-background_49685498.htm#fromView=search&page=1&position=16&uuid=88b9d472-d3f9-42af-ab6b-540f2606da95&query=pixel+art+farm");
    const foodAndDrinksLink = createLink("All food and drinks images from harvestmoon.fandom.com", "https://harvestmoon.fandom.com/wiki/Cooking_Recipes_(FoMT)");
    const coinLink = createLink("Coins image from flaticon.com", "https://www.flaticon.com/free-icon/coin_6514919")

  footer.append(backgroundLink, foodAndDrinksLink, coinLink);
  // footer end
};