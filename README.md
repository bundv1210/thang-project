# 🪐 BUNDV Solar System Template

![BUNDV Solar System Template](preview.png)

An immersive, animated single-page website that takes visitors on a cinematic tour through the eight planets of our Solar System. Built with **pure HTML, CSS and JavaScript** — no frameworks, no build step.

![Made with](https://img.shields.io/badge/Made%20with-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-7b5cff)

## ✨ Features

- **Animated starfield** rendered on a `<canvas>` with twinkling, drifting stars
- **Interactive orbit system** — each planet revolves at its own speed; click any body for details
- **Planet detail modal** with a zoomed, rotating planet rendered from **procedurally-generated textures** (canvas) plus stats (diameter, day length, year, moons)
- **Scroll-reveal animations** and animated stat counters
- **Glassmorphism cards**, gradient text, nebula glow and a cursor light effect
- **Fully responsive** with a mobile slide-in menu
- Respects `prefers-reduced-motion` for accessibility

## 📁 Project structure

```
.
├── index.html            # Markup
├── css/
│   └── style.css         # All styling & animations
├── js/
│   ├── planet-textures.js # Procedural textures + rotating sphere renderer
│   └── script.js          # Starfield, orbits, modal, scroll effects
├── preview.png           # Social / README banner
├── LICENSE               # MIT
├── .gitignore
└── README.md
```

## 🚀 Getting started

Just open `index.html` in any modern browser — no dependencies required.

To serve it locally:

```bash
# Python
python -m http.server 8000
# then visit http://localhost:8000
```

## 🌍 Deploy on GitHub Pages

1. Push this folder to a new GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, choose the `main` branch and `/ (root)` folder.
4. Save — your site goes live at `https://<username>.github.io/<repo>/`.

## 🎨 Customising

- Planet data (names, colours, sizes, orbit speeds, descriptions, stats) lives in the `PLANETS` array at the top of `js/script.js`.
- Theme colours are CSS variables in `:root` inside `css/style.css`.

> Note: orbital distances and speeds are stylised for visual effect, not drawn to scale.

## 📄 License

Free to use and modify. Attribution appreciated but not required.

---

Made with ✦ by **BUNDV**
