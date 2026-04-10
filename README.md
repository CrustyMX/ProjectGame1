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

This folder is its own Git repository (branch `main`, initial commit is already done).

**Option A — GitHub website:** Create a new empty repository (no README/license if you want a clean first push), then:

```bash
cd ProjectGame1
git remote add origin https://github.com/YOUR_USER/ProjectGame1.git
git push -u origin main
```

**Option B — GitHub CLI** (`gh` installed and logged in):

```bash
cd ProjectGame1
gh repo create ProjectGame1 --public --source=. --remote=origin --push
```

Set your commit author in this repo if needed (before pushing):

```bash
git config user.name "Your Name"
git config user.email "you@example.com"
```
