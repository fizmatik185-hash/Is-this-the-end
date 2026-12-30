import {unlockWave} from './front.js';
import {reaction,recipes} from './reactions.js';
export const weapons={
  rifle: {name:'Живой автомат',short:'Автомат',wave:1,color:'#ffc857',damage:17,rate:7.2,range:15,info:'Точная стрельба без перезарядки. С каждым пятым выстрелом пуля пробивает строй.'},
  triple:{name:'Трезубец',wave:1,color:'#ffbd49',damage:14,rate:5.1,range:13,info:'Три ствола бьют веером. В упор все три пули попадают в одну цель.'},
  bite: {name:'Кусака',wave:1,color:'#e6ff59',damage:24,rate:5.3,range:12.5,info:'Костяные пули. Вблизи челюсти рвут целую группу и лечат бойца.'},
  saw: {name:'Косторез',wave:1,color:'#ffe6a5',damage:47,rate:1.87,range:11,info:'Пила режет строй насквозь и бьёт снова, возвращаясь к тебе.'},
  flame: {name:'Огнемёт',wave:2,color:'#ff682d',damage:14,rate:10,range:7.5,info:'Конус огня поджигает всех перед тобой. Враги продолжают гореть 2,5 с.'},
  laser: {name:'Лазерный автомат',short:'Лазер',wave:2,color:'#53fcf4',damage:17,rate:11,range:17,info:'Быстрые световые импульсы. Каждый прошивает до трёх целей.'},
  frost:{name:'Ледобой',wave:2,color:'#93ddff',damage:29,rate:5.55,range:15,info:'Шипы замедляют врагов. Каждое третье попадание замораживает цель.'},
  beam: {name:'Излучатель',wave:3,color:'#8affda',damage:12,rate:14,range:18,info:'Сплошной луч пронзает строй. До ×2,2 урона, если не отпускать огонь.'},
  cannon:{name:'Лазерная пушка',short:'Лаз. пушка',wave:3,color:'#54aeff',damage:172,rate:1.2,range:18,info:'Тяжёлое ядро взрывается при попадании. Бьёт по всей группе в радиусе 3,8 м.'},
  harpoon:{name:'Гарпун',wave:3,color:'#ffa473',damage:74,rate:2.61,range:14,info:'Пробивает панцирь и притягивает добычу прямо к стволу. Боссов удержать нельзя.'},
  arc:{name:'Громовой угорь',short:'Угорь',wave:4,color:'#bd9bff',damage:75,rate:3,range:14,info:'Разряд перескакивает между пятью противниками. Оглушает на мгновение.'},
  bile:{name:'Желчник',wave:4,color:'#81f45a',damage:48,rate:2.07,range:14,info:'Едкий сгусток оставляет лужу на три секунды. Кислота разъедает броню.'},
  hive:{name:'Матка',wave:5,color:'#e1ff65',damage:48,rate:3.2,range:14,info:'Два роя живых осколков сами ищут добычу. Укусом питают симбионта.'},
  mortar:{name:'Костяной дождь',short:'Миномёт',wave:5,color:'#ff9a53',damage:108,rate:1.77,range:19,info:'Сбрасывает на цель три шипа сверху. Поражает врагов за укрытиями.'},
  watch:{name:'Часовой',wave:6,color:'#f497ff',damage:33,rate:5.72,range:16,info:'Стреляет импульсами. Второй глаз кружит вокруг бойца и сам прикрывает фланг.'},
  rift:{name:'Сингулярность',short:'Разлом',wave:7,color:'#ff68b9',damage:129,rate:1.35,range:18,info:'Разрывы стягивают врагов и наносят повторный урон. Удар действует и в воздухе.'}
};
export const order=Object.keys(weapons);
export const foes={
  stalker:{name:'Листорез',hp:67,speed:3.45,damage:12,r:.5,reach:4.5,cd:2.2,color:0xb3de44},
  spore:{name:'Споровик',hp:105,speed:2.12,damage:10,r:.59,reach:8.5,cd:3.1,color:0xdf7d53},
  vine:{name:'Удавка',hp:122,speed:1.8,damage:8,r:.67,reach:7,cd:3.8,color:0xb4ff73},
  burrow:{name:'Подлёдник',hp:105,speed:3.67,damage:14,r:.57,reach:4.2,cd:2.64,color:0x68ecff},
  kite:{name:'Игольник',hp:88,speed:3.25,damage:10,r:.55,reach:8.4,cd:2.5,fly:2.42,color:0x7dc9ff},
  ram:{name:'Бронелоб',hp:215,speed:2.08,damage:18,r:.8,reach:6.8,cd:3.5,color:0xa594eb},
  bastion:{name:'Осадник',hp:980,speed:2.23,damage:22,r:1.39,reach:9,cd:3.65,color:0xff6734},
  matron:{name:'Матка корней',hp:1090,speed:1.87,damage:19,r:1.29,reach:11,cd:3.53,color:0xc1f441},
  breaker:{name:'Ледокол',hp:1300,speed:2.36,damage:23,r:1.5,reach:12,cd:4.21,color:0x67efff},
  beetle:{name:'Жнец',hp:42,speed:2.9,damage:9,r:.45,reach:.37,cd:1.18,color:0xcc3921},
  skitter:{name:'Бегун',hp:30,speed:4.75,damage:7,r:.34,reach:.29,cd:.95,color:0xf4932a},
  wing:{name:'Ночная тень',hp:49,speed:3.65,damage:8,r:.45,reach:6.3,cd:2.8,fly:2.3,color:0xe750a7},
  demon:{name:'Рогач',hp:128,speed:2.32,damage:16,r:.64,reach:.8,cd:1.65,color:0xfb5a21},
  spitter:{name:'Плевун',hp:94,speed:2.05,damage:13,r:.56,reach:8,cd:2.5,color:0xa3ce3c},
  horror:{name:'Ловчий',hp:182,speed:2.64,damage:17,r:.7,reach:3.3,cd:2.3,fly:2.75,color:0x925afe},
  titan:{name:'Костолом',hp:351,speed:1.85,damage:23,r:.92,reach:2,cd:2.1,color:0xf73629},
  queen:{name:'Царица улья',hp:770,speed:2.08,damage:18,r:1.32,reach:2.87,cd:2.4,color:0xff8525},
  herald:{name:'Звонарь',hp:1120,speed:2.72,damage:21,r:1.1,reach:5.8,cd:3.7,fly:2.91,color:0x67eeea},
  ark:{name:'Ковчег',hp:1950,speed:2.57,damage:26,r:1.46,reach:4.86,fly:2.81,cd:3.52,color:0xff9450},
  boss:{name:'Владыка разлома',hp:1450,speed:2.25,damage:28,r:1.36,reach:3.45,cd:2.7,color:0xff3a12}
};
export const boosts={
  force:{name:'Костяные шипы',icon:'bolt',n:16,stat:'к урону',unit:'%'},
  speed:{name:'Второе сердце',icon:'fast',n:12,stat:'к темпу стрельбы',cap:5,unit:'%'},
  range:{name:'Зрачок',icon:'eye',n:14,stat:'к дальности',unit:'%',cap:4},
  crit:{name:'Кровавая метка',icon:'cross',n:9,stat:'к шансу двойного урона',unit:'%',cap:5},
  shell:{name:'Панцирь',icon:'shield',n:5,stat:'к защите от ударов',unit:'%',cap:4},
  hp:{name:'Живые бинты',icon:'heart',n:19,stat:'к запасу здоровья и лечение',unit:''},
  fusion:{name:'Нервный узел',icon:'dna',n:26,stat:'к урону дополнительных форм',unit:'%' },
  pull:{name:'Щупальца',icon:'magnet',n:1.4,stat:'к радиусу сбора останков',unit:' м',cap:4},
  rush:{name:'Стальные жилы',icon:'step',n:9,stat:'к скорости бега',unit:'%',cap:4},
  heal:{name:'Голод',icon:'drop',n:1,stat:'здоровья за убийство',unit:'',cap:1,wave:2},
  splash:{name:'Споровый взрыв',icon:'burst',n:5,stat:'урона вокруг жертвы при убийстве',unit:'%',cap:3,wave:3}
};
export const tones=['#f3d8ac','#71e5d9','#ffc54e','#ff8050'];
export const grades=['Обычное','Редкое','Ценное','Легендарное'];
export function rangeOf(k,p,forms){
  return (weapons[k].range+(k==='flame'&&forms.includes('laser')?3.67:0))*(1+p.stats.range*.01);
}
export function calculate(p,forms=[]){
  const w=weapons[p.form],b=p.stats,range=rangeOf(p.form,p,forms);
  // The player still aims the short-range barrel at foes far enough away
  // for the secondary shells and rays. A mortar can use a covered target.
  let aimRange=range;
  for(const k of forms){
    if(k===p.form||k==='watch'||k==='bite'||k==='triple')continue;
    aimRange=Math.max(aimRange,rangeOf(k,p,forms));
  }
  const indirect=p.form==='mortar'||forms.includes('mortar');
  return {rate:w.rate*(1+b.speed*.01),damage:w.damage*(1+b.force*.01),range,aimRange,indirect,crit:Math.min(.95,.05+b.crit*.01)};
}
// A player can direct the next mutation while still choosing real loot.
// Request the earlier component first. A target never bypasses its unlock.
export function wanted(s,pair=recipes[s.prefer]){
  if(!pair)return null;
  return [pair.a,pair.b].filter(k=>!s.forms.includes(k))
    .sort((a,b)=>weapons[a].wave-weapons[b].wave)[0]||null;
}
export function prioritize(s,id){
  if(s.range||s.phase==='dead'||s.offering||!Number.isInteger(id)||!wanted(s,recipes[id]||null))return false;
  s.prefer=s.prefer===id?null:id;
  return true;
}
export function pickOffers(g,grade,rng){
  const tier=unlockWave(g);
  let p=g.player,others=order.filter(k=>k!==p.form&&!g.forms.includes(k)&&weapons[k].wave<=tier);
  let pool=Object.keys(boosts).filter(k=>(k!=='fusion'||g.forms.length>=2||!others.length)&&(!boosts[k].cap||p.levels[k]<boosts[k].cap)&&(boosts[k].wave||1)<=tier);
  const take=arr=>arr.splice(Math.floor(rng()*arr.length),1)[0],cards=[];
  const evolutions=g.level===1 || (grade>=2 && rng()<.5)||g.firstOfWave?2:1;
  const goal=wanted(g);
  if(goal&&others.includes(goal)){
    others.splice(others.indexOf(goal),1);
    cards.push({key:goal,grade,form:true,goal:true});
  }
  while(others.length && cards.length<evolutions) {
    let fresh=others.filter(k=>weapons[k].wave===tier);
    let key=fresh.length?take(fresh):take(others);
    others=others.filter(k=>k!==key);
    cards.push({key,grade,form:true});
  }
  while(cards.length<3) {
    if(!pool.length){cards.push({key:take(others),grade,form:true});continue}
    const aid=pool.indexOf('hp');
    const key=p.hp<p.maxHp*.38&&aid>=0?pool.splice(aid,1)[0]:take(pool);
    // A high-level player still has three choices (power, grafts, health).
    // Each bandage after the first six gives less permanent health, with
    // the exact bonus displayed on the card before it is consumed.
    const base=boosts[key].n/(key==='hp'?1+Math.max(0,p.levels.hp-5)**1.36*.59:1);
    const bonus=key==='pull'?Math.round(base*(1+.36*grade)*10)/10:Math.max(1,Math.round(base*(1+.38*grade)));
    cards.push({key,grade,bonus});
  }
  return cards;
}
// Optional for one-handed sessions. This policy reads the same three
// rolled cards as a manual pick and never consumes an extra reroll.
export function ordinary(s){
  return !!s.offering&&!s.organ&&!s.offering.some(c=>c.form||c.rare);
}
export function autoIndex(s){
  if(!s.offering?.length)return -1;
  const p=s.player;
  const stat={heal:64,splash:62,shell:55,speed:53,pull:49,crit:52,range:46,rush:45,
    hp:p.hp<p.maxHp*.34?200:p.levels.hp<6?56:11,force:42,fusion:40};
  const rating=c=>c.rare?145:c.form?(c.goal?150:100)+(reaction(c.key,s.forms)?16:0)+weapons[c.key].wave:
    (stat[c.key]||20)/(c.key==='hp'?1:1+.18*p.levels[c.key]);
  let best=0;
  for(let i=1;i<s.offering.length;i++)if(rating(s.offering[i])>rating(s.offering[best]))best=i;
  return best;
}
