// Stable identifiers double as save keys. The order is also the layout
// of the thumbnail sheet baked by tools/skin-art.mjs.
const uniform=(name,icon,palette,story,series='Передовая')=>({name,icon,palette,story,series});
const prototype=(...a)=>uniform(...a,'Особый отдел');
const relic=(...a)=>uniform(...a,'За разломом');
export const skins={
  field:uniform('Громов','star',[0x868149,0x6e643d,0x687046,0xee321e,0xffae32],'Шинель, стальная каска и красный шарф. С ним Громов прошёл всю зиму.'),
  tanker:uniform('Броня','shield',[0x333d45,0x2d3037,0x282930,0xf38235,0xff9236],'Стёганый шлемофон и промасленная куртка. На спине всё ещё торчат ключи от танка.'),
  scout:uniform('Леший','eye',[0x566b3b,0x3c4a32,0x3b502d,0x9aba4e,0xc4ff70],'Сосновые лапы на капюшоне. Разведчик видит полкилометра леса через один окуляр.'),
  snow:uniform('Белая мгла','ground',[0xe4e8da,0x8496a0,0xcedbdd,0x24badd,0x8cf5ff],'Полярная куртка с волчьей опушкой. На ремнях закреплены короткие лыжи.'),
  signal:uniform('Связист','tower',[0x35747c,0x244458,0x284556,0xffb034,0xffc554],'Запас провода и рация, которая ловит голоса даже без батареи.'),
  medic:uniform('Красный крест','health',[0xe6bc81,0x764f41,0xe6e2ce,0x81dab5,0x8bffe1],'Маска полевого хирурга. За спиной перевязочный пункт на целый взвод.'),
  sailor:uniform('Морпех','shield',[0x193e5a,0x1c3348,0x13223d,0x74ceff,0xd6edff],'Бескозырка с лентами, тельняшка и якорь с затонувшего катера.'),
  pilot:uniform('Лётчик','flare',[0x825137,0x543629,0x422f28,0xffdf98,0xffb148],'Кожаный шлем, меховой воротник и парашют, раскрытый в последний раз над разломом.'),
  officer:uniform('Командир','team',[0x3e635a,0x233738,0x1e3e39,0xcc2523,0xffcc69],'Парадная фуражка, золотой аксельбант и полевая сумка с картой рубежей.'),
  torch:prototype('Факел','burst',[0xb52f20,0x552f26,0xb83520,0xffab30,0xffe26d],'Латунный гребень пожарной каски потемнел от копоти. Обе ёмкости полны горючего.'),
  hazard:prototype('Изолятор','bio',[0xe8aa28,0xac6715,0xe4a11a,0x292e3b,0x78ffc4],'Герметичный защитный костюм. За спиной в колбе шевелится первый образец.'),
  deep:prototype('Батискаф','drop',[0x215467,0x193848,0xc5833f,0x30dbc9,0x58eafa],'В медном скафандре поднимали со дна то, что так и не решились внести в журнал.'),
  tesla:prototype('Гроза','bolt',[0x334486,0x202e52,0x29456d,0x39caff,0x8bfaff],'Две индукционные катушки. Когда рядом твари, разряд пробегает между контактами.'),
  cosmos:prototype('Орбита','flare',[0xeee5d3,0xb6b3aa,0xede7da,0xff5b26,0xffc348],'Высотный скафандр с золотым забралом. На шлеме следы звёздной пыли.'),
  ash:prototype('Уголь','burst',[0x404048,0x24232d,0x292c34,0xff4b20,0xff5218],'Кираса из обшивки сгоревшего танка. В прорезях до сих пор тлеет уголь.'),
  bronze:prototype('Часовой','fast',[0x4b3c31,0x35272a,0xa05c32,0x2bc6aa,0x6affce],'Латунная маска и часовой механизм. На заводном ключе двадцать зарубок.'),
  frost:relic('Вечный лёд','ground',[0x3e7dab,0x294360,0x89d9ff,0x5bdeff,0xdeffff],'Ледяная корона не тает даже у костра. Иней каждую ночь отращивает новые шипы.'),
  wolf:relic('Волк','kill',[0x716252,0x423a36,0xb2afa4,0xc02d25,0xffc337],'Шкура вожака. Клыки на плечах выбивают дробь в такт шагам.'),
  raven:relic('Ворон','eye',[0x25283e,0x1b1f2e,0x222234,0x9774ee,0xdab1ff],'Маска с длинным клювом и плащ из вороньих перьев. Иногда плащ шевелится сам.'),
  skull:relic('Костолом','kill',[0x4c3233,0x32212d,0xdbcca8,0xf75131,0xff6636],'Костяные латы собраны из останков роя. На лице череп первого вожака.'),
  swarm:relic('Хозяин улья','bio',[0x70374b,0x433349,0x612940,0xb6ed34,0xc6ff21],'Панцирь царицы пророс сквозь китель. Шесть глаз следят за каждым движением.'),
  fiend:relic('Пекло','burst',[0x762226,0x361d23,0x481d28,0xff512d,0xffb02b],'Рога стража разлома раскалены у основания. Чешуя на плечах прочнее брони.'),
  abyss:relic('Затмение','eye',[0x452d6b,0x261d45,0x332440,0xff59b6,0xf488ff],'За разломом над головой бойца взошло второе солнце. В его тени открылся глаз.'),
  dawn:relic('Рассвет','star',[0xf1e2bd,0x5a3434,0xfcd480,0xe33324,0xffd66b],'Золотые крылья, красная мантия и звезда. На том берегу тоже есть утро.')
};
export const starterSkins=['field','tanker','scout'];
export const skinIds=Object.keys(skins);
export const atlasColumns=6;
export const skinRows=Math.ceil(skinIds.length/atlasColumns);
export function portrait(id){
  const i=skinIds.indexOf(id);
  const x=(i%atlasColumns)*100/(atlasColumns-1),y=Math.floor(i/atlasColumns)*100/(skinRows-1);
  return `<span aria-hidden="true" class="portrait" style="background-position:${x}% ${y}%;background-size:${atlasColumns*100}% ${skinRows*100}%"></span>`;
}
