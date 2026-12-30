import {Shape,matrix,child,lit} from './geometry.js';
import {TAU} from './field.js';
import {hiveLocked} from './hives.js';

const coal=0x212334,ivory=0xeace9a,wood=0x70533a,scar=0x641f38,steel=0x485858,
  shell=0x962c25,moss=0x52653e,bone=0xe8c891,ruby=lit(0xff401d,2),hot=lit(0xffac27,2.3);
function mound(){
  const foot=new Shape(386,.17),core=new Shape(),fang=new Shape(),plate=new Shape(),wing=new Shape(),
    pod=new Shape(),ruin=new Shape(563,.19);
  foot.lathe(0x331c2a,[[-.72,.47],[-.07,1.89],[.32,1.68],[.765,1.036,.94,-.19],[.723,.782,.72,-.17],[.349,.55],[.316,0]],13);
  foot.lathe(0x130c1d,[[.337,.002],[.348,.709],[.57,.791],[.621,.803],[.625,0]],11);
  ruin.lathe(0x21192a,[[-.63,.64],[-.05,1.83],[.18,1.56],[.29,.848],[.079,.699],[.015,0]],12);
  for(let j=0;j<12;j++){
    const a=j*TAU/12,x=Math.sin(a),z=Math.cos(a),r=1.87+Math.sin(j*8.92)*.37;
    foot.horn(j%2?scar:shell,[[x*.81,.646,z*.84,.331],[x*1.24,.31,z*1.34,.298],[x*r,.052,z*r,.151],[x*r*1.23,-.144,z*r*1.23,0]],6);
    foot.horn(0x3b1728,[[x*.91,.703,z*.78,.115],[x*1.34,.481,z*1.284,.123],[x*1.61,-.06,z*1.67,0]],5);
    foot.oval(j%2?0xf49032:0xe64227,x*1.02,.645,z*1.03,.092,.147,.218,a,0,0,0);
    if(z<.2){
      foot.horn(scar,[[x*1.28,.116,z*1.25,.34],[x*1.21,1.09,z*1.25,.263],[x*1.48,1.524,z*1.36,.13]],6);
      foot.horn(bone,[[x*1.44,1.363,z*1.37,.161],[x*1.62,1.81,z*1.51,.09],[x*1.65,2.08,z*1.7,0]],5);
    }
    ruin.oval(j%2?0x54393a:0x402536,x*1.24,.131,z*1.26,.27,.25,.56,a,.34,0,0);
    if(j%3)ruin.horn(0x89745b,[[x,.234,z,.186],[x*1.26,.48,z*1.24,.118],[x*1.55,.69+.324*Math.sin(j*2),z*1.59,0]],5);
  }
  // The pupil is visible from the camera high above and from the southern road.
  core.oval(0x361528,0,0,0,.668,.697,.601);
  core.oval(ruby,0,.068,.093,.56,.644,.566);
  core.oval(hot,0,.203,.299,.41,.483,.454);
  core.oval(0x1b1021,0,.348,.558,.126,.425,.263,0,-.48);
  core.oval(lit(0xfff5ab,2.14),-.116,.621,.491,.096,.101,.104,0,0,0,0);
  fang.horn(ivory,[[0,0,0,.156],[0,.247,.052,.122],[.05,.486,-.077,.077],[.074,.573,-.228,0]],6);
  fang.oval(0x7e2031,0,-.03,.022,.208,.17,.243,0,0,0,0);
  plate.horn(0x343044,[[0,0,0,.368],[.074,.503,-.12,.454],[.044,1.22,-.42,.303],[0,1.48,-.93,.073]],6);
  for(let j=0;j<3;j++){
    plate.oval(j===2?0xb58c67:0x5b5362,0,.41+j*.36,-.03-j*.188,.487,.341,.433,0,.17,0,0);
    plate.rod(0xd05127,[0,.311+j*.381,.361-j*.176],[0,.521+j*.381,.403-j*.179],.052,.037,4);
  }
  wing.face([0,0,0],[.39,1.78,-.41],[.49,1.47,-1.58],[.11,.11,-.72],0x8e265e,true);
  wing.horn(0x461938,[[0,0,0,.169],[.39,1.78,-.41,.112],[.49,1.47,-1.58,0]],5);
  wing.rod(lit(0xff68c7,1.6),[.05,.23,-.12],[.417,1.546,-.61],.049,.031,4);
  pod.oval(0x32223a,0,.36,0,.62,.57,.609,0,0,0,0);
  pod.oval(lit(0xc5ff46,1.9),0,.772,0,.403,.55,.391);
  pod.oval(0x392342,0,.949,.306,.075,.191,.065);
  for(let j=0;j<5;j++){
    const a=j*TAU/5,x=Math.cos(a),z=Math.sin(a);
    pod.horn(0x9c3945,[[x*.55,.042,z*.55,.234],[x*.531,.706,z*.531,.164],[x*.323,1.12,z*.31,0]],6);
  }
  return {foot,core,fang,plate,wing,pod,ruin};
}
function wire(copper){
  const s=new Shape(745,.092);
  const metal=copper?0xc15a28:0x657989,edge=copper?0xffb257:0xc5f3fc;
  for(let y of copper?[.38,.74,1.12,1.49]:[.27,1.42]){
    s.box(metal,0,y,0,.122,copper?.089:.16,2.01);
    s.box(edge,0,y+.053,0,.074,.04,2.01);
  }
  s.box(coal,0,.687,-.971,.216,2.44,.19);
  s.box(metal,0,1.63,-.971,.252,.287,.239);
  s.box(edge,0,1.823,-.971,.19,.099,.186);
  if(copper){
    for(let i=0;i<8;i++){
      const z=i*.249-.947;
      s.rod(0xde7532,[-.097,1.309,z],[.111,1.694,z+.111],.048,0,4);
      s.rod(metal,[.042,.411,z],[-.052,.283,z-.11],.054,0,4);
    }
    for(const k of [-1,1])s.box(metal,0,.977,k*.21,.086,.092,1.85,0,k*.836);
  }else{
    for(let i=0;i<5;i++){
      const z=i*.392-.79;
      s.box(metal,0,.715,z,.129,1.89,.133);
      s.rod(edge,[0,1.62,z],[0,1.981,z],.141,0,4);
    }
    s.box(coal,0,.838,0,.174,.132,2,.02,.523);
  }
  return s;
}
function works(){
  const panel=new Shape(),door=new Shape(),wreck=new Shape(),base=new Shape(),gun=new Shape(),post=new Shape();
  for(let j=0;j<5;j++){
    panel.box(j%2?wood:0x876747,0,.1+j*.344,0,2.08,.35,.429);
    panel.box(0x513d2e,0,.256+j*.344,0,2.02,.021,.443);
  }
  for(let v of [-1,1]){
    panel.box(steel,.827*v,.743,0,.172,2.32,.548);
    for(let y of [.218,1.33])for(let u of [-1,1])panel.oval(0xe3cca0,.827*v,y,.287*u,.05,.05,.043,0,0,0,0);
    panel.box(0x55483a,0,.813,.278*v,2.1,.146,.097,0,0,.586*v);
  }
  panel.box(0xbdbaa2,0,1.726,0,2.111,.173,.505);
  for(let j=0;j<5;j++)door.box(0x4d625d,0,.159+j*.351,0,2,.324,.34);
  for(let j=0;j<5;j++)door.box(j%2?0x311f22:0xffdb66,(j-2)*.397,.873,0,.392,.343,.36,0,0,.29);
  for(const v of [-1,1]){
    door.box(steel,v*.91,.823,0,.11,2.021,.4);
    door.star(0xda3322,0,1.44,.196*v,.233,v===1?0:Math.PI);
  }
  for(let j=0;j<6;j++){
    wreck.box(j%2?0x3b3033:wood,.35*(j-2),.16,0,.29,.26,.641,j*.51,.47,j*.41);
    if(j%2)wreck.box(0x433736,.362*(j-2),.21,0,.113,.926,.19,.2,0,j*.23-.52);
  }
  base.rod(coal,[0,-.216,0],[0,.206,0],.79,.697,8);
  base.rod(moss,[0,.13,0],[0,.812,0],.62,.413,8);
  base.rod(steel,[0,.773,0],[0,1.062,0],.384,.39,9);
  for(const v of [-1,1]){
    gun.box(moss,v*.381,.133,.268,.113,.722,.847,-v*.247,.14);
    gun.rod(coal,[v*.143,.111,.26],[v*.143,.111,1.067],.097,.073,7);
    gun.rod(0x857a61,[v*.143,.111,1.02],[v*.143,.111,1.24],.088,.097,7);
    gun.star(0xf14029,v*.45,.143,.31,.164,v*Math.PI/2);
  }
  gun.box(0x607150,0,.091,0,.667,.513,.89);
  gun.box(darkSteel,0,.399,.17,.362,.22,.35);
  gun.box(lit(0x54f6ff,2),0,.421,.362,.252,.081,.053);
  post.rod(steel,[0,-.55,0],[0,2.47,0],.098,.074,6);
  post.rod(0x997946,[0,1.91,0],[0,2.291,0],.128,.122,5);
  post.oval(0xffd358,0,2.486,0,.112,.118,.107,0,0,0,0);
  post.face([0,2.41,0],[1.18,2.19,.16],[1.09,1.68,.19],[0,1.84,0],0xb6221e,true);
  post.star(0xf9c256,.412,2.037,.126,.19);
  return {panel,door,wreck,base,gun,post,cu:wire(true),fe:wire(false)};
}
const darkSteel=0x22303b;
export function buildFieldKit(){
  return Object.fromEntries(Object.entries({...mound(),...works()}).map(([k,s])=>[k,s.build(.26)]));
}
export function poseNest(put,m,h,t,root){
  if(h.dead){put(m.ruin,root);return}
  const beat=Math.sin(t*(h.warn?18:4.1)),open=h.emission>0||h.warn>0;
  if(h.variant==='node'){
    put(m.pod,child(root,0,0,0,0,0,0,1,1+.071*beat,1));return;
  }
  put(m.foot,root);
  if(!['vent','gate'].includes(h.variant)){
    const b=1+.078*beat+(h.warn?.12:0);
    put(m.core,child(root,0,1.335+beat*.091,-.48,0,0,0,b));
  }
  for(let j=0;j<9;j++){
    const a=j*TAU/9,mount=child(root,Math.sin(a)*.891,.69,Math.cos(a)*.851,a);
    put(m.fang,child(mount,0,0,0,0,open?.619+.263*beat:-.12+.12*beat));
  }
  if(h.variant==='shell'||h.variant==='gate')for(let j=0;j<7;j++){
    const a=j*TAU/7;
    const b=h.variant==='gate'?!open:hiveLocked(h);
    put(m.plate,child(root,Math.sin(a)*1.14,.568,Math.cos(a)*1.14-.1,a,b?-.089:1.37+.082*beat));
  }
  if(h.variant==='sky')for(const v of [-1,1]){
    put(m.wing,child(root,v*1.04,.71,.066,0,0,v*(-.191+beat*.133),v,1,1));
  }
}
export function poseTurret(put,m,e,t,root){
  put(m.base,root);
  put(m.gun,child(root,0,1.012,-(e.recoil||0)*1.47,0,-.061-.054*Math.sin(t*2)));
}
