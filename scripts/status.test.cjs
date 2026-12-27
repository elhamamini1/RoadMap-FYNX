const fs=require('node:fs'),assert=require('node:assert/strict'),test=require('node:test');
const data=require('../content/roadmap.json');
const {states,milestones}=require('../content/status.cjs');
const html=fs.readFileSync('index.html','utf8');
test('all original milestones have one entry, a status shortcut and original proposal',()=>{
 assert.deepEqual(Object.keys(milestones),data.items.map(x=>x.id));
 for(const state of states)assert.ok(html.includes('<h3>'+state+'</h3>'));
 for(const {id,details} of data.items){
   assert.equal(html.split('id="'+id+'"').length,2,id);
   assert.ok(html.includes('href="#'+id+'"'));
   assert.equal(milestones[id].slice(1,4).filter(Boolean).length,3);
   for(const detail of details)assert.ok(html.includes(detail.replaceAll('&','&amp;').replaceAll("'",'&#39;').replaceAll('"','&quot;')),detail);
 }
 assert.equal(milestones.fynx4[0],2);assert.equal(milestones.fynx6[0],2);
});
test('phase pages retain exact membership and independent canonicals',()=>{
 for(const [i,url] of ['trading-foundation','connected-financial-ecosystem','institutional-finance-vision'].entries()){
   const s=fs.readFileSync(url+'.html','utf8'),g=data.groups[i];
   assert.ok(s.includes('rel="canonical" href="https://roadmap.fynxnews.com/'+url+'.html"'));
   assert.deepEqual([...s.matchAll(/<details class="milestone" id="([^"]+)"/g)].map(x=>x[1]),data.items.slice(g.start,g.end).map(x=>x.id));
   assert.ok(!s.includes('ea-la.github.io'));
 }
});
