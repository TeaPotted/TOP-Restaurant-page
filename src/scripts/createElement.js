// create a function that creates and returns an element and sets it's class and textContent
function createElem(element, cls, text) {
  const ele = document.createElement(element); // create an element
  // if class is not empty add a class
  if (cls !== "") ele.classList.add(cls);
  ele.textContent = text; // set ele's textContent
  return ele;
};

// create a function for creating img elements and also setting it's src and alt attributes
function createImg(src, alt) {
  const img = document.createElement("img"); // create an img element
  // set the src and alt attributes for img
  img.src = src;
  img.alt = alt;
  return img;
};

// create a function for creating anchor (<a>) elements that also sets the anchor's text and href
function createLink(text, href) {
  const a = document.createElement("a"); // create an achor element
  a.href = href;
  a.textContent = text;
  a.target = "_blank"; // set it's target to _blank so it can open another tab when clicked
  return a;
};

export {createElem, createImg, createLink}