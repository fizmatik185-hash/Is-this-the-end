import {Shape,lit,child} from './geometry.js';
import {TAU} from './field.js';

const shell=0x230f21,dark=0x191425,bone=0xf7d6a1,brass=0xba7237,red=0xb91b13;
const core=lit(0xff580c,2.78),bright=lit(0xffcd39,2.41),cyan=lit(0x40e4e9,2.36);
const sides=[-1,1];
export function queen(){
  const b=new Shape(74,.148),cap=new Shape(812,.124),pincer=new Shape(51,.155),leg=new Shape(121,.084);
  b.oval(shell,0,.02,-.15,1.027,.735,1.471);
  b.oval(red,0,.36,-.63,.896,.857,1.08);
  b.oval(dark,0,.116,.95,.748,.545,.653);
  // A burning crop of eggs is visible from the overhead camera when the
  // elytra spread. This is the window of extra damage after a volley.
  for(let j=0;j<9;j++){
    let a=TAU*j/9;
    b.oval(j%2?core:bright,Math.cos(a)*.46,.991,-.609+Math.sin(a)*.638,.26,.22,.259,0,0,0,0);
  }
  b.oval(bright,0,1.13,-.569,.37,.31,.48);
  b.horn(bone,[[0,.34,1.182,.223],[0,.681,1.459,.165],[0,1.064,1.535,.087],[0,1.52,1.231,0]],7);
  for(let v of sides){
    b.horn(bone,[[v*.227,.35,1.172,.215],[v*.681,.483,1.264,.184],[v*.973,.756,1.23,.094],[v*1.19,1.182,.927,0]],7);
    b.horn(brass,[[v*.164,.447,1.482,.063],[v*.374,.587,1.281,.135],[v*.583,.61,.997,.093],[v*.749,.442,.56,0]],6);
    for(let j=0;j<3;j++)b.oval(bright,v*(.219+.146*j),.264-.071*j,1.541-.09*j,.114,.079,.082,0,0,v*.22,0);
    for(let j=0;j<5;j++){
      let x=.328-.077*j;
      b.rod(bone,[v*x,-.038,1.595],[v*(x-.014),-.344+.032*j,1.671],.071,0,5);
    }
    b.rod(0x4c2330,[v*.254,-.116,-1.3],[v*.229,.284,-1.857],.249,.14);
  }
  cap.oval(0x7e1721,.772,.418,-.779,.718,.617,1.266,.023,.097,.22);
  cap.oval(red,.79,.707,-.64,.614,.452,1.006,0,.222,.54);
  cap.horn(bone,[[.242,.757,.377,.161],[.642,1.231,-.381,.193],[1.064,1.261,-1.12,.149],[1.312,.868,-2.376,0]],7);
  for(let j=0;j<4;j++){
    let z=.083-j*.456,r=1.13+.167*Math.sin(j*1.18);
    cap.horn(j%2?brass:bone,[[.43,.826,z,.134],[r*.817,1.159,z-.137,.137],[r,.954,z-.25,.109],[r+.384,.22,z-.618,0]],6);
    cap.horn(shell,[[r*.89,.647,z,.173],[r*1.11,1.289,z-.243,.139],[r*1.29,1.458,z-.822,0]],5);
    cap.oval(core,r*.915,1.257,z-.1,.09,.115,.104,0,0,0,0);
  }
  pincer.horn(bone,[[0,0,0,.266],[.604,-.045,.47,.207],[.743,-.117,1.207,.16],[.563,-.131,1.786,.091],[-.095,.032,2.123,0]],7);
  pincer.horn(red,[[.018,.008,.019,.278],[.65,.016,.492,.175],[.837,-.058,1.361,0]],6);
  for(let j=0;j<3;j++)pincer.rod(bone,[.689,-.061,.674+.299*j],[.339,.032,1.029+.292*j],.143,0,5);
  leg.horn(shell,[[0,0,0,.249],[.481,.471,.018,.262],[1.18,.588,.12,.158],[1.665,-.231,.188,.139],[1.693,-.941,.286,0]],6);
  leg.horn(red,[[.262,.341,.09,.174],[.926,.748,.162,.212],[1.37,.369,.202,.134],[1.573,-.127,.281,0]],5);
  leg.horn(bone,[[.795,.62,.091,.157],[1.066,.891,.035,.139],[1.317,1.19,-.133,0]],6);
  return {body:b.build(.28),carapace:cap.build(.29),pincer:pincer.build(.34),leg:leg.build(.38)};
}
export function poseQueen(put,m,e,t,root,attack,kick){
  const phase=e.walk||0,speed=e.motion||0;
  const b=child(root,0,.986+.039*Math.sin(phase*2)*speed+.071*Math.sin(t*3),0,0,-attack*.22+kick*.095,.03*Math.sin(phase)*speed);
  put(m.body,b);
  const open=Math.min(1,attack+.086+.067*Math.sin(3*t)+(e.exposed>0?.85:0));
  for(let v of sides){
    const hinge=child(b,1.344*v,.298,-.08,-.147*v*open,-.085,-v*open*.955);
    put(m.carapace,child(hinge,-1.344*v,-.123,.01,0,0,0,v,1,1));
    put(m.pincer,child(b,.397*v,-.037,.942,v*(.312*attack-.089-kick*.234+.096*Math.sin(5*t)),0,.11*v,v,1,1));
    for(let j=-1;j<=1;j++){
      let beat=phase*1.94+Math.PI*(j+v*.5);
      put(m.leg,child(b,v*.639,0,j*.534,-v*(j*.86+.24*speed*Math.sin(beat)),0,v*(.238*Math.max(0,Math.cos(beat))*speed),v,1,1));
    }
  }
}
export function herald(){
  const b=new Shape(261,.08),halo=new Shape(877),feather=new Shape(188,.087),feel=new Shape(371,.163);
  b.lathe(0x142436,[[-.947,0],[-.524,.443,.413],[-.08,.711,.647],[.455,.717,.42],[.911,.316,.256],[1.119,0]],9);
  b.oval(0x28414a,0,.01,.329,.719,.778,.426);
  b.oval(cyan,0,.115,.654,.42,.465,.196);
  b.oval(0xfdf4bd,0,.155,.819,.304,.29,.08);
  b.oval(0x0d2631,0,.171,.913,.082,.273,.031);
  for(let v of sides){
    b.horn(bone,[[v*.14,-.146,.639,.154],[v*.404,.076,.677,.189],[v*.381,.53,.457,.178],[v*.276,.953,.205,.131],[v*.66,1.545,-.194,0]],7);
    b.horn(0xed9b69,[[v*.338,.035,.617,.177],[v*.26,-.281,.668,.136],[v*.104,-.645,.713,.084],[0,-1.068,.627,0]],6);
    for(let j=0;j<3;j++){
      const h=.128+j*.273;
      b.horn(bone,[[v*.137,h,.663,.078],[v*.66,h+.193,.382,.134],[v*.883,h+.371,-.154,.112],[v*1.147,h+.603,-.574,0]],5);
    }
  }
  for(let j=0;j<24;j++){
    let a=j*TAU/24,n=a+TAU/24;
    const at=(ang,r,z)=>[Math.cos(ang)*r,Math.sin(ang)*r,z];
    halo.rod(j%3?0x1c424d:brass,at(a,1.45,0),at(n,1.45,0),.093,.106,5);
    halo.rod(cyan,at(a,1.323,.09),at(n,1.31,.09),.041,.035,4);
    if(j%2===0){
      halo.horn(bone,[[...at(a,1.384,.06),.126],[...at(a+.092,1.683,0),.073],[...at(a+.09,j%4?1.913:2.104,-.105),0]],5);
    }
  }
  feather.horn(0x224754,[[0,0,0,.273],[.661,.247,-.345,.32],[1.384,.438,-.477,.277],[2.219,.647,-.69,.129],[2.869,.8,-.88,0]],6);
  feather.horn(bone,[[.022,.024,.126,.176],[.697,.428,-.098,.145],[1.427,.621,-.322,.106],[2.346,.766,-.56,0]],6);
  for(let j=0;j<4;j++){
    const x=.442+j*.466;
    feather.horn(cyan,[[x,.193+x*.26,.037-.272*x,.064],[x+.197,-.049+.262*x,-.245*x,.046],[x+.661,-.252+.222*x,-.21*x,0]],4);
  }
  feel.horn(0x163a43,[[0,0,0,.141],[.094,-.146,0,.129],[.116,-.456,.018,.103]],5);
  feel.rod(0x42acaf,[.081,-.201,.018],[.095,-.275,.01],.137,.125,5);
  return {body:b.build(.244),halo:halo.build(),feather:feather.build(.183),feel:feel.build()};
}
export function poseHerald(put,m,e,t,root,attack,kick,lod){
  const b=child(root,0,Math.sin(t*4)*.155,0,0,.19-attack*.33+kick*.236,.081*Math.sin(t*2));
  put(m.body,b);
  put(m.halo,child(b,0,.188,-.692,0,-.437,t*.28+attack*.41,1+.11*Math.sin(t*3)));
  for(let v of sides)for(let j=0;j<3;j++){
    put(m.feather,child(b,v*.49,.44-.27*j,-.026,-v*(.08+.22*j),0,v*(.24+Math.sin(t*4-j*.66)*.214-.357*j+attack*.55),v*(1-j*.187),1,1));
  }
  const count=lod?4:7;
  for(let j=0;j<count;j++){
    const a=TAU*j/count;
    let n=child(b,Math.cos(a)*.347,-.521,Math.sin(a)*.246,-a,.151+.097*Math.cos(a+t),.182+.33*attack);
    for(let k=0;k<6;k++){
      put(m.feel,n);
      n=child(n,.114,-.401,.019,0,-.148*Math.sin(t*4-k+a)-kick*.173,.442*Math.sin(t*3-k*.914+j),.91);
    }
  }
}
