/* HOST ZERO: newly synthesized arrangements of public-domain printed scores.
 * Beethoven WoO59, Beethoven's Werke B.298 (Breitkopf 1888), opening refrain.
 * Bach BWV846, Bach-Gesellschaft XIV (Kroll, 1866), opening four bars.
 * Mozart K331, Mozart's Werke XX (Breitkopf 1878), p.126 opening Alla Turca.
 * No recordings, soundfonts, or external audio. MIDI numbers + duration only.
 */
const tracks={};
const make=(id,step)=>{const notes=[];let cursor=0;
 const note=(n,t,len,vel=.85)=>{if(n!==null)notes.push({n,t:t*step,d:len*step,vel})};
 const bar=(seq,bass=[],beats=6)=>{let t=cursor;for(const [n,len] of seq){note(n,t,len,.84);t+=len}
  for(const [n,when,len,vel=.57] of bass)for(const p of Array.isArray(n)?n:[n])note(p,cursor+when,len,vel);
  cursor+=beats;
 };
 const done=()=>tracks[id]={notes,duration:cursor*step};
 return {bar,done};
};
{
 const {bar,done}=make('original',.176);
 const a=[[45,0,3.4],[52,1,2.7],[57,2,2.2]],e=[[40,0,3.4],[52,1,2.6],[56,2,2.1]];
 const riff=[[76,1],[75,1],[76,1],[71,1],[74,1],[72,1]];
 const first=()=>{bar([[76,1],[75,1]],[],2);bar(riff);
 bar([[69,2],[null,1],[60,1],[64,1],[69,1]],a);
 bar([[71,2],[null,1],[64,1],[68,1],[71,1]],e);
 bar([[72,2],[null,1],[64,1],[76,1],[75,1]],a);
 bar(riff);bar([[69,2],[null,1],[60,1],[64,1],[69,1]],a);
 bar([[71,2],[null,1],[64,1],[72,1],[71,1]],e);
 bar([[69,4],[null,2]],a)};
 first();first();done();
}
{
 const {bar,done}=make('cloud',.152);
 // The repeated eight-note figura is not a new melody; four bars from BWV846.
 const chords=[[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],
 [60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72]];
 for(const chord of chords){const p=[chord[0],chord[1],chord[2],chord[3],chord[4],chord[2],chord[3],chord[4]];
  bar([...p,...p].map(n=>[n,1]),[],16)}
 // Close by repeating the original tonic figure instead of a hard snap at the loop seam.
 const p=[60,64,67,72,76,67,72,76];bar([...p,...p].map(n=>[n,1]),[],16);done();
}
{
 const {bar,done}=make('morning',.139);
 const acc=(bass,upper)=>[[bass,0,2,.62],[upper,2,1.65,.47],[upper,4,1.65,.47],[upper,6,1.65,.47]];
 const a=acc(45,[60,64]),e=acc(40,[59,64]),d=acc(50,[62,65]);
 // Opening strain, light staccato accompaniment adapted to the game mix.
 const phrase=()=>{bar([[71,1],[69,1],[68,1],[69,1]],[],4);
 bar([[72,2],[null,2],[74,1],[72,1],[71,1],[72,1]],a,8);
 bar([[76,2],[null,2],[77,1],[76,1],[75,1],[76,1]],a,8);
 bar([[83,1],[81,1],[80,1],[81,1],[83,1],[81,1],[80,1],[81,1]],a,8);
 bar([[84,4],[81,2],[84,2]],a,8);
 bar([[83,2],[80,2],[81,2],[83,2]],e,8);
 bar([[84,2],[80,2],[81,2],[84,2]],d,8);
 bar([[83,2],[80,2],[81,2],[80,2]],e,8);
 bar([[69,4],[null,1]],[[45,0,4,.68],[57,0,4,.47],[60,0,4,.4]],5)};
 phrase();phrase();done();
}
export const CLASSICAL_TRACKS=Object.freeze(tracks);
export function synthesizePCM(id,sr=22050){
 const track=tracks[id];if(!track)return null;
 const length=Math.ceil(track.duration*sr),left=new Float32Array(length),right=new Float32Array(length);
 const kernels=new Map(),TAU=Math.PI*2;
 // Hammer + string partials, dispersive detuning, exponential resonances.
 function kernel(n,d){
  const key=n+':'+Math.round(d*100),cached=kernels.get(key);if(cached)return cached;
  const f=440*2**((n-69)/12),N=Math.ceil(Math.min(2.45,d+1.10)*sr),b=new Float32Array(N);
  const weights=[1,.46,.23,.115,.062,.026];const attack=.006,decay=.43+Math.max(0,(75-n)*.009);
  for(let i=0;i<N;i++){const t=i/sr,release=t>d?Math.exp(-(t-d)*4.5):1,env=(1-Math.exp(-t/attack))*Math.exp(-t/decay)*release;
   let q=0;for(let h=1;h<=weights.length;h++){const fh=f*h*Math.sqrt(1+.00013*h*h);if(fh>sr*.45)break;q+=weights[h-1]*Math.exp(-t*h*.52)*(Math.sin(TAU*fh*t)+.14*Math.sin(TAU*fh*1.0016*t))}b[i]=q*env*.48;}
  kernels.set(key,b);return b;
 }
 for(const n of track.notes){const b=kernel(n.n,n.d),start=Math.round(n.t*sr),pan=Math.max(-.42,Math.min(.42,(n.n-60)/53)),l=Math.sqrt((1-pan)*.5)*n.vel,r=Math.sqrt((1+pan)*.5)*n.vel;for(let i=0;i<b.length;i++){const p=(start+i)%length;left[p]+=b[i]*l;right[p]+=b[i]*r}}
 // Short stereo ambience (circular convolution avoids an audible click at loop point).
 const dryL=left.slice(),dryR=right.slice();for(const [ms,g] of [[43,.13],[91,.085],[151,.05],[239,.038]]){const delay=Math.round(ms*sr/1000);for(let i=0;i<length;i++){const p=(i-delay+length)%length;left[i]+=dryR[p]*g;right[i]+=dryL[p]*g}}
 let peak=.0001,energy=0;for(let i=0;i<length;i++){peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));energy+=left[i]*left[i]+right[i]*right[i]}
 const rms=Math.sqrt(energy/(2*length)),gain=Math.min(.88/peak,.17/Math.max(.001,rms));
 for(let i=0;i<length;i++){left[i]*=gain;right[i]*=gain}
 return {left,right,sampleRate:sr,duration:length/sr,peak:peak*gain,rms:rms*gain};
}
const buffers=new WeakMap();
export function classicalBuffer(context,id){let cache=buffers.get(context);if(!cache){cache=new Map();buffers.set(context,cache)}if(cache.has(id))return cache.get(id);const pcm=synthesizePCM(id);if(!pcm)return null;const b=context.createBuffer(2,pcm.left.length,pcm.sampleRate);b.copyToChannel(pcm.left,0);b.copyToChannel(pcm.right,1);cache.set(id,b);return b}
if(typeof window!=='undefined')window.HZClassical={classicalBuffer};
