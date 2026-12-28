# Field Notes by 0xPwnd

[Field Notes](https://0xpwnd69-py.github.io/) is the portfolio and case-study site for 0xPwnd. It links the project index, two technical studies, and the practice and contact pages.

- [Basinroom study](https://0xpwnd69-py.github.io/studies/basinroom/) explains the model and replays the synthetic courtyard run.
- [Android diagnostics study](https://0xpwnd69-py.github.io/studies/android/) shows how Nightwire exports device events for Logwake.

## Run and verify

Use Node.js 22 or newer and any static web server.

```sh
npm run build
npm test
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/`. The generator in `site/build.mjs` emits semantic HTML, canonical URLs, social metadata, a sitemap, and a 404 page. GitHub Pages serves the committed output. Tests check local anchors, asset paths, canonical URLs, and crawler metadata. The work index and studies are useful without scripting. The Basinroom study enhances its static results table with an interactive replay when JavaScript is available.

## Reproduce the case-study data

Clone Basinroom next to this repository, then run:

```sh
node site/build-ledger.mjs ../basinroom
```

The two study screenshots are captures of the running applications with synthetic inputs. `assets/field-specimen.webp` is an original generated illustration of a relief model, not model output or a photograph of a surveyed site. Space Grotesk is distributed under the SIL Open Font License, included in `assets/space-grotesk.OFL.txt`.

The site source is MIT licensed.
