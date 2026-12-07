# Nutria FMV website

The website of Nutria FMV, at https://nutria.rigascg.com: the front page
(with the box where phones enter a room code to vote), downloads, and the
documentation of the Maker and the Player, in English, Greek and French.
Built with MkDocs and Material for MkDocs.

## Layout

- `docs/index.md`: the front page. `docs/download.md`: downloads.
- `docs/docs/`: the documentation.
- `docs/el/`, `docs/fr/`: the same pages in Greek and French (a page
  missing there shows in English).
- `docs/javascripts/join.js`: the room-code box (sends phones to
  `join.nutria.rigascg.com/<CODE>`, the voting server in the Maker's
  repository).
- `docs/CNAME`: the site's domain, for GitHub Pages.

A new page (an FAQ, say) is a Markdown file in `docs/` (and its
translations), listed in `nav` in `mkdocs.yml`.

## Working on it

```sh
python -m venv venv
venv\Scripts\pip install -r requirements.txt
venv\Scripts\mkdocs serve          # http://127.0.0.1:8000, reloads on save
```

## Publishing

```sh
venv\Scripts\mkdocs gh-deploy --force
```

builds the site and pushes it to the `gh-pages` branch, which GitHub Pages
serves at nutria.rigascg.com (DNS: a CNAME record `nutria` pointing to
`k-pasta.github.io`, at Squarespace).
