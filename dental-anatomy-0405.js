// HOST ZERO — original illustrative mixed dentition, FDI numbering.
import * as THREE from './three.module.min.js';
import {R46_CROWN} from './r46-shell-0405.js';
const P=[{x:.031,z:1.012,md:.057,bl:.039,h:.075,type:'central'},
 {x:.088,z:.991,md:.057,bl:.047,h:.071,type:'lateral'},
 {x:.137,z:.956,md:.067,bl:.06,h:.079,type:'canine'},
 {x:.185,z:.899,md:.079,bl:.074,h:.070,type:'primaryM1'},
 {x:.219,z:.823,md:.088,bl:.083,h:.071,type:'primaryM2'},
 {x:.239,z:.730,md:.098,bl:.091,h:.078,type:'molar1'}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const signedPow=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p);
const gumMat=()=>new THREE.MeshStandardMaterial({color:0xc47c79,roughness:.54,metalness:0,side:THREE.DoubleSide});
const enamel=()=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.43,metalness:0,side:THREE.DoubleSide});
// Local axes: +u distal, +v buccal. Five cusps for mandibular permanent M1:
// mesiobuccal, distobuccal, distal, mesiolingual and distolingual.
const cuspSets={
 molar1:[[-.48,.48,.32],[.23,.53,.28],[.70,.12,.23],[-.46,-.48,.31],[.32,-.48,.29]],
 upperM1:[[-.44,.48,.26],[.45,.48,.23],[-.48,-.46,.34],[.40,-.43,.27]],
 primaryM1:[[-.42,.40,.30],[.42,.39,.23],[-.28,-.45,.27]],
 primaryM2:[[-.47,.46,.31],[.26,.51,.26],[.70,.10,.20],[-.41,-.44,.28],[.34,-.46,.25]],
 upperPrimary:[[-.42,.45,.25],[.40,.44,.22],[-.38,-.45,.30],[.39,-.44,.26]]
};
function crownGeometry(spec,type){
 const N=64,pos=[],colors=[],ix=[],h=spec.h,rx=spec.md/2,rz=spec.bl/2,cusps=cuspSets[type];
 const base=new THREE.Color('#ddc8a7'), ivory=new THREE.Color('#f0e6d3'), fissure=new THREE.Color('#a18d79');
 function occlusal(u,v){
  if(!cusps){
   if(type==='canine')return .78+.22*Math.exp(-((u+.03)**2/.17+v*v/.46));
   return .91-.10*Math.pow(Math.abs(v),1.3)-.055*u*u;
  }
  let peak=0;for(const [x,z,a] of cusps)peak=Math.max(peak,1.55*a*Math.exp(-((u-x)**2+(v-z)**2)/.135));
  const rim=.13*Math.pow(clamp(Math.hypot(u,v),0,1),2);
  return .54+rim+peak;
 }
 function put(u,v,y,scale=1,top=false){
  pos.push(u*rx*scale,y*h,v*rz*scale);
  const c=base.clone().lerp(ivory,clamp(y*1.8,0,1));
  if(top&&cusps&&y<.77)c.lerp(fissure,clamp((.77-y)*1.65,0,.29));
  colors.push(c.r,c.g,c.b);
 }
 const outline=theta=>[signedPow(Math.cos(theta),cusps?.72:.85),signedPow(Math.sin(theta),cusps?.72:.85)];
 // closed cervical bottom, rounded crown wall, then continuous occlusal surface
 const rings=[{s:.64,y:0},{s:.75,y:.12},{s:.89,y:.28},{s:.98,y:.48},{s:1,y:.53},{s:.96,y:null}];
 for(const r of rings)for(let j=0;j<N;j++){const [u,v]=outline(j*2*Math.PI/N);put(u,v,r.y===null?occlusal(u*.96,v*.96):r.y,r.s,r.y===null)}
 for(let k=1;k<=20;k++){const s=.96*(1-k/21);for(let j=0;j<N;j++){const [u,v]=outline(j*2*Math.PI/N);put(u*s,v*s,occlusal(u*s,v*s),1,true)}}
 const count=pos.length/3/N;
 for(let k=0;k<count-1;k++)for(let j=0;j<N;j++){const a=k*N+j,b=k*N+(j+1)%N,c=(k+1)*N+j,d=(k+1)*N+(j+1)%N;ix.push(a,c,b,b,c,d)}
 let center=pos.length/3;put(0,0,occlusal(0,0),1,true);for(let j=0;j<N;j++)ix.push((count-1)*N+j,center,(count-1)*N+(j+1)%N);
 center=pos.length/3;put(0,0,0);for(let j=0;j<N;j++)ix.push(j,(j+1)%N,center);
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setIndex(ix);geo.computeVertexNormals();return geo;
}
function scannedCrown(spec){
 const unpack=(s,Type)=>new Type(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
 const src=unpack(R46_CROWN.positions,Int16Array),positions=[],colors=[],base=new THREE.Color('#ead6b7'),ivory=new THREE.Color('#fff3d9');
 for(let i=0;i<src.length;i+=3){const x=src[i]/30000,y=src[i+1]/30000,z=src[i+2]/30000;positions.push(x*spec.md,y*spec.h,z*spec.bl);const c=base.clone().lerp(ivory,clamp(y*2,0,1));colors.push(c.r,c.g,c.b)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.setIndex(new THREE.BufferAttribute(unpack(R46_CROWN.indices,Uint16Array),1));g.computeVertexNormals();return g
}
function ridge(points,baseY,wide,upper){
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(p.x,0,p.z)));
 const M=132,N=32,vs=[],ind=[];
 for(let i=0;i<=M;i++){
  const t=i/M,p=curve.getPoint(t),v=curve.getTangent(t),nx=-v.z,nz=v.x;
  const w=wide*(.76+.24*Math.abs(2*t-1));const cap=Math.min(1,.12+Math.min(t,1-t)*40);
  for(let j=0;j<N;j++){const a=j*2*Math.PI/N;vs.push(p.x+nx*w*Math.cos(a)*cap,baseY+(upper?-1:1)*.037*Math.sin(a)*cap,p.z+nz*w*Math.cos(a)*cap)}
 }
 for(let i=0;i<M;i++)for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N,c=(i+1)*N+j,d=(i+1)*N+(j+1)%N;ind.push(a,b,c,b,d,c)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));geo.setIndex(ind);geo.computeVertexNormals();return new THREE.Mesh(geo,gumMat());
}
export function createDentition(){
 const root=new THREE.Group(),upper=new THREE.Group(),jaw=new THREE.Group(),lower=new THREE.Group();
 const pivot=new THREE.Vector3(0,3.13,.43);jaw.position.copy(pivot);lower.position.copy(pivot).negate();jaw.add(lower);root.add(upper,jaw);
 const target=new Map(),materials=[],geos=[];
 for(const isUpper of [false,true]){
  const group=isUpper?upper:lower,baseY=isUpper?2.928:2.827;
  const pts=P.map((p,i)=>({...p,x:p.x*(isUpper?.91:1),z:p.z+(isUpper?.085:.025),h:p.h*(isUpper?1.03:1),md:p.md*(isUpper?1.04:1),bl:p.bl*(isUpper?1.04:1)}));
  const path=[...pts.slice().reverse().map(p=>({x:-p.x,z:p.z})),...pts];
  path.unshift({x:-pts[5].x,z:pts[5].z-.064});path.push({x:pts[5].x,z:pts[5].z-.064});
  const gum=ridge(path,baseY+(isUpper?.012:-.012),.058,isUpper);group.add(gum);materials.push(gum.material);geos.push(gum.geometry);
  for(const side of [-1,1])for(let i=0;i<pts.length;i++){
   const p=pts[i],next=pts[Math.min(i+1,5)],prev=pts[Math.max(0,i-1)],dx=side*(next.x-prev.x),dz=next.z-prev.z,ang=Math.atan2(-dz,dx);
   // Child with mixed dentition: 11/12/53/54/55/16, 41/42/83/84/85/46 and contralaterals.
   const q=isUpper?(side<0?1:2):(side<0?4:3),decid=isUpper?(side<0?5:6):(side<0?8:7);
   const fdi=i<2?q*10+i+1:i===5?q*10+6:decid*10+i+1;
   const type=isUpper?(i===5?'upperM1':i>=3?'upperPrimary':p.type):p.type;
   const g=fdi===46?scannedCrown(p):crownGeometry(p,type),mat=enamel(),mesh=new THREE.Mesh(g,mat);
   // Reorient local distal axis and mirror buccal orientation on the two sides.
   mesh.rotation.y=ang;mesh.scale.z=side<0?-1:1;if(isUpper)mesh.scale.y=-1;
   mesh.position.set(side*p.x,baseY,p.z);mesh.name='FDI '+fdi;mesh.userData.fdi=fdi;group.add(mesh);target.set(fdi,mesh);geos.push(g);materials.push(mat);
  }
 }
 // Floor of mouth and tongue share the mandibular transform; no separately swapped arch.
 const tongueMat=new THREE.MeshStandardMaterial({color:0xb96d72,roughness:.55,side:THREE.DoubleSide});
 const tongueGeo=new THREE.SphereGeometry(1,64,36);const tp=tongueGeo.attributes.position;
 for(let i=0;i<tp.count;i++){let x=tp.getX(i),y=tp.getY(i),z=tp.getZ(i);tp.setXYZ(i,x*(.86+.14*z),y*(.92-.08*z)-.025*Math.exp(-x*x*30),z)}
 tongueGeo.computeVertexNormals();
 const tongue=new THREE.Mesh(tongueGeo,tongueMat);tongue.position.set(0,2.767,.755);tongue.scale.set(.143,.024,.177);lower.add(tongue);geos.push(tongueGeo);materials.push(tongueMat);
 const floor=new THREE.Mesh(new THREE.SphereGeometry(1,64,32),gumMat());floor.position.set(0,2.729,.81);floor.scale.set(.181,.033,.204);lower.add(floor);geos.push(floor.geometry);materials.push(floor.material);
 const palate=new THREE.Mesh(new THREE.SphereGeometry(1,64,32),gumMat());palate.position.set(0,3.017,.81);palate.scale.set(.18,.038,.24);upper.add(palate);geos.push(palate.geometry);materials.push(palate.material);
 return {root,upper,jaw,lower,target,tongue,pose(open){jaw.rotation.x=.32*open;root.updateMatrixWorld(true)},focus(){return target.get(46).localToWorld(new THREE.Vector3(0,.064,0))},dispose(){for(const g of geos)g.dispose();for(const m of materials)m.dispose()}};
}
