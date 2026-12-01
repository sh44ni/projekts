import assert from 'node:assert/strict';
import { createWorkerStage } from '../lib/probo-stage-worker.js';

const workers = [], canvases = [];
class FakeWorker {
  constructor() { this.messages = []; workers.push(this); }
  postMessage(message, transfer) { this.messages.push({message, transfer}); }
  emit(data) { this.onmessage({data}); }
  terminate() { this.terminated = true; }
}
class Canvas {
  constructor() { this.dataset = {}; this.style = {}; canvases.push(this); }
  transferControlToOffscreen() { this.transferred = true; return {}; }
  remove() { this.removed = true; }
}
const media = {matches:false,addEventListener(){},removeEventListener(){}};
Object.assign(globalThis, {
  Worker:FakeWorker, ResizeObserver:class {observe(){} unobserve(){} disconnect(){}},
  matchMedia:()=>media, innerWidth:390, devicePixelRatio:2,
  requestAnimationFrame:fn=>fn(),
  document:{createElement:()=>new Canvas(),hidden:false,addEventListener(){},removeEventListener(){}},
  window:{addEventListener(){},removeEventListener(){}},
});
function owner(key) {
  return {variant:'service',sceneKey:key,sceneId:`service:${key}`,inView:true,intersectionRatio:1,
    hostEl:{appendChild(){},getBoundingClientRect:()=>({width:320,height:240})},
    snapshotCanvas:{getContext:()=>({drawImage(){}})},
    onLiveChange(live){this.live=live;},onPainted(id){this.painted=id;},onSnapshot(){this.snapshots=(this.snapshots||0)+1;},
  };
}
let fallback;
try {
  const pending=createWorkerStage((active,owners)=>{fallback={active,owners};});
  const worker=workers[0];
  assert.equal(canvases[0].transferred,undefined);
  worker.emit({type:'booted'});
  assert.equal(worker.messages[0].message.pixelRatio,1.25);
  worker.emit({type:'ready'});
  const stage=await pending, first=owner('mobile-app-development'), second=owner('ai-automation');
  stage.registerOwner(first);stage.registerOwner(second);stage.claimStage(first);
  const firstToken=worker.messages.at(-1).message.token;
  stage.claimStage(second);
  assert.equal(first.live,false);assert.equal(second.live,true);
  const secondToken=worker.messages.at(-1).message.token;
  worker.emit({type:'painted',token:firstToken});
  assert.equal(first.painted,undefined,'Late frame must not reveal the outgoing owner');
  worker.emit({type:'painted',token:secondToken});assert.equal(second.painted,second.sceneId);
  first.sceneId='service:product-design';
  let closed=0;
  worker.emit({type:'snapshot',token:firstToken,bitmap:{width:320,height:240,close(){closed++;}}});
  assert.equal(first.snapshots,undefined,'Stale pixels must not replace a new scene');assert.equal(closed,1);
  worker.emit({type:'snapshot',token:secondToken,bitmap:{width:320,height:240,close(){closed++;}}});
  assert.equal(second.snapshots,1);assert.equal(closed,2);
  assert.equal(stage.bakeStandbySnapshot(first),true);
  assert.equal(stage.getActiveOwner(),null,'Standby baking must not claim a live owner');
  stage.claimStage(second,{playTransition:true});
  assert.equal(stage.bakeStandbySnapshot(first),false,'Do not interrupt an active transition for a standby frame');
  stage.notifyPointer(second,.2,-.4);assert.equal(worker.messages.at(-1).message.type,'pointer');
  worker.emit({type:'error',message:'simulated context loss'});
  assert.equal(worker.terminated,true);assert.equal(second.live,false);
  assert.equal(fallback.active,second);assert.deepEqual(fallback.owners,[first,second]);
  console.log('Stage worker checks passed handoff, paint acknowledgement, stale snapshot disposal, standby ownership and failure recovery.');
} finally {
  for (const key of ['Worker','ResizeObserver','matchMedia','innerWidth','devicePixelRatio','requestAnimationFrame','document','window']) delete globalThis[key];
}
