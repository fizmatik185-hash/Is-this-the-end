import {Shape,lit,matrix} from './geometry.js';
import {tank} from './vehicles.js';
import {TAU} from './field.js';
const bark=0x3d302d,iron=0x49454a,rust=0x76503c,wood=0x78543a,coal=0x241f25,concrete=0x807565;
const sides=[-1,1];
function hedgehog(){
  let s=new Shape(25,.15);
  for(let v of sides){
    s.box(0x514744,0,.654,0,.235,2.15,.069,0,0,v*.79);
    for(let t of sides)s.box(0x393339,t*.076,.654+v*t*.076,0,.054,2.15,.221,0,0,v*.79);
    s.box(rust,0,.706,v*.129,.371,.414,.046,0,0,.78);
    for(let f of sides)s.oval(iron,f*.151,.661,.177*v,.04,.041,.033,0,0,0,0);
    s.box(0x4c4342,v*.087,.585,0,.053,.21,2.244,0,.106);
  }
  s.box(rust,0,.59,0,.196,.063,2.25,0,.106);
  return s.build(.48);
}
function sacks(){
  let s=new Shape(87,.17);
  for(let j=0;j<3;j++)for(let i=0;i<4-(j%2);i++){
    let z=(i-1.5+j%2*.5)*.62;
    s.oval(j%2?0xa18556:0xa78a62,.007*Math.sin(i),j*.209+.121,z,.289,.172,.423,.075*i,.075*Math.sin(i),j*.014,0);
    s.box(0x80623e,.215,j*.209+.13,z,.019,.024,.451,.068*i);
  }
  return s.build(.44);
}
function bunker(){
  let s=new Shape(34,.13);
  s.lathe(concrete,[[-.43,2.45,2.34],[.111,2.573,2.501],[1.31,2.34,2.226],[1.35,0]],8,Math.PI/8);
  s.lathe(0x484344,[[1.175,2.31,2.199],[1.328,2.31,2.199]],8,Math.PI/8);
  s.lathe(0x1d1e23,[[1.32,2.061,1.991],[1.773,2.05,1.954]],8,Math.PI/8);
  for(let j=0;j<8;j++){
    let a=j*TAU/8;
    s.box(0x716962,Math.sin(a)*1.911,1.543,Math.cos(a)*1.872,.398,.509,.44,a);
    if(j%2)s.rod(iron,[Math.sin(a+.31)*1.672,1.532,Math.cos(a+.31)*1.681],[Math.sin(a+.31)*2.92,1.523,Math.cos(a+.31)*2.92],.073,.073);
  }
  s.lathe(0x8f8876,[[1.78,0],[1.782,2.43,2.376],[2.135,2.426,2.33],[2.28,2.27,2.163],[2.281,0]],8,Math.PI/8);
  s.rod(0x444346,[-.62,2.253,-.29],[-.62,2.368,-.29],.74,.74,9);
  s.rod(0x525650,[-.62,2.373,-.29],[-.62,2.418,-.29],.636,.637,9);
  for(let i=0;i<5;i++)s.box(0x2d2b2c,-.622,2.433,-.645+i*.179,.903,.054,.073);
  s.box(iron,.94,2.343,.34,.834,.151,.81);
  for(let j=0;j<3;j++)s.box(0x262628,.958,2.431,.11+j*.196,.65,.063,.089);
  for(let i=0;i<19;i++){
    let a=s.random()*TAU,d=s.random()*.6+1.32;
    s.oval(0x5c5246,Math.sin(a)*d,2.28,Math.cos(a)*d,.216,.124,.154,a,0,0,0);
  }
  for(const v of sides)s.rod(iron,[v*1.254,2.144,-1.132],[v*1.254,3.163,-1.131],.038,.034,5);
  return s.build(.48);
}
function wall(){
  const s=new Shape(562,.13);
  for(let row=0;row<10;row++){
    for(let j=0;j<8;j++){
      if(row>6+j*.65||row>8-Math.cos(j*.81)*3.2||row>2&&j>2&&j<5)continue;
      const z=(j-3.7+(row%2)*.46)*.421;
      s.box(row<2?0x79685a:[0x8f4f35,0xa65b3d,0x8c4931][(j+row)%3],0,.119+row*.222,z,.404,.21,.409);
    }
  }
  s.box(0x514d4b,0,1.97,.911,.536,.189,1.443,0,-.151);
  s.box(0xb78860,.207,.701,1.316,.034,1.364,.668);
  for(let j=0;j<9;j++)s.box(0x6f4b33,0,.012+j*.198,1.522-j*.202,.231,.242,.261,0,-.32);
  return s.build(.36);
}
function tree(seed,large){
  let s=new Shape(seed,.18),h=large?5.36:2.74;
  s.horn(bark,[[0,-.45,0,.303],[.062,.62,.026,.198],[.048,h*.65,.068,.118],[-.112,h*.95,.246,.065],[.034,h,.24,0]],6);
  for(let i=0;i<5;i++){
    let v=i%2?1:-1,y=h*(.247+.095*i),z=s.random()-.5;
    let x=(s.random()+.487)*v;
    s.horn(bark,[[.016,y,.051,.125],[x*.64,y+.553,z*.34,.067],[x*.713,y+.996,z*.45,.056],[x,y+1.359,z,0]],5);
    s.rod(bark,[x*.64,y+.553,z*.34],[x*1.294,y+.784,z*.452],.055,0,4);
  }
  for(let n of sides)s.rod(bark,[0,.38,0],[n*.451,-.033,n*.193],.118,.057,5);
  return s.build(.49);
}
function pier(){
  let s=new Shape();
  s.rod(0x483831,[0,-.248,0],[0,3.723,0],.13,.077);
  for(let i=0;i<2;i++){
    s.box(wood,0,3.04+i*.352,0,1.726,.117,.135);
    for(let j=0;j<4;j++)s.rod(0x575955,[(j-1.5)*.43,3.065+i*.352,0],[(j-1.5)*.43,3.209+i*.352,0],.05);
  }
  return s.build(.26);
}
function crate(){
  let s=new Shape();
  s.box(0x674c2f,0,.357,0,.92,.706,.712);
  for(let v of sides){
    s.box(0x946b43,v*.367,.368,0,.101,.773,.788);
    s.box(iron,v*.361,.648,0,.134,.061,.812);
    for(let j=0;j<3;j++)s.box(0x82623d,0,.139+j*.193,v*.359,.911,.176,.024);
  }
  s.box(0x856339,0,.727,0,.921,.084,.73);
  s.star(0xbd2718,0,.775,0,.19,0,-Math.PI/2);
  return s.build(.39);
}
function engine(){
  let s=new Shape();
  s.rod(iron,[-.341,.513,0],[.382,.524,0],.496,.573,10);
  s.rod(0x2f2c2e,[-.37,.521,0],[.411,.534,0],.369,.413,9);
  s.box(0x4b423e,.214,.211,-.883,1.73,.299,.725,.374);
  for(let i=0;i<4;i++)s.rod(iron,[-.268+i*.167,.73,0],[-.271+i*.16,1.14,.316],.087,.071);
  s.box(iron,.724,.416,.186,.732,.271,.619,.067,.27);
  s.rod(iron,[.437,.39,.184],[1.753,.076,1.112],.118,.084);
  return s.build(.52);
}
function flag(){
  let s=new Shape(5);
  s.rod(0x6b4732,[0,-.222,0],[0,3.37,0],.073,.049,7);
  s.rod(0xe7b764,[0,3.31,0],[0,3.56,0],.091,0,5);
  const p=[[0,3.242,.023],[.506,3.268,.182],[1.08,3.178,.074],[1.52,3.397,-.254]];
  const q=[[0,2.231,.014],[.492,2.218,.142],[1.091,2.167,.021],[1.378,2.341,-.211]];
  for(let j=0;j<3;j++)s.face(p[j],p[j+1],q[j+1],q[j],j%2?0xd3190c:0xb9220e,true);
  s.star(0xffc14c,.264,3.01,.113,.156,-.318);
  return s.build(.26);
}
export function makeScenery(){
  let wreck=tank(true);
  const s=new Shape();
  s.add(wreck.hull);s.add(wreck.turret,matrix(0,1.38,.237,-.86,-.13,-.21));
  return {sacks:sacks(),wall:wall(),bunker:bunker(),hedgehog:hedgehog(),tree:tree(8,true),stub:tree(93,false),pole:pier(),crate:crate(),engine:engine(),wreck:s.build(),flag:flag()};
}
