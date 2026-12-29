import {github,projects,channels} from './directory-data.mjs';
const external = '<span aria-hidden="true">↗</span>';
const keys = [...projects.map(p=>[p.name,p.key,'#'+p.id]),['About','Profile','/practice/'],['Contact','Reach me','/contact/']];
function projectRow(p,i){
  return `<article id="${p.id}" class="project-row" tabindex="-1" data-project data-search="${[p.name,p.kind,p.area,p.intro].join(' ').toLowerCase()}">
    <div class="project-label"><span>${String(i+1).padStart(2,'0')}</span><span>${p.kind}</span></div>
    <div class="project-subject"><h3>${p.name}</h3><small>${p.area}</small></div>
    <div class="project-body"><p>${p.intro}</p><details><summary>Build notes</summary><p>${p.detail}</p></details></div>
    <div class="routes">${p.extra?`<a href="${p.extra[1]}">${p.extra[0]} ${external}</a>`:''}<a href="${github}/${p.repo}">Source ${external}</a>${p.study?`<a href="${p.study}">Study →</a>`:''}</div>
  </article>`;
}
export const home = `
<section class="identity shell">
 <div class="name-block"><p class="folio-label"><b aria-hidden="true"></b> 0xPwnd / Personal portfolio</p>
 <h1>Govinda<br><em>Parajuli.</em></h1>
 <p class="signature-copy">I make websites and software. Python is where I feel most at home. Give me an Android device or a tiny virtual machine and I’ll want to see what it’s doing inside.</p>
 <div class="hero-links"><a class="solid-link" href="#work">Browse my projects <span aria-hidden="true">↓</span></a><a href="/practice/">About me ↗</a></div></div>
 <div class="pad-wrap"><nav class="keypad" aria-label="Project keypad">
  <div class="pad-header"><span><i aria-hidden="true"></i> PROJECT KEYPAD</span><span class="vents" aria-hidden="true"></span></div>
  <div class="keys">${keys.map(([name,verb,url],i)=>`<a class="key k${i+1}" href="${url}"><span class="key-id" aria-hidden="true">0${i+1}</span><strong>${name}</strong><small>${verb}</small></a>`).join('')}</div>
  <div class="pad-bottom"><b>GP<span>/</span>09</b><span>SELECT A KEY <span aria-hidden="true">↗</span></span></div>
 </nav></div>
</section>
<section class="archive shell" id="work"><header class="archive-header"><div><p class="folio-label"><b aria-hidden="true"></b> Software by Govinda</p><h2>Project directory<span>.</span></h2></div>
 <label class="project-search" data-search-ui hidden>Find a project<input type="search" placeholder="Name, language, or subject" autocomplete="off" aria-controls="directory"></label></header>
 <p id="search-count" role="status" class="search-count"></p><div id="directory">${projects.map(projectRow).join('')}</div>
 <a class="all-repos" href="${github}?tab=repositories">All public repositories ${external}</a></section>
 <aside class="lab-link shell"><div><p class="folio-label">Interactive experiments</p><h2>Switchyard</h2><p>Turn a knot, redraw a sprite, or pull peaks out of a signal. Take a print with you.</p></div><a href="/play/">Enter the play desk ↗</a></aside>
 <aside class="note-end shell"><span>Govinda Parajuli / 0xPwnd</span><a href="/contact/">Get in touch ↗</a></aside>`;
export const about = `<article class="bio-page shell"><p class="folio-label"><b aria-hidden="true"></b> About / 0xPwnd</p><h1>Govinda <em>Parajuli.</em></h1>
 <p class="bio-lead">I like figuring out what a machine is doing when nobody is looking.</p>
 <div class="bio-columns"><section><h2>What I make</h2><p>I write Python, build websites, and explore how software and devices work. I’m drawn to tools where I can change one thing and see exactly what happens.</p><p>Two examples from my directory: Warden looks at what enters a Git change, and hex8 lets you step through the instructions behind a pixel display.</p><a href="/#work">Browse the directory →</a></section><section><h2>What pulls me in</h2><dl><dt>First language I reach for</dt><dd>Python</dd><dt>Interests</dt><dd>Tech, coding, hacking, and exploring how things work</dd><dt>Education</dt><dd>+2 Science · Grade 12</dd><dt>On GitHub</dt><dd><a href="${github}">0xPwnd69-py ↗</a></dd></dl></section></div></article>`;
export const contact = `<article class="contact-page shell"><p class="folio-label"><b aria-hidden="true"></b> Contact / Govinda Parajuli</p><h1>Say <em>hello.</em></h1>
 <p class="bio-lead">Send me something you built, a question about my code, or a good rabbit hole.</p>
 <div class="contact-list">${channels.map(([name,value,url])=>`<a href="${url}"><span>${name}</span><strong>${value}</strong>${external}</a>`).join('')}</div>
 <a class="solid-link" href="/assets/govinda-parajuli.vcf" download>Save contact card ↓</a></article>`;
export const vcard = ['BEGIN:VCARD','VERSION:3.0','N:Parajuli;Govinda;;;','FN:Govinda Parajuli','NICKNAME:0xPwnd','TEL;TYPE=CELL:+9779743432543',...channels.filter(c=>c[2].startsWith('mailto:')).map(c=>'EMAIL;TYPE=INTERNET:'+c[1]),...channels.filter(c=>c[2].startsWith('https:')).map(c=>'URL:'+c[2]),'END:VCARD',''].join('\r\n');
