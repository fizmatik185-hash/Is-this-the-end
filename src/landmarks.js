import {Shape,lit,matrix} from './geometry.js';
import {TAU} from './field.js';

const leftRight=[-1,1],white=0xf7e6c3,red=0xd22c1a,coal=0x18212d,tar=0x282431,
  wood=0x735240,plank=0xa07756,metal=0x414b55,snow=0xe4ebdc,fir=0x364a4c,olive=0x606341;
const warm=lit(0xffba43,2.2),ice=lit(0x6dc8d4,1.35),blood=0x6c1421,smoulder=lit(0xff330d,2.4);
export const boardText={
  '0':['111','101','101','101','111'],'7':['111','001','010','010','010'],
  'К':['101','101','110','101','101'],'П':['111','101','101','101','101'],
  'С':['111','100','100','100','111'],'Т':['111','010','010','010','010'],
  'О':['111','101','101','101','111'],'+':['000','010','111','010','000']
};
function letters(s,word,x,y,z,scale,c){
  for(let i=0;i<word.length;i++){
    let char=boardText[word[i]];if(!char)continue;
    for(let j=0;j<char.length;j++){
      for(let k=0;k<3;k++)if(char[j][k]==='1'){
        s.box(c,x+(i*4+k+.99-(word.length*4-1)*.5)*scale,y+(2-j)*scale,z,scale*1.02,scale*1.03,.024);
      }
    }
  }
}
function barrier(){
  let s=new Shape(990,.04);
  for(let v of leftRight){
    s.box(coal,4.73*v,.975,0,.23,1.95,.24);
    s.box(snow,4.73*v,1.969,0,.252,.066,.27);
    s.box(0x4b5550,4.73*v,.37,0,.65,.787,.68);
    s.rod(coal,[4.73*v,1.95,.04],[4.73*v,2.36,.04],.15,.121,6);
    s.oval(smoulder,4.73*v,2.39,.04,.129,.183,.125,0,0,0,0);
  }
  s.box(red,0,1.17,0,9.41,.322,.12);
  for(let i=-6;i<=6;i++)s.box(white,i*.724,1.172,.004,.36,.332,.153);
  s.box(coal,.04,1.281,.088,1.859,.91,.073);
  s.box(red,.04,1.297,.144,1.76,.817,.032);
  letters(s,'СТОП',-.022,1.3,.169,.101,white);
  return s.build(.22);
}
function tower(){
  let s=new Shape(865,.11);
  for(let v of leftRight)for(let t of leftRight){
    s.rod(wood,[v*1.139,-.273,t*1.13],[v*.899,4.371,t*.895],.108,.093,6);
    s.rod(plank,[v*.991,3.52,t*.917],[-v*1.062,.23,t*1.12],.072,.078,4);
    s.rod(wood,[v*.944,3.42,t*.968],[v*1.061,.27,-t*1.073],.072,.067,4);
    s.box(wood,v*1.092,4.856,t*1.092,.109,2.7,.107);
  }
  s.box(wood,0,3.65,0,2.42,.26,2.42);
  for(let v of leftRight){
    for(let j=0;j<6;j++){
      const y=3.8+j*.161,c=j%2?0x695342:0x8e6e4e;
      s.box(c,0,y,v*1.11,2.343,.148,.072);
      s.box(c,v*1.11,y,0,.071,.148,2.15);
    }
    s.box(white,0,4.728,v*1.11,2.3,.06,.109);
    s.box(metal,0,5.769,v*.689,2.85,.144,1.54,0,v*.226);
    s.box(snow,0,5.86,v*.69,2.88,.098,1.564,0,v*.226);
  }
  s.box(coal,0,4.18,1.154,2.182,.71,.076);
  letters(s,'КПП 07',-.06,4.2,1.216,.082,white);
  s.rod(metal,[.11,4.319,0],[.11,5.024,0],.092);
  s.rod(coal,[.087,5.22,.392],[.3,4.94,1.174],.33,.442,9);
  s.rod(warm,[.3,4.933,1.178],[.33,4.902,1.263],.38,.38,10);
  s.box(wood,-.772,1.736,-1.203,.086,3.69,.094,0,.14);
  for(let j=0;j<10;j++)s.box(plank,-.421,.27+j*.332,-1.462+j*.046,.726,.07,.062);
  return s.build(.38);
}
function truck(){
  const s=new Shape(522,.09);
  s.box(coal,0,.56,0,1.69,.214,4.3);
  s.box(olive,0,1.06,1.664,1.61,.813,1.02);
  s.box(olive,0,1.17,.693,1.962,1.186,1.144);
  s.box(0x7a7c55,0,1.744,1.641,1.666,.093,1.26);
  s.box(0x314756,0,1.918,.82,1.774,.623,.92);
  s.box(0xbcc6b3,0,2.263,.742,2.059,.114,1.27);
  s.box(olive,0,1.923,1.303,.077,.739,.089);
  s.box(coal,0,1.108,2.164,1.413,.698,.122);
  for(let i=-5;i<=5;i++)s.box(metal,i*.104,1.154,2.23,.052,.567,.04);
  s.box(metal,0,.658,2.195,2.24,.214,.237);
  s.box(wood,0,.866,-1.218,2.093,.198,2.693);
  s.box(0x514f3c,0,1.657,-1.222,1.94,1.52,2.46);
  for(let v of leftRight){
    for(let i of [-1.896,-.826,1.458]){
      s.rod(coal,[v*.72,.54,i],[v*1.111,.54,i],.52,.521,10);
      s.rod(olive,[v*1.095,.54,i],[v*1.161,.54,i],.33,.339,9);
      s.rod(metal,[v*1.161,.54,i],[v*1.209,.54,i],.126,.128,6);
    }
    for(let j=0;j<4;j++)s.box(j%2?wood:plank,1.01*v,.987+j*.148,-1.229,.099,.137,2.665);
    for(let z of [.245,1.28])s.box(olive,.901*v,1.964,z,.141,.657,.108);
    s.box(olive,v*.95,1.16,1.518,.45,.114,1.263);
    s.rod(warm,[.816*v,1.337,2.156],[.816*v,1.336,2.248],.125,.131,7);
    s.box(0x68705c,.527*v,2.47,-1.22,1.144,.132,2.65,0,0,-v*.236);
    for(let j=0;j<4;j++){
      s.box(0x343832,.533*v,2.542,-.21-j*.71,1.124,.052,.046,0,0,-v*.236);
      s.box(0x383d38,1.002*v,1.939,-.21-j*.71,.048,.812,.046);
    }
    s.star(red,v*.993,1.406,.74,.227,v*Math.PI/2);
  }
  return s.build(.48);
}
function tent(){
  const s=new Shape(155,.13);
  s.box(0x596053,0,.475,0,3.94,1.095,4.09);
  for(let v of leftRight){
    s.box(0x838263,v*.991,1.76,0,2.725,.11,4.273,0,0,-v*.65);
    s.box(white,v*.995,1.846,0,1.523,.021,1.499,0,0,-v*.65);
    for(let e of [0,1])s.box(red,v*1.024,1.872,0,e?.321:1.217,.069,e?1.191:.327,0,0,-v*.65);
    s.tri([-1.966,1.012,2.048*v],[1.966,1.012,2.048*v],[0,2.546,2.048*v],olive,true);
    for(let j=-1;j<=1;j++){
      s.rod(wood,[v*1.919,1.057,j*1.956],[v*2.791,.026,j*2.041],.027,.023,3);
      s.box(wood,v*1.952,.527,j*1.928,.103,1.164,.105);
    }
  }
  s.box(tar,0,.897,2.064,1.49,1.832,.109);
  s.box(warm,.089,.776,2.137,.657,1.529,.052);
  s.rod(coal,[.721,1.78,-1.191],[.721,3.468,-1.191],.125,.091);
  return s.build(.43);
}
function radio(){
  const s=new Shape(157,.09);
  s.box(wood,0,.354,0,.913,.679,.74);
  for(let v of leftRight)s.box(plank,v*.359,.37,0,.076,.697,.772);
  s.box(0x475754,0,.924,0,.822,.455,.447);
  s.box(coal,0,.927,.238,.76,.39,.081);
  for(let v of leftRight){
    s.rod(white,[v*.252,.906,.26],[v*.252,.906,.309],.071,.071,8);
    s.rod(metal,[v*.296,1.113,-.085],[v*.296,2.3-v*.412,-.085],.025,.018,5);
  }
  s.box(ice,0,1.024,.276,.322,.09,.022);
  s.box(metal,0,1.23,0,.344,.054,.063);
  for(let j=0;j<3;j++)s.box(metal,0,.868+j*.042,.282,.209,.022,.02);
  return s.build(.34);
}
function wagon(){
  const s=new Shape(16,.12);
  s.box(metal,0,.72,0,2.724,.338,6.959);
  s.box(tar,0,1.924,0,2.554,2.227,6.717);
  for(let v of leftRight){
    for(let j=0;j<11;j++){
      const c=[0x814433,0x643326,0x5c3329][j%3];
      for(let t of leftRight)s.box(c,v*1.294,1+j*.184,t*2.136,.09,.176,2.482);
      s.box(c,0,1+j*.184,v*3.376,2.643,.174,.094);
    }
    for(let j of [-1,1]){
      s.box(coal,v*1.39,1.894,j*2.162,.11,.147,3.134,0,-j*.684);
      for(let n of [1,2])s.rod(coal,[v*.66,.456,j*(1.61+n*.648)],[v*1.07,.456,j*(1.61+n*.648)],.4,.424,8);
    }
    for(let j of [-3.36,-.978,1.017,3.36])s.box(coal,v*1.383,1.927,j,.111,2.264,.102);
    s.box(0x343742,v*.728,3.134,0,1.54,.17,7.181,0,0,-v*.21);
    s.box(0xcad7d1,v*.696,3.24,-.45,1.312,.076,5.792,0,0,-v*.21);
    s.box(plank,v*1.33,1.937,-.68,.174,2.099,1.026);
  }
  return s.build(.44);
}
function crossing(){
  const s=new Shape(639,.12);
  for(let j=0;j<8;j++)s.box(j%2?white:tar,0,.207+j*.368,0,.178,.377,.187);
  for(let v of leftRight){
    s.box(white,0,2.46,.149,2.061,.178,.055,0,0,.538*v);
    for(let t of leftRight)s.box(red,.712*t,2.46+.423*v*t,.162,.391,.178,.077,0,0,.538*v);
    s.rod(tar,[v*.262,1.53,0],[v*.262,1.53,.236],.234,.233);
    s.rod(smoulder,[v*.262,1.53,.241],[v*.262,1.53,.284],.144,.147);
  }
  return s.build(.2);
}
function fireTree(pine){
  let s=new Shape(pine?235:12,.16);
  const bark=pine?0x332d2e:0xc7c5b1;
  s.horn(bark,[[0,-.37,0,.348],[0,.76,0,.234],[-.137,2.762,0,.158],[.053,4.354,0,.113],[.134,6.036,.016,0]],6);
  for(let j=0;j<7;j++){
    const a=j*2.313,h=1.625+j*.547,x=Math.sin(a),z=Math.cos(a);
    s.horn(coal,[[0,h,0,.113],[.643*x,h+.362,.733*z,.075],[x,h+.45,1.194*z,.053],[x*1.262,h+.894,1.36*z,0]],4);
    if(pine&&j>1){
      let r=1.251-j*.114;
      s.horn(fir,[[x*.479,h+.281,z*.768,r],[.115,h+.966,.076,.134],[.081,h+1.342,0,0]],6);
      s.horn(0x86a09d,[[x*.416,h+.548,z*.521,r*.703],[.083,h+.961,.081,.05]],5);
    }
  }
  if(!pine)for(let j=0;j<10;j++){
    const y=.349+j*.396;
    s.box(tar,-.076,y,(j%2?1:-1)*(.237-j*.014),.24,.084,.091,0,0,j%2?.114:-.162);
  }
  return s.build(.5);
}
function stove(){
  const s=new Shape(684,.21);
  s.box(0x713b30,0,.89,0,1.611,1.893,1.01);
  s.box(coal,0,.45,.521,.975,.978,.038);
  s.box(0x413336,0,1.141,0,1.869,.216,1.184);
  for(let j=0;j<12;j++){
    s.box(j%4?0x98432a:0x5f3f3a,-.07,1.853+j*.207,0,.81,.199,.791);
    s.box(0xb05d3b,j%2?.153:-.284,1.843+j*.207,.396,.422,.172,.061);
  }
  s.box(0x44383a,-.075,4.302,0,.956,.259,.95);s.box(tar,-.075,4.442,0,.659,.035,.659);
  return s.build(.43);
}
function ruin(){
  const s=new Shape(305,.19);
  for(let j=0;j<13;j++){
    let x=-1.87+j*.304,h=4.098-Math.abs(x)*.914-.26*s.random();
    const c=j%2?0x514137:0x6a4739;
    if(j>3&&j<8){
      s.box(c,x,.43,0,.298,.977,.131);
      s.box(c,x,(h+2.13)*.5,0,.295,h-2.13,.132);
    }else s.box(c,x,h*.5,0,.294,h,.134);
    if(j%4)s.box(coal,x,h-.384,0,.298,.751,.162);
  }
  for(let v of leftRight){
    s.box(0x29232a,1.93*v,1.31,-.047,.237,2.874,.268);
    s.box(wood,.923*v,3.213,.069,.267,3.25,.259,0,0,v*.744);
    s.box(wood,v*1.49,.51,1.056,.177,2.331,.144,0,1.015);
  }
  for(let j of [.816,2.246])s.box(0xb2ac96,-.195,j,.14,1.671,.149,.133);
  s.box(plank,-.19,1.571,.111,.116,1.349,.15);
  s.box(tar,.096,1.722,.153,3.056,.196,.187,0,0,.454);
  return s.build(.41);
}
function tooth(rib){
  const s=new Shape(171,.17);
  if(rib){
    s.horn(0xac8268,[[0,-.56,0,.713],[0,.516,.08,.514],[.164,1.812,.26,.374],[.202,2.932,.836,.25],[.136,3.64,1.734,.143],[.083,3.842,2.55,0]],7);
    s.horn(0xf3c39d,[[.03,.51,.34,.194],[.16,1.84,.51,.175],[.16,2.96,1.004,.095],[.12,3.67,1.839,0]],5);
    for(let v of leftRight){
      s.horn(blood,[[.18,.127,.09,.348],[v*.686,.364,-.241,.347],[v*1.524,.118,-.354,0]],6);
      s.horn(0xe34122,[[v*.215,.046,.07,.159],[v*.36,.532,.18,.103],[v*.312,1.42,.35,0]],4);
    }
    s.horn(coal,[[0,2.246,.444,.322],[0,2.713,.122,.136],[.054,3.576,-.169,0]],5);
  }else{
    for(let j=0;j<7;j++){
      const a=TAU*j/7,x=Math.cos(a),z=Math.sin(a),h=1.52+s.random()*1.41;
      s.horn(j%2?0x401e2d:0x201b26,[[x*.3,-.36,z*.3,.652],[x*.56,h*.433,z*.47,.377],[x*.998,h*.9,z*.74,.223],[x*1.24,h,z,0]],6);
      s.horn(smoulder,[[x*.84,.05,z*.84,.085],[x*.986,h*.521,z*.748,.066],[x*1.156,h*.936,z*.869,0]],4);
      s.horn(blood,[[0,-.101,0,.311],[x*1.27,.04,z*1.26,.18],[x*2.254,.018,z*2.348,0]],5);
    }
    s.oval(smoulder,0,1.335,0,.467,.696,.462);
  }
  return s.build(.29);
}
// The ash country has two distinct silhouettes. A vertical split, visible
// from the next trench, and a low amber clutch growing around its dead host.
function spire(){
  const s=new Shape(641,.112),light=lit(0x58fcfc,2.71),edge=0x28636b;
  for(let side of leftRight){
    const h=side===1?4.68:3.71;
    s.horn(0x161c2d,[[side*.57,-.54,0,.883,.752],[side*.54,.72,.11,.51,.673],[side*.513,h*.635,.18,.447,.534],[side*.39,h*.881,.24,.19],[side*.688,h,.251,0]],5);
    s.horn(edge,[[side*.782,.082,.149,.151],[side*.802,1.46,.415,.192],[side*.773,2.46,.509,.109],[side*.603,h*.858,.398,0]],5);
    s.horn(light,[[side*.121,.23,.261,.069],[side*.182,1.622,.56,.062],[side*.182,2.48,.557,.04],[side*.301,h*.89,.335,0]],4);
    for(let k=0;k<4;k++){
      const z=.192+.131*k,x=.852+.131*k,a=.61+.491*k;
      s.horn(0x281e37,[[side*.67,a,z,.314],[side*x,a+.13,z+.1,.165],[side*(x+.3),a+.69,z+.11,0]],4);
    }
    s.rod(0x332332,[side*.56,1.016,.35],[side*1.87,-.09,.634],.284,.097,6);
  }
  s.oval(0x15323c,0,1.892,.447,.611,.998,.344);
  s.oval(light,0,1.913,.639,.436,.739,.271);
  s.oval(coal,0,1.913,.865,.153,.592,.084);
  s.oval(lit(0xffffff,2),-.158,2.087,.916,.067,.139,.05,0,0,-.19,0);
  s.horn(lit(0x9046f3,1.7),[[0,.379,.755,.119],[0,.93,.821,.077],[0,1.359,.914,0]],5);
  return s.build(.191);
}
function nest(){
  const s=new Shape(834,.151),wax=0xee8231,dark=0x2b1423;
  s.oval(0x52202c,0,.29,0,1.881,.549,1.79);
  for(let j=0;j<9;j++){
    const a=j*TAU/9,u=Math.sin(a),w=Math.cos(a),h=1.11+s.random()*.884;
    s.horn(dark,[[u*.56,.205,w*.56,.476],[u*1.376,.45,w*1.34,.453],[u*1.621,.83,w*1.66,.204],[u*1.33,h,w*1.28,0]],6);
    s.horn(0xa93320,[[u*1.86,.241,w*1.85,.174],[u*1.64,.864,w*1.65,.114],[u*1.334,h,w*1.28,0]],5);
    s.horn(0x812830,[[u,.12,w,.27],[u*2.1,.13,w*1.932,.102],[u*2.79,.079,w*3.31,0]],4);
  }
  for(let k=0;k<7;k++){
    const a=k*TAU/6,r=k?.89:0,u=r*Math.sin(a),w=r*Math.cos(a),h=k?1.031+.202*s.random():1.587;
    s.oval(0xa92418,u,h-.382,w,.591,.87,.52,a,.168,.18);
    s.oval(k%3?wax:warm,u,h-.114,w,.524,.754,.464,a,.134);
    s.oval(warm,u+.046,h+.21,w+.035,.378,.459,.325,a,.221,.287);
    s.oval(0x842123,u,h+.618,w,.083,.079,.191,a,.146,0,0);
  }
  return s.build(.274);
}
export function landmarks(){
  return {nest:nest(),spire:spire(),tower:tower(),barrier:barrier(),tent:tent(),truck:truck(),radio:radio(),
    wagon:wagon(),crossing:crossing(),birch:fireTree(false),pine:fireTree(true),
    stove:stove(),gable:ruin(),rib:tooth(true),spine:tooth(false)};
}
