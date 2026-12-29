// These are the special interactions on top of the independent triggers.
// A recipe describes two traits, never an exclusive weapon slot. Missing
// pairs still play both attacks. Names, cards and the field guide share it.
export const recipes=[
  ['flame','laser','Лазерный огнемёт','Струя бьёт дальше на 3,7 м. Три луча в пламени пронзают врагов и поджигают их.'],
  ['bite','cannon','Лазерная кусака','Челюсти лечат вблизи. Осколки ядра возвращают здоровье и при попадании издалека.'],
  ['bite','flame','Огненная пасть','Укус горящей цели даёт ещё 1 ед. здоровья.'],
  ['bite','laser','Лазерные челюсти','Свет вытягивает челюсти. Дальность укуса растёт с 3 до 4,5 м.'],
  ['bite','saw','Зубчатая пасть','Если пила задела врага, на обратном пути она принесёт 1 ед. здоровья.'],
  ['cannon','triple','Тройная пушка','Вслед за тяжёлым ядром вылетают два малых снаряда.'],
  ['frost','saw','Ледяная пила','Каждый проход пилы оставляет холод. Три попадания замораживают врага.'],
  ['harpoon','saw','Цепная пила','На обратном пути диск подхватывает врагов и тащит за собой.'],
  ['arc','harpoon','Электрогарпун','Удар крюка передаёт электрический разряд ещё двум целям.'],
  ['bite','harpoon','Удильщик','Зацепив добычу, крюк сразу возвращает 1 ед. здоровья.'],
  ['flame','frost','Термошок','Одновременный холод и огонь взрывают цель. Повторный взрыв возможен через 2 с.'],
  ['beam','flame','Плазменный луч','Излучатель поджигает весь строй даже за пределами огненного конуса.'],
  ['laser','triple','Тройной лазер','Боковые лучи пробивают до трёх врагов каждый.'],
  ['arc','triple','Грозовой залп','Боковые выстрелы оглушают врагов при попадании.'],
  ['beam','triple','Веер лучей','У излучателя появляются два дополнительных сквозных луча.'],
  ['bile','flame','Кислотное пламя','Горящие враги получают двойной урон от луж кислоты.'],
  ['hive','rift','Гнездо разлома','При закрытии воронки на добычу вылетают две личинки. Срабатывает раз в секунду.'],
  ['frost','mortar','Град','Взрыв каждого костяного шипа замедляет всю группу.'],
  ['flame','triple','Огненный веер','Три ствола расширяют сектор огнемёта с 56° до 72°.'],
  ['bite','hive','Голодный рой','Личинки восстанавливают вдвое больше здоровья.'],
  ['bile','saw','Ядовитая пила','Диск разъедает броню. Задетые враги на секунду получают больше урона.'],
  ['beam','watch','Двойной взгляд','Луч летающего глаза проходит сквозь весь строй.'],
  ['cannon','saw','Пила-пушка','Пила взрывается в точке разворота и летит обратно.'],
  ['arc','cannon','Громовая пушка','Взрыв тяжёлого ядра на мгновение оглушает группу.']
].map(([a,b,name,info],id)=>{
  const base=['bite','frost','harpoon','hive','bile','arc'].includes(a)?b:a;
  return {a,b,name,info,id,base};
});
const index=new Map();
for(const r of recipes){
  index.set(r.a+' '+r.b,r);
  index.set(r.b+' '+r.a,r);
}
export function reaction(base,forms){
  for(let j=forms.length-1;j>=0;j--){
    const pair=index.get(base+' '+forms[j]);
    if(pair)return pair;
  }
  return null;
}
export const has=(s,k)=>s.player.form===k||s.forms.includes(k);
export const reach=s=>has(s,'laser')?4.5:3;
export function feed(p,amount){
  p.hp=Math.min(p.maxHp,p.hp+amount);
}
export function rupture(g,e){
  // Never trigger reactions from the resulting damage. It is still a
  // player attack, so kills, loot and score work just like a normal hit.
  if(e.chill>0&&e.burn>0&&(e.fracture||0)<=g.s.time){
    e.fracture=g.s.time+2;
    g.blast(e.x,e.z,2.17,24*(1+.01*g.s.player.stats.force),true,'shock',false);
  }
}
export function hatch(g,z){
  const s=g.s,p=s.player;
  if(!has(s,'hive')||p.clocks.nest>s.time)return;
  const target=g.nearest(z,10,null,true);
  if(!target)return;
  p.clocks.nest=s.time+1;
  const a=Math.atan2(target.x-z.x,target.z-z.z);
  for(const side of [-1,1]){
    g.projectile({x:z.x,z:z.z,h:0},a+side*.53,21*(1+.01*p.stats.force),12,13,'hive',target,.95);
  }
}
