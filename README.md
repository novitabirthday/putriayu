# Novita.exe — The Little Museum

A responsive birthday microsite built with vanilla HTML5, CSS3, and JavaScript ES modules. No framework, backend, or database required.

## Run locally

Because the project uses JavaScript modules, run it through a local web server (do not open `index.html` directly with `file://`).

**Option A — VS Code**
1. Open this folder in VS Code.
2. Install/enable the Live Server extension.
3. Right-click `index.html` → **Open with Live Server**.

**Option B — Python**
From this folder, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Personalize before sharing

### 1. Add photos
Put your photos in `assets/images/memories/` and name them:

- `memory-01.jpg`
- `memory-02.jpg`
- `memory-03.jpg`
- `memory-04.jpg`
- `memory-05.jpg`
- `memory-06.jpg`

Then edit captions and paths in `js/config.js`. JPG, PNG, and WebP are supported by browsers; if you use another extension, update the path too.

### 2. Add music
Put a music file you are allowed to use in `assets/music/` and name it `birthday-song.mp3`, or update `track.src` in `js/config.js`. Browsers require a user click before audio can play; the site intentionally does not autoplay.

### 3. Personalize messages
Edit `secrets` and `letter` in `js/config.js`. The birthday letter is generated from the `letter` object in that file. The wishes section is in `index.html` and can also be edited there.

### 4. Change the mini game
The game duration and scoring are in `js/game.js`. The default round lasts 15 seconds.

## Publish online

This is a static website. You can publish the folder using GitHub Pages or Netlify. Upload the complete project folder; keep the `css`, `js`, and `assets` folders alongside `index.html`.

## Notes

- The gallery intentionally displays cute placeholders if an image file has not been added yet.
- The music player remains ready but silent until the MP3 is added.
- Google Fonts are loaded online; system fallback fonts are provided.
- The site stores no personal data and uses no analytics or third-party tracking.
