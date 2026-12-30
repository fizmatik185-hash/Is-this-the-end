import {delta,dist2,mix} from './field.js';

// Drawing can run at 90/120 Hz between the 60 Hz simulation ticks. Keep poses
// out of the save and interpolate transforms, never pixels from older frames.
export class Motion {
  constructor(){
    this.previous=new WeakMap();
  }
  remember(s){
    this.time=s.time;
    const capture=a=>{
      let p=this.previous.get(a);
      if(!p)this.previous.set(a,p={});
      p.time=s.time;p.x=a.x;p.z=a.z;p.h=a.h;p.a=a.a;p.dir=a.dir;
      p.motion=a.motion;p.walk=a.walk;p.pitch=a.pitch||0;
    };
    capture(s.player);
    for(const a of s.allies)if(a.kind==='soldier'&&!a.post&&!a.down)capture(a);
  }
  pose(a,k){
    const p=this.previous.get(a);
    // A new recruit, respawn or jump to a different firing range has no
    // continuous trajectory from the last visible position.
    if(!p||p.time!==this.time||a.down||dist2(p,a)>1)return a;
    return {...a,x:mix(p.x,a.x,k),z:mix(p.z,a.z,k),h:mix(p.h,a.h,k),
      a:a.precise?a.a:p.a+delta(p.a,a.a)*k,dir:p.dir+delta(p.dir,a.dir)*k,
      walk:mix(p.walk,a.walk,k),motion:mix(p.motion,a.motion,k),pitch:mix(p.pitch,a.pitch||0,k)};
  }
  frame(s,k){
    if(this.time==null||s.time<=this.time||s.offering||s.phase==='dead')return s;
    return {...s,time:mix(this.time,s.time,k),player:this.pose(s.player,k),
      allies:s.allies.map(a=>this.pose(a,k))};
  }
}
