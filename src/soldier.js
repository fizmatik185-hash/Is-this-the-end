import {Shape,child} from './geometry.js';
import {buildWeapon,drawGun} from './arms.js';
import {delta} from './field.js';
import {fit,palette} from './uniforms.js';
import {buildHero,restArms,restGun} from './tailor.js';
const sides=[-1,1];
const belt=0x583925,leather=0x2b2722,boots=0x242329,brass=0xc18640;
export function buildSoldier(hero,style=hero?'field':'base') {
  if(hero)return buildHero(style);
  const [tunic,pants,helm]=palette(style);
  const red=0xd62219;
  const s=new Shape(32),thigh=new Shape(),shin=new Shape(),scarf=new Shape();
  // Local waist, padded uniform, rolled hem, straps.
  s.lathe(tunic,[[-.2,0],[-.18,.324,.207],[-.03,.275,.171],[.275,.37,.226,.018],[.46,.342,.205,.047],[.55,.21,.17,.049],[.55,0]],10);
  s.lathe(belt,[[-.03,.315,.206],[.062,.318,.206]],10);
  s.box(brass,0,.016,.205,.121,.084,.022);
  s.star(0xffda70,0,.016,.22,.032);
  s.box(0x4b4128,0,.27,.23,.026,.37,.019,0,.096);
  for(let i=0;i<3;i++)s.oval(brass,0,.15+.092*i,.248,.018,.018,.012,0,0,0,0);
  for(let v of sides){
    s.box(belt,v*.22,.326,.186,.076,.53,.041,v*.22,.058,-v*.094);
    s.box(brass,v*.22,.4,.212,.085,.072,.025);
    s.box(belt,v*.22,.4,.226,.055,.04,.013);
    for(let k=0;k<2;k++){
      let x=.148+k*.12,z=.192-k*.072;
      s.box(0x593b21,v*x,.023,z,.123,.173,.098,.41*v);
      s.box(0x885532,v*x,.061,z+.022,.135,.086,.108,.41*v,.09);
      s.oval(brass,v*(x+.029),.042,z+.075,.014,.015,.011,0,0,0,0);
    }
    s.oval(tunic,v*.336,.366,.073,.156,.187,.158,0,0,0,0);
    const l=[v*.36,.12,v===1?.32:.136];
    s.rod(tunic,[v*.342,.383,.03],l,.15,.129);
    const end=v===1?[-.137,.289,.86]:[-.24,.295,.42];
    s.rod(tunic,l,end,.128,.092);
    s.oval(0xa78151,...end,.095,.1,.118,0,0,0,0);
    s.box(0x695b32,v*.32,.503,.046,.114,.044,.213,0,0,-v*.225);
    s.box(red,v*.32,.516,.108,.107,.039,.057,0,0,-v*.225);
  }
  // Backpack, side buckles and round rolled greatcoat.
  s.box(0x625136,0,.23,-.229,.485,.442,.237);
  s.box(0x826f43,0,.284,-.318,.485,.25,.093,0,.064);
  s.box(0x554125,0,.394,-.22,.498,.086,.201);
  s.rod(0x94865c,[-.335,.465,-.212],[.335,.465,-.212],.113,.113,10);
  for(const v of sides){
    s.rod(belt,[v*.15,.465,-.212],[v*.195,.465,-.212],.12,.12,10);
    s.rod(0x84602a,[v*.33,.465,-.212],[v*.342,.465,-.212],.078,.081);
    s.box(belt,v*.167,.236,-.365,.048,.398,.022);
    s.box(brass,v*.167,.191,-.383,.065,.086,.015);
  }
  // Cowl and gas mask.
  s.rod(0x4d5136,[0,.49,.04],[0,.639,.056],.256,.214,10);
  s.oval(0x5b6446,0,.58,.031,.293,.094,.282,0,.075,.076);
  s.oval(0xba8353,0,.766,.091,.23,.258,.225,0,0,0,0);
  s.box(0x513426,0,.755,.269,.205,.05,.038);
  s.oval(0xd09265,0,.71,.29,.05,.052,.043,0,0,0,0);
  if(style==='medic'){
    for(const v of sides){
      s.oval(0x613525,v*.169,.716,.075,.082,.154,.164,.23*v,0,0,0);
      s.oval(0x382821,v*.075,.767,.301,.021,.026,.013,0,0,0,0);
    }
    for(let j=0;j<6;j++)s.oval(0x6c3920,.177+.034*(j%2),.774-.058*j,-.092-.052*j,.073,.084,.098,0,.74,.13,0);
    s.box(0xaa4028,0,.659,.282,.078,.018,.018);
  }else s.box(belt,0,.645,.271,.115,.027,.034);
  // Steel helmet.
  s.lathe(helm,[[.828,0],[.832,.283,.303,.076],[.905,.261,.27,.073],[1.037,.211,.214,.067],[1.106,.112,.114,.067],[1.12,0]],10);
  s.lathe(0x383c29,[[.809,.283,.306,.081],[.842,.293,.31,.083],[.854,.265,.283,.079]],12);
  s.star(0xf32916,0,.93,.35,.087,0,-.27);
  for(let v of sides)s.oval(0x3a3623,v*.255,.9,.073,.018,.019,.019,0,0,0,0);
  fit(s,style);
  thigh.rod(pants,[0,0,0],[0,-.432,.02],.151,.14,8);
  thigh.oval(pants,0,-.27,.019,.165,.226,.193,0,0,0,0);
  thigh.rod(0x5f512e,[0,-.38,.017],[0,-.456,.027],.141,.119,7);
  shin.rod(boots,[0,0,0],[0,-.406,-.014],.124,.091);
  shin.rod(0x42362a,[0,-.058,0],[0,-.125,0],.14,.13);
  shin.box(leather,0,-.382,.062,.22,.143,.34,0,.066);
  shin.box(0x171619,0,-.455,.059,.235,.055,.368);
  shin.oval(boots,0,-.368,.162,.119,.074,.111,0,0,0,0);
  scarf.face([-.119,.018,0],[.09,.045,0],[.078,.02,-.294],[-.059,-.028,-.271],0xff2c17,true);
  scarf.tri([-.119,.018,0],[-.059,-.028,-.271],[-.154,.043,-.32],red,true);
  return {body:s.build(.29),thigh:thigh.build(.18),shin:shin.build(.23),scarf:scarf.build()};
}
export function poseSoldier(put,libs,a,t,root,hero=false,fallen=false){
  let m=hero?libs.hero:libs.soldier;
  const style=hero?a.skin:a.role;
  if(style&&style!=='field'){
    const key=(hero?'hero-':'unit-')+style;
    m=libs[key]??=buildSoldier(hero,style);
  }
  if(hero&&style&&style!=='field')libs.touchSuit?.(style);
  const jump=a.h>.04,stance=fallen?0:a.motion||0,phase=a.walk||0;
  let stride=Math.sin(phase)*stance,rec=(a.recoil||0)*7;
  let dy=fallen?0:.03*Math.abs(Math.sin(phase))*stance+Math.sin(4*t+a.id)*.006;
  const waist=child(root,0,.951+dy,0);
  const upper=child(waist,0,0,0,.044*stride,.061+.039*stance-rec*.055+(a.pitch||0)*.76,-.03*stride);
  put(m.body,upper);
  const rest=hero&&a.rest;
  if(hero){
    const angle=rest?.086*Math.sin(t*1.39)-.154:-.033*stride;
    const pivot=child(upper,0,.624,.052,angle,rest?-.106+.025*Math.cos(t*1.72):0);
    put(m.head,child(pivot,0,-.624,-.052));
    put(rest?restArms(m,style||'field'):m.arms,upper);
    if(m.charm){
      if(style==='tesla')put(m.charm,child(upper,0,1.107,-.32,0,t*11,0,1,.98+.49*Math.sin(t*17),1));
      else if(style==='bronze')put(m.charm,child(upper,0,.196,-.469,0,0,t*.63));
      else put(m.charm,child(upper,0,.837,-.354,0,0,t*.16));
    }
  }
  // Resolve the stride into forward and sideways motion. Folding the hips by
  // 180 degrees when aiming past a right angle swapped the legs in one frame.
  const travel=delta(a.a,a.dir??a.a),twist=.33*Math.sin(travel*2)*stance;
  const forward=Math.cos(travel-twist),side=Math.sin(travel-twist);
  const leg=child(waist,0,-.039,0,twist);
  for(let v of sides){
    const step=v*stride;
    const hip=child(leg,v*(rest?.181:.157),0,rest?v*.062:0,rest?v*.182:0,
      fallen?v*.13:jump?-.58+v*.52:-.17+step*.66*forward,v*.087-(jump?0:step*.35*side));
    const knee=child(hip,0,-.43,.02,0,fallen?.07:jump?.86:.19+Math.max(0,Math.cos(phase)*v)*stance*1.05,-v*.065);
    put(m.thigh,hip);put(m.shin,knee);
  }
  const gun=rest?upper.clone().multiply(restGun):child(upper,-.225,.363,.402-rec*.06,0,-.039-rec*.065+(a.pitch||0)*.24,.02,hero?1:.94);
  const weapon=hero&&a.form==='rifle'&&style&&style!=='field'?
    (m.rifle??=buildWeapon('rifle',style)):libs.guns[hero?a.form:a.role==='gunner'?'dp':'ally'];
  drawGun(put,weapon,gun,rec*(a.form==='bite'?.41:.126)+.07*Math.sin(t*4)+(a.biting||0)*2.39,t,hero&&!a.studio?libs.grafts:null);
  if(hero&&libs.flow)put(libs.flow(style||'field',t,rest,stance),upper);
  else if(hero){
    // Rigid links for interchange formats without runtime mesh deformation.
    // Each link takes its angle from the wind rather than inheriting all
    // previous rotations. This keeps the free end below the helmet in gusts.
    let x=.118,y=.595,z=-.192;
    for(let j=0;j<6;j++){
      const w=t*5.71-j*.992;
      const yaw=(rest?.612:.27)+.174*Math.sin(t*1.7)+.245*Math.sin(w*.751)-.13*stance;
      const pitch=(rest?-.164:0)+(j===0?.246:-.246+.11*stance)+.26*Math.cos(w);
      const rise=.293*Math.sin(pitch),length=.269*Math.cos(pitch);
      const r=child(upper,x,y,z,yaw,pitch,.413+.376*Math.sin(w),1.57-.095*j,1,1.085);
      put(m.scarf,r);
      x-=length*Math.sin(yaw);y+=rise;z-=length*Math.cos(yaw);
    }
  }
}
