# ProjectGame1

A small browser **Snake** game: no build step, plain HTML/CSS/JavaScript.

## Play locally

Open `index.html` in your browser, or from this folder run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Controls

- **Arrow keys** — move
- **Space** — restart after game over

High score is stored in `localStorage` in your browser.

## GitHub

This folder is its own Git repository. Create a new empty repository on GitHub, then:

```bash
cd ProjectGame1
git remote add origin https://github.com/YOUR_USER/ProjectGame1.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USER` and the repo name if yours differs.
