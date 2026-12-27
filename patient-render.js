/* HOST ZERO v0.4.0.1 — original renderer for CC0 MakeHuman patient.
   Geometry and textures: MakeHuman core assets, CC0 (see PATIENT_ASSETS.md). */
import * as THREE from './three.module.min.js';
import {geometry} from './patient-geometry.js';
import {textures} from './patient-textures.js';
const intro=document.getElementById('h343intro'), svg=document.getElementById('h343openingScene');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t, smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
function typed(s,Type){const raw=atob(s),b=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)b[i]=raw.charCodeAt(i);return new Type(b.buffer)}
async function start(){
 if(!intro||intro.hidden)return;
 const r=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
 r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.setClearColor(0x000000,0);r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.13;
 const canvas=r.domElement;canvas.id='h343patient3d';canvas.setAttribute('aria-hidden','true');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;visibility:hidden';
 intro.insertBefore(canvas,svg);
 const scene=new THREE.Scene();
 const cam=new THREE.PerspectiveCamera(32,1,.008,45);
 scene.add(new THREE.HemisphereLight(0xfff4ec,0xb1a3ad,2.05));
 function light(c,p,i){const x=new THREE.DirectionalLight(c,i);x.position.set(...p);scene.add(x)}
 light(0xfff2e7,[-3,6,5],2.4);light(0xe6efff,[4,3,3],1.15);light(0xe0f5fd,[1,4,-4],1.65);
 const loader=new THREE.TextureLoader(), tex={};
 await Promise.all(Object.entries(textures).map(async ([k,url])=>{const t=await loader.loadAsync(url);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy());tex[k]=t}));
 if(intro.hidden){r.dispose();canvas.remove();return}
 const group=new THREE.Group();scene.add(group);
 const mats={
 skin:new THREE.MeshStandardMaterial({map:tex.skin,roughness:.65,metalness:0,side:THREE.DoubleSide}),
 hair:new THREE.MeshStandardMaterial({map:tex.hair,color:0x675752,roughness:.66,metalness:0,alphaTest:.22,side:THREE.DoubleSide}),
 brows:new THREE.MeshStandardMaterial({map:tex.brows,color:0x8b7064,roughness:.8,alphaTest:.18,alphaToCoverage:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1}),
 eyes:new THREE.MeshStandardMaterial({map:tex.eyes,roughness:.27,metalness:0,side:THREE.DoubleSide}),
 teeth:new THREE.MeshStandardMaterial({map:tex.teeth,roughness:.34,metalness:0,side:THREE.DoubleSide}),
 tongue:new THREE.MeshStandardMaterial({map:tex.tongue,roughness:.46,side:THREE.DoubleSide}),
 shirt:new THREE.MeshStandardMaterial({map:tex.shirt,roughness:.91,side:THREE.DoubleSide})
 };
 const meshes={};
 function normals(g,weld){
  const p=g.attributes.position.array,ix=g.index.array,n=new Float32Array(p.length),alias=new Map(),nx=new Float32Array(p.length);
  for(let i=0;i<ix.length;i+=3){
   const a=3*ix[i],b=3*ix[i+1],c=3*ix[i+2],ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
   for(const k of [a,b,c]){n[k]+=x;n[k+1]+=y;n[k+2]+=z}
  }
  for(let i=0;i<weld.length;i++){let k=alias.get(weld[i]);if(k===undefined){k=i*3;alias.set(weld[i],k)}nx[k]+=n[i*3];nx[k+1]+=n[i*3+1];nx[k+2]+=n[i*3+2]}
  for(let i=0;i<weld.length;i++){const k=alias.get(weld[i]),l=Math.hypot(nx[k],nx[k+1],nx[k+2])||1;n[i*3]=nx[k]/l;n[i*3+1]=nx[k+1]/l;n[i*3+2]=nx[k+2]/l}
  if(g.attributes.normal){g.attributes.normal.array.set(n);g.attributes.normal.needsUpdate=true}else g.setAttribute('normal',new THREE.BufferAttribute(n,3));
 }
 for(const [name,d] of Object.entries(geometry)){
  const g=new THREE.BufferGeometry(),p=Float32Array.from(typed(d.p,Int16Array),n=>n/4096),uv=Float32Array.from(typed(d.uv,Uint16Array),n=>n/65535),weld=typed(d.w,Uint16Array);
  g.setAttribute('position',new THREE.BufferAttribute(p.slice(),3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(typed(d.i,Uint16Array),1));normals(g,weld);
  const o=new THREE.Mesh(g,mats[name]);o.frustumCulled=false;group.add(o);
  meshes[name]={o,g,p,weld,m:d.m?Float32Array.from(typed(d.m,Int16Array),n=>n/4096):null};
 }
 // A dark intraoral background prevents light shining through the internal cavity.
 const cavity=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),new THREE.MeshStandardMaterial({color:0x491b24,roughness:.9}));
 cavity.position.set(0,3.17,.49);cavity.scale.set(.29,.29,.24);group.add(cavity);cavity.visible=false;
 // A dedicated close-up of the lower arch uses the identical fitted dentition.
 // No new patient state: this is the final camera shot of the existing opening.
 const arch=new THREE.Group();scene.add(arch);arch.visible=false;
 const tooth=meshes.teeth,lowerGeo=tooth.g.clone(),idx=tooth.g.index.array,lower=[];
 for(let j=0;j<idx.length;j+=3){if([idx[j],idx[j+1],idx[j+2]].every(i=>tooth.m[3*i+1]<-.008))lower.push(idx[j],idx[j+1],idx[j+2]);}
 lowerGeo.setIndex(lower);normals(lowerGeo,tooth.weld);
 const lowerMesh=new THREE.Mesh(lowerGeo,mats.teeth);arch.add(lowerMesh);
 const gingiva=new THREE.Mesh(new THREE.SphereGeometry(1,64,40),new THREE.MeshStandardMaterial({color:0xa85862,roughness:.53}));
 gingiva.position.set(0,2.57,.76);gingiva.scale.set(.245,.071,.258);arch.add(gingiva);
 const mouthFloor=new THREE.Mesh(meshes.tongue.g.clone(),mats.tongue.clone());
 mouthFloor.position.set(0,-.27,-.02);arch.add(mouthFloor);
 let last=-1,ww=0,hh=0,started=-1,raf=0,disposed=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const begin=document.getElementById('h343begin');
 // Use existing opening timeline, including reduced-motion preference, rather than introducing a second gameplay sequence.
 function pose(m){if(Math.abs(m-last)<.001)return;last=m;for(const a of Object.values(meshes))if(a.m){const q=a.g.attributes.position.array;for(let j=0;j<q.length;j++)q[j]=a.p[j]+a.m[j]*m;a.g.attributes.position.needsUpdate=true;normals(a.g,a.weld)}cavity.visible=false;cavity.position.y=3.17-.11*m}
 function clean(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);for(const a of Object.values(meshes))a.g.dispose();for(const t of Object.values(tex))t.dispose();for(const m of Object.values(mats))m.dispose();lowerGeo.dispose();gingiva.geometry.dispose();gingiva.material.dispose();mouthFloor.geometry.dispose();mouthFloor.material.dispose();cavity.geometry.dispose();cavity.material.dispose();r.dispose();canvas.remove();svg.style.visibility='';}
 function frame(now){
  if(!intro.isConnected||intro.hidden){clean();return}
  const w=intro.clientWidth,h=intro.clientHeight;if(w&&h){
   if(ww!==w||hh!==h){ww=w;hh=h;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
   let p0=[0,3.22,6.05],t0=[0,3.25,.62],p1=[0,3.34,2.95],t1=[0,3.12,.83],p2=[-.12,3.22,1.65],t2=[-.19,2.98,.72],a=0,b=0,m=0;
   // SVG's viewBox is the existing, authoritative animation state; it is retained only as WebGL fallback.
   if(intro.dataset.phase==='journey'){
    if(started<0)started=now;
    const box=svg.viewBox.baseVal;
    if(box.width>120.01){a=clamp((400-box.width)/280)}else{a=1;b=clamp((120-box.width)/98)}
    m=Number(document.getElementById('h343girlMouth').style.opacity)||0;
   }
   pose(m*.45);
   let p=p0.map((q,i)=>mix(mix(q,p1[i],a),p2[i],b)),t=t0.map((q,i)=>mix(mix(q,t1[i],a),t2[i],b));
   // Fit both landscape and portrait screens without cropping the face.
   if(a===0){const fit=Math.max(1,.62/cam.aspect);p[2]=t[2]+(p[2]-t[2])*fit;}
   const dental=a>.965;
   arch.visible=dental;group.visible=!dental;
   if(dental){
    // The patient is facing the dentist: R46 is screen-left.
    const from=[0,4.35,2.43],at=[0,2.80,.73],to=[-.25,3.14,.96],target=[-.205,2.82,.65],zoom=b*b;
    p=from.map((v,i)=>mix(v,to[i],zoom));t=at.map((v,i)=>mix(v,target[i],zoom));
    canvas.style.opacity=String(a<1?0:clamp(b/.14));
   }else{
    canvas.style.opacity=String(a>.85?1-clamp((a-.85)/.115):1);
   }
   cam.position.set(...p);cam.lookAt(...t);r.render(scene,cam);
   if(canvas.style.visibility!=='visible'){svg.style.visibility='hidden';canvas.style.visibility='visible';intro.dataset.patientRenderer='makehuman-webgl'}
  }
  raf=requestAnimationFrame(frame)
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();clean();intro.dataset.patientRenderer='svg-fallback'});
 frame(performance.now());
}
start().catch(e=>{console.warn('HOST ZERO: 3D fallback',e);const c=document.getElementById('h343patient3d');if(c)c.remove();if(svg)svg.style.visibility='';if(intro)intro.dataset.patientRenderer='svg-fallback'});
