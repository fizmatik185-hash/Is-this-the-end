import {icon} from './icons.js';
import {$,btn,iconBtn,primary} from './layout.js';
import {orders,offer,payouts,details,taskText} from './contracts.js';
import {nearNPC} from './outposts.js';
import {fenceContext,CUT_TIME} from './boundaries.js';

export function dialogue(s,a){
  const q=s.world.activeQuest,post=s.world.posts[a.post];
  const card=(action,ic,title,info,extra='')=>btn(action,icon(ic)+'<span><strong>'+title+'</strong><small>'+info+'</small>'+extra+'</span>'+icon('next'),'request');
  let body='';
  if(!q){
    for(const [kind,o] of Object.entries(orders)){
      const preview=offer(s,a,kind);if(!preview)continue;
      const prize=payouts(s,preview)[0].title;
      body+=card('accept/'+kind,o.icon,o.title,details(preview),
        '<em>'+(preview.n>=preview.need?'Уже выполнено · ':'')+'6 ★ · '+prize+' или усиление</em>');
    }
    body=body?'<p>Есть работа, боец. Бери одну задачу, доложить можно на любом посту.</p>'+body:
      '<p>Здесь всё сделано. Удачи на передовой!</p>';
  }else{
    const o=orders[q.kind];
    body='<div class="task-report">'+icon(o.icon)+'<b>'+o.title+'</b><em>'+taskText(q)+'</em></div>';
    if(q.n>=q.need){
      body+='<p>Хорошая работа! Тебе 6 ★ и одна награда на выбор.</p>';
      for(const b of payouts(s,q))body+=card('reward/'+b.key,({form:'gun',recruit:'team',force:'bolt',hp:'health'})[b.key],b.title,b.sub);
    }else{
      body+='<p>'+o.line+'</p><p>'+details(q)+'</p>';
      if(!q.carry)body+=btn('abandon',icon('close')+'Отказаться от задания','minor');
    }
  }
  return '<article class="panel liaison"><header class="head"><div><div class="eyebrow">Пост '+post.number+' · Пауза</div><h2>'+a.npc+'</h2></div>'+iconBtn('back','close','К бою')+'</header><section class="scroll">'+body+'</section>'+primary('resume','К бою')+'</article>';
}

export function interaction(s){
  const el=$('interact'),npc=nearNPC(s),wire=npc?null:fenceContext(s);
  const mode=npc?'talk':!wire?'':wire.ready?'cut':'locked';
  const ready=s.world.activeQuest?.ready;
  const heading=npc?.npc||(wire?.returning?'В центр':wire?.target);
  const label=npc?(ready?'Сдать задание':'Говорить'):wire?.ready?'Прорезать':
    wire?'Убито '+wire.where:'';
  const count=mode==='locked'?wire.n+'/'+wire.need+' · ещё '+wire.remaining:'';
  const id=mode+heading+label+count;
  if(el.dataset.id!==id){
    el.dataset.id=id;el.dataset.mode=mode;el.hidden=!mode;
    if(npc)el.dataset.action='talk';else delete el.dataset.action;
    el.disabled=mode==='locked';
    if(mode){
      const sign=npc?(ready?'check':'tower'):mode==='cut'?'cutters':wire.l<0?'copper':'iron';
      el.style.setProperty('--tint',npc?(ready?'#c2ff86':'#9ff8f4'):wire.color);
      const text=count?'<b>'+heading+'</b><small>'+label+'</small><strong>'+count+'</strong>':'<small>'+heading+'</small><b>'+label+'</b>';
      el.innerHTML=icon(sign)+'<span>'+text+'</span><i></i>';
      el.setAttribute('aria-label',heading+' · '+label+(count?' '+count:mode==='cut'?' · Удерживать':''));
    }
  }
  if(mode==='cut')el.style.setProperty('--fill',Math.min(100,(s.world.cut?.t||0)/CUT_TIME*100)+'%');
  $('game').classList.toggle('in-reach',!!mode);
  return mode;
}

// The three actions are independent. Firing before moving still counts.
// Hints by a fence or a liaison only unlock on the first actual visit.
export function lesson(s,mode,fired,stepped,changed){
  const t=s.training;
  if(!t||t.skip||s.range||s.sortie)return '';
  const mark=k=>{if(!t[k]){t[k]=true;changed(t)}};
  if(stepped)mark('moved');
  if(fired)mark('fired');
  if(s.world.destroyed>(t.start||0))mark('broken');
  if(t.active&&t.moved&&t.fired&&t.broken){t.active=false;changed(t)}
  if(mode){
    const key=mode==='talk'?'npc':'wire';
    if(!t[key]){
      s.localHint={key,until:s.time+5};mark(key);
    }
    if(s.localHint?.key===key&&s.localHint.until>s.time)return key==='npc'?'Здесь дают задания':mode==='cut'?'Удерживай кнопку':'Кусачки за убийства';
    return '';
  }
  s.localHint=null;
  if(!t.active)return '';
  if(!t.moved)return 'Левый стик — движение';
  if(!t.fired)return 'Зажми правый — огонь по ближайшему. Потяни — прицел';
  if(!t.broken)return 'Уничтожь улей, чтобы остановить выводок';
  return '';
}
