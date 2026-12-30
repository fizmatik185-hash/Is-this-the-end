// Hinged chitin, root tendrils and crystal cutters. All nine characters use
// the same animated parts in the field, in the dossier and in the GLB export.
import {Shape,child,lit} from './geometry.js';
import {TAU} from './field.js';
const dark=0x161725,root=0x421e3c,ivory=0xfce5b6,navy=0x173559,steel=0x44516a,
  amber=lit(0xffb222,2.1),mint=lit(0xbbff36,1.87),aqua=lit(0x63faff,2.15),white=0xe3ffff;
const sides=[-1,1];
const finish=(body,parts)=>Object.fromEntries(Object.entries({body,...parts}).map(([k,g])=>[k,g.build(.21)]));
function leaf(s,c,back,len,w,arc){
  const b=[0,0,0],t=[0,len,arc*.25],mid=[0,len*.49,arc],a=[-w,len*.41,arc*.58],v=[w,len*.52,arc*.39];
  s.tri(b,mid,a,c,true).tri(a,mid,t,back,true).tri(b,v,mid,back,true).tri(v,t,mid,c,true);
  s.horn(back,[[0,0,0,w*.13],[0,len*.47,arc,w*.08],[0,len,arc*.25,0]],4);
}
function eyes(s,y,z,x,v,size=.1){
  for(const i of sides){
    s.oval(dark,x*i,y,z,size*1.62,size*1.38,size*.89,0,0,i*.22,0);
    s.oval(v,x*i,y,z+size*.69,size*1.2,size*.67,size*.59,0,0,i*.22,0);
    s.oval(dark,x*i,y,z+size*1.2,size*.23,size*.57,size*.13,0,0,0,0);
  }
}
function foot(c,tip){
  const a=new Shape();
  a.horn(c,[[0,0,0,.111],[.33,.14,0,.103],[.5,-.09,.02,.061],[.57,-.46,.1,.021]],5);
  a.oval(tip,.33,.16,0,.1,.09,.091,0,0,0,0);
  a.rod(tip,[.55,-.4,.09],[.56,-.47,.22],.047,0,4);
  return a;
}
function stalker(){
  const b=new Shape(),arm=new Shape(),fan=new Shape();
  b.oval(0x274236,0,0,-.16,.29,.28,.53,0,-.4);
  b.horn(0x538530,[[0,0,.08,.23],[0,.43,.21,.16],[0,.67,.13,.111]],6);
  b.lathe(0x8cbe41,[[.45,.03,.04,.32],[.67,.398,.244,.231],[.793,.31,.18,.18],[.86,0,.01,.11]],5);
  eyes(b,.697,.391,.204,amber,.112);
  for(const v of sides){
    b.horn(0x35662f,[[v*.12,.73,.224,.054],[v*.25,1.01,.19,.031],[v*.45,1.16,.12,0]],5);
    b.rod(ivory,[.11*v,.624,.42],[.028*v,.451,.493],.062,0,4);
  }
  arm.horn(0x405b29,[[0,0,0,.12],[.224,.29,.233,.121],[.239,.378,.349,.082]],6);
  arm.horn(0xc8e65d,[[.232,.414,.324,.065],[.32,.18,.59,.14],[.246,-.158,.755,.067],[.066,-.348,.71,0]],5);
  for(let j=0;j<3;j++)arm.rod(ivory,[.275,.19-j*.113,.586+j*.049],[.17,.119-j*.108,.477+j*.041],.047,0,4);
  leaf(fan,0x739e36,0xb4d84b,1.052,.301,.287);
  return finish(b,{arm,fan,leg:foot(0x203a34,0xbade50)});
}
function spore(){
  const b=new Shape(),pod=new Shape(),snout=new Shape();
  b.oval(root,0,.024,-.084,.495,.431,.612);
  b.oval(0x8e362f,0,-.047,.361,.395,.284,.326);
  eyes(b,.033,.62,.167,mint,.086);
  pod.lathe(0xe96636,[[-.113,0],[0,.224],[.204,.257],[.31,.142],[.343,.11],[.225,0]],7);
  pod.rod(mint,[0,.285,0],[0,.35,0],.102,.094,7);
  for(let j=0;j<4;j++)pod.oval(0xffc752,Math.cos(j*1.57)*.177,.223,Math.sin(j*1.57)*.17,.054,.067,.053,0,0,0,0);
  snout.rod(0x53253a,[0,0,0],[0,.06,.34],.19,.186);
  snout.rod(ivory,[0,.06,.31],[0,.066,.418],.205,.19);
  snout.rod(dark,[0,.066,.415],[0,.066,.433],.145,.16);
  snout.rod(mint,[0,.066,.43],[0,.066,.447],.086,.095);
  return finish(b,{pod,snout,leg:foot(0x612940,0xfc9b39)});
}
function flower(big){
  const b=new Shape(),petal=new Shape(),arm=new Shape(),mouth=new Shape();
  const bud=big?0xe13f67:0x7eb12d;
  b.lathe(0x275443,[[-.38,.09],[-.22,.36],[.04,.283,.32],[.39,.174,.151,.03],[.63,.242,.22,.09],[.78,.066,.09,.112]],8);
  for(let j=0;j<7;j++){
    const a=j*TAU/7,x=Math.cos(a),z=Math.sin(a);
    b.horn(j%2?0x53973e:0x49702e,[[x*.29,-.24,z*.31,.06],[x*.181,.226,z*.18,.056],[x*.183,.554,.061+z*.182,.027]],5);
    b.oval(mint,x*.25,-.02,z*.29,.045,.081,.054,0,0,0,0);
  }
  mouth.oval(root,0,0,0,.32,.32,.29);
  mouth.oval(mint,0,.1,.166,.214,.227,.19);
  mouth.oval(dark,0,.148,.33,.047,.149,.042);
  for(let j=0;j<9;j++){
    const a=j*TAU/9,x=Math.cos(a),z=Math.sin(a);
    mouth.horn(ivory,[[x*.246,.101+z*.22,.119,.061],[x*.279,.115+z*.267,.293,.043],[x*.189,.105+z*.206,.391,0]],4);
  }
  leaf(petal,bud,big?0xff9561:0xd3f54b,.794,.227,.19);
  arm.horn(big?0x672742:0x345734,[[0,0,0,.125],[.294,.045,-.083,.134],[.55,-.178,.022,.088],[.76,-.338,.204,.048],[.89,-.294,.487,0]],6);
  arm.rod(bud,[.451,-.102,0],[.59,.156,-.04],.103,0,5);
  return finish(b,{petal,mouth,arm});
}
function burrow(){
  const b=new Shape(),tail=new Shape(),jaw=new Shape();
  b.oval(navy,0,0,0,.33,.32,.738);
  b.horn(0x53b9ce,[[0,0,.368,.32],[0,.068,.668,.206],[0,.103,.989,0]],6);
  b.horn(0x9ef9fa,[[0,.104,-.24,.254],[0,.43,-.334,.133],[0,.854,-.643,0]],4);
  eyes(b,.11,.531,.201,amber,.079);
  for(const v of sides){
    b.tri([v*.171,.072,.15],[v*.824,-.062,-.343],[v*.232,-.048,-.38],0x91f1fc,true);
    for(let j=0;j<4;j++)b.rod(aqua,[v*.289,.071,.24-j*.142],[v*.334,-.098,.146-j*.142],.029,.016,4);
    for(let j=0;j<4;j++)b.rod(ivory,[v*(.19-j*.028),-.079,.426+j*.119],[v*(.166-j*.028),-.24,.47+j*.125],.056,0,4);
  }
  jaw.oval(0x95def0,0,0,.224,.248,.098,.374);
  jaw.oval(0x82243d,0,.047,.24,.194,.071,.282);
  tail.horn(0x187f9a,[[0,0,0,.22],[0,.065,-.454,.155],[0,.21,-.764,.06]],6);
  tail.tri([0,.107,-.384],[0,.564,-.97],[0,.04,-.817],0x75d4fc,true);
  tail.tri([0,.217,-.542],[0,.098,-.84],[0,-.31,-.93],white,true);
  return finish(b,{jaw,tail});
}
function kite(){
  const b=new Shape(),wing=new Shape(),dart=new Shape();
  b.lathe(navy,[[-.3,0],[-.141,.233,.419],[.096,.28,.521],[.23,0]],6);
  b.horn(0xcafcff,[[0,0,.18,.19],[0,.013,.41,.132],[0,-.15,.78,0]],5);
  for(let j=0;j<3;j++)b.rod(0x65c1f6,[(j-1)*.136,.021,-.28],[(j-1)*.35,.19,-1.16+Math.abs(j-1)*.31],.112,0,4);
  eyes(b,.05,.381,.157,aqua,.096);
  for(let j=0;j<4;j++){
    const x=.21+j*.27;
    wing.horn(j%2?0x6ac5ff:white,[[x-.25,.07,-.212,.12],[x,.216,.134,.166],[x+.393,.29,-.691+j*.136,0]],4);
  }
  wing.rod(navy,[0,0,.096],[1.22,.29,.163],.088,.021,5);
  dart.rod(aqua,[0,0,-.184],[0,0,.69],.099,0,5);
  return finish(b,{wing,dart});
}
function plated(siege){
  const b=new Shape(),plate=new Shape(),leg=new Shape(),jaw=new Shape(),hot=siege?amber:aqua;
  const c=siege?0x93352d:0x536baa,light=siege?0xe06436:0x97c3ef;
  b.oval(dark,0,.012,-.039,.676,.497,.866);
  b.oval(siege?0xb74521:0x224885,0,.011,.447,.53,.445,.483);
  b.oval(hot,0,.071,.77,.269,.304,.226);
  b.oval(dark,0,.114,.944,.063,.17,.054);
  b.rod(steel,[0,-.29,-.413],[0,-.297,-.974],.209,.176);
  for(let j=0;j<4;j++){
    const z=.427-j*.34;
    plate.oval(j%2?light:c,.19,.03,z,.36,.249,.339,0,.25,-.58,0);
    plate.horn(siege?steel:white,[[.18,.112,z,.167],[.298,.364,z-.071,.085],[.356,.49,z-.27,0]],5);
    plate.rod(hot,[.379,.05,z],[.458,-.172,z+.043],.051,.034,4);
  }
  if(siege){
    plate.box(0x4d3937,.294,-.095,.527,.47,.72,.318,-.21,.19);
    plate.box(0xb74021,.306,-.062,.667,.396,.59,.088,-.21,.19);
    for(let j=0;j<3;j++)plate.box(steel,.311,-.26+j*.19,.738,.43,.058,.076,-.21,.09);
  }
  jaw.horn(siege?0xf0c17f:0xb5e9ff,[[0,0,0,.17],[.16,.045,.292,.156],[.14,.291,.467,.106],[-.12,.551,.513,0]],6);
  jaw.oval(c,.031,.03,.03,.191,.21,.201);
  leg.horn(steel,[[0,0,0,.22],[.227,-.21,.09,.19],[.18,-.443,-.086,.111],[.175,-.64,.061,.168]],6);
  leg.box(dark,.174,-.611,.07,.34,.186,.41);
  for(let v of sides)leg.rod(ivory,[.185+v*.075,-.61,.153],[.185+v*.081,-.686,.388],.083,0,4);
  return finish(b,{plate,leg,jaw});
}
function breaker(){
  const b=new Shape(),arm=new Shape(),leg=new Shape(),crown=new Shape();
  b.lathe(navy,[[-.42,.3],[-.1,.659,.463],[.45,.96,.531],[.82,.73,.49],[.97,.276],[1.03,0]],8);
  for(const v of sides){
    for(let j=0;j<3;j++){
      b.box(j%2?0x289fbd:0x4c77ad,v*(.271+j*.065),-.136+.184*j,.431,.512,.141,.195,v*.17,-.22,v*.32);
    }
    b.horn(white,[[.23*v,.71,.342,.142],[.424*v,.87,.58,.124],[.46*v,1.351,.834,0]],5);
  }
  b.oval(0x245d90,0,.77,.377,.446,.494,.374);
  eyes(b,.845,.671,.177,aqua,.113);
  b.rod(aqua,[0,.28,.47],[0,-.245,.661],.166,0,5);
  arm.horn(0x38577d,[[0,0,0,.323],[.28,-.266,.038,.298],[.247,-.78,.255,.312],[.238,-1.08,.22,.283]],7);
  arm.oval(0xa2ecff,.237,-.926,.322,.445,.519,.49,0,0,0,0);
  for(let j=0;j<4;j++){
    arm.rod(j%2?white:0x65cff9,[.173,-.761,.319-j*.14],[.788-j*.05,-1.29,.834-j*.34],.165,0,4);
  }
  arm.rod(aqua,[.32,-.44,.209],[.603,-.283,.504],.117,0,5);
  leg.horn(navy,[[0,0,0,.275],[0,-.423,.232,.254],[.039,-.857,.173,.22]],6);
  leg.oval(0x3281a7,0,-.827,.192,.283,.241,.428,0,0,0,0);
  for(let j=-1;j<2;j++)leg.rod(white,[j*.126,-.856,.393],[j*.181,-1.026,.653],.1,0,4);
  crown.rod(0x4ab3df,[0,0,0],[0,.949,-.159],.251,.103,5);
  crown.rod(aqua,[0,.913,-.143],[0,1.337,-.31],.117,0,5);
  return finish(b,{arm,leg,crown});
}
export function wildModels(){
  return {stalker:stalker(),spore:spore(),vine:flower(false),burrow:burrow(),kite:kite(),ram:plated(false),
    bastion:plated(true),matron:flower(true),breaker:breaker()};
}
export function poseWild(put,m,e,t,root,wind,kick,lod){
  const k=e.kind,w=e.plan?1-e.plan.t/e.plan.span:wind;
  const foot=e.walk||0,moving=e.motion||0,sway=Math.sin(t*3.7+(e.id||0));
  const gait=Math.sin(foot)*moving;
  if(k==='stalker'||k==='spore'){
    const b=child(root,0,.485+.052*sway+.055*Math.abs(gait)-w*.11,0,0,-.19*w+kick*.194,gait*.05);
    put(m.body,b);
    for(const v of sides){
      for(let i=-1;i<=1;i++){
        const step=Math.sin(foot*1.612+i*Math.PI+v*1.54)*moving;
        put(m.leg,child(b,.23*v,0,i*.268,-v*(i*.618+.37*step),0,v*.19*Math.max(0,step),v,1,1));
      }
      if(m.arm){
        put(m.arm,child(b,v*.14,.34,.278,.22*v,-.38-w*1.12+kick*.86,v*(.33+w*.32),v,1,1));
        put(m.fan,child(b,v*.1,.12,-.212,v*.45,-1.19+w*.53,-v*(.37+w*.66+sway*.12),v,1,1));
      }else for(let j=-1;j<=1;j++)put(m.pod,child(b,.213*v,.287,j*.281-.19,0,j*.51,-.51*v,.824+w*.52+.083*sway));
    }
    if(m.snout)put(m.snout,child(b,0,-.021,.488,0,-w*.73+.27*kick,0,1+w*.31));
    return;
  }
  if(m.petal){
    const big=k==='matron',scale=big?2.27:1;
    const b=child(root,0,(.421+.055*sway)*scale,0,.17*Math.sin(t),.074*sway-kick*.18,0,scale);
    put(m.body,b);
    const mouth=child(b,0,.774,.102,0,-.47-w*.55+kick*.48);
    put(m.mouth,mouth);
    for(let j=0;j<(big?10:6);j++){
      const a=j*TAU/(big?10:6);
      put(m.petal,child(child(mouth,0,0,0,0,0,a),0,.169,.053,0,.28*Math.sin(t*2+j)+.86*w-.399-(e.exposed>0?.5:0)));
    }
    const n=big?8:5;
    for(let j=0;j<n;j++)put(m.arm,child(b,0,-.028,0,j*TAU/n+.22*gait,.21*Math.sin(t*4+j),.133*Math.sin(foot+j)+w*.27));
    return;
  }
  if(k==='burrow'){
    const under=e.age>0&&!(e.surface>0)&&moving;
    const b=child(root,0,under?-.24:.423+.053*sway+w*.26,0,gait*.16,-w*.35-kick*.22,gait*.168);
    put(m.body,b);put(m.tail,child(b,0,.016,-.493,.57*Math.sin(foot+t*4)));
    put(m.jaw,child(b,0,-.14,.26,0,.17+w*.85+kick*.27));
    return;
  }
  if(k==='kite'){
    const b=child(root,0,.118*sway,0,.07*sway,-.18*w+.18*kick,.11*sway);
    put(m.body,b);
    for(const v of sides)put(m.wing,child(b,.173*v,0,-.07,v*.17*w,0,v*(.44*Math.sin(t*6)*(1-w)+.21+w*.52),v,1,1));
    for(let j=-1;j<=1;j++)put(m.dart,child(b,j*.258,-.136,.15+.21*w-.172*kick,j*.27,0,0,.66+w*.61));
    return;
  }
  if(m.plate){
    const scale=k==='bastion'?1.927:1.17;
    const b=child(root,0,(.692+.045*Math.abs(gait)-.17*w+.027*sway)*scale,0,0,.315*w-.19*kick,gait*.041,scale);
    put(m.body,b);
    for(const v of sides){
      const open=e.exposed>0?.57:0;
      put(m.plate,child(b,v*(.25+open*.24),.26,.196,v*(.066+open),.025*sway,-v*open,v,1,1));
      put(m.jaw,child(b,.449*v,-.064,.533,v*(.083+w*.26),.34*w-kick*.51,0,v,1,1));
      for(let i of sides)put(m.leg,child(b,v*.34,-.008,i*.42,.04*v,.415*gait*v*i,0,v,1,1));
    }
    return;
  }
  const b=child(root,0,1.86+.097*sway+.141*Math.abs(gait)-w*.29,0,.1*gait,.11+kick*.24,0,1.46);
  put(m.body,b);
  for(const v of sides){
    put(m.leg,child(b,.39*v,-.2,0,.11*v,gait*v*.41,.093*v));
    put(m.arm,child(b,.745*v,.55,.065,-v*.3,-1.96*w-.14+kick*.41-gait*.35*v,v*(.21+.39*w),v,1,1));
  }
  for(let j=-2;j<=2;j++)put(m.crown,child(b,j*.293,.773,-.181,0,-.39-sway*.04,-j*.34,.98-Math.abs(j)*.136+w*.18));
}
