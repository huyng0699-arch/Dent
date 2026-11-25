#!/usr/bin/env python3
"""Patch HOST ZERO v0.3.4.3 HTML in place. No version bump.
Usage: python HOST_ZERO_v0.3.4.3_patch.py HOST_ZERO_v0.3.4.3.html
Accepts a standalone HTML file or the HTML/JS contents of the original game block.
Refuses unknown versions and ambiguous anchors; preserves other bytes.
"""
from pathlib import Path
import argparse
import os
import sys
import tempfile

MARKER = '/* HZ343: POST-ENDODONTIC CYCLE PATCH */'
ANCHOR = 'reset();render();let last=performance.now();'
CAMERA_OLD = 'let focus=S.rootTreated?530:S.level<5?S.front:S.level<7?840+S.abscess*.5:1150;'
CAMERA_NEW = 'let focus=S.level<5?S.front:S.level<7?840+S.abscess*.5:1150;'
FILL_OLD = "z.addColorStop(0,'#e5e7d9');z.addColorStop(.45,'#c1cec8');z.addColorStop(1,'#8faea5');"
FILL_NEW = "z.addColorStop(0,'#e5e7d9');z.addColorStop(.45,f.endo?'#d8c9ad':'#c1cec8');z.addColorStop(1,f.endo?'#c7b69a':'#8faea5');"
PATCH = r'''/* HZ343: POST-ENDODONTIC CYCLE PATCH */
// Permanent treatment history is distinct from active disease.
const hz343FinishOriginal=finishTreatment;
finishTreatment=function(t){
 if(t.kind!=='root' && t.kind!=='hospital'){
  hz343FinishOriginal(t);
  return;
 }
 const formerX=S.lesionX;
 hz343FinishOriginal(t);
 const restoration=S.fills[S.fills.length-1];
 if(restoration) restoration.endo=true;
 // Do not clear restorations, root treatment history, Atlas, or events.
 S.healingPeriapical=S.abscess>0 || S.systemic>0;
 if(!S.healingPeriapical) S.drained=false;
 S.sourceControlled=false;
 S.rootTreated=true;
 S.level=0; S.p=0; S.hold=0;
 S.ended=false; S.necrosis=0; S.painRelief=0;
 S.cells=S.cells.filter(c=>c.zone===0&&!c.bonus&&Math.random()<.08);
 S.food=[]; S.white=[]; S.proteins=[];
 S.loose.fill(0); S.eps.fill(0); S.mature.fill(0); S.acid.fill(0);
 S.ph=7; S.gaugePh=7; S.substrate=.2; S.acidTime=0;
 S.regrow=5; S.growthClock=0; S.bloom=0; S.bloomDelay=0; S.bloomClock=0;
 S.brush=0; S.brushQueue=false;
 S.meal=0; S.mealPulse=0; S.wave=0; S.lastBrush=S.time;
 S.paused=false;
 S.lesionX=clamp(formerX+(S.fills.length%2?23:-39),110,250);
 S.view=0; S.pin=null;
 syncDepth(); syncTray(true); sync();
 notice('RESTORED','',3);
};
const hz343ProgressOriginal=progress;
progress=function(dt){
 // Recovery of old apical/systemic inflammation runs alongside a new
 // surface disease cycle, without freezing it at the old percentage.
 if(!S.treatment && S.healingPeriapical){
  if(S.level>=4){ S.healingPeriapical=false; S.drained=false; }
  else{
   S.abscess=Math.max(0,S.abscess-dt*(S.drained?3.4:1.1));
   S.systemic=Math.max(0,S.systemic-dt*.04);
   if(S.abscess===0&&S.systemic===0){S.healingPeriapical=false;S.drained=false;}
  }
 }
 hz343ProgressOriginal(dt);
};
const hz343PulpOriginal=drawPulp;
drawPulp=function(){
 if(!S.rootTreated){hz343PulpOriginal();return;}
 // Keep the existing anatomical clipping boundary, but distinguish the
 // restorative core and narrow obturated canals from the former vital pulp.
 g.save();g.clip(pulp);
 let dentin=g.createLinearGradient(0,240,W,850);
 dentin.addColorStop(0,'#f0d9a9');dentin.addColorStop(.44,'#dfc08e');dentin.addColorStop(1,'#c29a6e');
 rect(g,88,345,185,495,dentin);
 let core=g.createLinearGradient(0,345,0,495);
 core.addColorStop(0,'#ddd5bd');core.addColorStop(1,'#c9bba3');
 path(g,'M110 360 Q118 355 130 380 Q150 415 180 416 Q210 415 230 380 Q242 355 250 360 L242 455 Q222 480 180 480 Q138 480 118 455Z',core,'#ad9c81',1);
 const reinfected=S.level>=4;
 for(let side of [-1,1]){
  let x=180+side*52;
  let track=`M${x} 830 Q${x} 605 ${180+side*20} 520 Q180 470 ${180+side*64} 372`;
  path(g,track,null,reinfected?'#88534c':'#a78b68',10.5);
  path(g,track,null,'#d6b28a',7.5);
  path(g,track,null,'#f0d0a9',3.2);
  if(reinfected){
   let y=clamp(S.front,420,825);
   oval(g,canal(y,side),y,5,8,'#9b554a85');
  }
 }
 g.restore();
};
const hz343ExamOriginal=exam;
exam=function(){
 if(!S.rootTreated || S.level<4){hz343ExamOriginal();return;}
 const names=['Tái nhiễm nội nha','Bệnh lý quanh chóp','Áp xe','Nhiễm trùng toàn thân'];
 open('exam','CLINICAL EXAM',`<div class="name" style="font-style:normal">${names[Math.min(3,S.level-4)]}</div><div class="description">Răng đã điều trị nội nha. Đánh giá tái nhiễm và chỉ định điều trị lại khi phù hợp.</div><div class="sub" style="margin-top:12px">Phục hồi hiện có: ${S.fills.length}</div>`);
};
'''

def patch(source: str) -> str:
    if MARKER in source:
        if CAMERA_NEW not in source or FILL_NEW not in source:
            raise ValueError('Patch marker found but other edits are missing; inspect source manually.')
        return source
    if 'V0.3.4.3' not in source or 'hz343' not in source:
        raise ValueError('Not the expected HOST ZERO v0.3.4.3 source.')
    for target in (ANCHOR, CAMERA_OLD, FILL_OLD):
        if source.count(target) != 1:
            raise ValueError(f'Expected exactly one anchor: {target[:100]}')
    for signature in ('function finishTreatment(t)', 'function progress(dt)', 'function drawPulp()', 'function exam()'):
        if signature not in source:
            raise ValueError(f'Missing expected function: {signature}')
    source=source.replace(CAMERA_OLD,CAMERA_NEW,1).replace(FILL_OLD,FILL_NEW,1)
    return source.replace(ANCHOR,PATCH+'\n'+ANCHOR,1)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',nargs='?',default='HOST_ZERO_v0.3.4.3.html',type=Path)
    args=parser.parse_args()
    p=args.source
    try:
        # Preserve original line endings and all unrelated source bytes.
        old=p.read_bytes().decode('utf-8'); new=patch(old)
        if new==old:
            print(f'Already patched: {p.resolve()}'); return
        fd,tmp=tempfile.mkstemp(prefix=p.name+'.',suffix='.tmp',dir=p.parent)
        try:
            with os.fdopen(fd,'wb') as f: f.write(new.encode('utf-8'))
            os.chmod(tmp,p.stat().st_mode & 0o777)
            os.replace(tmp,p)
        finally:
            if os.path.exists(tmp): os.unlink(tmp)
        print(f'Patched in place: {p.resolve()}')
    except (OSError,ValueError) as e:
        print(f'Not modified: {e}',file=sys.stderr); sys.exit(1)

if __name__=='__main__': main()
