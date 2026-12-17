/* Presentation only: release.js remains the sole fetch and Play controller. */
(() => {
  'use strict';
  const root=window.BTPLauncher;
  root.initHistory=function(doc){
    const open=doc.getElementById('historyOpen'), dialog=doc.getElementById('historyDialog');
    const search=doc.getElementById('historySearch'), list=doc.getElementById('historyList'), detail=doc.getElementById('historyDetail'), count=doc.getElementById('historyCount');
    let entries=[], selected=null;
    function make(tag,text,cls){const node=doc.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;}
    function render(){
      const query=search.value.trim().toLowerCase();
      const matches=entries.filter(e=>[e.id,e.version,e.title,e.summary,...e.changes].join(' ').toLowerCase().includes(query));
      if(!matches.some(e=>e.id===selected))selected=matches[0]?.id??null;
      list.replaceChildren();detail.replaceChildren();
      for(const e of matches){
        const button=make('button','','history-entry');button.type='button';button.dataset.patchId=e.id;
        button.append(make('span',`${e.version?'v'+e.version:'Undated'} · ${e.id}`,'history-version'),make('strong',e.title));
        if(e.id===selected)button.setAttribute('aria-current','true');
        if(e===entries[0])button.append(make('span','LATEST','history-badge'));
        button.addEventListener('click',()=>{selected=e.id;render();Array.from(list.children).find(b=>b.dataset.patchId===selected)?.focus();});list.append(button);
      }
      const entry=matches.find(e=>e.id===selected);
      if(entry){
        detail.append(make('p',`${entry.version?'v'+entry.version+' · ':''}${entry.id}`,'history-version'),make('h3',entry.title));
        if(entry.summary)detail.append(make('p',entry.summary,'history-summary'));
        const bullets=make('ul');for(const line of entry.changes)bullets.append(make('li',line));detail.append(bullets);
      }else detail.append(make('p','No matching patches. Try another search.'));
      count.textContent=`${matches.length} of ${entries.length} documented entries`;
    }
    function unavailable(){entries=[];selected=null;open.disabled=true;if(dialog.open)dialog.close();}
    function update(data){
      const valid=e=>e&&typeof e.id==='string'&&e.id&&typeof e.title==='string'&&e.title&&(e.version===null||typeof e.version==='string')&&Array.isArray(e.changes)&&e.changes.every(x=>typeof x==='string');
      if(!Array.isArray(data.history)||!data.history.length||data.history[0]?.version!==data.version||!data.history.every(valid)||new Set(data.history.map(e=>e.id)).size!==data.history.length){unavailable();return;}
      entries=data.history.map((e,i)=>({...e,summary:i===0&&typeof data.notes==='string'?data.notes:''}));open.disabled=false;selected=entries[0].id;search.value='';render();
    }
    open.addEventListener('click',()=>{if(!entries.length)return;search.value='';selected=entries[0].id;render();dialog.showModal();search.focus();});
    doc.getElementById('historyClose').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{if(!open.disabled)open.focus();});
    dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dialog.close();}});
    search.addEventListener('input',render);
    return {update,unavailable};
  };
})();
