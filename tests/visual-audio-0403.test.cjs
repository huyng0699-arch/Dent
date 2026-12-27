const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(dir,f),'utf8');
test('three public-domain-derived music loops have usable nonclipping stereo levels',async()=>{
 const {CLASSICAL_TRACKS,synthesizePCM}=await import('../classical-0403.js');
 for(const id of ['original','morning','cloud']){
  assert.ok(CLASSICAL_TRACKS[id].notes.length>50);
  const p=synthesizePCM(id);
  assert.ok(p.duration>10);
  assert.ok(p.peak<=.89&&p.peak>.3);
  assert.ok(p.rms>.09&&p.rms<=.171);
  assert.equal(p.left.length,p.right.length);
  assert.ok(p.left.some((v,i)=>Math.abs(v-p.right[i])>.01));
 }
});
test('tooth has actual rear volume and 3D bacteria use model positions',async()=>{
 const {cutawayGeometry}=await import('../sim-3d-0403.js');const g=cutawayGeometry();g.computeBoundingBox();
 assert.ok(g.boundingBox.max.z-g.boundingBox.min.z>100);
 assert.ok(g.attributes.normal.count===g.attributes.position.count);
 assert.ok(g.index.count>10000);
 const h=read('HOST_ZERO_v0.4.0.3.html');
 assert.match(h,/engine\.cells\(view3D\(\),list,matrix\)/);
 assert.match(h,/cellPos\(c\)/);
 for(const f of ['patient-scene-0403.js','sim-3d-0403.js','classical-0403.js'])assert.ok(h.includes('src="./'+f+'"'));
 g.dispose()
});
test('simulation biological update loop is byte-identical to release 0.4.0.2',()=>{
 const old=read('HOST_ZERO_v0.4.0.2.html'),current=read('HOST_ZERO_v0.4.0.3.html');
 const extract=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
 for(const [a,b] of [['function update(dt){','/* Improved matrix:'],['function initializeColonization(){','function drawColonization(){'],['function camera(dt){','function regionLabels(){']])assert.equal(extract(current,a,b),extract(old,a,b))
});
