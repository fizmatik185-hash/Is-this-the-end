import {sorties} from './sorties.js';
import {icon as I} from './icons.js';
import {btn,primary,iconBtn} from './layout.js';
const planes=`<path d="M-1 -14L1 -14 3 -6 16 0 16 3 3 1 1 9 6 11 6 13 0 12 -6 13 -6 11 -1 9 -3 1 -16 3 -16 0 -3 -6Z"/>`;
function sketch(id){
  const sky=id==='siege'?'#58818c':'#c76136',paper='#f3e3bf',ink='#122734';
  const portrait=id==='siege'?`<g fill="${ink}">
    ${[0,1,2].map(i=>'<g transform="translate('+(39+i*37)+' '+(24+i%2*16)+') rotate(48) scale('+(1-i*.18)+')">'+planes+'</g>').join('')}
    <path d="M37 102L39 78 31 75 55 62 85 75 82 80 81 102H77V82H43V102Z"/>
    <path d="M111 126L156 8 160 8 202 126 191 126 158 26 121 126Z"/>
    <path fill="none" stroke="${ink}" stroke-width="4" d="M134 80L184 80 128 103 190 104 138 79 176 61 142 61 167 44 149 44 175 61M158 10L76 94M159 10L270 93"/>
    <circle cx="158" cy="10" r="5" fill="#c5321d"/>
    <path d="M239 92L242 74H274L283 93H298V103L235 106Z"/>
    <path d="M236 75L211 68 209 70 235 79Z" stroke="${ink}" stroke-width="2"/>
    <path d="M0 103L93 91 110 105 157 100 193 111 273 89 308 95V130H0Z"/>
    </g>`:`<g fill="${ink}">
    <path d="M0 99L44 90 65 94 67 66 72 89 79 52 82 91 93 96 116 94 135 104 166 107 208 94 242 60 259 79 311 46V130H0Z"/>
    <path d="M188 104L179 72 181 58 204 40 230 38 246 24 239 43 227 52 217 55 206 77 211 104ZM169 109L145 74 148 65 152 73 151 55 158 63 156 38 141 20 138 5 150 18 171 27 179 40 194 19 211 10 201 24 193 50 180 70 176 106Z"/>
    <path fill="${paper}" d="M165 41L176 49 173 56 168 52ZM187 49L195 39 192 50 184 58Z"/>
    <path d="M110 104L99 88 101 74 81 57 110 69 130 89 142 107Z"/>
    <path fill="none" stroke="${paper}" stroke-width="2" d="M20 108L53 52 44 38M29 118L62 66 58 57"/>
    <path d="M20 109L24 63 28 46 26 36 33 13 39 49 35 60 42 110ZM258 99L268 74 266 61 279 39 274 70 289 101Z"/>
    </g>`;
  return `<svg viewBox="0 0 300 125" class="drawing" aria-hidden="true"><rect width="300" height="125" fill="${sky}"/><circle fill="${paper}" cx="177" cy="63" r="54"/>
   <path fill="${paper}" opacity=".65" d="M0 39L112 51 0 44ZM260 34L300 22V29ZM0 69L94 75 0 75ZM210 71L300 52V61Z"/>${portrait}
   <path d="M0 115L77 107 66 110 207 114 147 117 264 114 300 108V125H0Z" fill="${paper}"/></svg>`;
}
export function missionsUI(){
  return `<article class="panel missions">
    <header class="head"><div><div class="eyebrow">Особое задание</div><h2>Операции</h2></div>${iconBtn('back','close','Закрыть')}</header>
    <section class="scroll">${Object.entries(sorties).map(([id,m])=>btn('sortie/'+id,
      sketch(id)+'<div><small>'+I(m.icon)+m.target+'</small><b>'+m.name+'</b><p>'+m.brief+'</p></div><footer>+20 ★ · Облик «'+m.reward+'» '+I('next')+'</footer>','mission-file')).join('')}</section>
  </article>`;
}
export function replaceUI(k){
  return `<article class="panel compact"><h2>${sorties[k].name}</h2><p>Текущий бой завершится. Штаб, звёзды и награды сохранятся.</p>${primary('deploy/'+k,'Начать операцию')}${btn('sorties','Отмена','minor')}</article>`;
}
export function headline(s){
  if(!s.sortie)return 'Рубеж пал';
  if(s.sortie.win)return s.sortie.id==='siege'?'Эфир спасён':'Отряд эвакуирован';
  if(s.sortie.hp===0)return 'Рация разбита';
  return s.sortie.until<=s.time?'Время вышло':'Рубеж пал';
}
