import {Vector3} from 'three';
import {Shape,lit,tint,matrix} from './geometry.js';
import {skins} from './wardrobe.js';
import {headgear,loadout} from './regalia.js';

const sides=[-1,1],bronze=0xc28a4b,brass=0xf5c678,boot=0x302b2b,sole=0x171d24;
const plated=new Set(['ash','deep','cosmos','bronze','tesla','frost','skull','swarm','fiend','abyss','dawn']);
// The hands follow the grip and fore-end of the same rifle in both stances.
export const restGun=matrix(-.192,.204,.402,1.19,.585,-.18,.845);
const aimGun=matrix(-.225,.363,.402,0,-.039,.02);
function arms(id,rest){
  const [coat,pants,cap,scarf]=skins[id].palette;
  const s=new Shape(509,.04),steel=plated.has(id),trim=steel?cap:boot;
  const glove=id==='cosmos'?0xeae3cf:id==='hazard'?0x254344:0x3a2924;
  const grip=rest?restGun:aimGun;
  for(const v of sides){
    const a=new Vector3(v*.362,.403,.051);
    const b=rest?new Vector3(v*.438,-.01,v===1?.23:.057):new Vector3(v*.392,.105,v===1?.301:.136);
    const c=(v>0?new Vector3(.055,-.078,.547):new Vector3(-.026,-.103,.048)).applyMatrix4(grip);
    const section=(p,q,col,u,w,r0,r1=r0)=>s.rod(col,p.clone().lerp(q,u).toArray(),p.clone().lerp(q,w).toArray(),r0,r1,8);
    s.oval(coat,...a.toArray(),.152,.161,.155);
    section(a,b,coat,.01,1,.145,.119);
    section(a,b,tint(coat,.82),.61,.74,.138,.145);
    section(a,b,coat,.73,.82,.144,.119);
    s.oval(coat,...b.toArray(),.128,.129,.129);
    section(b,c,coat,0,.88,.125,.097);
    section(b,c,trim,.71,.94,.122,.109);
    section(b,c,steel?scarf:bronze,.723,.783,.124,.123);
    section(b,c,tint(coat,.77),.2,.43,.139,.113);
    section(b,c,coat,.35,.54,.131,.108);
    if(steel){
      section(b,c,cap,.23,.69,.148,.124);
      section(b,c,pants,.234,.324,.153,.149);
      section(b,c,scarf,.32,.36,.15,.142);
    }
    s.oval(glove,...c.toArray(),.098,.092,.113);
    for(let j=0;j<3;j++){
      const f=new Vector3(v===1?.011:-.063,v===1?-.117:-.068-j*.034,v===1?.495+j*.047:.087).applyMatrix4(grip);
      s.oval(tint(glove,1.43),...f.toArray(),v===1?.086:.045,v===1?.034:.019,v===1?.026:.053,rest?1.19:0,rest?.59:0,0,0);
    }
    if(id==='medic'){
      section(a,b,0xeee3ce,.075,.555,.155,.149);
      const m=a.clone().lerp(b,.31);
      s.box(0xc82320,m.x+v*.147,m.y,m.z,.021,.039,.131,0,.365);
      s.box(0xc82320,m.x+v*.148,m.y,m.z,.021,.132,.039,0,.365);
    }
    if(['cosmos','torch','hazard','sailor','pilot','tanker'].includes(id)){
      section(a,b,id==='hazard'?pants:scarf,.28,.44,.15,.147);
      section(a,b,id==='torch'?0xfce588:0xffeac1,.485,.514,.143,.14);
    }
  }
  return s.build(.17);
}
export function restArms(m,id){return m.cradle??=arms(id,true)}
function coat(s,id){
  const [fabric,pants,cap,cloth]=skins[id].palette;
  const belt=id==='field'||id==='pilot'||id==='officer'?0x583623:0x342c30;
  const formal=id==='dawn'||id==='officer'||id==='sailor';
  const trim=formal?brass:plated.has(id)?cap:bronze;
  // The hem flares past the belt, keeping the waist readable from above.
  s.lathe(fabric,[[-.215,0],[-.206,.35,.235],[-.161,.346,.23],[.032,.286,.19],[.149,.3,.191],[.33,.36,.212,.023],[.477,.35,.205,.048],[.56,.197,.161,.046],[.568,0]],14);
  s.lathe(tint(fabric,.6),[[-.199,.349,.236],[-.174,.349,.234]],14);
  s.lathe(belt,[[-.044,.329,.215],[.049,.318,.211],[.066,.308,.21]],12);
  s.box(bronze,0,.015,.215,.131,.093,.021);
  s.box(tint(bronze,.62),0,.014,.229,.102,.072,.014);
  s.star(brass,0,.015,.24,.034);
  s.box(tint(fabric,.53),0,.272,.232,.02,.342,.017,0,.135);
  for(let i=0;i<4;i++){
    const y=.119+i*.084;
    for(const v of formal?sides:[0])s.rod(trim,[v*.081,y,.213+i*.009],[v*.081,y,.229+i*.009],.016,.018);
  }
  for(const v of sides){
    const x=v*.195;
    s.box(belt,x,.303,.193,.071,.5,.048,v*.265,.101,-v*.168);
    s.box(bronze,x,.322,.221,.081,.067,.028,v*.265,.101,-v*.168);
    s.box(belt,x,.322,.234,.056,.032,.02,v*.265,.101,-v*.168);
    s.box(belt,x,.292,-.168,.075,.49,.057,-v*.182,-.034,-v*.118);
    s.rod(fabric,[v*.222,.423,.021],[v*.376,.393,.052],.139,.145);
    s.box(formal?0x94241f:tint(fabric,.7),v*.32,.527,.047,.112,.049,.241,0,.031,-v*.317);
    s.box(formal?brass:cloth,v*.34,.539,.125,.099,.042,.076,0,.035,-v*.317);
    s.oval(brass,v*.311,.554,.006,.021,.011,.021,0,0,0,0);
    for(let k=0;k<2;k++){
      const x=.156+k*.114,z=.191-k*.069,ang=v*(.43+.36*k);
      s.box(belt,v*x,.007,z,.121,.172,.103,ang);
      s.box(tint(belt,1.75),v*x,.044,z+.012,.128,.101,.111,ang,.087);
      s.box(belt,v*(x+.028),.008,z+.062,.037,.09,.018,ang,.084);
      s.oval(trim,v*(x+.037),.022,z+.073,.014,.014,.012,0,0,0,0);
    }
    if(plated.has(id)){
      s.box(tint(pants,.75),.096*v,.288,.212,.177,.348,.066,.29*v,.07,.071*v);
      s.box(cap,.101*v,.313,.248,.155,.255,.037,.29*v,.073,.071*v);
      s.box(cloth,.114*v,.291,.27,.021,.162,.014,.29*v,.07,.071*v);
    }
  }
  // Shaped neck wrap with contrasting rolled edges and an offset knot.
  s.lathe(tint(cloth,.74),[[.464,.25,.229,.064],[.525,.279,.244,.055],[.633,.204,.213,.065],[.648,0]],12);
  s.oval(cloth,0,.56,.03,.307,.098,.28,.02,.12,.138);
  s.oval(tint(cloth,1.17),.024,.554,.21,.247,.067,.126,.03,.29,-.214);
  s.oval(cloth,.219,.508,-.113,.106,.103,.14,.13,0,-.18,0);
}
function legs(thigh,shin,id){
  const [fabric,pants,cap,cloth]=skins[id].palette;
  const armored=plated.has(id),leather=id==='cosmos'?0x9b958c:boot;
  const shinPlate=armored?cap:id==='hazard'?0x355350:id==='snow'?0xc7d8d9:tint(pants,.61);
  thigh.lathe(pants,[[-.44,.108,.111,.027],[-.35,.131,.142,.024],[-.3,.16,.172,.019],[-.276,.141,.158,.017],[-.244,.161,.175,.016],[-.143,.166,.182,.007],[0,.148,.137],[.04,0]],10);
  thigh.lathe(leather,[[-.433,.138,.141,.028],[-.366,.152,.156,.026],[-.351,.146,.146,.025]],10);
  thigh.lathe(armored?cloth:tint(pants,1.18),[[-.367,.153,.156,.026],[-.354,.149,.151,.025]],10);
  shin.lathe(leather,[[-.4,.106,.113,-.008],[-.305,.095,.093,-.017],[-.146,.124,.119],[-.07,.137,.133],[.021,.124,.129],[.051,0]],9);
  shin.rod(sole,[0,-.089,.004],[0,-.148,0],.142,.139,9);
  shin.rod(armored?cloth:tint(leather,1.67),[0,-.121,.003],[0,-.148,0],.143,.141,9);
  shin.oval(shinPlate,0,-.009,.104,.113,.105,.055,0,.19);
  shin.box(armored?cloth:tint(fabric,1.07),0,-.006,.157,.079,.024,.011,0,.173);
  shin.box(shinPlate,0,-.218,.099,.131,.166,.048,0,.13);
  for(let j=0;j<2;j++)shin.box(tint(leather,1.25),0,-.19-j*.046,.129-j*.008,.105,.018,.015);
  shin.rod(tint(leather,1.47),[0,-.292,-.014],[0,-.337,-.012],.114,.119,9);
  shin.lathe(leather,[[-.451,.125,.192,.069],[-.396,.126,.188,.068],[-.35,.117,.154,.047],[-.312,.105,.124,.004],[-.28,.101,.102,-.004]],12);
  shin.lathe(sole,[[-.482,0,0,.069],[-.481,.124,.181,.069],[-.461,.131,.196,.069],[-.424,.13,.195,.069],[-.417,.122,.186,.069]],12);
  shin.oval(armored?shinPlate:tint(leather,1.52),0,-.383,.16,.12,.058,.104,0,.22);
  for(let i=0;i<3;i++)shin.box(armored?cloth:tint(leather,1.99),0,-.302-i*.023,.101+i*.033,.133,.014,.02,0,.285);
}
function ribbon(s,id){
  const c=skins[id].palette[3];
  s.face([-.1,.018,0],[.021,.033,0],[.011,.037,-.32],[-.096,.005,-.323],c,true);
  s.face([.021,.033,0],[.105,.008,0],[.108,.017,-.334],[.011,.037,-.32],tint(c,.71),true);
  s.face([-.086,.024,0],[-.076,.026,0],[-.075,.014,-.314],[-.086,.014,-.314],tint(c,1.46),true);
}
export function buildHero(id){
  if(!Object.prototype.hasOwnProperty.call(skins,id))id='field';
  const s=new Shape(277,.045),head=new Shape(682,.053),thigh=new Shape(),shin=new Shape(),scarf=new Shape(),charm=new Shape();
  coat(s,id);
  legs(thigh,shin,id);
  ribbon(scarf,id);
  headgear(head,id,skins[id].palette);
  loadout(s,charm,id,skins[id].palette);
  const m={body:s.build(.24),head:head.build(.14),arms:arms(id,false),thigh:thigh.build(.14),shin:shin.build(.21),scarf:scarf.build()};
  if(charm.points.length)m.charm=charm.build();
  return m;
}
