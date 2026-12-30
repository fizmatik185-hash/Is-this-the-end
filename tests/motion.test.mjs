import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Motion} from '../src/motion.js';
import {Battle,STEP,freshInput} from '../src/game.js';
import {delta} from '../src/field.js';
import {matrix} from '../src/geometry.js';
import {buildSoldier,poseSoldier} from '../src/soldier.js';
import {buildWeapon} from '../src/arms.js';

test('camera subjects and squad poses advance evenly between physics ticks at 60, 90 and 120 Hz',()=>{
  for(const hz of [60,90,120]){
    const g=new Battle(null,75),s=g.s,m=new Motion(),input={...freshInput(),x:1};
    for(let i=0;i<24;i++)g.step(STEP,input);
    let acc=0,last;
    for(let i=0;i<25;i++){
      acc+=1/hz;
      while(acc>=STEP){
        m.remember(s);g.step(STEP,input);acc-=STEP;
      }
      const draw=m.frame(s,acc/STEP),medic=draw.allies.find(a=>a.role==='medic');
      if(last&&i>2){
        const step=draw.player.x-last.x;
        assert.ok(Math.abs(step-5.25/hz)<1e-7,'player '+hz+'Hz, step '+step);
        const along=medic.x-last.ally;
        assert.ok(along>4.7/hz&&along<5.5/hz,'ally '+hz+'Hz, step '+along);
        assert.ok(draw.player.walk>last.phase);
      }
      last={x:draw.player.x,ally:medic.x,phase:draw.player.walk};
    }
  }
});

test('pose sampling takes the short turn, skips teleports, and never writes to a save',()=>{
  const s=new Battle(null,123).s,m=new Motion();
  s.player.a=Math.PI-.05;
  m.remember(s);s.time+=STEP;s.player.a=-Math.PI+.05;
  const a=s.allies.find(a=>a.role);a.z+=10;
  const before=JSON.stringify(s),shown=m.frame(s,.5);
  assert.ok(Math.abs(delta(shown.player.a,Math.PI))<1e-6);
  assert.equal(shown.allies.find(b=>b.role).z,a.z);
  assert.equal(JSON.stringify(s),before);
  s.offering=[];assert.equal(m.frame(s,0),s);
});

test('a strafe through 90 degrees never swaps hips or snaps a boot to the other side',()=>{
  const libs={hero:buildSoldier(true),soldier:buildSoldier(false),
    guns:{ally:buildWeapon('ally'),rifle:buildWeapon('rifle')}};
  for(const hero of [false,true])for(const sign of [-1,1]){
    const model=hero?libs.hero:libs.soldier;
    const sample=offset=>{
      const limbs=[];
      const actor={form:'rifle',id:1,a:0,dir:sign*Math.PI/2+offset,h:0,walk:.5,motion:1};
      poseSoldier((g,m)=>{
        if(g===model.thigh||g===model.shin)limbs.push(...m.elements);
      },libs,actor,0,matrix(),hero);
      return limbs;
    };
    const a=sample(-.001),b=sample(.001);
    assert.equal(a.length,64);
    assert.ok(a.every((n,i)=>Math.abs(n-b[i])<.005));
  }
});
