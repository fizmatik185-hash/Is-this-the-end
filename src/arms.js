import {Shape,lit,matrix,tint} from './geometry.js';
import {skins} from './wardrobe.js';
import {specialBarrel} from './grafts.js';
import {order,weapons} from './catalog.js';
const black=0x1c191e,copper=0xb27840;
const sides=[-1,1];
// The grip is the local origin. Animated jaw halves pivot at the last vertebra.
export function buildWeapon(id,outfit='field'){
  // The starting rifle takes its hide, eye and stock badge from the uniform.
  // Evolved forms keep their combat colours and silhouette.
  const uniform=id==='rifle'&&outfit&&Object.prototype.hasOwnProperty.call(skins,outfit)?skins[outfit]:null;
  const [hide,steel,cap,trim,iris]=uniform?.palette||[];
  const themed=uniform&&outfit!=='field';
  const ivory=themed?({swarm:0xbed67b,frost:0xbdeaff,fiend:0xff9442,raven:0x9d8daf,abyss:0xffbdf7,
    dawn:0xffdf86,bronze:0xe99c52,tesla:0x8addff,deep:0xf5ba6d,ash:0x8391a1,cosmos:0xffedd9,
    snow:0xf6f5e6,hazard:0xf7ba34,signal:0xe6b462,torch:0xffaf58})[outfit]||0xf6d39e:0xf6d39e;
  const rust=themed?tint(hide,.69):0x803a29,iron=themed?tint(steel,.64):0x292533;
  let s=new Shape(983,.058),top=new Shape(),bottom=new Shape();
  const standard=id==='ally';
  const glow=lit(themed?iris:weapons[id]?.color||0xff8d38,2.35);
  const energy=['beam','laser','cannon','rift','arc'].includes(id);
  const thick=id==='cannon'||id==='hive'||id==='rift'||id==='flame';
  let r=thick?.17:.121;
  s.box(themed?hide:0x532f21,0,-.01,-.21,.124,.155,.33,0,-.08);
  if(uniform){
    s.box(tint(cap,.54),0,.038,-.23,.136,.063,.288,0,-.088);
    for(let j=0;j<3;j++)s.box(j===1?trim:iron,0,-.022,-.307+j*.034,.145,.177,.034,0,-.13);
    for(const v of sides){
      s.star(trim,v*.076,-.008,-.157,.057,v*Math.PI/2);
      s.rod(copper,[v*.081,-.204,.164],[v*.081,-.198,.349],.014,.017,6);
      s.box(steel,v*.063,-.178,.254,.028,.187,.146,0,-.19);
      s.box(trim,v*.067,-.211,.238,.028,.023,.154,0,-.19);
    }
  }
  s.box(iron,0,-.03,-.374,.14,.18,.045,0,-.08);
  s.box(rust,0,-.102,.06,.087,.22,.108,0,-.18);
  s.box(iron,0,.018,.157,.155,.174,.445);
  s.box(black,0,-.14,.265,.118,.258,.151,0,-.19);
  if(id==='dp'){
    // A fixed pan magazine, long shroud and folded bipod distinguish the crew gun.
    s.box(iron,0,.024,.43,.184,.144,.69);
    s.rod(iron,[0,.032,.57],[0,.032,1.33],.077,.068,9);
    for(let i=0;i<7;i++)s.rod(black,[0,.032,.74+i*.078],[0,.032,.78+i*.078],.079,.079,8);
    s.rod(iron,[0,.032,1.29],[0,.032,1.55],.031,.074);
    s.rod(black,[0,.089,.345],[0,.169,.345],.314,.314,14);
    s.rod(iron,[0,.169,.345],[0,.181,.345],.271,.27,14);
    s.rod(copper,[0,.181,.345],[0,.194,.345],.077,.068,9);
    for(const v of sides)s.rod(black,[v*.069,.014,.995],[v*.115,-.11,.66],.019,.013);
    return {core:s.build(),length:1.55};
  }
  if(standard){
    s.rod(black,[0,0,.34],[0,0,.99],.061,.048);
    s.rod(0x754331,[0,0,.25],[0,0,.72],.093,.083);
    s.rod(iron,[-.062,-.07,.238],[.062,-.07,.238],.17,.17,10);
    s.box(iron,0,.04,.953,.043,.103,.042);
    return {core:s.build(),length:1};
  }
  for(let i=0;i<3;i++)s.box(0x5c5652,0,-.083-i*.055,.251+i*.01,.128,.012,.156,0,-.19);
  s.rod(iron,[0,0,.28],[0,0,1],r*.88,r*.6,9);
  s.oval(energy?0x354750:themed?hide:0x8f241f,0,.033,.43,r*1.27,r*1.17,.44);
  // A real almond-shaped eye mounted on both sides and the back of the bone cage.
  for(const sign of sides){
    s.oval(rust,sign*r*1.01,.043,.5,.061,.115,.161);
    s.oval(energy?glow:lit(themed?trim:0xff4609,2.1),sign*r*1.29,.043,.5,.047,.088,.123);
    s.oval(energy?lit(0xd4feff,3):lit(themed?iris:0xffb400,2.5),sign*r*1.49,.043,.5,.036,.076,.068);
    s.oval(black,sign*(r*1.49+.035),.044,.5,.01,.072,.016);
    s.oval(lit(0xffffd0,3),sign*(r*1.49+.04),.076,.466,.013,.014,.018,0,0,0,0);
    for(const n of sides)s.horn(ivory,[[sign*r*.81,.036,.264,.04],[sign*r*1.25,.04+n*.099,.42,.038],[sign*r*1.25,.04+n*.104,.54,.03],[sign*r*.56,.06,.784,0]],5);
  }
  s.oval(glow,0,r+.042,.48,.069,.047,.109);
  s.oval(black,0,r+.085,.48,.013,.015,.076);
  for(let k=0;k<5;k++){
    const z=.055+k*.088+(k>2?.333:0),rr=r*(k>=3?.83:1);
    for(const v of sides)s.horn(ivory,[[0,.048+rr,z,.046],[v*rr,.02+rr*.82,z-.022,.04],[v*(rr+.024),.006,z,.031],[v*rr*.76,-rr*.75,z+.027,.02],[v*.029,-rr-.04,z+.094,0]],5);
    s.horn(ivory,[[0,.022+rr,z,.055],[0,.067+rr,z-.048,.043],[0,.107+rr,z-.16,0]],5);
  }
  const special=specialBarrel(s,id,glow);
  if(special)return {core:s.build(.18),...special};
  let jawZ=.838,length=1.28,wide=id==='bite'?1.58:1;
  if(energy){
    const tube=id==='cannon'?.158:id==='laser'?.065:.11;
    length=id==='cannon'?1.58:1.38;
    s.rod(iron,[0,0,.70],[0,0,length-.12],tube+.045,tube+.045,9);
    s.rod(glow,[0,0,.79],[0,0,length-.07],tube+.049,tube+.049,10);
    for(let k=0;k<4;k++){
      let z=.78+(length-.94)*k/3;
      s.rod(k%2?iron:copper,[0,0,z],[0,0,z+.069],tube+.071,tube+.068,10);
    }
    s.rod(black,[0,0,length-.073],[0,0,length-.025],tube+.062,tube+.073,10);
    s.rod(glow,[0,0,length-.029],[0,0,length],tube,tube,10);
    if(id==='rift'){
      s.oval(glow,0,0,1.515,.16,.16,.16);
      s.oval(lit(0xffd4ff,2),0,0,1.551,.112,.114,.154);
      for(let n of sides)s.horn(0xab577a,[[0,n*.073,.734,.067],[0,n*.27,1.026,.062],[0,n*.285,1.33,.041],[0,n*.176,1.578,0]],5);
    }
    if(id==='beam'){
      s.rod(iron,[0,0,.731],[0,.135,.837],.134,.096);
      for(let n of sides){
        s.horn(0x294b43,[[0,n*.156,.733,.096],[0,n*.294,.885,.064],[0,n*.336,1.158,.034],[0,n*.193,1.34,0]],6);
        s.rod(glow,[0,n*.242,.883],[0,n*.288,1.123],.045,.034);
      }
      s.rod(glow,[0,0,1.344],[0,0,1.554],.08,.015,7);
    }
    if(id==='cannon'){
      s.rod(iron,[-.204,-.158,.595],[.204,-.158,.595],.199,.199,10);
      for(let n of sides){
        s.rod(copper,[n*.2,-.158,.595],[n*.221,-.158,.595],.168,.166,10);
        s.rod(iron,[n*.222,-.158,.595],[n*.245,-.158,.595],.132,.133,10);
        s.rod(glow,[n*.245,-.158,.595],[n*.248,-.158,.595],.083,.079,10);
      }
    }
    for(const v of sides){
      let k=tube+.097;
      s.horn(ivory,[[0,v*.125,.62,.092],[0,v*k,.915,.075],[0,v*k*1.03,length-.105,.046],[0,v*k*.6,length+.126,0]],6);
      if(id==='arc'||id==='rift')s.horn(copper,[[v*.149,0,.65,.057],[v*.31,.05,1.05,.065],[v*.29,.06,1.34,.05],[v*.13,.04,1.61,0]],6);
      if(id==='cannon')s.rod(iron,[v*.193,-.111,.15],[v*.175,-.108,.815],.081,.09,7);
      if(id==='laser')s.box(black,v*.12,.148,.213,.05,.19,.27,0,.28);
    }
  }else{
    let jaw=wide*.507;
    if(id==='triple'){
      for(let i=-1;i<=1;i++) {
        s.rod(iron,[i*.083,0,.654],[i*.165,0,1.27],.075,.071,7);
        s.rod(i===0?ivory:copper,[i*.147,0,1.172],[i*.165,0,1.26],.09,.094,7);
        s.rod(glow,[i*.165,0,1.26],[i*.165,0,1.279],.052,.054,7);
      }
    }
    if(id==='flame'||id==='hive'){
      s.rod(iron,[0,0,.75],[0,0,1.25],.115,.17,8);
      for(let j=0;j<3;j++)s.rod(j===2?glow:copper,[0,0,.93+j*.109],[0,0,.97+j*.109],.176,.175,8);
      for(const v of sides){
        s.oval(id==='flame'?0xb62f1a:0x47582a,.19*v,-.088,.35,.117,.126,.31);
        for(let k=0;k<3;k++)s.oval(glow,.26*v,-.033,.235+k*.126,.062,.056,.054,0,0,0,0);
      }
    }
    if(id==='hive'){
      for(let j=0;j<6;j++){
        const a=Math.PI*j/3,x=Math.cos(a),y=Math.sin(a);
        s.horn(j%2?0x768139:0x94ad35,[[x*.101,y*.101,.633,.069],[x*.238,y*.238,.92,.121],[x*.204,y*.204,1.144,.059],[x*.17,y*.17,1.384,0]],5);
        s.oval(glow,x*.318,y*.318,.966,.042,.047,.076,0,0,0,0);
        s.rod(black,[x*.101,y*.101,1.21],[x*.105,y*.105,1.314],.057,.059,6);
      }
      s.rod(glow,[0,0,1.238],[0,0,1.336],.057,.051,7);
    }
    if(id==='flame'){
      s.rod(0x8b3424,[0,-.183,.417],[0,-.176,1.046],.079,.059,7);
      s.horn(iron,[[0,-.174,.561,.056],[0,-.262,.876,.034],[0,-.249,1.2,.029],[0,-.173,1.354,.036]],6);
      s.horn(lit(0xff7014,2.24),[[0,-.173,1.356,.043],[0,-.088,1.37,.052],[0,.023,1.454,0]],5);
      for(let j=0;j<3;j++)s.rod(black,[0,.113,.719+j*.151],[0,.201,.672+j*.151],.054,.053);
    }
    if(id==='bite'||id==='rifle'){
      for(const sign of sides){
        let q=sign===1?top:bottom;
        q.horn(themed?tint(steel,.52):black,[[0,0,0,.104*wide],[0,.067*wide,.13*wide,.087*wide],[0,.132*wide,jaw*.7,.064*wide],[0,.078*wide,jaw*.97,.039*wide],[0,0,jaw*1.03,0]].map(([x,y,z,r])=>[x,sign*y,z,r]),7);
        q.horn(ivory,[[0,.046*sign,.025,.075],[0,sign*.17*wide,jaw*.65,.047*wide],[0,sign*.105*wide,jaw,0]],6);
        for(let k=0;k<4;k++){
          let z=(.138+k*.079)*wide;
          q.rod(ivory,[0,sign*.122*wide,z],[0,sign*(k%2?-.012:-.052)*wide,z+.034],.038*wide,0,5);
          if(uniform){
            for(const v of sides){
              q.horn(ivory,[[.044*v,.101*sign,z,.026],[.052*v,.049*sign,z+.025,.017],[.057*v,(k%2?.013:-.017)*sign,z+.031,0]],5);
            }
            if(['frost','swarm','fiend','abyss','dawn','raven','wolf','skull'].includes(outfit))
              q.horn(k%2?trim:ivory,[[0,.156*sign,z,.039],[0,sign*(.286-.013*k),z-.091,0]],4);
          }
        }
      }
      length=jawZ+jaw;
    }
  }
  return {core:s.build(.18),top:top.points.length?top.build():null,bottom:bottom.points.length?bottom.build():null,jawZ,length};
}
export const armory=(built={})=>Object.fromEntries([...order,'ally','dp'].map(n=>[n,built[n]||buildWeapon(n)]));
export function drawGun(put,weap,root,open=0,t=0,modules=null){
  put(weap.core,root);
  if(modules?.visible)put(modules.geo,root);
  if(weap.rotor)put(weap.rotor,root.clone().multiply(matrix(0,0,1.243,0,t*11.5+open*5)));
  const graft=modules?.fangs,mouth=graft?modules.bite:weap;
  if(mouth.top){
    const q=(graft?.239:.06)+open;
    const z=graft?weap.length-.279:weap.jawZ;
    const scale=graft?.86:1;
    put(mouth.top,root.clone().multiply(matrix(0,graft?.091:0,z,0,-q,0,scale)));
    put(mouth.bottom,root.clone().multiply(matrix(0,graft?-.091:0,z,0,q,0,scale)));
  }
}
