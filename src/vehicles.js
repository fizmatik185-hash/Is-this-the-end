import {Shape,matrix,child,lit} from './geometry.js';
const sides=[-1,1];
const dark=0x26262a,metal=0x534c42,iron=0x454744,army=0x626944,cream=0xf0dab4;
export function tank(wreck=false){
  const hull=new Shape(65,.095),turret=new Shape(36,.09);
  const armor=wreck?0x473935:army,upper=wreck?0x443735:0x808450,rim=wreck?0x272327:0x474c38;
  hull.box(dark,0,.672,0,2.35,.584,3.93);
  for(let v of sides){
    hull.box(dark,v*.995,.548,0,.53,.862,3.53);
    for(let j=0;j<6;j++){
      let z=(j-2.5)*.657;
      let y=(j===0||j===5)?.635:.468;
      hull.rod(dark,[v*.711,y,z],[v*1.274,y,z],.416,.416,9);
      hull.rod(metal,[v*1.287,y,z],[v*1.303,y,z],.333,.333,9);
      hull.rod(rim,[v*1.309,y,z],[v*1.333,y,z],.227,.227,8);
      hull.rod(armor,[v*1.338,y,z],[v*1.355,y,z],.113,.113,7);
    }
    hull.box(iron,v,1.022,0,.585,.106,3.62);
    for(let j=0;j<14;j++){
      let z=(j-6.5)*.272;
      hull.box(iron,v,.113,z,.595,.115,.19);
      if(wreck&&v<0)hull.box(metal,v,1.094,z,.591,.052,.19);
    }
    for(let t of sides){
      hull.box(iron,v,.56,t*1.928,.568,.171,.93,0,-t*1.063);
      for(let i=-1;i<=1;i++)hull.box(metal,v,.56-i*.214,t*(2.004+i*.131),.602,.081,.212,0,t*1.03);
    }
    if(!wreck||v>0)hull.box(armor,v*1.035,1.093,.027,.694,.093,4.279);
  }
  hull.box(armor,0,1.171,-.134,1.733,.622,3.221);
  hull.box(armor,0,1.183,1.659,1.807,.201,1.189,0,.563);
  hull.box(armor,0,1.176,-1.848,1.741,.209,.925,0,-.742);
  for(let v of sides){
    hull.box(armor,v*.914,1.252,-.09,.416,.491,3.165,0,0,v*.608);
    hull.box(rim,v*.519,1.496,-1.261,.592,.042,1.016);
    for(let i=0;i<7;i++)hull.box(metal,v*.519,1.532,-1.651+i*.13,.537,.033,.057);
    hull.rod(rim,[v*1.172,1.299,-1.799],[v*1.172,1.299,-.521],.192,.192,8);
    for(let i of [-1.646,-.695])hull.rod(metal,[v*1.172,1.299,i],[v*1.172,1.299,i+.065],.204,.204,8);
    hull.rod(iron,[v*.722,1.347,1.447],[v*.722,1.347,1.625],.105,.105,8);
    if(!wreck)hull.rod(cream,[v*.722,1.347,1.626],[v*.722,1.347,1.647],.08,.078,8);
  }
  turret.lathe(rim,[[-.077,0],[-.067,.772,.774],[.044,.761,.753],[.048,0]],12);
  turret.lathe(armor,[[0,0],[.01,.942,1.125,-.09],[.301,.959,1.114,-.074],[.696,.771,.926,-.116],[.699,0]],8);
  turret.box(upper,0,.689,-.115,1.176,.035,1.19);
  turret.rod(metal,[0,.322,.757],[0,.322,1.126],.292,.242,8);
  turret.rod(armor,[0,.322,1.12],[0,.322,wreck?2:3.336],.125,.073,8);
  if(wreck)turret.rod(dark,[0,.322,1.984],[.234,.264,2.873],.092,.071,8);
  else{
    turret.rod(rim,[0,.322,3.321],[0,.322,3.411],.1,.101);
    turret.rod(dark,[0,.322,3.408],[0,.322,3.415],.073,.073);
    turret.rod(iron,[-.649,.409,-.789],[-.714,1.929,-1.095],.019,.008,4);
  }
  turret.rod(dark,[-.243,.712,-.203],[-.243,.782,-.203],.327,.324,10);
  turret.rod(upper,[-.243,.782,-.203],[-.243,.848,-.203],.288,.294,10);
  turret.rod(upper,[.392,.672,.056],[.392,.782,.056],.14,.141);
  if(!wreck){
    for(let v of sides){
      turret.star(0xd61e16,v*.885,.315,-.061,.236,v*Math.PI/2,-.22);
      for(let j=0;j<2;j++)turret.box(cream,v*.855,.347,-.398-j*.152,.041,.221,.042,0,0,v*.316);
    }
    hull.star(cream,0,1.277,1.732,.245,0,-1.006);
  }else{
    turret.rod(dark,[-.243,.848,-.203],[-.243,.855,-.203],.28,.293,10);
    turret.box(metal,-.243,1.046,-.486,.416,.548,.052,0,-.386);
    for(let j=0;j<6;j++)hull.oval(0x211e21,-.745+j*.299,1.447,-1.391,.25,.15,.241,0,0,0,0);
  }
  return {hull:hull.build(.37),turret:turret.build(.183)};
}
export function plane(){
  let s=new Shape(912,.06),blade=new Shape();
  s.horn(army,[[0,0,-2.56,.074],[0,0,-.69,.28],[0,0,.576,.355],[0,0,1.644,.311],[0,0,1.817,.22]],9);
  s.oval(0x5b91a1,0,.24,.121,.223,.287,.642,0,-.18);
  s.rod(army,[0,.486,.017],[0,.211,-.69],.052,.199);
  s.box(army,0,.333,-2.138,.068,.864,.575,0,-.416);
  s.rod(metal,[0,0,1.411],[0,0,1.542],.338,.328,9);
  s.rod(0xe13b25,[0,0,1.75],[0,0,2.162],.249,.047,8);
  for(let v of sides){
    let a=[0,.0,-.811],b=[v*2.975,.13,.036],c=[v*3.063,.105,.623],d=[v*2.826,.139,.831],e=[0,.016,1.126];
    s.face(a,b,c,e,0x777f54,true);s.tri(c,d,e,army,true);
    s.face(a,b,[v*2.996,.076,.198],[0,.014,-.556],0x394534,true);
    s.rod(army,[0,0,1.089],[v*2.838,.125,.798],.114,.046);
    s.box(army,v*.593,0,-2.101,1.09,.063,.521,-v*.271);
    s.rod(iron,[v*.897,0,.928],[v*.897,0,1.26],.04,.037);
    s.star(cream,v*2.18,.174,.397,.424,0,-Math.PI/2);
    s.star(0xc5281a,v*2.18,.185,.397,.357,0,-Math.PI/2);
    s.star(0xb72417,v*.042,.536,-2.233,.183,v*1.57);
    blade.box(dark,v*.504,0,0,.96,.095,.047,0,0,-.06);
    blade.box(0xf2b942,v*.931,-v*.056,0,.102,.096,.05);
  }
  return {body:s.build(.11),prop:blade.build()};
}
export function poseVehicle(put,libs,a,t,root){
  if(a.kind==='tank'){
    put(libs.tank.hull,root);
    put(libs.tank.turret,child(root,0,1.505,.19,a.turret-a.a,.015-a.recoil*.53));
  }else{
    let m=child(root,0,0,0,0,.047*Math.sin(t),.302*Math.sin(t*1.3+a.id),.78);
    put(libs.plane.body,m);
    put(libs.plane.prop,child(m,0,0,1.893,0,0,t*46));
  }
}
