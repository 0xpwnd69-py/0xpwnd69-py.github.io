import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const domain = 'https://0xpwnd69-py.github.io';
const github = 'https://github.com/0xpwnd69-py';
const arrow = '<span aria-hidden="true">↗</span>';
const pages = {
  '/': {
    title: 'Field Notes by 0xPwnd',
    description: 'An independent practice in simulations, Android diagnostics, and local-first developer tools.',
  },
  '/studies/basinroom/': {
    title: 'Basinroom | Field Notes',
    description: 'How Basinroom makes surface runoff visible, repeatable, and open to inspection.',
  },
  '/studies/android/': {
    title: 'From device to diagnosis | Field Notes',
    description: 'How Nightwire and Logwake turn two Android captures into inspectable regression evidence.',
  },
  '/practice/': {
    title: 'Practice | Field Notes',
    description: 'How 0xPwnd builds local-first tools and makes the workings visible.',
  },
  '/contact/': {
    title: 'Contact | Field Notes',
    description: 'Start a conversation about experiments, tools, and independent software.',
  },
};

const work = [
  { index: '01', label: 'Basinroom', area: 'Simulation', summary: 'Two landscapes. One storm. A comparison you can inspect.', link: '/studies/basinroom/', action: 'Read study' },
  { index: '02', label: 'From device to diagnosis', area: 'Android', summary: 'Capture a run in Nightwire and compare it in Logwake.', link: '/studies/android/', action: 'Read study' },
  { index: '03', label: 'Warden', area: 'Defensive tooling', summary: 'Review local files and Git changes for leaked secrets.', link: github + '/warden', action: 'Source' },
  { index: '04', label: '0xKit', area: 'Browser utilities', summary: 'Format, compare, and test things locally in your tab.', link: domain + '/0xkit/', action: 'Open app' },
  { index: '05', label: 'hex8', area: 'Systems', summary: 'Run CHIP-8 cartridges and watch the machine work.', link: domain + '/hex8/', action: 'Open app' },
];

function layout(path, body, options = {}) {
  const meta = pages[path] || { title: 'Page not found | Field Notes', description: 'Return to the Field Notes index.' };
  const image = options.image || '/assets/field-social.jpg';
  const active = section => path.startsWith(section) ? ' aria-current="page"' : '';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#141b16">
  <meta name="description" content="${meta.description}">
  ${options.notFound ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${domain}${path}">`}
  <meta property="og:type" content="${path.startsWith('/studies/') ? 'article' : 'website'}">
  <meta property="og:title" content="${meta.title}">
  <meta property="og:description" content="${meta.description}">
  <meta property="og:url" content="${domain}${path}">
  <meta property="og:image" content="${domain}${image}">
  <meta property="og:image:alt" content="${options.imageAlt || 'Layered terrain specimen in raking studio light'}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <title>${meta.title}</title>
  <link rel="stylesheet" href="/styles.css">
  ${options.interactive ? '<script type="module" src="/site/ledger.mjs"></script>\n  ' : ''}<link rel="icon" href="/assets/field-mark.svg" type="image/svg+xml">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="mast shell">
    <a class="brand" href="/" aria-label="Field Notes · home"><img src="/assets/field-mark.svg" width="28" height="28" alt=""><strong>0xPwnd</strong><span>Field Notes</span></a>
    <nav aria-label="Primary"><a href="/#work">Work</a><a href="/practice/"${active('/practice/')}>Practice</a><a href="/contact/"${active('/contact/')}>Contact</a></nav>
    <a class="mast-source" href="${github}">GitHub ${arrow}</a>
  </header>
  <main id="main">${body}</main>
  <footer class="footer shell">
    <a class="brand" href="/"><img src="/assets/field-mark.svg" width="25" height="25" alt=""><strong>0xPwnd</strong><span>Field Notes</span></a>
    <div><a href="/#work">Work index</a><a href="/contact/">Contact</a><a href="${github}">GitHub ${arrow}</a></div>
  </footer>
</body>
</html>
`;
}

function indexRows() {
  return work.map(item => `<li><a href="${item.link}">
    <span class="index-number" aria-hidden="true">${item.index}</span><span class="index-name">${item.label}</span>
    <span class="index-area">${item.area}</span><span class="index-summary">${item.summary}</span>
    <span class="index-action">${item.action} ${arrow}</span>
  </a></li>`).join('\n');
}

const home = `
  <section class="lead shell" aria-labelledby="lead-title">
    <div class="lead-copy">
      <p class="eyebrow"><span class="dot"></span> Independent software practice</p>
      <h1 id="lead-title">Systems<br>made <em>visible.</em></h1>
      <p>I build software for seeing what a system is doing, from rain moving across a landscape to a failure emerging in an Android log.</p>
      <div class="actions"><a class="button primary" href="/studies/basinroom/">Explore Basinroom ${arrow}</a><a class="text-link" href="#work">Browse the work <span aria-hidden="true">↓</span></a></div>
    </div>
    <figure class="lead-image">
      <picture>
        <source media="(max-width: 640px)" srcset="/assets/field-specimen-small.webp">
        <img src="/assets/field-specimen.webp" width="1440" height="960" alt="An imagined layered relief model, with a pale stream winding through a dark green valley." fetchpriority="high">
      </picture>
      <figcaption><span>Study 01</span><a href="/studies/basinroom/">Basinroom <span aria-hidden="true">↗</span></a><span>Surface water</span></figcaption>
    </figure>
  </section>
  <section class="work shell" id="work">
    <div class="rule-title"><h2>Selected work</h2><span>Project index</span></div>
    <ol class="index">${indexRows()}</ol>
  </section>
  <section class="feature-band shell" aria-labelledby="method-title">
    <p class="eyebrow">The practice</p>
    <div><h2 id="method-title">Give the reader a way to check.</h2><p>A run should be repeatable, an error inspectable, and an export usable outside the app that made it.</p><a class="text-link" href="/practice/">How I work ${arrow}</a></div>
  </section>`;

function study({ number, type, title, summary, actions, image, body, next }) {
  return `
  <article class="study">
    <header class="study-heading shell">
      <a class="back text-link" href="/#work"><span aria-hidden="true">←</span> Work index</a>
      <p class="eyebrow">Study ${number} <span> / </span> ${type}</p>
      <h1>${title}</h1>
      <p class="standfirst">${summary}</p>
      <div class="actions">${actions}</div>
    </header>
    <figure class="study-plate shell">
      <img src="/assets/${image.file}" width="${image.width}" height="${image.height}" alt="${image.alt}" fetchpriority="high">
      <figcaption>${image.caption}</figcaption>
    </figure>
    <div class="study-body shell">${body}</div>
    <aside class="next-study shell"><span class="eyebrow">Next study</span><a href="${next.link}">${next.title} ${arrow}</a></aside>
  </article>`;
}

const basin = study({
  number: '01', type: 'Simulation', title: 'Basinroom', summary: 'An editable landscape, an inspectable rainfall model, and two versions of the same storm.',
  actions: `<a class="button primary" href="${domain}/basinroom/">Open the studio ${arrow}</a><a class="text-link" href="${github}/basinroom">Read the source ${arrow}</a>`,
  image: {
    file: 'basinroom-studio.webp', width: 1440, height: 1000,
    alt: 'Basinroom showing the library courtyard baseline and planted proposal, with maps, shared time controls, and a water balance.',
    caption: 'Library courtyard preset · Both landscapes receive the same storm.',
  },
  body: `
      <aside class="contents"><h2>In this study</h2><a href="#question">The question</a><a href="#model">The model</a><a href="#evidence">The result</a></aside>
      <div class="prose">
        <section id="question"><p class="eyebrow">01 / The question</p><h2>Where does the water go?</h2>
          <p>Take a paved courtyard and cut a shallow planted channel alongside it. It’s easy to say that water will soak in. It’s harder to see what happens to the water that doesn’t.</p>
          <p>Basinroom lets you edit the ground and the surface, then run the same storm over both versions. Pause the comparison before or after the rain, inspect a cell, or save the full experiment to revisit later.</p></section>
        <section id="model"><p class="eyebrow">02 / The model</p><h2>Keep a ledger for the rain.</h2>
          <ol class="flow" aria-label="Architecture"><li>Editable grid</li><li>Simulation worker</li><li>Two water ledgers</li></ol>
          <p>A bounded grid and two landscapes are serialized to a project file. The worker applies rain, accounts for infiltration, and transfers water between cells using their water-surface heights. Marked edge outlets drain the surface. Maps and the CSV use the same run results.</p>
          <p>The model is for learning with synthetic terrain. It omits drainage pipes, groundwater, and calibrated soil data.</p></section>
        <section id="evidence"><p class="eyebrow">03 / The result</p><h2>Less outflow, a deeper pool.</h2>
          <p>At minute 60 in the courtyard example, outlet volume fell from 176.3 to 149.4 m³ after adding and lowering the planted strip. At the same moment the deepest remaining cell increased from 275.3 to 283.2 mm.</p>
          <table class="evidence"><thead><tr><th scope="col">At minute 60</th><th scope="col">Baseline</th><th scope="col">Proposal</th></tr></thead><tbody><tr><th scope="row">Outlet volume</th><td>176.3 m³</td><td>149.4 m³</td></tr><tr><th scope="row">Infiltration</th><td>75.3 m³</td><td>111.5 m³</td></tr><tr><th scope="row">Maximum current depth</th><td>275.3 mm</td><td>283.2 mm</td></tr></tbody></table>
          <figure class="ledger" id="courtyard-ledger" hidden>
            <figcaption><strong>Replay the water ledger</strong><span>Library courtyard · 72 mm/h for 30 min</span></figcaption>
            <label class="ledger-time"><span>Elapsed time</span><input id="ledger-time" type="range" min="0" max="60" value="60"><output for="ledger-time" id="ledger-minute">60 min</output></label>
            <div class="ledger-runs" id="ledger-runs"></div>
            <ul class="ledger-key"><li>Infiltrated</li><li>On the surface</li><li>Left via outlet</li></ul>
          </figure>
          <p>That tradeoff is the reason the study keeps the maps and ledger side by side. Overall storage fell, but it continued to collect in a low point.</p></section>
      </div>`,
  next: { title: 'From device to diagnosis', link: '/studies/android/' },
});

const android = study({
  number: '02', type: 'Android diagnostics', title: 'From device to diagnosis.',
  summary: 'Nightwire captures what the device observed. Logwake makes the differences between two captures inspectable.',
  actions: `<a class="button primary" href="${domain}/logwake/">Try Logwake ${arrow}</a><a class="text-link" href="${github}/Nightwire">Nightwire source ${arrow}</a>`,
  image: {
    file: 'logwake-studio.webp', width: 1440, height: 1000,
    alt: 'Logwake comparing its two sample Android captures and listing new and increased errors.',
    caption: 'Logwake workspace · Synthetic captures included in the demo.',
  },
  body: `
      <aside class="contents"><h2>In this study</h2><a href="#capture">Capture</a><a href="#compare">Compare</a><a href="#verify">Verify</a></aside>
      <div class="prose">
        <section id="capture"><p class="eyebrow">01 / Capture</p><h2>Keep the timestamps.</h2>
          <p>Nightwire manages authorized Android devices over wireless ADB and exports filtered Logcat events in threadtime format. Timestamps, process and thread IDs, priority, and tags stay with the events. The export drops an incomplete final line when the ADB output limit is hit.</p></section>
        <section id="compare"><p class="eyebrow">02 / Compare</p><h2>Make two runs comparable.</h2>
          <ol class="flow" aria-label="Architecture"><li>Nightwire capture</li><li>Logwake alignment</li><li>Event groups and report</li></ol>
          <p>Logwake can align captures around the first matching scenario marker and clip them to the same time window. It groups events by severity, tag, and normalized message. A result can lead you back to the first matching source line in each capture.</p>
          <p>The browser worker and Node CLI share the comparison implementation. The export keeps counts and relative positions without messages, tags, filenames, or absolute times.</p></section>
        <section id="verify"><p class="eyebrow">03 / Verify</p><h2>Show the result and its source.</h2>
          <p>In the published sample, a request deadline error rises from one occurrence to three, and two other error groups appear. The UI reports three error regressions across 19 events. The sample is synthetic. The Nightwire-to-Logwake workflow has mocked ADB and browser verification, with physical Android device testing still open.</p>
          <p><a href="${github}/logwake/releases/tag/v0.1.1">Logwake release notes ${arrow}</a> · <a href="${github}/Nightwire/pull/2">Nightwire capture export PR ${arrow}</a></p></section>
      </div>`,
  next: { title: 'Basinroom', link: '/studies/basinroom/' },
});

const practice = `
  <article class="reading shell">
    <p class="eyebrow">Practice</p>
    <h1>Software you<br>can inspect.</h1>
    <p class="standfirst">I’m 0xPwnd. I work in JavaScript and Python, usually where a small model, a careful interface, or a good file format can make a system easier to understand.</p>
    <div class="reading-list">
      <section><h2>Start with a real question.</h2><p>In Basinroom, that question is where rain ends up after you change the ground. In Logwake, it’s what became worse between two device runs. I try to give each project a question that can survive outside a demo.</p></section>
      <section><h2>Make the result reproducible.</h2><p>Share the experiment as a file, surface the inputs, and put the critical behavior in tests. A picture is useful when somebody can explain how it was made.</p></section>
      <section><h2>Keep the parts usable on their own.</h2><p>A browser and a CLI can share an engine. A device workstation can save a capture that a different tool opens. Projects should connect where the data format earns the connection.</p></section>
    </div>
    <div class="actions"><a class="button primary" href="/#work">View the work ${arrow}</a><a class="text-link" href="/contact/">Get in touch ${arrow}</a></div>
  </article>`;

const contact = `
  <article class="reading contact shell">
    <p class="eyebrow">Contact</p>
    <h1>Compare notes.</h1>
    <p class="standfirst">I’m interested in thoughtful experiments, concrete bug reports, and tools that make a complicated process easier to see.</p>
    <div class="reading-list">
      <section><h2>Ideas and collaboration</h2><p>Start a discussion with the context, a link or example, and what you’d like to explore together.</p><a class="text-link" href="${github}/0xpwnd69-py.github.io/discussions">Open GitHub Discussions ${arrow}</a></section>
      <section><h2>Report an issue</h2><p>Use the project’s issue tracker. Include the version, steps to reproduce, and a small example with personal information removed.</p><a class="text-link" href="${github}/basinroom/issues">Basinroom issues ${arrow}</a> <a class="text-link" href="${github}/logwake/issues">Logwake issues ${arrow}</a></section>
    </div>
  </article>`;

const notFound = `<section class="reading shell"><p class="eyebrow">404</p><h1>Page not found.</h1><p class="standfirst">Continue from the work index.</p><a class="button primary" href="/#work">Open the index ${arrow}</a></section>`;

const output = {
  'index.html': layout('/', home),
  'studies/basinroom/index.html': layout('/studies/basinroom/', basin, { image: '/assets/basinroom-social.jpg', imageAlt: 'Basinroom’s paired rainfall simulation maps', interactive: true }),
  'studies/android/index.html': layout('/studies/android/', android, { image: '/assets/android-social.jpg', imageAlt: 'Logwake showing changes between Android captures' }),
  'practice/index.html': layout('/practice/', practice),
  'contact/index.html': layout('/contact/', contact),
  '404.html': layout('/404.html', notFound, { notFound: true }),
  'robots.txt': `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`,
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages).map(path => `  <url><loc>${domain}${path}</loc></url>`).join('\n')}\n</urlset>\n`,
};

for (const [file, content] of Object.entries(output)) {
  const location = join(root, file);
  await mkdir(dirname(location), { recursive: true });
  await writeFile(location, content);
}
