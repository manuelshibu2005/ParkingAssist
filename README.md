# Smart Parking Assistant – Website

A simple, light-mode presentation website for the **Smart Parking Assistant** Arduino project (purple / white / neon-green theme).

## Files
- `index.html` – page content and structure
- `styles.css` – styling
- `script.js` – small interactions (mobile menu + animated hero demo)
- `demo.mp4` – demo video (already included)

## View the website
### Option 1: Open directly
Double-click `index.html` to open it in your browser.

### Option 2: Run a local server (recommended)
From this `website` folder:

```bash
python3 -m http.server 8000
```

Then open: `http://localhost:8000`

## Add a project photo
1. Copy your photo into this `website` folder (for example: `photo.jpg`).
2. In `index.html`, find the **"Project Photo"** placeholder and replace the whole `<div class="media-placeholder" ...> ... </div>` block with:

```html
<img class="media-image" src="photo.jpg" alt="Smart Parking Assistant project photo" />
```

## Replace the demo video (optional)
- Replace `demo.mp4` with your own video (keep the same name), or
- Update the `<source src="demo.mp4" ...>` line in `index.html` to match your filename.

## Notes
- The page is responsive (works on desktop and mobile).
- The live distance panel in the hero is a simulated preview for presentation; the real readings come from the Arduino/Swing app.
