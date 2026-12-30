import {starterSkins} from './wardrobe.js';
export {skins} from './wardrobe.js';
// Campaign totals are monotone. An individual save carries its baseline and
// contribution, so a reload (including a crash between writes) never pays twice.
export const partners={
  medic:{name:'Зоя',job:'Санинструктор',icon:'health',color:'#86f5b4',desc:'Перевязывает раненых рядом. По приказу лечит отряд и поднимает бойцов.',skill:'Перевязка'},
  gunner:{name:'Грач',job:'Пулемётчик',icon:'gun',color:'#ffcd79',desc:'Бьёт очередями. По приказу 9 с поливает врагов огнём и сковывает их.',skill:'Подавление'},
  sapper:{name:'Крот',job:'Сапёр',icon:'burst',color:'#85deff',desc:'Оставляет мины. По приказу подрывает заряды под пятью целями.',skill:'Подрыв'}
};
export const anomalies={
  orbit:{name:'Венец пил',icon:'rotate',color:'#ffbc68',info:'Три костяные пилы кружат вокруг тебя. Подводи кольцо к врагам.'},
  echo:{name:'Двойник',icon:'eye',color:'#71f7f7',info:'Живая копия прикрывает спину. При стрельбе пробивает строй с фланга.'},
  maw:{name:'Голодная земля',icon:'kill',color:'#ff7263',info:'Каждая шестая жертва открывает зубастую воронку. Через миг пасть захлопнется.'},
  mirror:{name:'Обратный ток',icon:'shield',color:'#85c9ff',info:'Раз в 4 с отражает в стаю все вражеские снаряды ближе 4 м.'},
  storm:{name:'Нервная сеть',icon:'bolt',color:'#c9abff',info:'Симбионт соединяет отряд молниями. Врагов между бойцами бьёт током.'},
  spring:{name:'Прыжок бездны',icon:'jump',color:'#fb89ff',info:'Прыжок оставляет чёрную дыру. При приземлении из неё вылетают 8 личинок.'},
  time:{name:'Мёртвый час',icon:'fast',color:'#aeefdd',info:'Зажми огонь на 3 с и отпусти. Враги и их снаряды замедлятся на 2 с. Откат 9 с.'},
  ghosts:{name:'Призыв падших',icon:'kill',color:'#9fffd3',info:'Каждая четвёртая жертва возвращается призраком и бросается на врага. При встрече взрывается.'},
  air:{name:'Костяная эскадрилья',icon:'flare',color:'#ffa88c',info:'Выстрел призывает крылатого симбионта. Он сбрасывает семь бомб. Перезарядка 14 с.'},
  sun:{name:'Чёрное солнце',icon:'star',color:'#ffce63',info:'На каждой десятой жертве восходит затмение. Три луча выжигают поле вокруг тебя.'}
};
export const medals=[
  ['wave','Первый рубеж','Отбей волну','clears',1,'snow'],
  ['hunter','На запах крови','Убей 12 врагов','kills',12,null,'orbit'],
  ['order','Слушаюсь!','Отдай два боевых приказа','orders',2,null,'echo'],
  ['air','На одной волне','Свяжись с двумя живыми постами','posts',2,'signal'],
  ['teeth','Сорвать корону','Уничтожь босса с отрядом или сам','bosses',1,null,'maw'],
  ['field','Без потерь','Выполни полевое задание','missions',1,null,'mirror'],
  ['crew','С плеча товарища','Уничтожь с помощью напарников 35 врагов','team',35,null,'storm'],
  ['triage','Своих не бросаем','Спаси троих раненых','rescues',3,'medic'],
  ['depth','Дальняя разведка','Пройди за один бой 210 м','best',210,null,'spring'],
  ['rush','Без передышки','Собери серию из 25 убийств','combo',25,null,'time'],
  ['breach','Закалка','Отбей 10 волн за бой','longest',10,'ash'],
  ['symbiosis','Семнадцатый глаз','Соедини все 16 форм за бой','forms',16,null,'sun'],
  ['veteran','Укротитель','Уничтожь 12 боссов','bosses',12,'swarm'],
  ['shade','Зов могил','Выполни 12 заданий','missions',12,null,'ghosts'],
  ['fly','Падение Ковчега','Сбей Ковчег','arks',1,null,'air'],
  ['siege','На связи','Победи в операции «Последний эфир»','siege',1,'sailor'],
  ['raid','Путь домой','Победи в операции «По ту сторону»','raid',1,'pilot'],
  ['black','За чертой','Выживи 15 минут в одном бою','seconds',900,'abyss'],
  ['command','Голос командира','Отдай 6 боевых приказов','orders',6,'officer'],
  ['fire','Плотный огонь','Уничтожь 75 врагов','kills',75,'torch'],
  ['isolation','Контакт','Соедини 6 форм за бой','forms',6,'hazard'],
  ['beyond','Погружение','Пройди за один бой 450 м','best',450,'deep'],
  ['relay','Замкнутая цепь','Свяжись с 5 живыми постами','posts',5,'tesla'],
  ['space','Предельная высота','Сбей два Ковчега','arks',2,'cosmos'],
  ['watch','Заступаю на пост','Отбей суммарно 20 волн','clears',20,'bronze'],
  ['ice','Сквозь пургу','Продержись 7 минут в одном бою','seconds',420,'frost'],
  ['pack','Вожак стаи','Уничтожь с помощью напарников 120 врагов','team',120,'wolf'],
  ['omen','Добрая весть','Выполни 4 полевых задания','missions',4,'raven'],
  ['fang','Коллекционер','Уничтожь троих боссов','bosses',3,'skull'],
  ['inferno','Через пламя','Уничтожь 750 врагов','kills',750,'fiend'],
  ['sunrise','До рассвета','Отбей 15 волн за бой','longest',15,'dawn']
].map(([id,name,task,stat,n,skin,mutation])=>({id,name,task,stat,n,skin,mutation}));
export const skills={
  body:{name:'Выносливость',icon:'heart',info:'+8 к начальному здоровью',max:5},
  magnet:{name:'Сбор образцов',icon:'magnet',info:'+0,4 м к сбору биомассы',max:4},
  force:{name:'Пристрелка',icon:'cross',info:'+5% к базовому урону',max:5},
  veteran:{name:'Подготовка отряда',icon:'shield',info:'+15% здоровья и +10% урона напарников',max:5},
  radio:{name:'Радиосвязь',icon:'tower',info:'Приказы готовы на 2 с раньше',max:4},
  gene:{name:'Генетика',icon:'dna',info:'+1 п. п. к шансу редкой мутации',max:4}
};
const totalKeys=['copper','iron','kills','clears','posts','bosses','team','orders','rescues','missions','arks','siege','raid','runs'];
const bestKeys=['forms','best','combo','seconds','longest'];
const safe=x=>Number.isSafeInteger(x)&&x>=0?x:0;
export const unlock=(kind,id)=>typeof id==='string'?medals.find(m=>m[kind]===id):undefined;
export function allowed(c,kind,id){
  if(kind==='skin'&&starterSkins.includes(id))return true;
  const m=unlock(kind,id);
  return !!m&&c.stats[m.stat]>=m.n;
}
export function profile(data={},record={}){
  const stats={},ranks={};
  for(const k of [...totalKeys,...bestKeys])stats[k]=safe(data?.stats?.[k]);
  stats.best=Math.max(stats.best,safe(record?.distance));
  stats.longest=Math.max(stats.longest,safe(record?.wave)-1);
  stats.clears=Math.max(stats.clears,stats.longest);
  for(const k in skills)ranks[k]=Math.min(skills[k].max,safe(data?.ranks?.[k]));
  const skin=allowed({stats},'skin',data?.skin)?data.skin:'field';
  const partner=typeof data?.partner==='string'&&Object.prototype.hasOwnProperty.call(partners,data.partner)?data.partner:'medic';
  const seen=medals.filter(m=>Array.isArray(data?.seen)&&data.seen.includes(m.id)).map(m=>m.id);
  return {stats,ranks,skin,partner,seen};
}
const tuition=[5,15,40,90,175];
export const cost=rank=>tuition[rank]||0;
export const medalsWon=c=>medals.filter(m=>c.stats[m.stat]>=m.n);
export function earned(c){
  const t=c.stats;
  return Math.floor(t.kills/25)+t.clears*2+t.posts*2+t.bosses*3+t.missions*6+t.rescues+(t.siege+t.raid)*20+medalsWon(c).length*3;
}
export const wallet=c=>Math.max(0,earned(c)-Object.values(c.ranks).reduce((v,n)=>v+tuition.slice(0,n).reduce((x,y)=>x+y,0),0));
export function buy(c,k){
  if(!Object.prototype.hasOwnProperty.call(skills,k)||c.ranks[k]>=skills[k].max||wallet(c)<cost(c.ranks[k]))return false;
  c.ranks[k]++;return true;
}
export function beginTour(s,c,old=false){
  const p=s.player;
  if(s.tour){
    s.tour.base.copper??=c.stats.copper||0;s.tour.base.iron??=c.stats.iron||0;
  }
  if(!s.tour){
    s.tour={base:{...c.stats},ranks:old?profile().ranks:{...c.ranks},partner:c.partner,
      medals:medalsWon(c).map(m=>m.id),news:[],team:0,orders:0,rescues:0,missions:0,arks:0,paid:0,
      cleared:Math.max(0,s.wave-1),genes:[],pity:0,guarantee:false,ability:{},nextCheck:0};
    if(!old){
      p.maxHp+=8*c.ranks.body;p.hp=p.maxHp;
      p.stats.pull+=.4*c.ranks.magnet;p.stats.force+=5*c.ranks.force;
    }
    p.skin=c.skin;
  }
}
export function account(g,quiet=false){
  const s=g.s,t=s.tour,c=g.career;
  if(!t||s.range)return;
  const stats=c.stats,f=s.front;
  t.base.copper??=stats.copper||0;t.base.iron??=stats.iron||0;
  const add={copper:t.copper||0,iron:t.iron||0,raid:0,siege:0,kills:s.kills,posts:f.rescued,bosses:s.bosses,team:t.team,clears:t.cleared,
    orders:t.orders,arks:t.arks,missions:t.missions,rescues:t.rescues,runs:s.phase==='dead'?1:0};
  if(s.sortie?.win)add[s.sortie.id]=1;
  const best={forms:s.forms.length,best:Math.floor(f.best),seconds:Math.max(0,Math.floor(s.time-(t.quiet||0))),longest:t.cleared,combo:s.peak};
  for(const k of totalKeys)stats[k]=Math.max(stats[k],t.base[k]+add[k]);
  for(const k of bestKeys)stats[k]=Math.max(stats[k],best[k],t.base[k]);
  t.paid=earned(c)-earned({stats:t.base});
  for(const m of medals){
    if(stats[m.stat]<m.n||t.medals.includes(m.id))continue;
    t.medals.push(m.id);t.news.push(m.id);
    if(!quiet)g.event('medal',{id:m.id});
  }
  t.nextCheck=s.time+.4;
}
export function chanceAt(rank,grade=0){
  return .015+Math.min(3,grade)*.009+rank*.01;
}
export const rareChance=(s,grade=0)=>chanceAt(s.tour.ranks.gene,grade);
export function rareCard(g,cards,grade,organ){
  const s=g.s,t=s.tour;
  if(!t||s.range||s.level<2&&!t.guarantee)return;
  const pool=medals.filter(m=>m.mutation&&t.medals.includes(m.id)&&!t.genes.includes(m.mutation));
  if(!pool.length)return;
  if(!t.guarantee&&t.pity<19&&g.rng()>=rareChance(s,grade)+(organ?.16:0)){
    t.pity++;return;
  }
  const m=pool[Math.floor(g.rng()*pool.length)];
  cards[2]={key:m.mutation,grade,rare:true};t.pity=0;t.guarantee=false;
}
