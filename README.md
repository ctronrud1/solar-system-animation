# Solar System Animation

## Overview

Solar System Animation is a static front-end project that visualizes the solar system using HTML, CSS, JavaScript, and image assets. The page places the sun at the center of the screen, draws orbital paths around it, and animates each planet along its own circular route. A small JavaScript function generates a randomized star field so the scene feels more dynamic when the page loads.

The project is intentionally lightweight: it does not use a framework, package manager, or build process. Instead, it focuses on core web development fundamentals such as document structure, CSS positioning, pseudo-elements, animation timing, image handling, and simple DOM manipulation.

## Features

- Animated sun, planets, and moon using CSS keyframes
- Separate orbital paths for Mercury through Pluto
- Planet image assets applied through CSS backgrounds
- Pause, resume, reset, and speed controls for the animation
- Clickable and keyboard-selectable planets with an information panel
- JavaScript-generated star field with randomized placement and twinkling
- Single-page static site that runs directly in the browser
- No external dependencies or installation required beyond a web browser

## How It Works

The HTML file defines the main scene structure: a central container, the sun, and one element for each orbiting body. Most of the visual behavior is handled in `style.css`. Each planet element is positioned absolutely inside the solar system container, then animated with a shared `orbit` keyframe that rotates the element around the center point.

The visible planet images are added with CSS `::before` pseudo-elements. This keeps the HTML simple while allowing each planet to have its own size, position, and image. The moon is nested inside the earth orbit so it can rotate around Earth while Earth rotates around the sun.

The `script.js` file now handles the interactive behavior. It stores planet facts in a JavaScript object, listens for click and keyboard events on each planet, and updates the information panel when a new body is selected. It also connects the pause, reset, and speed controls to the CSS animation system by changing classes and CSS custom properties.

The star field is also generated in JavaScript. When the page loads, the script creates many small `span` elements, assigns randomized positions, sizes, opacity values, and twinkle durations, then inserts them into the background star layer.

## Installation Instructions

No package manager or build step is required. Clone or download the repository, then open the project folder locally.

```sh
git clone https://github.com/charlietronrud/solar-system-animation.git
cd solar-system-animation
```

## Usage Instructions

Open `index.html` in a web browser.

```sh
open index.html
```

The animation starts automatically when the page loads.

You can also open the file manually by double-clicking `index.html` from the project folder.

Use the controls at the top of the page to pause, resume, reset, or adjust the orbit speed. Selecting a planet updates the information panel with details about that body.

## Project Structure

```text
solar-system-animation/
  Images/
    earth.png
    jupiter.png
    mars.png
    mercury.png
    moon.png
    neptune.png
    pluto.png
    saturn.png
    sun.png
    uranus.png
    venus.png
  index.html
  script.js
  style.css
```

## Customization Ideas

This project can be extended in several directions:

- Add labels that appear when hovering over each planet
- Make orbital speeds more proportional to real planetary periods
- Add accessibility improvements such as reduced-motion support
- Add more detailed planet data such as diameter, distance from the sun, and orbital period
- Add elliptical orbits instead of perfect circles

## Portfolio Context

I chose this project because it demonstrates how much can be built with the core browser technologies alone. Even though the project is small, it required careful coordination between HTML structure, CSS layout, animation timing, and JavaScript-generated visual elements. It represents an early front-end exercise in turning static code into an interactive visual experience.
