(()=>{var qt=Math.PI*2,ve=(s,t,e)=>Math.min(e,Math.max(t,s)),Nn=(s,t,e)=>s+(t-s)*e,Re=(s,t)=>s*s+t*t,re=(s,t)=>Re(s.x-t.x,s.z-t.z),Fn=(s,t)=>Math.atan2(s,t),Be=(s,t)=>Fn(t.x-s.x,t.z-s.z),yn=(s,t)=>Math.atan2(Math.sin(t-s),Math.cos(t-s)),dn=(s,t,e)=>(e=ve((e-s)/(t-s),0,1),e*e*(3-2*e));function ma(s){return()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}var $n=30.5,ff=[[-24,-16,-18,-16,-14,-12,-8,-12,-4,-8,3,-8,6,-11,16,-11,20,-15,27,-15],[-28,8,-21,8,-17,4,-9,4,-6,7,2,7,6,11,14,11,18,7,25,7],[-14,22,-7,22,-3,18,6,18,12,24,26,24],[-27,-23,-17,-23,-14,-26,1,-26,6,-21,15,-21,19,-25,26,-25],[16,-11,16,-4,19,-1,19,6],[-18,-16,-18,-10,-21,-7,-21,7]],lr=[];for(let s of ff)for(let t=0;t<s.length-2;t+=2){let e=s[t],n=s[t+1],i=s[t+2]-e,r=s[t+3]-n,a=Math.hypot(i,r);lr.push({x:e,z:n,dx:i/a,dz:r/a,len:a,yaw:Fn(i,r)})}function On(s,t){let e=9;for(let n=0;n<lr.length;n++){let i=lr[n],r=s-i.x,a=t-i.z;if(Math.abs(r)>i.len+3||Math.abs(a)>i.len+3)continue;let o=ve(r*i.dx+a*i.dz,0,i.len);e=Math.min(e,Re(r-i.dx*o,a-i.dz*o))}return Math.sqrt(e)}var ga=[[-4.3,-2.1,2.15],[7.4,4,2.35],[11,-5,1.65],[-11,-7,2.8],[0,-16,2.8],[-15,11,1.8],[-4,13,1.9],[8,15,1.3],[19,16,2.85],[-25,18,2.9],[-21,26,1.6],[3,27,3.5],[25,-21,2.95],[26,-6,3.35],[-28,-11,2.2],[-7,-21,2.6],[9,-16,1.5],[-14,-19,1.9],[-25,-1,1.85],[14,1.6,1.5]],pi=[["wreck",6,-4.2,-1.03,2,1.65],["wreck",-12,8.8,1.1,1.92,1.7],["wreck",-22.9,-20.3,.55,1.9,1.85],["wreck",22,20,-2,1.93,1.72],["wreck",-4.6,26.7,-.8,1.9,1.72],["wreck",23,-9.9,2.75,1.97,1.69],["bunker",-9.3,-1.8,1.2,2.15,2.55],["bunker",11.6,-25,.34,2.2,2.55],["bunker",13.45,6.4,-2.36,2.24,2.55],["bunker",-14.8,18,-3.05,2.17,2.55],["bunker",-26.3,-7,2,2.27,2.55],["bunker",27.6,2,-1.32,2.28,2.55],["wall",-3.9,-12.95,1.48,1.42,2],["wall",18,-18,-.69,1.62,2],["wall",27,12,0,1.55,2],["wall",-21.9,15,.3,1.6,2],["wall",-10.2,-26.9,-.6,1.5,2],["wall",8.3,22.9,1,1.3,2],["wall",-2.6,16.6,.7,1.2,2],["hedgehog",-5.4,2.55,-.2,.77,.96],["hedgehog",8.6,-8.35,1,.78,1],["hedgehog",-14.6,-6,2,.8,1],["hedgehog",-1,-22.7,.3,.74,.96],["hedgehog",4.8,14.7,2.2,.77,.96],["hedgehog",21.62,3,.65,.8,1],["hedgehog",-19,11,2.5,.8,.96],["hedgehog",-5.2,9.8,1.2,.75,.96],["hedgehog",9.8,2,.8,.82,1],["hedgehog",-14,25,.6,.76,.95],["hedgehog",18,26,1.5,.76,.95],["hedgehog",-27,2,1,.75,.97],["sacks",-2.6,4.8,1.58,1.04,.67],["sacks",-2,-6,1.57,1.08,.67],["sacks",1,-6,1.57,1.05,.67],["sacks",-11.2,2,1.58,1.1,.67],["sacks",-13.9,2,1.58,1.1,.67],["sacks",10.6,9.1,1.65,1.08,.67],["sacks",14,-7.6,0,1,.67],["sacks",4.6,-15,2.27,1.1,.65],["sacks",-22.7,-11.7,.29,1.1,.67],["sacks",-12,14.2,1.29,1,.67],["sacks",19.6,-12.1,2.41,1,.67],["sacks",-6,-17,1.32,1,.67],["sacks",-24,21.6,.5,1,.67],["sacks",-1,21,1.5,1.1,.67]].map(([s,t,e,n,i,r])=>({kind:s,x:t,z:e,yaw:n,r:i,h:r}));function pf(s,t,e=On(s,t)){let n=.13*Math.sin(s*.24+t*.19)+.09*Math.cos(t*.38-s*.13)+.05*Math.sin(s*.73)*Math.cos(t*.75);n+=-.94*(1-dn(.76,1.42,e))+.24*(1-dn(.04,.65,Math.abs(1.58-e)));for(let[i,r,a]of ga){if(Math.abs(i-s)>a*1.35||Math.abs(r-t)>a*1.35)continue;let o=Math.hypot(i-s,r-t)/a;n+=a*(.09*(1-dn(0,.35,Math.abs(o-.91)))-.26*(1-dn(.15,.88,o)))}return n}var fn=44,qe=fn*4,pa=new Float32Array((qe+1)**2),mf=new Float32Array(pa.length);for(let s=0;s<pa.length;s++){let t=s%(qe+1)*.5-fn,e=Math.floor(s/(qe+1))*.5-fn,n=On(t,e);pa[s]=pf(t,e,n),mf[s]=n}function Pt(s,t,e=pa){s=ve((s+fn)*2,0,qe-.001),t=ve((t+fn)*2,0,qe-.001);let n=(t|0)*(qe+1)+(s|0);return Nn(Nn(e[n],e[n+1],s%1),Nn(e[n+qe+1],e[n+qe+2],s%1),t%1)}function cr(s,t,e=.4){return!pi.some(n=>Re(s-n.x,t-n.z)<(n.r+e)**2)}function gs(s,t=!1){if(!t)for(let e=0;e<2;e++)for(let n of pi){let i=s.x-n.x,r=s.z-n.z,a=s.r+n.r;if(Math.abs(i)>a||Math.abs(r)>a||s.h>n.h)continue;let o=i*i+r*r;if(o<a*a){let l=a/Math.sqrt(o||1);s.x=n.x+(o?i*l:a),s.z=n.z+r*l}}s.x=ve(s.x,-$n,$n),s.z=ve(s.z,-$n,$n)}function Rl(s,t,e,n){let i=Math.sin(t),r=Math.cos(t),a=4,o=null;for(let u of pi){let h=u.x-s.x,d=u.z-s.z;if(Math.abs(h)>6||Math.abs(d)>6)continue;let f=u.r+s.r+.09,g=h*i+d*r;g<0||g>a||Math.abs(i*d-r*h)>f||g>Math.hypot(e-s.x,n-s.z)||(o=u,a=g)}if(!o)return s.steering=0,t;let l=Math.sin(t-Be(s,o))>0?1:-1;(!s.steering||s.avoidingX!==o.x||s.avoidingZ!==o.z)&&(s.steering=l,s.avoidingX=o.x,s.avoidingZ=o.z);let c=o.r+s.r+.18;return Be(s,o)+s.steering*Math.asin(Math.min(1,c/Math.sqrt(re(s,o))))}var gf=pi.filter(s=>s.h>=1.55);function hr(s,t,e,n,i,r,a=e){let o=Pt(s,t)+e,l=Pt(s+n*r,t+i*r)+a,c=r;for(let u of gf){let h=u.x-s,d=u.z-t,f=h*n+d*i;if(f<.1||f>c+u.r)continue;let g=u.kind==="wall"?u.r*.78:u.r,x=g*g-(h*i-d*n)**2;if(x<=0)continue;let m=f-Math.sqrt(x);if(m>=c||m<0)continue;let p=Nn(o,l,Math.min(1,f/Math.max(.01,r)));Pt(u.x,u.z)+u.h>p+.01&&(c=m)}return c}function ur(s,t,e){let n=t.x-s.x,i=t.z-s.z,r=Math.hypot(n,i)||.001;return hr(s.x,s.z,s.h+e,n/r,i/r,r,t.h+t.r)>=r-.11}var ps=.75,Le=81,ms=40,fa=new Float32Array(Le**2),Eh=!1,Ah=s=>[(s%Le-ms)*ps,(Math.floor(s/Le)-ms)*ps],Ch=(s,t)=>ve(Math.round(s/ps)+ms,0,Le-1)+Le*ve(Math.round(t/ps)+ms,0,Le-1),or=new Int16Array(Le*Le),Cl=new Int16Array(Le*Le);function xf(s,t){if(!Eh){for(let c=0;c<Le**2;c++){let[u,h]=Ah(c),d=5;for(let f of pi){let g=u-f.x,x=h-f.z;Math.abs(g)>5||Math.abs(x)>5||(d=Math.min(d,Math.sqrt(g*g+x*x)-f.r))}fa[c]=d}Eh=!0}let e=Ch(s.x,s.z),n=Ch(t.x,t.z),i=e,r=1/0,a=0,o=1;for(Cl[0]=e,or.fill(-1),or[e]=e;a<o;){let c=Cl[a++],u=c%Le,h=Math.floor(c/Le),d=(u-ms)*ps-t.x,f=(h-ms)*ps-t.z,g=d*d+f*f;if(g<r&&(r=g,i=c),c===n||r<.81)break;for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++){if(u+x<0||u+x>=Le||h+m<0||h+m>=Le)continue;let p=c+x+Le*m;or[p]>=0||fa[p]<s.r+.079||c!==e&&x&&m&&Math.min(fa[c+x],fa[c+Le*m])<s.r-.106||(or[p]=c,Cl[o++]=p)}}let l=[];for(let c=i;c!==e;c=or[c])l.push(Ah(c));return l.reverse(),l.slice(0,14)}function Rh(s,t,e,n){if((!s.checkAt||s.age>=s.checkAt)&&(s.checkAt&&s.movingSince>=.63&&s.lastDistance-n<.29&&n>2.07&&(s.route=xf(s,t)),s.checkAt=s.age+1.18,s.movingSince=0,s.lastDistance=n),s.route?.length){for(;s.route.length&&Re(s.x-s.route[0][0],s.z-s.route[0][1])<.111;)s.route.shift();if(s.route.length)return Fn(s.route[0][0]-s.x,s.route[0][1]-s.z)}return Rl(s,e,t.x,t.z)}var ye={rifle:{name:"Живой автомат",short:"Автомат",wave:1,color:"#ffc857",damage:17,rate:7.2,range:15,info:"Точная стрельба без перезарядки. С каждым пятым выстрелом пуля пробивает строй."},triple:{name:"Трезубец",wave:1,color:"#ffbd49",damage:14,rate:5.1,range:13,info:"Три ствола бьют веером. В упор все три пули попадают в одну цель."},bite:{name:"Кусака",wave:1,color:"#e6ff59",damage:24,rate:5.3,range:12.5,info:"Костяные пули. Вблизи челюсти рвут целую группу и лечат бойца."},flame:{name:"Огнемёт",wave:2,color:"#ff682d",damage:14,rate:10,range:7.5,info:"Конус огня поджигает всех перед тобой. Враги продолжают гореть 2,5 с."},laser:{name:"Лазерный автомат",short:"Лазер",wave:2,color:"#53fcf4",damage:17,rate:11,range:17,info:"Быстрые световые импульсы. Каждый прошивает до трёх целей."},beam:{name:"Излучатель",wave:3,color:"#8affda",damage:12,rate:14,range:18,info:"Сплошной луч пронзает строй. До ×2,2 урона, если не отпускать огонь."},cannon:{name:"Лазерная пушка",short:"Лаз. пушка",wave:3,color:"#54aeff",damage:172,rate:1.2,range:18,info:"Тяжёлое ядро взрывается при попадании. Бьёт по всей группе в радиусе 3,8 м."},arc:{name:"Громовой угорь",short:"Угорь",wave:4,color:"#bd9bff",damage:75,rate:3,range:14,info:"Разряд перескакивает между пятью противниками. Оглушает на мгновение."},hive:{name:"Матка",wave:5,color:"#e1ff65",damage:48,rate:3.2,range:14,info:"Два роя живых осколков сами ищут добычу. Укусом питают симбионта."},rift:{name:"Сингулярность",short:"Разлом",wave:7,color:"#ff68b9",damage:129,rate:1.35,range:18,info:"Разрывы стягивают врагов и наносят повторный урон. Удар действует и в воздухе."}},dr=Object.keys(ye),Zn={beetle:{name:"Жнец",hp:42,speed:2.9,damage:9,r:.45,reach:.37,cd:1.18,color:13383969},skitter:{name:"Бегун",hp:30,speed:4.75,damage:7,r:.34,reach:.29,cd:.95,color:16028458},wing:{name:"Ночная тень",hp:49,speed:3.65,damage:8,r:.45,reach:6.3,cd:2.8,fly:2.3,color:15159463},demon:{name:"Рогач",hp:128,speed:2.32,damage:16,r:.64,reach:.8,cd:1.65,color:16472609},spitter:{name:"Плевун",hp:94,speed:2.05,damage:13,r:.56,reach:8,cd:2.5,color:10735164},horror:{name:"Ловчий",hp:182,speed:2.64,damage:17,r:.7,reach:3.3,cd:2.3,fly:2.75,color:9591550},titan:{name:"Костолом",hp:351,speed:1.85,damage:23,r:.92,reach:2,cd:2.1,color:16201257},boss:{name:"Владыка разлома",hp:1450,speed:2.25,damage:28,r:1.36,reach:3.45,cd:2.7,color:16726546}},Bn={force:{name:"Костяные шипы",icon:"bolt",n:16,stat:"к урону",unit:"%"},speed:{name:"Второе сердце",icon:"fast",n:12,stat:"к темпу стрельбы",cap:5,unit:"%"},range:{name:"Зрачок",icon:"eye",n:14,stat:"к дальности",unit:"%",cap:4},crit:{name:"Кровавая метка",icon:"cross",n:9,stat:"к шансу двойного урона",unit:"%",cap:5},shell:{name:"Панцирь",icon:"shield",n:5,stat:"к защите от ударов",unit:"%",cap:4},hp:{name:"Живые бинты",icon:"heart",n:21,stat:"к запасу здоровья и лечение",unit:"",cap:5},pull:{name:"Щупальца",icon:"magnet",n:1.4,stat:"к радиусу сбора останков",unit:" м",cap:4},rush:{name:"Стальные жилы",icon:"step",n:9,stat:"к скорости бега",unit:"%",cap:4},heal:{name:"Голод",icon:"drop",n:1,stat:"здоровья за убийство",unit:"",cap:2,wave:2},splash:{name:"Споровый взрыв",icon:"burst",n:9,stat:"урона вокруг жертвы при убийстве",unit:"%",cap:3,wave:3}},Ih=["#f3d8ac","#71e5d9","#ffc54e","#ff8050"],Ph=["Обычное","Редкое","Ценное","Легендарное"];function fr(s){let t=ye[s.form],e=s.stats;return{rate:t.rate*(1+e.speed*.01),damage:t.damage*(1+e.force*.01),range:t.range*(1+e.range*.01),crit:Math.min(.95,.05+e.crit*.01)}}function Il(s,t,e){let n=s.player,i=dr.filter(c=>c!==n.form&&ye[c].wave<=s.wave),r=Object.keys(Bn).filter(c=>(!Bn[c].cap||n.levels[c]<Bn[c].cap)&&(Bn[c].wave||1)<=s.wave),a=c=>c.splice(Math.floor(e()*c.length),1)[0],o=[],l=s.level===1||t>=2&&e()<.5||s.firstOfWave?2:1;for(;i.length&&o.length<l;){let c=i.filter(h=>ye[h].wave===s.wave&&!s.forms.includes(h)),u=c.length?a(c):a(i);i=i.filter(h=>h!==u),o.push({key:u,grade:t,form:!0})}for(;o.length<3;){if(!r.length){o.push({key:a(i),grade:t,form:!0});continue}let c=a(r);n.hp<n.maxHp*.38&&!o.some(d=>d.key==="hp")&&r.includes("hp")&&(c="hp",r.splice(r.indexOf("hp"),1));let u=Bn[c].n,h=c==="pull"?Math.round(u*(1+.36*t)*10)/10:Math.round(u*(1+.38*t));o.push({key:c,grade:t,bonus:h})}return o}var _a=1/60,pr=$n,Lh=()=>Object.fromEntries(Object.keys(Bn).map(s=>[s,0])),Ll=()=>({x:0,z:0,trigger:!1,manual:!1,yaw:0,jump:!1}),Pl=(s,t,e)=>({x:s,z:t,r:e,h:0,vy:0,a:Math.PI,walk:0,motion:0,flash:0,recoil:0,cd:0,dead:!1});function _f(s,t,e,n){let i=t==="tank",r=t==="plane",a=i?315:r?94:85,o={...Pl(e,n,i?1.48:r?.85:.38),id:s.serial++,kind:t,hp:a,maxHp:a,cd:.4+s.serial%3*.25,homeX:e,homeZ:n,dir:e<0?1:-1,turret:Math.PI,attack:0,h:r?5:0};return s.allies.push(o),o}function vf(s){let t=[[-4,4],[6,-.6],[-6,-5],[1,-10],[9,8],[-12,-10],[-14,4],[3,11],[13,-10]],e=i=>s.allies.filter(r=>r.kind===i&&!r.dead);function n(i,r,a){let o=e(i).length;for(let[l,c]of a){if(o>=r)break;e(i).some(u=>u.homeX===l&&u.homeZ===c)||(_f(s,i,l,c),o++)}}n("soldier",Math.min(6+Math.floor(s.wave/3),9),t),n("tank",2,[[12.4,-1.21],[-10.7,-8.91]]),n("plane",2,[[-24,-6],[32,6]])}var yf=[[-2.7,.55],[9.5,-2.6],[-4.6,-12],[-17,7.7],[16.5,12],[-6,21],[13,-17],[26,2.9]],xa=class{constructor(t=null,e=Date.now()>>>0){if(this.fx=[],this.s=t||{seed:e,time:0,serial:1,phase:"fight",wave:1,waveTime:0,rest:0,total:0,spawned:0,spawnCD:0,score:0,kills:0,alliedKills:0,bosses:0,level:1,xp:0,need:13,rerolls:1,firstOfWave:!0,combo:0,comboTime:0,peak:0,forms:["rifle"],offering:null,source:"",player:{...Pl(0,0,.41),id:0,kind:"player",hp:110,maxHp:110,invul:0,dir:-2.196,a:-2.196,shots:0,form:"rifle",stats:Lh(),levels:Lh(),focus:0,jumpCD:0,target:-1,trigger:!1},foes:[],loot:[],allies:[],corpses:[],shots:[],zones:[],strikes:[],artillery:8,dropCounter:0},this.rng=()=>(this.s.seed=Math.imul(1664525,this.s.seed)+1013904223>>>0)/4294967296,this.stats=fr(this.s.player),!t){this.nextWave(1);for(let[n,i]of yf)this.drop("gun",n,i,1,0,!0);for(let[n,i]of[[5,2.6],[-9,-9],[0,12.7],[-17,12],[22,-7]])this.drop("aid",n,i,32,0,!0);for(let n=0;n<4;n++)this.spawn()}}event(t,e={}){this.fx.length<420&&this.fx.push({t,...e})}notice(t,e="info"){this.event("notice",{text:t,k:e})}nextWave(t){let e=this.s;if(e.wave=t,e.artillery=t===1?6.4:3.8+e.wave%3,e.phase="fight",e.waveTime=0,e.rest=0,e.firstOfWave=!0,e.spawnCD=.45,e.total=12+t*4+Math.floor(t**1.3*.7),e.spawned=0,e.rerolls=1,vf(e),t>1){for(let n of e.allies)n.hp=Math.min(n.hp+n.maxHp*.28,n.maxHp);for(let n of e.loot)n.kind==="gun"&&(n.grade=Math.max(n.grade,Math.min(3,Math.floor(t/4))));t%2===0&&!e.loot.some(n=>n.kind==="gun"&&re(n,e.player)<202)&&this.dropNearby("gun",6+this.rng()*3,1,this.grade()),this.event("wave",{n:t,boss:t%5===0})}}grade(){return ve(Math.floor((this.s.wave-1)/3+this.rng()*.97),0,3)}drop(t,e,n,i,r=0,a=!1){let o=this.s;if(t==="bio"&&o.loot.length>=115){let c=o.loot.find(u=>u.kind==="bio");if(c){c.value+=i,c.life=40;return}}let l={id:o.serial++,kind:t,x:e,z:n,r:.12,h:0,value:i,grade:r,life:a?-1:t==="gun"?50:36};gs(l),o.loot.push(l)}dropNearby(t,e,n,i){let r=this.s.player,a,o;for(let l=0;l<14;l++){let c=this.rng()*qt;if(a=r.x+e*Math.sin(c),o=r.z+e*Math.cos(c),Math.max(Math.abs(a),Math.abs(o))<pr-.8&&cr(a,o,.65))break}this.drop(t,a,o,n,i)}open(t,e){let n=this.s;n.source=e,n.offering=Il(n,t,this.rng),n.player.trigger=!1,n.player.focus=0,this.event("pickup",{kind:"gun"})}reroll(){let t=this.s;if(!t.offering||t.rerolls<1)return!1;let e=t.offering.map(n=>n.key);for(let n=0;n<8;n++){let i=Il(t,t.offering[0].grade,this.rng);if(t.offering=i,!i.every(r=>e.includes(r.key)))break}return t.rerolls--,!0}choose(t){let e=this.s,n=e.offering?.[t],i=e.player;return n?(n.form?(i.form=n.key,e.forms.includes(n.key)||e.forms.push(n.key),i.cd=0,i.focus=0,i.shots=0,this.notice(ye[n.key].name,"evolve")):(i.levels[n.key]++,i.stats[n.key]+=n.bonus,n.key==="hp"&&(i.maxHp+=n.bonus,i.hp=Math.min(i.maxHp,i.hp+n.bonus+25)),this.notice(Bn[n.key].name,"evolve")),e.level++,e.offering=null,e.firstOfWave=!1,i.invul=Math.max(.69,i.invul),this.stats=fr(i),this.event("evolve",{x:i.x,z:i.z,form:i.form}),!0):!1}collect(t){let e=this.s,n=e.player;for(let i=e.loot.length-1;i>=0;i--){let r=e.loot[i],a=r.kind==="bio",o=r.kind==="aid";if(r.life>=0&&(r.life-=t)<=0){e.loot.splice(i,1);continue}if(o&&n.hp>=n.maxHp)continue;let l=Math.sqrt(re(r,n)),c=a?2.9+n.stats.pull:o?1.1:1.08;if(!(l>c)){if(a&&l>.6){let u=Math.min(1,t*(6+9/l));r.x+=(n.x-r.x)*u,r.z+=(n.z-r.z)*u;continue}if(e.loot.splice(i,1),o){let u=Math.min(n.maxHp-n.hp,r.value);n.hp+=u,this.event("pickup",{kind:"aid"}),this.event("number",{x:n.x,z:n.z,amount:Math.ceil(u),heal:!0})}else if(a)e.xp+=r.value,this.event("pickup",{kind:"bio"});else{this.open(r.grade,"Оружие найдено");return}}}e.xp>=e.need&&(e.xp-=e.need,e.need=Math.min(15+Math.floor(e.total*(2+e.wave/6)*.86),Math.ceil(e.need*1.38+5)),this.open(this.grade(),"Биомасса собрана"))}spawn(){let t=this.s,e=t.player,n=t.wave,i=t.spawned,r=this.rng,a="beetle",o=r();n%5===0&&i===2?a="boss":n>=3&&(i===6||o<.058)?a="titan":n>=3&&o<.16?a="horror":n>=2&&o<.28?a="spitter":i===5||i===t.total-1||n>=2&&o<.44?a="demon":i===3||o<.61&&i>4?a="wing":i>2&&o<.77&&(a="skitter");let l=Zn[a],c=l.fly||0,u=a==="boss",h=!u&&n>=4&&r()<Math.min(.25,n*.012),d=h?1.24:.92+r()*.16,f,g;if(n===1&&i<4)[f,g]=[[-2.8,-4.4],[4,3.3],[3.1,-6],[-7.2,-4.8]][i];else{let y=i%7===6&&t.allies.find(v=>v.kind!=="plane"&&re(v,e)<220)||e;for(let v=0;v<25;v++){let _=r()*qt,T=(u?10:8.74)+r()*5;if(f=ve(y.x+T*Math.sin(_),-pr,pr),g=ve(y.z+T*Math.cos(_),-pr,pr),Re(f-e.x,g-e.z)>74&&cr(f,g,l.r*d+.12))break}}let x=1.08+.195*(n-1)+.028*(n-1)**2,m=Math.ceil(l.hp*x*(h?1.85:1)),p={...Pl(f,g,l.r*d),kind:a,id:t.serial++,elite:h,size:d,hp:m,maxHp:m,speed:l.speed*(1+Math.min(.86,(n-1)*.047))*(h?1.13:1),damage:Math.round(l.damage*(1+(n-1)*.085)*(h?1.35:1)),hunter:!(i===3||i%5===2||i%5===4||i%7===6),fly:c,h:c,cd:.4+r()*.7,walk:r()*6,wind:0,stun:0,burn:0,ember:0,age:0,a:Fn(e.x-f,e.z-g),victim:0,charge:0,chargeCD:u?4:7+r()*5,roar:0};return gs(p,!!c),t.foes.push(p),t.spawned++,this.event("spawn",{x:p.x,z:p.z,giant:u}),u&&this.notice(Zn.boss.name,"danger"),p}damage(t,e,n=!1,i=!1,r=!0){if(t.dead)return;let a=this.s,o=a.player;if(e=Math.max(1,Math.round(e)),t.hp-=e,t.flash=.105,n&&this.event("number",{x:t.x,z:t.z,h:t.h,amount:e,crit:i}),t.hp>0)return;t.dead=!0;let l=t.kind==="boss",c=t.kind==="titan"||t.kind==="horror",u=l?16:t.elite?6:c?4:t.kind==="demon"?2:1;this.event("kill",{x:t.x,z:t.z,h:t.h,kind:t.kind,size:t.r,color:Zn[t.kind].color}),n?(a.kills++,a.combo=a.comboTime>0?a.combo+1:1,a.comboTime=2.6,a.peak=Math.max(a.combo,a.peak),a.score+=u*(100+a.wave*5+Math.min(10,a.combo-1)*10),o.hp=Math.min(o.maxHp,o.hp+o.stats.heal)):(a.alliedKills++,a.score+=u*20),a.corpses.push({x:t.x,z:t.z,a:t.a,kind:t.kind,size:t.size,life:9}),a.corpses.length>18&&a.corpses.shift(),l&&a.bosses++,this.drop("bio",t.x,t.z,u+Math.floor((a.wave-1)/6),this.grade()),a.dropCounter++,l||a.dropCounter>=a.total+3?(this.drop("gun",t.x+.22,t.z-.28,1,l?3:this.grade()),a.dropCounter=0):this.rng()<(o.hp<o.maxHp*.4?.085:.03)&&this.drop("aid",t.x-.28,t.z,20+Math.min(20,a.wave*2)),n&&r&&o.stats.splash>0&&this.blast(t.x,t.z,2.65,t.maxHp*o.stats.splash*.01,!0,"spore",!1)}hurt(t,e,n=!1){if(t.dead)return;let i=this.s,r=i.player;if(t===r){if(r.invul>0||r.h>.53&&!n)return;r.invul=.52,e=Math.max(1,Math.round(e*(1-Math.min(.72,r.stats.shell*.01))*(On(r.x,r.z)<1?.78:1))),this.event("hurt",{amount:e})}if(t.hp-=e,t.flash=.18,t.hp>0)return;if(t.dead=!0,t.hp=0,t===r){i.phase="dead",this.event("end");return}let a=t.kind==="soldier";this.event("kill",{x:t.x,z:t.z,h:t.h,kind:t.kind,size:t.r,color:a?11217698:16751930}),i.corpses.push({x:t.x,z:t.z,a:t.a,kind:t.kind,size:1,life:24}),a&&this.rng()<.074?this.drop("gun",t.x,t.z,1,this.grade()):this.drop("bio",t.x,t.z,2,this.grade())}blast(t,e,n,i,r,a="blast",o=!0){this.event("blast",{x:t,z:e,r:n,style:a});for(let l of this.s.foes){let c=Math.sqrt(Re(l.x-t,l.z-e));!l.dead&&c<n+l.r&&this.damage(l,i*(1-.4*Math.min(1,c/n)),r,!1,o)}}nearest(t,e,n=null){let i=e*e,r=null;for(let a of this.s.foes){if(a.dead||n?.includes(a))continue;let o=re(t,a);o<i&&(n||ur(t,a,t.kind==="tank"?1.69:t.kind==="plane"?1:1.24))&&(i=o,r=a)}return r}ray(t,e,n,i,r,a,o,l,c,u,h=!1){let d=Math.sin(t),f=Math.cos(t),g=u,x=i,m=[];for(let T of this.s.foes){if(T.dead)continue;let E=T.x-e,A=T.z-n,R=d*E+f*A;R<-.05||R>i+T.r||Math.abs(f*E-d*A)>T.r+r||m.push({e:T,d:R})}m.sort((T,E)=>T.d-E.d);let p=m[0]?.e,y=p?Math.max(.08,m[0].d):i,v=p?p.h+p.r*1.15:u,_=hr(e,n,u,d,f,y,v);if(_<y-.06)m.length=0,x=_,this.event("spark",{x:e+d*x,z:n+f*x,h:u,color:16763254});else if(a>1&&y<i){x=hr(e,n,u,d,f,i,Math.max(v,u));for(let T=1;T<m.length;T++)if(m[T].d>x){m.length=T;break}x=Math.max(x,y)}for(let T=0;T<Math.min(m.length,a);T++){let{e:E,d:A}=m[T];g=E.h+E.r*1.15,T===a-1&&(x=A),this.damage(E,o,l,h)}return this.event("ray",{x:e,z:n,h:u,x2:e+d*x,z2:n+f*x,h2:g,style:c,hit:m.length>0,a:t}),m[0]?.e}projectile(t,e,n,i,r,a,o=null,l=1.1){let c=Math.sin(e),u=Math.cos(e),h=o?Math.sqrt(re(t,o)):r,d=hr(t.x,t.z,t.h+l,c,u,r,o?o.h+o.r:1);this.s.shots.push({cap:d,x:t.x,z:t.z,h:t.h+l,dx:c,dz:u,a:e,kind:a,endH:o?o.h+o.r:1,startH:t.h+l,target:o?.id??-1,dist:h,travel:0,speed:i,range:r,damage:n,life:r/i+1})}fire(t){let e=this.s,n=t.form,i=t.a,r=this.rng()<this.stats.crit,{range:a,rate:o}=this.stats,l=this.stats.damage*(r?2:1),c=t.h+1.24;t.shots++,t.recoil=.12,t.cd+=1/o,this.event("fire",{kind:n,x:t.x,z:t.z,h:c,a:i});let u=(h,d,f,g=l,x=n)=>this.ray(h,t.x,t.z,a,d,f,g,!0,x,c,r);switch(n){case"rifle":u(i,.13,t.shots%5===0?5:1);break;case"triple":for(let h=-1;h<=1;h++)u(i+.2*h,.16,1);break;case"bite":{let h=!1;for(let d of e.foes)!d.dead&&re(t,d)<(3+d.r)**2&&(Math.abs(yn(i,Be(t,d)))<1.24||re(t,d)<1)&&(this.damage(d,l*1.52,!0,r),h=!0);h?(t.hp=Math.min(t.maxHp,t.hp+1.25),this.event("bite",{x:t.x,z:t.z,a:i})):u(i,.28,2);break}case"flame":for(let h of e.foes)!h.dead&&re(t,h)<(a+h.r)**2&&(Math.abs(yn(i,Be(t,h)))<.49||re(t,h)<1)&&ur(t,h,1.14)&&(this.damage(h,l,!0,r),h.burn=2.5,h.firePower=this.stats.damage*.78);this.event("flame",{x:t.x,z:t.z,h:c,a:i,range:a});break;case"laser":u(i,.16,3);break;case"beam":u(i,.29,99,l*(1+Math.min(1.2,t.focus*.6)));break;case"rift":case"cannon":this.projectile(t,i,l,n==="rift"?18:27,a,n,e.foes.find(h=>h.id===t.target),1.24);break;case"arc":{let h=u(i,.44,1),d=[];for(;h&&d.length<4;){d.push(h),h.stun=.25;let f=this.nearest(h,5.5,d);f&&(this.event("ray",{x:h.x,z:h.z,h:h.h+.7,x2:f.x,z2:f.z,h2:f.h+.7,style:"arc",hit:!0}),this.damage(f,l*.84**d.length,!0,r)),h=f}break}case"hive":for(let h of[-1,1])this.projectile(t,i+h*.34,l,12,a,"hive",e.foes.find(d=>d.id===t.target));break}}avoidTanks(t){for(let e of this.s.allies){if(e.kind!=="tank"||e.dead||re(e,t)>18)continue;let n=t.x-e.x,i=t.z-e.z,r=n-ve(n,-.88,.88),a=i,o=Math.sqrt(Re(r,a)),l=t.r+1.38;o<l&&(t.x+=r*(l-o)/(o||1),t.z+=(o?a/o:1)*(l-o))}}updatePlayer(t,e){let n=this.s,i=n.player;i.cd=Math.max(-t,i.cd-t),i.recoil=Math.max(0,i.recoil-t),i.flash=Math.max(0,i.flash-t),i.invul=Math.max(0,i.invul-t),i.jumpCD=Math.max(0,i.jumpCD-t),e.jump&&i.jumpCD<=0&&i.h<=0&&(i.vy=9.4,i.jumpCD=1.12,this.event("jump",{x:i.x,z:i.z})),(i.vy>0||i.h>0)&&(i.vy-=24*t,i.h+=i.vy*t,i.h<=0&&(i.h=0,i.vy=0,this.event("land",{x:i.x,z:i.z})));let r=Math.hypot(e.x,e.z),a=5.25*(1+i.stats.rush*.01)*(i.h>0?1.12:1),o=a*t/Math.max(1,r);i.x+=e.x*o,i.z+=e.z*o,this.avoidTanks(i),gs(i),i.motion=Math.min(1,r),r>.04&&(i.dir=Fn(e.x,e.z),i.walk+=Math.min(1,r)*t*a*2.73),i.trigger=e.trigger;let l=null;if(e.trigger){if(e.manual){i.a=e.yaw;let c=this.stats.range**2;for(let u of n.foes){let h=re(i,u);!u.dead&&h<c&&ur(i,u,1.24)&&Math.abs(yn(i.a,Be(i,u)))<Math.atan2(u.r+.15,Math.sqrt(h))&&(l=u,c=h)}}else l=this.nearest(i,this.stats.range),l&&(i.a=Be(i,l));i.target=l?.id??-1,i.focus+=t,i.cd<=0&&this.fire(i)}else i.focus=0,i.target=-1,r>.04&&(i.a+=yn(i.a,i.dir)*Math.min(1,t*12));i.pitch=(i.pitch||0)+(this.aimPitch(i,l)-(i.pitch||0))*Math.min(1,t*20)}aimPitch(t,e){if(!e)return 0;let n=Pt(e.x,e.z)+e.h+e.r-Pt(t.x,t.z)-t.h-1.21;return ve(-Math.atan2(n,Math.max(1.1,Math.sqrt(re(t,e)))),-.45,.276)}updateAllies(t){let e=this.s,n=e.player;for(let i of e.allies){if(i.dead)continue;let r=i.kind==="tank",a=i.kind==="plane";i.cd-=t,i.flash=Math.max(0,i.flash-t),i.recoil=Math.max(0,i.recoil-t),i.attack=Math.max(0,i.attack-t);let o=this.nearest(i,a?12:r?16:9.2);if(i.motion=0,a)i.h=5.9+Math.sin(i.walk)*.65,i.x+=i.dir*t*9.2,i.z+=Math.sin(i.walk*.4)*.6*t,i.a=i.dir*Math.PI/2,i.walk+=t,Math.abs(i.x)>44&&(i.x=-i.dir*43,i.z=ve(n.z+(this.rng()-.5)*18,-30,30),i.dir===1&&this.event("plane"));else if(r)i.x=i.homeX+Math.sin(e.time*.29+i.homeX)*1.73,i.z=i.homeZ+.25*Math.cos(e.time*.29),i.a=1.57,i.motion=.12,o&&(i.turret+=yn(i.turret,Be(i,o))*Math.min(1,t*2.7));else{let c=i.homeX+Math.cos(e.time*.49+i.id)*1.4,u=i.homeZ+Math.sin(i.id+e.time*.49)*1.25;if(re(n,i)>196&&(c=n.x+Math.cos(i.id*2)*5,u=n.z+Math.sin(i.id*2)*5),o&&re(i,o)<4.9&&(c=i.x+(i.x-o.x)*2,u=i.z+(i.z-o.z)*2),Re(c-i.x,u-i.z)>.24){let h=Rl(i,Fn(c-i.x,u-i.z),c,u),d=t*(o?1.6:2.6);i.x+=Math.sin(h)*d,i.z+=Math.cos(h)*d,this.avoidTanks(i),gs(i),i.walk+=d*3,i.motion=.73,i.dir=h}i.a=o?Be(i,o):i.dir||0,i.pitch=this.aimPitch(i,o)}if(!o||i.cd>0||r&&Math.abs(yn(i.turret,Be(i,o)))>.19)continue;i.recoil=.14,i.attack=.23;let l=1+.062*(e.wave-1);if(r)this.projectile(i,Be(i,o),60*l,16,16,"shell",o,1.58),i.cd=4.1,this.event("tank",{x:i.x,z:i.z});else{let c=Be(i,o)+(this.rng()-.5)*(a?.075:.19);this.ray(c,i.x,i.z,a?13:10,.07,1,(a?10:5)*l,!1,a?"strafe":"ally",i.h+1.17),i.cd=a?.36:.79+this.rng()*.68}}}targetFor(t){let e=this.s;if(t.hunter||t.kind==="boss")return e.player;let n=e.player,i=re(t,n)*1.06;for(let r of e.allies){if(r.dead||r.kind==="plane"&&!t.fly&&t.kind!=="spitter"||t.kind==="boss")continue;let a=re(t,r)*(r.kind==="plane"?.32:1);a<i&&(i=a,n=r)}return n}windUp(t,e){let n=t.kind==="boss",i=t.kind==="titan",r=t.kind==="horror";if(t.wind=n?1.12:i?.85:r?.78:t.kind==="demon"?.47:t.kind==="spitter"?.61:.32,t.maxWind=t.wind,t.victim=e.id,t.tx=e.x,t.tz=e.z,t.a=Be(t,e),n||i||r){let a=n?4.2:i?2.65:2.16;this.s.strikes.push({x:t.tx,z:t.tz,r:a,life:t.wind,span:t.wind,source:t.id})}}swing(t,e){let n=Zn[t.kind],i=t.kind==="boss";if(t.cd=n.cd,t.recoil=.26,t.kind==="wing"||t.kind==="spitter"){if(e&&!e.dead){let r=e.kind==="plane",a=r?Fn(e.x-t.x+e.dir*9.2*Math.sqrt(re(t,e))/15,e.z-t.z):Be(t,e);this.projectile(t,a,t.damage,r?15:t.fly?6.3:7.5,14,t.fly?"venom":"acid",e,t.fly?.06:.76)}}else if(i||t.kind==="titan"||t.kind==="horror"){let r=i?4.2:t.kind==="titan"?2.65:2.16;this.event("blast",{x:t.tx,z:t.tz,r,style:"enemy"});for(let a of[this.s.player,...this.s.allies])Re(a.x-t.tx,a.z-t.tz)<(r+a.r*.35)**2&&a.kind!=="plane"&&this.hurt(a,t.damage);if(i)for(let a=0;a<12;a++)this.projectile(t,qt*a/12+t.a,Math.ceil(t.damage*.52),5,13,"acid",null,.6)}else e&&!e.dead&&re(t,e)<(t.r+e.r+n.reach+(e.kind==="tank"?1.19:.38))**2&&this.hurt(e,t.damage)}updateFoes(t){let e=this.s;for(let n=0;n<e.foes.length;n++){let i=e.foes[n];if(i.dead)continue;let r=Zn[i.kind],a=i.kind==="boss";if(i.age+=t,i.cd-=t,a&&i.age>1.3&&i.roar<=0){for(let h=0;h<13;h++)this.projectile(i,h*qt/13+i.age,Math.ceil(i.damage*.64),5.22,15,"acid",null,.75);i.roar=4.8,this.event("warning")}if(i.roar-=t,i.chargeCD-=t,i.motion=0,i.stun-=t,i.flash=Math.max(0,i.flash-t),i.recoil=Math.max(0,i.recoil-t),i.fly&&(i.h=i.fly+Math.sin(i.age*3+i.id)*.28),i.burn>0&&(i.burn-=t,i.ember-=t,i.ember<=0&&(i.ember=.25,this.damage(i,i.firePower,!0),i.dead)))continue;if(i.wind>0){i.wind-=t,i.wind<=0&&this.swing(i,i.victim===0?e.player:e.allies.find(h=>h.id===i.victim));continue}if(i.stun>0&&!a||i.age<.25)continue;let o=this.targetFor(i),l=Math.sqrt(re(i,o)),c=Be(i,o),u=i.r+o.r+r.reach+(o.kind==="tank"?.72:0);if((r.fly||i.kind==="spitter")&&l<u+1&&!ur(i,o,.83)&&(u=1.62),(i.kind==="demon"||a)&&i.chargeCD<0&&l>4.8&&l<12&&(i.charge=.62,i.chargeCD=a?6:9,i.chargeA=c),i.charge>0&&(i.charge-=t,c=i.chargeA,l<u&&(i.charge=0)),l<=u&&i.cd<=0)i.route=null,i.movingSince=0,this.windUp(i,o);else if(l>u*.9){let h=i.fly||i.charge>0?c:Rh(i,o,c,l);i.movingSince=(i.movingSince||0)+t,i.a+=yn(i.a,h)*Math.min(1,t*14);let d=i.speed*t*(i.charge>0?3.3:1);i.x+=Math.sin(h)*d,i.z+=Math.cos(h)*d,i.walk+=d*3/i.size,i.motion=1}else i.a=c;for(let h=0;h<n;h++){let d=e.foes[h];if(d.dead||!!d.fly!=!!i.fly)continue;let f=i.x-d.x,g=i.z-d.z,x=.92*(i.r+d.r);if(Math.abs(f)>x||Math.abs(g)>x)continue;let m=Math.sqrt(f*f+g*g)||.001;if(m<x){let p=(x-m)*.48/m;a||(i.x+=f*p,i.z+=g*p),d.kind!=="boss"&&!d.wind&&(d.x-=f*p,d.z-=g*p)}}i.fly||this.avoidTanks(i),gs(i,!!i.fly)}}updateShots(t){let e=this.s;for(let n=e.shots.length-1;n>=0;n--){let i=e.shots[n],r=i.kind==="venom"||i.kind==="acid",a=i.kind==="hive",o=t*i.speed;if(a){let u=e.foes.find(h=>!h.dead&&h.id===i.target)||this.nearest(i,6.5);u&&(i.a+=yn(i.a,Be(i,u))*Math.min(1,t*11),i.dx=Math.sin(i.a),i.dz=Math.cos(i.a),i.endH=u.h+.5)}i.x+=i.dx*o,i.z+=i.dz*o,i.travel+=o,i.life-=t;let l=Math.min(1,i.travel/Math.max(.1,i.dist));i.h=i.startH+(i.endH-i.startH)*l+(i.kind==="shell"||i.kind==="acid"?1.26*Math.sin(Math.PI*l):0);let c=i.travel>=Math.min(i.range,i.cap??i.range)||i.life<=0||Math.abs(i.x)>40||Math.abs(i.z)>40;if(r){for(let u of[e.player,...e.allies])if(!(u.dead||u.kind==="plane"&&u.id!==i.target||re(u,i)>(u.r+.2)**2)&&!(u===e.player&&u.h>.53||Math.abs(i.h-u.h)>(u.kind==="tank"?2:1.65))){this.hurt(u,i.damage),c=!0,this.event("spark",{x:i.x,z:i.z,h:i.h,color:14526719});break}}else{let u=null;for(let h of e.foes)if(!h.dead&&re(i,h)<(h.r+.32)**2){c=!0,u=h;break}i.kind==="shell"&&i.travel>=i.dist&&(c=!0),c&&(a?u&&(this.damage(u,i.damage,!0),e.player.hp=Math.min(e.player.maxHp,e.player.hp+.38),this.event("spark",{x:i.x,z:i.z,h:i.h,color:12385357})):i.kind==="rift"?(e.zones.push({x:i.x,z:i.z,life:1.76,r:3.68,tick:0,damage:i.damage*.151}),this.blast(i.x,i.z,3.31,i.damage,!0,"rift")):this.blast(i.x,i.z,i.kind==="shell"?2.65:3.8,i.damage,i.kind!=="shell",i.kind))}c&&e.shots.splice(n,1)}for(let n of e.zones){n.life-=t,n.tick-=t;for(let i of e.foes)i.dead||re(i,n)>n.r**2||(i.kind!=="boss"&&!i.wind&&(i.x+=(n.x-i.x)*t*2,i.z+=(n.z-i.z)*t*2),n.tick<=0&&this.damage(i,n.damage,!0));n.tick<=0&&(n.tick=.36)}e.zones=e.zones.filter(n=>n.life>0)}shelling(t){let e=this.s,n=e.wave;if(!(e.phase!=="fight"||e.waveTime<1)){if(e.artillery-=t,e.artillery<=0&&e.spawned<e.total){let i=Math.min(3.16,1.75+n*.144),r=Math.max(1.1,1.81-n*.047),a=this.rng()*qt,o=n>3?3:n>1?2:1;for(let l=0;l<o;l++){let c=l===0?0:i*1.731,u=a+Math.PI*l,h=e.player.x+Math.sin(u)*c,d=e.player.z+Math.cos(u)*c;e.strikes.push({x:h,z:d,r:i,life:r+l*.17,span:r+l*.17,source:-1})}e.artillery=Math.max(5.61,10.84-n*.49)+this.rng()*2,(n===1||e.waveTime<9)&&this.notice("Обстрел! Выйди из круга","danger"),this.event("warning")}for(let i of e.strikes)if(!(i.source!==-1||i.life>t)){this.event("blast",{x:i.x,z:i.z,r:i.r,style:"enemy"});for(let r of[e.player,...e.allies])r.kind!=="plane"&&re(i,r)<i.r**2&&this.hurt(r,15+Math.round(n*1.6));for(let r of e.foes)!r.fly&&!r.dead&&re(i,r)<i.r**2&&this.damage(r,40+n*6)}}}updateWave(t){let e=this.s,n=e.wave;if(e.phase==="rest"){e.rest-=t,e.rest<=0&&this.nextWave(n+1);return}if(e.spawnCD-=t,e.spawned<e.total&&e.spawnCD<=0&&e.foes.length<Math.min(42,10+n*2)){let i=e.spawned===4||e.spawned%9===0?2+Math.floor(n/4):0,r=Math.min(42-e.foes.length,e.total-e.spawned,1+Math.min(5,Math.floor(n*.193))+(this.rng()<.34?1:0)+i);for(let a=0;a<r;a++)this.spawn();e.spawnCD=Math.max(.411,1.26-.046*n)*(.83+this.rng()*.36)}e.spawned===e.total&&!e.foes.length&&(e.strikes.length=0,e.phase="rest",e.rest=5,e.score+=400*n,e.player.hp=Math.min(e.player.maxHp,e.player.hp+Math.ceil(.2*e.player.maxHp)),this.event("clear",{n}))}step(t,e){let n=this.s;n.offering||n.phase==="dead"||(n.time+=t,n.waveTime+=t,n.comboTime-=t,n.comboTime<=0&&(n.combo=0),this.updatePlayer(t,e),this.updateAllies(t),this.updateFoes(t),this.updateShots(t),this.shelling(t),n.foes=n.foes.filter(i=>!i.dead),n.allies=n.allies.filter(i=>!i.dead),n.corpses=n.corpses.filter(i=>(i.life-=t)>0),n.strikes=n.strikes.filter(i=>(i.life-=t)>0&&(i.source===-1||n.foes.some(r=>r.id===i.source))),n.player.dead||(this.updateWave(t),this.collect(t)))}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var tu=0,uc=1,eu=2;var co=0,dc=1,ho=2,Gn=3,ni=0,Ze=1,Ue=2,si=0,qi=1,ks=2,fc=3,pc=4,nu=5,Si=100,iu=101,su=102,ru=103,au=104,ou=200,lu=201,cu=202,hu=203,za=204,ka=205,uu=206,du=207,fu=208,pu=209,mu=210,gu=211,xu=212,_u=213,vu=214,uo=0,fo=1,po=2,Yi=3,mo=4,go=5,xo=6,_o=7,vo=0,yu=1,Mu=2,ri=0,bu=1,Su=2,wu=3,Tu=4,Eu=5,Au=6,Cu=7;var mc=300,Qi=301,ts=302,yo=303,Mo=304,Xr=306,Ps=1e3,bi=1001,Va=1002,je=1003,Ru=1004;var qr=1005;var Tn=1006,bo=1007;var Ii=1008;var Rn=1009,gc=1010,xc=1011,Vs=1012,So=1013,Pi=1014,In=1015,Hs=1016,wo=1017,To=1018,Gs=1020,_c=35902,vc=35899,yc=1021,Mc=1022,gn=1023,Ls=1026,Ws=1027,Eo=1028,Ao=1029,bc=1030,Co=1031;var Ro=1033,Yr=33776,$r=33777,Zr=33778,Jr=33779,Io=35840,Po=35841,Lo=35842,Do=35843,Uo=36196,No=37492,Fo=37496,Oo=37808,Bo=37809,zo=37810,ko=37811,Vo=37812,Ho=37813,Go=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,$o=37819,Zo=37820,Jo=37821,Ko=36492,jo=36494,Qo=36495,tl=36283,el=36284,nl=36285,il=36286;var br=2300,Ha=2301,Ba=2302,ic=2400,sc=2401,rc=2402;var Iu=3200,Pu=3201;var Sc=0,Lu=1,ai="",Ye="srgb",$i="srgb-linear",Sr="linear",Kt="srgb";var Wi=7680;var ac=519,Du=512,Uu=513,Nu=514,wc=515,Fu=516,Ou=517,Bu=518,zu=519,oc=35044,Li=35048;var Tc="300 es",wn=2e3,wr=2001;var ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,Ga=180/Math.PI;function Kr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Ht(s,t,e){return Math.max(t,Math.min(e,s))}function Mf(s,t){return(s%t+t)%t}function Ul(s,t,e){return(1-e)*s+e*t}function mr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ke(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var zt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-o,p=l*d+c*f+u*g+h*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,p*y);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let _=o*y;if(l=l*m+d*_,c=c*m+f*_,u=u*m+g*_,h=h*m+x*_,m===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-o*f,t[e+2]=c*g+u*f+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new N,Dh=new an,Nt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],T=i[2],E=i[5],A=i[8];return r[0]=a*x+o*y+l*T,r[3]=a*m+o*v+l*E,r[6]=a*p+o*_+l*A,r[1]=c*x+u*y+h*T,r[4]=c*m+u*v+h*E,r[7]=c*p+u*_+h*A,r[2]=d*x+f*y+g*T,r[5]=d*m+f*v+g*E,r[8]=d*p+f*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=e*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(i*c-u*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(u*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Fl.makeScale(t,e)),this}rotate(t){return this.premultiply(Fl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new Nt;function Ec(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ku(){let s=Tr("canvas");return s.style.display="block",s}var Uh={};function Ds(s){s in Uh||(Uh[s]=!0,console.warn(s))}function Vu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nh=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){let s={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?Sr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$i]:{primaries:t,whitePoint:n,transfer:Sr,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),s}var Wt=bf();function ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var xs,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=Tr("canvas")),xs.width=t.width,xs.height=t.height;let i=xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sf=0,Us=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ol(i[a].image)):r.push(Ol(i[a]))}else r=Ol(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wf=0,Bl=new N,$e=class s extends ii{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=bi,i=bi,r=Tn,a=Ii,o=gn,l=Rn,c=s.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Kr(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=mc;$e.DEFAULT_ANISOTROPY=1;var me=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,T=(p+1)/2,E=(u+d)/4,A=(h+x)/4,R=(g+m)/4;return v>_&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=A/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=E/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=R/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new $e(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Er=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),ya.subVectors(this.max,gr),_s.subVectors(t.a,gr),vs.subVectors(t.b,gr),ys.subVectors(t.c,gr),mi.subVectors(vs,_s),gi.subVectors(ys,vs),ki.subVectors(_s,ys);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-ki.z,ki.y,mi.z,0,-mi.x,gi.z,0,-gi.x,ki.z,0,-ki.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-ki.y,ki.x,0];return!zl(e,_s,vs,ys,ya)||(e=[1,0,0,0,1,0,0,0,1],!zl(e,_s,vs,ys,ya))?!1:(Ma.crossVectors(mi,gi),e=[Ma.x,Ma.y,Ma.z],zl(e,_s,vs,ys,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new N,new N,new N,new N,new N,new N,new N,new N],Mn=new N,va=new mn,_s=new N,vs=new N,ys=new N,mi=new N,gi=new N,ki=new N,gr=new N,ya=new N,Ma=new N,Vi=new N;function zl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Vi.fromArray(s,r);let o=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Tf=new mn,xr=new N,kl=new N,Vn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(kl)),this.expandByPoint(xr.copy(t.center).sub(kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kn=new N,Vl=new N,ba=new N,xi=new N,Hl=new N,Sa=new N,Gl=new N,Ya=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Vl.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=xi.dot(this.direction),l=-xi.dot(ba),c=xi.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Vl).addScaledVector(ba,d),f}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,r){Hl.subVectors(e,t),Sa.subVectors(n,t),Gl.crossVectors(Hl,Sa);let a=this.direction.dot(Gl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,t);let l=o*this.direction.dot(Sa.crossVectors(xi,Sa));if(l<0)return null;let c=o*this.direction.dot(Hl.cross(xi));if(c<0||l+c>a)return null;let u=-o*xi.dot(Gl);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class s{constructor(t,e,n,i,r,a,o,l,c,u,h,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,h,d,f,g,x,m)}set(t,e,n,i,r,a,o,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,g=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,g=o*u,x=o*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=g*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=a*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ef,t,Af)}lookAt(t,e,n){let i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),_i.crossVectors(n,sn),_i.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),_i.crossVectors(n,sn)),_i.normalize(),wa.crossVectors(sn,_i),i[0]=_i.x,i[4]=wa.x,i[8]=sn.x,i[1]=_i.y,i[5]=wa.y,i[9]=sn.y,i[2]=_i.z,i[6]=wa.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],T=n[15],E=i[0],A=i[4],R=i[8],M=i[12],b=i[1],I=i[5],D=i[9],B=i[13],z=i[2],X=i[6],H=i[10],Q=i[14],G=i[3],rt=i[7],ct=i[11],St=i[15];return r[0]=a*E+o*b+l*z+c*G,r[4]=a*A+o*I+l*X+c*rt,r[8]=a*R+o*D+l*H+c*ct,r[12]=a*M+o*B+l*Q+c*St,r[1]=u*E+h*b+d*z+f*G,r[5]=u*A+h*I+d*X+f*rt,r[9]=u*R+h*D+d*H+f*ct,r[13]=u*M+h*B+d*Q+f*St,r[2]=g*E+x*b+m*z+p*G,r[6]=g*A+x*I+m*X+p*rt,r[10]=g*R+x*D+m*H+p*ct,r[14]=g*M+x*B+m*Q+p*St,r[3]=y*E+v*b+_*z+T*G,r[7]=y*A+v*I+_*X+T*rt,r[11]=y*R+v*D+_*H+T*ct,r[15]=y*M+v*B+_*Q+T*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*h-i*c*h-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*u-r*l*u)+m*(+e*c*h-e*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-i*o*u-e*l*h+e*o*d+i*a*h-n*a*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=h*m*c-x*d*c+x*l*f-o*m*f-h*l*p+o*d*p,v=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,_=u*x*c-g*h*c+g*o*f-a*x*f-u*o*p+a*h*p,T=g*h*l-u*x*l-g*o*d+a*x*d+u*o*m-a*h*m,E=e*y+n*v+i*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=y*A,t[1]=(x*d*r-h*m*r-x*i*f+n*m*f+h*i*p-n*d*p)*A,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*A,t[3]=(h*l*r-o*d*r-h*i*c+n*d*c+o*i*f-n*l*f)*A,t[4]=v*A,t[5]=(u*m*r-g*d*r+g*i*f-e*m*f-u*i*p+e*d*p)*A,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*A,t[7]=(a*d*r-u*l*r+u*i*c-e*d*c-a*i*f+e*l*f)*A,t[8]=_*A,t[9]=(g*h*r-u*x*r-g*n*f+e*x*f+u*n*p-e*h*p)*A,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*A,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*f-e*o*f)*A,t[12]=T*A,t[13]=(u*x*i-g*h*i+g*n*d-e*x*d-u*n*m+e*h*m)*A,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*A,t[15]=(a*h*i-u*o*i+u*n*l-e*h*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,x=a*u,m=a*h,p=o*h,y=l*c,v=l*u,_=l*h,T=n.x,E=n.y,A=n.z;return i[0]=(1-(x+p))*T,i[1]=(f+_)*T,i[2]=(g-v)*T,i[3]=0,i[4]=(f-_)*E,i[5]=(1-(d+p))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(g+v)*A,i[9]=(m-y)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ms.set(i[0],i[1],i[2]).length(),a=Ms.set(i[4],i[5],i[6]).length(),o=Ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);let c=1/r,u=1/a,h=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=wn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===wr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=wn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===wn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===wr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new N,bn=new Yt,Ef=new N(0,0,0),Af=new N(1,1,1),_i=new N,wa=new N,sn=new N,Oh=new Yt,Bh=new an,on=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cf=0,zh=new N,bs=new an,jn=new Yt,Ta=new N,_r=new N,Rf=new N,If=new an,kh=new N(1,0,0),Vh=new N(0,1,0),Hh=new N(0,0,1),Gh={type:"added"},Pf={type:"removed"},Ss={type:"childadded",child:null},Wl={type:"childremoved",child:null},Ve=class s extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new on,n=new an,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Nt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(_r,Ta,this.up):jn.lookAt(Ta,_r,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(jn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pf),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,If,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ve.DEFAULT_UP=new N(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new N,Qn=new N,Xl=new N,ti=new N,ws=new N,Ts=new N,Wh=new N,ql=new N,Yl=new N,$l=new N,Zl=new me,Jl=new me,Kl=new me,Mi=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),Qn.subVectors(n,e),Xl.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Qn),l=Sn.dot(Xl),c=Qn.dot(Qn),u=Qn.dot(Xl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Zl.setScalar(0),Jl.setScalar(0),Kl.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),Qn.subVectors(t,e),Sn.cross(Qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Sn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ws.subVectors(i,n),Ts.subVectors(r,n),ql.subVectors(t,n);let l=ws.dot(ql),c=Ts.dot(ql);if(l<=0&&c<=0)return e.copy(n);Yl.subVectors(t,i);let u=ws.dot(Yl),h=Ts.dot(Yl);if(u>=0&&h<=u)return e.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(ws,a);$l.subVectors(t,r);let f=ws.dot($l),g=Ts.dot($l);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ts,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Wh.subVectors(r,i),o=(h-u)/(h-u+(f-g)),e.copy(i).addScaledVector(Wh,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function jl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Wt.workingColorSpace){if(t=Mf(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jl(a,r,t+1/3),this.g=jl(a,r,t),this.b=jl(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Wt.workingToColorSpace(ke.copy(this),t),Math.round(Ht(ke.r*255,0,255))*65536+Math.round(Ht(ke.g*255,0,255))*256+Math.round(Ht(ke.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(ke.copy(this),e);let n=ke.r,i=ke.g,r=ke.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ye){Wt.workingToColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,i=ke.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Ea);let n=Ul(vi.h,Ea.h,e),i=Ul(vi.s,Ea.s,e),r=Ul(vi.l,Ea.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new yt;yt.NAMES=Hu;var Lf=0,wi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=qi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=ka,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},En=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new N,Aa=new zt,Df=0,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}};var Zi=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cr=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uf=0,pn=new Yt,Ql=new Ve,Es=new N,rn=new mn,vr=new mn,Ie=new N,Pe=class s extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ec(t)?Cr:Zi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(rn.min,vr.min),rn.expandByPoint(Ie),Ie.addVectors(rn.max,vr.max),rn.expandByPoint(Ie)):(rn.expandByPoint(vr.min),rn.expandByPoint(vr.max))}rn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ie.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),Ie.add(Es)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;let c=new N,u=new N,h=new N,d=new zt,f=new zt,g=new zt,x=new N,m=new N;function p(R,M,b){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),o[R].add(x),o[M].add(x),o[b].add(x),l[R].add(m),l[M].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,M=y.length;R<M;++R){let b=y[R],I=b.start,D=b.count;for(let B=I,z=I+D;B<z;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new N,_=new N,T=new N,E=new N;function A(R){T.fromBufferAttribute(i,R),E.copy(T);let M=o[R];v.copy(M),v.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(E,M);let I=_.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,M=y.length;R<M;++R){let b=y[R],I=b.start,D=b.count;for(let B=I,z=I+D;B<z;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Te(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new Yt,Hi=new Ya,Ca=new Vn,qh=new N,Ra=new N,Ia=new N,Pa=new N,tc=new N,La=new N,Yh=new N,Da=new N,Se=class extends Ve{constructor(t=new Pe,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(tc.fromBufferAttribute(h,t),a?La.addScaledVector(tc,u):La.addScaledVector(tc.sub(e),u))}e.add(La)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(Ca.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Ca,qh)===null||Hi.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=v;_<T;_+=3){let E=o.getX(_),A=o.getX(_+1),R=o.getX(_+2);i=Ua(this,p,t,n,c,u,h,E,A,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);i=Ua(this,a,t,n,c,u,h,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=v;_<T;_+=3){let E=_,A=_+1,R=_+2;i=Ua(this,p,t,n,c,u,h,E,A,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;i=Ua(this,a,t,n,c,u,h,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Nf(s,t,e,n,i,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ni,o),l===null)return null;Da.copy(o),Da.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Da);return c<e.near||c>e.far?null:{distance:c,point:Da.clone(),object:s}}function Ua(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ra),s.getVertexPosition(l,Ia),s.getVertexPosition(c,Pa);let u=Nf(s,t,e,n,Ra,Ia,Pa,Yh);if(u){let h=new N;Mi.getBarycoord(Yh,Ra,Ia,Pa,h),i&&(u.uv=Mi.getInterpolatedAttribute(i,o,l,c,h,new zt)),r&&(u.uv1=Mi.getInterpolatedAttribute(r,o,l,c,h,new zt)),a&&(u.normal=Mi.getInterpolatedAttribute(a,o,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Mi.getNormal(Ra,Ia,Pa,d.normal),u.face=d,u.barycoord=h}return u}var Ti=class s extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(h,2));function g(x,m,p,y,v,_,T,E,A,R,M){let b=_/A,I=T/R,D=_/2,B=T/2,z=E/2,X=A+1,H=R+1,Q=0,G=0,rt=new N;for(let ct=0;ct<H;ct++){let St=ct*I-B;for(let kt=0;kt<X;kt++){let ie=kt*b-D;rt[x]=ie*y,rt[m]=St*v,rt[p]=z,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=E>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(kt/A),h.push(1-ct/R),Q+=1}}for(let ct=0;ct<R;ct++)for(let St=0;St<A;St++){let kt=d+St+X*ct,ie=d+St+X*(ct+1),ce=d+(St+1)+X*(ct+1),Zt=d+(St+1)+X*ct;l.push(kt,ie,Zt),l.push(ie,ce,Zt),G+=6}o.addGroup(f,G,M),f+=G,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function es(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(s){let t={};for(let e=0;e<s.length;e++){let n=es(s[e]);for(let i in n)t[i]=n[i]}return t}function Ff(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ac(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var Gu={clone:es,merge:He},Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Ff(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Rr=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new N,$h=new zt,Zh=new zt,De=class extends Rr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Zh),e.subVectors(Zh,$h)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Cs=1,$a=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new De(As,Cs,t,e);i.layers=this.layers,this.add(i);let r=new De(As,Cs,t,e);r.layers=this.layers,this.add(r);let a=new De(As,Cs,t,e);a.layers=this.layers,this.add(a);let o=new De(As,Cs,t,e);o.layers=this.layers,this.add(o);let l=new De(As,Cs,t,e);l.layers=this.layers,this.add(l);let c=new De(As,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ir=class extends $e{constructor(t=[],e=Qi,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Za=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ir(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ti(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:si});r.uniforms.tEquirect.value=e;let a=new Se(i,r),o=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Tn),new $a(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Xi=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},zf={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Pr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ja=class extends $e{constructor(t=null,e=1,n=1,i,r,a,o,l,c=je,u=je,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends Te{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new Yt,Jh=new Yt,Na=[],Kh=new mn,kf=new Yt,yr=new Se,Mr=new Vn,Dr=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),Kh.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),Mr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Rs),Jh.multiplyMatrices(n,Rs),yr.matrixWorld=Jh,yr.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){let l=Na[a];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ja(new Float32Array(i*this.count),i,this.count,Eo,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ec=new N,Vf=new N,Hf=new Nt,zn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ec.subVectors(n,e).cross(Vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ec),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hf.getNormalMatrix(t),i=this.coplanarPoint(ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Vn,Gf=new zt(.5,.5),Fa=new N,Ei=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,a=new zn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],v=r[13],_=r[14],T=r[15];if(i[0].setComponents(c-a,f-u,p-g,T-y).normalize(),i[1].setComponents(c+a,f+u,p+g,T+y).normalize(),i[2].setComponents(c+o,f+h,p+x,T+v).normalize(),i[3].setComponents(c-o,f-h,p-x,T-v).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,p-m,T-_).normalize();else if(i[4].setComponents(c-l,f-d,p-m,T-_).normalize(),e===wn)i[5].setComponents(c+l,f+d,p+m,T+_).normalize();else if(e===wr)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=Gf.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Fa.x=i.normal.x>0?t.max.x:t.min.x,Fa.y=i.normal.y>0?t.max.y:t.min.y,Fa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ji=class extends $e{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ur=class extends $e{constructor(t,e,n=Pi,i,r,a,o=je,l=je,c,u=Ls,h=1){if(u!==Ls&&u!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Fr=class s extends Pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,u=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class s extends Pe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function y(){let _=new N,T=new N,E=0,A=(e-t)/n;for(let R=0;R<=r;R++){let M=[],b=R/r,I=b*(e-t)+t;for(let D=0;D<=i;D++){let B=D/i,z=B*l+o,X=Math.sin(z),H=Math.cos(z);T.x=I*X,T.y=-b*n+m,T.z=I*H,h.push(T.x,T.y,T.z),_.set(X,A,H).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-b),M.push(g++)}x.push(M)}for(let R=0;R<i;R++)for(let M=0;M<r;M++){let b=x[M][R],I=x[M+1][R],D=x[M+1][R+1],B=x[M][R+1];(t>0||M!==0)&&(u.push(b,I,B),E+=3),(e>0||M!==r-1)&&(u.push(I,D,B),E+=3)}c.addGroup(p,E,0),p+=E}function v(_){let T=g,E=new zt,A=new N,R=0,M=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let I=g;for(let D=0;D<=i;D++){let z=D/i*l+o,X=Math.cos(z),H=Math.sin(z);A.x=M*H,A.y=m*b,A.z=M*X,h.push(A.x,A.y,A.z),d.push(0,b,0),E.x=X*.5+.5,E.y=H*.5*b+.5,f.push(E.x,E.y),g++}for(let D=0;D<i;D++){let B=T+D,z=I+D;_===!0?u.push(z,z+1,B):u.push(z+1,z,B),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Os=class s extends Pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new N,_=new N,T=new N;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],_),f(e[E+2],T),l(v,_,T,y)}function l(y,v,_,T){let E=T+1,A=[];for(let R=0;R<=E;R++){A[R]=[];let M=y.clone().lerp(_,R/E),b=v.clone().lerp(_,R/E),I=E-R;for(let D=0;D<=I;D++)D===0&&R===E?A[R][D]=M:A[R][D]=M.clone().lerp(b,D/I)}for(let R=0;R<E;R++)for(let M=0;M<2*(E-R)-1;M++){let b=Math.floor(M/2);M%2===0?(d(A[R][b+1]),d(A[R+1][b]),d(A[R][b])):(d(A[R][b+1]),d(A[R+1][b+1]),d(A[R+1][b]))}}function c(y){let v=new N;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new N;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;a.push(_,1-T)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){let v=a[y+0],_=a[y+2],T=a[y+4],E=Math.max(v,_,T),A=Math.min(v,_,T);E>.9&&A<.1&&(v<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new N,v=new N,_=new N,T=new N,E=new zt,A=new zt,R=new zt;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),E.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),T.copy(y).add(v).add(_).divideScalar(3);let I=m(T);x(E,b+0,y,I),x(A,b+2,v,I),x(R,b+4,_,I)}}function x(y,v,_,T){T<0&&y.x===1&&(a[v]=y.x-1),_.x===0&&_.z===0&&(a[v]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Ki=class s extends Os{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Or=class s extends Os{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Cn=class s extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*d-a;for(let v=0;v<c;v++){let _=v*h-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,_=y+c*(p+1),T=y+1+c*(p+1),E=y+1+c*p;f.push(v,_,E),f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Br=class s extends Pe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],h=t,d=(e-t)/i,f=new N,g=new zt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,v=y,_=y+n+1,T=y+n+2,E=y+1;o.push(v,_,E),o.push(_,T,E)}}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var zr=class s extends Os{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},kr=class s extends Pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],u=new N,h=new N,d=new N;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;a.push(x,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ai=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ka=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Oa(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ji=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends ji{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case sc:r=t,o=2*e-n;break;case rc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:a=t,l=2*n-e;break;case rc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+y*a[c+T]+v*a[l+T]+_*a[h+T];return r}},to=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},eo=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ln=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oa(e,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oa(t.times,Array),values:Oa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Wf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ba,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Ha;var Ci=class extends ln{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=br;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};no.prototype.ValueTypeName="color";var io=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};io.prototype.ValueTypeName="number";var so=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends ln{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=br;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends ln{constructor(t,e,n,i){super(t,e,n,i)}};ro.prototype.ValueTypeName="vector";var ao=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wu=new ao,oo=class{constructor(t){this.manager=t!==void 0?t:Wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Hr=class extends Bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nc=new Yt,jh=new N,Qh=new N,lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Gr=class extends Rr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends lc{constructor(){super(new Gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new cc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Wr=class extends Bs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var lo=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Cc="\\[\\]\\.:\\/",Xf=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",qf="[^"+Cc.replace("\\.","")+"]",Yf=/((?:WC+[\/:])*)/.source.replace("WC",Rc),$f=/(WCOD+)?/.source.replace("WCOD",qf),Zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Kf=new RegExp("^"+Yf+$f+Zf+Jf+"$"),jf=["material","materials","bones","map"],hc=class{constructor(t,e,n){let i=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xf,"")}static parseTrackName(t){let e=Kf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=hc;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M1=new Float32Array(1);function Ic(s,t,e,n){let i=Qf(n);switch(e){case yc:return s*t;case Eo:return s*t/i.components*i.byteLength;case Ao:return s*t/i.components*i.byteLength;case bc:return s*t*2/i.components*i.byteLength;case Co:return s*t*2/i.components*i.byteLength;case Mc:return s*t*3/i.components*i.byteLength;case gn:return s*t*4/i.components*i.byteLength;case Ro:return s*t*4/i.components*i.byteLength;case Yr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:case Do:return Math.max(s,16)*Math.max(t,8)/4;case Io:case Lo:return Math.max(s,8)*Math.max(t,8)/2;case Uo:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ko:case jo:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case tl:case el:return Math.ceil(s/4)*Math.ceil(t/4)*8;case nl:case il:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qf(s){switch(s){case Rn:case gc:return{byteLength:1,components:1};case Vs:case xc:case Hs:return{byteLength:2,components:1};case wo:case To:return{byteLength:2,components:4};case Pi:case So:case In:return{byteLength:4,components:1};case _c:case vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pd(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ep(s){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,mp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ap=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$p=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,em=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,um=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,km=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,t0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,l0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,c0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,h0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,g0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,y0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,b0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,S0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,E0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,I0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,D0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,U0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ft={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:ap,alphatest_pars_fragment:op,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:dp,beginnormal_vertex:fp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:vp,clipping_planes_vertex:yp,color_fragment:Mp,color_pars_fragment:bp,color_pars_vertex:Sp,color_vertex:wp,common:Tp,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Cp,displacementmap_vertex:Rp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Pp,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:Up,envmap_common_pars_fragment:Np,envmap_pars_fragment:Fp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:$p,envmap_vertex:Bp,fog_vertex:zp,fog_pars_vertex:kp,fog_fragment:Vp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Zp,lights_toon_pars_fragment:Jp,lights_phong_fragment:Kp,lights_phong_pars_fragment:jp,lights_physical_fragment:Qp,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:om,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:dm,metalnessmap_pars_fragment:fm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:xm,morphtarget_vertex:_m,normal_fragment_begin:vm,normal_fragment_maps:ym,normal_pars_fragment:Mm,normal_pars_vertex:bm,normal_vertex:Sm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Cm,opaque_fragment:Rm,packing:Im,premultiplied_alpha_fragment:Pm,project_vertex:Lm,dithering_fragment:Dm,dithering_pars_fragment:Um,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:zm,shadowmask_pars_fragment:km,skinbase_vertex:Vm,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:$m,transmission_fragment:Zm,transmission_pars_fragment:Jm,uv_pars_fragment:Km,uv_pars_vertex:jm,uv_vertex:Qm,worldpos_vertex:t0,background_vert:e0,background_frag:n0,backgroundCube_vert:i0,backgroundCube_frag:s0,cube_vert:r0,cube_frag:a0,depth_vert:o0,depth_frag:l0,distanceRGBA_vert:c0,distanceRGBA_frag:h0,equirect_vert:u0,equirect_frag:d0,linedashed_vert:f0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:x0,meshlambert_frag:_0,meshmatcap_vert:v0,meshmatcap_frag:y0,meshnormal_vert:M0,meshnormal_frag:b0,meshphong_vert:S0,meshphong_frag:w0,meshphysical_vert:T0,meshphysical_frag:E0,meshtoon_vert:A0,meshtoon_frag:C0,points_vert:R0,points_frag:I0,shadow_vert:P0,shadow_frag:L0,sprite_vert:D0,sprite_frag:U0},st={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Wn={basic:{uniforms:He([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:He([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new yt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:He([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:He([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:He([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new yt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:He([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:He([st.points,st.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:He([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:He([st.common,st.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:He([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:He([st.sprite,st.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:He([st.common,st.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:He([st.lights,st.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Wn.physical={uniforms:He([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var sl={r:0,b:0,g:0},ns=new on,N0=new Yt;function F0(s,t,e,n,i,r,a){let o=new yt(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,T=g(v);T===null?p(o,l):T&&T.isColor&&(p(T,1),_=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Xr)?(u===void 0&&(u=new Se(new Ti(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:es(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ns.copy(_.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(ns)),u.material.toneMapped=Wt.getTransfer(T.colorSpace)!==Kt,(h!==T||d!==T.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Se(new Cn(2,2),new An({name:"BackgroundMaterial",uniforms:es(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(T.colorSpace)!==Kt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(sl,Ac(s)),n.buffers.color.setClear(sl.r,sl.g,sl.b,_,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m,dispose:y}}function O0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(b,I,D,B,z){let X=!1,H=h(B,D,I);r!==H&&(r=H,c(r.object)),X=f(b,B,D,z),X&&g(b,B,D,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(b,I,D,B),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,I,D){let B=D.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let X=z[I.id];X===void 0&&(X={},z[I.id]=X);let H=X[B];return H===void 0&&(H=d(l()),X[B]=H),H}function d(b){let I=[],D=[],B=[];for(let z=0;z<e;z++)I[z]=0,D[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,I,D,B){let z=r.attributes,X=I.attributes,H=0,Q=D.getAttributes();for(let G in Q)if(Q[G].location>=0){let ct=z[G],St=X[G];if(St===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(St=b.instanceColor)),ct===void 0||ct.attribute!==St||St&&ct.data!==St.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(b,I,D,B){let z={},X=I.attributes,H=0,Q=D.getAttributes();for(let G in Q)if(Q[G].location>=0){let ct=X[G];ct===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor));let St={};St.attribute=ct,ct&&ct.data&&(St.data=ct.data),z[G]=St,H++}r.attributes=z,r.attributesNum=H,r.index=B}function x(){let b=r.newAttributes;for(let I=0,D=b.length;I<D;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let D=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;D[b]=1,B[b]===0&&(s.enableVertexAttribArray(b),B[b]=1),z[b]!==I&&(s.vertexAttribDivisor(b,I),z[b]=I)}function y(){let b=r.newAttributes,I=r.enabledAttributes;for(let D=0,B=I.length;D<B;D++)I[D]!==b[D]&&(s.disableVertexAttribArray(D),I[D]=0)}function v(b,I,D,B,z,X,H){H===!0?s.vertexAttribIPointer(b,I,D,z,X):s.vertexAttribPointer(b,I,D,B,z,X)}function _(b,I,D,B){x();let z=B.attributes,X=D.getAttributes(),H=I.defaultAttributeValues;for(let Q in X){let G=X[Q];if(G.location>=0){let rt=z[Q];if(rt===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),rt!==void 0){let ct=rt.normalized,St=rt.itemSize,kt=t.get(rt);if(kt===void 0)continue;let ie=kt.buffer,ce=kt.type,Zt=kt.bytesPerElement,Y=ce===s.INT||ce===s.UNSIGNED_INT||rt.gpuType===So;if(rt.isInterleavedBufferAttribute){let J=rt.data,dt=J.stride,It=rt.offset;if(J.isInstancedInterleavedBuffer){for(let bt=0;bt<G.locationSize;bt++)p(G.location+bt,J.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let bt=0;bt<G.locationSize;bt++)m(G.location+bt);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let bt=0;bt<G.locationSize;bt++)v(G.location+bt,St/G.locationSize,ce,ct,dt*Zt,(It+St/G.locationSize*bt)*Zt,Y)}else{if(rt.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)p(G.location+J,rt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let J=0;J<G.locationSize;J++)m(G.location+J);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let J=0;J<G.locationSize;J++)v(G.location+J,St/G.locationSize,ce,ct,St*Zt,St/G.locationSize*J*Zt,Y)}}else if(H!==void 0){let ct=H[Q];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(G.location,ct);break;case 3:s.vertexAttrib3fv(G.location,ct);break;case 4:s.vertexAttrib4fv(G.location,ct);break;default:s.vertexAttrib1fv(G.location,ct)}}}}y()}function T(){R();for(let b in n){let I=n[b];for(let D in I){let B=I[D];for(let z in B)u(B[z].object),delete B[z];delete I[D]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let D in I){let B=I[D];for(let z in B)u(B[z].object),delete B[z];delete I[D]}delete n[b.id]}function A(b){for(let I in n){let D=n[I];if(D[b.id]===void 0)continue;let B=D[b.id];for(let z in B)u(B[z].object),delete B[z];delete D[b.id]}}function R(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function B0(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function z0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==gn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Rn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==In&&!R)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function k0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new zn,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=u(g,d,v,f);for(let T=0;T!==v;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(h[v]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function V0(s){let t=new WeakMap;function e(a,o){return o===yo?a.mapping=Qi:o===Mo&&(a.mapping=ts),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yo||o===Mo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Za(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qs=4,Xu=[.125,.215,.35,.446,.526,.582],rs=20,Pc=new Gr,qu=new yt,Lc=null,Dc=0,Uc=0,Nc=!1,ss=(1+Math.sqrt(5))/2,Xs=1/ss,Yu=[new N(-ss,Xs,0),new N(ss,Xs,0),new N(-Xs,0,ss),new N(Xs,0,ss),new N(0,ss,-Xs),new N(0,ss,Xs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],H0=new N,ol=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=H0}=r;Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lc,Dc,Uc),this._renderer.xr.enabled=Nc,t.scissorTest=!1,rl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Hs,format:gn,colorSpace:$i,depthBuffer:!1},i=$u(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(r)),this._blurMaterial=W0(r,t,e)}return i}_compileMaterial(t){let e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,Pc)}_sceneToCubeUV(t,e,n,i,r){let l=new De(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(qu),h.toneMapping=ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let x=new En({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new Se(new Ti,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(qu),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let T=this._cubeSize;rl(i,_*T,v>2?T:0,T,T),h.setRenderTarget(i),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Qi||t.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;rl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Pc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yu[(i-r-1)%Yu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Se(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):rs;m>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let p=[],y=0;for(let A=0;A<rs;++A){let R=A/x,M=Math.exp(-R*R/2);p.push(M),A===0?y+=M:A<m&&(y+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[i],T=3*_*(i>v-qs?i-v+qs:0),E=4*(this._cubeSize-_);rl(e,T,E,3*_,2*_),l.setRenderTarget(e),l.render(h,Pc)}};function G0(s){let t=[],e=[],n=[],i=s,r=s-qs+1+Xu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-qs?l=Xu[a-s+qs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,R=E>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(M,x*g*E),v.set(d,m*g*E);let b=[E,E,E,E,E,E];_.set(b,p*g*E)}let T=new Pe;T.setAttribute("position",new Te(y,x)),T.setAttribute("uv",new Te(v,m)),T.setAttribute("faceIndex",new Te(_,p)),t.push(T),i>qs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $u(s,t,e){let n=new kn(s,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rl(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function W0(s,t,e){let n=new Float32Array(rs),i=new N(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Zu(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Ju(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Xc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function X0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===yo||l===Mo,u=l===Qi||l===ts;if(c||u){let h=t.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ol(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new ol(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function q0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Y0(s,t,e,n){let i={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){let T=y[v+0],E=y[v+1],A=y[v+2];d.push(T,E,E,A,A,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let T=v+0,E=v+1,A=v+2;d.push(T,E,E,A,A,T)}}else return;let m=new(Ec(d)?Cr:Zi)(d,1);m.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function $0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Z0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function J0(s,t,e){let n=new WeakMap,i=new me;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*T*4*h),A=new Er(E,_,T,h);A.type=In,A.needsUpdate=!0;let R=v*4;for(let b=0;b<h;b++){let I=m[b],D=p[b],B=y[b],z=_*T*4*b;for(let X=0;X<I.count;X++){let H=X*R;f===!0&&(i.fromBufferAttribute(I,X),E[z+H+0]=i.x,E[z+H+1]=i.y,E[z+H+2]=i.z,E[z+H+3]=0),g===!0&&(i.fromBufferAttribute(D,X),E[z+H+4]=i.x,E[z+H+5]=i.y,E[z+H+6]=i.z,E[z+H+7]=0),x===!0&&(i.fromBufferAttribute(B,X),E[z+H+8]=i.x,E[z+H+9]=i.y,E[z+H+10]=i.z,E[z+H+11]=B.itemSize===4?i.w:1)}}d={count:h,texture:A,size:new zt(_,T)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function K0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var md=new $e,Ku=new Ur(1,1),gd=new Er,xd=new qa,_d=new Ir,ju=[],Qu=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function $s(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ju[i];if(r===void 0&&(r=new Float32Array(i),ju[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ee(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function cl(s,t){let e=Qu[t];e===void 0&&(e=new Int32Array(t),Qu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function j0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function ng(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;nd.set(n),s.uniformMatrix2fv(this.addr,!1,nd),Ae(e,n)}}function ig(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;ed.set(n),s.uniformMatrix3fv(this.addr,!1,ed),Ae(e,n)}}function sg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;td.set(n),s.uniformMatrix4fv(this.addr,!1,td),Ae(e,n)}}function rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function fg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ku.compareFunction=wc,r=Ku):r=md,e.setTexture2D(t||r,i)}function pg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xd,i)}function mg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||_d,i)}function gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gd,i)}function xg(s){switch(s){case 5126:return j0;case 35664:return Q0;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function _g(s,t){s.uniform1fv(this.addr,t)}function vg(s,t){let e=$s(t,this.size,2);s.uniform2fv(this.addr,e)}function yg(s,t){let e=$s(t,this.size,3);s.uniform3fv(this.addr,e)}function Mg(s,t){let e=$s(t,this.size,4);s.uniform4fv(this.addr,e)}function bg(s,t){let e=$s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sg(s,t){let e=$s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wg(s,t){let e=$s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Tg(s,t){s.uniform1iv(this.addr,t)}function Eg(s,t){s.uniform2iv(this.addr,t)}function Ag(s,t){s.uniform3iv(this.addr,t)}function Cg(s,t){s.uniform4iv(this.addr,t)}function Rg(s,t){s.uniform1uiv(this.addr,t)}function Ig(s,t){s.uniform2uiv(this.addr,t)}function Pg(s,t){s.uniform3uiv(this.addr,t)}function Lg(s,t){s.uniform4uiv(this.addr,t)}function Dg(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||md,r[a])}function Ug(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||xd,r[a])}function Ng(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||_d,r[a])}function Fg(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||gd,r[a])}function Og(s){switch(s){case 5126:return _g;case 35664:return vg;case 35665:return yg;case 35666:return Mg;case 35674:return bg;case 35675:return Sg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}var Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}},Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Og(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function id(s,t){s.seq.push(t),s.map[t.id]=t}function Bg(s,t,e){let n=s.name,i=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),a=Fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){id(e,c===void 0?new Oc(o,s,t):new Bc(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new zc(o),id(e,h)),e=h}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Bg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function sd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var zg=37297,kg=0;function Vg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rd=new Nt;function Hg(s){Wt._getMatrix(rd,Wt.workingColorSpace,s);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(s)){case Sr:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ad(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vg(s.getShaderSource(t),o)}else return r}function Gg(s,t){let e=Hg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wg(s,t){let e;switch(t){case bu:e="Linear";break;case Su:e="Reinhard";break;case wu:e="Cineon";break;case Tu:e="ACESFilmic";break;case Au:e="AgX";break;case Cu:e="Neutral";break;case Eu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new N;function Xg(){Wt.getLuminanceCoefficients(al);let s=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Yg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $g(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function jr(s){return s!==""}function od(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ld(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(s){return s.replace(Zg,Kg)}var Jg=new Map;function Kg(s,t){let e=Ft[t];if(e===void 0){let n=Jg.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}var jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(s){return s.replace(jg,Qg)}function Qg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function tx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ho?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function ex(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function ix(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case vo:t="ENVMAP_BLENDING_MULTIPLY";break;case yu:t="ENVMAP_BLENDING_MIX";break;case Mu:t="ENVMAP_BLENDING_ADD";break}return t}function sx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function rx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tx(e),c=ex(e),u=nx(e),h=ix(e),d=sx(e),f=qg(e),g=Yg(r),x=i.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(jr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Ft.tonemapping_pars_fragment:"",e.toneMapping!==ri?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=kc(a),a=od(a,e),a=ld(a,e),o=kc(o),o=od(o,e),o=ld(o,e),a=cd(a),o=cd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,_=y+p+o,T=sd(i,i.VERTEX_SHADER,v),E=sd(i,i.FRAGMENT_SHADER,_);i.attachShader(x,T),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(I){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(T)||"",z=i.getShaderInfoLog(E)||"",X=D.trim(),H=B.trim(),Q=z.trim(),G=!0,rt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,E);else{let ct=ad(i,T,"vertex"),St=ad(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ct+`
`+St)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||Q==="")&&(rt=!1);rt&&(I.diagnostics={runnable:G,programLog:X,vertexShader:{log:H,prefix:m},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(T),i.deleteShader(E),R=new Ys(i,x),M=$g(i,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,zg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var ax=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hc(t),e.set(t,n)),n}},Hc=class{constructor(t){this.id=ax++,this.code=t,this.usedTimes=0}};function ox(s,t,e,n,i,r,a){let o=new Ar,l=new Vc,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,D,B){let z=D.fog,X=B.geometry,H=M.isMeshStandardMaterial?D.environment:null,Q=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),G=Q&&Q.mapping===Xr?Q.image.height:null,rt=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,St=ct!==void 0?ct.length:0,kt=0;X.morphAttributes.position!==void 0&&(kt=1),X.morphAttributes.normal!==void 0&&(kt=2),X.morphAttributes.color!==void 0&&(kt=3);let ie,ce,Zt,Y;if(rt){let Jt=Wn[rt];ie=Jt.vertexShader,ce=Jt.fragmentShader}else ie=M.vertexShader,ce=M.fragmentShader,l.update(M),Zt=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let J=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),It=B.isInstancedMesh===!0,bt=B.isBatchedMesh===!0,Gt=!!M.map,Oe=!!M.matcap,P=!!Q,he=!!M.aoMap,Ut=!!M.lightMap,Ct=!!M.bumpMap,mt=!!M.normalMap,ue=!!M.displacementMap,gt=!!M.emissiveMap,Bt=!!M.metalnessMap,Ce=!!M.roughnessMap,be=M.anisotropy>0,C=M.clearcoat>0,S=M.dispersion>0,O=M.iridescence>0,q=M.sheen>0,Z=M.transmission>0,W=be&&!!M.anisotropyMap,Mt=C&&!!M.clearcoatMap,nt=C&&!!M.clearcoatNormalMap,xt=C&&!!M.clearcoatRoughnessMap,_t=O&&!!M.iridescenceMap,tt=O&&!!M.iridescenceThicknessMap,lt=q&&!!M.sheenColorMap,At=q&&!!M.sheenRoughnessMap,vt=!!M.specularMap,at=!!M.specularColorMap,Ot=!!M.specularIntensityMap,L=Z&&!!M.transmissionMap,et=Z&&!!M.thicknessMap,it=!!M.gradientMap,ut=!!M.alphaMap,K=M.alphaTest>0,$=!!M.alphaHash,pt=!!M.extensions,Lt=ri;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Lt=s.toneMapping);let se={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:ce,defines:M.defines,customVertexShaderID:Zt,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:bt,batchingColor:bt&&B._colorsTexture!==null,instancing:It,instancingColor:It&&B.instanceColor!==null,instancingMorph:It&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:$i,alphaToCoverage:!!M.alphaToCoverage,map:Gt,matcap:Oe,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:G,aoMap:he,lightMap:Ut,bumpMap:Ct,normalMap:mt,displacementMap:d&&ue,emissiveMap:gt,normalMapObjectSpace:mt&&M.normalMapType===Lu,normalMapTangentSpace:mt&&M.normalMapType===Sc,metalnessMap:Bt,roughnessMap:Ce,anisotropy:be,anisotropyMap:W,clearcoat:C,clearcoatMap:Mt,clearcoatNormalMap:nt,clearcoatRoughnessMap:xt,dispersion:S,iridescence:O,iridescenceMap:_t,iridescenceThicknessMap:tt,sheen:q,sheenColorMap:lt,sheenRoughnessMap:At,specularMap:vt,specularColorMap:at,specularIntensityMap:Ot,transmission:Z,transmissionMap:L,thicknessMap:et,gradientMap:it,opaque:M.transparent===!1&&M.blending===qi&&M.alphaToCoverage===!1,alphaMap:ut,alphaTest:K,alphaHash:$,combine:M.combine,mapUv:Gt&&x(M.map.channel),aoMapUv:he&&x(M.aoMap.channel),lightMapUv:Ut&&x(M.lightMap.channel),bumpMapUv:Ct&&x(M.bumpMap.channel),normalMapUv:mt&&x(M.normalMap.channel),displacementMapUv:ue&&x(M.displacementMap.channel),emissiveMapUv:gt&&x(M.emissiveMap.channel),metalnessMapUv:Bt&&x(M.metalnessMap.channel),roughnessMapUv:Ce&&x(M.roughnessMap.channel),anisotropyMapUv:W&&x(M.anisotropyMap.channel),clearcoatMapUv:Mt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(M.sheenRoughnessMap.channel),specularMapUv:vt&&x(M.specularMap.channel),specularColorMapUv:at&&x(M.specularColorMap.channel),specularIntensityMapUv:Ot&&x(M.specularIntensityMap.channel),transmissionMapUv:L&&x(M.transmissionMap.channel),thicknessMapUv:et&&x(M.thicknessMap.channel),alphaMapUv:ut&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(mt||be),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Gt||ut),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:kt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Gt&&M.map.isVideoTexture===!0&&Wt.getTransfer(M.map.colorSpace)===Kt,decodeVideoTextureEmissive:gt&&M.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(M.emissiveMap.colorSpace)===Kt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ue,flipSided:M.side===Ze,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:pt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&M.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(y(b,M),v(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let b=g[M.type],I;if(b){let D=Wn[b];I=Gu.clone(D.uniforms)}else I=M.uniforms;return I}function T(M,b){let I;for(let D=0,B=u.length;D<B;D++){let z=u[D];if(z.cacheKey===b){I=z,++I.usedTimes;break}}return I===void 0&&(I=new rx(s,b,M,r),u.push(I)),I}function E(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:R}}function lx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ud(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function dd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h,d,f,g,x,m){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function o(h,d,f,g,x,m){let p=a(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(h,d,f,g,x,m){let p=a(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||cx),n.length>1&&n.sort(d||ud),i.length>1&&i.sort(d||ud)}function u(){for(let h=t,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:c}}function hx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new dd,s.set(n,[a])):i>=r.length?(a=new dd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ux(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new yt};break;case"SpotLight":e={position:new N,direction:new N,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function dx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var fx=0;function px(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mx(s){let t=new ux,e=dx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new Yt,a=new Yt;function o(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,T=0,E=0,A=0;c.sort(px);for(let M=0,b=c.length;M<b;M++){let I=c[M],D=I.color,B=I.intensity,z=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*B,h+=D.g*B,d+=D.b*B;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],B);A++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,G=e.get(I);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=H,f++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(D).multiplyScalar(B),H.distance=z,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let Q=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,Q.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=Q.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=X,_++}x++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(D).multiplyScalar(B),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let Q=I.shadow,G=e.get(I);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(B),H.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=H,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=A,n.version=fx++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function fd(s){let t=new mx(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function gx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new fd(s),t.set(i,[o])):r>=a.length?(o=new fd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vx(s,t,e){let n=new Ei,i=new zt,r=new zt,a=new me,o=new Ka({depthPacking:Pu}),l=new ja,c={},u=e.maxTextureSize,h={[ni]:Ze,[Ze]:ni,[Ue]:Ue},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:xx,fragmentShader:_x}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(si),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=p!==Gn&&this.type===Gn,z=p===Gn&&this.type!==Gn;for(let X=0,H=E.length;X<H;X++){let Q=E[X],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let rt=G.getFrameExtents();if(i.multiply(rt),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/rt.x),i.x=r.x*rt.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/rt.y),i.y=r.y*rt.y,G.mapSize.y=r.y)),G.map===null||B===!0||z===!0){let St=this.type!==Gn?{minFilter:je,magFilter:je}:{};G.map!==null&&G.map.dispose(),G.map=new kn(i.x,i.y,St),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let ct=G.getViewportCount();for(let St=0;St<ct;St++){let kt=G.getViewport(St);a.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),D.viewport(a),G.updateMatrices(Q,St),n=G.getFrustum(),_(A,R,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Gn&&y(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,I)};function y(E,A){let R=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new kn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,R,f,x,null)}function v(E,A,R,M){let b=null,I=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=R.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=b.uuid,B=A.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let X=z[B];X===void 0&&(X=b.clone(),z[B]=X,A.addEventListener("dispose",T)),b=X}if(b.visible=A.visible,b.wireframe=A.wireframe,M===Gn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=s.properties.get(b);D.light=R}return b}function _(E,A,R,M,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Gn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let B=t.update(E),z=E.material;if(Array.isArray(z)){let X=B.groups;for(let H=0,Q=X.length;H<Q;H++){let G=X[H],rt=z[G.materialIndex];if(rt&&rt.visible){let ct=v(E,rt,M,b);E.onBeforeShadow(s,E,A,R,B,ct,G),s.renderBufferDirect(R,null,B,ct,E,G),E.onAfterShadow(s,E,A,R,B,ct,G)}}}else if(z.visible){let X=v(E,z,M,b);E.onBeforeShadow(s,E,A,R,B,X,null),s.renderBufferDirect(R,null,B,X,E,null),E.onAfterShadow(s,E,A,R,B,X,null)}}let D=E.children;for(let B=0,z=D.length;B<z;B++)_(D[B],A,R,M,b)}function T(E){E.target.removeEventListener("dispose",T);for(let R in c){let M=c[R],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var yx={[uo]:fo,[po]:xo,[mo]:_o,[Yi]:go,[fo]:uo,[xo]:po,[_o]:mo,[go]:Yi};function Mx(s,t){function e(){let L=!1,et=new me,it=null,ut=new me(0,0,0,0);return{setMask:function(K){it!==K&&!L&&(s.colorMask(K,K,K,K),it=K)},setLocked:function(K){L=K},setClear:function(K,$,pt,Lt,se){se===!0&&(K*=Lt,$*=Lt,pt*=Lt),et.set(K,$,pt,Lt),ut.equals(et)===!1&&(s.clearColor(K,$,pt,Lt),ut.copy(et))},reset:function(){L=!1,it=null,ut.set(-1,0,0,0)}}}function n(){let L=!1,et=!1,it=null,ut=null,K=null;return{setReversed:function($){if(et!==$){let pt=t.get("EXT_clip_control");$?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),et=$;let Lt=K;K=null,this.setClear(Lt)}},getReversed:function(){return et},setTest:function($){$?J(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function($){it!==$&&!L&&(s.depthMask($),it=$)},setFunc:function($){if(et&&($=yx[$]),ut!==$){switch($){case uo:s.depthFunc(s.NEVER);break;case fo:s.depthFunc(s.ALWAYS);break;case po:s.depthFunc(s.LESS);break;case Yi:s.depthFunc(s.LEQUAL);break;case mo:s.depthFunc(s.EQUAL);break;case go:s.depthFunc(s.GEQUAL);break;case xo:s.depthFunc(s.GREATER);break;case _o:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=$}},setLocked:function($){L=$},setClear:function($){K!==$&&(et&&($=1-$),s.clearDepth($),K=$)},reset:function(){L=!1,it=null,ut=null,K=null,et=!1}}}function i(){let L=!1,et=null,it=null,ut=null,K=null,$=null,pt=null,Lt=null,se=null;return{setTest:function(Jt){L||(Jt?J(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(Jt){et!==Jt&&!L&&(s.stencilMask(Jt),et=Jt)},setFunc:function(Jt,Yn,Un){(it!==Jt||ut!==Yn||K!==Un)&&(s.stencilFunc(Jt,Yn,Un),it=Jt,ut=Yn,K=Un)},setOp:function(Jt,Yn,Un){($!==Jt||pt!==Yn||Lt!==Un)&&(s.stencilOp(Jt,Yn,Un),$=Jt,pt=Yn,Lt=Un)},setLocked:function(Jt){L=Jt},setClear:function(Jt){se!==Jt&&(s.clearStencil(Jt),se=Jt)},reset:function(){L=!1,et=null,it=null,ut=null,K=null,$=null,pt=null,Lt=null,se=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,T=null,E=null,A=new yt(0,0,0),R=0,M=!1,b=null,I=null,D=null,B=null,z=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=Q>=2);let rt=null,ct={},St=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),ie=new me().fromArray(St),ce=new me().fromArray(kt);function Zt(L,et,it,ut){let K=new Uint8Array(4),$=s.createTexture();s.bindTexture(L,$),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pt=0;pt<it;pt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,K):s.texImage2D(et+pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,K);return $}let Y={};Y[s.TEXTURE_2D]=Zt(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Zt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Zt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Zt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(Yi),Ct(!1),mt(uc),J(s.CULL_FACE),he(si);function J(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function dt(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function It(L,et){return h[L]!==et?(s.bindFramebuffer(L,et),h[L]=et,L===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=et),L===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=et),!0):!1}function bt(L,et){let it=f,ut=!1;if(L){it=d.get(et),it===void 0&&(it=[],d.set(et,it));let K=L.textures;if(it.length!==K.length||it[0]!==s.COLOR_ATTACHMENT0){for(let $=0,pt=K.length;$<pt;$++)it[$]=s.COLOR_ATTACHMENT0+$;it.length=K.length,ut=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,ut=!0);ut&&s.drawBuffers(it)}function Gt(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let Oe={[Si]:s.FUNC_ADD,[iu]:s.FUNC_SUBTRACT,[su]:s.FUNC_REVERSE_SUBTRACT};Oe[ru]=s.MIN,Oe[au]=s.MAX;let P={[ou]:s.ZERO,[lu]:s.ONE,[cu]:s.SRC_COLOR,[za]:s.SRC_ALPHA,[mu]:s.SRC_ALPHA_SATURATE,[fu]:s.DST_COLOR,[uu]:s.DST_ALPHA,[hu]:s.ONE_MINUS_SRC_COLOR,[ka]:s.ONE_MINUS_SRC_ALPHA,[pu]:s.ONE_MINUS_DST_COLOR,[du]:s.ONE_MINUS_DST_ALPHA,[gu]:s.CONSTANT_COLOR,[xu]:s.ONE_MINUS_CONSTANT_COLOR,[_u]:s.CONSTANT_ALPHA,[vu]:s.ONE_MINUS_CONSTANT_ALPHA};function he(L,et,it,ut,K,$,pt,Lt,se,Jt){if(L===si){x===!0&&(dt(s.BLEND),x=!1);return}if(x===!1&&(J(s.BLEND),x=!0),L!==nu){if(L!==m||Jt!==M){if((p!==Si||_!==Si)&&(s.blendEquation(s.FUNC_ADD),p=Si,_=Si),Jt)switch(L){case qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ks:s.blendFunc(s.ONE,s.ONE);break;case fc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,v=null,T=null,E=null,A.set(0,0,0),R=0,m=L,M=Jt}return}K=K||et,$=$||it,pt=pt||ut,(et!==p||K!==_)&&(s.blendEquationSeparate(Oe[et],Oe[K]),p=et,_=K),(it!==y||ut!==v||$!==T||pt!==E)&&(s.blendFuncSeparate(P[it],P[ut],P[$],P[pt]),y=it,v=ut,T=$,E=pt),(Lt.equals(A)===!1||se!==R)&&(s.blendColor(Lt.r,Lt.g,Lt.b,se),A.copy(Lt),R=se),m=L,M=!1}function Ut(L,et){L.side===Ue?dt(s.CULL_FACE):J(s.CULL_FACE);let it=L.side===Ze;et&&(it=!it),Ct(it),L.blending===qi&&L.transparent===!1?he(si):he(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ut=L.stencilWrite;o.setTest(ut),ut&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),gt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(L){b!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),b=L)}function mt(L){L!==tu?(J(s.CULL_FACE),L!==I&&(L===uc?s.cullFace(s.BACK):L===eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),I=L}function ue(L){L!==D&&(H&&s.lineWidth(L),D=L)}function gt(L,et,it){L?(J(s.POLYGON_OFFSET_FILL),(B!==et||z!==it)&&(s.polygonOffset(et,it),B=et,z=it)):dt(s.POLYGON_OFFSET_FILL)}function Bt(L){L?J(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function Ce(L){L===void 0&&(L=s.TEXTURE0+X-1),rt!==L&&(s.activeTexture(L),rt=L)}function be(L,et,it){it===void 0&&(rt===null?it=s.TEXTURE0+X-1:it=rt);let ut=ct[it];ut===void 0&&(ut={type:void 0,texture:void 0},ct[it]=ut),(ut.type!==L||ut.texture!==et)&&(rt!==it&&(s.activeTexture(it),rt=it),s.bindTexture(L,et||Y[L]),ut.type=L,ut.texture=et)}function C(){let L=ct[rt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{s.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{s.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{s.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{s.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{s.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{s.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{s.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(L){ie.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),ie.copy(L))}function At(L){ce.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ce.copy(L))}function vt(L,et){let it=c.get(et);it===void 0&&(it=new WeakMap,c.set(et,it));let ut=it.get(L);ut===void 0&&(ut=s.getUniformBlockIndex(et,L.name),it.set(L,ut))}function at(L,et){let ut=c.get(et).get(L);l.get(et)!==ut&&(s.uniformBlockBinding(et,ut,L.__bindingPointIndex),l.set(et,ut))}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},rt=null,ct={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,T=null,E=null,A=new yt(0,0,0),R=0,M=!1,b=null,I=null,D=null,B=null,z=null,ie.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:dt,bindFramebuffer:It,drawBuffers:bt,useProgram:Gt,setBlending:he,setMaterial:Ut,setFlipSided:Ct,setCullFace:mt,setLineWidth:ue,setPolygonOffset:gt,setScissorTest:Bt,activeTexture:Ce,bindTexture:be,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:_t,texImage3D:tt,updateUBOMapping:vt,uniformBlockBinding:at,texStorage2D:nt,texStorage3D:xt,texSubImage2D:q,texSubImage3D:Z,compressedTexSubImage2D:W,compressedTexSubImage3D:Mt,scissor:lt,viewport:At,reset:Ot}}function bx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Tr("canvas")}function x(C,S,O){let q=1,Z=be(C);if((Z.width>O||Z.height>O)&&(q=O/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let W=Math.floor(q*Z.width),Mt=Math.floor(q*Z.height);h===void 0&&(h=g(W,Mt));let nt=S?g(W,Mt):h;return nt.width=W,nt.height=Mt,nt.getContext("2d").drawImage(C,0,0,W,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+W+"x"+Mt+")."),nt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,S,O,q,Z=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let W=S;if(S===s.RED&&(O===s.FLOAT&&(W=s.R32F),O===s.HALF_FLOAT&&(W=s.R16F),O===s.UNSIGNED_BYTE&&(W=s.R8)),S===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(W=s.R8UI),O===s.UNSIGNED_SHORT&&(W=s.R16UI),O===s.UNSIGNED_INT&&(W=s.R32UI),O===s.BYTE&&(W=s.R8I),O===s.SHORT&&(W=s.R16I),O===s.INT&&(W=s.R32I)),S===s.RG&&(O===s.FLOAT&&(W=s.RG32F),O===s.HALF_FLOAT&&(W=s.RG16F),O===s.UNSIGNED_BYTE&&(W=s.RG8)),S===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(W=s.RG8UI),O===s.UNSIGNED_SHORT&&(W=s.RG16UI),O===s.UNSIGNED_INT&&(W=s.RG32UI),O===s.BYTE&&(W=s.RG8I),O===s.SHORT&&(W=s.RG16I),O===s.INT&&(W=s.RG32I)),S===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(W=s.RGB8UI),O===s.UNSIGNED_SHORT&&(W=s.RGB16UI),O===s.UNSIGNED_INT&&(W=s.RGB32UI),O===s.BYTE&&(W=s.RGB8I),O===s.SHORT&&(W=s.RGB16I),O===s.INT&&(W=s.RGB32I)),S===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),O===s.UNSIGNED_INT&&(W=s.RGBA32UI),O===s.BYTE&&(W=s.RGBA8I),O===s.SHORT&&(W=s.RGBA16I),O===s.INT&&(W=s.RGBA32I)),S===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(W=s.R11F_G11F_B10F)),S===s.RGBA){let Mt=Z?Sr:Wt.getTransfer(q);O===s.FLOAT&&(W=s.RGBA32F),O===s.HALF_FLOAT&&(W=s.RGBA16F),O===s.UNSIGNED_BYTE&&(W=Mt===Kt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(C,S){let O;return C?S===null||S===Pi||S===Gs?O=s.DEPTH24_STENCIL8:S===In?O=s.DEPTH32F_STENCIL8:S===Vs&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Pi||S===Gs?O=s.DEPTH_COMPONENT24:S===In?O=s.DEPTH_COMPONENT32F:S===Vs&&(O=s.DEPTH_COMPONENT16),O}function T(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==je&&C.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&u.delete(S)}function A(C){let S=C.target;S.removeEventListener("dispose",A),b(S)}function R(C){let S=n.get(C);if(S.__webglInit===void 0)return;let O=C.source,q=d.get(O);if(q){let Z=q[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(C),Object.keys(q).length===0&&d.delete(O)}n.remove(C)}function M(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let O=C.source,q=d.get(O);delete q[S.__cacheKey],a.memory.textures--}function b(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let Z=0;Z<S.__webglFramebuffer[q].length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[q][Z]);else s.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)s.deleteFramebuffer(S.__webglFramebuffer[q]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=C.textures;for(let q=0,Z=O.length;q<Z;q++){let W=n.get(O[q]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(C)}let I=0;function D(){I=0}function B(){let C=I;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),I+=1,C}function z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function X(C,S){let O=n.get(C);if(C.isVideoTexture&&Bt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,C,S);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+S)}function H(C,S){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Y(O,C,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+S)}function Q(C,S){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Y(O,C,S);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+S)}function G(C,S){let O=n.get(C);if(C.version>0&&O.__version!==C.version){J(O,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+S)}let rt={[Ps]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[Va]:s.MIRRORED_REPEAT},ct={[je]:s.NEAREST,[Ru]:s.NEAREST_MIPMAP_NEAREST,[qr]:s.NEAREST_MIPMAP_LINEAR,[Tn]:s.LINEAR,[bo]:s.LINEAR_MIPMAP_NEAREST,[Ii]:s.LINEAR_MIPMAP_LINEAR},St={[Du]:s.NEVER,[zu]:s.ALWAYS,[Uu]:s.LESS,[wc]:s.LEQUAL,[Nu]:s.EQUAL,[Bu]:s.GEQUAL,[Fu]:s.GREATER,[Ou]:s.NOTEQUAL};function kt(C,S){if(S.type===In&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===bo||S.magFilter===qr||S.magFilter===Ii||S.minFilter===Tn||S.minFilter===bo||S.minFilter===qr||S.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,rt[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,rt[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,rt[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ct[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,St[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===je||S.minFilter!==qr&&S.minFilter!==Ii||S.type===In&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(C,S){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let q=S.source,Z=d.get(q);Z===void 0&&(Z={},d.set(q,Z));let W=z(S);if(W!==C.__cacheKey){Z[W]===void 0&&(Z[W]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[W].usedTimes++;let Mt=Z[C.__cacheKey];Mt!==void 0&&(Z[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&M(S)),C.__cacheKey=W,C.__webglTexture=Z[W].texture}return O}function ce(C,S,O){return Math.floor(Math.floor(C/O)/S)}function Zt(C,S,O,q){let W=C.updateRanges;if(W.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,O,q,S.data);else{W.sort((tt,lt)=>tt.start-lt.start);let Mt=0;for(let tt=1;tt<W.length;tt++){let lt=W[Mt],At=W[tt],vt=lt.start+lt.count,at=ce(At.start,S.width,4),Ot=ce(lt.start,S.width,4);At.start<=vt+1&&at===Ot&&ce(At.start+At.count-1,S.width,4)===at?lt.count=Math.max(lt.count,At.start+At.count-lt.start):(++Mt,W[Mt]=At)}W.length=Mt+1;let nt=s.getParameter(s.UNPACK_ROW_LENGTH),xt=s.getParameter(s.UNPACK_SKIP_PIXELS),_t=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let tt=0,lt=W.length;tt<lt;tt++){let At=W[tt],vt=Math.floor(At.start/4),at=Math.ceil(At.count/4),Ot=vt%S.width,L=Math.floor(vt/S.width),et=at,it=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ot),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),e.texSubImage2D(s.TEXTURE_2D,0,Ot,L,et,it,O,q,S.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,nt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),s.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function Y(C,S,O){let q=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=s.TEXTURE_3D);let Z=ie(C,S),W=S.source;e.bindTexture(q,C.__webglTexture,s.TEXTURE0+O);let Mt=n.get(W);if(W.version!==Mt.__version||Z===!0){e.activeTexture(s.TEXTURE0+O);let nt=Wt.getPrimaries(Wt.workingColorSpace),xt=S.colorSpace===ai?null:Wt.getPrimaries(S.colorSpace),_t=S.colorSpace===ai||nt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let tt=x(S.image,!1,i.maxTextureSize);tt=Ce(S,tt);let lt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),vt=v(S.internalFormat,lt,At,S.colorSpace,S.isVideoTexture);kt(q,S);let at,Ot=S.mipmaps,L=S.isVideoTexture!==!0,et=Mt.__version===void 0||Z===!0,it=W.dataReady,ut=T(S,tt);if(S.isDepthTexture)vt=_(S.format===Ws,S.type),et&&(L?e.texStorage2D(s.TEXTURE_2D,1,vt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,vt,tt.width,tt.height,0,lt,At,null));else if(S.isDataTexture)if(Ot.length>0){L&&et&&e.texStorage2D(s.TEXTURE_2D,ut,vt,Ot[0].width,Ot[0].height);for(let K=0,$=Ot.length;K<$;K++)at=Ot[K],L?it&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,at.width,at.height,lt,At,at.data):e.texImage2D(s.TEXTURE_2D,K,vt,at.width,at.height,0,lt,At,at.data);S.generateMipmaps=!1}else L?(et&&e.texStorage2D(s.TEXTURE_2D,ut,vt,tt.width,tt.height),it&&Zt(S,tt,lt,At)):e.texImage2D(s.TEXTURE_2D,0,vt,tt.width,tt.height,0,lt,At,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){L&&et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,vt,Ot[0].width,Ot[0].height,tt.depth);for(let K=0,$=Ot.length;K<$;K++)if(at=Ot[K],S.format!==gn)if(lt!==null)if(L){if(it)if(S.layerUpdates.size>0){let pt=Ic(at.width,at.height,S.format,S.type);for(let Lt of S.layerUpdates){let se=at.data.subarray(Lt*pt/at.data.BYTES_PER_ELEMENT,(Lt+1)*pt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,Lt,at.width,at.height,1,lt,se)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,at.width,at.height,tt.depth,lt,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,vt,at.width,at.height,tt.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?it&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,at.width,at.height,tt.depth,lt,At,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,vt,at.width,at.height,tt.depth,0,lt,At,at.data)}else{L&&et&&e.texStorage2D(s.TEXTURE_2D,ut,vt,Ot[0].width,Ot[0].height);for(let K=0,$=Ot.length;K<$;K++)at=Ot[K],S.format!==gn?lt!==null?L?it&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,at.width,at.height,lt,at.data):e.compressedTexImage2D(s.TEXTURE_2D,K,vt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?it&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,at.width,at.height,lt,At,at.data):e.texImage2D(s.TEXTURE_2D,K,vt,at.width,at.height,0,lt,At,at.data)}else if(S.isDataArrayTexture)if(L){if(et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,vt,tt.width,tt.height,tt.depth),it)if(S.layerUpdates.size>0){let K=Ic(tt.width,tt.height,S.format,S.type);for(let $ of S.layerUpdates){let pt=tt.data.subarray($*K/tt.data.BYTES_PER_ELEMENT,($+1)*K/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,lt,At,pt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,lt,At,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,vt,tt.width,tt.height,tt.depth,0,lt,At,tt.data);else if(S.isData3DTexture)L?(et&&e.texStorage3D(s.TEXTURE_3D,ut,vt,tt.width,tt.height,tt.depth),it&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,lt,At,tt.data)):e.texImage3D(s.TEXTURE_3D,0,vt,tt.width,tt.height,tt.depth,0,lt,At,tt.data);else if(S.isFramebufferTexture){if(et)if(L)e.texStorage2D(s.TEXTURE_2D,ut,vt,tt.width,tt.height);else{let K=tt.width,$=tt.height;for(let pt=0;pt<ut;pt++)e.texImage2D(s.TEXTURE_2D,pt,vt,K,$,0,lt,At,null),K>>=1,$>>=1}}else if(Ot.length>0){if(L&&et){let K=be(Ot[0]);e.texStorage2D(s.TEXTURE_2D,ut,vt,K.width,K.height)}for(let K=0,$=Ot.length;K<$;K++)at=Ot[K],L?it&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,lt,At,at):e.texImage2D(s.TEXTURE_2D,K,vt,lt,At,at);S.generateMipmaps=!1}else if(L){if(et){let K=be(tt);e.texStorage2D(s.TEXTURE_2D,ut,vt,K.width,K.height)}it&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,At,tt)}else e.texImage2D(s.TEXTURE_2D,0,vt,lt,At,tt);m(S)&&p(q),Mt.__version=W.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function J(C,S,O){if(S.image.length!==6)return;let q=ie(C,S),Z=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+O);let W=n.get(Z);if(Z.version!==W.__version||q===!0){e.activeTexture(s.TEXTURE0+O);let Mt=Wt.getPrimaries(Wt.workingColorSpace),nt=S.colorSpace===ai?null:Wt.getPrimaries(S.colorSpace),xt=S.colorSpace===ai||Mt===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let _t=S.isCompressedTexture||S.image[0].isCompressedTexture,tt=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let $=0;$<6;$++)!_t&&!tt?lt[$]=x(S.image[$],!0,i.maxCubemapSize):lt[$]=tt?S.image[$].image:S.image[$],lt[$]=Ce(S,lt[$]);let At=lt[0],vt=r.convert(S.format,S.colorSpace),at=r.convert(S.type),Ot=v(S.internalFormat,vt,at,S.colorSpace),L=S.isVideoTexture!==!0,et=W.__version===void 0||q===!0,it=Z.dataReady,ut=T(S,At);kt(s.TEXTURE_CUBE_MAP,S);let K;if(_t){L&&et&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ot,At.width,At.height);for(let $=0;$<6;$++){K=lt[$].mipmaps;for(let pt=0;pt<K.length;pt++){let Lt=K[pt];S.format!==gn?vt!==null?L?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt,0,0,Lt.width,Lt.height,vt,Lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt,Ot,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt,0,0,Lt.width,Lt.height,vt,at,Lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt,Ot,Lt.width,Lt.height,0,vt,at,Lt.data)}}}else{if(K=S.mipmaps,L&&et){K.length>0&&ut++;let $=be(lt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ot,$.width,$.height)}for(let $=0;$<6;$++)if(tt){L?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,lt[$].width,lt[$].height,vt,at,lt[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ot,lt[$].width,lt[$].height,0,vt,at,lt[$].data);for(let pt=0;pt<K.length;pt++){let se=K[pt].image[$].image;L?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt+1,0,0,se.width,se.height,vt,at,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt+1,Ot,se.width,se.height,0,vt,at,se.data)}}else{L?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,vt,at,lt[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ot,vt,at,lt[$]);for(let pt=0;pt<K.length;pt++){let Lt=K[pt];L?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt+1,0,0,vt,at,Lt.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,pt+1,Ot,vt,at,Lt.image[$])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),W.__version=Z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function dt(C,S,O,q,Z,W){let Mt=r.convert(O.format,O.colorSpace),nt=r.convert(O.type),xt=v(O.internalFormat,Mt,nt,O.colorSpace),_t=n.get(S),tt=n.get(O);if(tt.__renderTarget=S,!_t.__hasExternalTextures){let lt=Math.max(1,S.width>>W),At=Math.max(1,S.height>>W);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,W,xt,lt,At,S.depth,0,Mt,nt,null):e.texImage2D(Z,W,xt,lt,At,0,Mt,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,Z,tt.__webglTexture,0,ue(S)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,Z,tt.__webglTexture,W),e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(C,S,O){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let q=S.depthTexture,Z=q&&q.isDepthTexture?q.type:null,W=_(S.stencilBuffer,Z),Mt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=ue(S);gt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,W,S.width,S.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,W,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,W,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,C)}else{let q=S.textures;for(let Z=0;Z<q.length;Z++){let W=q[Z],Mt=r.convert(W.format,W.colorSpace),nt=r.convert(W.type),xt=v(W.internalFormat,Mt,nt,W.colorSpace),_t=ue(S);O&&gt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,xt,S.width,S.height):gt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,xt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,xt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let Z=q.__webglTexture,W=ue(S);if(S.depthTexture.format===Ls)gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(S.depthTexture.format===Ws)gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Gt(C){let S=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=q}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let q=C.texture.mipmaps;q&&q.length>0?bt(S.__webglFramebuffer[0],C):bt(S.__webglFramebuffer,C)}else if(O){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=s.createRenderbuffer(),It(S.__webglDepthbuffer[q],C,!1);else{let Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,W)}}else{let q=C.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),It(S.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,W)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Oe(C,S,O){let q=n.get(C);S!==void 0&&dt(q.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Gt(C)}function P(C){let S=C.texture,O=n.get(C),q=n.get(S);C.addEventListener("dispose",A);let Z=C.textures,W=C.isWebGLCubeRenderTarget===!0,Mt=Z.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=S.version,a.memory.textures++),W){O.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[nt]=[];for(let xt=0;xt<S.mipmaps.length;xt++)O.__webglFramebuffer[nt][xt]=s.createFramebuffer()}else O.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)O.__webglFramebuffer[nt]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let nt=0,xt=Z.length;nt<xt;nt++){let _t=n.get(Z[nt]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&gt(C)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let nt=0;nt<Z.length;nt++){let xt=Z[nt];O.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[nt]);let _t=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),lt=v(xt.internalFormat,_t,tt,xt.colorSpace,C.isXRRenderTarget===!0),At=ue(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,lt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,O.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),It(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),kt(s.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)dt(O.__webglFramebuffer[nt][xt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt);else dt(O.__webglFramebuffer[nt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let nt=0,xt=Z.length;nt<xt;nt++){let _t=Z[nt],tt=n.get(_t),lt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,tt.__webglTexture),kt(lt,_t),dt(O.__webglFramebuffer,C,_t,s.COLOR_ATTACHMENT0+nt,lt,0),m(_t)&&p(lt)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,q.__webglTexture),kt(nt,S),S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)dt(O.__webglFramebuffer[xt],C,S,s.COLOR_ATTACHMENT0,nt,xt);else dt(O.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,nt,0);m(S)&&p(nt),e.unbindTexture()}C.depthBuffer&&Gt(C)}function he(C){let S=C.textures;for(let O=0,q=S.length;O<q;O++){let Z=S[O];if(m(Z)){let W=y(C),Mt=n.get(Z).__webglTexture;e.bindTexture(W,Mt),p(W),e.unbindTexture()}}}let Ut=[],Ct=[];function mt(C){if(C.samples>0){if(gt(C)===!1){let S=C.textures,O=C.width,q=C.height,Z=s.COLOR_BUFFER_BIT,W=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(C),nt=S.length>1;if(nt)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let xt=C.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let tt=n.get(S[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,tt,0)}s.blitFramebuffer(0,0,O,q,0,0,O,q,Z,s.NEAREST),l===!0&&(Ut.length=0,Ct.length=0,Ut.push(s.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ut.push(W),Ct.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ct)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let tt=n.get(S[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,tt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ue(C){return Math.min(i.maxSamples,C.samples)}function gt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Bt(C){let S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Ce(C,S){let O=C.colorSpace,q=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==$i&&O!==ai&&(Wt.getTransfer(O)===Kt?(q!==gn||Z!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Oe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=gt}function Sx(s,t){function e(n,i=ai){let r,a=Wt.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===wo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===To)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return s.BYTE;if(n===xc)return s.SHORT;if(n===Vs)return s.UNSIGNED_SHORT;if(n===So)return s.INT;if(n===Pi)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===Hs)return s.HALF_FLOAT;if(n===yc)return s.ALPHA;if(n===Mc)return s.RGB;if(n===gn)return s.RGBA;if(n===Ls)return s.DEPTH_COMPONENT;if(n===Ws)return s.DEPTH_STENCIL;if(n===Eo)return s.RED;if(n===Ao)return s.RED_INTEGER;if(n===bc)return s.RG;if(n===Co)return s.RG_INTEGER;if(n===Ro)return s.RGBA_INTEGER;if(n===Yr||n===$r||n===Zr||n===Jr)if(a===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Po||n===Lo||n===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===No||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===No)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===jo||n===Qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends ii{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gc,p={},y=e.getContextAttributes(),v=null,_=null,T=[],E=[],A=new zt,R=null,M=new De;M.viewport=new me;let b=new De;b.viewport=new me;let I=[M,b],D=new lo,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=T[Y];return J===void 0&&(J=new Ns,T[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=T[Y];return J===void 0&&(J=new Ns,T[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=T[Y];return J===void 0&&(J=new Ns,T[Y]=J),J.getHandSpace()};function X(Y){let J=E.indexOf(Y.inputSource);if(J===-1)return;let dt=T[J];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||a),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<T.length;Y++){let J=E[Y];J!==null&&(E[Y]=null,T[Y].disconnect(J))}B=null,z=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(v),f=null,d=null,h=null,i=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,It=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?Ws:Ls,It=y.stencil?Gs:Pi);let Gt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Gt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new kn(d.textureWidth,d.textureHeight,{format:gn,type:Rn,depthTexture:new Ur(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,dt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new kn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Y){for(let J=0;J<Y.removed.length;J++){let dt=Y.removed[J],It=E.indexOf(dt);It>=0&&(E[It]=null,T[It].disconnect(dt))}for(let J=0;J<Y.added.length;J++){let dt=Y.added[J],It=E.indexOf(dt);if(It===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=E.length){E.push(dt),It=Gt;break}else if(E[Gt]===null){E[Gt]=dt,It=Gt;break}if(It===-1)break}let bt=T[It];bt&&bt.connect(dt)}}let G=new N,rt=new N;function ct(Y,J,dt){G.setFromMatrixPosition(J.matrixWorld),rt.setFromMatrixPosition(dt.matrixWorld);let It=G.distanceTo(rt),bt=J.projectionMatrix.elements,Gt=dt.projectionMatrix.elements,Oe=bt[14]/(bt[10]-1),P=bt[14]/(bt[10]+1),he=(bt[9]+1)/bt[5],Ut=(bt[9]-1)/bt[5],Ct=(bt[8]-1)/bt[0],mt=(Gt[8]+1)/Gt[0],ue=Oe*Ct,gt=Oe*mt,Bt=It/(-Ct+mt),Ce=Bt*-Ct;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ce),Y.translateZ(Bt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let be=Oe+Bt,C=P+Bt,S=ue-Ce,O=gt+(It-Ce),q=he*P/C*be,Z=Ut*P/C*be;Y.projectionMatrix.makePerspective(S,O,q,Z,be,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function St(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let J=Y.near,dt=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),D.near=b.near=M.near=J,D.far=b.far=M.far=dt,(B!==D.near||z!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,z=D.far),D.layers.mask=Y.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let It=Y.parent,bt=D.cameras;St(D,It);for(let Gt=0;Gt<bt.length;Gt++)St(bt[Gt],It);bt.length===2?ct(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),kt(Y,D,It)};function kt(Y,J,dt){dt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ga*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let ie=null;function ce(Y,J){if(u=J.getViewerPose(c||a),g=J,u!==null){let dt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let It=!1;dt.length!==D.cameras.length&&(D.cameras.length=0,It=!0);for(let P=0;P<dt.length;P++){let he=dt[P],Ut=null;if(f!==null)Ut=f.getViewport(he);else{let mt=h.getViewSubImage(d,he);Ut=mt.viewport,P===0&&(t.setRenderTargetTextures(_,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(_))}let Ct=I[P];Ct===void 0&&(Ct=new De,Ct.layers.enable(P),Ct.viewport=new me,I[P]=Ct),Ct.matrix.fromArray(he.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(he.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),P===0&&(D.matrix.copy(Ct.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),It===!0&&D.cameras.push(Ct)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let P=h.getDepthInformation(dt[0]);P&&P.isValid&&P.texture&&m.init(P,i.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let P=0;P<dt.length;P++){let he=dt[P].camera;if(he){let Ut=p[he];Ut||(Ut=new Nr,p[he]=Ut);let Ct=h.getCameraImage(he);Ut.sourceTexture=Ct}}}}for(let dt=0;dt<T.length;dt++){let It=E[dt],bt=T[dt];It!==null&&bt!==void 0&&bt.update(It,J,c||a)}ie&&ie(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Zt=new pd;Zt.setAnimationLoop(ce),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}},is=new on,Ex=new Yt;function Ax(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ac(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,is.copy(_),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(is)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cx(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=i[y.id];_===void 0&&(g(y),_=u(y),i[y.id]=_,y.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){let v=h();y.__bindingPointIndex=v;let _=s.createBuffer(),T=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],_=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,A=_.length;E<A;E++){let R=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,b=R.length;M<b;M++){let I=R[M];if(f(I,E,M,T)===!0){let D=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],z=0;for(let X=0;X<B.length;X++){let H=B[X],Q=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,D+z,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,_,T){let E=y.value,A=v+"_"+_;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let R=T[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(y){let v=y.uniforms,_=0,T=16;for(let A=0,R=v.length;A<R;A++){let M=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,I=M.length;b<I;b++){let D=M[b],B=Array.isArray(D.value)?D.value:[D.value];for(let z=0,X=B.length;z<X;z++){let H=B[z],Q=x(H),G=_%T,rt=G%Q.boundary,ct=G+rt;_+=rt,ct!==0&&T-ct<Q.storage&&(_+=T-ct),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Q.storage}}}let E=_%T;return E>0&&(_+=T-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var ll=class{constructor(t={}){let{canvas:e=ku(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Ye;let E=0,A=0,R=null,M=-1,b=null,I=new me,D=new me,B=null,z=new yt(0),X=0,H=e.width,Q=e.height,G=1,rt=null,ct=null,St=new me(0,0,H,Q),kt=new me(0,0,H,Q),ie=!1,ce=new Ei,Zt=!1,Y=!1,J=new Yt,dt=new N,It=new me,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Oe(){return R===null?G:1}let P=n;function he(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",K,!1),P===null){let U="webgl2";if(P=he(U,w),P===null)throw he(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ut,Ct,mt,ue,gt,Bt,Ce,be,C,S,O,q,Z,W,Mt,nt,xt,_t,tt,lt,At,vt,at,Ot;function L(){Ut=new q0(P),Ut.init(),vt=new Sx(P,Ut),Ct=new z0(P,Ut,t,vt),mt=new Mx(P,Ut),Ct.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),ue=new Z0(P),gt=new lx,Bt=new bx(P,Ut,mt,gt,Ct,vt,ue),Ce=new V0(_),be=new X0(_),C=new ep(P),at=new O0(P,C),S=new Y0(P,C,ue,at),O=new K0(P,S,C,ue),tt=new J0(P,Ct,Bt),nt=new k0(gt),q=new ox(_,Ce,be,Ut,Ct,at,nt),Z=new Ax(_,gt),W=new hx,Mt=new gx(Ut),_t=new F0(_,Ce,be,mt,O,f,l),xt=new vx(_,O,Ct),Ot=new Cx(P,ue,Ct,mt),lt=new B0(P,Ut,ue),At=new $0(P,Ut,ue),ue.programs=q.programs,_.capabilities=Ct,_.extensions=Ut,_.properties=gt,_.renderLists=W,_.shadowMap=xt,_.state=mt,_.info=ue}L();let et=new Wc(_,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(H,Q,!1))},this.getSize=function(w){return w.set(H,Q)},this.setSize=function(w,U,k=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,Q=U,e.width=Math.floor(w*G),e.height=Math.floor(U*G),k===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(H*G,Q*G).floor()},this.setDrawingBufferSize=function(w,U,k){H=w,Q=U,G=k,e.width=Math.floor(w*k),e.height=Math.floor(U*k),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(St)},this.setViewport=function(w,U,k,V){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,U,k,V),mt.viewport(I.copy(St).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(kt)},this.setScissor=function(w,U,k,V){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,U,k,V),mt.scissor(D.copy(kt).multiplyScalar(G).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){mt.setScissorTest(ie=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,k=!0){let V=0;if(w){let F=!1;if(R!==null){let j=R.texture.format;F=j===Ro||j===Co||j===Ao}if(F){let j=R.texture.type,ot=j===Rn||j===Pi||j===Vs||j===Gs||j===wo||j===To,ft=_t.getClearColor(),ht=_t.getClearAlpha(),Et=ft.r,Rt=ft.g,wt=ft.b;ot?(g[0]=Et,g[1]=Rt,g[2]=wt,g[3]=ht,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Et,x[1]=Rt,x[2]=wt,x[3]=ht,P.clearBufferiv(P.COLOR,0,x))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT),k&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",K,!1),_t.dispose(),W.dispose(),Mt.dispose(),gt.dispose(),Ce.dispose(),be.dispose(),O.dispose(),at.dispose(),Ot.dispose(),q.dispose(),et.dispose(),et.removeEventListener("sessionstart",Un),et.removeEventListener("sessionend",yh),Bi.stop()};function it(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=ue.autoReset,U=xt.enabled,k=xt.autoUpdate,V=xt.needsUpdate,F=xt.type;L(),ue.autoReset=w,xt.enabled=U,xt.autoUpdate=k,xt.needsUpdate=V,xt.type=F}function K(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $(w){let U=w.target;U.removeEventListener("dispose",$),pt(U)}function pt(w){Lt(w),gt.remove(w)}function Lt(w){let U=gt.get(w).programs;U!==void 0&&(U.forEach(function(k){q.releaseProgram(k)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,k,V,F,j){U===null&&(U=bt);let ot=F.isMesh&&F.matrixWorld.determinant()<0,ft=of(w,U,k,V,F);mt.setMaterial(V,ot);let ht=k.index,Et=1;if(V.wireframe===!0){if(ht=S.getWireframeAttribute(k),ht===void 0)return;Et=2}let Rt=k.drawRange,wt=k.attributes.position,Vt=Rt.start*Et,ee=(Rt.start+Rt.count)*Et;j!==null&&(Vt=Math.max(Vt,j.start*Et),ee=Math.min(ee,(j.start+j.count)*Et)),ht!==null?(Vt=Math.max(Vt,0),ee=Math.min(ee,ht.count)):wt!=null&&(Vt=Math.max(Vt,0),ee=Math.min(ee,wt.count));let _e=ee-Vt;if(_e<0||_e===1/0)return;at.setup(F,V,ft,k,ht);let oe,ne=lt;if(ht!==null&&(oe=C.get(ht),ne=At,ne.setIndex(oe)),F.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*Oe()),ne.setMode(P.LINES)):ne.setMode(P.TRIANGLES);else if(F.isLine){let Tt=V.linewidth;Tt===void 0&&(Tt=1),mt.setLineWidth(Tt*Oe()),F.isLineSegments?ne.setMode(P.LINES):F.isLineLoop?ne.setMode(P.LINE_LOOP):ne.setMode(P.LINE_STRIP)}else F.isPoints?ne.setMode(P.POINTS):F.isSprite&&ne.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))ne.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Tt=F._multiDrawStarts,fe=F._multiDrawCounts,Xt=F._multiDrawCount,en=ht?C.get(ht).bytesPerElement:1,fs=gt.get(V).currentProgram.getUniforms();for(let nn=0;nn<Xt;nn++)fs.setValue(P,"_gl_DrawID",nn),ne.render(Tt[nn]/en,fe[nn])}else if(F.isInstancedMesh)ne.renderInstances(Vt,_e,F.count);else if(k.isInstancedBufferGeometry){let Tt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,fe=Math.min(k.instanceCount,Tt);ne.renderInstances(Vt,_e,fe)}else ne.render(Vt,_e)};function se(w,U,k){w.transparent===!0&&w.side===Ue&&w.forceSinglePass===!1?(w.side=Ze,w.needsUpdate=!0,da(w,U,k),w.side=ni,w.needsUpdate=!0,da(w,U,k),w.side=Ue):da(w,U,k)}this.compile=function(w,U,k=null){k===null&&(k=w),p=Mt.get(k),p.init(U),v.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==k&&w.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let j=F.material;if(j)if(Array.isArray(j))for(let ot=0;ot<j.length;ot++){let ft=j[ot];se(ft,k,F),V.add(ft)}else se(j,k,F),V.add(j)}),p=v.pop(),V},this.compileAsync=function(w,U,k=null){let V=this.compile(w,U,k);return new Promise(F=>{function j(){if(V.forEach(function(ot){gt.get(ot).currentProgram.isReady()&&V.delete(ot)}),V.size===0){F(w);return}setTimeout(j,10)}Ut.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Jt=null;function Yn(w){Jt&&Jt(w)}function Un(){Bi.stop()}function yh(){Bi.start()}let Bi=new pd;Bi.setAnimationLoop(Yn),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(w){Jt=w,et.setAnimationLoop(w),w===null?Bi.stop():Bi.start()},et.addEventListener("sessionstart",Un),et.addEventListener("sessionend",yh),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(U),U=et.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,U,R),p=Mt.get(w,v.length),p.init(U),v.push(p),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ce.setFromProjectionMatrix(J,wn,U.reversedDepth),Y=this.localClippingEnabled,Zt=nt.init(this.clippingPlanes,Y),m=W.get(w,y.length),m.init(),y.push(m),et.enabled===!0&&et.isPresenting===!0){let j=_.xr.getDepthSensingMesh();j!==null&&El(j,U,-1/0,_.sortObjects)}El(w,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,ct),Gt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Gt&&_t.addToRenderList(m,w),this.info.render.frame++,Zt===!0&&nt.beginShadows();let k=p.state.shadowsArray;xt.render(k,w,U),Zt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){let j=U.cameras;if(F.length>0)for(let ot=0,ft=j.length;ot<ft;ot++){let ht=j[ot];bh(V,F,w,ht)}Gt&&_t.render(w);for(let ot=0,ft=j.length;ot<ft;ot++){let ht=j[ot];Mh(m,w,ht,ht.viewport)}}else F.length>0&&bh(V,F,w,U),Gt&&_t.render(w),Mh(m,w,U);R!==null&&A===0&&(Bt.updateMultisampleRenderTarget(R),Bt.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(_,w,U),at.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Zt===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function El(w,U,k,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ce.intersectsSprite(w)){V&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);let ot=O.update(w),ft=w.material;ft.visible&&m.push(w,ot,ft,k,It.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ce.intersectsObject(w))){let ot=O.update(w),ft=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),It.copy(ot.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(ft)){let ht=ot.groups;for(let Et=0,Rt=ht.length;Et<Rt;Et++){let wt=ht[Et],Vt=ft[wt.materialIndex];Vt&&Vt.visible&&m.push(w,ot,Vt,k,It.z,wt)}}else ft.visible&&m.push(w,ot,ft,k,It.z,null)}}let j=w.children;for(let ot=0,ft=j.length;ot<ft;ot++)El(j[ot],U,k,V)}function Mh(w,U,k,V){let F=w.opaque,j=w.transmissive,ot=w.transparent;p.setupLightsView(k),Zt===!0&&nt.setGlobalState(_.clippingPlanes,k),V&&mt.viewport(I.copy(V)),F.length>0&&ua(F,U,k),j.length>0&&ua(j,U,k),ot.length>0&&ua(ot,U,k),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function bh(w,U,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new kn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?Hs:Rn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let j=p.state.transmissionRenderTarget[V.id],ot=V.viewport||I;j.setSize(ot.z*_.transmissionResolutionScale,ot.w*_.transmissionResolutionScale);let ft=_.getRenderTarget(),ht=_.getActiveCubeFace(),Et=_.getActiveMipmapLevel();_.setRenderTarget(j),_.getClearColor(z),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Gt&&_t.render(k);let Rt=_.toneMapping;_.toneMapping=ri;let wt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),Zt===!0&&nt.setGlobalState(_.clippingPlanes,V),ua(w,k,V),Bt.updateMultisampleRenderTarget(j),Bt.updateRenderTargetMipmap(j),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ee=0,_e=U.length;ee<_e;ee++){let oe=U[ee],ne=oe.object,Tt=oe.geometry,fe=oe.material,Xt=oe.group;if(fe.side===Ue&&ne.layers.test(V.layers)){let en=fe.side;fe.side=Ze,fe.needsUpdate=!0,Sh(ne,k,V,Tt,fe,Xt),fe.side=en,fe.needsUpdate=!0,Vt=!0}}Vt===!0&&(Bt.updateMultisampleRenderTarget(j),Bt.updateRenderTargetMipmap(j))}_.setRenderTarget(ft,ht,Et),_.setClearColor(z,X),wt!==void 0&&(V.viewport=wt),_.toneMapping=Rt}function ua(w,U,k){let V=U.isScene===!0?U.overrideMaterial:null;for(let F=0,j=w.length;F<j;F++){let ot=w[F],ft=ot.object,ht=ot.geometry,Et=ot.group,Rt=ot.material;Rt.allowOverride===!0&&V!==null&&(Rt=V),ft.layers.test(k.layers)&&Sh(ft,U,k,ht,Rt,Et)}}function Sh(w,U,k,V,F,j){w.onBeforeRender(_,U,k,V,F,j),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,U,k,V,w,j),F.transparent===!0&&F.side===Ue&&F.forceSinglePass===!1?(F.side=Ze,F.needsUpdate=!0,_.renderBufferDirect(k,U,V,F,w,j),F.side=ni,F.needsUpdate=!0,_.renderBufferDirect(k,U,V,F,w,j),F.side=Ue):_.renderBufferDirect(k,U,V,F,w,j),w.onAfterRender(_,U,k,V,F,j)}function da(w,U,k){U.isScene!==!0&&(U=bt);let V=gt.get(w),F=p.state.lights,j=p.state.shadowsArray,ot=F.state.version,ft=q.getParameters(w,F.state,j,U,k),ht=q.getProgramCacheKey(ft),Et=V.programs;V.environment=w.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(w.isMeshStandardMaterial?be:Ce).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Et===void 0&&(w.addEventListener("dispose",$),Et=new Map,V.programs=Et);let Rt=Et.get(ht);if(Rt!==void 0){if(V.currentProgram===Rt&&V.lightsStateVersion===ot)return Th(w,ft),Rt}else ft.uniforms=q.getUniforms(w),w.onBeforeCompile(ft,_),Rt=q.acquireProgram(ft,ht),Et.set(ht,Rt),V.uniforms=ft.uniforms;let wt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=nt.uniform),Th(w,ft),V.needsLights=cf(w),V.lightsStateVersion=ot,V.needsLights&&(wt.ambientLightColor.value=F.state.ambient,wt.lightProbe.value=F.state.probe,wt.directionalLights.value=F.state.directional,wt.directionalLightShadows.value=F.state.directionalShadow,wt.spotLights.value=F.state.spot,wt.spotLightShadows.value=F.state.spotShadow,wt.rectAreaLights.value=F.state.rectArea,wt.ltc_1.value=F.state.rectAreaLTC1,wt.ltc_2.value=F.state.rectAreaLTC2,wt.pointLights.value=F.state.point,wt.pointLightShadows.value=F.state.pointShadow,wt.hemisphereLights.value=F.state.hemi,wt.directionalShadowMap.value=F.state.directionalShadowMap,wt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,wt.spotShadowMap.value=F.state.spotShadowMap,wt.spotLightMatrix.value=F.state.spotLightMatrix,wt.spotLightMap.value=F.state.spotLightMap,wt.pointShadowMap.value=F.state.pointShadowMap,wt.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Rt,V.uniformsList=null,Rt}function wh(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Ys.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Th(w,U){let k=gt.get(w);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function of(w,U,k,V,F){U.isScene!==!0&&(U=bt),Bt.resetTextureUnits();let j=U.fog,ot=V.isMeshStandardMaterial?U.environment:null,ft=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:$i,ht=(V.isMeshStandardMaterial?be:Ce).get(V.envMap||ot),Et=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Rt=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),wt=!!k.morphAttributes.position,Vt=!!k.morphAttributes.normal,ee=!!k.morphAttributes.color,_e=ri;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=_.toneMapping);let oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ne=oe!==void 0?oe.length:0,Tt=gt.get(V),fe=p.state.lights;if(Zt===!0&&(Y===!0||w!==b)){let Xe=w===b&&V.id===M;nt.setState(V,w,Xe)}let Xt=!1;V.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==fe.state.version||Tt.outputColorSpace!==ft||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==ht||V.fog===!0&&Tt.fog!==j||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==Et||Tt.vertexTangents!==Rt||Tt.morphTargets!==wt||Tt.morphNormals!==Vt||Tt.morphColors!==ee||Tt.toneMapping!==_e||Tt.morphTargetsCount!==ne)&&(Xt=!0):(Xt=!0,Tt.__version=V.version);let en=Tt.currentProgram;Xt===!0&&(en=da(V,U,F));let fs=!1,nn=!1,ar=!1,pe=en.getUniforms(),hn=Tt.uniforms;if(mt.useProgram(en.program)&&(fs=!0,nn=!0,ar=!0),V.id!==M&&(M=V.id,nn=!0),fs||b!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pe.setValue(P,"projectionMatrix",w.projectionMatrix),pe.setValue(P,"viewMatrix",w.matrixWorldInverse);let Je=pe.map.cameraPosition;Je!==void 0&&Je.setValue(P,dt.setFromMatrixPosition(w.matrixWorld)),Ct.logarithmicDepthBuffer&&pe.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pe.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,nn=!0,ar=!0)}if(F.isSkinnedMesh){pe.setOptional(P,F,"bindMatrix"),pe.setOptional(P,F,"bindMatrixInverse");let Xe=F.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),pe.setValue(P,"boneTexture",Xe.boneTexture,Bt))}F.isBatchedMesh&&(pe.setOptional(P,F,"batchingTexture"),pe.setValue(P,"batchingTexture",F._matricesTexture,Bt),pe.setOptional(P,F,"batchingIdTexture"),pe.setValue(P,"batchingIdTexture",F._indirectTexture,Bt),pe.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&pe.setValue(P,"batchingColorTexture",F._colorsTexture,Bt));let un=k.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&tt.update(F,k,en),(nn||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,pe.setValue(P,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(hn.envMap.value=ht,hn.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(hn.envMapIntensity.value=U.environmentIntensity),nn&&(pe.setValue(P,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&lf(hn,ar),j&&V.fog===!0&&Z.refreshFogUniforms(hn,j),Z.refreshMaterialUniforms(hn,V,G,Q,p.state.transmissionRenderTarget[w.id]),Ys.upload(P,wh(Tt),hn,Bt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ys.upload(P,wh(Tt),hn,Bt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pe.setValue(P,"center",F.center),pe.setValue(P,"modelViewMatrix",F.modelViewMatrix),pe.setValue(P,"normalMatrix",F.normalMatrix),pe.setValue(P,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Xe=V.uniformsGroups;for(let Je=0,Al=Xe.length;Je<Al;Je++){let zi=Xe[Je];Ot.update(zi,en),Ot.bind(zi,en)}}return en}function lf(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function cf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,U,k){let V=gt.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),gt.get(w.texture).__webglTexture=U,gt.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:k,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let k=gt.get(w);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};let hf=P.createFramebuffer();this.setRenderTarget=function(w,U=0,k=0){R=w,E=U,A=k;let V=!0,F=null,j=!1,ot=!1;if(w){let ht=gt.get(w);if(ht.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(ht.__webglFramebuffer===void 0)Bt.setupRenderTarget(w);else if(ht.__hasExternalTextures)Bt.rebindTextures(w,gt.get(w.texture).__webglTexture,gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let wt=w.depthTexture;if(ht.__boundDepthTexture!==wt){if(wt!==null&&gt.has(wt)&&(w.width!==wt.image.width||w.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(w)}}let Et=w.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(ot=!0);let Rt=gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Rt[U])?F=Rt[U][k]:F=Rt[U],j=!0):w.samples>0&&Bt.useMultisampledRTT(w)===!1?F=gt.get(w).__webglMultisampledFramebuffer:Array.isArray(Rt)?F=Rt[k]:F=Rt,I.copy(w.viewport),D.copy(w.scissor),B=w.scissorTest}else I.copy(St).multiplyScalar(G).floor(),D.copy(kt).multiplyScalar(G).floor(),B=ie;if(k!==0&&(F=hf),mt.bindFramebuffer(P.FRAMEBUFFER,F)&&V&&mt.drawBuffers(w,F),mt.viewport(I),mt.scissor(D),mt.setScissorTest(B),j){let ht=gt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,ht.__webglTexture,k)}else if(ot){let ht=U;for(let Et=0;Et<w.textures.length;Et++){let Rt=gt.get(w.textures[Et]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Et,Rt.__webglTexture,k,ht)}}else if(w!==null&&k!==0){let ht=gt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ht.__webglTexture,k)}M=-1},this.readRenderTargetPixels=function(w,U,k,V,F,j,ot,ft=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ot!==void 0&&(ht=ht[ot]),ht){mt.bindFramebuffer(P.FRAMEBUFFER,ht);try{let Et=w.textures[ft],Rt=Et.format,wt=Et.type;if(!Ct.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&k>=0&&k<=w.height-F&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ft),P.readPixels(U,k,V,F,vt.convert(Rt),vt.convert(wt),j))}finally{let Et=R!==null?gt.get(R).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(w,U,k,V,F,j,ot,ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ot!==void 0&&(ht=ht[ot]),ht)if(U>=0&&U<=w.width-V&&k>=0&&k<=w.height-F){mt.bindFramebuffer(P.FRAMEBUFFER,ht);let Et=w.textures[ft],Rt=Et.format,wt=Et.type;if(!Ct.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.bufferData(P.PIXEL_PACK_BUFFER,j.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ft),P.readPixels(U,k,V,F,vt.convert(Rt),vt.convert(wt),0);let ee=R!==null?gt.get(R).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,ee);let _e=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Vu(P,_e,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,j),P.deleteBuffer(Vt),P.deleteSync(_e),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,k=0){let V=Math.pow(2,-k),F=Math.floor(w.image.width*V),j=Math.floor(w.image.height*V),ot=U!==null?U.x:0,ft=U!==null?U.y:0;Bt.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,ot,ft,F,j),mt.unbindTexture()};let uf=P.createFramebuffer(),df=P.createFramebuffer();this.copyTextureToTexture=function(w,U,k=null,V=null,F=0,j=null){j===null&&(F!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=F,F=0):j=0);let ot,ft,ht,Et,Rt,wt,Vt,ee,_e,oe=w.isCompressedTexture?w.mipmaps[j]:w.image;if(k!==null)ot=k.max.x-k.min.x,ft=k.max.y-k.min.y,ht=k.isBox3?k.max.z-k.min.z:1,Et=k.min.x,Rt=k.min.y,wt=k.isBox3?k.min.z:0;else{let un=Math.pow(2,-F);ot=Math.floor(oe.width*un),ft=Math.floor(oe.height*un),w.isDataArrayTexture?ht=oe.depth:w.isData3DTexture?ht=Math.floor(oe.depth*un):ht=1,Et=0,Rt=0,wt=0}V!==null?(Vt=V.x,ee=V.y,_e=V.z):(Vt=0,ee=0,_e=0);let ne=vt.convert(U.format),Tt=vt.convert(U.type),fe;U.isData3DTexture?(Bt.setTexture3D(U,0),fe=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Bt.setTexture2DArray(U,0),fe=P.TEXTURE_2D_ARRAY):(Bt.setTexture2D(U,0),fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Xt=P.getParameter(P.UNPACK_ROW_LENGTH),en=P.getParameter(P.UNPACK_IMAGE_HEIGHT),fs=P.getParameter(P.UNPACK_SKIP_PIXELS),nn=P.getParameter(P.UNPACK_SKIP_ROWS),ar=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,oe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,oe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Et),P.pixelStorei(P.UNPACK_SKIP_ROWS,Rt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wt);let pe=w.isDataArrayTexture||w.isData3DTexture,hn=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let un=gt.get(w),Xe=gt.get(U),Je=gt.get(un.__renderTarget),Al=gt.get(Xe.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,Je.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Al.__webglFramebuffer);for(let zi=0;zi<ht;zi++)pe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(w).__webglTexture,F,wt+zi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(U).__webglTexture,j,_e+zi)),P.blitFramebuffer(Et,Rt,ot,ft,Vt,ee,ot,ft,P.DEPTH_BUFFER_BIT,P.NEAREST);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||gt.has(w)){let un=gt.get(w),Xe=gt.get(U);mt.bindFramebuffer(P.READ_FRAMEBUFFER,uf),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,df);for(let Je=0;Je<ht;Je++)pe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,un.__webglTexture,F,wt+Je):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,un.__webglTexture,F),hn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xe.__webglTexture,j,_e+Je):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xe.__webglTexture,j),F!==0?P.blitFramebuffer(Et,Rt,ot,ft,Vt,ee,ot,ft,P.COLOR_BUFFER_BIT,P.NEAREST):hn?P.copyTexSubImage3D(fe,j,Vt,ee,_e+Je,Et,Rt,ot,ft):P.copyTexSubImage2D(fe,j,Vt,ee,Et,Rt,ot,ft);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else hn?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(fe,j,Vt,ee,_e,ot,ft,ht,ne,Tt,oe.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(fe,j,Vt,ee,_e,ot,ft,ht,ne,oe.data):P.texSubImage3D(fe,j,Vt,ee,_e,ot,ft,ht,ne,Tt,oe):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,j,Vt,ee,ot,ft,ne,Tt,oe.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,j,Vt,ee,oe.width,oe.height,ne,oe.data):P.texSubImage2D(P.TEXTURE_2D,j,Vt,ee,ot,ft,ne,Tt,oe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Xt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,en),P.pixelStorei(P.UNPACK_SKIP_PIXELS,fs),P.pixelStorei(P.UNPACK_SKIP_ROWS,nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ar),j===0&&U.generateMipmaps&&P.generateMipmap(fe),mt.unbindTexture()},this.initRenderTarget=function(w){gt.get(w).__webglFramebuffer===void 0&&Bt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Bt.setTextureCube(w,0):w.isData3DTexture?Bt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Bt.setTexture2DArray(w,0):Bt.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,mt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var xn=N,yd=an,$c=Yt,Rx=new $c,By=new xn(1,1,1),Ix=new xn(0,1,0),Px=new on(0,0,0,"YXZ"),Lx=new xn,Dx=new yd,Ux=new xn;function $t(s=0,t=0,e=0,n=0,i=0,r=0,a=1,o=a,l=a){return new $c().compose(Lx.set(s,t,e),Dx.setFromEuler(Px.set(i,n,r)),Ux.set(a,o,l))}function Qt(s,...t){return $t(...t).premultiply(s)}var Di=new yt,Nx=(s,t)=>{let e=new xn(...s),n=new xn(...t),i=n.clone().sub(e),r=i.length();return new $c().compose(e,new yd().setFromUnitVectors(Ix,i.normalize()),new xn(1,r,1))},qc=new Map;function Yc(s,t){if(!qc.has(s)){let e=t();if(e.index){let n=e.toNonIndexed();e.dispose(),e=n}qc.set(s,e)}return qc.get(s)}function vd(s,t){return new jt(s,t)}var Dt=class{constructor(t=213,e=.06){this.points=[],this.colors=[],this.variation=e,this.random=ma(t)}tri(t,e,n,i,r=!1){this.points.push(...t,...e,...n),Di.set(i);let o=1+(this.random()-.5)*this.variation*2;for(let l=0;l<3;l++)this.colors.push(Di.r*o,Di.g*o,Di.b*o);return r&&this.tri(t,n,e,i),this}face(t,e,n,i,r,a=!1){return this.tri(t,e,n,r,a),this.tri(t,n,i,r,a),this}add(t,e=Rx,n=null,i=1){let r=t.attributes.position.array,a=t.attributes.color?.array,o=e.elements,l=1;n!==null&&Di.set(n);let c=e.determinant()<0;for(let u=0;u<r.length;u+=3){u%9===0&&(l=i*(1+(this.random()-.5)*2*this.variation));let h=c&&u%9!==0?u%9===3?u+3:u-3:u,d=r[h],f=r[h+1],g=r[h+2];this.points.push(o[0]*d+o[4]*f+o[8]*g+o[12],o[1]*d+o[5]*f+o[9]*g+o[13],o[2]*d+o[6]*f+o[10]*g+o[14]),a&&n===null?this.colors.push(a[h]*l,a[h+1]*l,a[h+2]*l):this.colors.push(Di.r*l,Di.g*l,Di.b*l)}return this}box(t,e,n,i,r,a,o,l=0,c=0,u=0){return this.add(Yc("box",()=>new Ti(1,1,1)),$t(e,n,i,l,c,u,r,a,o),t)}oval(t,e,n,i,r,a,o,l=0,c=0,u=0,h=1){return this.add(Yc("o"+h,()=>new Ki(1,h)),$t(e,n,i,l,c,u,r,a,o),t)}rod(t,e,n,i,r=i,a=7,o=!1){let l="r"+[r/i,a,+o].join(),c=Nx(e,n);return c.scale(new xn(i,1,i)),this.add(Yc(l,()=>new Hn(r/i,1,1,a,1,o).translate(0,.5,0)),c,t)}horn(t,e,n=6){let i=null,r=new xn,a=new xn(1,0,0);for(let o=0;o<e.length;o++){let l=e[Math.max(0,o-1)],c=e[Math.min(e.length-1,o+1)],u=e[o];r.set(c[0]-l[0],c[1]-l[1],c[2]-l[2]).normalize(),Math.abs(r.dot(a))>.985&&a.set(0,0,1),Math.abs(r.dot(a))>.985&&a.set(0,1,0);let h=new xn().crossVectors(r,a).normalize();a.crossVectors(h,r).normalize();let d=[];for(let f=0;f<n;f++){let g=Math.cos(qt*f/n)*u[3],x=Math.sin(qt*f/n)*(u[4]??u[3]);d.push([u[0]+a.x*g+h.x*x,u[1]+a.y*g+h.y*x,u[2]+a.z*g+h.z*x])}if(i)for(let f=0;f<n;f++){let g=(f+1)%n;this.tri(i[f],i[g],d[g],t),u[3]&&this.tri(i[f],d[g],d[f],t)}i=d}return this}lathe(t,e,n=10,i=Math.PI/10){let r=(a,o)=>[Math.cos(qt*o/n+i)*a[1]+(a[4]||0),a[0],Math.sin(qt*o/n+i)*(a[2]??a[1])+(a[3]||0)];for(let a=1;a<e.length;a++)for(let o=0;o<n;o++){let l=e[a-1],c=e[a];l[1]&&this.tri(r(l,o),r(c,o),r(l,o+1),t),c[1]&&this.tri(r(c,o),r(c,o+1),r(l,o+1),t)}return this}star(t,e,n,i,r,a=0,o=0){let l=$t(e,n,i,a,o),c=u=>new xn(Math.sin(u*qt/10)*r*(u%2?.46:1),Math.cos(u*qt/10)*r*(u%2?.46:1),0).applyMatrix4(l).toArray();for(let u=0;u<10;u++)this.tri([e,n,i],c(u+1),c(u),t,!0);return this}build(t=0){let e=new Pe;if(t){let n=1/0,i=-1/0;for(let r=1;r<this.points.length;r+=3)n=Math.min(n,this.points[r]),i=Math.max(i,this.points[r]);for(let r=0;r<this.points.length;r+=3){let a=1-t+t*(this.points[r+1]-n)/(i-n||1);this.colors[r]*=a,this.colors[r+1]*=a,this.colors[r+2]*=a}}return e.setAttribute("position",vd(this.points,3)),e.setAttribute("color",vd(this.colors,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}},de=(s,t=2)=>new yt(s).multiplyScalar(t),Md=(s,t)=>new yt(s).multiplyScalar(t).getHex(),ta=class{constructor(t,e){this.scene=t,this.mat=e,this.entries=new Map,this.active=[],this.temp=new yt,this.frame=0}create(t,e,n){let i=new Dr(t,e,n);return i.frustumCulled=!1,i.count=0,i.instanceMatrix.setUsage(Li),i.setColorAt(0,this.temp.set(16777215)),i.instanceColor.setUsage(Li),i.castShadow=e===this.mat,i.receiveShadow=e===this.mat,this.scene.add(i),i}start(){for(let t of this.active)t.mesh.count=0,t.mesh.visible=!1;this.active.length=0}put(t,e,n=16777215,i=this.mat){if(!t)return;let r=this.entries.get(t);r||(r={mesh:this.create(t,i,8)},this.entries.set(t,r));let a=r.mesh;if(a.count===0&&(this.active.push(r),a.visible=!0),a.count>=a.instanceMatrix.count){let o=a;a=r.mesh=this.create(t,i,a.count*2),a.count=o.count,a.instanceMatrix.array.set(o.instanceMatrix.array),a.instanceColor.array.set(o.instanceColor.array),o.removeFromParent(),o.dispose()}a.setMatrixAt(a.count,e),a.setColorAt(a.count++,this.temp.set(n))}end(){for(let{mesh:t}of this.active)t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,t.count*16),t.instanceMatrix.needsUpdate=!0,t.instanceColor.clearUpdateRanges(),t.instanceColor.addUpdateRange(0,t.count*3),t.instanceColor.needsUpdate=!0}};var as=16176030,bd=8403497,Qe=2696499,oi=1841438,ea=11696192,li=[-1,1];function Fx(s){let t=new Dt(983,.058),e=new Dt,n=new Dt,i=s==="ally",r=de(ye[s]?.color||16747832,2.35),a=["beam","laser","cannon","rift","arc"].includes(s),l=s==="cannon"||s==="hive"||s==="rift"||s==="flame"?.17:.121;if(t.box(5451553,0,-.01,-.21,.124,.155,.33,0,-.08),t.box(Qe,0,-.03,-.374,.14,.18,.045,0,-.08),t.box(bd,0,-.102,.06,.087,.22,.108,0,-.18),t.box(Qe,0,.018,.157,.155,.174,.445),t.box(oi,0,-.14,.265,.118,.258,.151,0,-.19),i)return t.rod(oi,[0,0,.34],[0,0,.99],.061,.048),t.rod(7684913,[0,0,.25],[0,0,.72],.093,.083),t.rod(Qe,[-.062,-.07,.238],[.062,-.07,.238],.17,.17,10),t.box(Qe,0,.04,.953,.043,.103,.042),{core:t.build(),length:1};for(let d=0;d<3;d++)t.box(6051410,0,-.083-d*.055,.251+d*.01,.128,.012,.156,0,-.19);t.rod(Qe,[0,0,.28],[0,0,1],l*.88,l*.6,9),t.oval(a?3491664:9380895,0,.033,.43,l*1.27,l*1.17,.44);for(let d of li){t.oval(bd,d*l*1.01,.043,.5,.061,.115,.161),t.oval(a?r:de(16729609,2.1),d*l*1.29,.043,.5,.047,.088,.123),t.oval(a?de(13958911,3):de(16757760,2.5),d*l*1.49,.043,.5,.036,.076,.068),t.oval(oi,d*(l*1.49+.035),.044,.5,.01,.072,.016),t.oval(de(16777168,3),d*(l*1.49+.04),.076,.466,.013,.014,.018,0,0,0,0);for(let f of li)t.horn(as,[[d*l*.81,.036,.264,.04],[d*l*1.25,.04+f*.099,.42,.038],[d*l*1.25,.04+f*.104,.54,.03],[d*l*.56,.06,.784,0]],5)}t.oval(r,0,l+.042,.48,.069,.047,.109),t.oval(oi,0,l+.085,.48,.013,.015,.076);for(let d=0;d<5;d++){let f=.055+d*.088+(d>2?.333:0),g=l*(d>=3?.83:1);for(let x of li)t.horn(as,[[0,.048+g,f,.046],[x*g,.02+g*.82,f-.022,.04],[x*(g+.024),.006,f,.031],[x*g*.76,-g*.75,f+.027,.02],[x*.029,-g-.04,f+.094,0]],5);t.horn(as,[[0,.022+g,f,.055],[0,.067+g,f-.048,.043],[0,.107+g,f-.16,0]],5)}let c=.838,u=1.28,h=s==="bite"?1.58:1;if(a){let d=s==="cannon"?.158:s==="laser"?.065:.11;u=s==="cannon"?1.58:1.38,t.rod(Qe,[0,0,.7],[0,0,u-.12],d+.045,d+.045,9),t.rod(r,[0,0,.79],[0,0,u-.07],d+.049,d+.049,10);for(let f=0;f<4;f++){let g=.78+(u-.94)*f/3;t.rod(f%2?Qe:ea,[0,0,g],[0,0,g+.069],d+.071,d+.068,10)}if(t.rod(oi,[0,0,u-.073],[0,0,u-.025],d+.062,d+.073,10),t.rod(r,[0,0,u-.029],[0,0,u],d,d,10),s==="rift"){t.oval(r,0,0,1.515,.16,.16,.16),t.oval(de(16766207,2),0,0,1.551,.112,.114,.154);for(let f of li)t.horn(11229050,[[0,f*.073,.734,.067],[0,f*.27,1.026,.062],[0,f*.285,1.33,.041],[0,f*.176,1.578,0]],5)}if(s==="beam"){t.rod(Qe,[0,0,.731],[0,.135,.837],.134,.096);for(let f of li)t.horn(2706243,[[0,f*.156,.733,.096],[0,f*.294,.885,.064],[0,f*.336,1.158,.034],[0,f*.193,1.34,0]],6),t.rod(r,[0,f*.242,.883],[0,f*.288,1.123],.045,.034);t.rod(r,[0,0,1.344],[0,0,1.554],.08,.015,7)}if(s==="cannon"){t.rod(Qe,[-.204,-.158,.595],[.204,-.158,.595],.199,.199,10);for(let f of li)t.rod(ea,[f*.2,-.158,.595],[f*.221,-.158,.595],.168,.166,10),t.rod(Qe,[f*.222,-.158,.595],[f*.245,-.158,.595],.132,.133,10),t.rod(r,[f*.245,-.158,.595],[f*.248,-.158,.595],.083,.079,10)}for(let f of li){let g=d+.097;t.horn(as,[[0,f*.125,.62,.092],[0,f*g,.915,.075],[0,f*g*1.03,u-.105,.046],[0,f*g*.6,u+.126,0]],6),(s==="arc"||s==="rift")&&t.horn(ea,[[f*.149,0,.65,.057],[f*.31,.05,1.05,.065],[f*.29,.06,1.34,.05],[f*.13,.04,1.61,0]],6),s==="cannon"&&t.rod(Qe,[f*.193,-.111,.15],[f*.175,-.108,.815],.081,.09,7),s==="laser"&&t.box(oi,f*.12,.148,.213,.05,.19,.27,0,.28)}}else{let d=h*.507;if(s==="triple")for(let f=-1;f<=1;f++)t.rod(Qe,[f*.083,0,.654],[f*.165,0,1.27],.075,.071,7),t.rod(f===0?as:ea,[f*.147,0,1.172],[f*.165,0,1.26],.09,.094,7),t.rod(r,[f*.165,0,1.26],[f*.165,0,1.279],.052,.054,7);if(s==="flame"||s==="hive"){t.rod(Qe,[0,0,.75],[0,0,1.25],.115,.17,8);for(let f=0;f<3;f++)t.rod(f===2?r:ea,[0,0,.93+f*.109],[0,0,.97+f*.109],.176,.175,8);for(let f of li){t.oval(s==="flame"?11939610:4675626,.19*f,-.088,.35,.117,.126,.31);for(let g=0;g<3;g++)t.oval(r,.26*f,-.033,.235+g*.126,.062,.056,.054,0,0,0,0)}}if(s==="hive"){for(let f=0;f<6;f++){let g=Math.PI*f/3,x=Math.cos(g),m=Math.sin(g);t.horn(f%2?7766329:9743669,[[x*.101,m*.101,.633,.069],[x*.238,m*.238,.92,.121],[x*.204,m*.204,1.144,.059],[x*.17,m*.17,1.384,0]],5),t.oval(r,x*.318,m*.318,.966,.042,.047,.076,0,0,0,0),t.rod(oi,[x*.101,m*.101,1.21],[x*.105,m*.105,1.314],.057,.059,6)}t.rod(r,[0,0,1.238],[0,0,1.336],.057,.051,7)}if(s==="flame"){t.rod(9122852,[0,-.183,.417],[0,-.176,1.046],.079,.059,7),t.horn(Qe,[[0,-.174,.561,.056],[0,-.262,.876,.034],[0,-.249,1.2,.029],[0,-.173,1.354,.036]],6),t.horn(de(16740372,2.24),[[0,-.173,1.356,.043],[0,-.088,1.37,.052],[0,.023,1.454,0]],5);for(let f=0;f<3;f++)t.rod(oi,[0,.113,.719+f*.151],[0,.201,.672+f*.151],.054,.053)}if(s==="bite"||s==="rifle"){for(let f of li){let g=f===1?e:n;g.horn(oi,[[0,0,0,.104*h],[0,.067*h,.13*h,.087*h],[0,.132*h,d*.7,.064*h],[0,.078*h,d*.97,.039*h],[0,0,d*1.03,0]].map(([x,m,p,y])=>[x,f*m,p,y]),7),g.horn(as,[[0,.046*f,.025,.075],[0,f*.17*h,d*.65,.047*h],[0,f*.105*h,d,0]],6);for(let x=0;x<4;x++){let m=(.138+x*.079)*h;g.rod(as,[0,f*.122*h,m],[0,f*(x%2?-.012:-.052)*h,m+.034],.038*h,0,5)}}u=c+d}}return{core:t.build(.18),top:e.points.length?e.build():null,bottom:n.points.length?n.build():null,jawZ:c,length:u}}var Sd=()=>Object.fromEntries([...dr,"ally"].map(s=>[s,Fx(s)]));function hl(s,t,e,n=0){if(s(t.core,e),t.top){let i=.06+n;s(t.top,e.clone().multiply($t(0,0,t.jawZ,0,-i))),s(t.bottom,e.clone().multiply($t(0,0,t.jawZ,0,i)))}}var na=[-1,1],Zs=5781797,wd=2828066,Zc=2368297,Js=12682816,Jc=14033433;function Kc(s){let t=s?10064708:6649693,e=s?7824436:5658688,n=s?5858101:6055504,i=new Dt(32),r=new Dt,a=new Dt,o=new Dt;i.lathe(t,[[-.2,0],[-.18,.324,.207],[-.03,.275,.171],[.275,.37,.226,.018],[.46,.342,.205,.047],[.55,.21,.17,.049],[.55,0]],10),i.lathe(Zs,[[-.03,.315,.206],[.062,.318,.206]],10),i.box(Js,0,.016,.205,.121,.084,.022),i.star(16767600,0,.016,.22,.032),i.box(4931880,0,.27,.23,.026,.37,.019,0,.096);for(let l=0;l<3;l++)i.oval(Js,0,.15+.092*l,.248,.018,.018,.012,0,0,0,0);for(let l of na){i.box(Zs,l*.22,.326,.186,.076,.53,.041,l*.22,.058,-l*.094),i.box(Js,l*.22,.4,.212,.085,.072,.025),i.box(Zs,l*.22,.4,.226,.055,.04,.013);for(let h=0;h<2;h++){let d=.148+h*.12,f=.192-h*.072;i.box(5847841,l*d,.023,f,.123,.173,.098,.41*l),i.box(8934706,l*d,.061,f+.022,.135,.086,.108,.41*l,.09),i.oval(Js,l*(d+.029),.042,f+.075,.014,.015,.011,0,0,0,0)}i.oval(t,l*.336,.366,.073,.156,.187,.158,0,0,0,s?1:0);let c=[l*.36,.12,l===1?.32:.136];i.rod(t,[l*.342,.383,.03],c,.15,.129);let u=l===1?[-.137,.289,.86]:[-.24,.295,.42];i.rod(t,c,u,.128,.092),i.oval(10977617,...u,.095,.1,.118,0,0,0,0),i.box(6904626,l*.32,.503,.046,.114,.044,.213,0,0,-l*.225),i.box(Jc,l*.32,.516,.108,.107,.039,.057,0,0,-l*.225)}i.box(6443318,0,.23,-.229,.485,.442,.237),i.box(8548163,0,.284,-.318,.485,.25,.093,0,.064),i.box(5587237,0,.394,-.22,.498,.086,.201),i.rod(s?13014085:9733724,[-.335,.465,-.212],[.335,.465,-.212],.113,.113,10);for(let l of na)i.rod(Zs,[l*.15,.465,-.212],[l*.195,.465,-.212],.12,.12,10),i.rod(8675370,[l*.33,.465,-.212],[l*.342,.465,-.212],.078,.081),i.box(Zs,l*.167,.236,-.365,.048,.398,.022),i.box(Js,l*.167,.191,-.383,.065,.086,.015);if(i.rod(s?10227989:5067062,[0,.49,.04],[0,.639,.056],.256,.214,10),i.oval(s?Jc:5989446,0,.58,.031,.293,.094,.282,0,.075,.076),i.oval(s?3748657:12223315,0,.766,.091,.23,.258,.225,0,0,0,s?1:0),s){i.oval(3157552,0,.722,.253,.194,.18,.126);for(let l of na){let c=[l*.092,.801,.267],u=[l*.114,.816,.361];i.rod(2104085,c,u,.095,.1,9),i.rod(Js,u,[l*.117,.817,.376],.094,.094,9),i.rod(de(16755993,1.55),[l*.116,.817,.376],[l*.12,.818,.392],.073,.074,9),i.oval(16774851,l*.109,.853,.392,.013,.024,.012,0,0,.3,0)}i.rod(wd,[0,.733,.28],[0,.655,.492],.076,.102,10),i.rod(7827817,[0,.667,.467],[0,.657,.486],.112,.112,10),i.rod(Zc,[0,.661,.492],[0,.653,.514],.091,.094,10),i.rod(5523777,[0,.653,.514],[0,.652,.519],.056,.055,10)}else i.box(5321766,0,.755,.269,.205,.05,.038),i.oval(13668965,0,.71,.29,.05,.052,.043,0,0,0,0),i.box(Zs,0,.645,.271,.115,.027,.034);i.lathe(n,[[.828,0],[.832,.283,.303,.076],[.905,.261,.27,.073],[1.037,.211,.214,.067],[1.106,.112,.114,.067],[1.12,0]],s?14:10),i.lathe(3685417,[[.809,.283,.306,.081],[.842,.293,.31,.083],[.854,.265,.283,.079]],12),i.star(15935766,0,.93,.35,.087,0,-.27);for(let l of na)i.oval(3814947,l*.255,.9,.073,.018,.019,.019,0,0,0,0);return r.rod(e,[0,0,0],[0,-.432,.02],.151,.14,8),r.oval(e,0,-.27,.019,.165,.226,.193,0,0,0,0),r.rod(6246702,[0,-.38,.017],[0,-.456,.027],.141,.119,7),a.rod(Zc,[0,0,0],[0,-.406,-.014],.124,.091),a.rod(4339242,[0,-.058,0],[0,-.125,0],.14,.13),a.box(wd,0,-.382,.062,.22,.143,.34,0,.066),a.box(1512985,0,-.455,.059,.235,.055,.368),a.oval(Zc,0,-.368,.162,.119,.074,.111,0,0,0,0),o.face([-.119,.018,0],[.09,.045,0],[.078,.02,-.294],[-.059,-.028,-.271],16722967,!0),o.tri([-.119,.018,0],[-.059,-.028,-.271],[-.154,.043,-.32],Jc,!0),{body:i.build(.29),thigh:r.build(.18),shin:a.build(.23),scarf:o.build()}}function Ks(s,t,e,n,i,r=!1,a=!1){let o=r?t.hero:t.soldier,l=e.h>.04,c=a?0:e.motion||0,u=e.walk||0,h=Math.sin(u)*c,d=(e.recoil||0)*7,f=a?0:.03*Math.abs(Math.sin(u))*c+Math.sin(4*n+e.id)*.006,g=Qt(i,0,.951+f,0),x=Qt(g,0,0,0,.044*h,.061+.039*c-d*.055+(e.pitch||0)*.76,-.03*h);s(o.body,x);let m=a?0:yn(e.a,e.dir??e.a),p=1;Math.abs(m)>Math.PI/2&&(m-=Math.PI*Math.sign(m),p=-1);for(let v of na){let _=p*v*h,T=Qt(g,0,-.039,0,m),E=Qt(T,v*.157,0,0,0,a?v*.13:l?-.58+v*.52:-.17+_*.66,v*.087),A=Qt(E,0,-.43,.02,0,a?.07:l?.86:.19+Math.max(0,Math.cos(u)*v)*c*1.05,-v*.065);s(o.thigh,E),s(o.shin,A)}let y=Qt(x,-.225,.363,.402-d*.06,0,-.039-d*.065+(e.pitch||0)*.24,.02,r?1:.94);if(hl(s,t.guns[r?e.form:"ally"],y,d*(e.form==="bite"?.41:.16)+.07*Math.sin(n*4)),r){let v=Qt(x,.118,.578,-.165,.88,.16,.21);for(let _=0;_<4;_++)v=Qt(v,0,0,_?-.265:0,Math.sin(n*4-_*.85)*.26-.092,Math.cos(n*6-_)*.28-.102,.15*Math.sin(n*4+_),_===3?.8:1),s(o.scarf,v)}}var Ui=[-1,1],js=15912096,jc=2498606,Td=1446175,ia=de(16728593,2.6),ul=de(16760085,3);function Qc(s){let t=s==="spitter",e=s==="skitter",n=t?7436332:e?16745247:12919322,i=new Dt(73,.14),r=new Dt,a=new Dt,o=t?de(13303577,1.6):ul;i.oval(Td,0,0,-.089,.47,.375,.665),i.oval(jc,0,0,.364,.341,.31,.339),i.oval(3547952,0,-.025,.583,.243,.192,.211,0,-.25),i.rod(Td,[0,.135,.325],[0,.06,.806],.201,0,5);for(let l of Ui){if(i.oval(n,l*.219,.178,-.165,.293,.323,.62,-l*.09,.146,-l*.095),i.oval(n,l*.211,.184,.252,.233,.229,.31,l*.05,.3,l*.14,0),i.horn(n,[[l*.286,.27,.262,.16],[l*.186,.26,.567,.1],[l*.084,.097,.823,0]],5),t)for(let c=0;c<3;c++){let u=-.59+c*.267;i.oval(c===1?de(13819665,1.45):12834067,l*.253,.31,u,.243,.292,.225),i.oval(o,l*.318,.546,u,.062,.052,.089,0,0,0,0)}for(let c=0;c<3;c++){let u=l*(.122+c*.099),h=.44-c*.054,d=.035-c*.206;i.horn(t?10849603:jc,[[u,h,d,.116],[u*1.27,h+.189,d-.189,.077],[u*1.65,h+.274,d-.49,0]],5)}for(let c=0;c<2;c++)i.oval(o,l*(.079+.092*c),.097-.076*c,.747-c*.053,.055,.039,.036,0,0,-.28*l,0);i.rod(7617574,[l*.1,.158,.58],[l*.51,.397,.697],.048,0,4)}return t&&i.oval(o,0,-.13,.738,.089,.101,.105,0,0,0,0),r.horn(jc,[[0,0,0,.102],[.348,.192,0,.093],[.539,.065,0,.085],[.677,-.206,.01,.057],[.72,-.482,.072,0]],5),r.horn(n,[[.234,.124,0,.067],[.386,.187,0,.118],[.55,.019,0,.107],[.633,-.188,.032,0]],5),a.horn(js,[[0,0,0,.101],[.065,-.072,.106,.077],[.022,-.159,.247,.046],[-.151,-.209,.397,0]],6),a.rod(js,[.065,-.072,.106],[-.062,-.08,.171],.052,0,4),{body:i.build(.32),leg:r.build(.32),jaw:a.build()}}function Ed(s=!1){let t=new Dt(634,.115),e=new Dt(145,.14),n=new Dt(46,.1),i=3286582,r=4731968,a=2366763;t.lathe(a,[[-.51,0],[-.45,.361,.268],[.019,.34,.236],[.44,.61,.329,.04],[.65,.783,.353,.06],[.804,.496,.285,.073],[.895,0]],8),t.oval(9314838,0,.272,.189,.395,.579,.194),t.oval(a,0,.288,-.168,.493,.578,.22);for(let o of Ui){t.oval(r,o*.325,.546,.245,.382,.272,.281,0,0,o*.232),t.oval(i,o*.262,.558,-.177,.392,.364,.29);for(let l=0;l<3;l++)t.oval(i,o*(.169+.036*l),-.185+.192*l,.243,.242,.169,.169,0,.18,.48*o,0),t.rod(ia,[o*.016,-.24+.188*l,.33],[o*.326,-.107+.197*l,.334],.026,.012,4);t.horn(ia,[[o*.046,.465,.45,.047],[o*.28,.643,.507,.031],[o*.343,.568,.494,.018],[o*.644,.719,.321,0]],4),t.oval(i,o*.316,-.218,.016,.221,.298,.264,0,0,0,0),t.horn(r,[[o*.45,.589,-.01,.227],[o*.663,.76,.04,.196],[o*1.05,.966,-.058,0]],6);for(let l=0;l<3;l++){let c=o*(.322+l*.145);t.horn(i,[[c,.748,-.086,.161],[c*1.23,.968,-.17,.084],[c*1.45,1.073,-.428,0]],5)}}t.oval(a,0,.937,.297,.33,.347,.326,0,.16),t.oval(ia,0,.866,.536,.21,.225,.086,0,0,0,0),t.horn(i,[[0,.991,.536,.165],[0,1.17,.392,.141],[0,1.48,.288,0]],6);for(let o of Ui){t.horn(r,[[o*.037,.952,.626,.061],[o*.194,1.083,.536,.104],[o*.34,1.133,.25,.04]],6),t.oval(ul,o*.137,.984,.616,.102,.029,.039,0,0,o*.352,0),t.horn(i,[[o*.216,.96,.489,.128],[o*.18,.786,.497,.105],[o*.029,.584,.532,0]],5);for(let l=0;l<3;l++){let c=o*(.035+l*.048),u=.925-l*.023;t.rod(a,[c,u,.624],[c*.88,u-.078,.63],.025,0,5),t.rod(ul,[c*.81,.719,.577],[c,.835,.621],.025,0,5)}if(t.horn(js,[[o*.18,1.026,.262,.169],[o*.396,1.066,.283,.155],[o*.586,1.184,.247,.116],[o*.62,1.382,.234,.083],[o*.535,1.563,.287,.049],[o*.326,1.703,.486,0]],7),t.rod(11765076,[o*.319,1.055,.272],[o*.369,1.065,.27],.172,.171),s){t.horn(js,[[o*.287,1.093,.226,.115],[o*.664,1.224,.351,.096],[o*.947,1.212,.682,.068],[o*1.092,1.103,1.108,0]],6);for(let l=0;l<5;l++){let c=o*(.089+l*.147),u=1.74-l*.13;t.horn(12523826,[[c,.664,-.134,.132],[c*1.19,u-.33,-.315,.126],[c*1.41,u,-.277,0]],5)}}}if(s){t.rod(4001302,[0,.391,.399],[0,.391,.54],.355,.326,12);for(let o=0;o<14;o++){let l=o*qt/14,c=l+qt/14;t.rod(o%2?js:14062152,[Math.sin(l)*.329,.39+Math.cos(l)*.329,.561],[Math.sin(c)*.329,.39+Math.cos(c)*.329,.562],.052,.058,5),t.oval(ia,Math.sin(l)*.241,.39+Math.cos(l)*.241,.566,.076,.078,.093,0,0,0,0)}t.oval(ul,0,.39,.602,.093,.145,.058)}e.oval(11938066,.045,-.29,0,.212,.401,.223),e.oval(r,.026,-.194,-.022,.261,.349,.284),e.oval(i,.08,.036,0,.361,.295,.382);for(let o=0;o<3;o++)e.horn(o%2?r:i,[[.16,.098-o*.103,.115,.19],[.362,.169-o*.12,.119,.104],[.612,.322-o*.121,-.074,0]],5);e.horn(a,[[.076,-.463,0,.202],[.189,-.65,.067,.269],[.239,-.952,.152,.292],[.201,-1.151,.248,.189]],7),e.oval(i,.157,-1.136,.271,.297,.252,.271),e.horn(ia,[[.202,-.493,.176,.039],[.262,-.709,.294,.033],[.371,-.845,.295,.023],[.328,-1.087,.403,0]],5),e.horn(r,[[.332,-.938,.066,.115],[.429,-.736,-.034,.109],[.497,-.446,-.223,0]],6);for(let o=0;o<3;o++){let l=.011+o*.161;e.horn(js,[[l,-1.233,.358,.094],[l+.035,-1.401,.449,.067],[l-.026,-1.575,.516,.049],[l-.146,-1.669,.554,0]],6)}n.oval(i,0,-.156,.081,.202,.35,.228,0,-.4),n.rod(11217691,[0,-.246,.092],[0,-.426,.144],.17,.161),n.horn(a,[[0,-.336,.135,.221],[0,-.524,.072,.164],[0,-.681,-.006,.157],[0,-.937,.054,.194]],6),n.horn(r,[[0,-.632,.074,.116],[0,-.401,.217,.149],[0,-.207,.33,0]],5),n.oval(a,0,-.891,.086,.21,.138,.253);for(let o of Ui)n.rod(12686694,[o*.079,-.947,.171],[o*.102,-1.014,.377],.111,.058,5);return{body:t.build(.25),arm:e.build(.16),leg:n.build(.27)}}function Ad(s){let t=new Dt(168,.135),e=new Dt,n=new Dt,i=s?6367383:9970280,r=s?9777088:13119616,a=3545156;t.lathe(i,[[-.136,0],[-.135,.582,.436,.042],[.121,.474,.369,.028],[.286,.336,.247],[.437,0]],8),t.oval(3019582,0,-.099,.098,.387,.318,.351),t.oval(de(16001712,2.75),0,-.047,.389,.184,.192,.102),t.oval(de(16758762,1.6),0,-.028,.481,.097,.141,.038),t.oval(5572160,0,-.021,.526,.031,.125,.011),t.oval(de(16474350,2.7),0,.282,.244,.075,.128,.034,0,-.68,0,0);for(let c of Ui)t.horn(6627692,[[0,.217,.278,.139],[c*.238,.093,.411,.091],[c*.64,-.162,.391,0]],6),t.horn(a,[[c*.234,.09,0,.146],[c*.34,.312,-.104,.074],[c*.378,.611,-.258,0]],6),t.oval(de(16738021,2),c*.21,-.205,.327,.073,.029,.076,0,0,.3*c,0);let o=[[0,0,0],[.304,.334,-.168],[.686,.515,-.251],[.96,.255,-.35],[1.12,-.277,-.371],[.764,-.108,-.223],[.659,-.259,-.141],[.34,-.187,-.105],[.254,-.307,-.054]];for(let c=1;c<o.length-1;c++)e.tri(o[0],o[c],o[c+1],c%2?i:r,!0);e.horn(a,[[0,0,0,.082],[.304,.334,-.168,.069],[.686,.515,-.251,.066],[.96,.255,-.35,.04],[1.12,-.277,-.371,0]],5),e.rod(a,o[2],[.744,.73,-.29],.064,0,5),e.rod(a,o[2],o[6],.04,.017,5),e.rod(a,o[1],o[8],.031,.016,5),n.horn(r,[[0,0,0,.078],[.052,-.183,.008,.069],[0,-.33,.025,.058]],5);let l=new Dt;return l.horn(r,[[0,0,0,.064],[-.079,-.214,.033,.046],[-.036,-.324,.052,.025],[.047,-.452,.056,0]],5),{body:t.build(.19),wing:e.build(),arm:n.build(),tip:l.build()}}function Cd(){let s=Ed();return{beetle:Qc("beetle"),skitter:Qc("skitter"),spitter:Qc("spitter"),demon:s,titan:s,boss:Ed(!0),wing:Ad(!1),horror:Ad(!0)}}function th(s,t,e,n,i,r=!1,a=!1){let o=e.kind,l=t.foes[o],c=e.walk||0,u=e.motion||0,h=e.wind>0?1-e.wind/e.maxWind:0,d=(e.recoil||0)*4,f=r?1:0;if(l.jaw){let g=o==="spitter"?1.15:o==="skitter"?.77:1,x=Qt(i,0,(.474+.038*Math.sin(c*2)*u)*g,0,0,-h*.25+d*.18,.065*u*Math.sin(c),g);s(l.body,x);for(let m of Ui){s(l.jaw,Qt(x,.194*m,-.012,.625,m*(h*.77+.073*Math.sin(n*7)-d*.28),0,0,m,1,1));for(let p=-1;p<=1;p++){let y=c*2.3+Math.PI*(p+m*.5);s(l.leg,Qt(x,m*.287,-.023,.287*p,-m*(p*.69+.298*u*Math.sin(y)),0,m*(.365*Math.max(0,Math.cos(y))*u+f*.92),m,1,1))}}}else if(l.wing){let g=Qt(i,0,.064*Math.sin(n*5),0,0,h*-.28+d*.16,Math.cos(n*4)*.088,o==="horror"?1.47:1);s(l.body,g);for(let m of Ui)s(l.wing,Qt(g,m*.338,.017,-.02,-m*.189,0,m*(Math.sin(n*9+e.id)*.49+.12),m,1,1));let x=a?3:6;for(let m=0;m<x;m++){let p=qt*m/x,y=Math.sin(n*3.2+m),v=a?2:3,_=Qt(g,Math.cos(p)*.191,-.231,Math.sin(p)*.184,0,.25+.23*Math.sin(p)-d*.84,Math.cos(p)*.511+.24*y);for(let T=0;T<v;T++)s(l.arm,_),_=Qt(_,0,-.308,.019,0,Math.sin(n*3-T+m)*.335,Math.cos(n*4-T+m)*.471,.948);s(l.tip,_)}}else{let g=o==="boss"?1.86:o==="titan"?1.226:.877,x=Qt(i,0,(1.292+.027*Math.sin(n*3+e.id)+.073*Math.abs(Math.sin(c))*u-h*.151)*g,0,0,0,0,g),m=Qt(x,0,0,0,.11*Math.sin(c)*u,.171+Math.cos(n*3+e.id)*.027+d*.322-h*.29,.035*Math.sin(c));s(l.body,m);for(let p of Ui)s(l.arm,Qt(m,.674*p,.548,0,-p*.145,p*Math.sin(c)*u*.492-h*1.93-d*.689,p*(.102+.023*Math.sin(n*3+e.id)+h*.53),p,1,1)),s(l.leg,Qt(x,.266*p,-.273,0,p*.119,-p*Math.sin(c)*u*.464,p*.146))}}var sa=[-1,1],Ni=2500138,Fi=5459010,Qs=4540228,os=6449476,dl=15784628;function fl(s=!1){let t=new Dt(65,.095),e=new Dt(36,.09),n=s?4667701:os,i=s?4470581:8422480,r=s?2564903:4672568;t.box(Ni,0,.672,0,2.35,.584,3.93);for(let a of sa){t.box(Ni,a*.995,.548,0,.53,.862,3.53);for(let o=0;o<6;o++){let l=(o-2.5)*.657,c=o===0||o===5?.635:.468;t.rod(Ni,[a*.711,c,l],[a*1.274,c,l],.416,.416,9),t.rod(Fi,[a*1.287,c,l],[a*1.303,c,l],.333,.333,9),t.rod(r,[a*1.309,c,l],[a*1.333,c,l],.227,.227,8),t.rod(n,[a*1.338,c,l],[a*1.355,c,l],.113,.113,7)}t.box(Qs,a,1.022,0,.585,.106,3.62);for(let o=0;o<14;o++){let l=(o-6.5)*.272;t.box(Qs,a,.113,l,.595,.115,.19),s&&a<0&&t.box(Fi,a,1.094,l,.591,.052,.19)}for(let o of sa){t.box(Qs,a,.56,o*1.928,.568,.171,.93,0,-o*1.063);for(let l=-1;l<=1;l++)t.box(Fi,a,.56-l*.214,o*(2.004+l*.131),.602,.081,.212,0,o*1.03)}(!s||a>0)&&t.box(n,a*1.035,1.093,.027,.694,.093,4.279)}t.box(n,0,1.171,-.134,1.733,.622,3.221),t.box(n,0,1.183,1.659,1.807,.201,1.189,0,.563),t.box(n,0,1.176,-1.848,1.741,.209,.925,0,-.742);for(let a of sa){t.box(n,a*.914,1.252,-.09,.416,.491,3.165,0,0,a*.608),t.box(r,a*.519,1.496,-1.261,.592,.042,1.016);for(let o=0;o<7;o++)t.box(Fi,a*.519,1.532,-1.651+o*.13,.537,.033,.057);t.rod(r,[a*1.172,1.299,-1.799],[a*1.172,1.299,-.521],.192,.192,8);for(let o of[-1.646,-.695])t.rod(Fi,[a*1.172,1.299,o],[a*1.172,1.299,o+.065],.204,.204,8);t.rod(Qs,[a*.722,1.347,1.447],[a*.722,1.347,1.625],.105,.105,8),s||t.rod(dl,[a*.722,1.347,1.626],[a*.722,1.347,1.647],.08,.078,8)}if(e.lathe(r,[[-.077,0],[-.067,.772,.774],[.044,.761,.753],[.048,0]],12),e.lathe(n,[[0,0],[.01,.942,1.125,-.09],[.301,.959,1.114,-.074],[.696,.771,.926,-.116],[.699,0]],8),e.box(i,0,.689,-.115,1.176,.035,1.19),e.rod(Fi,[0,.322,.757],[0,.322,1.126],.292,.242,8),e.rod(n,[0,.322,1.12],[0,.322,s?2:3.336],.125,.073,8),s?e.rod(Ni,[0,.322,1.984],[.234,.264,2.873],.092,.071,8):(e.rod(r,[0,.322,3.321],[0,.322,3.411],.1,.101),e.rod(Ni,[0,.322,3.408],[0,.322,3.415],.073,.073),e.rod(Qs,[-.649,.409,-.789],[-.714,1.929,-1.095],.019,.008,4)),e.rod(Ni,[-.243,.712,-.203],[-.243,.782,-.203],.327,.324,10),e.rod(i,[-.243,.782,-.203],[-.243,.848,-.203],.288,.294,10),e.rod(i,[.392,.672,.056],[.392,.782,.056],.14,.141),s){e.rod(Ni,[-.243,.848,-.203],[-.243,.855,-.203],.28,.293,10),e.box(Fi,-.243,1.046,-.486,.416,.548,.052,0,-.386);for(let a=0;a<6;a++)t.oval(2170401,-.745+a*.299,1.447,-1.391,.25,.15,.241,0,0,0,0)}else{for(let a of sa){e.star(14032406,a*.885,.315,-.061,.236,a*Math.PI/2,-.22);for(let o=0;o<2;o++)e.box(dl,a*.855,.347,-.398-o*.152,.041,.221,.042,0,0,a*.316)}t.star(dl,0,1.277,1.732,.245,0,-1.006)}return{hull:t.build(.37),turret:e.build(.183)}}function Rd(){let s=new Dt(912,.06),t=new Dt;s.horn(os,[[0,0,-2.56,.074],[0,0,-.69,.28],[0,0,.576,.355],[0,0,1.644,.311],[0,0,1.817,.22]],9),s.oval(6001057,0,.24,.121,.223,.287,.642,0,-.18),s.rod(os,[0,.486,.017],[0,.211,-.69],.052,.199),s.box(os,0,.333,-2.138,.068,.864,.575,0,-.416),s.rod(Fi,[0,0,1.411],[0,0,1.542],.338,.328,9),s.rod(14760741,[0,0,1.75],[0,0,2.162],.249,.047,8);for(let e of sa){let n=[0,0,-.811],i=[e*2.975,.13,.036],r=[e*3.063,.105,.623],a=[e*2.826,.139,.831],o=[0,.016,1.126];s.face(n,i,r,o,7831380,!0),s.tri(r,a,o,os,!0),s.face(n,i,[e*2.996,.076,.198],[0,.014,-.556],3753268,!0),s.rod(os,[0,0,1.089],[e*2.838,.125,.798],.114,.046),s.box(os,e*.593,0,-2.101,1.09,.063,.521,-e*.271),s.rod(Qs,[e*.897,0,.928],[e*.897,0,1.26],.04,.037),s.star(dl,e*2.18,.174,.397,.424,0,-Math.PI/2),s.star(12920858,e*2.18,.185,.397,.357,0,-Math.PI/2),s.star(12002327,e*.042,.536,-2.233,.183,e*1.57),t.box(Ni,e*.504,0,0,.96,.095,.047,0,0,-.06),t.box(15907138,e*.931,-e*.056,0,.102,.096,.05)}return{body:s.build(.11),prop:t.build()}}function Id(s,t,e,n,i){if(e.kind==="tank")s(t.tank.hull,i),s(t.tank.turret,Qt(i,0,1.505,.19,e.turret-e.a,.015-e.recoil*.53));else{let r=Qt(i,0,0,0,0,.047*Math.sin(n),.302*Math.sin(n*1.3+e.id),.78);s(t.plane.body,r),s(t.plane.prop,Qt(r,0,0,1.893,0,0,n*46))}}var Ox=new N(-19,19,-13).normalize(),Bx=new N(-4,5,7).normalize(),eh=new yt(16768425).multiplyScalar(3.52/Math.PI),zx=new yt(13228543).multiplyScalar(1.55/Math.PI),kx=new yt(12028289).multiplyScalar(1.55/Math.PI),nh=new yt(10405375).multiplyScalar(.77/Math.PI);function Vx(s){let t=s.attributes.normal.array,e=s.attributes.color.array,n=new Uint16Array(e.length),i=new N,r=new yt;for(let a=0;a<e.length;a+=9){i.fromArray(t,a);let o=Math.max(i.dot(Ox),0),l=Math.max(i.dot(Bx),0);r.copy(kx).lerp(zx,i.y*.5+.5),r.r+=eh.r*o+nh.r*l,r.g+=eh.g*o+nh.g*l,r.b+=eh.b*o+nh.b*l;for(let c=a;c<a+9;c+=3)n[c]=Math.min(65535,r.r*e[c]+.5),n[c+1]=Math.min(65535,r.g*e[c+1]+.5),n[c+2]=Math.min(65535,r.b*e[c+2]+.5)}return new Zi(n,3,!0)}function Hx(s,t,e){let n=s.reduce((m,p)=>m+p.shape.points.length,0),i=new Float32Array(n),r=new Uint16Array(n),a=new Pe,o=0;for(let m of s){i.set(m.shape.points,o);for(let p=0;p<m.shape.colors.length;p++)r[o+p]=Math.min(65535,m.shape.colors[p]*65535+.5);m.first=o,m.last=o+m.shape.points.length,m.box=new mn().setFromArray(i.subarray(o,m.last)).expandByScalar(1.85),o=m.last,m.shape=null}a.setAttribute("position",new Te(i,3));let l=new Te(r,3,!0);a.setAttribute("color",l),a.computeVertexNormals(),a.computeBoundingSphere();let c=a.attributes.normal.array,u=Vx(a),h=new Int8Array(c.length);for(let m=0;m<c.length;m++)h[m]=Math.round(c[m]*127);a.setAttribute("normal",new Te(h,3,!0));let d=new Te(n/3>65535?new Uint32Array(n/3):new Uint16Array(n/3),1);d.setUsage(Li),a.setIndex(d),a.setDrawRange(0,0);let f=new Pe;f.setAttribute("position",a.attributes.position),f.setAttribute("color",u),f.setIndex(d),f.boundingSphere=a.boundingSphere;let g=new Se(a,t);g.frustumCulled=!1,g.castShadow=!0,g.receiveShadow=!0;let x=a.boundingSphere.clone();return x.radius+=2,{mesh:g,bounds:x,update(m,p,y){if(!p.intersectsSphere(x)){g.visible=!1;return}let v=y?e:t;g.material!==v&&(g.material=v,g.geometry=y?f:a);let _=0,T=d.array;for(let E of s)if(p.intersectsBox(E.box))for(let A=E.first;A<E.last;A+=9){let R=h[A],M=h[A+1],b=h[A+2];if(M<-92)continue;let I=m.x-i[A],D=m.y-i[A+1],B=m.z-i[A+2];if(R*I+M*D+b*B<-242)continue;let z=A/3;T[_++]=z,T[_++]=z+1,T[_++]=z+2}g.visible=_!==0,_&&(g.geometry.setDrawRange(0,_),d.clearUpdateRanges(),d.addUpdateRange(0,_),d.needsUpdate=!0)}}}function Pd(s,t,e){let n=new Map,i=new En({vertexColors:!0,side:Ue});for(let[c,u]of t){let h=Math.round(c/200),d=c-h*200,f=100*Math.floor(h/3)+Math.floor(d/3);n.has(f)||n.set(f,[]),n.get(f).push({shape:u})}t.clear();let r=[];for(let c of n.values()){let u=Hx(c,e,i);s.add(u.mesh),r.push(u)}let a=new N(999,999,999),o="",l=0;return{parts:r,update(c,u,h){if(!(a.distanceToSquared(c.position)<2.16&&o===h&&l===c.aspect)){a.copy(c.position),o=h,l=c.aspect;for(let d of r)d.update(c.position,u,h==="eco")}}}}var pl=4010029,ci=4801866,Ld=7753788,Gx=7885882;var Wx=8418661,tr=[-1,1];function Xx(){let s=new Dt(25,.15);for(let t of tr){s.box(5326660,0,.654,0,.235,2.15,.069,0,0,t*.79);for(let e of tr)s.box(3748665,e*.076,.654+t*e*.076,0,.054,2.15,.221,0,0,t*.79);s.box(Ld,0,.706,t*.129,.371,.414,.046,0,0,.78);for(let e of tr)s.oval(ci,e*.151,.661,.177*t,.04,.041,.033,0,0,0,0);s.box(4997954,t*.087,.585,0,.053,.21,2.244,0,.106)}return s.box(Ld,0,.59,0,.196,.063,2.25,0,.106),s.build(.48)}function qx(){let s=new Dt(87,.17);for(let t=0;t<3;t++)for(let e=0;e<4-t%2;e++){let n=(e-1.5+t%2*.5)*.62;s.oval(t%2?10585430:10979938,.007*Math.sin(e),t*.209+.121,n,.289,.172,.423,.075*e,.075*Math.sin(e),t*.014,0),s.box(8413758,.215,t*.209+.13,n,.019,.024,.451,.068*e)}return s.build(.44)}function Yx(){let s=new Dt(34,.13);s.lathe(Wx,[[-.43,2.45,2.34],[.111,2.573,2.501],[1.31,2.34,2.226],[1.35,0]],8,Math.PI/8),s.lathe(4735812,[[1.175,2.31,2.199],[1.328,2.31,2.199]],8,Math.PI/8),s.lathe(1908259,[[1.32,2.061,1.991],[1.773,2.05,1.954]],8,Math.PI/8);for(let t=0;t<8;t++){let e=t*qt/8;s.box(7432546,Math.sin(e)*1.911,1.543,Math.cos(e)*1.872,.398,.509,.44,e),t%2&&s.rod(ci,[Math.sin(e+.31)*1.672,1.532,Math.cos(e+.31)*1.681],[Math.sin(e+.31)*2.92,1.523,Math.cos(e+.31)*2.92],.073,.073)}s.lathe(9406582,[[1.78,0],[1.782,2.43,2.376],[2.135,2.426,2.33],[2.28,2.27,2.163],[2.281,0]],8,Math.PI/8),s.rod(4473670,[-.62,2.253,-.29],[-.62,2.368,-.29],.74,.74,9),s.rod(5396048,[-.62,2.373,-.29],[-.62,2.418,-.29],.636,.637,9);for(let t=0;t<5;t++)s.box(2960172,-.622,2.433,-.645+t*.179,.903,.054,.073);s.box(ci,.94,2.343,.34,.834,.151,.81);for(let t=0;t<3;t++)s.box(2500136,.958,2.431,.11+t*.196,.65,.063,.089);for(let t=0;t<19;t++){let e=s.random()*qt,n=s.random()*.6+1.32;s.oval(6050374,Math.sin(e)*n,2.28,Math.cos(e)*n,.216,.124,.154,e,0,0,0)}for(let t of tr)s.rod(ci,[t*1.254,2.144,-1.132],[t*1.254,3.163,-1.131],.038,.034,5);return s.build(.48)}function $x(){let s=new Dt(562,.13);for(let t=0;t<10;t++)for(let e=0;e<8;e++){if(t>6+e*.65||t>8-Math.cos(e*.81)*3.2||t>2&&e>2&&e<5)continue;let n=(e-3.7+t%2*.46)*.421;s.box(t<2?7956570:[9391925,10902333,9193777][(e+t)%3],0,.119+t*.222,n,.404,.21,.409)}s.box(5328203,0,1.97,.911,.536,.189,1.443,0,-.151),s.box(12028e3,.207,.701,1.316,.034,1.364,.668);for(let t=0;t<9;t++)s.box(7293747,0,.012+t*.198,1.522-t*.202,.231,.242,.261,0,-.32);return s.build(.36)}function Dd(s,t){let e=new Dt(s,.18),n=t?5.36:2.74;e.horn(pl,[[0,-.45,0,.303],[.062,.62,.026,.198],[.048,n*.65,.068,.118],[-.112,n*.95,.246,.065],[.034,n,.24,0]],6);for(let i=0;i<5;i++){let r=i%2?1:-1,a=n*(.247+.095*i),o=e.random()-.5,l=(e.random()+.487)*r;e.horn(pl,[[.016,a,.051,.125],[l*.64,a+.553,o*.34,.067],[l*.713,a+.996,o*.45,.056],[l,a+1.359,o,0]],5),e.rod(pl,[l*.64,a+.553,o*.34],[l*1.294,a+.784,o*.452],.055,0,4)}for(let i of tr)e.rod(pl,[0,.38,0],[i*.451,-.033,i*.193],.118,.057,5);return e.build(.49)}function Zx(){let s=new Dt;s.rod(4732977,[0,-.248,0],[0,3.723,0],.13,.077);for(let t=0;t<2;t++){s.box(Gx,0,3.04+t*.352,0,1.726,.117,.135);for(let e=0;e<4;e++)s.rod(5724501,[(e-1.5)*.43,3.065+t*.352,0],[(e-1.5)*.43,3.209+t*.352,0],.05)}return s.build(.26)}function Jx(){let s=new Dt;s.box(6769711,0,.357,0,.92,.706,.712);for(let t of tr){s.box(9726787,t*.367,.368,0,.101,.773,.788),s.box(ci,t*.361,.648,0,.134,.061,.812);for(let e=0;e<3;e++)s.box(8544829,0,.139+e*.193,t*.359,.911,.176,.024)}return s.box(8741689,0,.727,0,.921,.084,.73),s.star(12396312,0,.775,0,.19,0,-Math.PI/2),s.build(.39)}function Kx(){let s=new Dt;s.rod(ci,[-.341,.513,0],[.382,.524,0],.496,.573,10),s.rod(3091502,[-.37,.521,0],[.411,.534,0],.369,.413,9),s.box(4932158,.214,.211,-.883,1.73,.299,.725,.374);for(let t=0;t<4;t++)s.rod(ci,[-.268+t*.167,.73,0],[-.271+t*.16,1.14,.316],.087,.071);return s.box(ci,.724,.416,.186,.732,.271,.619,.067,.27),s.rod(ci,[.437,.39,.184],[1.753,.076,1.112],.118,.084),s.build(.52)}function jx(){let s=new Dt(5);s.rod(7030578,[0,-.222,0],[0,3.37,0],.073,.049,7),s.rod(15185764,[0,3.31,0],[0,3.56,0],.091,0,5);let t=[[0,3.242,.023],[.506,3.268,.182],[1.08,3.178,.074],[1.52,3.397,-.254]],e=[[0,2.231,.014],[.492,2.218,.142],[1.091,2.167,.021],[1.378,2.341,-.211]];for(let n=0;n<3;n++)s.face(t[n],t[n+1],e[n+1],e[n],n%2?13834508:12132878,!0);return s.star(16761164,.264,3.01,.113,.156,-.318),s.build(.26)}function Ud(){let s=fl(!0),t=new Dt;return t.add(s.hull),t.add(s.turret,$t(0,1.38,.237,-.86,-.13,-.21)),{sacks:qx(),wall:$x(),bunker:Yx(),hedgehog:Xx(),tree:Dd(8,!0),stub:Dd(93,!1),pole:Zx(),crate:Jx(),engine:Kx(),wreck:t.build(),flag:jx()}}function Qx(s){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d",{alpha:!1});e.fillStyle="#ede8e1",e.fillRect(0,0,512,512);for(let i=0;i<26e3;i++){let r=s()*512,a=s()*512,o=s();e.fillStyle=["#786f68","#b8a281","#fffef1","#fffefa","#968784"][i%5],e.globalAlpha=.052+o*.25,e.fillRect(r,a,o*1.24+1,o*1.26+.43)}for(let i=0;i<1240;i++){let r=s()*512,a=s()*512,o=s()**2*6;e.fillStyle=i%2?"#604b40":"#fff5e5",e.globalAlpha=.22+s()*.15,e.beginPath(),e.moveTo(r,a),e.lineTo(r+o,a+o*.51),e.lineTo(r+o*(s()-.2),a+o*1.3),e.fill()}let n=new Ji(t);return n.wrapS=n.wrapT=Ps,n.repeat.set(11,11),n.colorSpace=Ye,n.anisotropy=2,n}function t1(s){let t=new Cn(2*fn,2*fn,qe,qe);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=new yt,i=[],r=new yt(11834216),a=new yt(6315605),o=new yt(8745306),l=new yt(3157298);for(let f=0;f<e.count;f++){let g=e.getX(f),x=e.getZ(f),m=Pt(g,x),p=On(g,x);e.setY(f,m);let y=Math.sin(g*.48+Math.sin(x*.96)+1.2)+Math.cos(x*.67+g*.28)+Math.sin(x*.33+g*.19)+.442*Math.cos(2.02*g+.74*x)+.36*Math.sin(2.31*x-.64*g);n.copy(a).lerp(r,dn(-2.85,3.15,y)).lerp(o,.278);let v=1.12+.25*(s()-.5);p<2.6&&(v*=.49+.51*dn(.57,1.579,p),n.lerp(o,.54));for(let[T,E,A]of ga){if(Math.abs(T-g)>A*1.44||Math.abs(E-x)>A*1.44)continue;let R=Math.sqrt(Re(T-g,E-x))/A;n.lerp(l,1-dn(.25,1.2,R)),v*=.51+.49*dn(.24,.81,R)}for(let T of pi){if(Math.abs(T.x-g)>T.r+2||Math.abs(T.z-x)>T.r+2)continue;let E=Math.sqrt(Re(T.x-g,T.z-x))/T.r;v*=.45+.55*dn(.6,1.51,E),T.kind==="wreck"&&n.lerp(l,.88*(1-dn(.67,1.82,E)))}let _=Math.max(Math.abs(g),Math.abs(x));n.lerp(l,.57*dn(29,36,_)),n.multiplyScalar(v),i.push(n.r,n.g,n.b)}t.setAttribute("color",new jt(i,3)),t.computeVertexNormals();let c=new Ai({vertexColors:!0,map:Qx(s)}),u=new Se(t,c);u.receiveShadow=!0;let h=t.index;h.setUsage(Li);let d="";return u.userData.focus=(f,g,x,m)=>{let p=Math.max(0,Math.floor((f-x+fn)/2)*4),y=Math.min(qe,Math.ceil((f+x+fn)/2)*4),v=Math.max(0,Math.floor((g-m+fn)/2)*4),_=Math.min(qe,Math.ceil((g+m*.74+fn)/2)*4),T=[p,y,v,_].join();if(T===d)return;d=T;let E=0,A=h.array;for(let R=v;R<_;R++)for(let M=p;M<y;M++){let b=M+R*(qe+1),I=b+qe+1;A[E++]=b,A[E++]=I,A[E++]=b+1,A[E++]=I,A[E++]=I+1,A[E++]=b+1}h.clearUpdateRanges(),h.addUpdateRange(0,E),h.needsUpdate=!0,t.setDrawRange(0,E)},u}var Nd=8675652,e1=5325890,Fd=2630953;function Od(s,t){let e=ma(19441229),n=(p,y)=>Nn(p,y,e()),i=Ud(),r=new Map,a=[],o=[],l=[],c=t1(e);s.add(c);let u=5.75,h=(p,y)=>{let v=Math.floor(p/u)*200+Math.floor(y/u);return r.has(v)||r.set(v,new Dt(22,.077)),r.get(v)},d=(p,y,v,_,T,E=.65)=>l.push([p,y,v,_,T,E]);function f(p,y,v,_=0,T=1,E=0,A=0,R=0){let M=$t(y,Pt(y,v)+R,v,_,E,A,T);return h(y,v).add(i[p],M),M}for(let p of pi){let{kind:y,x:v,z:_,yaw:T,r:E}=p;y==="wreck"?(f(y,v,_,T,.96,n(-.126,.127),n(-.111,.134),-.22),a.push({x:v-Math.sin(T),z:_-Math.cos(T),h:1.39,r:1.03}),a.push({x:v+.36,z:_+.125,h:1.9,r:.61}),o.push([v,_,3.6])):(f(y,v,_,T),y==="bunker"&&v<0&&f("flag",v+.31,_-.85,-.32,.825,0,0,2.23)),d(v,_,T,y==="sacks"?.6:E*1.32,E*1.5);for(let A=0;A<(E>1.5?27:9);A++){let R=n(0,qt),M=E*n(1,1.57),b=v+Math.sin(R)*M,I=_+Math.cos(R)*M;h(b,I).box(y==="wall"?8803130:A%2?6902593:5458497,b,Pt(b,I)+.053,I,n(.1,.42),n(.07,.26),n(.09,.282),R,n(-.42,.33),n(-.21,.56))}}for(let{x:p,z:y,dx:v,dz:_,len:T,yaw:E}of lr){let A=Math.ceil(T/.64),R=T/A;for(let M=0;M<A;M++){let b=p+v*(M+.5)*R,I=y+_*(M+.5)*R,D=Pt(b,I),B=h(b,I);e()<.89&&B.box(Md(Nd,n(.68,1.18)),b,D+.058,I,n(1.12,1.52),.114,R*.927,E+n(-.05,.05),n(-.088,.088));for(let z of[-1,1]){let X=b+z*_*.879,H=I-z*v*.879;if(!(On(X,H)<.69)&&(M%4===1&&B.rod(5388587,[X-z*_*.062,D,H+z*v*.062],[X,D+1.147,H],.095,.071,5),B.box(6439985,X,D+.539,H,.122,.976,R+.05,E,0,n(-.1,.1)),M%2===0))for(let Q=0;Q<2;Q++)B.box(Q?9331526:7358513,X+z*_*.133+v*R*.42,D+.678+Q*.273,H-z*v*.133+_*R*.42,.232,.223,R*1.98,E,n(-.066,.066))}}}let g=(p,y,v)=>{let _=$t(p,Pt(p,y)+.184,y,v,Math.PI*.49,n(-.33,.36));Ks((T,E)=>h(p,y).add(T,E,null,.68),t,{kind:"soldier",dir:v,a:v,h:0,motion:0,walk:2,id:1},0,_,!1,!0),h(p,y).add(t.guns.ally.core,$t(p-.695,Pt(p-.695,y)+.071,y-.281,v+.91,0,1.57),null,.87),d(p+.9*Math.sin(v),y+.9*Math.cos(v),v,.66,1.56,.79)};for(let[p,y,v]of[[2.93,-2.1,.93],[-5.1,5.26,-1.06],[12.7,-6.6,.61],[-11.5,-11.88,1.7],[2.28,15,-1.36],[24,7.2,2.16],[-19,-9,-.84],[-11,12.5,-1],[11.9,25,-2.9],[-4.8,-19,1.56]])g(p,y,v);for(let[p,y,v]of[[-6,-4.8,1.14],[5.4,6.24,.22],[15,15,.176],[-21,14,-1.21],[-24,-15,-2.51],[7.9,-18,.72],[-11,21,.17],[22,-18,.91],[13,-1.9,.1]])f("engine",p,y,v,.8),d(p,y,v,1.42,1.17),o.push([p,y,1.89]),e()>.4&&a.push({x:p,z:y,h:.42,r:.48});for(let[p,y]of[[-6.1,.67],[7.1,-1.64],[-.86,4.61],[-4.84,-5.53],[9.67,10.17],[-13,13],[-12,1.6],[1.4,-11.9],[10.1,-13],[17,15],[22,6],[24,-26],[-11,22.23]])f("crate",p,y,n(-.7,.7),.803),d(p,y,0,.88,.71),e()<.6&&f("crate",p+.613,y+.483,n(.2,.89),.65,.04,.16);for(let p=0;p<178;p++){let y=n(-40,40),v=n(-40,40);!cr(y,v,1)||On(y,v)<1.84||Re(y,v)<98||Math.max(Math.abs(y),Math.abs(v))<24&&e()<.7||(f(e()<.5?"tree":"stub",y,v,n(0,qt),n(.64,1.27),n(-.21,.152),n(-.16,.18)),d(y,v,0,.51,.82))}for(let p of[[[-18,18],[-12,12],[-3.5,9.16],[3.69,9.26]],[[26,-2],[21,-8],[16,-13],[9,-19]],[[2.5,-12.6],[-5.5,-15.8],[-13.1,-16.7],[-20.6,-14.5]]]){let y;for(let[v,_]of p){let T=f("pole",v,_,.41,.956,n(-.092,.091),n(-.25,.25));if(y)for(let E of[-1,1]){let A=new N(.652*E,3.493,0).applyMatrix4(y),R=new N(.652*E,3.493,0).applyMatrix4(T),M=A;for(let b=1;b<=7;b++){let I=A.clone().lerp(R,b/7);I.y-=.807*Math.sin(b*Math.PI/7),h(v,_).rod(Fd,M.toArray(),I.toArray(),.018,.018,3,!0),M=I}}y=T}}for(let[p,y,v,_]of[[6,-4,2.12,16],[-10,9,1.29,16],[10,-15,1.57,25],[4,23,1.46,16]])for(let T=0;T<_*3;T++)for(let E of[-1,1]){let A=p-T*.33*Math.sin(v)+E*Math.cos(v)*.983,R=y-T*.33*Math.cos(v)-E*Math.sin(v)*.983;On(A,R)<1.817||e()<.29||h(A,R).box(6772039,A,Pt(A,R)+.006,R,n(.38,.567),.022,.092,v+n(-.12,.12))}for(let p=0;p<4;p++){let y=qt*p/4,v=Math.sin(y),_=Math.cos(y);for(let T=-33;T<=33;T+=3){let E=v*($n+.84)+_*T,A=_*($n+.84)-v*T,R=h(E,A);R.rod(Nd,[E,Pt(E,A)-.3,A],[E+.1,Pt(E,A)+1.52,A],.117,.073,5),T%2===0&&R.box(12663584,E+.054,Pt(E,A)+1.201,A,.376,.254,.137,y,0,.193);for(let M of[.61,1.022]){let b=[E,Pt(E,A)+M,A],I=[E+3*_,Pt(E+3*_,A-3*v)+M,A-3*v];R.rod(Fd,b,I,.033,.033,4)}for(let M=0;M<3;M++)R.rod(e1,[E+M*_,.88,A-M*v],[E+(M+.25)*_,1.204,A-(M+.25)*v],.042,0,4);if(e()>.28){let M=E+v*n(4,7),b=A+_*n(4,7);f(x(T),M,b,y+n(-1,1),n(1.1,1.78))}}}function x(p){return p%2?"wall":"stub"}for(let p=0;p<3960;p++){let y=n(-33,33),v=n(-33,33),_=Pt(y,v);if(On(y,v)<1.38)continue;let T=h(y,v),E=e();if(E<.31){let A=e()>.65?9007911:e()>.53?13017673:6120244;for(let R=0;R<6;R++){let M=n(.226,.558),b=y+n(-.193,.194),I=v+n(-.176,.176);T.tri([b-.054,_-.057,I],[b+.035,_-.044,I+.034],[b+n(-.249,.266),_+M,I+.074],A,!0)}}else if(E<.87){let A=n(.035,.149),R=n(.52,1.711),M=p%3?7562321:11574132,b=[y+A*R,_-.006,v+A*.381],I=[y-A*R*.61,_-.012,v+A],D=[y-A*R,_-.011,v-A*.51],B=[y+A*R*.577,_-.016,v-A],z=[y,_+.64*A,v];T.tri(b,z,I,M),T.tri(I,z,D,M),T.tri(D,z,B,M),T.tri(B,z,b,M)}else E<.964?T.box(p%2?7755065:6048058,y,_+.041,v,n(.07,.259),.091,n(.168,1.17),e()*qt,n(-.154,.169),e()*.42):T.oval(p%3?5589827:6838357,y,_,v,.248,.184,.306,e()*qt,0,0,0)}for(let[p,y,v]of ga){let _=h(p,y),T=Pt(p,y)+.063;for(let E=0;E<33;E++){let A=qt*E/33,R=v*n(.731,1.12),M=p+R*Math.sin(A),b=y+R*Math.cos(A);_.oval(E%4===0?4735297:6311488,M,Pt(M,b)+.021,b,v*n(.051,.19),v*n(.024,.085),v*n(.044,.129),A,0,0,0)}for(let E=0;E<7;E++){let A=n(0,qt),R=v*n(.113,.819),M=p+R*Math.sin(A),b=y+R*Math.cos(A);_.rod(4406837,[M,Pt(M,b)-.062,b],[M+n(-.17,.17),Pt(M,b)+n(.13,.59),b-.057],.067,.021,4)}_.rod(4608084,[p,T-.22,y],[p,T,y],v*.252,v*.422,13),_.rod(5464164,[p+.04,T,y-.081],[p+.04,T+.011,y-.081],v*.291,v*.294,11)}let m=Pd(s,r,t.material);return{floor:c,groups3D:m,fires:a,shadows:l,scorch:o}}var cn=N,n1=new cn(0,1,0),hi=(s={})=>new En(s),Bd=[16775053,16749859,16735763,13381655],i1={ally:"#ffe191",strafe:"#8dfef2",...Object.fromEntries(Object.entries(ye).map(([s,t])=>[s,t.color]))};function ih(s){let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d"),n=e.createRadialGradient(48,48,0,48,48,48);for(let[i,r]of s)n.addColorStop(i,"rgba(255,255,255,"+r+")");return e.fillStyle=n,e.fillRect(0,0,96,96),new Ji(t)}function s1(){let s={transparent:!0,depthWrite:!1},t=hi({fog:!1}),e=hi({...s,blending:ks,map:ih([[0,.89],[.15,.61],[.53,.143],[1,0]])}),n=hi({...s,map:ih([[0,.76],[.47,.558],[.76,.29],[1,0]]),opacity:.87}),i=hi({...s,map:ih([[0,.68],[.45,.44],[.76,.23],[1,0]]),opacity:.69}),r=hi({...s,opacity:.25,blending:ks}),a=hi({...s,opacity:.89,side:Ue,depthTest:!0}),o=hi({...s,opacity:.24,side:Ue}),l=new Dt;l.box(14603962,0,0,0,.577,.355,.458),l.box(11808033,0,.186,0,.137,.017,.401),l.box(11808033,0,.186,0,.402,.018,.134),l.box(11808033,0,0,.234,.091,.271,.021),l.box(11808033,0,0,.234,.278,.092,.021);let c=new Dt;return c.box(16769431,0,.032,0,.669,.156,.128),c.box(16760649,-.315,0,0,.354,.227,.119,0,0,.119),c.box(16758847,-.089,-.126,0,.111,.251,.116,0,0,-.342),c.box(16772508,.125,-.112,0,.168,.244,.117,0,0,.242),c.box(16773826,.43,.042,0,.23,.069,.081),{glow:[new Cn(1,1),e],shadow:[new Cn(1,1),n],smoke:[new Cn(1,1),i],beam:[new Hn(.5,.5,1,5,1,!0),t],shard:[new Or(1),t],pillar:[new Hn(.071,.21,1,7,1,!0),r],hoop:[new Br(.94,1,40),a],disk:[new Fr(1,32),o],kit:[l.build(),hi({vertexColors:!0})],gun:[c.build(),hi({vertexColors:!0})],speck:[new zr(1),t],shell:[new Ki(1,1),t]}}var yM=new yt,Xn=(s,t,e=0)=>new cn(s,Pt(s,t)+e,t),MM=de(16732195,1.6),r1=new an,zd=new cn;function ra(s,t,e,n,i,r){for(let a=0;a<e;a++){let o=Math.random()*qt,l=i*(Math.random()+.25),c=.19+Math.random()*.34;s.push({type:"bit",p:t.clone(),v:new cn(Math.sin(o)*l,Math.random()*i*1.5,Math.cos(o)*l),size:r*(.45+Math.random()),color:Array.isArray(n)?n[a%n.length]:n,life:c,duration:c})}}var ml=class{constructor(t){this.v=t,this.library=s1(),this.parts=[],this.shake=0}put(t,e,n=16777215){let[i,r]=this.library[t];this.v.batch.put(i,e,n,r)}line(t,e,n,i){let r=zd.subVectors(e,t),a=r.length();if(a<.01)return;let o=new Yt().compose(new cn().lerpVectors(t,e,.5),r1.setFromUnitVectors(n1,r.normalize()),new cn(n,a,n));this.put("beam",o,i)}ground(t,e,n,i,r,a=.074,o=i,l=0){this.put(t,$t(e,Pt(e,n)+a,n,l,-Math.PI/2,0,i,o,1),r)}glow(t,e,n,i=!1){let r=new Yt().compose(t,this.v.camera.quaternion,zd.setScalar(e));this.put(i?"smoke":"glow",r,n)}shadow(t,e,n,i,r,a=2168608){let o=$t(t,Pt(t,e)+.055,e,r,-Math.PI/2,0,n*2.22,i*2.22,1);this.put("shadow",o,a)}event(t){let e=this.parts,n=this.v.detail;switch(t.t){case"ray":{let i=t.style==="ally"||t.style==="strafe",r=["laser","beam","arc"].includes(t.style),a=Xn(t.x,t.z,t.h),o=Xn(t.x2,t.z2,t.h2),l=t.a===void 0?0:i?.86:1.31,c=i?.074:r?.111:.069,u=o.clone().sub(a);u.length()>l&&a.addScaledVector(u.normalize(),l);let h=i1[t.style];if(t.style==="arc"){let d=a;for(let f=1;f<=8;f++){let g=a.clone().lerp(o,f/8);f!==8&&(g.y+=Math.random()*.52-.22,g.x+=Math.random()*.49-.21,g.z+=Math.random()*.47-.23),e.push({type:"line",a:d,b:g,color:h,life:.141,duration:.141,width:.075,energy:!0}),d=g}}else e.push({type:"line",a,b:o,color:h,life:c,duration:c,width:i?.026:r?t.style==="beam"?.16:.092:.047,energy:r});t.hit&&!i&&ra(e,o,n?5:2,[h,16775111,14110240],2.4,.062);break}case"fire":{let i=Xn(t.x+Math.sin(t.a)*1.47,t.z+Math.cos(t.a)*1.47,t.h+.094),r=ye[t.kind].color;e.push({type:"flare",p:i,color:r,life:.081,duration:.081,size:t.kind==="cannon"?1.94:1.09}),this.shake=Math.max(this.shake,t.kind==="cannon"?.119:t.kind==="triple"?.046:.021),(t.kind==="rifle"||t.kind==="triple")&&ra(e,i,2,16764509,1.83,.041);break}case"flame":{let i=n?13:6;for(let r=0;r<i;r++){let a=t.a+(Math.random()-.5)*.95,o=.36+Math.random()*.12,l=Xn(t.x+Math.sin(a)*1.31,t.z+Math.cos(a)*1.31,t.h),c=new cn(Math.sin(a),Math.random()*.139-.026,Math.cos(a));c.multiplyScalar((t.range-1)*(.64+Math.random()*.49)/o),e.push({type:"flame",p:l,v:c,life:o,duration:o,size:.26+Math.random()*.24})}break}case"kill":{let i=Xn(t.x,t.z,t.h+.531),r=[t.color,t.color,3087915,5382186,12795930];ra(e,i,n?16:7,r,4,.121*t.size+.044),(t.kind==="boss"||t.kind==="tank"||t.kind==="plane")&&this.event({t:"blast",x:t.x,z:t.z,r:4,style:"blast"});break}case"spark":ra(e,Xn(t.x,t.z,t.h),6,t.color,2,.069);break;case"blast":case"evolve":case"land":case"bite":{let i=t.t==="land",r=t.t==="bite",a=i?13808244:r?13893469:t.t==="evolve"?ye[t.form].color:t.style==="rift"?15092220:t.style==="spore"?14806859:t.style==="cannon"?5231871:16741925,o=Xn(t.x,t.z,.37),l=r?.154:i?.247:.469;if(e.push({type:"wave",p:o,color:a,life:l,duration:l,size:t.r||(r?2.4:i?1.081:3.4)}),!i&&!r&&e.push({type:"flare",p:o,color:a,life:.351,duration:.351,size:6.21}),ra(e,o,i||r?6:n?29:13,[a,a,16114088],i?1.7:5.42,i?.052:.106),t.t==="blast"&&t.style!=="spore"){this.shake=Math.max(this.shake,t.style==="enemy"?.175:.133);let c=t.style==="cannon"?[8583935,4754431]:t.style==="rift"?[16736938,14120702]:[16759361,16741148];for(let u=0;u<(n?11:6);u++){let h=u*2.399,d=.194+Math.random()*.357,f=new cn(Math.sin(h),.7+.74*Math.random(),Math.cos(h));e.push({type:"blast",p:o.clone(),v:f.multiplyScalar(1.98+Math.random()*1.37),size:(t.r||3)*.27,color:c[u%2],life:d,duration:d})}}break}case"hurt":this.shake=.17;break}e.length>520&&e.splice(0,e.length-520)}dynamic(t){let e=this.parts;for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.drawn?i.life-=t:i.drawn=!0,i.life<=0){e[n]=e[e.length-1],e.pop();continue}let r=i.life/i.duration,a=1-r;switch(i.type){case"bit":{i.v.y-=t*12.7,i.p.addScaledVector(i.v,t);let o=i.size*(.211+r*.812);this.put("speck",$t(i.p.x,i.p.y,i.p.z,r*6,r,0,o,o*1.7,o),i.color);break}case"line":{if(i.energy)this.line(i.a,i.b,i.width*2.1*r,i.color),this.line(i.a,i.b,i.width*1.28*r,16777215),this.glow(i.b,.62*r,i.color);else{let o=i.a.clone().lerp(i.b,a*.96);this.line(o,i.b,i.width*(.4+r),i.color)}break}case"blast":{i.p.addScaledVector(i.v,t);let o=i.size*(.46+a);r>.27&&this.put("shard",$t(...i.p.toArray(),r,a,0,o*r,o*r*1.29,o*r),i.color),this.v.detail&&r<.77&&this.glow(i.p,o*2.86*Math.sin(r*3.14),5456961,!0);break}case"wave":this.ground("hoop",i.p.x,i.p.z,.061+i.size*(1-r*r),i.color,.113+a*.14);break;case"flare":this.glow(i.p,i.size*r,i.color);break;case"flame":{i.p.addScaledVector(i.v,t);let o=i.size*(.52+Math.sin(a*Math.PI)),l=Bd[Math.min(3,Math.floor(a*4))];this.put("shard",$t(...i.p.toArray(),a,a*1.4,0,o*.675,o,o*.71),l),this.glow(i.p,o*3.7,l);break}}}}fire(t,e,n,i,r,a=!0){let o=Pt(t,e)+n,l=this.v.detail?6:3;for(let c=0;c<l;c++){let u=(r*1.57+c/l)%1,h=c*2.34,d=.29*i*(1-u*.583);this.put("shard",$t(t+Math.sin(h)*.32*i-u*i*.22,o+u*i*1.17,e+Math.cos(h)*.25*i,0,.08,.174,d,d*(1.94+u*1.3),d),Bd[Math.floor(u*4)])}if(this.glow(new cn(t,o+.46*i,e),2.92*i,16740892),a)for(let c=0;c<l;c++){let u=(.29*r+c/l)%1,h=new cn(t-i*(1.93*u+.23)+Math.sin(c*5.4)*i*.46,o+i*(1.1+3.32*u),e+Math.cos(c*.7)*i*.41);this.glow(h,(1.4+3*Math.sin(Math.PI*u))*i,3222058,!0)}}world(t,e){let n=t.time,i=t.player;for(let[r,a,o,l,c]of this.v.terrain.shadows)this.v.near(r,a,4)&&this.shadow(r,a,l,c,o);for(let r of this.v.terrain.fires)this.v.near(r.x,r.z,4)&&this.fire(r.x,r.z,r.h,r.r,n+r.x*.95+r.z+70);for(let r of t.loot){if(!this.v.near(r.x,r.z,2)||r.life>0&&r.life<3&&Math.sin(n*11)<-.46)continue;let a=r.x,o=r.z,l=r.kind==="gun",c=r.kind==="aid",u=l?16758573:c?16734790:10025564,h=Pt(a,o)+.34+.076*Math.sin(r.id+n*3.54);if(l||c)this.ground("hoop",a,o,l?.637:.504,u,.137),this.put(l?"gun":"kit",$t(a,h+.219,o,.302*Math.sin(n*1.71+r.id),l?-.8:0,l?.27:0,1.08)),l&&this.put("pillar",$t(a,h+.467,o,0,0,0,1.14,1.874,1),u);else{let d=.129+.023*Math.min(r.value,6);this.put("shard",$t(a,h,o,n*3,.22,.13,d,d*1.44,d),13959042)}this.glow(new cn(a,h,o),l?1.76:c?1.04:.724,u)}for(let r of t.shots){let a=r.kind==="venom"?16724924:r.kind==="acid"?13500188:r.kind==="shell"?16759088:ye[r.kind].color,o=Xn(r.x,r.z,r.h),l=r.kind==="hive"?.117:r.kind==="rift"?.37:.219;this.put("shell",$t(...o.toArray(),0,0,0,l),a),this.glow(o,l*6.76,a),this.line(new cn(o.x-r.dx*.85,o.y,o.z-r.dz*.85),o,.08,a),(r.kind==="venom"||r.kind==="acid")&&this.ground("hoop",r.x,r.z,.382,16730905)}for(let r of t.strikes){if(this.ground("hoop",r.x,r.z,r.r,16725025,.143),this.ground("disk",r.x,r.z,r.r,16722714,.139),r.source===-1&&r.life<.472){let a=r.life*28,o=Xn(r.x+.264*a,r.z+.128*a,a);this.put("shard",$t(...o.toArray(),0,.136,-.252,.137,.342,.134),16763750),this.line(o,o.clone().add(new cn(.419,1.64,.211)),.08,16770195),this.glow(o,.986,16749084)}this.ground("hoop",r.x,r.z,r.r*(1-.986*r.life/r.span),16757810,.168)}for(let r of t.zones){this.ground("disk",r.x,r.z,r.r,4849756);for(let a=0;a<3;a++)this.ground("hoop",r.x,r.z,r.r*((r.life*.83+a/3)%1),16737757,.192);this.glow(Xn(r.x,r.z,.56),r.r*1.4,15546085)}for(let r=0;r<(this.v.detail?74:32);r++){let a=i.x+(r*7.342-n*.63+19e3)%32-16,o=i.z+(r*3.84+n*.16)%24-12,l=(r*1.339+n*.773)%5;this.put("speck",$t(a,l,o,n*3,r,0,.018,.038,.024),r%4?15381109:16745785)}this.dynamic(e)}};var a1=N;function Vd(){let s=new Ai({vertexColors:!0,side:Ue});return s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",Ft.normal_fragment_begin.replace("normal *= faceDirection;",""))},s.customProgramCacheKey=()=>"limbs-1",s}function o1(){return{material:Vd(),hero:Kc(!0),soldier:Kc(!1),guns:Sd(),foes:Cd(),tank:fl(),plane:Rd()}}function kd(s,t){let e=new Hr(13228543,12028289,1.55),n=new zs(16768425,3.52);n.position.set(7,12,-9),n.castShadow=t,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-18,right:18,bottom:-18,top:18,near:1,far:82}),n.shadow.camera.updateProjectionMatrix(),n.shadow.bias=-42e-5,n.shadow.normalBias=.034,n.shadow.radius=1.56;let i=new zs(10405375,.77);return i.position.set(-4,5,7),s.add(e,n,n.target,i),{key:n,sky:e,fill:i}}var l1={eco:{ratio:1,area:52e4},normal:{ratio:1.53,area:1024e3},high:{ratio:2.16,area:205e4}},gl=class{constructor(t,e){this.canvas=t,this.settings=e,this.renderer=new ll({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,stencil:!1}),this.renderer.setClearColor(9267287),this.renderer.shadowMap.type=co,this.frustum=new Ei,this.boundsSphere=new Vn,this.clipMat=new Yt,this.iter=0,this.libs=o1(),this.scene=new Fs,this.scene.fog=new Pr(12948850,20,50),this.camera=new De(43,1,.3,96),this.batch=new ta(this.scene,this.libs.material),this.fx=new ml(this),this.lights=kd(this.scene,!0),this.cx=this.cz=this.cy=0,this.autoLevel="normal",this.scale=1,this.avg=0,this.frames=0,this.setupShowcase(),this.resetQuality(),this.terrain=null,this.gameCreated=!1}buildWorld(){this.terrain||(this.terrain=Od(this.scene,this.libs))}resize(){let t=this.w=window.innerWidth,e=this.h=window.innerHeight,n=l1[this.level],i=Math.min(n.ratio,Math.max(1.17,window.devicePixelRatio||1),Math.sqrt(n.area/(t*e)))*this.scale,r=Math.floor(t*i),a=Math.floor(e*i);(this.canvas.width!==r||this.canvas.height!==a)&&this.renderer.setSize(r,a,!1),this.camera.aspect=t/e,this.distance=18.95*(this.settings.zoom==="close"?.823:this.settings.zoom==="far"?1.214:1)*Math.max(1,Math.min(1.74,.824/this.camera.aspect)),this.camera.fov=43,this.camera.updateProjectionMatrix(),this.radiusX=this.distance*this.camera.aspect*.48,this.radiusZ=this.distance*.62,this.scene.fog.near=this.distance+1.45,this.scene.fog.far=this.distance+17.64,this.demoCamera.aspect=t/e,this.demoCamera.updateProjectionMatrix()}resetQuality(){this.level=this.settings.quality==="auto"?this.autoLevel:this.settings.quality,this.scale=1,this.frames=0,this.avg=0,this.setDetails(),this.resize()}setDetails(){this.detail=this.level!=="eco",this.lights.key.castShadow=this.detail,this.renderer.shadowMap.enabled=this.detail,this.renderer.shadowMap.type=this.level==="high"?ho:co,this.renderer.shadowMap.autoUpdate=this.level==="high",this.renderer.shadowMap.needsUpdate=!0}measure(t){if(this.settings.quality!=="auto"||t>2||t<=0||(this.frames++,this.avg+=t,this.avg<2.4&&(this.avg<1.05||this.frames>15)))return;let e=this.frames/this.avg;if(this.frames=0,this.avg=0,this.fps=e,e<34)if(this.scale>.81&&e>=17)this.scale=.8;else if(this.level!=="eco")this.level=this.autoLevel="eco",this.setDetails(),this.scale=e<14?.83:1;else if(this.scale>.74)this.scale=.72;else return;else if(e>56&&this.scale<1)this.scale=Math.min(1,this.scale+.08);else return;this.resize()}near(t,e,n=1){return Math.abs(t-this.cx)<this.radiusX+n&&Math.abs(e-this.cz)<this.radiusZ+n}focus(t,e,n=!1){let i=t.player,r=n?1:1-Math.exp(-e*8.4),a=i.trigger?.44:.24;this.cx=Nn(this.cx,i.x+Math.sin(i.a)*a,r),this.cz=Nn(this.cz,i.z+Math.cos(i.a)*a-.48,r),this.cy=Nn(this.cy,Pt(i.x,i.z)*.47+.47+i.h*.16,r);let o=this.fx.shake;this.fx.shake=Math.max(0,o-e*.85),this.settings.shake===!1&&(o=0);let l=this.cx+(Math.random()-.5)*o*2,c=this.cz+(Math.random()-.5)*o*2;this.camera.position.set(l,this.cy+this.distance*.798,c+this.distance*.6027),this.camera.lookAt(l,this.cy,c),this.camera.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.clipMat.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));let u=this.lights.key;u.position.set(Math.round(l*3)/3-19,19,Math.round(c*3)/3-13),u.target.position.set(Math.round(l*3)/3,0,Math.round(c*3)/3)}start(t){this.buildWorld(),this.fx.parts.length=0,this.fx.shake=0,this.focus(t,0,!0),this.gameCreated=!0}project(t,e,n){let i=new a1(t,e,n).project(this.camera);return[(i.x+1)*this.w*.5,(1-i.y)*this.h*.5]}showActor(t,e,n=!1,i=!1){let r=this.batch,a=this.libs,o=this.fx;if(this.boundsSphere.center.set(t.x,(t.h||0)+.91,t.z),this.boundsSphere.radius=t.kind==="tank"||t.kind==="plane"?3.6:t.r>1?4.2:2.06,!this.frustum.intersectsSphere(this.boundsSphere))return;let l=Pt(t.x,t.z),c=t.size||1,u=$t(t.x,l+(t.h||0),t.z,t.a,0,0,c),h=t.flash>.038?de(16764858,2.04):t.elite?de(16758408,1.56):16777215,d=(f,g)=>r.put(f,g,h);i||t.kind==="soldier"?(o.shadow(t.x,t.z,.646,.693,t.a),Ks(d,a,t,e,u,i)):n?(t.kind==="tank"?o.shadow(t.x,t.z,1.889,2.78,t.a):o.shadow(t.x-1.2,t.z+1.24,2.671,1.2,t.a),Id(d,a,t,e,u)):(o.shadow(t.x,t.z,t.r*1.61,t.r*1.8,t.a),th(d,a,t,e,u,!1,!this.detail||Re(t.x-this.cx,t.z-this.cz)>182),t.burn>0&&o.fire(t.x,t.z,t.h+.521,t.r*1.61,e+t.id,!1))}render(t,e){this.focus(t,e);let n=t.player,i=t.time,r=this.fx;this.terrain.floor.userData.focus(this.cx,this.cz,this.radiusX*1.38+1.6,this.radiusZ*1.31+2.1),this.terrain.groups3D.update(this.camera,this.frustum,this.level),this.level==="normal"&&(this.iter++%2===0||e===0)&&(this.renderer.shadowMap.needsUpdate=!0),this.batch.start();for(let a of t.corpses){if(!this.near(a.x,a.z))continue;let o=$t(a.x,Pt(a.x,a.z)+.103,a.z,a.a,.09,0,a.size);a.kind==="soldier"?Ks((l,c)=>this.batch.put(l,c,10066329),this.libs,{...a,h:0,id:1},i,Qt(o,0,.031,0,0,1.56,0),!1,!0):this.libs.foes[a.kind]&&this.batch.put(this.libs.foes[a.kind].body,Qt(o,0,.056,0,0,Math.PI,.12,.774,.476,.782),12030599),r.shadow(a.x,a.z,.66,.92,0,6626837)}for(let a of t.allies)this.near(a.x,a.z,5)&&this.showActor(a,i,!0);for(let a of t.foes)this.near(a.x,a.z,3.54)&&this.showActor(a,i);this.showActor(n,i,!0,!0),r.ground("hoop",n.x,n.z,.809,16771234,.169),n.invul>.02&&r.ground("hoop",n.x,n.z,.948,8582911,.251),r.world(t,e),this.batch.end(),this.renderer.render(this.scene,this.camera)}setupShowcase(){this.demo=new Fs,this.demo.background=new yt(2105374);let t=Vd();this.demoBatch=new ta(this.demo,t),this.demoCamera=new De(31,1,.08,80);let e=kd(this.demo,!1);e.key.position.set(-5,7,6),e.fill.position.set(-1,4,-6),e.fill.intensity=2.431,this.demo.add(new Wr(16772576,.424));let n=new Se(new Hn(1.53,1.61,.164,48),new Ai({color:4802365}));n.position.y=-.084;let i=new Se(new kr(1.397,.013,5,60),new En({color:11966550}));i.rotation.x=Math.PI/2,i.position.y=.006,this.demo.add(n,i),this.pedestal=[n,i]}showcase(t,e,n=0,i=1){let r=this.demo,a=this.demoBatch,o=this.libs,l=o.guns[t],c=o.foes[t],u=(z,X)=>a.put(z,X),h=this.demoCamera,d=this.w/this.h,f=t==="boss",g=!!c?.jaw,x=!!c?.wing,m=t==="titan",p=t==="horror",y=d<=1,v=this.galleryRect||{top:this.h*.12,bottom:this.h*.576},_=this.w*(y?.92:.532),T=y?v.bottom-v.top:this.h*.827,E=this.w*(y?.5:.699),A=y?v.top+T*.5:this.h*.482,R=l?l.length+.58:p?4.635:f?5.54:x?3.11:m?3.04:g?2.91:t==="hero"?3.54:2.65,M=l?.914:f?6.828:m?4.665:g?2.1:x?p?4.05:3.66:t==="hero"?2.946:3.505,b=Math.max(R/_,M/T)*this.h/(2*Math.tan(h.fov*Math.PI/360))/i,I=l?0:x?p?1.41:1.22:g?.483:t==="hero"?.929:f?2.54:m?1.656:1.126;h.position.set(0,I+b*.213,b),h.lookAt(0,I,0),h.clearViewOffset(),h.setViewOffset(this.w,this.h,this.w*.5-E,this.h*.5-A,this.w,this.h),a.start();for(let z of this.pedestal)z.visible=!l;this.pedestal[0].scale.setScalar(f?1.77:1),this.pedestal[1].scale.setScalar(f?1.77:1),this.pedestal[1].position.y=f?.074:.006;let D=n-.813,B=$t(t==="hero"?-.264*Math.sin(D):0,x?t==="horror"?2.34:1.96:0,0,D);l?hl(u,l,Qt($t(0,Math.sin(e*2.7)*.024,0,n+Math.PI/2-(t==="triple"?.59:.317),-.071,.202),0,0,-(l.length-.36)*.5),.18*Math.sin(e*3)+.23):c?th(u,o,{kind:t,walk:e*4,id:1,motion:.09,wind:0},e,B):Ks(u,o,{form:"rifle",h:0,walk:0,id:1,a:D,dir:D},e,B,!0),a.end(),this.renderer.render(r,h)}};var aa=s=>document.getElementById(s),xl=class{constructor(t,e,n){this.active=t,this.view=e,this.engage=n,this.sticks=new Map,this.keys=new Set,this.jump=!1,this.tap=null,this.i=Ll();let i=aa("pad");this.pad=i;for(let r of["move","aim"]){let a=aa(r+"Zone");a.addEventListener("pointerdown",o=>this.down(o,r)),a.addEventListener("pointermove",o=>this.move(o)),a.addEventListener("pointerup",o=>this.up(o,!0)),a.addEventListener("lostpointercapture",o=>this.up(o,!1)),a.addEventListener("pointercancel",o=>this.up(o,!1))}aa("jump").addEventListener("pointerdown",r=>{this.active()&&(r.preventDefault(),this.engage(),this.jump=!0)}),i.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("keydown",r=>{this.active()&&(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft","KeyW","KeyS","KeyA","KeyD","KeyF"].includes(r.code)&&r.preventDefault(),r.code==="Space"&&!r.repeat&&(this.jump=!0),this.keys.add(r.code))}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("resize",()=>this.clear())}down(t,e){if(!this.active())return;t.preventDefault(),this.engage();let n=t.pointerType==="mouse",i=n&&t.button===0;if(n&&t.button!==0&&t.button!==2)return;let r=aa(e+"Stick"),a=r.getBoundingClientRect(),o=a.left+a.width*.5,l=a.top+a.height*.5,c=Math.hypot(t.clientX-o,t.clientY-l),u=c<=a.width*.61;n&&!u&&(e="aim",r=aa("aimStick"));for(let d of this.sticks.values())if(d.key===e)return;t.currentTarget.setPointerCapture(t.pointerId),(e==="aim"||!u)&&(o=t.clientX,l=t.clientY);let h={key:e,el:r,x:o,y:l,r:a.width*.33,abs:i&&!u,auto:n&&t.button===2,dx:0,dz:0,yaw:0,manual:!1,sampled:!1,start:performance.now()};r.classList.add("engaged"),this.sticks.set(t.pointerId,h),this.move(t)}move(t){let e=this.sticks.get(t.pointerId);if(!e)return;let n=t.clientX-e.x,i=t.clientY-e.y;if(e.abs){let o=this.view();n=t.clientX-o[0],i=t.clientY-o[1]}let r=Math.hypot(n,i),a=e.abs?1:ve((r/e.r-.12)/.88,0,1);e.key==="aim"&&(e.manual=!e.auto&&(r>e.r*.24||e.abs),e.manual?e.yaw=Fn(n,i/.798):a=0),e.dx=a*n/(r||1),e.dz=a*i/(r||1),e.el.firstElementChild.nextElementSibling.style.transform="translate("+e.dx*e.r+"px,"+e.dz*e.r+"px)"}up(t,e){let n=this.sticks.get(t.pointerId);n&&(e&&n.key==="aim"&&!n.sampled&&(this.tap={manual:n.manual,yaw:n.yaw}),this.sticks.delete(t.pointerId),n.el.classList.remove("engaged"),n.el.lastElementChild.style.transform="")}sample(){let t=this.keys,e=+(t.has("KeyD")||t.has("ArrowRight"))-+(t.has("KeyA")||t.has("ArrowLeft")),n=+(t.has("KeyS")||t.has("ArrowDown"))-+(t.has("KeyW")||t.has("ArrowUp")),i=t.has("KeyF"),r=!1,a=0;for(let l of this.sticks.values())l.key==="move"?(e=l.dx,n=l.dz):(l.manual||performance.now()-l.start>42)&&(i=!0,r=l.manual,a=l.yaw,l.sampled=!0);this.tap&&(i=!0,r=this.tap.manual,a=this.tap.yaw,this.tap=null);let o=this.jump;return this.jump=!1,this.i={x:e,z:n,trigger:i,manual:r,yaw:a,jump:o},this.i}clear(){for(let t of this.sticks.keys())this.up({pointerId:t},!1);this.keys.clear(),this.jump=!1,this.tap=null,this.i=Ll()}};var _l=class{constructor(t){this.settings=t,this.buffer=null,this.ctx=null,this.live=!1,this.last={},this.musicLoading=!1}unlock(){if(!this.settings.mute){if(!this.ctx)try{let t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.bus=t.createGain(),n=t.createDynamicsCompressor();e.gain.value=.55,e.connect(n),n.connect(t.destination),n.threshold.value=-17,n.ratio.value=6,n.attack.value=.003,n.release.value=.175,this.bg=t.createGain(),this.bg.connect(t.destination),this.bg.gain.value=.001,this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);let i=this.noise.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1}catch{this.ctx=null;return}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.sync()}}sync(){let t=this.ctx;if(!t)return;let{mute:e,music:n}=this.settings,i=t.currentTime;this.bus.gain.setTargetAtTime(e?0:.63,i,.019);let r=n&&!e&&this.live&&!document.hidden;this.bg.gain.setTargetAtTime(r?.316:0,i,r?.354:.076),r&&!this.musicLoading&&!this.track&&(this.musicLoading=!0,fetch(window.LOCAL_ASSETS?.["audio/line.ogg"]||"audio/line.ogg").then(a=>a.arrayBuffer()).then(a=>t.decodeAudioData(a)).then(a=>{let o=this.track=t.createBufferSource();o.buffer=a,o.loop=!0,o.connect(this.bg),o.start()}).catch(()=>{this.musicLoading=!1}))}play(t){this.live=t,this.sync()}limit(t,e){let n=this.ctx.currentTime;return n-(this.last[t]??-10)<e?!1:(this.last[t]=n,!0)}noiseFX(t,e,n,i=0,r="lowpass"){let a=this.ctx,o=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain(),u=a.currentTime+i;o.buffer=this.noise,o.playbackRate.value=.85+Math.random()*.24,l.type=r,l.frequency.setValueAtTime(t,u),l.frequency.exponentialRampToValueAtTime(Math.max(120,t*.22),u+n),c.gain.setValueAtTime(e,u),c.gain.exponentialRampToValueAtTime(1e-4,u+n),o.connect(l),l.connect(c),c.connect(this.bus),o.start(u,Math.random()*.18),o.stop(u+n)}tone(t,e,n,i,r="sine",a=0){let o=this.ctx,l=o.createOscillator(),c=o.createGain(),u=o.currentTime+a;l.type=r,l.frequency.setValueAtTime(t,u),l.frequency.exponentialRampToValueAtTime(e,u+n),c.gain.setValueAtTime(1e-4,u),c.gain.exponentialRampToValueAtTime(i,u+.004),c.gain.exponentialRampToValueAtTime(1e-4,u+n),l.connect(c),c.connect(this.bus),l.start(u),l.stop(u+n+.01)}click(){this.unlock(),!(!this.ctx||this.settings.mute)&&(this.noiseFX(3200,.28,.111),this.tone(417,198,.096,.112,"triangle"))}vibrate(t){this.settings.vibrate&&navigator.vibrate&&navigator.userActivation?.hasBeenActive&&navigator.vibrate(t)}event(t){if(t.t==="hurt"&&this.vibrate(46),t.t==="evolve"&&this.vibrate([16,31,22]),!this.ctx||this.settings.mute)return;let e=t.kind;switch(t.t){case"fire":{if(!this.limit("fire",.047))break;e==="laser"||e==="beam"||e==="arc"?(this.tone(e==="beam"?465:1130,e==="arc"?69:145,e==="beam"?.134:.17,.136,e==="arc"?"sawtooth":"triangle"),this.noiseFX(3940,.115,.133,0,"bandpass")):e==="flame"?(this.noiseFX(1025,.623,.441),this.noiseFX(220,.985,.5)):e==="cannon"||e==="rift"?(this.tone(645,42,.337,.297,"triangle"),this.noiseFX(2207,.887,.59),this.tone(154,24,.55,.679)):e==="hive"||e==="bite"?(this.noiseFX(896,.537,.249),this.tone(198,51,.284,.292,"sawtooth")):(this.noiseFX(5760,.62,.093),this.tone(177+Math.random()*26,42,.164,.61),this.noiseFX(1278,e==="triple"?1.58:.95,.292),this.noiseFX(3723,.168,.086,.064,"bandpass"),e==="triple"&&this.noiseFX(1710,.872,.225,.041));break}case"ray":(t.style==="ally"||t.style==="strafe")&&this.limit("soldier",.12)&&(this.noiseFX(1637,.193,.243),this.tone(106,59,.148,.079));break;case"blast":case"tank":if(!this.limit("blast",.163))break;this.tone(121,25,.66,.86),this.noiseFX(1664,1.33,.64),this.noiseFX(463,.98,.857,.107);break;case"kill":this.limit("kill",.119)&&(this.noiseFX(1911,.389,.245),this.tone(198,31,.351,.124,"triangle"));break;case"spawn":(t.giant||this.limit("creature",6))&&this.live&&(this.tone(t.giant?87:149,47,.75,t.giant?.22:.054,"sawtooth"),this.noiseFX(570,.3,.638));break;case"jump":this.noiseFX(861,.57,.37),this.tone(92,262,.234,.118);break;case"land":this.noiseFX(934,.37,.197),this.tone(109,43,.176,.28);break;case"warning":this.tone(1580,282,.981,.13,"triangle"),this.noiseFX(2688,.137,.828);break;case"plane":this.noiseFX(683,.342,.821),this.tone(194,81,1.6,.035,"sawtooth");break;case"hurt":this.noiseFX(787,.98,.392),this.tone(197,41,.378,.33,"triangle");break;case"clear":case"evolve":this.tone(226,996,.475,.13,"triangle"),this.noiseFX(2892,.246,.619);break;case"pickup":this.limit("pickup",.084)&&(this.tone(e==="bio"?882:482,e==="aid"?1343:1642,e==="bio"?.117:.261,e==="bio"?.068:.136),e==="gun"&&this.noiseFX(2277,.42,.122,.074));break;case"end":this.tone(106,28,1.553,.45),this.noiseFX(1907,.669,.753);break}}};var c1={play:'<path d="M5 2l16 10L5 22z" fill="currentColor" stroke="none"/>',pause:'<path d="M7.5 4v16m9-16v16" stroke-width="5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM15 8a6 6 0 010 8m3-11a10 10 0 010 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6l-6 6"/>',expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',shrink:'<path d="M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5"/>',gear:'<path d="M10 2h4l.8 2.6 1.8.9 2.5-.6 2 3.4-1.6 2V13l1.6 2.2-2 3.5-2.7-.6-1.7 1-.7 2.9h-4l-.9-2.9-1.8-1-2.5.6-2-3.5 1.7-2.2v-2.3L2.8 8.4l2-3.5 2.6.7 1.9-1z"/><circle cx="12" cy="12" r="3.5"/>',book:'<path d="M12 6C9 4 6 4 2 4v14c4 0 7 .1 10 2 3-1.9 6-2 10-2V4c-4 0-7 0-10 2v14M6 9l2 .5M6 13l2 .5M16 9.5l2-.5M16 13.5l2-.5"/>',dossier:'<path d="M4 4h16v17H4zM8 4V2m8 2V2M8 17h8M12 7l1.1 2.3 2.7.4-1.9 1.8.5 2.5-2.4-1.2L9.6 14l.5-2.5-1.9-1.8 2.7-.4z"/>',close:'<path d="M5 5l14 14M5 19L19 5"/>',prev:'<path d="M15 4l-8 8 8 8"/>',next:'<path d="M9 4l8 8-8 8"/>',back:'<path d="M21 12H3m8-8l-8 8 8 8"/>',restart:'<path d="M4 9a9 9 0 1 1 1 9M4 3v6h6"/>',star:'<path fill="currentColor" stroke="none" d="M12 0l3.2 8.2L24 9l-6.7 5.6L19.4 23 12 18.3 4.6 23l2.1-8.4L0 9l8.8-.8Z"/>',medal:'<path d="M4 3h16l-2 6-6 3-6-3zM8 3l1 5m7-5l-1 5"/><circle cx="12" cy="16.5" r="5"/><path d="M12 15v3"/>',cross:'<circle cx="12" cy="12" r="7.5"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/><circle cx="12" cy="12" r="1"/>',kill:'<path d="M7 18l-4-2V8l3-4 6-2 6 2 3 4v8l-4 2v3H7zM10 19v2m4-2v2M7 10l3 1v2H7zM17 10l-3 1v2h3z"/>',jump:'<path d="M4 12l8-8 8 8m-8-7v13M4 21h16" stroke-width="2.7"/>',move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6l3 3-3 3"/>',bolt:'<path d="M14 2L4 14h7l-1 8 10-12h-7z"/>',fast:'<path d="M3 18l6-6-6-6m7 12l6-6-6-6m8 12l5-6-5-6" stroke-width="3"/>',eye:'<path d="M1 12Q12-3 23 12 12 27 1 12Z"/><circle cx="12" cy="12" r="4"/><path d="M12 10v4"/>',shield:'<path d="M4 5l8-3 8 3v6q0 6-8 11-8-5-8-11zM12 6v11"/>',heart:'<path d="M12 21L3 12C-2 5 7-1 12 6c5-7 14-1 9 6z"/><path d="M8 11h8m-4-4v8"/>',magnet:'<path d="M4 14V3h5v11a3 3 0 006 0V3h5v11a8 8 0 01-16 0zM4 8h5m6 0h5"/>',step:'<path d="M7 4l9 2-2 8 7 4v3H3v-3l2-4 2-1 1-5M3 8h3M1 12h4"/>',drop:'<path d="M12 2C9 7 5 11 5 15a7 7 0 0014 0c0-4-4-8-7-13zM9 15l2 3"/>',burst:'<path d="M9 9L12 1l3 8 7-4-4 8 5 3-8 1-3 6-3-6-8-1 5-4-4-7z"/>',health:'<path stroke="none" fill="currentColor" d="M8 2h8v6h6v8h-6v6H8v-6H2V8h6z"/>',bio:'<path d="M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10"/>',dna:'<path d="M6 2c0 11 12 9 12 20M18 2C18 13 6 11 6 22M7 5h10M9 9h6M7 19h10M9 15h6"/>',gun:'<path d="M1 10h3V8h11l1-2h2v2h5v3h-8l2 5-3 1-2-6H9l-1 7H5l1-7-5 3z" fill="currentColor" stroke-width="1.2"/>',rotate:'<path d="M4 11c-5 4 2 8 8 8s13-4 8-8M3 16l1-5 5 1m0-6l3-3 3 3M12 4v10"/>',exit:'<path d="M10 4H4v16h6m-1-8h12m-5-5l5 5-5 5"/>',save:'<path d="M3 3h14l4 4v14H3zM7 3v6h9V3M8 21v-8h8v8"/>',aim:'<circle cx="12" cy="12" r="7"/><path d="M12 0v7m0 10v7M0 12h7m10 0h7"/>'};function te(s,t=""){return'<svg class="icon '+t+'" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.95" stroke-linejoin="miter" stroke-linecap="square">'+c1[s]+"</svg>"}function Hd(){return`<svg viewBox="-3 -4 491 259" class="wordmark" role="img" aria-label="Это конец?">
    <g fill="currentColor" fill-rule="evenodd">
      <path d="M0 13L13 0H77L89 12V101L77 113H13L0 100V72H29V88H58V67H24V45H58V25H29V39H0Z"/>
      <path d="M99 0H187V28H159V113H127V28H99Z"/>
      <path d="M196 13L209 0H274L287 13V100L274 113H209L196 100ZM227 25V88H256V25Z"/>
      <path class="ink" d="M388 0L401 39H443L409 63L422 103L388 78L354 103L367 63L333 39H375Z
        M301 39H321L338 52H301ZM301 59H346L354 65L352 72H301ZM301 79H350L346 92H301ZM475 39H455L438 52H475ZM475 59H430L422 65L424 72H475ZM475 79H426L430 92H475Z"/>
      <path d="M0 125H28V169H34L50 125H80L58 180L82 239H49L34 194H28V239H0Z"/>
      <path d="M87 137L99 125H151L163 137V227L151 239H99L87 227ZM114 150V214H136V150Z"/>
      <path d="M173 125H201V168H222V125H250V239H222V196H201V239H173Z"/>
      <path d="M261 125H325V150H288V168H319V193H288V214H325V239H261Z"/>
      <path d="M335 125H362V214H382V125H409V214H417V251H392V239H335Z"/>
      <path class="ink" d="M422 136L433 125H471L482 136V174L476 182L462 192V202H438V181L456 166V149H447V164H422ZM438 212H464V239H438Z"/>
    </g>
  </svg>`}function Gd(){let s=document.createElement("canvas");s.width=620,s.height=450;let t=s.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,620,450),t.globalCompositeOperation="destination-out";let e=1243,n=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;for(let i=0;i<18240;i++){let r=n()*620,a=n()*450,o=n();t.globalAlpha=.14+.78*n(),t.fillRect(r,a,.37+n()*(o>.992?7.6:1.83),.27+n()*(o>.98?3.98:1.72)),o>.99&&(t.beginPath(),t.moveTo(r,a),t.lineTo(r+n()*23,a-n()*7),t.lineWidth=.36+n()*.57,t.stroke())}document.documentElement.style.setProperty("--distress","url("+s.toDataURL()+")")}var ge=s=>document.getElementById(s),oa=s=>Math.floor(s).toLocaleString("ru-RU"),Pn=s=>String(s).padStart(2,"0"),Wd=s=>Pn(Math.floor(s/60))+":"+Pn(Math.floor(s%60)),Ge=(s,t,e="",n="")=>'<button type="button" data-action="'+s+'" class="'+e+'"'+(n?' aria-label="'+n+'" title="'+n+'"':"")+">"+t+"</button>",Oi=(s,t,e)=>Ge(s,te(t),"square",e),vl=(s,t,e="play")=>Ge(s,te(e)+"<span>"+t+"</span>","primary"),h1=()=>Oi("back","close","Закрыть"),Xd=(s,t)=>'<header class="head"><div><div class="eyebrow">'+s+"</div><h2>"+t+"</h2></div>"+h1()+"</header>";function qd(s,t,e){let n=s?.score||0;return`<div id="cover"></div><div id="embers"></div>
  <div class="tools">
    ${Oi("audio",e.mute?"mute":"sound",e.mute?"Включить звук":"Выключить звук")}
    ${Oi("settings","gear","Настройки")}
    ${document.fullscreenEnabled?Oi("full","expand","На весь экран"):""}
  </div>
  <div class="home-panel">
    <h1>${Hd()}</h1>
    <nav>
      ${vl(t?"continue":"start",t?"Продолжить":"В бой")}
      ${t?Ge("new",te("restart")+"Новый бой","nav-link"):""}
      ${Ge("archive",te("dossier")+"Досье","nav-link")}
      ${Ge("help",te("book")+"Как играть","nav-link")}
    </nav>
  </div>
  ${n?`<div class="best">${te("medal")}<strong>${oa(n)}</strong><i></i>Волна ${s.wave}</div>`:""}`}function Yd(){let s=(t,e)=>`<div id="${t}" class="stick"><div class="axis"></div><div class="knob">${te(e)}</div></div>`;return`<div class="top-left hud">
    <div class="health">${te("health")}<strong id="currentHp">110</strong><small id="maxHp"> / 110</small><div class="bar"><i id="hpBar"></i></div></div>
    <div class="dna">${te("bio")}<div class="bar"><i id="bioBar"></i></div><span id="amount"></span></div>
    <div class="gun-status">${te("gun")}<b id="gunName"></b><span id="gunLevel"></span></div>
  </div>
  <div class="top-mid hud">
    <div class="wave-label"><i></i><b id="wave">ВОЛНА 01</b><i></i></div>
    <div id="waveInfo"></div><div class="bar"><i id="waveBar"></i></div>
  </div>
  <div class="top-right"><div class="points hud"><b id="pts">0</b><span>${te("kill")}<em id="kills">0</em></span></div>${Oi("pause","pause","Пауза")}</div>
  <div id="combo"></div><div id="bossBar" hidden><strong>ВЛАДЫКА РАЗЛОМА</strong><div class="bar"><i></i></div></div>
  <div id="alert" aria-live="polite"></div><div id="tips"></div>
  <div id="pad"><div class="zone" id="moveZone"></div><div class="zone" id="aimZone"></div>
    ${s("moveStick","move")}${s("aimStick","cross")}
    <button type="button" id="jump" aria-label="Прыжок">${te("jump")}<span></span></button>
  </div>`}function sh(s){let t=(n,i,r)=>`<div class="setting"><b>${n}</b><div class="segments">${r.map(([a,o])=>Ge("set/"+i+"/"+a,o,s[i]===a?"selected":"")).join("")}</div></div>`,e=(n,i,r=!1)=>`<div class="setting"><b>${n}</b>${Ge("toggle/"+i,"<i></i>",!!s[i]!==r?"switch on":"switch",n)}</div>`;return`<article class="panel config">${Xd("Параметры","Настройки")}<div class="scroll">
    ${t("Графика","quality",[["auto","Авто"],["eco","Эко"],["normal","Норма"],["high","Высокая"]])}
    ${t("Камера","zoom",[["close","Ближе"],["mid","Средняя"],["far","Дальше"]])}
    ${t("Кнопки","size",[["small","Малые"],["mid","Обычные"],["large","Большие"]])}
    ${e("Звук","mute",!0)}${e("Музыка","music")}${e("Вибрация","vibrate")}${e("Тряска камеры","shake")}${e("Числа урона","numbers")}
    ${document.fullscreenEnabled?Ge("full",te(document.fullscreenElement?"shrink":"expand")+(document.fullscreenElement?"Свернуть":"На весь экран"),"minor"):""}
  </div></article>`}function $d(){let s=(t,e,n)=>'<div class="hint">'+te(t)+"<div><b>"+e+"</b><p>"+n+"</p></div></div>";return`<article class="panel help">${Xd("Приказ № 7","Удержи рубеж")}
    <div class="scroll hints">
    ${s("move","Движение","Веди левый стик. В окопах получаешь на 22% меньше урона.")}
    ${s("cross","Стрельба","Нажми или держи правый стик для автонаводки. Потяни его, чтобы целиться вручную.")}
    ${s("jump","Прыжок","Кнопка над левым стиком. Перепрыгивай мешки, ежи и удары по земле.")}
    ${s("gun","Оружие","Подбери золотой автомат и выбери усиление или новую форму. Усиления сохраняются при смене формы.")}
    ${s("bio","Биомасса","Собирай зелёные останки, даже если врага убил союзник. Полная шкала даёт ещё один выбор.")}
    ${s("health","Выживание","Аптечки и передышки лечат. Каждая пятая волна приводит Владыку. Продержись как можно дольше.")}
    <p class="key-guide">На компьютере — WASD, пробел и мышь. F — автоогонь, Esc — пауза.</p>
    </div>
  </article>`}function Zd(s){let t=fr(s.player),e=n=>n.toLocaleString("ru-RU",{maximumFractionDigits:1});return`<article class="panel compact"><div class="eyebrow">ВОЛНА ${Pn(s.wave)} &nbsp; / &nbsp; ${Wd(s.time)}</div><h2>Пауза</h2>
    <div class="pause-stats">${te("gun")}${ye[s.player.form].name} · Ур. ${s.level}</div>
    <div class="combat-data"><span>Урон <b>${e(t.damage)}</b></span><span>Темп <b>${e(t.rate)}/с</b></span><span>Радиус <b>${e(t.range)} м</b></span></div>
    ${vl("resume","Продолжить")}
    <div class="compact-links">${Ge("settings",te("gear")+"Настройки","minor")}${Ge("help",te("book")+"Как играть","minor")}</div>
    ${Ge("home",te("save")+"Сохранить и выйти","minor")}
  </article>`}function Jd(){return`<article class="panel compact"><h2>Новый бой?</h2><p>Текущая попытка завершится. Рекорд и досье сохранятся.</p>${vl("start","В бой")}${Ge("back","Отмена","minor")}</article>`}function Kd(s,t,e){let n=(i,r)=>"<div><strong>"+r+"</strong><small>"+i+"</small></div>";return`<article class="panel compact over">
    <div class="eyebrow">${e?"Новый рекорд":"Рекорд · "+oa(t)}</div><h2>Рубеж пал</h2>
    <div class="score-total">${oa(s.score)} <span>очков</span></div>
    <div class="stats">${n("Волна",s.wave)}${n("Убито",s.kills)}${n("Время",Wd(s.time))}${n("Серия",s.peak)}</div>
    ${vl("start","Ещё бой","restart")}${Ge("home","В меню","minor")}
  </article>`}function la(s){let t=s.offering.map((e,n)=>{let i=ye[e.key],r=Bn[e.key],a=e.form?"Эволюция":Ph[e.grade],o=e.form?'<img draggable="false" alt="" src="'+(window.LOCAL_ASSETS?.["img/"+e.key+".webp"]||"img/"+e.key+".webp")+'">':te(r.icon),l=e.form?i.info:"+"+String(e.bonus).replace(".",",")+r.unit+" "+r.stat,c=e.form?"С волны "+i.wave:"Усиление",u=`<span class="card-label">${te(e.form?"dna":"star")}${a}</span>
    <span class="graphic">${o}</span><span class="card-text"><strong>${e.form?i.name:r.name}</strong><span>${l}</span></span>
    <span class="card-foot">${c}${te("next")}</span>`;return Ge("pick/"+n,u,"choice "+(e.form?"evolution":"modification")).replace("<button",'<button style="--accent:'+(e.form?i.color:Ih[e.grade])+'"')}).join("");return`<article class="upgrade"><div class="upgrade-head"><div class="eyebrow">${s.source} &nbsp; / &nbsp; Ур. ${Pn(s.level+1)}</div><h2>Что поглотить?</h2></div><div class="choices">${t}</div>
    <div class="options"><span>${te("gun")}${ye[s.player.form].name}</span>${s.rerolls?Ge("roll",te("restart")+"Обновить · "+s.rerolls,"minor"):"<span>Замена использована</span>"}</div>
  </article>`}var ls=["hero",...dr,...Object.keys(Zn)],u1={beetle:"Идёт по земле и режет жвалами. Двигайся вбок, когда он разводит челюсти.",skitter:"Меньше и быстрее жнеца. Прорывается в тыл и атакует стаей.",wing:"Перелетает через заграждения и атакует даже самолёты. Уклоняйся от фиолетовых сгустков.",demon:"Рывком сокращает дистанцию. Отойди до удара когтями.",spitter:"Извергает едкую кислоту с дальней дистанции. Смотри за зелёными снарядами.",horror:"Парит над землёй. Поднимает щупальца перед ударом по площади.",titan:"Тяжёлый демон. Бьёт по земле обеими лапами. Перепрыгни удар или покинь круг.",boss:"Выходит из разлома на каждой пятой волне. Бьёт по площади и выпускает кольцо снарядов."};function jd(s,t){let e=ls.indexOf(s),n=ye[s],i=Zn[s],r=n?"Арсенал":i?"Бестиарий":"Боец",a=n?n.name:i?i.name:"Стрелок",o=n?"Урон "+n.damage+" · "+n.rate.toLocaleString("ru-RU")+" выстр./с · "+n.range.toLocaleString("ru-RU")+" м":i?"Базовое здоровье "+i.hp+" · Урон "+i.damage:"Красная армия · 1944 год",l=n?n.info:i?u1[s]:"Красноармеец Громов нашёл в окопе автомат. Когда он потянулся к затвору, на ствольной коробке открылся глаз. С тех пор они сражаются вместе.",c=(u,h,d)=>Ge("jumpTo/"+u,h,d?"selected":"");return`<div id="dragModel"></div><div class="archive-head">${Oi("home","back","В меню")}
    <div class="segments">${c("hero","Боец",s==="hero")}${c("rifle","Арсенал",n)}${c("beetle","Бестиарий",i)}</div></div>
    <div class="archive-info"><div class="eyebrow">${r} &nbsp; / &nbsp; ${Pn(e+1)} – ${Pn(ls.length)}</div>
    <h2>${a}</h2><p>${l}</p><div class="data">${o}</div>
    ${n?'<div class="found">'+te(t.includes(s)?"star":"eye")+(t.includes(s)?"Испытано в бою":"Доступно с волны "+n.wave)+"</div>":""}
    <div class="pager">${Oi("previous","prev","Предыдущая модель")}${Oi("next","next","Следующая модель")}</div></div>
    <div class="drag-note">${te("rotate")}Вращай модель</div>`}var Ln=(s,t)=>{let e=ge(s);t=String(t),e.textContent!==t&&(e.textContent=t)};function rh(s,t){ge(s).style.transform="scaleX("+ve(t,0,1).toFixed(3)+")"}var yl=class{constructor(t,e){this.v=t,this.settings=e,this.ctx=ge("markers").getContext("2d"),this.resize(),this.reset()}reset(){this.points=[],this.damaged=0,this.hintTime=0,this.fired=!1,this.stepped=!1,this.guided=!1,ge("alert").className="",ge("wound").style.opacity=0}size(){return this.v.w>this.v.h?ve(this.v.h*.021,11,20):ve(this.v.w*.031,11,20)}resize(){let t=this.ctx.canvas,e=this.v.w,n=this.v.h,i=Math.min(1.6,window.devicePixelRatio||1,Math.sqrt(17e5/(e*n)));t.width=Math.ceil(e*i),t.height=Math.ceil(n*i),this.ctx.setTransform(i,0,0,i,0,0)}event(t){if(t.t==="number"&&(this.settings.numbers||t.heal)){let e=this.points;e.length>=26&&e.shift();let n=e.find(i=>i.life>.482&&i.heal===t.heal&&Re(i.x-t.x,i.z-t.z)<.58);if(n){n.amount+=t.amount,n.crit||(n.crit=t.crit);return}e.push({...t,dx:Math.random()*20-10,life:.623})}t.t==="hurt"&&(this.damaged=.367),t.t==="notice"&&this.say(t.text,t.k),t.t==="clear"&&this.say("Волна "+Pn(t.n)+" отбита","evolve"),t.t==="wave"&&!t.boss&&this.say("Волна "+Pn(t.n)),t.t==="fire"&&(this.fired=!0)}say(t,e=""){let n=ge("alert");n.className="",n.textContent=t,n.offsetWidth,n.className=e+" visible"}sync(t,e){let n=t.player;Ln("currentHp",Math.ceil(n.hp)),Ln("maxHp","/ "+n.maxHp),Ln("amount",t.xp+"/"+t.need),rh("hpBar",n.hp/n.maxHp),rh("bioBar",t.xp/t.need),Ln("gunName",ye[n.form].short||ye[n.form].name),Ln("gunLevel","Ур. "+Pn(t.level)),Ln("wave","ВОЛНА "+Pn(t.wave)),Ln("waveInfo",t.phase==="rest"?"Отдых · "+Math.ceil(t.rest)+" с":"Врагов "+(t.total-t.spawned+t.foes.length)),rh("waveBar",t.phase==="rest"?t.rest/5:(t.spawned-t.foes.length)/t.total),Ln("pts",oa(t.score)),Ln("kills",t.kills),Ln("combo",t.combo>=3?"×"+t.combo:"");let i=t.foes.find(a=>a.kind==="boss");ge("bossBar").hidden=!i,i&&(ge("bossBar").querySelector("i").style.transform="scaleX("+i.hp/i.maxHp+")"),ge("jump").style.setProperty("--cd",Math.ceil(100*n.jumpCD/1.12)+"%"),this.damaged=Math.max(0,this.damaged-e),ge("wound").style.opacity=String(Math.max(this.damaged*2.46,n.hp/n.maxHp<.25?.23+.16*Math.sin(t.time*5):0)),n.motion>.1&&(this.stepped=!0),this.hintTime+=e;let r="";if(t.wave===1&&!this.guided){let a=matchMedia("(pointer:coarse)").matches;!this.fired&&this.hintTime<5.4?r=a?"Зажми правый стик для автоогня":"Удерживай F или стреляй мышью":this.hintTime<10&&t.level===1?r=a?"Подойди к золотому оружию левым стиком":"Подойди к золотому оружию · WASD":t.level>1&&this.hintTime<15&&(r="Собирай зелёные останки для усиления")}Ln("tips",r)}draw(t,e,n){let i=this.ctx,r=this.v,a=r.w,o=r.h,l=t.player,c=this.size();i.clearRect(0,0,a,o);let u=(h,d,f=!1)=>{let[g,x]=r.project(h.x,Pt(h.x,h.z)+d,h.z),m=l.target===h.id,p=ve(h.r*1.72,.91,2.37)*c;if(f&&(i.beginPath(),i.moveTo(g-c*.326,x-c*.27),i.lineTo(g,x),i.lineTo(g+c*.326,x-c*.27),i.lineWidth=c*.295,i.strokeStyle="#22201faf",i.stroke(),i.lineWidth=c*.146,i.strokeStyle="#9dedff",i.stroke()),h.hp<h.maxHp&&h.kind!=="boss"&&(!f||h.hp/h.maxHp<.75)){let y=g-p,v=Math.max(2,c*.17);i.fillStyle="#1d1b19dc",i.fillRect(y-1,x+2,p*2+2,v+2),i.fillStyle=f?"#84dbea":h.elite?"#ffad2b":"#ff4624",i.fillRect(y,x+3,p*2*(h.hp/h.maxHp),v)}if(m){let[y,v]=r.project(h.x,Pt(h.x,h.z)+h.h+h.r,h.z),_=c*(h.r*1.74+.67);for(let T=0;T<4;T++){let E=T*Math.PI/2+Math.PI/4;i.beginPath(),i.arc(y,v,_,E-.29,E+.29),i.lineWidth=3.6,i.strokeStyle="#301c11af",i.stroke(),i.lineWidth=1.82,i.strokeStyle="#ffefb7",i.stroke()}}};if(n?.manual&&l.trigger){let h=Math.sin(l.a),d=Math.cos(l.a),f=ye[l.form].range*(1+l.stats.range*.01),[g,x]=r.project(l.x,Pt(l.x,l.z)+l.h+.98,l.z),[m,p]=r.project(l.x+f*h,Pt(l.x,l.z)+l.h+.98,l.z+f*d);i.beginPath(),i.moveTo(g+.07*(m-g),x+.07*(p-x)),i.lineTo(m,p),i.setLineDash([4,6]),i.strokeStyle="#ffefb69a",i.lineWidth=1.72,i.stroke(),i.setLineDash([])}for(let h of t.allies)r.near(h.x,h.z)&&u(h,h.h+(h.kind==="tank"?2.953:h.kind==="plane"?1.064:2.488),!0);for(let h of t.foes){let d=h.fly?h.h+1.072:h.r*(h.kind==="demon"||h.kind==="titan"||h.kind==="boss"?4.884:2.59);if(r.near(h.x,h.z)&&h.age>.08&&u(h,d),t.total-t.spawned+t.foes.length<=3||h.kind==="boss"){let[f,g]=r.project(h.x,Pt(h.x,h.z)+h.h+.8,h.z);if(f>0&&f<a&&g>0&&g<o)continue;let x=Math.atan2(g-o/2,f-a/2),m=Math.min((a/2-19)/Math.abs(Math.cos(x)),(o/2-20)/Math.abs(Math.sin(x)));i.save(),i.translate(a/2+m*Math.cos(x),o/2+m*Math.sin(x)),i.rotate(x),i.beginPath(),i.moveTo(9,0),i.lineTo(-6,-7),i.lineTo(-6,7),i.closePath(),i.fillStyle="#ff5527",i.fill(),i.strokeStyle="#421209",i.lineWidth=1.33,i.stroke(),i.restore()}}for(let h of t.strikes){let[d,f]=r.project(h.x,Pt(h.x,h.z)+.1,h.z),g=Math.max(1,r.project(h.x+h.r,Pt(h.x,h.z)+.1,h.z)[0]-d);i.beginPath(),i.ellipse(d,f,g,g*.8,0,0,qt),i.lineWidth=2,i.strokeStyle="#ff442b",i.stroke(),i.fillStyle="#fc42172b",i.fill()}i.textAlign="center";for(let h=this.points.length-1;h>=0;h--){let d=this.points[h],f=d.life/.623;if((d.life-=e)<=0){this.points.splice(h,1);continue}let[g,x]=r.project(d.x,Pt(d.x,d.z)+(d.h||0)+1.73,d.z);g+=d.dx,x-=(1-f)*c*2.64,i.font="700 "+Math.round(c*(d.crit?1.496:1.135))+"px Os,sans-serif",i.globalAlpha=Math.min(1,3*f),i.fillStyle=d.heal?"#b1ff5d":d.crit?"#ffd442":"#fff2db",i.strokeStyle="#251716cd",i.lineWidth=2.97;let m=(d.heal?"+":"")+d.amount;i.strokeText(m,g,x),i.fillText(m,g,x)}i.globalAlpha=1}};var oh="eto-konec-v1-";function ph(s,t){try{return JSON.parse(localStorage.getItem(oh+s))??t}catch{return t}}function ha(s,t){try{return t===null?localStorage.removeItem(oh+s):localStorage.setItem(oh+s,JSON.stringify(t)),!0}catch{return!1}}var Ne={quality:"auto",zoom:"mid",size:"mid",mute:!1,music:!0,shake:!0,vibrate:!0,numbers:!0,...ph("settings",{})};["eco","normal","high","auto"].includes(Ne.quality)||(Ne.quality="auto");var tn=ph("best",{score:0,wave:0,forms:["rifle"]}),_n=ph("run",null);_n&&(!_n.player||!_n.player.form||!_n.foes||!_n.loot||_n.phase==="dead")&&(_n=null);var vn=new _l(Ne),We=null,ae=null,fi=null,Fe="home",xe="",ca="idle",lh=0,mh="hero",bl=0,cs=null,Ml=0,ir=0,er=0,gh=0,Sl=!1,ch=null,Qd=!1,ui=ge("front"),wl=ge("game"),Dn=ge("modal"),nr=ge("loading"),rr=ge("world"),hs=()=>performance.now(),Me=(s,t)=>s.hidden=!t;function xh(){document.body.dataset.size=Ne.size;for(let t of document.querySelectorAll('[data-action="full"]')){let e=!!document.fullscreenElement,n=e?"Свернуть":"На весь экран";t.innerHTML=te(e?"shrink":"expand")+(t.classList.contains("minor")?n:""),t.title=t.ariaLabel=n}let s=document.querySelector('[data-action="audio"]');s&&(s.innerHTML=te(Ne.mute?"mute":"sound"),s.title=s.ariaLabel=Ne.mute?"Включить звук":"Выключить звук"),vn.sync()}Gd();wl.innerHTML=Yd();var us=new xl(()=>Fe==="battle"&&!xe,()=>{let s=ae.s.player;return We.project(s.x,Pt(s.x,s.z)+.98+s.h,s.z)},()=>vn.unlock());function d1(){nr.innerHTML='<div class="panel compact"><h2>Нет WebGL 2</h2><p>Открой игру в свежем Chrome с аппаратным ускорением.</p><button class="minor" data-action="reload">Повторить</button><button class="minor" data-action="home">В меню</button></div>',Me(nr,!0)}function tf(){if(We)return!0;try{return We=new gl(rr,Ne),fi=new yl(We,Ne),!0}catch(s){return console.error(s),d1(),!1}}function qn(){if(!ae||Fe!=="battle"||ae.s.phase==="dead")return;let s=ae.s;!ha("run",s)&&!Qd&&(Qd=!0,fi.say("Сохранение недоступно","danger")),_n=s,gh=s.time}function ef(){if(!ae)return;let s=tn.forms.length;tn.forms=[...new Set([...tn.forms,...ae.s.forms])],tn.forms.length>s&&ha("best",tn)}function _h(){if(lh++,us.clear(),ca="idle",Fe="home",xe="",Sl=!1,Me(ui,!0),Me(wl,!1),Me(Dn,!1),Me(nr,!1),Me(rr,!1),Me(ge("markers"),!1),ge("wound").style.opacity=0,vn.play(!1),ui.className="",ui.innerHTML=qd(tn,_n,Ne),!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let s=0;s<38;s++){let t=document.createElement("i");t.style.cssText="left:"+Math.random()*100+"%;top:"+(48+Math.random()*54)+"%;--s:"+(1+Math.random()*1.95)+"px;--d:-"+Math.random()*7+"s;--t:"+(3+Math.random()*4)+"s",ge("embers").append(t)}xh()}function di(s,t){us.clear(),xe=s,Dn.innerHTML=t,Me(Dn,!0),vn.play(!1),document.activeElement?.blur()}function nf(){if(Fe==="battle"){if(ae.s.phase==="dead")return;if(ae.s.offering){di("upgrade",la(ae.s));return}xe==="pause"?vh():ds()}else xe="",Me(Dn,!1)}function ds(){Fe!=="battle"||ae.s.phase==="dead"||ae.s.offering||(qn(),di("pause",Zd(ae.s)))}function vh(){!ae||ae.s.phase==="dead"||ae.s.offering||(Me(Dn,!1),xe="",vn.play(!0),us.clear(),ir=hs(),er=0,sr())}var f1=()=>new Promise(s=>requestAnimationFrame(()=>requestAnimationFrame(s)));async function hh(s=!1){if(ca==="loading")return;ca="loading";let t=++lh;if(Me(nr,!0),nr.innerHTML='<div class="loading-mark">★</div><span>НА ПЕРЕДОВУЮ</span>',await f1(),t!==lh)return;if(!tf()){ca="idle";return}let e=new xa(s?_n:null);ae=e,Fe="battle",xe="",Me(Dn,!1),Me(ui,!1),Me(wl,!0),Me(rr,!0),Me(ge("markers"),!0),us.clear(),fi.reset(),We.resize(),fi.resize(),We.start(e.s),vn.play(!0),ir=hs(),er=0,gh=e.s.time,ca="ready",qn(),rf(0,0),e.s.offering&&di("upgrade",la(e.s)),Me(nr,!1),document.hidden&&ds(),sr()}function sf(){for(let s of ae.fx)We.fx.event(s),vn.event(s),fi.event(s);ae.fx.length=0}function p1(){let s=ae.s;ef();let t=s.score>tn.score;tn.score=Math.max(tn.score,s.score),tn.wave=Math.max(tn.wave,s.wave),ha("best",tn),ha("run",null),_n=null,di("dead",Kd(s,tn.score,t))}function rf(s,t){let e=ae.s;for(er+=s;er>=_a;)if(ae.step(_a,us.sample()),er-=_a,e.offering||e.phase==="dead"){er=0;break}sf(),We.render(e,s),fi.sync(e,s),fi.draw(e,s,us.i),e.phase==="dead"?p1():e.offering?(qn(),di("upgrade",la(e)),Sl=!0,setTimeout(()=>{Sl=!1},165)):e.time-gh>3.8&&qn(),xe||We.measure(t)}function sr(){ch===null&&!document.hidden&&(ch=requestAnimationFrame(m1))}function m1(s){ch=null;let t=Math.max(0,(s-ir)*.001),e=Math.min(.117,t);ir=s,!document.hidden&&(Fe==="archive"?(!cs&&s-Ml>1700&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(bl+=e*.199),We.showcase(mh,s*.001,bl),sr()):Fe==="battle"&&!xe&&(rf(e,t),xe||sr()))}function uh(){if(Fe!=="archive")return;let s=ui.querySelector(".archive-head"),t=ui.querySelector(".archive-info");We.galleryRect={top:s.getBoundingClientRect().bottom+9,bottom:t.getBoundingClientRect().top-6}}function dh(s="hero"){if(!tf())return;mh=s,Ml=hs(),bl=0,cs=null,Fe="archive",xe="",Me(ui,!0),Me(rr,!0),Me(Dn,!1),Me(wl,!1),Me(ge("markers"),!1),ui.className="archive",ui.innerHTML=jd(s,tn.forms);let t=ge("dragModel");t.addEventListener("pointerdown",n=>{t.setPointerCapture(n.pointerId),cs=n.clientX}),t.addEventListener("pointermove",n=>{cs!=null&&(bl+=(n.clientX-cs)*.014,cs=n.clientX,Ml=hs())});let e=()=>{cs=null,Ml=hs()};t.addEventListener("pointerup",e),t.addEventListener("lostpointercapture",e),uh(),document.fonts.ready.then(uh),ir=hs(),sr()}function fh(s){dh(ls[(ls.indexOf(mh)+s+ls.length)%ls.length])}function Tl(){We&&(We.resize(),fi.resize(),uh(),Fe==="battle"&&xe&&(We.render(ae.s,0),fi.draw(ae.s,0,null)),xh())}function ah(s,t=!1){ha("settings",Ne),We&&t&&We.resetQuality(),xe==="settings"&&(di("settings",sh(Ne)),Dn.querySelector(".scroll").scrollTop=s),xh(),t&&Tl()}function af(s){xe!=="upgrade"||Sl||ae.choose(+s)&&(ef(),qn(),sf(),vh())}document.addEventListener("click",s=>{let t=s.target.closest("button[data-action]");if(!t||t.closest("[hidden]"))return;let[e,n,i]=t.dataset.action.split("/");switch(e!=="pick"&&e!=="audio"&&vn.click(),e){case"start":hh();break;case"continue":hh(!0);break;case"new":di("new",Jd());break;case"settings":di(e,sh(Ne));break;case"help":di(e,$d());break;case"back":nf();break;case"home":qn(),_h();break;case"pause":ds();break;case"resume":vh();break;case"archive":dh();break;case"jumpTo":dh(n);break;case"next":fh(1);break;case"previous":fh(-1);break;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{t.title="Открой в отдельной вкладке"});break;case"audio":Ne.mute=!Ne.mute,vn.click(),ah();break;case"set":Ne[n]=i,ah(Dn.querySelector(".scroll")?.scrollTop||0,n==="zoom"||n==="quality");break;case"toggle":Ne[n]=!Ne[n],vn.unlock(),ah(Dn.querySelector(".scroll")?.scrollTop||0);break;case"roll":ae.reroll()&&(Dn.innerHTML=la(ae.s),qn());break;case"pick":af(n);break;case"reload":location.reload();break}});document.addEventListener("keydown",s=>{if(!s.repeat)if(s.code==="Escape"||s.code==="KeyP"){if(xe==="upgrade")return;xe==="dead"||Fe==="archive"?_h():xe?nf():ds()}else xe==="upgrade"&&/^Digit[123]$/.test(s.code)?af(Number(s.key)-1):Fe==="archive"&&["ArrowRight","ArrowLeft"].includes(s.code)?fh(s.code==="ArrowLeft"?-1:1):s.code==="Enter"&&Fe==="home"&&!xe&&s.target===document.body&&(vn.click(),hh(!!_n))});window.addEventListener("resize",Tl);document.addEventListener("fullscreenchange",Tl);window.addEventListener("pagehide",qn);window.addEventListener("blur",()=>{us.clear(),!xe&&Fe==="battle"&&ds()});document.addEventListener("visibilitychange",()=>{document.hidden?(qn(),xe||ds(),vn.sync()):(ir=hs(),(Fe==="archive"||Fe==="battle"&&!xe)&&sr())});rr.addEventListener("webglcontextlost",s=>{s.preventDefault(),qn(),xe||ds()});rr.addEventListener("webglcontextrestored",Tl);"serviceWorker"in navigator&&location.protocol!=="file:"&&!window.LOCAL_ASSETS&&window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}));_h();})();
