const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../HOST_ZERO_v0.3.5.0.html'),'utf8');
function canvasContext(){return new Proxy({measureText:s=>({width:s.length*6}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(t,k)=>k in t?t[k]:(...args)=>{},set:(t,k,v)=>(t[k]=v,true)})}
function runtime(AudioContext){
 const elements=new Map(),listeners=new Map();let clock=0;
 function element(id=''){
  if(id&&elements.has(id))return elements.get(id);
  const e={id,hidden:['h343tray','h343panel'].includes(id),innerHTML:'',textContent:'',value:'',disabled:false,dataset:{phase:'welcome'},style:{},isConnected:true,children:[],classList:{add(){},remove(){},toggle(){}},querySelector:s=>element(s.replace(/^#/,'')),querySelectorAll:()=>[],setAttribute(){},getContext:()=>canvasContext(),getBoundingClientRect:()=>({left:0,top:0,width:360,height:540}),addEventListener:(type,fn)=>{listeners.set(id+':'+type,fn)},appendChild(n){this.children.push(n)},focus(){},getClientRects:()=>[{}],closest:()=>null,setPointerCapture(){},reportValidity:()=>false};
  if(id)elements.set(id,e);return e;
 }
 const sandbox={performance:{now:()=>clock},setTimeout:()=>1,clearTimeout(){},requestAnimationFrame(){},Path2D:class{constructor(){return new Proxy({},{get:()=>()=>{}})}},document:{hidden:false,activeElement:element('focus'),getElementById:element,createElement:()=>element(),addEventListener(){}},window:{devicePixelRatio:1,AudioContext},localStorage:{getItem:()=>null,setItem(){}},__exports:{}};
 let code=html.match(/<script>([\s\S]*)<\/script>/)[1];
 code=code.replace('reset();render();let last=performance.now()',`Object.assign(__exports,{state:()=>S,updateSystemic,systemicStatus,syncSystemicView,drawBiofilm,attachmentToothX,gingivalAttachment,bloodstreamRoute,softTissueRoute,isHost,drawSoftTissueSpread,drawVascularDissemination,adhesionAffinity,colonizationHint,dej,canal,syncDepth,panel:()=>panel,updateDeepCells,captureDentinSite,dentinRange,dentinTarget,cavityHalfWidth,updateTissueDamage,tissueCutY,surfaceSupported,rootCariesShape,anatomyLabelEntries,hardTissueMask,rootSurfaceX,rootDrainTrack,drainPath,gingivalRegions,gingivalRecession,alveolarCrestY,ecologyHash,labelEpoch,labelViewLimit,labelBounds,layoutSpeciesLabels,cycleView,showProgress,syncTray,speedLabel,cycleSpeed,musicPicker,settings,drawRegionalGingiva,paintPeriodontalBundles,habitatPool,zoneCapacity,labelBudget,labelLayer,labelCandidates,narrationText,narrationDuration,coadhesionWeight,matrixEdges,cellPos,ambientAcidStrength,surface,basalHeight,isBasal,updateBrush,drawAmbientAcidity,resizeViewport,dentalFocus,openingPose,beginOpening,advanceOpening,startTour,stopTour,nextTour,tour:()=>tourStep,endingCheckpoint,presentEnding,maybePresentEnding,reset,update,grow,biofilm,mineralDrive,updateColonization,growthRate,arrivalWeights,stableSurface,contactSurface,physiology,epsHeight,rebuildSurfaceNeighborhood,act,actions,suggestedAction,chooseHint,finishOpening,finishBrush,startBrush,wave,recordHistory,inspect,book,open,close,profiles,atlas,discoveries,discoveryPanel,inspectTissue,tissues,glossary,render,Audio,paintHistory,openEnvironment,modelCSV,setSeed:n=>{runSeed=n},initializeEnding,updatePeriapical,endingRates,applyEndingEvent,regionAnatomy,focusOutcome,endingCSV,exam,inspectRegionalTooth,camera,project,endingTitle,endingTreatment,resetFreshRun,endingSourcesActive,endingInRecovery,periodontalSourceActive,endingHint});runSeed=3437;reset();let last=performance.now()`);
 vm.runInContext(code,vm.createContext(sandbox));const t=sandbox.__exports;
 return {...t,elements,listeners,setClock:n=>{clock=n},run(seconds,renderEvery=0){for(let i=0;i<Math.ceil(seconds*60);i++){t.update(1/60);if(renderEvery&&i%renderEvery===0)t.render()}},fixture(id=5,n=90){t.reset();const s=t.state();s.cells=[];for(let i=0;i<n;i++)s.cells.push({id,x:20+i%27*12,y:135,zone:0,age:1,a:0,phase:0,variant:0,division:0,birth:null,bonus:false,life:Infinity,route:null,adhesion:'attached',attachedAge:12,growthProgress:0,cycle:10,detachBudget:100,detachLoad:0,colony:i+1});s.substrate=1;return s}};
}
function active(){const r=runtime();r.finishOpening();return r}
const previous=fs.readFileSync(path.join(__dirname,'../archive/releases/HOST_ZERO_v0.3.4.16.html'),'utf8');
function block(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert.ok(i>=0&&j>i,a);return s.slice(i,j)}
test('historical v350 model parses and current Pages release has all patient assets',()=>{new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]);assert.ok(html.includes('0.3.5.0'));const index=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');assert.ok(index.includes('HOST_ZERO_v0.4.0.3.html'));const current=fs.readFileSync(path.join(__dirname,'../HOST_ZERO_v0.4.0.3.html'),'utf8');new vm.Script(current.match(/<script>([\s\S]*?)<\/script>/)[1]);assert.ok(current.includes('src="./patient-scene-0403.js"'));for(const f of ['patient-scene-0403.js','clinic-0403.js','sim-3d-0403.js','classical-0403.js','dental-anatomy-0402.js','patient-geometry.js','patient-textures.js','three.module.min.js'])assert.ok(fs.statSync(path.join(__dirname,'..',f)).size>0)});
test('technical labels removed and Settings outside dock',()=>{assert.ok(!html.includes('R46 · HÀM DƯỚI PHẢI'));assert.ok(!html.includes('id="h343audio"'));const dock=block(html,'<div class="bar">','<div id="h343tray"');assert.ok(!dock.includes('id="h343gear"'));assert.ok(dock.indexOf('id="h343play"')<dock.indexOf('id="h343speedQuick"'));assert.ok(dock.includes('id="h343musicPicker"'));assert.ok(html.includes('opacity:.60'));assert.ok(html.includes("S.level===0?'':endingTitle()"))});
test('speed cycle preserves old real-time default and resets correctly',()=>{const r=active();assert.equal(r.state().speed,1);assert.equal(r.speedLabel(),'0.5');for(const [v,label] of [[2,'1'],[4,'2'],[6,'3'],[1,'0.5']]){r.cycleSpeed();assert.equal(r.state().speed,v);assert.equal(r.speedLabel(),label)}r.cycleSpeed();r.reset();assert.equal(r.speedLabel(),'0.5')});
test('music picker accepts tracks and does not toggle global audio preference',()=>{const r=active();const pref=r.Audio.preferred;for(const id of ['morning','cloud','off','original']){r.Audio.selectTrack(id);assert.equal(r.Audio.track,id);assert.equal(r.Audio.preferred,pref)}r.Audio.selectTrack('invalid');assert.equal(r.Audio.track,'original');r.musicPicker();assert.ok(r.elements.get('h343panel').innerHTML.includes('data-track="morning"'));r.close()});
test('the current version renders all three views using original model and periodontal illustration',()=>{const r=active();for(const v of [0,1,2]){r.state().view=v;r.camera(1);r.render()}r.state().level=6;r.state().ending.active=true;r.render();assert.ok(html.includes('drawRegionalGingiva();drawDrainageTracks()'));assert.ok(html.includes('function paintPeriodontalBundles('))});
test('approved R46 geometry, opening animation and mineral biofilm dynamics are preserved',()=>{for(const [a,b] of [['function surface(x){','const gums='],['function openingPose(seconds){','function finishOpening('],['function biofilm(dt){','function observeEnvironment(dt){']])assert.equal(block(html,a,b),block(previous,a,b),a)});

test('a thin salivary pellicle forms before the first established bacteria',()=>{
 const r=active(),s=r.state();assert.equal(s.cells.length,0);assert.ok(s.pellicle.every(v=>v===0));
 r.updateColonization(.2);assert.ok(s.pellicle.every(v=>v>0&&v<.12));assert.equal(s.cells.length,0);assert.ok(s.eps.every(v=>v===0));
});
function layeredPlaque(r){
 const s=r.fixture(0,0);r.finishOpening();s.pellicle.fill(.9);s.eps.fill(.8);s.mature.fill(.7);s.loose.fill(6);
 for(let i=0;i<24;i++){const x=25+i*13;for(const depth of [3.5,19])s.cells.push({id:i%2?0:2,x,y:r.surface(x)-depth,zone:0,age:20,a:0,phase:0,variant:0,division:0,birth:null,bonus:false,life:Infinity,route:null,adhesion:'attached',attachedAge:20,growthProgress:0,cycle:10,detachBudget:100,detachLoad:0,colony:i+1})}
 return s;
}
function sweep(r){r.startBrush();for(let i=0;i<190;i++)r.updateBrush(1/60)}
test('one sweep removes exposed plaque while the thin interface, basal cells and deep cells remain',()=>{
 const r=active(),s=layeredPlaque(r),deep={...s.cells[0],zone:2,x:128,y:620};s.cells.push(deep);
 const beforeEPS=s.eps.reduce((a,b)=>a+b,0);sweep(r);
 const basal=s.cells.filter(r.isBasal),outer=s.cells.filter(c=>c.zone===0&&!r.isBasal(c));
 assert.ok(basal.length>12);assert.ok(outer.length<basal.length);assert.ok(s.cells.includes(deep));
 assert.ok(s.pellicle.every(v=>v>.899));assert.ok(s.eps.every(v=>v>0));assert.ok(s.eps.reduce((a,b)=>a+b,0)<beforeEPS);
 assert.ok(s.loose.every(v=>v<.1));assert.ok(r.basalHeight(180)<=2.2);assert.equal(s.brushMatrix,null);r.render();
});
test('residual matrix is removable by repeated sweeps, rather than an indestructible biofilm',()=>{
 const r=active(),s=layeredPlaque(r);sweep(r);const residual=s.eps.reduce((a,b)=>a+b,0);
 for(let i=0;i<9;i++)sweep(r);assert.ok(s.eps.reduce((a,b)=>a+b,0)<residual*.4);assert.ok(s.pellicle.every(v=>v>.899));
});
test('a naturally developed pioneer network is reduced but still present after one brushing',()=>{
 const r=active(),s=r.state();r.run(90);const count=s.cells.filter(r.stableSurface).length,edges=r.matrixEdges(s.cells.filter(r.stableSurface)).length;
 assert.ok(count>10&&edges>0);r.act('brush');r.run(4);
 assert.ok(s.cells.filter(r.stableSurface).length<count);assert.ok(s.cells.some(r.isBasal));assert.ok(r.matrixEdges(s.cells.filter(r.stableSurface)).length>0);assert.ok(s.eps.some(v=>v>0));
});
test('bridging colonizers need established pioneer partners in the succession model',()=>{
 const r=active(),s=r.fixture(0,0);s.pellicle.fill(1);s.eps.fill(.3);r.rebuildSurfaceNeighborhood();assert.equal(r.adhesionAffinity(15,180),0);
 for(const x of [176,184])s.cells.push({id:2,x,y:r.surface(x)-3.5,zone:0,adhesion:'attached'});
 r.rebuildSurfaceNeighborhood();assert.ok(r.adhesionAffinity(15,180)>0);s.eps.fill(0);assert.equal(r.adhesionAffinity(15,180),0);
});
test('connective gingival fiber insertions follow cervical cementum below junctional epithelium',()=>{
 const r=active(),s=r.state();
 for(const recession of [0,.7]){
  s.ending.hasPeriodontitis=recession>0;s.ending.periodontal.left=s.ending.periodontal.right=recession;
  for(const region of r.gingivalRegions())for(const a of region.anchors){
   const {junction,connective}=r.gingivalAttachment(a),end=junction.at(-1)[1];
   assert.ok(junction.length>5);for(const p of connective){assert.ok(p.y>end&&p.y>342);assert.ok(Math.abs(p.x-r.attachmentToothX(a,p.y))<1)}
   if(a.side)for(const p of connective)assert.ok(Math.abs(p.x-r.rootSurfaceX(p.y,a.side))<1);
  }
 }
});
test('a contained local infection does not automatically become bloodstream infection or sepsis',()=>{
 const r=active(),e=r.state().ending;e.active=true;e.source=1;
 for(let i=0;i<600;i++)r.updateSystemic(1,.2,false);
 assert.equal(e.bacteremia,0);assert.equal(e.systemic,0);assert.equal(e.organDysfunction,0);assert.equal(e.events.length,0);
});
test('uncontrolled spread produces distinct bloodstream, systemic and organ response milestones',()=>{
 const r=active(),s=r.state(),e=s.ending;Object.assign(e,{active:true,source:1,host:.55,dysregulation:.85});
 for(let i=0;i<1200;i++){s.time+=.5;r.updateSystemic(.5,.95,false)}
 assert.ok(e.bacteremia>.1);assert.ok(e.systemic>.18);assert.ok(e.organDysfunction>.18);assert.equal(r.systemicStatus().key,'severe');
 const milestones=['bacteremia','systemic_response','organ_dysfunction'].map(k=>e.events.filter(a=>a.kind===k));
 assert.ok(milestones.every(a=>a.length===1));assert.ok(milestones[0][0].time<milestones[1][0].time);assert.ok(milestones[1][0].time<milestones[2][0].time);
 assert.equal(r.endingCheckpoint().action,'hospital');assert.equal(r.suggestedAction(),'hospital');
});
test('bacteremia alone is distinct from severe systemic dysfunction, and is not required for it',()=>{
 const r=active(),e=r.state().ending;e.active=true;e.bacteremia=.3;
 assert.equal(r.systemicStatus().key,'blood');assert.equal(e.organDysfunction,0);
 e.bacteremia=0;e.systemic=.8;e.organDysfunction=.3;assert.equal(r.systemicStatus().key,'severe');
 e.organDysfunction=0;e.dysregulation=1;r.updateSystemic(10,.2,false);assert.equal(e.bacteremia,0);assert.ok(e.organDysfunction>0);
});
test('source control and emergency care reduce systemic burden with slower organ recovery',()=>{
 const r=active(),s=r.state(),e=s.ending;Object.assign(e,{active:true,source:0,host:.7,bacteremia:.6,systemic:.8,organDysfunction:.5});s.medicalCare=true;s.sourceControlled=true;
 r.updateSystemic(1,1,true);assert.ok(e.bacteremia>0&&e.systemic>0&&e.organDysfunction>0);
 for(let i=0;i<120;i++)r.updateSystemic(1,1,true);
 assert.ok(e.bacteremia<.01);assert.ok(e.systemic<.02);assert.ok(e.organDysfunction<.1);assert.ok(e.organDysfunction>e.systemic);
});
test('bloodstream routes start at the infected apex and join the supplying vascular trunk',()=>{
 const r=active();for(const root of [0,1]){const track=r.bloodstreamRoute(root);assert.equal(track[0][0],root===0?128:232);assert.equal(track[0][1],838);assert.equal(track.at(-1)[0],360);assert.equal(track.at(-1)[1],1350)}
});
test('the contextual systemic control opens the host and offers a direct return to the tooth',()=>{
 const r=active(),s=r.state(),e=s.ending;e.active=true;r.syncSystemicView();assert.equal(r.elements.get('h343systemicView').hidden,true);
 e.bacteremia=.2;r.syncSystemicView();assert.equal(r.elements.get('h343systemicView').hidden,false);
 r.elements.get('h343systemicView').onclick();assert.ok(r.isHost());r.syncSystemicView();assert.equal(r.elements.get('h343systemicLabel').textContent,'Về răng');r.render();
 r.elements.get('h343systemicView').onclick();assert.equal(r.isHost(),false);
});
test('the apical export keeps bloodstream and organ response separate and identifies the current build',()=>{
 const r=active(),s=r.state();s.level=5;s.necrosis=.9;for(let i=0;i<12;i++){s.time+=.5;r.updatePeriapical(.5)}
 const rows=r.endingCSV().split('\r\n');assert.ok(rows.length>1);assert.ok(rows[0].includes('bacteremia_relative'));assert.ok(rows[0].includes('organ_dysfunction_relative'));
 for(const row of rows)assert.equal(row.split(',').length,13);assert.ok(rows[1].startsWith('0.3.5.0,'));assert.ok(!r.endingCSV().includes('NaN'));
});

test('dense mixed-species labels stay inside narrow and wide viewports without duplicates or overlap',()=>{
 const r=active();
 for(const [width,height] of [[320,640],[390,844],[691,691],[1440,900]]){
  r.resizeViewport(width,height);const b=r.labelBounds(),span=b.right-b.left;
  const candidates=Array.from({length:80},(_,i)=>({c:{id:i%20},layer:i%7,x:b.left+(i%8)*span/7,y:b.top+12+(i%5)*26}));
  const boxes=r.layoutSpeciesLabels(candidates);
  assert.ok(boxes.length>0);assert.ok(boxes.length<=r.labelViewLimit());
  assert.equal(new Set(boxes.map(x=>x.id)).size,boxes.length);
  for(const a of boxes){assert.ok(a.x>=b.left&&a.x+a.w<=b.right+.001);assert.ok(a.y>=b.top&&a.y+a.h<=b.bottom+.001)}
  for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
   const a=boxes[i],q=boxes[j];assert.ok(a.x+a.w+6<=q.x||q.x+q.w+6<=a.x||a.y+a.h+6<=q.y||q.y+q.h+6<=a.y);
  }
 }
});
test('label rotation follows viewing time at every speed and freezes while paused or reading',()=>{
 const r=active();r.labelEpoch();
 for(let t=100;t<=4900;t+=100){r.setClock(t);r.state().speed=t<2000?1:6;assert.equal(r.labelEpoch(),0)}
 r.setClock(5000);assert.equal(r.labelEpoch(),1);
 r.state().paused=true;for(let t=5100;t<=11000;t+=100){r.setClock(t);assert.equal(r.labelEpoch(),1)}
 r.state().paused=false;r.open('settings','Settings','');for(let t=11100;t<=17000;t+=100){r.setClock(t);assert.equal(r.labelEpoch(),1)}r.close();
 for(let t=17100;t<=21900;t+=100){r.setClock(t);assert.equal(r.labelEpoch(),1)}
 r.setClock(22000);assert.equal(r.labelEpoch(),2);
});
test('one camera button cycles directly without opening a panel',()=>{
 const r=active(),s=r.state();s.paused=true;s.speed=4;
 for(const view of [1,2,0]){s.pin={x:40,y:700};s.ending.showHost=true;r.cycleView();assert.equal(s.view,view);assert.equal(s.pin,null);assert.equal(s.ending.showHost,false);assert.equal(s.paused,true);assert.equal(s.speed,4);assert.equal(r.panel(),'')}
});
test('all twenty species retain their full scientific information behind the basic profile',()=>{
 const r=active();
 for(const a of r.atlas){
  r.inspect(a.id,true,false);const profile=r.profiles[a.id],body=r.elements.get('h343panel').innerHTML,advanced=body.indexOf('<details class="speciesAdvanced">');
  assert.ok(body.indexOf('<dl class="basicFacts">')<advanced);assert.ok(body.indexOf('<div class="facts">')>advanced);
  for(const value of [a.name,a.ecology,profile.home,profile.shape,profile.oxygen,profile.group,profile.clinical,profile.story,profile.network,profile.observe])assert.ok(body.includes(value),a.name);
 }
});
test('opening the progress explanation reports the current stage without changing it',()=>{
 const r=active(),s=r.state();s.level=3;s.p=.42;r.showProgress();
 assert.equal(s.level,3);assert.equal(s.p,.42);assert.ok(r.elements.get('h343panel').innerHTML.includes('42%'));assert.ok(r.elements.get('h343panel').innerHTML.includes('Mỗi giai đoạn bắt đầu lại từ 0%'));
});

test('dentin population follows the expanding cavity after its population cap is reached',()=>{
 const r=active(),s=r.state();s.level=3;s.p=.15;s.front=r.dej(s.lesionX)+24;
 for(let i=0;i<12;i++)r.wave(1);r.updateDeepCells(5);
 const cells=s.cells.filter(c=>c.zone===1),count=cells.length,initial=Math.max(...cells.map(c=>c.y));
 assert.equal(count,r.zoneCapacity(1));
 s.p=.94;s.front=398;s.tissue.enamel=.3;s.tissue.dentin=.4;
 for(let i=0;i<100;i++)r.updateDeepCells(.1);
 assert.equal(s.cells.filter(c=>c.zone===1).length,count);assert.ok(Math.max(...cells.map(c=>c.y))>initial+70);
 assert.ok(cells.some(c=>Math.abs(c.x-s.lesionX)>12));
 for(const c of cells){const range=r.dentinRange();assert.ok(c.y>=range.top&&c.y<=range.bottom);assert.ok(Math.abs(c.x-s.lesionX)<=r.cavityHalfWidth(c.y)+.001)}
});
test('pulp and canal bacteria follow the front instead of filling only the initial chamber',()=>{
 const r=active(),s=r.state();s.level=4;s.p=.05;s.front=445;
 for(let i=0;i<12;i++)r.wave(2);r.updateDeepCells(5);
 const cells=s.cells.filter(c=>c.zone===2),n=cells.length,initial=Math.max(...cells.map(c=>c.y));
 s.front=825;s.p=1;for(let i=0;i<100;i++)r.updateDeepCells(.1);
 assert.equal(cells.length,n);assert.ok(Math.max(...cells.map(c=>c.y))>initial+200);
 for(const c of cells){assert.ok(c.y>=414&&c.y<=814);assert.ok(Math.abs(c.x-r.canal(c.y,c.pulpSite.side))<=3.001)}
});
test('apical progression continues past an observation checkpoint without opening any automatic panel',()=>{
 const r=active(),s=r.state(),e=s.ending;s.level=6;s.necrosis=1;e.active=true;e.age=160;e.rootSource=1;e.source=1;
 for(const f of e.foci)Object.assign(f,{activity:1,inflammation:.8,pus:.55,boneLoss:.4,age:160});
 assert.ok(r.endingCheckpoint());const before=s.time;
 for(let i=0;i<120;i++)r.update(.1);
 assert.ok(s.time>before+11);assert.ok(e.age>171);assert.equal(r.panel(),'');assert.equal(s.paused,false);assert.equal(s.ended,false);
});
test('enamel and dentin continue to lose tissue after the periapical stage while risk remains active',()=>{
 const r=active(),s=r.state(),e=s.ending;s.level=6;s.front=825;s.ph=4;s.coverage=1;s.substrate=1;s.necrosis=1;e.active=true;e.age=200;e.hasPeriodontitis=true;e.periodontal.left=.75;e.periodontal.right=.7;
 for(const f of e.foci)Object.assign(f,{activity:1,inflammation:.9});
 r.updateTissueDamage(150);const first={...s.tissue,resorption:[...s.tissue.resorption]};
 r.updateTissueDamage(150);assert.ok(s.tissue.enamel>first.enamel);assert.ok(s.tissue.dentin>first.dentin);assert.ok(s.tissue.collapse>first.collapse);
 assert.ok(s.tissue.rootCaries.some(v=>v>0));assert.ok(s.tissue.resorption.some(v=>v>0));assert.ok(r.tissueCutY(s.lesionX)>r.surface(s.lesionX));
 const lost=[s.tissue.enamel,s.tissue.dentin,s.tissue.collapse,...s.tissue.resorption],cut=r.tissueCutY(s.lesionX);
 s.sourceControlled=true;e.periodontal.communication=false;r.updateTissueDamage(120);
 assert.deepEqual([s.tissue.enamel,s.tissue.dentin,s.tissue.collapse,...s.tissue.resorption],lost);assert.equal(r.tissueCutY(s.lesionX),cut);
});
test('root resorption and exposed-root caries are conditional rather than inevitable after abscess',()=>{
 const r=active(),s=r.state(),e=s.ending;s.level=6;s.front=825;s.ph=7;s.substrate=0;e.active=true;e.age=200;e.hasPeriodontitis=false;
 for(const f of e.foci)Object.assign(f,{activity:0,inflammation:.1});r.updateTissueDamage(300);
 assert.equal(s.tissue.enamel,0);assert.equal(s.tissue.dentin,0);assert.ok(s.tissue.rootCaries.every(v=>v===0));assert.ok(s.tissue.resorption.every(v=>v===0));
});
test('drainage stays beside both roots before its sulcular or mucosal exit',()=>{
 const r=active();
 for(const root of [0,1]){
  const side=root===0?-1:1,track=r.rootDrainTrack(root);
  for(const [x,y] of track.filter(p=>p[1]>=380&&p[1]<=800)){const offset=(x-r.rootSurfaceX(y,side))*side;assert.ok(offset>=4&&offset<=14)}
  const f={root,x:root===0?128:232,y:838,drainRoute:'sulcus'},sulcus=r.drainPath(f);assert.equal(sulcus.at(-1)[1],315);
  f.drainRoute='mucosa';const mucosa=r.drainPath(f);assert.equal(mucosa.at(-1)[1],358);assert.equal(mucosa.at(-1)[0],root===0?23:337);
 }
});
test('the two interdental papillae and recession follow cervical attachment and alveolar crest positions',()=>{
 const r=active(),s=r.state();s.ending.hasPeriodontitis=false;const healthy=r.gingivalRegions().filter(g=>g.papilla);assert.equal(healthy.length,2);
 for(const g of healthy){assert.ok(g.papilla.x>g.anchors[0].x&&g.papilla.x<g.anchors[1].x);assert.ok(g.papilla.y<Math.min(...g.anchors.map(a=>a.y)))}
 s.ending.hasPeriodontitis=true;s.ending.periodontal.left=.72;s.ending.periodontal.right=.65;
 const changed=r.gingivalRegions().filter(g=>g.papilla);assert.ok(changed[0].papilla.y>healthy[0].papilla.y);assert.ok(r.alveolarCrestY(-1)>413);
 assert.ok(r.alveolarCrestY(-1)>342+r.gingivalRecession(-1)+20);
});
test('advanced crown loss, root defects and drainage render in every view without altering adjacent pulp vitality',()=>{
 const r=active(),s=r.state();s.level=6;s.front=825;s.ending.active=true;s.ending.hasPeriodontitis=true;s.ending.periodontal.left=.7;s.ending.periodontal.right=.6;
 Object.assign(s.tissue,{enamel:.9,dentin:.95,collapse:.9,resorption:[.55,.25],rootCaries:[.7,.4]});
 for(const f of s.ending.foci)Object.assign(f,{activity:1,inflammation:.8,boneLoss:.6,radius:65,pus:.6,drainRoute:'sulcus',drainProgress:1,drainOpen:true});
 for(const view of [0,1,2]){s.view=view;r.camera(1);r.render()}
 assert.ok(s.ending.neighbors.every(n=>n.pulpVitality===1));
});


test('root caries intersects the exposed root and plaque does not remain on a lost crown',()=>{
 const r=active(),s=r.fixture();r.finishOpening();s.level=6;s.front=825;s.ending.active=true;s.ending.hasPeriodontitis=true;s.ending.periodontal.left=.7;s.ending.periodontal.right=.65;
 Object.assign(s.tissue,{enamel:1,dentin:1,collapse:1,rootCaries:[.8,.6]});
 for(let i=0;i<2;i++){
  const side=i===0?-1:1,q=r.rootCariesShape(i),margin=342+r.gingivalRecession(side);
  assert.ok(q.y>342&&q.y<margin);assert.ok(q.rx>Math.abs(q.x-r.rootSurfaceX(q.y,side)));
 }
 r.updateTissueDamage(0);
 assert.ok(s.cells.filter(c=>c.zone===0).every(c=>r.surfaceSupported(c.x)));
 assert.ok(s.pellicle.every(v=>v===0));assert.ok(s.eps.every(v=>v===0));
});

test('anatomical leaders follow surviving tissue after crown destruction',()=>{
 const r=active(),s=r.state();assert.ok(r.anatomyLabelEntries().some(e=>e[1]==='enamel'));
 s.level=6;s.front=825;Object.assign(s.tissue,{enamel:1,dentin:1,collapse:1});
 const entries=r.anatomyLabelEntries();assert.ok(!entries.some(e=>e[1]==='enamel'));
 const dentin=entries.find(e=>e[1]==='dentin');assert.ok(dentin[3]>r.tissueCutY(dentin[2]));assert.equal(dentin[3],520);
});
