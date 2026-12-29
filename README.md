# Govinda Parajuli / 0xPwnd

[Personal portfolio](https://0xpwnd69-py.github.io/) with a nine-key navigator, seven searchable projects, an about page, and public contact links. The [Switchyard play desk](https://0xpwnd69-py.github.io/play/) supports export and shareable prints. Previously shared print URLs on the homepage open the same exhibit.

## Run and verify

Use Node.js 22 or newer and a static web server.

```sh
npm test
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/`. The build writes static HTML, three illustrated prints, a sitemap, and a 404 page. GitHub Pages serves the committed output. The project index and studies work without scripting.

`site/instruments.mjs` supplies the geometry used by the live canvas, static illustrations, and SVG download. `site/share-print.mjs` validates and encodes the visitor’s selection in the URL. `site/switchyard.mjs` handles the controls, input, and playback. Motion pauses when the desk leaves view. The initial exhibit respects reduced motion.

## Reproduce the case-study data

Clone Basinroom next to this repository, then run:

```sh
node site/build-ledger.mjs ../basinroom
```

The case-study screenshots use the running applications and synthetic inputs. The Basinroom cover is a generated illustration of a relief model. Space Grotesk is distributed under the SIL Open Font License in `assets/space-grotesk.OFL.txt`. The site source is MIT licensed.