// Forward is -Z. Band data are pure functions of the position and can be
// recreated after retreating. Only changes to the garrison belong in a save.
export const SPAN=40, REAR=45.4, HALF=SPAN/2, WIDTH=30.5;
export const indexAt=z=>Math.max(-1,Math.floor((HALF-z)/SPAN));
export const postNumber=i=>String(i+6).padStart(2,'0');
export const bossDepth=k=>56+k*80;
export const lineDepth=k=>bossDepth(k)+10;
export const guardians=['queen','herald','boss'];
export const frontierBosses=['bastion','matron','breaker'];
export const chiefs=[...guardians,'ark',...frontierBosses];
export const isChief=k=>chiefs.includes(k);
export const EDGE=64.5, SIDE=47.5;
export const lanes=[-1,0,1];
export const laneAt=x=>x < -WIDTH?-1:x>WIDTH?1:0;
export const laneName=l=>l<0?'Джунгли':l>0?'Ледник':'Центр';
export const gateKind=(s,l,i)=>l<0?'matron':l>0?'breaker':s.sortie?guardians[i%3]:['bastion',...guardians][i%4];
export const laneGate=(s,l)=>l?s.world.gates[l]:s.front.gate;
export const zoneKey=(w,l,i)=>w.seed+':'+l+':'+i;
export const worldID=(w,l,i,site)=>zoneKey(w,l,i)+':'+site;
export const pressure=z=>Math.min(1.6,Math.max(-.38,-z/115));
// Whichever milestone comes first unlocks a tier. A rapid advance should
// not consume all the late-game finds while the first wave is still alive.
export const unlockAt=[0,31,67,116,211,391,648];
export function unlockWave(s){
  let n=s.wave;
  while(n<unlockAt.length&&(s.front?.best||0)>=unlockAt[n])n++;
  return n;
}
// Beyond the first rift the battlefield cycles through pairs of related
// landscapes. Position still seeds the precise shape of each independent tile.
const districts=['grove','iron','hive','bone','gate'];
const names={grove:'Слепая роща',iron:'Мёртвый полк',hive:'Гнездовье',bone:'Каменный зев',gate:'Чёрные шпили'};
export const district=i=>i<4?'field':i===4?'bone':i===5?'hive':i===6?'gate':districts[Math.floor((i-7)/2)%districts.length];
export function region(z){
  if(z>=27)return 'Блокпост';
  if(z>=12)return 'Второй эшелон';
  const i=indexAt(z);
  if(i<=6)return ['Высота 17','Разъезд','Чёрный бор','Пепелище','Костяной ров','Устье','Разлом'][i];
  const cycle=Math.floor((i-7)/10);
  return names[district(i)]+(cycle?' · '+(cycle+1):'');
}
export function randomSource(seed){
  return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}
export const road=z=>Math.sin(z*.071)*1.89+Math.sin(z*.175)*.55;
export const railZ=x=>-45+x*.32;
export const medic={x:2.5,z:38};
export function postAt(i){
  if(i<1)return null;
  // Early shelters teach the two radio states. Subsequent positions become
  // increasingly isolated but an occasional lone survivor is still possible.
  const rand=randomSource(8364+i*75437);
  const x=(i%2? -1:1)*(4.9+rand()*(i>6?8.91:3.2));
  const z=-i*SPAN+7+(rand()-.5)*2.36;
  const count=i===1?3:i===2?2:i===3?0:i===4?1:rand()<Math.min(.38,.63/(i-2))?1:0;
  return {x,z,i,count,number:postNumber(i)};
}
export function postFor(l,i){
  if(!l)return postAt(i);
  if(i<0)return null;
  const rand=randomSource((l*654269)^(i*68543));
  const count=i<2?2:i%3===2?0:rand()<Math.min(.72,3/i)?1:0;
  return {x:l*(SIDE+(i%2?-5:5)),z:-i*SPAN+8,i,count,lane:l,number:(l<0?'Д':'Л')+postNumber(i)};
}
export const frontState=()=>({rev:2,best:0,cleared:0,gate:0,highWater:0,
  records:{},posts:0,rescued:0,cache:0,medWave:0,air:null,firstAid:false});
export const stationKey=(i,k)=>'p'+i+'_'+k;
export const recordOf=(s,i)=>s.front.records[i]||{};
export function recordFor(s,i){return s.front.records[i]??={}}
// The field pointer and the folded map must always point to the same objective.
export function objective(s){
  const p=s.player,f=s.front;
  if(p.z>=14&&f.medWave!==s.wave&&(p.hp<p.maxHp||p.z>26))return {...medic,kind:'medic',label:'Медпункт'};
  let i=Math.max(1,indexAt(p.z)),next=postAt(i);
  if(next.z>p.z+6||recordOf(s,i).used)next=postAt(++i);
  // A visited outpost stays visited even after retreating to the blockhouse.
  while(recordOf(s,i).used&&-next.z<f.best+14)next=postAt(++i);
  return {...next,kind:survivors(s,i)?'radio':'cache',label:'Пост '+next.number};
}
export function survivors(s,i){
  let p=postAt(i);if(!p)return 0;
  const r=recordOf(s,i);let n=0;
  for(let k=0;k<p.count;k++)if(r[stationKey(i,k)]!==0)n++;
  return n;
}
const map=new Map();
export function getBand(i){
  if(map.has(i))return map.get(i);
  let z0=-i*SPAN;
  const rnd=randomSource((0x65db55^Math.imul(i,1274231))>>>0);
  const between=(a,b)=>a+(b-a)*rnd();
  const obstacles=[],craters=[],trenches=[],guards=[],fallen=[],extras=[],lines=[];
  const add=(kind,x,z,yaw=0,r=1,h=1)=>obstacles.push({kind,x,z,yaw,r,h});
  const wreck=(x,z,a)=>add('wreck',x,z,a,1.97,1.7);
  const bunker=(x,z,a)=>add('bunker',x,z,a,2.21,2.53);
  const sacks=(x,z,a=Math.PI/2)=>add('sacks',x,z,a,1.04,.67);
  const hedgehog=(x,z,a=0)=>add('hedgehog',x,z,a,.76,.98);
  const wall=(x,z,a)=>add('wall',x,z,a,1.4,2);
  function guard(x,z,kind='soldier',travel=1.1,dir=Math.PI){
    guards.push({x,z,kind,travel,dir,band:i,key:stationKey(i,guards.length)});
  }
  const post=postAt(i),zone=district(i);
  if(i===-1){
    // A rail crossing barrier seals the supply road at the back of the field.
    // In this strip the columns face the front instead of orbiting the hero.
    for(const v of [-1,1]){
      add('tower',v*6.6,46.85,-.17*v,1.48,5.7);
      add('truck',v*12.8,35.5,v*.16+3.14,2.08,2.49);
      add('tent',v*20.5,41.1,-.2*v,2.64,2.5);
      bunker(v*20.45,27.5,-.34*v+Math.PI);
      sacks(v*4.2,30.9);sacks(v*6.7,30.9);
      sacks(v*12.5,23.9);sacks(v*15.2,23.9);
      hedgehog(v*24,38.65,.7);
      guard(v*9.2,28.2,'tank',.32,Math.PI+v*.28);
      guard(v*15.94,40,'tank',.32,Math.PI-v*.28);
      for(let [x,z] of [[3.7,32.48],[6.55,32.49],[12.4,25.49],[15.13,25.48],[18,31.28],[10,40.8],[4.26,42.7],[2.55,41.1],[23.56,33.32],[6.54,22.43]])guard(v*x,z,'soldier',.66);
      lines.push([[v*21.8,22.1],[v*22.4,32],[v*25.9,44.7]]);
      extras.push(['crate',v*5,36.81,.3],['crate',v*5.78,37.36,-.04],['crate',v*5.6,36.4,.42]);
    }
    add('tent',7.8,38.8,-.14,2.57,2.45);
    add('truck',-6.75,38.2,Math.PI+.04,2.08,2.48);
    add('truck',-3.6,25.45,Math.PI-.26,2.06,2.38);
    guard(2.8,23.76,'soldier',.84);
    guard(-.76,35.67,'soldier',.64);
    guard(4.92,38.1,'soldier',.32);
    trenches.push([-30,22.42,-23,22.42,-19,27,-14.95,27,-10.43,31],
                  [16,32,19.08,34.13,25,34.13,28,31.61,31,31.61]);
    craters.push([-16,33.6,1.86],[23,23.28,2.11],[-1,22.42,1.48]);
  }else if(i===0){
    // Hand-authored first clearing. Leave a gap between the central sandbags.
    wreck(6,-4.2,-1.03);wreck(-12,8.8,1.1);wreck(23,-9.9,2.75);
    bunker(-9.3,-1.8,1.2);bunker(13.45,6.4,-2.36);bunker(-26.3,-7,2);bunker(27.6,2,-1.32);
    wall(-3.9,-12.95,1.48);wall(18,-17,-.69);wall(27,12,0);wall(-21.9,15,.3);
    for(let o of [[-5.4,2.55,-.2],[8.6,-8.35,1],[-14.6,-6,2],[4.8,14.7,2.2],[21.62,3,.65],
      [-19,11,2.5],[-5.2,9.8,1.2],[9.8,2,.8],[-27,2,1]])hedgehog(...o);
    for(let o of [[-2.6,4.8,1.58],[-2,-6,1.57],[1.32,-6,1.57],[-11.2,2,1.58],[-13.9,2,1.58],
      [10.6,9.1,1.65],[14,-7.6,0],[4.6,-15,2.27],[-22.7,-11.7,.29],[-12,14.2,1.29],[19.6,-12.1,2.41],[-6,-17,1.32]])sacks(...o);
    craters.push([-4.3,-2.1,2.15],[7.4,4,2.35],[11,-5,1.65],[-11,-7,2.8],[0,-16,2.8],
      [-15,11,1.8],[-4,13,1.9],[8,15,1.3],[19,16,2.85],[-25,16,2.9],[26,-6,3.35],[-28,-11,2.2],[-25,-1,1.85],[14,1.6,1.5]);
    trenches.push([-27,-16,-18,-16,-14,-12,-8,-12,-4,-8,3,-8,6,-11,16,-11,20,-15,28,-15],
      [-28,8,-21,8,-17,4,-9,4,-6,7,2,7,6,11,14,11,18,7,25,7],
      [16,-11,16,-4,19,-1,19,6],[-18,-16,-18,-10,-21,-7,-21,7]);
    for(let [x,z] of [[-4,4],[6,-.6],[-6,-5],[3.47,-6.2],[9,8],[-13.2,-11.48],[-14,4],[3,11],[13,-10],
      [-4.42,14.9],[-8,10.78],[16.34,13.2],[2.67,16.67],[-12.25,16.5],[-23,5.4],[23,11.9]])guard(x,z);
    guard(12.4,-1.21,'tank',1.42,1.57);
    guard(-10.7,-8.91,'tank',1.25,1.57);
    guard(-8.7,15.32,'tank',1.1,Math.PI+.43);
    guard(8.2,16.43,'tank',1.08,Math.PI-.65);
    fallen.push([2.93,-2.1,.93],[-5.1,5.26,-1.06],[12.7,-6.6,.61],[-11.5,-11.88,1.7],[2.28,15,-1.36],[24,7.2,2.16],[-19,-9,-.84],[-11,12.5,-1]);
    lines.push([[-18,18],[-12,12],[-3.5,9.16],[3.69,9.26]],[[26,-2],[21,-8],[16,-13],[9,-18]],[[2.5,-12.6],[-5.5,-15.8],[-13.1,-16.7],[-20.6,-14.5]]);
    for(let entry of [[-6.1,.67],[7.1,-1.64],[-.86,4.61],[-4.84,-5.53],[9.67,10.17],[-13,13],[-12,1.6],[1.4,-11.9],[10.1,-13],[17,15],[22,6]])extras.push(['crate',...entry,between(-.7,.7)]);
    for(let entry of [[-6,-4.8,1.14],[5.4,6.24,.22],[15,15,.176],[-21,14,-1.21],[7.9,-18,.72],[-11,17,.17],[-22,-16,.91],[13,-1.9,.1]])extras.push(['engine',...entry]);
  }else{
    const {x,z,count}=post,side=Math.sign(x);
    // Forward fire base, facing north. All posts can be entered from the road.
    sacks(x-1.21,z-2.19);sacks(x+1.21,z-2.19);sacks(x+side*2.57,z-.5,.14);
    extras.push(['radio',x+.86*side,z+.22,-.16*side],['crate',x+side*1.91,z+1.09,.25]);
    for(let j=0;j<3;j++){
      let px=x+side*(j-1)*1.14,pz=z-(j===1?-.85:.48);
      if(j<count)guard(px,pz,'soldier',.46);
      else fallen.push([px,pz,between(-3,3)]);
    }
    if(!count)fallen.push([x-side*2.67,z+.55,-side*1.13],[x+side*1.83,z+3.71,2.36]);
    if(i===1){
      guard(11.25,-28.3,'tank',.5,Math.PI-.44);
      guard(9.41,-30.25);guard(13.65,-27.13);guard(-16.71,-24.66);
      bunker(-12.6,-28.7,.51);wreck(-19.6,-37.2,2.6);wreck(17.4,-43.2,-.85);
      wall(4.92,-23.8,1.8);hedgehog(4.82,-32.8,.5);
      for(const sx of [-22.7,-15.22,12.36,20.3])add('wagon',sx,railZ(sx),1.26,2.59,2.56);
      add('crossing',-3.2,railZ(-3.2)+2.19,.39,.51,2.45);
      add('crossing',3.7,railZ(3.7)-2.21,.39,.51,2.45);
      lines.push([[-25,-34],[-17,-32],[-8.86,-31]],[[4.6,-37.2],[12.52,-34.9],[22,-32]]);
      trenches.push([-30,-24,-22,-24,-19,-27,-13,-27,-8.5,-24,-2,-24,1,-27,6,-27],
        [-22,-54,-9,-54,-6,-51,2,-51,6,-54,16,-54,18,-56,27,-56]);
    }else if(i===2){
      wreck(7.3,-83.7,2.45);bunker(16,-67,.24);wreck(-14.67,-76.37,-1.16);
      trenches.push([26,-68,19,-68,15,-72,10,-72],[10,-93,3,-93,-1,-89,-14,-89,-19,-84,-29,-84]);
      lines.push([[9.9,-97.17],[12.25,-83.5],[14.23,-74.6]]);
    }else if(i===3){
      for(let [px,d,a] of [[-14,-3,.43],[11,-9,.27],[16,9,-.23],[-7,-11,-.78],[-21,14,.33]])add('gable',px,z0+d,a,2.01,3.1);
      add('stove',5.6,z0+2,-.48,1.09,3.45);
      add('stove',-17,z0-14,.12,1.09,3.45);
      wreck(22,z0-3,2.43);
      wall(-3.9,z0-1.3,1.37);wall(7.63,z0-14.2,1.63);
      trenches.push([-26,z0+3,-18,z0+3,-12,z0+9,-8,z0+9],[7,z0+15,17,z0+15,23,z0+10,28,z0+10]);
      lines.push([[8,z0+17],[6,z0+6],[4,z0-4],[-2,z0-11]]);
    }else{
      const offset=between(-1.3,1.35);
      if(zone==='bone'){
        for(const v of [-1,1])for(let j=0;j<4;j++){
          let w=6.7-j*.69+offset,y=z0-j*2.86;
          add('rib',v*w,y,-v*1.58+between(-.215,.19),.85,2.4);
        }
        if(i%2===0)wreck(-side*7.86,z0+8.2,.96);
        if(i===4)bunker(side*15.2,z0+13,1.3);
      }else if(zone==='hive'){
        // The brood has colonised the remains of a communications trench.
        for(let v of [-1,1]){
          add('nest',v*between(4.4,6.9),z0-2+v*2,between(0,3),1.59,2.15);
          add('nest',v*between(9,13.4),z0-9.17,between(0,6),1.59,2.15);
        }
        bunker(-side*7.1,z0+11,-side*1.37);
        trenches.push([-27,z0-13,-17,z0-13,-12,z0-10,-5,z0-10,0,z0-6,8,z0-6,12,z0-3,26,z0-3]);
      }else if(zone==='gate'){
        for(let v of [-1,1]){
          add('spire',v*4.86,z0-1.13,-v*1.49,1.26,4.55);
          add('spire',v*7.41,z0-10.2,-v*2.11,1.26,4.55);
          add('rib',v*between(11,14),z0-3.79,-v*1.11,.96,2.51);
        }
        add('spine',-side*9.8,z0+6,.41,1.07,2.38);
      }else if(zone==='iron'){
        for(let v of [-1,1]){
          wreck(v*between(4.38,6.9),z0-2.88,.48*v+offset);
          wreck(v*between(11,17),z0-9.94,2.71+offset);
        }
        add('wagon',-side*10,z0+8,1.5+offset*.24,2.59,2.56);
        wall(7.86,z0-11.6,2.54);
        trenches.push([-27,z0-13,-15,z0-13,-9,z0-16,1,z0-16,4,z0-13,12,z0-13]);
      }else{
        add('gable',-side*7.94,z0+9.7,.31+offset,2.13,3.27);
        for(let v of [-1,1])add('birch',v*5.64,z0-5-.87*v,between(0,6.2),.452,4.38);
        add('spire',-side*9.85,z0-12.33,-side*1.47,1.26,4.55);
        trenches.push([-27,z0-4,-12,z0-4,-8,z0-8,-2,z0-8,3,z0-12,21,z0-12]);
      }
      if(i%3!==0)trenches.push([side*28,z0+1,side*20,z0+1,side*16,z0+4,side*14,z0+4]);
    }
    const free=(xx,zz,r)=>Math.abs(xx)>r+1.7&&Math.hypot(xx-x,zz-z)>r+4.33&&
      obstacles.every(o=>(xx-o.x)**2+(zz-o.z)**2>(r+o.r+.92)**2)&&
      guards.every(a=>(xx-a.x)**2+(zz-a.z)**2>(r+1.83)**2)&&
      (i!==1||Math.abs(zz-railZ(xx))>r+2.34);
    for(let j=0;j<(i===2||zone==='grove'?47:i<4?21:29);j++){
      const xx=between(-29,29),zz=z0+between(-17,17),roll=rnd();
      if(!free(xx,zz,1.04))continue;
      if(i===2||zone==='grove')add(roll<.59?'birch':'pine',xx,zz,6.28*rnd(),.38,4.35);
      else if(zone==='gate'&&roll<.25&&Math.abs(xx)>13)add('spire',xx,zz,6.28*rnd(),1.26,4.55);
      else if(zone==='hive'&&roll<.28&&free(xx,zz,1.67))add('nest',xx,zz,6.28*rnd(),1.59,2.15);
      else if(i>=4&&zone!=='iron'&&roll<.67)add('spine',xx,zz,6.28*rnd(),1.03,2.35);
      else hedgehog(xx,zz,between(0,3));
    }
    for(let j=0;j<16;j++){
      let xx=between(-29,29),zz=z0+between(-16,16),r=between(1.36,3.35);
      if(Math.hypot(xx-x,zz-z)<5.6||i===1&&Math.abs(zz-railZ(xx))<4.5)continue;
      craters.push([xx,zz,r]);
      if(j%3===2)fallen.push([xx+r*.86,zz+.37,between(-3,3)]);
    }
  }
  // Keep a full tank corridor next to the fence and reserve the interior
  // of each fort. These reservations are identical in the tile worker.
  for(let j=obstacles.length-1;j>=0;j--){
    const o=obstacles[j];
    if(Math.abs(o.x)+o.r>WIDTH-2.54||
      post&&Math.abs(o.x-post.x)<o.r+4.7&&Math.abs(o.z-post.z)<o.r+3.91)obstacles.splice(j,1);
  }
  const pools=[];
  for(const l of [-1,1]){
    const shelter=postFor(l,i);
    const jungle=l===-1;
    const center=SIDE*l;
    const stream=randomSource((i+122)*14441^l*371199);
    for(let k=0;k<3;k++){
      const x=center+l*((k===0?-1:k===1?1:0)*7+(stream()-.5)*3.5);
      const z=z0+[-13,-4,13][k]+stream()*1.33;
      if(z>45)continue;
      pools.push({x,z,l,r:2.26+stream()*1.31,kind:jungle?k===0?'poison':'mud':'ice'});
    }
    for(let k=0;k<(jungle?38:27);k++){
      const x=center+(stream()-.5)*25.4,z=z0+(stream()-.5)*35;
      const r=jungle?.47+stream()*.34:.63+stream()*.58;
      if(Math.abs(x-center)<2.6+r||z>44||
          shelter&&Math.abs(x-shelter.x)<6.3+r&&Math.abs(z-shelter.z)<5.2+r||
          obstacles.some(o=>(o.x-x)**2+(o.z-z)**2<(o.r+r+2.1)**2)||
          pools.some(o=>(o.x-x)**2+(o.z-z)**2<(o.r+r+.26)**2))continue;
      add(jungle?k%3?'palm':'fern':k%3?'shard':'icewall',x,z,stream()*Math.PI*2,r,jungle?3.8:2.65);
    }
    if(shelter){
      extras.push(['crate',shelter.x+l*2.23,shelter.z+.8,.4],['radio',shelter.x+l*2.45,shelter.z-.74,0]);
      for(let k=0;k<3-shelter.count;k++)fallen.push([shelter.x-l*(1.34+k*.62),shelter.z+.7-k*.96,stream()*6.27]);
    }
  }
  const segments=[];
  for(const p of trenches)for(let j=0;j<p.length-2;j+=2){
    const x=p[j],z=p[j+1],dx=p[j+2]-x,dz=p[j+3]-z,len=Math.hypot(dx,dz);
    segments.push({x,z,dx:dx/len,dz:dz/len,len,yaw:Math.atan2(dx,dz)});
  }
  const desc={i,z0,zone,start:z0-HALF,end:z0+HALF,pools,obstacles,craters,guards,fallen,lines,extras,segments,post};
  if(map.size>15)map.delete(map.keys().next().value);
  map.set(i,desc);return desc;
}
