const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const base=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(base,f),'utf8');
test('R46 external geometry and opening crown share the atlas asset',async()=>{
 const {cutawayGeometry}=await import('../sim-3d-0405.js');
 const {createDentition}=await import('../dental-anatomy-0405.js');
 const g=cutawayGeometry();g.computeBoundingBox();
 assert.ok(g.attributes.position.count>2000);
 assert.ok(g.boundingBox.max.z-g.boundingBox.min.z>100);
 assert.ok(g.boundingBox.max.y-g.boundingBox.min.y>600);
 const arr=g.attributes.position.array;let left=0,right=0;
 for(let i=0;i<arr.length;i+=3){if(-arr[i+1]>720){if(-arr[i]<180)left++;else right++}}
 assert.ok(left>10&&right>10);
 assert.equal(g.attributes.position.count,g.attributes.uv.count);
 const d=createDentition();assert.equal(d.target.size,24);
 const r46=d.target.get(46);assert.ok(r46.geometry.attributes.position.count>2000);
 assert.equal(r46.parent,d.lower);d.dispose();g.dispose();
});
test('current release preserves core biological equations and recorded soundtrack',()=>{
 const prev=read('HOST_ZERO_v0.4.0.4.html'),cur=read('HOST_ZERO_v0.4.0.5.html');
 for(const name of ['updateColonization','biofilm','observeEnvironment','grow','mineralDrive','progress','update','updateBrush']){
  const re=new RegExp('^function '+name+'\\([^]*?(?=^function |^const |^let |^/\\*|$)','m');
  const a=prev.match(re),b=cur.match(re);assert.ok(a&&b,name);assert.equal(a[0],b[0],name);
 }
 assert.match(cur,/player\.loop=true/);
 const ci=read('.github/workflows/validate.yml');
 for(const f of ['r46-shell-0405.js','r46-cutaway-0405.webp','bone-texture-0405.webp','gingiva-texture-0405.webp','ANATOMY_ASSETS.md']){
  assert.ok(ci.includes(f));assert.ok(fs.existsSync(path.join(base,f)));
  if(f.endsWith('.webp')){const b=fs.readFileSync(path.join(base,f));assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP')}
 }
});
