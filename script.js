function createStars() {
  const container = document.querySelector("body");
  for (let i = 0; i < 1500; i++) {
    // Increase the number of stars to 1500
    const star = document.createElement("div");
    star.className = "star";
    star.style.width = ".1px";
    star.style.height = ".1px";
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    container.appendChild(star);
  }
}
createStars();

//reset iterator 

//close gap for moon to earth

//lines actually aren't bad - good fading 

// great use of stars - good alignment