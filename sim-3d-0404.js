/* HOST ZERO — live volumetric cutaway. All state is read-only and supplied by
   the existing simulation. Orthographic projection preserves model hit tests. */
import * as THREE from './three.module.min.js';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const v=(x,y,z)=>new THREE.Vector3(x,y,z);
const surface=x=>147+23*Math.exp(-((x-180)**2)/1500)-13*Math.exp(-((x-92)**2)/1400)-11*Math.exp(-((x-268)**2)/1300)+11*Math.pow(Math.abs(x-180)/180,5);
function outline(){
 const points=[];for(let x=15;x<=345;x+=3)points.push([x,surface(x)]);
 let a=points.at(-1);
 function curve(b,c,d,count=14){const p=a;for(let i=1;i<=count;i++){const t=i/count,s=1-t;points.push([s*s*s*p[0]+3*s*s*t*b[0]+3*s*t*t*c[0]+t*t*t*d[0],s*s*s*p[1]+3*s*s*t*b[1]+3*s*t*t*c[1]+t*t*t*d[1]])}a=d}
 function line(p,n=10){const old=a;for(let i=1;i<=n;i++)points.push([old[0]+(p[0]-old[0])*i/n,old[1]+(p[1]-old[1])*i/n]);a=p}
 const q=(b,d)=>curve([a[0]+2*(b[0]-a[0])/3,a[1]+2*(b[1]-a[1])/3],[d[0]+2*(b[0]-d[0])/3,d[1]+2*(b[1]-d[1])/3],d);
 curve([361,220],[332,294],[298,342]);curve([293,388],[271,444],[270,480]);line([258,755],19);q([252,838],[232,838]);q([211,839],[209,805]);line([194,640]);q([180,601],[166,640]);line([151,805]);q([149,839],[128,838]);q([108,838],[102,755]);line([90,480],19);curve([89,444],[67,388],[62,342]);curve([28,294],[-1,220],[15,surface(15)]);points.pop();return points;
}
function shellGeometry(){
 const p=outline(),N=p.length,K=22,pos=[],col=[],uv=[],idx=[];
 const em=new THREE.Color('#fff7df'),root=new THREE.Color('#d7b080'), neck=new THREE.Color('#eed4a8');
 for(let k=0;k<=K;k++){const t=k/K;
  for(const [x,y] of p){
   const crown=1-smooth((y-275)/130),depth=(54+95*crown)*Math.sin(t*Math.PI*.5),ctr=y<620?180:x<180?128:232;
   const taper=1-(.30+.17*crown)*t*t;
   const xx=ctr+(x-ctr)*taper;
   const cusps=25*Math.exp(-((x-68)**2)/720)+20*Math.exp(-((x-180)**2)/780)+20*Math.exp(-((x-288)**2)/680); const fissure=(8*Math.exp(-((x-123)**2)/140)+10*Math.exp(-((x-238)**2)/130))*Math.sin(Math.PI*t);
   const yy=y-(y<195?cusps*Math.sin(t*Math.PI)-fissure:0);
   // Oblique geometry behind the unchanged cut plane: depth and back cusps are true mesh surfaces.
   pos.push(-xx+depth*.24,-yy+depth*.34,-depth-.5);
   const c=em.clone().lerp(neck,smooth((y-235)/110)).lerp(root,smooth((y-350)/220)); if(y<195)c.lerp(new THREE.Color(0xb59e80),clamp(fissure*.035,0,.28));col.push(c.r,c.g,c.b);uv.push(x/360,1-y/850);
  }
 }
 for(let k=0;k<K;k++)for(let j=0;j<N;j++){const a=k*N+j,b=k*N+(j+1)%N,c=(k+1)*N+j,d=(k+1)*N+(j+1)%N;idx.push(a,b,c,b,d,c)}
 const cap=THREE.ShapeUtils.triangulateShape(p.map(([x,y])=>new THREE.Vector2(x,y)),[]);
 for(const q of cap)idx.push(K*N+q[2],K*N+q[1],K*N+q[0]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;
}
export function cutawayGeometry(){return shellGeometry()}
function make(){
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NoToneMapping;renderer.setPixelRatio(1);
 const toothScene=new THREE.Scene(),microScene=new THREE.Scene();
 const cam=new THREE.OrthographicCamera(-180,180,270,-270,.1,2600);
 function lights(scene){scene.add(new THREE.HemisphereLight(0xffffff,0x806b78,1.0));for(const [color,intensity,p] of [[0xfff7ed,1.5,[-260,410,550]],[0xb6ddff,.70,[420,30,180]],[0xffd6b9,.4,[0,-400,100]]]){const l=new THREE.DirectionalLight(color,intensity);l.position.set(...p);scene.add(l)}}
 lights(toothScene);lights(microScene);
 const maskCanvas=document.createElement('canvas');maskCanvas.width=360;maskCanvas.height=850;const maskCtx=maskCanvas.getContext('2d');const maskTex=new THREE.CanvasTexture(maskCanvas);
 const shell=new THREE.Mesh(shellGeometry(),new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.19,clearcoat:.7,clearcoatRoughness:.21,metalness:0,side:THREE.DoubleSide,alphaMap:maskTex,alphaTest:.5}));toothScene.add(shell);
 const texture=new THREE.CanvasTexture(document.createElement('canvas'));texture.colorSpace=THREE.SRGBColorSpace;
 const face=new THREE.Mesh(new THREE.PlaneGeometry(360,850),new THREE.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.015,side:THREE.DoubleSide,depthWrite:true}));face.position.set(-180,-425,0);face.scale.x=-1;toothScene.add(face);
 const spheres=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.39,metalness:0}),5000);
 const rods=new THREE.InstancedMesh(new THREE.CapsuleGeometry(1,2,3,7),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.43,metalness:0}),3000);
 const gels=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshStandardMaterial({color:0xe5c998,roughness:.24,transparent:true,opacity:.25,depthWrite:false}),1000);
 for(const m of [spheres,rods,gels]){m.count=0;m.frustumCulled=false;microScene.add(m)}
 const obj=new THREE.Object3D(),color=new THREE.Color();let width=0,height=0,dead=false,previousFace=null;const toothCache=document.createElement('canvas'),cellCache=document.createElement('canvas');let toothKey='',cellKey='',cellAt=-Infinity;
 function key(a){return [a.width,a.height,Math.round(a.cx*2),Math.round(a.cy*2),Math.round(a.scale*180)].join(':')}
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
  // Preserve existing hard-tissue-loss silhouettes on rear geometry, not just the face.
  renderer.render(toothScene,cam);return cache(toothCache);
 }
 return {tooth,cells,renderer,dispose(){dead=true;renderer.dispose();texture.dispose();maskTex.dispose()}};
}
let instance,failed=false;
function get(){if(failed)return null;if(!instance){try{instance=make()}catch(e){failed=true;console.warn('HOST ZERO anatomy WebGL unavailable',e)}}return instance}
if(typeof window!=='undefined')window.HZAnatomy3D={get};
