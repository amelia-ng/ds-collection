# Data Science Archive

Built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/). Archive personal study notes, project description, and more.

## Write

Add Markdown files under `docs/<section>/`. They appear in the sidebar automatically.
Section order lives in `docs/.nav.yml`. The formatting cheat sheet is at `docs/guide.md`.

## Preview locally

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve        # http://127.0.0.1:8000
```

## Publish

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.
One-time setup: in the repo go to **Settings → Pages → Source** and pick **GitHub Actions**.

Push Command: 

```bash
git add -A && git commit -m "Add notes on X" && git push
```