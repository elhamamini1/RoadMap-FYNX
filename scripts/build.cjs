const fs=require('node:fs');
const data=require('../content/roadmap.json');
const base='https://roadmap.fynxnews.com';
const escape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slugs={foundation:'trading-foundation',ecosystem:'connected-financial-ecosystem',institutional:'institutional-finance-vision'};
const introductions={foundation:'The foundation connects the everyday tasks of a retail trader: preparing a calculation, reading market context and reviewing a decision. This phase also describes ambitions for execution and account infrastructure. The existence of a public research tool does not mean that brokerage or execution services are available.',ecosystem:'The next layer of the vision connects tools with intelligence, digital assets and broader financial services. These milestones describe strategic ambitions. They are not announcements of a token sale, banking availability or a public stock offering. Product availability is described on each current product website.',institutional:'The institutional phase describes a long-term direction beyond the everyday trading toolkit. Its focus is on business investment, capital infrastructure and products that could serve organizations. These ambitions are not current investment products or a committed release schedule.'};
const {states,milestones,shipped}=require('../content/status.cjs');
function entry(item,i) {
 const [state,outcome,dependency,next,url,label]=milestones[item.id];
 return `<details class="milestone" id="${item.id}"><summary>
 <span class="number">${String(i+1).padStart(2,'0')}</span>
 <span class="milestone-copy"><span class="eyebrow">${states[state]}</span><span class="milestone-title">${escape(data.names[i])}</span>
 <span class="summary-text">${escape(outcome)}</span></span><span class="expand" aria-hidden="true"></span></summary>
 <div class="milestone-body"><p><strong>Dependencies</strong> — ${escape(dependency)}</p>
 <p><strong>Proposed next check</strong> — ${escape(next)}</p>
 ${shipped[item.id]?`<p><strong>Shipped work</strong> — <time datetime="${shipped[item.id][0]}">${new Date(shipped[item.id][0]+'T12:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'})}</time>. <a href="${escape(shipped[item.id][2])}">${escape(shipped[item.id][1])} ↗</a></p>`:''}
 ${url?`<a class="proof" href="${escape(url)}">${escape(label)} ↗</a>`:''}
 <details class="history"><summary>Original milestone proposal</summary><p>${escape(data.summaries[i])}</p>
 <ul>${item.details.map(x=>`<li>${escape(x)}</li>`).join('')}</ul></details></div></details>`;
}
function byStatus(){
 return `<section class="status-guide" aria-labelledby="status-heading">
 <h2 id="status-heading">Explore by status</h2>
 <p>Public destinations checked December 27, 2026. Links open the relevant FYNX sites. Proposed checks describe what would show progress. No approvals, launch dates or funding are promised.</p>
 <div>${states.map((name,index)=>{
   const links=data.items.flatMap((item,i)=>milestones[item.id][0]===index?[`<a href="#${item.id}">${escape(data.names[i])}</a>`]:[]);
   return `<section><h3>${name}</h3>${links.join('')||'<p>No additional build confirmed for this update.</p>'}</section>`;
 }).join('')}</div><a class="proof" href="https://fynxnews.com/updates">Dated releases and product notes ↗</a></section>`;
}
function phase(g) {return `<section id="${g.id}" class="phase" aria-labelledby="${g.id}-title"><div class="phase-heading"><div><p class="eyebrow">${g.eyebrow}</p><h2 id="${g.id}-title">${g.title}</h2><p>${g.description}</p><p><a href="/${slugs[g.id]}.html">Explore this phase ↗</a></p></div><span class="phase-count">${g.end-g.start} milestones</span></div>${data.items.slice(g.start,g.end).map((item,n)=>entry(item,g.start+n)).join('')}</section>`;}
let template=fs.readFileSync('index.html','utf8').replace(/<!-- search-identity:start -->[\s\S]*?<!-- search-identity:end -->/g,'');
const block=data.groups.map(phase).join('');
template=template.replace(/<!-- status:start -->[\s\S]*?<!-- status:end -->/g,'')
 .replace(/https:\/\/ea-la\.github\.io\//g,'https://fynxnews.com/founder')
 .replaceAll('https://www.fynxfinanceworld.com/about.html','https://fynxnews.com/about')
 .replaceAll('https://blog.fynxfinanceworld.com','https://blog.fynxnews.com')
 .replaceAll('https://roadmap.fynxfinanceworld.com','https://roadmap.fynxnews.com')
 .replaceAll('https://site.fynxfinanceworld.com/','https://fynxnews.com/apps#iphone')
 .replaceAll('https://fynxfinanceworld.com"','https://fynxnews.com/"')
 .replace('One foundation.<br><span>A bigger financial world.</span>','What you can use.<br><span>What comes next.</span>');
template=template.replace('<h1>' ,'<h1 id="page-title">');
template=template.replace(/<div id="roadmap">[\s\S]*?<\/div><\/div>\s*<section class="closing">/,`<div id="roadmap">${block}</div></div>\n<section class="closing">`);
function metadata(s,url,title,description,items) {
 s=s.replace(/<title>[^<]*<\/title>/,`<title>${escape(title)}</title>`).replace(/<link rel="canonical"[^>]*>/,`<link rel="canonical" href="${url}">`);
 for(const [key,value] of [['description',description],['og:title',title],['og:description',description],['og:url',url]]) s=s.replace(new RegExp(`<meta (?:name|property)="${key}"[^>]*>`),`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${escape(value)}">`);
 const org={'@type':'Organization','@id':'https://fynxnews.com/#organization',name:'FYNX',url:'https://fynxnews.com/',founder:{'@type':'Person','@id':'https://fynxnews.com/founder#person',name:'Elham Amini',url:'https://fynxnews.com/founder'}};
 const graph=[org,{'@type':'WebSite','@id':base+'/#website',name:'FYNX Roadmap',url:base+'/',publisher:{'@id':org['@id']}},{'@type':'CollectionPage','@id':url+'#webpage',url,name:title,description,isPartOf:{'@id':base+'/#website'},mainEntity:{'@type':'ItemList',itemListElement:items.map(i=>({'@type':'ListItem',position:i+1,name:data.names[i],url:url+'#'+data.items[i].id}))}}];
 s=s.replace('</head>',`<!-- search-identity:start --><meta property="og:type" content="website"><meta property="og:image" content="${base}/fynx-logo.png"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script><!-- search-identity:end --></head>`);
 if(!s.includes('href="https://fynxnews.com/founder"')) s=s.replace('</footer>','<p><a href="https://fynxnews.com/about">The FYNX story</a> · <a href="https://fynxnews.com/founder">Elham Amini, founder</a></p></footer>');
 return s.replace(/^ +$/gm,"");
}
fs.writeFileSync('index.html',metadata(template.replace('<div class="roadmap-layout">', '<!-- status:start -->'+byStatus()+'<!-- status:end --><div class="roadmap-layout">'),base+'/','FYNX Roadmap: Trading Tools, Ecosystem & Long-Term Vision','Explore 14 FYNX milestones across the trading foundation, a connected financial ecosystem and institutional ambitions. Strategic direction, not release dates.',data.items.map((_,i)=>i)));
for(const g of data.groups) {
 let s=template.replace(/<section class="intro"[\s\S]*?<div class="overview"/,`<section class="intro" aria-labelledby="page-title"><div><p class="eyebrow">${g.eyebrow} / FYNX ROADMAP</p><h1 id="page-title">${g.title}</h1><p class="intro-text">${introductions[g.id]}</p><a href="/">← All roadmap phases</a></div></section><div class="overview"`);
 s=s.replace(/<div id="roadmap">[\s\S]*?<\/div><\/div>\s*<section class="closing">/,`<div id="roadmap">${phase(g)}</div></div><section class="closing">`).replace(/href="#(foundation|ecosystem|institutional)"/g,(_,id)=>`href="/${slugs[id]}.html"`);
 fs.writeFileSync(slugs[g.id]+'.html',metadata(s,base+'/'+slugs[g.id]+'.html',g.title+' | FYNX Roadmap',g.description+' Explore the proposed milestones and long-term FYNX vision.',Array.from({length:g.end-g.start},(_,i)=>g.start+i)));
}
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/',...Object.values(slugs).map(s=>'/'+s+'.html')].map(s=>`<url><loc>${base+s}</loc></url>`).join('')+'</urlset>\n');
console.log('Built full HTML roadmap and three phase routes.');
