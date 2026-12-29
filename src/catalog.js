export const weapons={
  rifle: {name:'Живой автомат',short:'Автомат',wave:1,color:'#ffc857',damage:17,rate:7.2,range:15,info:'Точная стрельба без перезарядки. С каждым пятым выстрелом пуля пробивает строй.'},
  triple:{name:'Трезубец',wave:1,color:'#ffbd49',damage:14,rate:5.1,range:13,info:'Три ствола бьют веером. В упор все три пули попадают в одну цель.'},
  bite: {name:'Кусака',wave:1,color:'#e6ff59',damage:24,rate:5.3,range:12.5,info:'Костяные пули. Вблизи челюсти рвут целую группу и лечат бойца.'},
  flame: {name:'Огнемёт',wave:2,color:'#ff682d',damage:14,rate:10,range:7.5,info:'Конус огня поджигает всех перед тобой. Враги продолжают гореть 2,5 с.'},
  laser: {name:'Лазерный автомат',short:'Лазер',wave:2,color:'#53fcf4',damage:17,rate:11,range:17,info:'Быстрые световые импульсы. Каждый прошивает до трёх целей.'},
  beam: {name:'Излучатель',wave:3,color:'#8affda',damage:12,rate:14,range:18,info:'Сплошной луч пронзает строй. До ×2,2 урона, если не отпускать огонь.'},
  cannon:{name:'Лазерная пушка',short:'Лаз. пушка',wave:3,color:'#54aeff',damage:172,rate:1.2,range:18,info:'Тяжёлое ядро взрывается при попадании. Бьёт по всей группе в радиусе 3,8 м.'},
  arc:{name:'Громовой угорь',short:'Угорь',wave:4,color:'#bd9bff',damage:75,rate:3,range:14,info:'Разряд перескакивает между пятью противниками. Оглушает на мгновение.'},
  hive:{name:'Матка',wave:5,color:'#e1ff65',damage:48,rate:3.2,range:14,info:'Два роя живых осколков сами ищут добычу. Укусом питают симбионта.'},
  rift:{name:'Сингулярность',short:'Разлом',wave:7,color:'#ff68b9',damage:129,rate:1.35,range:18,info:'Разрывы стягивают врагов и наносят повторный урон. Удар действует и в воздухе.'}
};
export const order=Object.keys(weapons);
export const foes={
  beetle:{name:'Жнец',hp:42,speed:2.9,damage:9,r:.45,reach:.37,cd:1.18,color:0xcc3921},
  skitter:{name:'Бегун',hp:30,speed:4.75,damage:7,r:.34,reach:.29,cd:.95,color:0xf4932a},
  wing:{name:'Ночная тень',hp:49,speed:3.65,damage:8,r:.45,reach:6.3,cd:2.8,fly:2.3,color:0xe750a7},
  demon:{name:'Рогач',hp:128,speed:2.32,damage:16,r:.64,reach:.8,cd:1.65,color:0xfb5a21},
  spitter:{name:'Плевун',hp:94,speed:2.05,damage:13,r:.56,reach:8,cd:2.5,color:0xa3ce3c},
  horror:{name:'Ловчий',hp:182,speed:2.64,damage:17,r:.7,reach:3.3,cd:2.3,fly:2.75,color:0x925afe},
  titan:{name:'Костолом',hp:351,speed:1.85,damage:23,r:.92,reach:2,cd:2.1,color:0xf73629},
  boss:{name:'Владыка разлома',hp:1450,speed:2.25,damage:28,r:1.36,reach:3.45,cd:2.7,color:0xff3a12}
};
export const boosts={
  force:{name:'Костяные шипы',icon:'bolt',n:16,stat:'к урону',unit:'%'},
  speed:{name:'Второе сердце',icon:'fast',n:12,stat:'к темпу стрельбы',cap:5,unit:'%'},
  range:{name:'Зрачок',icon:'eye',n:14,stat:'к дальности',unit:'%',cap:4},
  crit:{name:'Кровавая метка',icon:'cross',n:9,stat:'к шансу двойного урона',unit:'%',cap:5},
  shell:{name:'Панцирь',icon:'shield',n:5,stat:'к защите от ударов',unit:'%',cap:4},
  hp:{name:'Живые бинты',icon:'heart',n:21,stat:'к запасу здоровья и лечение',unit:'',cap:5},
  pull:{name:'Щупальца',icon:'magnet',n:1.4,stat:'к радиусу сбора останков',unit:' м',cap:4},
  rush:{name:'Стальные жилы',icon:'step',n:9,stat:'к скорости бега',unit:'%',cap:4},
  heal:{name:'Голод',icon:'drop',n:1,stat:'здоровья за убийство',unit:'',cap:2,wave:2},
  splash:{name:'Споровый взрыв',icon:'burst',n:9,stat:'урона вокруг жертвы при убийстве',unit:'%',cap:3,wave:3}
};
export const tones=['#f3d8ac','#71e5d9','#ffc54e','#ff8050'];
export const grades=['Обычное','Редкое','Ценное','Легендарное'];
export function calculate(p){
  const w=weapons[p.form],b=p.stats;
  return {rate:w.rate*(1+b.speed*.01),damage:w.damage*(1+b.force*.01),range:w.range*(1+b.range*.01),crit:Math.min(.95,.05+b.crit*.01)};
}
export function pickOffers(g,grade,rng){
  let p=g.player,others=order.filter(k=>k!==p.form&&weapons[k].wave<=g.wave);
  let pool=Object.keys(boosts).filter(k=>(!boosts[k].cap||p.levels[k]<boosts[k].cap)&&(boosts[k].wave||1)<=g.wave);
  const take=arr=>arr.splice(Math.floor(rng()*arr.length),1)[0],cards=[];
  const evolutions=g.level===1 || (grade>=2 && rng()<.5)||g.firstOfWave?2:1;
  while(others.length && cards.length<evolutions) {
    let fresh=others.filter(k=>weapons[k].wave===g.wave && !g.forms.includes(k));
    let key=fresh.length?take(fresh):take(others);
    others=others.filter(k=>k!==key);
    cards.push({key,grade,form:true});
  }
  while(cards.length<3) {
    if(!pool.length){cards.push({key:take(others),grade,form:true});continue}
    let key=take(pool);
    if(p.hp<p.maxHp*.38&&!cards.some(c=>c.key==='hp')&&pool.includes('hp')) {
      key='hp';pool.splice(pool.indexOf('hp'),1);
    }
    const base=boosts[key].n;
    const bonus=key==='pull'?Math.round(base*(1+.36*grade)*10)/10:Math.round(base*(1+.38*grade));
    cards.push({key,grade,bonus});
  }
  return cards;
}
