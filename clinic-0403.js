/* Original low-poly clinical environment: no third-party game assets. */
import * as THREE from './three.module.min.js';
export function createClinic(){
 const g=new THREE.Group();
 const material=(c,roughness=.64)=>new THREE.MeshStandardMaterial({color:c,roughness});
 const wall=material(0xe0eee9),floor=material(0xc1d3cb),counter=material(0xf5f6ef),teal=material(0x438f92),trim=material(0x809eaa,.45),dark=material(0x3b6770),glass=material(0xbfe9ec,.29);
 function box(x,y,z,w,h,d,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o}
 function sphere(x,y,z,sx,sy,sz,m){const o=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);g.add(o);return o}
 function pipe(a,b,r,m){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),delta=B.clone().sub(A),o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,delta.length(),16),m);o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());g.add(o)}
 box(0,4,-2.7,9,8,.15,wall);box(0,-.04,0,9,.15,7,floor);box(-4.45,2.7,-.1,.15,5.5,5.5,wall);box(4.45,2.7,-.1,.15,5.5,5.5,wall);
 // high daylight window and framing
 box(-2.2,3.65,-2.59,2.55,1.9,.08,trim);box(-2.2,3.65,-2.51,2.38,1.72,.05,glass);
 const pale=material(0xf6fbf6);for(const x of [-3.38,-2.2,-1.02])box(x,3.65,-2.46,.055,1.76,.07,pale);box(-2.2,3.64,-2.45,2.42,.055,.07,pale);
 // cabinetry, drawer pulls, monitor and counter
 box(2.38,1.24,-2.05,3.1,2.4,.95,counter);box(2.38,2.48,-2.01,3.16,.12,1.06,trim);
 for(let i=0;i<3;i++){const x=1.39+i*.98;box(x,1.26,-1.54,.91,2.05,.07,teal);for(let j=0;j<3;j++){box(x,1.94-j*.53,-1.48,.35,.055,.065,counter)}}
 box(2.9,3.02,-1.9,.84,.54,.10,dark);box(2.9,3.02,-1.83,.74,.44,.035,glass);pipe([2.9,2.59,-1.9],[2.9,2.79,-1.9],.035,trim);
 // dental chair left behind patient, headrest and armrests
 const chair=sphere(0,1.7,-.55,1.05,.34,.68,teal);chair.rotation.x=-.16;
 const back=sphere(0,2.47,-.48,.86,1.17,.27,teal);back.rotation.x=-.15;
 sphere(0,3.36,-.52,.53,.37,.21,teal);for(const x of [-1.16,1.16]){pipe([x,1.32,-.7],[x,1.75,-.7],.07,trim);sphere(x,1.75,-.7,.14,.11,.48,dark)}
 pipe([0,.25,-.55],[0,1.45,-.55],.24,trim);sphere(0,.19,-.55,.83,.15,.73,trim);
 // overhead exam lamp offset from face, rounded reflector and articulated arm
 pipe([2.05,4.78,-1.35],[2.05,3.89,-1.35],.075,counter);pipe([2.05,4.78,-1.35],[1.06,4.49,-.6],.075,counter);
 const lamp=sphere(1.04,4.46,-.51,.57,.2,.32,counter);lamp.rotation.x=.3;
 const reflector=new THREE.MeshStandardMaterial({color:0xf8efe0,emissive:0xffefd2,emissiveIntensity:.22,roughness:.2});sphere(1.04,4.37,-.36,.45,.1,.22,reflector);for(const x of [.43,1.66])sphere(x,4.45,-.49,.10,.10,.19,trim);
 return g;
}
