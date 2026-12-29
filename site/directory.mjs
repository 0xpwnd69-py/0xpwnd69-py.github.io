import {decodePrint} from './share-print.mjs';
const url=new URL(location.href);
if(decodePrint(url.searchParams.get('print'))){
  location.replace('/play/'+url.search);
} else {
  const input=document.querySelector('.project-search input');
  const projects=[...document.querySelectorAll('[data-project]')];
  const status=document.querySelector('#search-count');
  function filter(){
    const query=input.value.trim().toLowerCase();
    let count=0;
    for(const project of projects){
      project.hidden=!project.dataset.search.includes(query);
      if(!project.hidden)count++;
    }
    status.textContent=query?(count?count+' matching '+(count===1?'project':'projects'):'No matches. Try Python, Android, or a project name.'):'';
  }
  document.querySelector('[data-search-ui]').hidden=false;
  input.addEventListener('input',filter);
  function reveal(hash){
    const row=projects.find(p=>'#'+p.id===hash);
    if(!row)return;
    if(row.hidden){input.value='';filter();}
    row.querySelector('details').open=true;
    row.scrollIntoView({block:'start'});
  }
  document.querySelector('.keypad').addEventListener('click',event=>{
    const key=event.target.closest('a[href^="#"]');
    if(!key||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    reveal(key.hash);
  });
  window.addEventListener('hashchange',()=>reveal(location.hash));
  if(location.hash)reveal(location.hash);
}
