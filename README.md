# Switchyard by 0xPwnd

[Open the studio](https://0xpwnd69-py.github.io/). The play desk includes a rotatable trefoil, a four-frame pixel editor, and a threshold experiment with a fixed signal. Save the current artwork as an SVG or share a link that reopens its settings and edited frames. All three run in the browser.

The work index covers Basinroom, hex8, Logwake, Nightwire, Warden, and 0xKit. The [landscape study](https://0xpwnd69-py.github.io/studies/basinroom/) replays a courtyard experiment. The [Android study](https://0xpwnd69-py.github.io/studies/android/) follows a capture from Nightwire into Logwake.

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