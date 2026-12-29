import * as T from 'three';
import {Shape,lit} from './geometry.js';
import {TAU} from './field.js';
import {order,weapons} from './catalog.js';
const iron=0x26333c,bronze=0xa46432,bone=0xffe2a9,red=0xad291c,deep=0x321822;
const sides=[-1,1];
export function buildSawDisc(){
  const blade=new Shape(201,.03);
  blade.rod(iron,[-.048,0,0],[.048,0,0],.321,.321,18);
  for(let side of sides){
    blade.rod(bronze,[side*.031,0,0],[side*.059,0,0],.263,.263,12);
    blade.rod(deep,[side*.056,0,0],[side*.072,0,0],.19,.19,9);
    blade.rod(lit(0xf17919,2),[side*.068,0,0],[side*.077,0,0],.124,.124,8);
    blade.rod(iron,[side*.078,0,0],[side*.093,0,0],.067,.067,7);
  }
  for(let j=0;j<15;j++){
    const a=TAU*j/15,c=j%2?0xe5bd87:bone;
    const at=(angle,r,x)=>[x,Math.sin(angle)*r,Math.cos(angle)*r];
    const tip=at(a+.136,.403,0),p=at(a,.245,.052),q=at(a+.493,.267,.052),u=at(a,.245,-.052),v=at(a+.493,.267,-.052);
    blade.tri(p,q,tip,c,true);blade.tri(v,u,tip,c,true);
    blade.tri(p,u,tip,0xa57754,true);blade.tri(q,v,tip,0x976849,true);
  }
  return blade.build(.13);
}
export function specialBarrel(s,k,glow){
  const mount=()=>s.rod(iron,[0,0,.631],[0,0,1.203],.141,.112,8);
  if(k==='saw'){
    mount();
    for(let side of sides){
      s.horn(bronze,[[side*.084,0,.73,.12],[side*.131,-.036,.918,.097],[side*.128,0,1.243,.065]],6);
      s.rod(iron,[side*.094,0,1.243],[side*.175,0,1.243],.107,.107,7);
      s.rod(glow,[side*.171,0,1.243],[side*.181,0,1.243],.067,.067,7);
    }
    return {length:1.654,rotor:buildSawDisc()};
  }
  if(k==='bile'){
    mount();
    for(let side of sides){
      s.oval(0x3e712b,side*.118,.044,.922,.174,.224,.351);
      for(let i=0;i<3;i++){
        const z=.774+.172*i;
        s.oval(lit(0xa5e316,1.424),side*.238,.051,z,.073,.121,.129);
        s.oval(0xf8ffa9,side*.29,.101,z,.027,.027,.05,0,0,0,0);
      }
      s.horn(bone,[[side*.139,.214,.698,.062],[side*.292,.12,.849,.037],[side*.309,-.051,1.059,.029],[side*.215,-.185,1.17,0]],5);
    }
    s.rod(0x4c3027,[0,0,1.123],[0,0,1.365],.191,.154,9);
    s.rod(glow,[0,0,1.334],[0,0,1.408],.178,.194,9);
    s.rod(iron,[0,0,1.387],[0,0,1.417],.141,.141,9);
    s.oval(glow,.044,-.174,1.343,.039,.111,.047,0,0,0,0);
    return {length:1.422};
  }
  if(k==='watch'){
    mount();
    s.oval(deep,0,.012,.988,.305,.301,.32);
    s.oval(glow,0,.018,1.136,.255,.271,.264);
    s.oval(0x6b245c,0,.018,1.294,.184,.203,.143);
    s.oval(lit(0xffeee9,2.8),0,.018,1.418,.064,.146,.039);
    for(let i=0;i<8;i++){
      const a=TAU*i/8,x=Math.cos(a),y=Math.sin(a);
      s.horn(i%2?bronze:bone,[[x*.121,y*.122,.683,.092],[x*.31,y*.308,.932,.066],[x*.352,y*.352,1.139,.038],[x*.211,y*.218,1.408,0]],5);
    }
    return {length:1.456};
  }
  if(k==='frost'){
    mount();s.rod(0x18445e,[0,0,.781],[0,0,1.228],.196,.119,8);
    const cold=lit(0x52dcea,1.41);
    for(let j=0;j<7;j++){
      const a=TAU*j/7,x=Math.cos(a),y=Math.sin(a),h=j%2?1.39:1.502;
      s.horn(j%2?cold:0x70a6d2,[[x*.12,y*.14,.741,.098],[x*.223,y*.233,.982,.083],[x*.196,y*.212,1.294,.063],[x*.126,y*.158,h,0]],4);
      s.horn(0xf4ffff,[[x*.27,y*.302,1.002,.045],[x*.232,y*.269,1.26,.041],[x*.127,y*.159,h,0]],4);
    }
    s.horn(glow,[[0,0,1,.14],[0,0,1.317,.146],[0,0,1.683,0]],6);
    return {length:1.654};
  }
  if(k==='harpoon'){
    s.rod(iron,[0,0,.732],[0,0,1.397],.07,.054,7);
    for(let i=0;i<10;i++)s.rod(i%2?deep:bronze,[0,0,.749+i*.041],[0,0,.788+i*.041],.139,.139,9);
    for(let v of sides){
      s.horn(bone,[[0,0,1.574,.057],[0,v*.087,1.374,.052],[0,v*.262,1.244,0]],5);
      s.horn(glow,[[0,0,1.507,.037],[0,v*.123,1.306,.031],[0,v*.143,1.178,0]],5);
      s.rod(iron,[v*.083,-.138,.835],[v*.18,-.138,.835],.169,.169,9);
      s.rod(bronze,[v*.181,-.138,.835],[v*.203,-.138,.835],.132,.132,9);
    }
    s.rod(0xe5c894,[0,0,1.287],[0,0,1.662],.092,0,5);
    return {length:1.66};
  }
  if(k==='mortar'){
    s.rod(iron,[0,0,.732],[0,0,1.226],.185,.149,7);
    for(let i=-1;i<=1;i++){
      const x=i*.151,b=[x*.53,-.115,.687],e=[x*1.36,.197,1.214-i*i*.115];
      const tip=[e[0]+i*.056,e[1]+.104,e[2]+.174];
      s.rod(0x543328,b,e,.109,.097,7);
      s.rod(bronze,[x*1.136,.097,e[2]-.134],e,.117,.12,7);
      s.rod(glow,e,tip,.091,.068,7);
      s.rod(bone,tip,[x*1.963,.415,e[2]+.341],.068,0,6);
    }
    s.box(iron,0,-.176,.748,.31,.166,.455,0,.35);
    return {length:1.554};
  }
}

// A single indexed surface with a variable set of grafts. Switching the
// dominant barrel only uploads a new index range, even with every form active.
export function modules(guns){
  const s=new Shape(872,.053),spans={};
  for(const key of order){
    const start=s.points.length/3,c=lit(weapons[key].color,2.4);
    for(const v of sides){
      if(key==='rifle')for(let j=0;j<3;j++)s.box(bronze,v*.071,.047,-.308+j*.062,.025,.135,.029,0,-.327);
      if(key==='triple'){
        s.rod(iron,[v*.133,-.063,.644],[v*.317,-.081,1.27],.086,.079);
        s.rod(bronze,[v*.275,-.072,1.128],[v*.337,-.081,1.317],.087,.086);
        s.rod(c,[v*.328,-.082,1.279],[v*.362,-.088,1.379],.069,.054);
      }
      if(key==='flame'){
        s.rod(red,[v*.165,-.211,.34],[v*.215,-.221,.92],.082,.104,7);
        s.horn(c,[[v*.221,-.21,.91,.065],[v*.233,-.22,1.128,.031],[v*.186,-.171,1.33,0]],5);
      }
      if(key==='laser'){
        s.rod(iron,[v*.189,.117,.603],[v*.259,.174,1.307],.059,.061,6);
        s.rod(c,[v*.241,.152,.799],[v*.301,.191,1.415],.043,.037);
      }
      if(key==='saw')for(let j=0;j<4;j++)s.horn(bone,[[v*.148,.097,.137+j*.098,.054],[v*.226,.175,.08+j*.098,0]],4);
      if(key==='beam')s.horn(c,[[v*.073,.215,.884,.057],[v*.118,.301,1.161,.044],[v*.073,.273,1.47,0]],5);
      if(key==='harpoon')s.horn(bone,[[v*.186,-.213,.625,.082],[v*.368,-.253,.312,.054],[v*.324,-.193,.202,0]],5);
      if(key==='arc')s.horn(bronze,[[v*.183,.131,.687,.043],[v*.367,.147,.752,.063],[v*.421,.108,1.014,.035],[v*.327,.09,1.174,0]],5);
      if(key==='rift')s.horn(c,[[v*.083,.016,-.142,.061],[v*.149,.138,-.264,.047],[v*.178,.174,-.421,0]],5);
      if(key==='cannon'){
        s.rod(iron,[v*.139,-.144,.726],[v*.293,-.144,.726],.18,.196,8);
        s.rod(c,[v*.29,-.144,.726],[v*.314,-.144,.726],.122,.124,8);
      }
      if(key==='hive')for(let j=0;j<3;j++)s.oval(c,v*.176,.09,.018+j*.079,.043,.057,.061,0,0,0,0);
      if(key==='mortar')s.rod(bone,[v*.118,.171,.671],[v*.253,.381,1.129],.089,.009,5);
      if(key==='bile')s.oval(c,v*.161,-.157,.037,.077,.11,.142,0,0,0,0);
    }
    if(key==='watch'){
      s.oval(c,0,.203,-.016,.109,.125,.124);s.oval(deep,0,.197,.07,.044,.108,.068);
    }
    if(key==='frost')for(let j=0;j<3;j++)s.horn(c,[[0,.168,.229+j*.103,.078],[.024,.379+j*.037,.131+j*.104,0]],4);
    spans[key]=[start,s.points.length/3];
  }
  const geo=s.build(.24),index=new T.BufferAttribute(new Uint16Array(geo.attributes.position.count),1);
  index.setUsage(T.DynamicDrawUsage);geo.setIndex(index);
  let previous='';
  return {geo,bite:guns.bite,fangs:false,visible:false,configure(base,forms){
    const key=base+':'+forms.join(',');if(previous===key)return;
    previous=key;
    let n=0;
    for(const k of forms){
      if(k===base||!spans[k])continue;
      const [lo,hi]=spans[k];
      for(let j=lo;j<hi;j++)index.array[n++]=j;
    }
    geo.setDrawRange(0,n);index.needsUpdate=true;
    this.visible=n>0;this.fangs=forms.includes('bite')&&base!=='bite';
  }};
}
