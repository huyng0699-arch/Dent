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
 code=code.replace('reset();render();let last=performance.now()',`Object.assign(__exports,{state:()=>S,labelEpoch,labelViewLimit,labelBounds,layoutSpeciesLabels,selectView,cameraPicker,showProgress,syncTray,speedLabel,cycleSpeed,musicPicker,settings,drawRegionalGingiva,paintPeriodontalBundles,habitatPool,zoneCapacity,labelBudget,labelLayer,labelCandidates,narrationText,narrationDuration,coadhesionWeight,matrixEdges,cellPos,ambientAcidStrength,surface,basalHeight,isBasal,updateBrush,drawAmbientAcidity,resizeViewport,dentalFocus,openingPose,beginOpening,advanceOpening,startTour,stopTour,nextTour,tour:()=>tourStep,endingCheckpoint,presentEnding,maybePresentEnding,reset,update,grow,biofilm,mineralDrive,updateColonization,growthRate,arrivalWeights,stableSurface,contactSurface,physiology,epsHeight,rebuildSurfaceNeighborhood,act,actions,suggestedAction,chooseHint,finishOpening,finishBrush,startBrush,wave,recordHistory,inspect,book,open,close,profiles,atlas,discoveries,discoveryPanel,inspectTissue,tissues,glossary,render,Audio,paintHistory,openEnvironment,modelCSV,setSeed:n=>{runSeed=n},initializeEnding,updatePeriapical,endingRates,applyEndingEvent,regionAnatomy,focusOutcome,endingCSV,exam,inspectRegionalTooth,camera,project,endingTitle,endingTreatment,resetFreshRun,endingSourcesActive,endingInRecovery,periodontalSourceActive,endingHint});runSeed=3437;reset();let last=performance.now()`);
 vm.runInContext(code,vm.createContext(sandbox));const t=sandbox.__exports;
 return {...t,elements,listeners,setClock:n=>{clock=n},run(seconds,renderEvery=0){for(let i=0;i<Math.ceil(seconds*60);i++){t.update(1/60);if(renderEvery&&i%renderEvery===0)t.render()}},fixture(id=5,n=90){t.reset();const s=t.state();s.cells=[];for(let i=0;i<n;i++)s.cells.push({id,x:20+i%27*12,y:135,zone:0,age:1,a:0,phase:0,variant:0,division:0,birth:null,bonus:false,life:Infinity,route:null,adhesion:'attached',attachedAge:12,growthProgress:0,cycle:10,detachBudget:100,detachLoad:0,colony:i+1});s.substrate=1;return s}};
}
function active(){const r=runtime();r.finishOpening();return r}
const previous=fs.readFileSync(path.join(__dirname,'../archive/releases/HOST_ZERO_v0.3.4.16.html'),'utf8');
function block(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert.ok(i>=0&&j>i,a);return s.slice(i,j)}
test('current release parses and Pages points to v350',()=>{new vm.Script(html.match(/<script>([\s\S]*)<\/script>/)[1]);assert.ok(html.includes('0.3.5.0'));assert.ok(fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').includes('HOST_ZERO_v0.3.5.0.html'))});
test('technical labels removed and Settings outside dock',()=>{assert.ok(!html.includes('R46 · HÀM DƯỚI PHẢI'));assert.ok(!html.includes('id="h343audio"'));const dock=block(html,'<div class="bar">','<div id="h343tray"');assert.ok(!dock.includes('id="h343gear"'));assert.ok(dock.indexOf('id="h343play"')<dock.indexOf('id="h343speedQuick"'));assert.ok(dock.includes('id="h343musicPicker"'));assert.ok(html.includes('opacity:.60'));assert.ok(html.includes("S.level===0?'':endingTitle()"))});
test('speed cycle preserves old real-time default and resets correctly',()=>{const r=active();assert.equal(r.state().speed,1);assert.equal(r.speedLabel(),'0.5');for(const [v,label] of [[2,'1'],[4,'2'],[6,'3'],[1,'0.5']]){r.cycleSpeed();assert.equal(r.state().speed,v);assert.equal(r.speedLabel(),label)}r.cycleSpeed();r.reset();assert.equal(r.speedLabel(),'0.5')});
test('music picker accepts tracks and does not toggle global audio preference',()=>{const r=active();const pref=r.Audio.preferred;for(const id of ['morning','cloud','off','original']){r.Audio.selectTrack(id);assert.equal(r.Audio.track,id);assert.equal(r.Audio.preferred,pref)}r.Audio.selectTrack('invalid');assert.equal(r.Audio.track,'original');r.musicPicker();assert.ok(r.elements.get('h343panel').innerHTML.includes('data-track="morning"'));r.close()});
test('the current version renders all three views using original model and periodontal illustration',()=>{const r=active();for(const v of [0,1,2]){r.state().view=v;r.camera(1);r.render()}r.state().level=6;r.state().ending.active=true;r.render();assert.ok(html.includes('drawRegionalGingiva();drawPulp()'));assert.ok(html.includes('function paintPeriodontalBundles('))});
test('approved R46 geometry, opening animation, biological rates and camera are unchanged',()=>{for(const [a,b] of [['function surface(x){','const gums='],['function openingPose(seconds){','function finishOpening('],['function biofilm(dt){','function observeEnvironment(dt){'],['function updateBrush(dt){','function drawColonization(){'],['function updatePeriapical(dt){','const outcomeNames='],['function camera(dt){','function regionLabels(){']])assert.equal(block(html,a,b),block(previous,a,b),a)});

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
test('choosing a view clears a dragged camera and preserves the simulation pause and speed',()=>{
 const r=active(),s=r.state();s.paused=true;s.speed=4;
 for(const view of [2,0,1]){s.pin={x:40,y:700};s.ending.showHost=true;r.cameraPicker();r.selectView(view);assert.equal(s.view,view);assert.equal(s.pin,null);assert.equal(s.ending.showHost,false);assert.equal(s.paused,true);assert.equal(s.speed,4);assert.equal(r.elements.get('h343panel').hidden,true)}
 r.selectView(8);assert.equal(s.view,1);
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

