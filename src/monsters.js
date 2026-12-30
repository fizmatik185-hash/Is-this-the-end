import {wildModels,poseWild} from './brood-art.js';
import {nativeKinds} from './wildlife.js';
import {Shape,lit,matrix,child} from './geometry.js';
import {queen,herald,poseQueen,poseHerald,ark,poseArk} from './chiefs.js';
import {TAU} from './field.js';
const sides=[-1,1],bone=0xf2cca0,ash=0x26202e,ebony=0x16111f,lava=lit(0xff4211,2.6),hot=lit(0xffbd15,3);
function beetle(kind){
  const acid=kind==='spitter',swift=kind==='skitter',c=acid?0x71782c:swift?0xff831f:0xc5221a;
  const s=new Shape(73,.14),leg=new Shape(),jaw=new Shape(),glow=acid?lit(0xcaff19,1.6):hot;
  s.oval(ebony,0,0,-.089,.47,.375,.665);
  s.oval(ash,0,0,.364,.341,.31,.339);
  s.oval(0x362330,0,-.025,.583,.243,.192,.211,0,-.25);
  s.rod(ebony,[0,.135,.325],[0,.06,.806],.201,0,5);
  for(let v of sides){
    s.oval(c,v*.219,.178,-.165,.293,.323,.62,-v*.09,.146,-v*.095);
    s.oval(c,v*.211,.184,.252,.233,.229,.31,v*.05,.3,v*.14,0);
    s.horn(c,[[v*.286,.27,.262,.16],[v*.186,.26,.567,.1],[v*.084,.097,.823,0]],5);
    if(acid){
      for(let i=0;i<3;i++){
        const z=-.59+i*.267;
        s.oval(i===1?lit(0xd2df11,1.45):0xc3d513,v*.253,.31,z,.243,.292,.225);
        s.oval(glow,v*.318,.546,z,.062,.052,.089,0,0,0,0);
      }
    }
    for(let i=0;i<3;i++){
      let x=v*(.122+i*.099),y=.44-i*.054,z=.035-i*.206;
      s.horn(acid?0xa58d43:ash,[[x,y,z,.116],[x*1.27,y+.189,z-.189,.077],[x*1.65,y+.274,z-.49,0]],5);
    }
    for(let i=0;i<2;i++)s.oval(glow,v*(.079+.092*i),.097-.076*i,.747-i*.053,.055,.039,.036,0,0,-.28*v,0);
    s.rod(0x743c26,[v*.1,.158,.58],[v*.51,.397,.697],.048,0,4);
  }
  if(acid)s.oval(glow,0,-.13,.738,.089,.101,.105,0,0,0,0);
  leg.horn(ash,[[0,0,0,.102],[.348,.192,0,.093],[.539,.065,0,.085],[.677,-.206,.01,.057],[.72,-.482,.072,0]],5);
  leg.horn(c,[[.234,.124,0,.067],[.386,.187,0,.118],[.55,.019,0,.107],[.633,-.188,.032,0]],5);
  jaw.horn(bone,[[0,0,0,.101],[.065,-.072,.106,.077],[.022,-.159,.247,.046],[-.151,-.209,.397,0]],6);
  jaw.rod(bone,[.065,-.072,.106],[-.062,-.08,.171],.052,0,4);
  return {body:s.build(.32),leg:leg.build(.32),jaw:jaw.build()};
}
function demon(boss=false){
  let s=new Shape(634,.115),arm=new Shape(145,.14),leg=new Shape(46,.1);
  const rock=0x322636,plate=0x483440,black=0x241d2b;
  s.lathe(black,[[-.51,0],[-.45,.361,.268],[.019,.34,.236],[.44,.61,.329,.04],[.65,.783,.353,.06],[.804,.496,.285,.073],[.895,0]],8);
  s.oval(0x8e2216,0,.272,.189,.395,.579,.194);
  s.oval(black,0,.288,-.168,.493,.578,.22);
  for(let v of sides){
    s.oval(plate,v*.325,.546,.245,.382,.272,.281,0,0,v*.232);
    s.oval(rock,v*.262,.558,-.177,.392,.364,.29);
    for(let j=0;j<3;j++){
      s.oval(rock,v*(.169+.036*j),-.185+.192*j,.243,.242,.169,.169,0,.18,.48*v,0);
      s.rod(lava,[v*.016,-.24+.188*j,.33],[v*.326,-.107+.197*j,.334],.026,.012,4);
    }
    s.horn(lava,[[v*.046,.465,.45,.047],[v*.28,.643,.507,.031],[v*.343,.568,.494,.018],[v*.644,.719,.321,0]],4);
    s.oval(rock,v*.316,-.218,.016,.221,.298,.264,0,0,0,0);
    s.horn(plate,[[v*.45,.589,-.01,.227],[v*.663,.76,.04,.196],[v*1.05,.966,-.058,0]],6);
    for(let j=0;j<3;j++){
      let x=v*(.322+j*.145);
      s.horn(rock,[[x,.748,-.086,.161],[x*1.23,.968,-.17,.084],[x*1.45,1.073,-.428,0]],5);
    }
  }
  // Pointed jaw, split furnace face, angular brow, jointed horn profile.
  s.oval(black,0,.937,.297,.33,.347,.326,0,.16);
  s.oval(lava,0,.866,.536,.21,.225,.086,0,0,0,0);
  s.horn(rock,[[0,.991,.536,.165],[0,1.17,.392,.141],[0,1.48,.288,0]],6);
  for(let v of sides){
    s.horn(plate,[[v*.037,.952,.626,.061],[v*.194,1.083,.536,.104],[v*.34,1.133,.25,.04]],6);
    s.oval(hot,v*.137,.984,.616,.102,.029,.039,0,0,v*.352,0);
    s.horn(rock,[[v*.216,.96,.489,.128],[v*.18,.786,.497,.105],[v*.029,.584,.532,0]],5);
    for(let j=0;j<3;j++){
      let x=v*(.035+j*.048),y=.925-j*.023;
      s.rod(black,[x,y,.624],[x*.88,y-.078,.63],.025,0,5);
      s.rod(hot,[x*.81,.719,.577],[x,.835,.621],.025,0,5);
    }
    s.horn(bone,[[v*.18,1.026,.262,.169],[v*.396,1.066,.283,.155],[v*.586,1.184,.247,.116],[v*.62,1.382,.234,.083],[v*.535,1.563,.287,.049],[v*.326,1.703,.486,0]],7);
    s.rod(0xb38554,[v*.319,1.055,.272],[v*.369,1.065,.27],.172,.171);
    if(boss){
      s.horn(bone,[[v*.287,1.093,.226,.115],[v*.664,1.224,.351,.096],[v*.947,1.212,.682,.068],[v*1.092,1.103,1.108,0]],6);
      for(let j=0;j<5;j++){
        let x=v*(.089+j*.147),h=1.74-j*.13;
        s.horn(0xbf1932,[[x,.664,-.134,.132],[x*1.19,h-.33,-.315,.126],[x*1.41,h,-.277,0]],5);
      }
    }
  }
  if(boss){
    s.rod(0x3d0e16,[0,.391,.399],[0,.391,.54],.355,.326,12);
    for(let i=0;i<14;i++){
      let a=i*TAU/14,b=a+TAU/14;
      s.rod(i%2?bone:0xd69248,[Math.sin(a)*.329,.39+Math.cos(a)*.329,.561],[Math.sin(b)*.329,.39+Math.cos(b)*.329,.562],.052,.058,5);
      s.oval(lava,Math.sin(a)*.241,.39+Math.cos(a)*.241,.566,.076,.078,.093,0,0,0,0);
    }
    s.oval(hot,0,.39,.602,.093,.145,.058);
  }
  arm.oval(0xb62912,.045,-.29,0,.212,.401,.223);
  arm.oval(plate,.026,-.194,-.022,.261,.349,.284);
  arm.oval(rock,.08,.036,0,.361,.295,.382);
  for(let j=0;j<3;j++)arm.horn(j%2?plate:rock,[[.16,.098-j*.103,.115,.19],[.362,.169-j*.12,.119,.104],[.612,.322-j*.121,-.074,0]],5);
  arm.horn(black,[[.076,-.463,0,.202],[.189,-.65,.067,.269],[.239,-.952,.152,.292],[.201,-1.151,.248,.189]],7);
  arm.oval(rock,.157,-1.136,.271,.297,.252,.271);
  arm.horn(lava,[[.202,-.493,.176,.039],[.262,-.709,.294,.033],[.371,-.845,.295,.023],[.328,-1.087,.403,0]],5);
  arm.horn(plate,[[.332,-.938,.066,.115],[.429,-.736,-.034,.109],[.497,-.446,-.223,0]],6);
  for(let j=0;j<3;j++){
    let x=.011+j*.161;
    arm.horn(bone,[[x,-1.233,.358,.094],[x+.035,-1.401,.449,.067],[x-.026,-1.575,.516,.049],[x-.146,-1.669,.554,0]],6);
  }
  leg.oval(rock,0,-.156,.081,.202,.35,.228,0,-.4);
  leg.rod(0xab2b1b,[0,-.246,.092],[0,-.426,.144],.17,.161);
  leg.horn(black,[[0,-.336,.135,.221],[0,-.524,.072,.164],[0,-.681,-.006,.157],[0,-.937,.054,.194]],6);
  leg.horn(plate,[[0,-.632,.074,.116],[0,-.401,.217,.149],[0,-.207,.33,0]],5);
  leg.oval(black,0,-.891,.086,.21,.138,.253);
  for(let j of sides)leg.rod(0xc19566,[j*.079,-.947,.171],[j*.102,-1.014,.377],.111,.058,5);
  return {body:s.build(.25),arm:arm.build(.16),leg:leg.build(.27)};
}
function flyer(big){
  let s=new Shape(168,.135),wing=new Shape(),tendril=new Shape();
  let c=big?0x612897:0x982268,t=big?0x952fc0:0xc83080,shade=0x361844;
  s.lathe(c,[[-.136,0],[-.135,.582,.436,.042],[.121,.474,.369,.028],[.286,.336,.247],[.437,0]],8);
  s.oval(0x2e133e,0,-.099,.098,.387,.318,.351);
  s.oval(lit(0xf42ab0,2.75),0,-.047,.389,.184,.192,.102);
  s.oval(lit(0xffb7ea,1.6),0,-.028,.481,.097,.141,.038);
  s.oval(0x550640,0,-.021,.526,.031,.125,.011);
  s.oval(lit(0xfb60ee,2.7),0,.282,.244,.075,.128,.034,0,-.68,0,0);
  for(let v of sides){
    s.horn(0x65216c,[[0,.217,.278,.139],[v*.238,.093,.411,.091],[v*.64,-.162,.391,0]],6);
    s.horn(shade,[[v*.234,.09,0,.146],[v*.34,.312,-.104,.074],[v*.378,.611,-.258,0]],6);
    s.oval(lit(0xff66e5,2),v*.21,-.205,.327,.073,.029,.076,0,0,.3*v,0);
  }
  const pts=[[0,0,0],[.304,.334,-.168],[.686,.515,-.251],[.96,.255,-.35],[1.12,-.277,-.371],[.764,-.108,-.223],[.659,-.259,-.141],[.34,-.187,-.105],[.254,-.307,-.054]];
  for(let j=1;j<pts.length-1;j++)wing.tri(pts[0],pts[j],pts[j+1],j%2?c:t,true);
  wing.horn(shade,[[0,0,0,.082],[.304,.334,-.168,.069],[.686,.515,-.251,.066],[.96,.255,-.35,.04],[1.12,-.277,-.371,0]],5);
  wing.rod(shade,pts[2],[.744,.73,-.29],.064,0,5);
  wing.rod(shade,pts[2],pts[6],.04,.017,5);
  wing.rod(shade,pts[1],pts[8],.031,.016,5);
  tendril.horn(t,[[0,0,0,.078],[.052,-.183,.008,.069],[0,-.33,.025,.058]],5);
  let tip=new Shape();
  tip.horn(t,[[0,0,0,.064],[-.079,-.214,.033,.046],[-.036,-.324,.052,.025],[.047,-.452,.056,0]],5);
  return {body:s.build(.19),wing:wing.build(),arm:tendril.build(),tip:tip.build()};
}
export function buildMonsters(){
  const d=demon();
  return {...wildModels(),beetle:beetle('beetle'),skitter:beetle('skitter'),spitter:beetle('spitter'),demon:d,titan:d,boss:demon(true),queen:queen(),herald:herald(),ark:ark(),wing:flyer(false),horror:flyer(true)};
}
export function poseMonster(put,libs,e,t,root,fallen=false,lod=false){
  const k=e.kind,m=libs.foes[k],phase=e.walk||0,run=e.motion||0,att=e.wind>0?1-e.wind/e.maxWind:0;
  const kick=(e.recoil||0)*4,die=fallen?1:0;
  if(nativeKinds.includes(k))return poseWild(put,m,e,t,root,att,kick,lod);
  if(k==='ark')return poseArk(put,m,e,t,root,att,kick,lod);
  if(k==='queen')return poseQueen(put,m,e,t,root,att,kick);
  if(k==='herald')return poseHerald(put,m,e,t,root,att,kick,lod);
  if(m.jaw){
    const size=k==='spitter'?1.15:k==='skitter'?.77:1;
    const b=child(root,0,(.474+.038*Math.sin(phase*2)*run)*size,0,0,-att*.25+kick*.18,.065*run*Math.sin(phase),size);
    put(m.body,b);
    for(const v of sides){
      put(m.jaw,child(b,.194*v,-.012,.625,v*(att*.77+.073*Math.sin(t*7)-kick*.28),0,0,v,1,1));
      for(let j=-1;j<=1;j++){
        let gait=phase*2.3+Math.PI*(j+v*.5);
        put(m.leg,child(b,v*.287,-.023,.287*j,-v*(j*.69+.298*run*Math.sin(gait)),0,v*(.365*Math.max(0,Math.cos(gait))*run+die*.92),v,1,1));
      }
    }
  }else if(m.wing){
    let b=child(root,0,.064*Math.sin(t*5),0,0,att*-.28+kick*.16,Math.cos(t*4)*.088,k==='horror'?1.47:1);
    put(m.body,b);
    for(let v of sides)put(m.wing,child(b,v*.338,.017,-.02,-v*.189,0,v*(Math.sin(t*9+e.id)*.49+.12),v,1,1));
    let count=lod?3:6;
    for(let i=0;i<count;i++){
      let a=TAU*i/count,bend=Math.sin(t*3.2+i),n=lod?2:3;
      let p=child(b,Math.cos(a)*.191,-.231,Math.sin(a)*.184,0,.25+.23*Math.sin(a)-kick*.84,Math.cos(a)*.511+.24*bend);
      for(let j=0;j<n;j++){
        put(m.arm,p);
        p=child(p,0,-.308,.019,0,Math.sin(t*3-j+i)*.335,Math.cos(t*4-j+i)*.471,.948);
      }
      put(m.tip,p);
    }
  }else{
    let size=k==='boss'?1.86:k==='titan'?1.226:.877;
    let waist=child(root,0,(1.292+.027*Math.sin(t*3+e.id)+.073*Math.abs(Math.sin(phase))*run-att*.151)*size,0,0,0,0,size);
    let b=child(waist,0,0,0,.11*Math.sin(phase)*run,.171+Math.cos(t*3+e.id)*.027+kick*.322-att*.29,.035*Math.sin(phase));
    put(m.body,b);
    for(const v of sides){
      put(m.arm,child(b,.674*v,.548,0,-v*.145,v*Math.sin(phase)*run*.492-att*1.93-kick*.689,v*(.102+.023*Math.sin(t*3+e.id)+att*.53),v,1,1));
      put(m.leg,child(waist,.266*v,-.273,0,v*.119,-v*Math.sin(phase)*run*.464,v*.146));
    }
  }
}
