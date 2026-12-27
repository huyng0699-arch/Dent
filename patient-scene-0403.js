/* HOST ZERO v0.4.0.3 — original renderer for CC0 MakeHuman patient.
   Geometry and textures: MakeHuman core assets, CC0 (see PATIENT_ASSETS.md). */
import * as THREE from './three.module.min.js';
import {geometry} from './patient-geometry.js';
import {textures} from './patient-textures.js';
import {createDentition} from './dental-anatomy-0402.js';
import {createClinic} from './clinic-0403.js';
const intro=document.getElementById('h343intro'), begin=document.getElementById('h343begin'), status=document.getElementById('h343patientStatus');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t, smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
function typed(s,Type){const raw=atob(s),b=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)b[i]=raw.charCodeAt(i);return new Type(b.buffer)}
async function start(){
 if(!intro||intro.hidden)return;
 const r=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
 r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.setClearColor(0x000000,0);r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.04;
 const canvas=r.domElement;canvas.id='h343patient3d';canvas.setAttribute('aria-hidden','true');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;visibility:hidden';
 intro.prepend(canvas);
 const scene=new THREE.Scene();
 const clinic=createClinic();scene.add(clinic);
 const cam=new THREE.PerspectiveCamera(32,1,.008,45);
 scene.add(new THREE.HemisphereLight(0xfff5ec,0xb1a3ad,1.5));
 function light(c,p,i){const x=new THREE.DirectionalLight(c,i);x.position.set(...p);scene.add(x)}
 light(0xfff2e7,[-3,6,5],1.8);light(0xe6efff,[4,3,3],.85);light(0xe0f5fd,[1,4,-4],1.1);
 const loader=new THREE.TextureLoader(), tex={};
 await Promise.all(Object.entries(textures).map(async ([k,url])=>{const t=await loader.loadAsync(url);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy());tex[k]=t}));
 if(intro.hidden||intro.dataset.ready==='fallback'){r.dispose();canvas.remove();return}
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
  if(name==='teeth')continue; // one fitted dentition for every camera shot
  const g=new THREE.BufferGeometry(),p=Float32Array.from(typed(d.p,Int16Array),n=>n/4096),uv=Float32Array.from(typed(d.uv,Uint16Array),n=>n/65535),weld=typed(d.w,Uint16Array);
  g.setAttribute('position',new THREE.BufferAttribute(p.slice(),3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(typed(d.i,Uint16Array),1));normals(g,weld);
  const o=new THREE.Mesh(g,mats[name]);o.frustumCulled=false;group.add(o);
  meshes[name]={o,g,p,weld,m:d.m?Float32Array.from(typed(d.m,Int16Array),n=>n/4096):null};
 }
 // One scene: face, upper dentition and articulated mandible.
 const dentition=createDentition();scene.add(dentition.root);
 // Fit the textured anatomical tongue into the same mandibular coordinate system.
 const tongue=meshes.tongue;group.remove(tongue.o);dentition.lower.add(tongue.o);dentition.tongue.visible=false;
 tongue.g.computeBoundingBox();const tb=tongue.g.boundingBox,tc=tb.getCenter(new THREE.Vector3()),ts=tb.getSize(new THREE.Vector3());
 tongue.o.scale.set(.28/ts.x,.052/ts.y,.36/ts.z);tongue.o.position.set(-tc.x*tongue.o.scale.x,2.777-tc.y*tongue.o.scale.y,.76-tc.z*tongue.o.scale.z);
 tongue.o.material.color.set(0xd69a9c);
 const cavity=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.MeshStandardMaterial({color:0x58313a,roughness:.88}));
 cavity.position.set(0,2.88,.46);cavity.scale.set(.30,.205,.12);group.add(cavity);
 let last=-1,ww=0,hh=0,raf=0,disposed=false,lastT=-1,rendered=false;
 const headMaterials=Object.entries(meshes).filter(([k])=>k!=='tongue').map(([,a])=>a.o.material).concat(cavity.material);
 const upperMaterials=[];dentition.upper.traverse(o=>{if(o.isMesh)upperMaterials.push(o.material)});
 function fade(materials,opacity){for(const mat of materials){const tr=opacity<.999;if(mat.transparent!==tr){mat.transparent=tr;mat.depthWrite=!tr;mat.needsUpdate=true}mat.opacity=opacity}}
 function pose(m){if(Math.abs(m-last)<.0005)return;last=m;for(const a of Object.values(meshes))if(a.m&&a!==tongue){const q=a.g.attributes.position.array;for(let j=0;j<q.length;j++)q[j]=a.p[j]+a.m[j]*m*.46;a.g.attributes.position.needsUpdate=true;normals(a.g,a.weld)}dentition.pose(m*.72);}
 function clean(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);for(const a of Object.values(meshes))a.g.dispose();for(const t of Object.values(tex))t.dispose();for(const m of Object.values(mats))m.dispose();cavity.geometry.dispose();cavity.material.dispose();dentition.dispose();clinic.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});r.dispose();canvas.remove();}
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);
 function frame(now){
  if(!intro.isConnected||intro.hidden){clean();return}
  const w=intro.clientWidth,h=intro.clientHeight;if(w&&h){
   const resized=ww!==w||hh!==h;if(resized){ww=w;hh=h;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
   const t=intro.dataset.phase==='journey'?Number(intro.dataset.time||0):0;
   if(t!==lastT||resized||!rendered){
    lastT=t;const open=smooth(t/1.22);pose(open);
    const cut=t>=1.79;
    // Hide exterior only at the midpoint of a short, opaque cutaway transition.
    // Never make a human skin mesh transparent or swap the dentition.
    group.visible=!cut;dentition.upper.visible=!cut;clinic.visible=t<1.6;
    const blend=t<1.63?1:t<1.79?1-smooth((t-1.63)/.16):smooth((t-1.79)/.19);
    canvas.style.opacity=String(blend);
    const fit=Math.max(1,.62/cam.aspect);
    const p0=v(0,3.25,.62+(6.05-.62)*fit),q0=v(0,3.25,.62);
    const p1=v(0,3.02,3.35),q1=v(0,2.87,.91);
    const p2=v(0,4.40,2.34),q2=v(0,2.71,.74);
    const target=dentition.focus(),p3=target.clone().add(v(.025,.40,.26));
    const a=smooth(t/1.6),b=smooth((t-1.6)/.74),c=smooth((t-2.34)/.66);
    cam.position.copy(p0).lerp(p1,a).lerp(p2,b).lerp(p3,c);
    cam.lookAt(q0.clone().lerp(q1,a).lerp(q2,b).lerp(target,c));
    r.render(scene,cam);rendered=true;
    if(intro.dataset.ready!=='true'){
      canvas.style.visibility='visible';intro.dataset.patientRenderer='makehuman-webgl';intro.dataset.ready='true';status.hidden=true;begin.disabled=false;
    }
   }
  }
  raf=requestAnimationFrame(frame)
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();clean();fallback()});
 frame(performance.now());
}
function fallback(){
 if(!intro||intro.hidden)return;
 const c=document.getElementById('h343patient3d');if(c)c.remove();
 intro.dataset.ready='fallback';intro.dataset.patientRenderer='unavailable';
 status.hidden=false;status.textContent='Không tải được mô hình 3D. Có thể vào mô phỏng răng trực tiếp.';begin.disabled=false;
}
start().catch(e=>{console.warn('HOST ZERO: WebGL unavailable',e);fallback()});
