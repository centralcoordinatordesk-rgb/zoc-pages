/* PREVIEW ONLY. Adds a plain menu. The WordPress theme has its own header and footer, so do not copy this. */
(() => {
const me=document.currentScript,here=new URL('.',me.src),root=new URL('../',here);
const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('preview.css',here);document.head.append(css);
const links=list=>list.map(([file,name])=>{const u=new URL(file,root),now=u.pathname===location.pathname||(file==='index.html'&&location.pathname===root.pathname);
return `<a href="${u}"${now?' aria-current="page"':''}>${name}</a>`}).join('');
const head=document.createElement('header');head.className='pv-head';
head.innerHTML=`<p class="pv-note">Draft preview. This menu is for the preview only.</p><nav class="pv-row" aria-label="Preview pages"><a href="${new URL('index.html',root)}"><img src="${new URL('logo.webp',here)}" alt="Zoc Learnings" width="163" height="40"></a>${links([['index.html','Home'],['project-management.html','Project Management'],['cybersecurity.html','Cybersecurity'],['about-us.html','About Us']])}</nav>`;
me.after(head);
})();
