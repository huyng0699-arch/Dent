const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const dir=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
test('current release cannot display legacy opening art before WebGL loads',()=>{
 const html=read('HOST_ZERO_v0.4.0.2.html'), renderer=read('patient-scene-0402.js');
 assert.match(html,/<div(?=[^>]*id="h343intro")(?=[^>]*data-ready="false")[^>]*>/);
 assert.match(html,/id="h343begin"[^>]*disabled/);
 assert.doesNotMatch(html,/id="h343(?:openingScene|girlMouth|lowerArch)"/);
 assert.doesNotMatch(html,/src="\.\/patient-render\.js"/);
 assert.match(renderer,/r\.render\(scene,cam\)/);
 assert.match(renderer,/intro\.dataset\.ready='true'/);
 assert.match(renderer,/dentition\.focus\(\)/);
 assert.match(renderer,/dataset\.ready='fallback'/);
});
test('one child mixed dentition has unique FDI crowns and an articulated R46 camera target',async()=>{
 const {createDentition}=await import('../dental-anatomy-0402.js');
 const d=createDentition();
 assert.deepEqual([...d.target.keys()].sort((a,b)=>a-b),[11,12,16,21,22,26,31,32,36,41,42,46,53,54,55,63,64,65,73,74,75,83,84,85]);
 const r46=d.target.get(46);
 assert.equal(r46.parent,d.lower);
 const g=r46.geometry,idx=g.index.array,edges=new Map();
 for(let i=0;i<idx.length;i+=3){for(const [a,b] of [[idx[i],idx[i+1]],[idx[i+1],idx[i+2]],[idx[i+2],idx[i]]]){const k=a<b?a+':'+b:b+':'+a;edges.set(k,(edges.get(k)||0)+1)}}
 assert.ok([...edges.values()].every(n=>n===2),'crown is a closed manifold');
 const before=d.focus();d.pose(1);const after=d.focus();
 assert.ok(before.distanceTo(after)>.05);
 assert.ok(after.distanceTo(r46.localToWorld(after.clone().set(0,.064,0)))<1e-6);
 d.dispose();
});
test('Pages publishes only the current release and all required local modules',()=>{
 const ci=read('.github/workflows/validate.yml');
 assert.match(ci,/cp HOST_ZERO_v0\.4\.0\.3\.html _site\/index\.html/);
 assert.match(ci,/patient-scene-0403\.js clinic-0403\.js sim-3d-0403\.js classical-0403\.js dental-anatomy-0402\.js/);
 assert.doesNotMatch(ci,/0\.4\.0\.1|patient-render\.js/);
});
