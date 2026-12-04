# Allan Kerry — The Key Ball

An interactive one-page portfolio concept built with HTML, CSS 3D transforms and vanilla JavaScript. The central sphere is assembled from individual CSS keycaps; no WebGL or image assets are required.

## Run locally

No build step or dependency installation is required.

1. Extract the project folder.
2. Open `index.html` in a modern browser, or run a local static server:

   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000`.

## Interaction

- Drag the key ball to rotate it; release to let it ease back toward the front.
- Hover, focus or click a key to update the information card.
- Use the navigation buttons to bring a relevant key forward.
- Use the toolkit chips to inspect HTML, CSS, JavaScript, React, Figma and other skills.
- “See my work” selects the projects key; “Spell it again” returns to the PORTFOLIO view.
- “Let's Talk” opens an email to `allankerry100@gmail.com`.

## Portfolio content

The project uses Allan Kerry's supplied portfolio context: Web Designer & Developer; website concept categories for Hotel, Restaurant, Real Estate, Corporate and School; and skills/tools including HTML, CSS, JavaScript, React and Figma. These are presented as concepts and capabilities, not as invented client work or performance statistics.

## Structure

```text
allan-kerry-keyball/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── screenshots/
```

## Technical notes

- CSS 3D transforms create the keycap sphere; JavaScript generates the keycaps and manages pointer interaction.
- Responsive layouts adapt the desktop three-column composition into a stacked mobile layout.
- `prefers-reduced-motion` disables continuous motion and shortens transitions.
- Google Fonts are loaded online; a system sans-serif fallback is provided.
- The wordmark is typographic, so no third-party logo image is needed.

## Before publishing

Review the project descriptions and add live project URLs when available. Confirm the contact email and replace concept labels with final project names as your portfolio grows.
