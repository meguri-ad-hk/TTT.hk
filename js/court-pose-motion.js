const CombatPoseRegistry=Object.freeze({"linn":LINN26.poses,"near":{"1":{"src":asset("52838c9da9b0626f"),"aspect":0.6576763485477178,"paddle":[0.82,0.47],"head":[0.15,0.0,0.85,0.4]},"2":{"src":asset("3ce5ffe98746ec76"),"aspect":0.8252631578947368,"paddle":[0.15,0.25],"head":[0.15,0.0,0.85,0.4]},"3":{"src":asset("9e2f71e8f55948f4"),"aspect":1.0593220338983051,"paddle":[0.89,0.3],"head":[0.15,0.0,0.85,0.4]},"4":{"src":asset("ec70304256c44349"),"aspect":0.6673596673596673,"paddle":[0.78,0.4],"head":[0.15,0.0,0.85,0.4]},"5":{"src":asset("be6d166f75a00036"),"aspect":0.8524590163934426,"paddle":[0.9,0.41],"head":[0.15,0.0,0.85,0.4]},"6":{"src":asset("a04ad56781d00ae4"),"aspect":1.4534883720930232,"paddle":[0.91,0.35],"head":[0.15,0.0,0.85,0.4]}},"npc":{"1":{"src":asset("846f5a791a3f0164"),"aspect":0.5229166666666667,"paddle":[0.14,0.75],"head":[0.15,0.0,0.85,0.4]},"2":{"src":asset("f8d317c43ab7b8e5"),"aspect":0.7157894736842105,"paddle":[0.12,0.49],"head":[0.15,0.0,0.85,0.4]},"3":{"src":asset("f62bbe3dd6b14bc3"),"aspect":0.9536842105263158,"paddle":[0.14,0.43],"head":[0.15,0.0,0.85,0.4]},"4":{"src":asset("0cb5899090a3cebd"),"aspect":0.7738589211618258,"paddle":[0.13,0.47],"head":[0.15,0.0,0.85,0.4]}}});
const PlacementSystem=Object.freeze({
 zone(b){if(Number.isInteger(b?.zone)&&b.zone>=0&&b.zone<6)return b.zone;const p=b?.pos||'中路',col=p.includes('反手')?0:p.includes('正手')?2:1;return col+(b?.depth==='短球'?3:0)},
 lane(side,b){const z=this.zone(b),col=z%3,v=[-.74,0,.74][col];return v*(CourtGeometry.handed(side)==='left'?-1:1)*(side==='far'?-1:1)},
 depth(side,b){const short=this.zone(b)>=3;return side==='far'?(short?.195:.055):(short?.40:.85)},
 bounce(side,b){return CourtGeometry.plane(this.lane(side,b),this.depth(side,b))}
});
const CourtGeometry=Object.freeze({
 table:{farY:137,nearY:202,farHalf:88,nearHalf:176,netY:154,netTop:144},
 handed(side){return side==='near'?'right':MatchContext.hand},
 screenLane(side,b){return PlacementSystem.lane(side,b)},
 plane(x,z){return [180+x*(this.table.farHalf+(this.table.nearHalf-this.table.farHalf)*z),this.table.farY+(this.table.nearY-this.table.farY)*z]},
 bounce(side,b){return PlacementSystem.bounce(side,b)},
 position(side,b){const lane=this.screenLane(side,b),short=PlacementSystem.zone(b)>=3;return {x:lane*(side==='near'?.23:.17),y:short?(side==='near'?-.018:.012):(side==='near'?.009:-.012)}},
 ground(side){return side==='near'?.965:.625},
 floorRange(side){return side==='near'?[.945,.978]:[.59,.64]},
 // Sprite feet stay behind the table footprint; arm/paddle can extend toward it. Projection proxy, not 3-D collision.
 clearanceArc(from,to,arc){const ny=this.table.netY;if((from[1]-ny)*(to[1]-ny)>=0)return arc;const t=(ny-from[1])/(to[1]-from[1]);return Math.max(arc,(ny-this.table.netTop+3)/(4*t*(1-t)))},
});
// Pose selection is a registry policy, never a horizontal mirror. Quarantine uncertain handedness assets.
const CombatMotionPolicy=Object.freeze({
 near:{hand:'right',ready:1,prepare:[1,4],hit:[3,5,4,3,5,3,5,3,5,6,6],allowed:[1,3,4,5,6]},
 linn:{hand:'left',ready:1,prepare:[1,5],hit:[3,4,5,3,5,2,2,2,2,5,5],allowed:[1,2,3,4,5,6]},
 npc:{hand:'right',ready:2,prepare:[2,4],hit:[3,4,4,3,4,3,4,3,4,4,4],allowed:[1,2,3,4]},
 key(side){return side==='near'?'near':MatchContext.isSpecial?'linn':'npc'},
 get(side){return this[this.key(side)]},
 choose(side,i,phase){const p=this.get(side);if(p.hand!==CourtGeometry.handed(side))throw Error('hand mismatch');const id=phase==='prepare'?p.prepare[[1,2,4,6,8,9,10].includes(i)?1:0]:p.hit[i]??p.ready;return p.allowed.includes(id)?id:p.ready}
});
const CharacterMotion=(()=>{
 let enabled=true,frame=0,last=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)');const state={near:{x:0,y:0,tx:0,ty:0,pose:1,pulse:0},far:{x:0,y:0,tx:0,ty:0,pose:2,pulse:0}};
 const elem=side=>q(side==='near'?'.near':'.opponent'),bank=side=>CombatPoseRegistry[CombatMotionPolicy.key(side)];
 function poseData(side,pose=state[side].pose){const b=bank(side);return b[String(pose)]||b['1']}
 function basePose(side){return CombatMotionPolicy.get(side).ready}
 function choose(side,i,b,phase){return CombatMotionPolicy.choose(side,i,phase)}
 function dims(side,pose=state[side].pose){const ar=q('.arena'),p=poseData(side,pose),W=ar.clientWidth,H=ar.clientHeight;const h=Math.min(H*(side==='near'?.48:.36),W*(side==='near'?.59:.36)/p.aspect),w=h*p.aspect;return {w,h,W,H,p}}
 function contact(side,pose=state[side].pose,planned=false){const a=state[side],d=dims(side,pose),x=planned?a.tx:a.x,y=planned?a.ty:a.y;return [180+x*360+(d.p.paddle[0]-.5)*d.w/d.W*360,(CourtGeometry.ground(side)+y)*280+(d.p.paddle[1]-1)*d.h/d.H*280]}
 function paint(side,t){const a=state[side],el=elem(side),d=dims(side),lim=reachLimits(side,a.pose);a.x=clamp(a.x,lim.xMin,lim.xMax);a.y=clamp(a.y,lim.yMin,lim.yMax);const breathe=enabled&&!reduced.matches&&!a.pulse?Math.sin(t/530+(side==='far'?1.7:0))*.005:0;el.alt=side==='near'?'HARU':MatchContext.name;el.style.setProperty('--sprite-x',(d.W/2-d.w/2)+'px');el.style.setProperty('--sprite-y',(d.H*CourtGeometry.ground(side)-d.h)+'px');el.style.setProperty('--sprite-w',d.w+'px');el.style.setProperty('--sprite-h',d.h+'px');el.style.setProperty('--motion-origin','100%');el.style.setProperty('--motion-x',(a.x*d.W)+'px');el.style.setProperty('--motion-y',(a.y*d.H)+'px');el.style.setProperty('--motion-breath',1+breathe);if(el.getAttribute('src')!==d.p.src)el.src=d.p.src}
 function reachLimits(side,pose){const d=dims(side,pose),xMax=Math.max(.06,Math.min(side==='near'?.30:.26,.5-d.w/d.W/2-.018)),yMin=CourtGeometry.floorRange(side)[0]-CourtGeometry.ground(side),yMax=CourtGeometry.floorRange(side)[1]-CourtGeometry.ground(side);const baseX=180+(d.p.paddle[0]-.5)*d.w/d.W*360,baseY=CourtGeometry.ground(side)*280+(d.p.paddle[1]-1)*d.h/d.H*280;return {xMin:-xMax,xMax,yMin,yMax,baseX,baseY,minX:baseX-xMax*360,maxX:baseX+xMax*360,minY:baseY+yMin*280,maxY:baseY+yMax*280}}
 function receiveContact(side,b,x,y){const poses=[...new Set([0,1,2,3,4,9,10].map(i=>choose(side,i,b,'hit')))],limits=poses.map(p=>reachLimits(side,p));const minX=Math.max(...limits.map(d=>d.minX)),maxX=Math.min(...limits.map(d=>d.maxX)),minY=Math.max(...limits.map(d=>d.minY)),maxY=Math.min(...limits.map(d=>d.maxY));return [minX<=maxX?clamp(x,minX,maxX):(minX+maxX)/2,minY<=maxY?clamp(y,minY,maxY):(minY+maxY)/2]}
 function target(side,b,i=null){const a=state[side],p=CourtGeometry.position(side,b),hp=i!==null?choose(side,i,b,'hit'):basePose(side),lim=reachLimits(side,hp);a.tx=clamp(p.x,lim.xMin,lim.xMax);a.ty=clamp(p.y,lim.yMin,lim.yMax);if(i!==null&&b?.contact){a.tx=clamp((b.contact[0]-lim.baseX)/360,lim.xMin,lim.xMax);a.ty=clamp((b.contact[1]-lim.baseY)/280,lim.yMin,lim.yMax)}if(reduced.matches){a.x=a.tx;a.y=a.ty;paint(side,0)}}
 function tick(t){frame=requestAnimationFrame(tick);if(t-last<16)return;const dt=Math.min(50,t-last||16);last=t;if(paused||document.hidden)return;for(const side of ['far','near']){const a=state[side],k=reduced.matches?1:1-Math.exp(-dt/72);a.x+=(a.tx-a.x)*k;a.y+=(a.ty-a.y)*k;paint(side,t)}trackCharacterStatus()}
 let poseEpoch=0;
 function prepare(side,b,i){const epoch=poseEpoch;target(side,b,i);state[side].pose=choose(side,i,b,'prepare');paint(side,performance.now());return new Promise(r=>setTimeout(()=>{if(epoch!==poseEpoch)return r();const a=state[side];a.x=a.tx;a.y=a.ty;paint(side,performance.now());r()},reduced.matches?0:240))}
 function hit(side,i,b){const a=state[side];a.pulse=performance.now();a.pose=choose(side,i,b,'hit');paint(side,performance.now())}
 function recover(side){const a=state[side];a.pose=side==='far'&&MatchContext.isSpecial?6:basePose(side);a.pulse=0;a.tx*=.67;a.ty*=.45;paint(side,performance.now())}
 function pointReset(){poseEpoch++;for(const side of ['near','far']){Object.assign(state[side],{x:0,y:0,tx:0,ty:0,pose:basePose(side),pulse:0});paint(side,0)}}
 function toggle(){enabled=!enabled;return enabled}function start(){if(!frame)frame=requestAnimationFrame(tick)}function stop(){pointReset()}
 return {start,stop,toggle,hit,target,prepare,recover,pointReset,paint,poseData,contact,choose,receiveContact,position:side=>({...state[side]}),hudAnchor(side){const a=state[side],d=dims(side,basePose(side));return {cx:d.W*(.5+a.x),top:d.H*(CourtGeometry.ground(side)+a.y)-d.h,left:d.W*(.5+a.x)-d.w*.35,right:d.W*(.5+a.x)+d.w*.35,headH:d.h*.4,bottom:d.H*(CourtGeometry.ground(side)+a.y)-d.h*.6}},get active(){return enabled},get enabled(){return enabled},track:trackCharacterStatus};
})();
function layoutCourt(){const scene=q('.matchscene'),ch=q('.arena').clientHeight;scene.dataset.hud=ch<310?'short':ch<410?'compact':'stacked';scene.dataset.matchPose='standard';for(const side of ['far','near'])CharacterMotion.paint(side,performance.now());trackCharacterStatus()}
function trackCharacterStatus(){const anchors={};for(const side of ['near','far'])anchors[side]=CharacterMotion.hudAnchor(side);CharacterStatus.position(anchors)}
/* One provisional playtest ruleset; no edits to forecast or shot resolution formulas. */
const PlaytestRules=TTT.matchRules;
