# Interactive Recipe Card with Animations

An interactive, animated recipe card built for the VaultofCodes internship — featuring collapsible ingredients and steps, a guided "Start Cooking" mode, hover effects, and a print-friendly layout.

🔗 **Live demo:** https://utkashpawar.github.io/Interactive-Recipe-Card-with-Animations/

## Featured Recipe

**Grandma's Fudge Chocolate Cake** — dense, glossy dessert card with prep time, serving size, and difficulty level displayed up front.

## Features

- 🍫 Clean, single-page recipe card layout — title, image, ingredients, steps, prep time, and serving size
- 🎯 **Show Ingredients** toggle — ingredients list is collapsed by default and expands on click
- ✅ Click-to-check ingredients off as you use them
- 🎯 **Show Steps** toggle — same collapse/expand behavior for the steps list
- 👨‍🍳 **Start Cooking** mode — highlights the first step, then advances through each step with a **Next Step** button
- 🖨️ **Print Recipe** — print-friendly CSS layout for a clean physical copy
- ✨ CSS hover effects and transitions on ingredients, steps, and buttons
- 📱 Fully responsive — sections stack vertically on mobile with readable text and images

## Tech Stack

- HTML5 (semantic structure, box model layout)
- CSS3 (transitions, hover states, media queries, print styles)
- Vanilla JavaScript (ES6+) — no frameworks or dependencies

## Project Structure

```
Interactive-Recipe-Card-with-Animations/
├── index.html      # Recipe card markup
├── style.css        # Layout, animations, responsive & print styles
├── script.js         # Toggle logic, Start Cooking flow, step highlighting
├── images/            # Recipe image assets
└── README.md
```

## Getting Started

1. Clone the repo
   ```bash
   git clone https://github.com/utkashpawar/Interactive-Recipe-Card-with-Animations.git
   cd Interactive-Recipe-Card-with-Animations
   ```
2. Open `index.html` in your browser — no build step required.
   - Tip: use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) VS Code extension for auto-reload while editing.

## How It Works

- **Ingredients / Steps toggles** — clicking "Show Ingredients" or "Show Steps" expands the respective section with a smooth CSS transition; clicking again collapses it.
- **Start Cooking** — clicking this button highlights the first step in the instructions list. Clicking **Next Step** moves the highlight forward one step at a time, guiding the user through the recipe in sequence.
- **Print Recipe** — triggers the browser's print dialog using a dedicated print stylesheet, so the printed page shows a clean, ink-friendly version of the card without buttons or interactive UI chrome.

## Customizing for a New Recipe

To reuse this card for a different recipe, update:
- Recipe title, description, prep time, servings, and difficulty in `index.html`
- The dish image in `images/`
- The ingredients and steps arrays/lists in `script.js` (or directly in the HTML, depending on how content is sourced)

## Deployment

Deployed with [GitHub Pages](https://pages.github.com/) — auto-builds from the `main` branch.

## Credits

From Vault of Codes — Internship Assignment 2.
