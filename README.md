# 💍 One Month of Forever — Romantic Anniversary Website

A cinematic, luxury romantic single-page website celebrating your 1-month engagement anniversary.

## 📁 File Structure

```
/
├── index.html        ← Main page
├── style.css         ← All styling & animations
├── script.js         ← GSAP, particles, interactions
└── assets/
    └── music.mp3     ← Add your romantic instrumental here
```

## 🚀 How to Run

**Option 1 — VS Code Live Server (Recommended)**
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

**Option 2 — Python (any machine with Python 3)**
```bash
python3 -m http.server 8080
```
Then open: http://localhost:8080

**Option 3 — Node.js**
```bash
npx serve .
```

> ⚠️ Do NOT open index.html directly as a file (file://) — particles.js needs a server.

---

## 🎵 Adding Background Music

1. Find a royalty-free romantic instrumental (suggestions below)
2. Name it `music.mp3` and place in the `assets/` folder
3. Click the "Play Music" button on the website

**Suggested free music sources:**
- https://pixabay.com/music/ (search: romantic piano, love instrumental)
- https://freemusicarchive.org (search: ambient romantic)
- https://incompetech.filmmusic.io (Kevin MacLeod — "Romantique")

---

## 📸 Adding Real Photos

Open `style.css` and find the `.frame-img-1` through `.frame-img-5` classes:

```css
.frame-img-1 {
  background-image: url('assets/photo1.jpg');  /* ← add this */
  background-size: cover;
  background-position: center;
}
```

Place your photos in the `assets/` folder and reference them this way.

---

## ✏️ Personalizing Names

In `index.html`, find:
```html
<span class="name-his">Your Name</span>
<span class="name-hers">Her Name</span>
```
Replace with your actual names.

---

## 🎨 Color Customization

Edit CSS variables at the top of `style.css`:
```css
--rose-gold: #c9956a;
--pink-glow: #f472b6;
--purple-glow: #a855f7;
```

---

## ♥ Made with love
