import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {skinIds,skins,starterSkins,atlasColumns,skinRows,portrait} from '../src/wardrobe.js';
import {profile,allowed,unlock,account} from '../src/career.js';
import {selection,cycle,requirement} from '../src/fitting.js';
import {Battle} from '../src/game.js';
import {savedRun} from '../src/records.js';
import {buildSoldier,poseSoldier} from '../src/soldier.js';
import {buildWeapon} from '../src/arms.js';
import {matrix} from '../src/geometry.js';
import {makeScarf} from '../src/cloth.js';

test('each album position has a portrait and a distinct name',async()=>{
  assert.equal(skinIds.length,24);
  assert.equal(new Set(skinIds.map(portrait)).size,skinIds.length);
  assert.equal(new Set(skinIds.map(k=>skins[k].name)).size,skinIds.length);
  const sheet=await readFile('public/img/skins.webp');
  assert.equal(sheet.subarray(8,16).toString(),'WEBPVP8X');
  assert.equal(sheet.readUIntLE(24,3)+1,176*atlasColumns);
  assert.equal(sheet.readUIntLE(27,3)+1,176*skinRows);
});
test('catalogue wraps within a filter and unlocks only on the correct boundary',()=>{
  const c=profile();
  assert.deepEqual(selection(c,'own'),starterSkins);
  assert.equal(selection(c,'locked').length,21);
  assert.equal(cycle(c,'all','field',-1),'dawn');
  assert.equal(cycle(c,'all','dawn',1),'field');
  assert.equal(cycle(c,'own','scout',1),'field');
  assert.equal(cycle(c,'locked','snow',-1),'dawn');
  for(const id of selection(c,'locked')){
    const m=unlock('skin',id);
    const old=profile({stats:{[m.stat]:m.n-1},skin:id});
    assert.equal(old.skin,'field');
    assert.ok(requirement(old,id).percent<100);
    old.stats[m.stat]++;
    assert.equal(requirement(old,id).percent,100);
    assert.ok(allowed(old,'skin',id));
    const updated=profile({...old,skin:id});
    assert.equal(updated.skin,id);
    assert.ok(selection(updated,'own').includes(id));
    assert.ok(!selection(updated,'locked').includes(id));
    assert.ok(!allowed(old,'mutation',id));
  }
  assert.equal(requirement(c,'frost').count,'00:00 / 07:00');
  assert.equal(requirement(c,'abyss').count,'00:00 / 15:00');
  assert.equal(allowed(c,'skin','constructor'),false);
});
test('cosmetics leave combat stats and standard weapon reach unchanged',()=>{
  const soldier=new Battle(null,67,profile()).s.player;
  const reference=buildWeapon('rifle');
  for(const id of skinIds){
    const medal=unlock('skin',id);
    const c=profile({skin:id,stats:medal?{[medal.stat]:medal.n}:{}});
    const g=new Battle(null,67,c);
    assert.equal(g.s.player.skin,id);
    assert.deepEqual(g.s.player.stats,soldier.stats);
    assert.equal(g.s.player.hp,soldier.hp);
    assert.equal(g.s.player.form,soldier.form);
    assert.equal(buildWeapon('rifle',id).length,reference.length);
    assert.equal(savedRun(structuredClone(g.s)).player.skin,id);
  }
});
test('one fight can unlock new and old outfits and resume without paying again',()=>{
  const g=new Battle(null,37);
  Object.assign(g.s.tour,{cleared:4,orders:6,rescues:3});
  g.s.time=420;g.s.kills=77;
  account(g);const paid=g.s.tour.paid,news=[...g.s.tour.news];
  for(const id of ['snow','officer','medic','frost','torch'])assert.ok(allowed(g.career,'skin',id));
  const resumed=new Battle(savedRun(structuredClone(g.s)),0,profile(structuredClone(g.career)));
  account(resumed);
  assert.equal(resumed.s.tour.paid,paid);
  assert.deepEqual(resumed.s.tour.news,news);
});
test('all heads, silhouettes and rifle finishes differ and share the articulated poses',()=>{
  const libs={hero:buildSoldier(true),guns:{rifle:buildWeapon('rifle')},flow:makeScarf()};
  const heads=new Set(),gear=new Set(),rifles=new Set();
  const fingerprint=geo=>{
    const {position,color}=geo.attributes;
    return [position.count,color.array.reduce((a,b,i)=>a+b*(i%19),0),position.array.reduce((a,b,i)=>a+b*(i%7),0)].join('/');
  };
  for(const id of skinIds){
    let maxParts=0;
    for(const [h,motion,rest] of [[0,0,true],[0,1,false],[1,0,false]]){
      const placed=[];
      poseSoldier((g,m)=>{
        assert.ok(g.isBufferGeometry&&g.attributes.position.count>0);
        assert.ok(m.elements.every(Number.isFinite));
        placed.push(g);
      },libs,{form:'rifle',skin:id,walk:1.5,id:1,h,a:0,dir:0,rest,motion},.63,matrix(),true);
      maxParts=Math.max(maxParts,placed.length);
      assert.ok(placed.length>=11);
      const scarf=placed.at(-1);
      assert.ok(scarf.index.count>100);
      assert.ok(scarf.attributes.position.array.every(Number.isFinite));
    }
    const body=id==='field'?libs.hero:libs['hero-'+id];
    heads.add(fingerprint(body.head));gear.add(fingerprint(body.body));
    rifles.add(fingerprint((body.rifle||libs.guns.rifle).core));
    for(const part of Object.values(body).filter(x=>x.isBufferGeometry)){
      for(const attr of Object.values(part.attributes))assert.ok(attr.array.every(Number.isFinite));
    }
    assert.ok(maxParts<=14);
  }
  assert.equal(heads.size,24);assert.equal(gear.size,24);assert.equal(rifles.size,24);
});

test('full-body turn and close inspection keep the helmet within the camera frame',async()=>{
  const {studioRig,studioPose}=await import('../src/studio.js');
  const {Matrix4,Vector3}=await import('three');
  const rig=studioRig(),view=new Matrix4(),local=new Matrix4(),v=new Vector3();
  const libs={hero:buildSoldier(true),guns:{rifle:buildWeapon('rifle')},flow:makeScarf()};
  for(const id of skinIds)for(const zoom of [0,1])for(const pose of [0,1,2]){
    for(const [angle,aspect] of [[.438,1.55],[2.9,1.31],[Math.PI*1.5,.82],[5.8,1.58]]){
      studioPose(rig,libs,{id,pose,zoom,angle,aspect},.44);
      const camera=rig.camera;camera.updateMatrixWorld();
      view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      const hero=id==='field'?libs.hero:libs['hero-'+id];
      for(const {mesh} of rig.batch.active){
        if(mesh.geometry.index||zoom&&mesh.geometry!==hero.head)continue;
        const positions=mesh.geometry.attributes.position;
        for(let j=0;j<mesh.count;j++){
          mesh.getMatrixAt(j,local);local.premultiply(view);
          let radius=0;
          for(let k=0;k<positions.count;k++){
            v.fromBufferAttribute(positions,k).applyMatrix4(local);
            radius=Math.max(radius,Math.abs(v.x),Math.abs(v.y));
          }
          assert.ok(radius<=1,`${id} pose ${pose} zoom ${zoom} clipped at ${angle}`);
        }
      }
    }
  }
});
