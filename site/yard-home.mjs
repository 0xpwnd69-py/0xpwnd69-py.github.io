const github='https://github.com/0xpwnd69-py';
const hosted='https://0xpwnd69-py.github.io';
const projects=[
  {name:'Basinroom',group:'play',type:'Landscape simulation',cover:'basin',summary:'Reshape a courtyard, send the same storm over both versions, and follow the water.',url:'/studies/basinroom/',action:'Read the study'},
  {name:'hex8',group:'play',type:'Virtual machine',cover:'hex',summary:'Load a CHIP-8 cartridge and step through the instructions lighting up the display.',url:hosted+'/hex8/',action:'Open emulator'},
  {name:'Logwake',group:'inspect',type:'Android diagnostics',cover:'log',summary:'Line up two Android captures and inspect what started failing between runs.',url:'/studies/android/',action:'Read the study'},
  {name:'Nightwire',group:'inspect',type:'Android workstation',cover:'wire',summary:'Manage an authorized device over wireless ADB and export its filtered logs.',url:github+'/Nightwire',action:'View source'},
  {name:'Warden',group:'inspect',type:'Code review',cover:'ward',summary:'Check staged changes for accidentally committed secrets before they leave the machine.',url:github+'/warden',action:'View source'},
  {name:'0xKit',group:'play',type:'Browser workbench',cover:'kit',summary:'Format JSON, compare text, and try regular expressions with local browser tools.',url:hosted+'/0xkit/',action:'Open workbench'}
];
function cover(name){
  if(name==='basin')return '<img src="/assets/field-specimen-small.webp" width="640" height="427" loading="lazy" alt="">';
  if(name==='hex')return '<img src="/assets/sprite-print.svg" width="640" height="400" loading="lazy" alt="">';
  if(name==='log')return '<img src="/assets/signal-print.svg" width="640" height="400" loading="lazy" alt="">';
  return '<span class="glyph glyph-'+name+'">'+({wire:'≋',ward:'[•]',kit:'{ }'}[name])+'</span>';
}
export const home = `
<section class="floor shell" aria-labelledby="studio-title">
  <div class="intro">
    <p class="imprint"><i aria-hidden="true"></i> Independent software studio</p>
    <h1 id="studio-title">Switch<span>yard.</span></h1>
    <p class="intro-text">I’m 0xPwnd. I build simulators, emulators, and tools for taking software apart.</p>
    <a class="jump" href="#work">Explore the work <span aria-hidden="true">↓</span></a>
  </div>
  <section class="desk" data-desk data-active="knot" aria-labelledby="exhibit-title">
    <div class="desk-head"><span class="panel-name"><i aria-hidden="true"></i> Play desk</span>
      <div class="mode-row" role="group" aria-label="Choose an exhibit" data-enhance hidden>
        <button type="button" data-mode="knot" aria-pressed="true">Knot</button>
        <button type="button" data-mode="pixels" aria-pressed="false">Pixels</button>
        <button type="button" data-mode="signal" aria-pressed="false">Signal</button>
      </div>
    </div>
    <div class="print-area">
      <img data-still src="/assets/knot-print.svg" width="640" height="400" alt="A ribbed vermilion trefoil, printed on lavender.">
      <canvas data-enhance hidden width="640" height="400" aria-describedby="desk-help"></canvas>
      <div class="plate-top"><h2 id="exhibit-title" data-title>Knot press</h2><span aria-hidden="true" class="registration">⌖</span></div>
      <div class="plate-foot"><span data-readout>2 turns / 3 lobes</span><span>0xP / Switchyard</span></div>
    </div>
    <div class="console" data-enhance hidden>
      <label class="dial"><span data-dial-name>Rotation</span><input type="range" min="0" max="359" value="22"><output>22°</output></label>
      <button type="button" data-play aria-pressed="false">Play</button><button type="button" data-copy>Share</button><button type="button" data-save>Save print <span aria-hidden="true">↓</span></button>
    </div>
    <p class="share-status" data-share-status role="status"></p><input type="text" readonly aria-label="Shareable print URL" class="share-field" data-share-field hidden>
    <p data-help id="desk-help" class="desk-help">A study in three-dimensional curves.</p>
  </section>
</section>
<section id="work" class="works shell" aria-labelledby="projects-title">
  <div class="collection-head"><div><p class="imprint"><i aria-hidden="true"></i> Project collection</p><h2 id="projects-title">Selected work<span>.</span></h2></div>
    <div class="filters" role="group" aria-label="Filter projects" data-filters hidden><button value="all" aria-pressed="true">All</button><button value="play" aria-pressed="false">Play &amp; build</button><button value="inspect" aria-pressed="false">Inspect</button></div>
  </div>
  <ul class="collection">${projects.map(p=>`<li data-category="${p.group}"><a href="${p.url}" class="entry"><div class="cover c-${p.cover}" aria-hidden="true">${cover(p.cover)}</div><div class="entry-text"><p class="category">${p.type}</p><h3>${p.name}</h3><p>${p.summary}</p><span class="entry-action">${p.action} <span aria-hidden="true">↗</span></span></div></a></li>`).join('')}</ul>
</section>
<aside class="closing shell"><div><p class="imprint"><i aria-hidden="true"></i> Studio correspondence</p><h2>Compare <em>notes.</em></h2></div><a class="jump" href="/contact/">Get in touch <span aria-hidden="true">↗</span></a></aside>`;
