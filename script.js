const planetFacts = {
  Sun: {
    description: "The sun anchors the scene and gives every orbit a shared center point.",
    orbit: "Center",
    highlight: "Rotating glow"
  },
  Mercury: {
    description: "Mercury is the smallest planet and has the tightest orbit in this model.",
    orbit: "Inner orbit",
    highlight: "Fastest real-world orbital period"
  },
  Venus: {
    description: "Venus follows the second orbital path and sits between Mercury and Earth.",
    orbit: "Second orbit",
    highlight: "Similar in size to Earth"
  },
  Earth: {
    description: "Earth carries a nested moon element, so the moon rotates inside Earth's orbit.",
    orbit: "Third orbit",
    highlight: "Nested moon animation"
  },
  Moon: {
    description: "The moon is nested inside Earth, which lets one animation ride inside another.",
    orbit: "Around Earth",
    highlight: "Compound motion"
  },
  Mars: {
    description: "Mars expands the scene into the outer rocky planets with a wider orbit path.",
    orbit: "Fourth orbit",
    highlight: "Rocky planet"
  },
  Jupiter: {
    description: "Jupiter is drawn larger than the inner planets to suggest its scale.",
    orbit: "Fifth orbit",
    highlight: "Largest planet"
  },
  Saturn: {
    description: "Saturn continues the outer planet sequence with a slower, wider path.",
    orbit: "Sixth orbit",
    highlight: "Ringed planet asset"
  },
  Uranus: {
    description: "Uranus uses a distant orbit to help build depth across the animation.",
    orbit: "Seventh orbit",
    highlight: "Ice giant"
  },
  Neptune: {
    description: "Neptune sits near the edge of the main planetary system.",
    orbit: "Eighth orbit",
    highlight: "Outer ice giant"
  },
  Pluto: {
    description: "Pluto closes the animation with the widest orbit in the scene.",
    orbit: "Outer dwarf-planet path",
    highlight: "Dwarf planet"
  }
};

const scene = document.querySelector(".scene");
const solarSystem = document.querySelector(".container");
const starLayer = document.querySelector("#stars");
const toggleMotionButton = document.querySelector("#toggle-motion");
const resetButton = document.querySelector("#reset-view");
const speedControl = document.querySelector("#speed-control");
const speedValue = document.querySelector("#speed-value");
const planetName = document.querySelector("#planet-name");
const planetDescription = document.querySelector("#planet-description");
const planetOrbit = document.querySelector("#planet-orbit");
const planetHighlight = document.querySelector("#planet-highlight");
const selectableBodies = document.querySelectorAll("[data-planet]");

function createStars(count = 450) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const star = document.createElement("span");
    const size = Math.random() * 2 + 0.5;

    star.className = "star";
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.setProperty("--opacity", (Math.random() * 0.65 + 0.25).toFixed(2));
    star.style.setProperty("--twinkle-duration", `${(Math.random() * 2.5 + 1.5).toFixed(2)}s`);
    star.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;

    fragment.appendChild(star);
  }

  starLayer.replaceChildren(fragment);
}

function updatePlanetInfo(body) {
  const name = body.dataset.planet;
  const fact = planetFacts[name];

  if (!fact) {
    return;
  }

  selectableBodies.forEach((item) => item.classList.remove("selected"));
  body.classList.add("selected");

  planetName.textContent = name;
  planetDescription.textContent = fact.description;
  planetOrbit.textContent = fact.orbit;
  planetHighlight.textContent = fact.highlight;
}

function updateSpeed() {
  const speed = Number(speedControl.value);
  const speedLabel = Number.isInteger(speed) ? speed.toFixed(0) : speed.toFixed(2).replace(/0$/, "");

  solarSystem.style.setProperty("--speed", speed);
  speedValue.textContent = `${speedLabel}x`;
}

function toggleMotion() {
  const isPaused = scene.classList.toggle("paused");

  toggleMotionButton.textContent = isPaused ? "Resume" : "Pause";
}

function resetView() {
  scene.classList.remove("paused");
  toggleMotionButton.textContent = "Pause";
  speedControl.value = "1";
  updateSpeed();
  updatePlanetInfo(document.querySelector("[data-planet='Sun']"));
}

selectableBodies.forEach((body) => {
  body.addEventListener("click", (event) => {
    event.stopPropagation();
    updatePlanetInfo(body);
  });

  body.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      updatePlanetInfo(body);
    }
  });
});

toggleMotionButton.addEventListener("click", toggleMotion);
resetButton.addEventListener("click", resetView);
speedControl.addEventListener("input", updateSpeed);

createStars();
updateSpeed();
updatePlanetInfo(document.querySelector("[data-planet='Sun']"));
