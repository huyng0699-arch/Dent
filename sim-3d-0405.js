/* HOST ZERO — live volumetric cutaway. All state is read-only and supplied by
   the existing simulation. Orthographic projection preserves model hit tests. */
import * as THREE from './three.module.min.js';
import {R46} from './r46-shell-0405.js';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const v=(x,y,z)=>new THREE.Vector3(x,y,z);
const surface=x=>147+23*Math.exp(-((x-180)**2)/1500)-13*Math.exp(-((x-92)**2)/1400)-11*Math.exp(-((x-268)**2)/1300)+11*Math.pow(Math.abs(x-180)/180,5);
function decode(s,Type){const raw=atob(s),data=Uint8Array.from(raw,c=>c.charCodeAt(0));return new Type(data.buffer)}
export function cutawayGeometry(){
 const positions=Float32Array.from(decode(R46.positions,Int16Array),v=>v/16),rawUV=decode(R46.uv,Uint16Array),uv=new Float32Array(rawUV.length),colors=[];
 const enamel=new THREE.Color('#fff8e9'),cervical=new THREE.Color('#eee1c8'),cementum=new THREE.Color('#c9ab83');
 for(let i=0;i<positions.length/3;i++){
  const x=rawUV[i*2]/65535,y=rawUV[i*2+1]/65535;uv[i*2]=x;uv[i*2+1]=1-y;
  const Y=y*850;const col=enamel.clone().lerp(cervical,smooth((Y-226)/120)).lerp(cementum,smooth((Y-338)/148));
  const shade=.985+.015*Math.sin(positions[i*3]*.09+positions[i*3+1]*.033);col.multiplyScalar(shade);colors.push(col.r,col.g,col.b)
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(positions,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.setIndex(new THREE.BufferAttribute(decode(R46.indices,Uint16Array),1));g.computeVertexNormals();return g
}
function make(){
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NoToneMapping;renderer.setPixelRatio(1);
 const toothScene=new THREE.Scene(),microScene=new THREE.Scene();
 const cam=new THREE.OrthographicCamera(-180,180,270,-270,.1,2600);
 function lights(scene){scene.add(new THREE.HemisphereLight(0xffffff,0x806b78,1.0));for(const [color,intensity,p] of [[0xfff7ed,1.5,[-260,410,550]],[0xb6ddff,.70,[420,30,180]],[0xffd6b9,.4,[0,-400,100]]]){const l=new THREE.DirectionalLight(color,intensity);l.position.set(...p);scene.add(l)}}
 lights(toothScene);lights(microScene);const rim=new THREE.DirectionalLight(0xffe5cd,.65);rim.position.set(180,430,-150);toothScene.add(rim);
 const maskCanvas=document.createElement('canvas');maskCanvas.width=360;maskCanvas.height=850;const maskCtx=maskCanvas.getContext('2d');const maskTex=new THREE.CanvasTexture(maskCanvas);
 const shell=new THREE.Mesh(cutawayGeometry(),new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.27,clearcoat:.65,clearcoatRoughness:.26,metalness:0,side:THREE.DoubleSide,alphaMap:null,alphaTest:0}));toothScene.add(shell);
 const texture=new THREE.CanvasTexture(document.createElement('canvas'));texture.colorSpace=THREE.SRGBColorSpace;
 const face=new THREE.Mesh(new THREE.PlaneGeometry(360,850),new THREE.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.015,side:THREE.DoubleSide,depthWrite:true}));face.position.set(-180,-425,0);face.scale.x=-1;toothScene.add(face);
 const spheres=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.39,metalness:0}),5000);
 const rods=new THREE.InstancedMesh(new THREE.CapsuleGeometry(1,2,3,7),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.43,metalness:0}),3000);
 const gels=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshStandardMaterial({color:0xe5c998,roughness:.24,transparent:true,opacity:.25,depthWrite:false}),1000);
 for(const m of [spheres,rods,gels]){m.count=0;m.frustumCulled=false;microScene.add(m)}
 const obj=new THREE.Object3D(),color=new THREE.Color();let width=0,height=0,dead=false,previousFace=null;const toothCache=document.createElement('canvas'),cellCache=document.createElement('canvas');let toothKey='',cellKey='',cellAt=-Infinity;
 function key(a){return [a.width,a.height,Math.round(a.cx*2),Math.round(a.cy*2),Math.round(a.scale*180),a.removeShell?1:0].join(':')}
 function cache(dst){if(dst.width!==width||dst.height!==height){dst.width=width;dst.height=height}const ctx=dst.getContext('2d');ctx.clearRect(0,0,width,height);ctx.drawImage(renderer.domElement,0,0);return dst}
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true});
 function setup(a){if(dead)return false;const w=Math.max(2,Math.round(a.width*.70)),h=Math.max(2,Math.round(a.height*.70));if(w!==width||h!==height){width=w;height=h;renderer.setSize(w,h,false)}cam.left=-a.W/(2*a.scale);cam.right=-cam.left;cam.top=a.H/(2*a.scale);cam.bottom=-cam.top;cam.position.set(-a.cx,-a.cy,1100);cam.lookAt(-a.cx,-a.cy,0);cam.updateProjectionMatrix();return true}
 function add(mesh,x,y,z,sx,sy,sz,a,tilt,c){if(mesh.count>=mesh.instanceMatrix.count)return;obj.position.set(-x,-y,z);obj.scale.set(sx,sy,sz);obj.rotation.set(tilt,0,a);obj.updateMatrix();const i=mesh.count++;mesh.setMatrixAt(i,obj.matrix);if(c){color.set(c);mesh.setColorAt(i,color)}}
 function cells(a,list,matrix){
  if(dead)return null;const k=key(a),now=performance.now();if(k===cellKey&&now-cellAt<50)return cellCache;if(!setup(a))return null;cellKey=k;cellAt=now;spheres.count=rods.count=gels.count=0;
  for(const q of matrix||[]){add(gels,q.x,q.y,3,q.r,q.r*.60,q.r*.52,0,0,null)}
  for(const c of list){
   const {x,y,angle,form,variant,color:col}=c,s=c.size,co=Math.cos(angle),si=Math.sin(angle),z=8+3*Math.sin(c.phase||0),tilt=.45*Math.sin((c.phase||0)+.7);
   const part=(u,w,r,rr=r)=>add(spheres,x+u*co-w*si,y+u*si+w*co,z,r*s,rr*s,r*s,.2,tilt,col);
   const capsule=(u,w,len,r,rotation=0)=>add(rods,x+u*co-w*si,y+u*si+w*co,z,r*s,len*s/4,r*s,angle+rotation-Math.PI/2,tilt,col);
   if(form==='chain'){const n=3+variant%3;for(let j=0;j<n;j++)part((j-(n-1)/2)*4.7*s,Math.sin(j*.8+variant)*1.4*s,2.75)}
   else if(form==='pair'){part(-2.4*s,0,2.85);part(2.4*s,.6*s,2.85)}
   else if(form==='single')part(0,0,3.25);
   else if(form==='rod'||form==='shortrod')capsule(0,0,form==='rod'?15:10,2.65);
   else if(form==='branch'){capsule(0,0,13,1.65);capsule(-1.5*s,-3*s,7,1.4,1.2);capsule(3*s,1.7*s,6,1.4,-1.1)}
   else if(form==='spindle')add(spheres,x,y,z,9*s,2.8*s,2.4*s,angle,tilt,col);
   else {for(let j=0;j<6;j++){let u=(j-2.5)*3.7*s,w=Math.sin(j*1.45)*2.5*s;part(u,w,1.7)}}
  }
  for(const m of [spheres,rods,gels]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
  renderer.render(microScene,cam);return cache(cellCache);
 }
 function tooth(a,canvas,changed){if(dead)return null;const k=key(a);if(!changed&&previousFace===canvas&&k===toothKey)return toothCache;if(!setup(a))return null;toothKey=k;
  if(previousFace!==canvas){texture.image=canvas;previousFace=canvas;changed=true}
  if(changed){texture.needsUpdate=true;maskCtx.globalCompositeOperation='source-over';maskCtx.clearRect(0,0,360,850);maskCtx.drawImage(canvas,0,0);maskCtx.globalCompositeOperation='source-in';maskCtx.fillStyle='#fff';maskCtx.fillRect(0,0,360,850);maskCtx.globalCompositeOperation='destination-over';maskCtx.fillStyle='#000';maskCtx.fillRect(0,0,360,850);maskCtx.globalCompositeOperation='source-over';maskTex.needsUpdate=true}
  const alpha=a.removeShell?maskTex:null;if(shell.material.alphaMap!==alpha){shell.material.alphaMap=alpha;shell.material.alphaTest=alpha?.5:0;shell.material.needsUpdate=true}
  // Preserve existing hard-tissue-loss silhouettes on rear geometry, not just the face.
  renderer.render(toothScene,cam);return cache(toothCache);
 }
 return {tooth,cells,renderer,dispose(){dead=true;renderer.dispose();texture.dispose();maskTex.dispose()}};
}
let instance,failed=false;
function get(){if(failed)return null;if(!instance){try{instance=make()}catch(e){failed=true;console.warn('HOST ZERO anatomy WebGL unavailable',e)}}return instance}
if(typeof window!=='undefined')window.HZAnatomy3D={get};
