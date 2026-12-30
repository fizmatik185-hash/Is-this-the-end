// Input-driven regression harness. Navigation reads the same clearance grid as
// the squad. All movement, damage and rewards come from ordinary battle ticks.
import {mkdirSync,writeFileSync} from 'node:fs';
import {Battle,STEP,freshInput} from '../src/game.js';
import {profile} from '../src/career.js';
import {routeAround,aimTo,dist2,clearSpot} from '../src/field.js';
import {laneAt,WIDTH} from '../src/front.js';
import {fenceContext,progressFor} from '../src/boundaries.js';
import {nearNPC} from '../src/outposts.js';
import {sources} from '../src/hives.js';
import {active} from '../src/squad.js';
import {accept,claim,taskText} from '../src/contracts.js';
import {savedRun} from '../src/records.js';
import assert from 'node:assert/strict';

export const distance=(a,b)=>Math.sqrt(dist2(a,b));
const pt=(x,z)=>({x,z});
export class Driver{
  constructor(seed,log=false){
    this.log=log;this.g=new Battle(null,seed);this.peak=0;this.steps=0;this.choices=0;
    this.events={};this.kinds=new Set();this.loads=0;this.origins=new Map();
  }
  get s(){return this.g.s}
  get p(){return this.s.player}
  show(tag=''){
    const s=this.s,p=s.player,q=s.world.activeQuest;
    return [Math.round(s.time*10)/10,tag,p.x.toFixed(1)+','+p.z.toFixed(1),'HP '+Math.ceil(p.hp),'W'+s.wave+' '+s.phase+' '+s.spawned+'/'+s.total+' '+s.foes.map(e=>e.kind[0]).join(''),'lv'+s.level+' '+p.form, Object.keys(p.organs).filter(k=>p.organs[k]>0&&k!=='hatch').join(','),'kills',s.kills,s.tour.copper,s.tour.iron,'nests',s.world.destroyed,q?taskText(q):''].join(' ');
  }
  note(tag=''){if(this.log)console.log(this.show(tag))}
  step(input={}){
    const s=this.s,g=this.g;
    if(s.phase==='dead')throw Error(this.show('DEAD'));
    g.step(STEP,{...freshInput(),...input});
    if(s.offering){assert.ok(g.chooseAuto());this.choices++}
    this.steps++;this.peak=Math.max(s.foes.length,this.peak);
    for(const e of s.foes){
      this.kinds.add(e.kind);
      if(!this.origins.has(e.id)){
        assert.ok(typeof e.source==='string'&&e.source.startsWith(s.world.seed+':'+e.lane+':'),this.show('origin'));
        this.origins.set(e.id,e.source);
      }else assert.equal(this.origins.get(e.id),e.source);
    }
    for(const e of g.fx){
      this.events[e.t]=(this.events[e.t]||0)+1;
      if(e.t==='notice'&&/повержен|получены|Опорный/.test(e.text))this.note(e.text);
      if(e.t==='clear')this.note('clear');
    }
    g.fx.length=0;
    assert.ok(s.foes.length<=42);
    if(this.steps%600===0){
      assert.ok(Number.isFinite(s.score)&&Number.isFinite(s.player.hp)&&Number.isFinite(s.player.x));
      this.note();
    }
  }
  run(seconds,input={},done=null){
    for(let i=0;i<Math.ceil(seconds/STEP);i++){
      if(done?.())return true;
      this.step(typeof input==='function'?input(i):input);
    }
    return !done||done();
  }
  danger(){
    const {s,p}=this;
    return s.strikes.some(x=>x.source!==-2&&x.life<.32&&distance(p,x)<x.r+1)||s.foes.some(e=>e.plan?.t<.3&&distance(p,e)<9);
  }
  walk(x,z,{fire=false,tol=.77,timeout=17,dodge=true,until=null,via=true}={}){
    const t=pt(x,z),{s,p}=this;
    let way=[],last=Infinity,stuck=0;
    const ok=this.run(timeout,(i)=>{
      if(via&&!(i%20)){
        way=[];
        const d=distance(p,t);
        if(d>1.6)for(let j=1;j<d;j+=.36)if(!clearSpot(p.x+(x-p.x)*j/d,p.z+(z-p.z)*j/d,p.r+.06,s.world)){
          way=routeAround(p,t,s.world).map(a=>pt(...a));break;
        }
      }
      while(way.length&&distance(p,way[0])<.51)way.shift();
      const a=aimTo(p,way[0]||t);
      if(i%38===0){
        const d=distance(p,t);
        stuck=d>last-.13?stuck+1:0;last=d;
      }
      const shoot=typeof fire==='function'?fire():fire;
      return {x:Math.sin(a),z:Math.cos(a),trigger:!!shoot,jump:dodge&&(this.danger()||stuck>0&&!(i%59))};
    },()=>until?until():distance(p,t)<tol);
    if(!ok)throw Error(this.show('WALK '+x+','+z));
    this.note('to '+x+','+z);
  }
  approach(a,opts){this.walk(a.x,a.z,{tol:1.6,...opts})}
  meet(x=3.65,z=4.06){this.walk(x,z,{until:()=>!!nearNPC(this.s),fire:false});return nearNPC(this.s)}
  order(k){assert.ok(accept(this.g,k),'order '+k+' '+this.show());this.note('order '+k)}
  collect(k){assert.ok(claim(this.g,k),'claim '+k+' '+this.show());this.note('claim '+k)}
  restart(seed){
    this.g.account();
    const c=profile(JSON.parse(JSON.stringify(this.g.career)));
    this.g=new Battle(null,seed,c);this.origins=new Map();
  }
  snapshot(name){
    this.g.account();
    const run=savedRun(this.s);
    assert.ok(run,'unreadable snapshot '+name);
    mkdirSync('.work/scenarios',{recursive:true});
    writeFileSync('.work/scenarios/'+name+'.json',JSON.stringify({run,career:this.g.career}));
  }
  reload(){
    this.loads++;
    this.g.account();
    const saved=savedRun(JSON.parse(JSON.stringify(this.s)));
    assert.ok(saved,'rejected save');
    this.g=new Battle(saved,0,profile(JSON.parse(JSON.stringify(this.g.career))));
  }
  passage(l,z){
    const sign=laneAt(this.p.x)?-1:1;
    this.walk(l*(WIDTH-sign*1.1),z,{tol:.81});
    const f=fenceContext(this.s);assert.ok(f?.ready,'locked '+this.show());
    if(z===0&&sign===1)this.snapshot(l<0?'copper':'iron');
    this.run(.8,{cut:true});
    assert.ok(this.s.world.cuts[f.id]);
    this.walk(l*(WIDTH+sign*4),z);
    assert.equal(laneAt(this.p.x),sign===1?l:0);
  }
  defend(l,done=()=>progressFor(this.s,l).ready){
    // Leave a live hive in reach. Use the same orders and unlocked forms as
    // a player defending through several waves, including the wave bosses.
    if(!this.s.unit.anchor)assert.ok(this.g.order('hold'));
    this.run(1200,i=>{
      const {g,s,p}=this;
      if(i%12===0){
        if(s.forms.includes('mortar'))g.setBase('mortar',true);
        if(s.foes.some(e=>e.screen)||p.hp<.64*p.maxHp)g.order('medic')||g.order('gunner')||g.order('sos');
        if(!s.allies.some(active))g.order('sos');
      }
      return {trigger:true,jump:this.danger()};
    },()=>done()||this.s.phase==='dead'||!sources(this.s).length&&!this.s.foes.length);
    assert.ok(done(),this.show('defend '+l));
  }
}
