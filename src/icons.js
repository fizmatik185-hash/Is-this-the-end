const lines={
  copper:'<path d="M3 21V3m18 18V3M3 7h18M3 16h18M6 5l4 4m4 5l4 4M9 5L5 9m14 5l-4 4"/>',
  iron:'<path d="M4 21V6l2-4 2 4v15m8 0V6l2-4 2 4v15M2 9h20M2 17h20M8 9l8 8M8 17l8-8"/>',
  snow:'<path d="M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-1-1-4M18 18l-1-4 4-1M3 13l4 1-1 4M18 6l-1 4 4 1"/>',
  cutters:'<circle cx="5.4" cy="17.7" r="3"/><circle cx="18.6" cy="17.7" r="3"/><path d="M8 16l7-9 1-4 4 1-6 7m2 5L9 7 8 3 4 4l6 7"/><circle cx="12" cy="11" r="1.5"/>',
  nest:'<path d="M12 2l8 5v10l-8 5-8-5V7zM12 7l4 3v4l-4 3-4-3v-4z"/>',
  tiles:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  check:'<path d="M3 12l6 6L21 5" stroke-width="2.7"/>',
  nearer:'<circle cx="10" cy="10" r="7"/><path d="M16 16l5 5M7 10h6m-3-3v6"/>',
  farther:'<circle cx="10" cy="10" r="7"/><path d="M16 16l5 5M7 10h6"/>',
  walk:'<circle cx="15" cy="4" r="2"/><path d="M3 12l4-5 6 1 3 5h5M13 8l-4 6 5 3 1 5M9 14l-3 5H2"/>',
  stand:'<circle cx="12" cy="4" r="2"/><path d="M6 15l1-6 5-1 5 1 1 6M9 9l1 5-2 8M15 9l-1 5 2 8"/>',
  lock:'<path d="M5 10h14v11H5zM8 10V7a4 4 0 018 0v3M12 14v3"/>',
  add:'<path d="M4 12H20M12 4V20"/>',
  team:'<path d="M10 3h4v3l4 4h-12l4-4ZM8 11q0 6 4 6t4-6M4 22q2-5 8-5t8 5M1 17l3-2-2-6h3M23 17l-3-2 2-6h-3"/>',
  map:'<path d="M2 5l6-2 8 2 6-2v16l-6 2-8-2-6 2ZM8 3v16m8-14v16M3 15l4-5 5 3 7-5"/>',
  tower:'<circle cx="12" cy="9" r="2"/><path d="M8 21l4-10 4 10M10 18h4M8 5a6 6 0 000 8m8 0a6 6 0 000-8M5 2a10 10 0 000 14m14 0a10 10 0 000-14"/>',
  north:'<path stroke-width="2.6" d="M4 15l8-8 8 8M4 21l8-8 8 8"/>',
  ground:'<path d="M2 19h20L17 8l-4 6L9 4 2 19Zm1-9h2m15-6v2"/>',
  flare:'<path d="M4 17l5-7L20 2l2 1-5 11-7 5-6-2zM8 19l-4 4M4 15l-2 2m10 3-2 2M9 10l8 4"/>',
  play:'<path d="M5 2l16 10L5 22z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M7.5 4v16m9-16v16" stroke-width="5"/>',
  sound:'<path d="M3 9h4l5-5v16l-5-5H3zM15 8a6 6 0 010 8m3-11a10 10 0 010 14"/>',
  mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6l-6 6"/>',
  expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',
  shrink:'<path d="M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5"/>',
  gear:'<path d="M10 2h4l.8 2.6 1.8.9 2.5-.6 2 3.4-1.6 2V13l1.6 2.2-2 3.5-2.7-.6-1.7 1-.7 2.9h-4l-.9-2.9-1.8-1-2.5.6-2-3.5 1.7-2.2v-2.3L2.8 8.4l2-3.5 2.6.7 1.9-1z"/><circle cx="12" cy="12" r="3.5"/>',
  book:'<path d="M12 6C9 4 6 4 2 4v14c4 0 7 .1 10 2 3-1.9 6-2 10-2V4c-4 0-7 0-10 2v14M6 9l2 .5M6 13l2 .5M16 9.5l2-.5M16 13.5l2-.5"/>',
  dossier:'<path d="M4 4h16v17H4zM8 4V2m8 2V2M8 17h8M12 7l1.1 2.3 2.7.4-1.9 1.8.5 2.5-2.4-1.2L9.6 14l.5-2.5-1.9-1.8 2.7-.4z"/>',
  close:'<path d="M5 5l14 14M5 19L19 5"/>',
  prev:'<path d="M15 4l-8 8 8 8"/>',next:'<path d="M9 4l8 8-8 8"/>',
  back:'<path d="M21 12H3m8-8l-8 8 8 8"/>',
  restart:'<path d="M4 9a9 9 0 1 1 1 9M4 3v6h6"/>',
  star:'<path fill="currentColor" stroke="none" d="M12 0l3.2 8.2L24 9l-6.7 5.6L19.4 23 12 18.3 4.6 23l2.1-8.4L0 9l8.8-.8Z"/>',
  medal:'<path d="M4 3h16l-2 6-6 3-6-3zM8 3l1 5m7-5l-1 5"/><circle cx="12" cy="16.5" r="5"/><path d="M12 15v3"/>',
  cross:'<circle cx="12" cy="12" r="7.5"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/><circle cx="12" cy="12" r="1"/>',
  kill:'<path d="M7 18l-4-2V8l3-4 6-2 6 2 3 4v8l-4 2v3H7zM10 19v2m4-2v2M7 10l3 1v2H7zM17 10l-3 1v2h3z"/>',
  jump:'<path d="M4 12l8-8 8 8m-8-7v13M4 21h16" stroke-width="2.7"/>',
  move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6l3 3-3 3"/>',
  bolt:'<path d="M14 2L4 14h7l-1 8 10-12h-7z"/>',
  fast:'<path d="M3 18l6-6-6-6m7 12l6-6-6-6m8 12l5-6-5-6" stroke-width="3"/>',
  eye:'<path d="M1 12Q12-3 23 12 12 27 1 12Z"/><circle cx="12" cy="12" r="4"/><path d="M12 10v4"/>',
  shield:'<path d="M4 5l8-3 8 3v6q0 6-8 11-8-5-8-11zM12 6v11"/>',
  heart:'<path d="M12 21L3 12C-2 5 7-1 12 6c5-7 14-1 9 6z"/><path d="M8 11h8m-4-4v8"/>',
  magnet:'<path d="M4 14V3h5v11a3 3 0 006 0V3h5v11a8 8 0 01-16 0zM4 8h5m6 0h5"/>',
  step:'<path d="M7 4l9 2-2 8 7 4v3H3v-3l2-4 2-1 1-5M3 8h3M1 12h4"/>',
  drop:'<path d="M12 2C9 7 5 11 5 15a7 7 0 0014 0c0-4-4-8-7-13zM9 15l2 3"/>',
  burst:'<path d="M9 9L12 1l3 8 7-4-4 8 5 3-8 1-3 6-3-6-8-1 5-4-4-7z"/>',
  health:'<path stroke="none" fill="currentColor" d="M8 2h8v6h6v8h-6v6H8v-6H2V8h6z"/>',
  bio:'<path d="M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10"/>',
  dna:'<path d="M6 2c0 11 12 9 12 20M18 2C18 13 6 11 6 22M7 5h10M9 9h6M7 19h10M9 15h6"/>',
  gun:'<path d="M1 10h3V8h11l1-2h2v2h5v3h-8l2 5-3 1-2-6H9l-1 7H5l1-7-5 3z" fill="currentColor" stroke-width="1.2"/>',
  rotate:'<path d="M4 11c-5 4 2 8 8 8s13-4 8-8M3 16l1-5 5 1m0-6l3-3 3 3M12 4v10"/>',
  exit:'<path d="M10 4H4v16h6m-1-8h12m-5-5l5 5-5 5"/>',
  save:'<path d="M3 3h14l4 4v14H3zM7 3v6h9V3M8 21v-8h8v8"/>',
  aim:'<circle cx="12" cy="12" r="7"/><path d="M12 0v7m0 10v7M0 12h7m10 0h7"/>'
};
export function icon(name,cls=''){
  return '<svg class="icon '+cls+'" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.95" stroke-linejoin="miter" stroke-linecap="square">'+lines[name]+'</svg>';
}
export function titleLogo(){
  return `<svg viewBox="-3 -4 491 259" class="wordmark" role="img" aria-label="Это конец?">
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
  </svg>`;
}
export function texture(){
  const c=document.createElement('canvas');c.width=620;c.height=450;
  const ctx=c.getContext('2d');ctx.fillStyle='#000';ctx.fillRect(0,0,620,450);
  ctx.globalCompositeOperation='destination-out';
  let r=1243;const rand=()=>((r=Math.imul(1664525,r)+1013904223>>>0)/4294967296);
  for(let j=0;j<18240;j++){
    let x=rand()*620,y=rand()*450,b=rand();
    ctx.globalAlpha=.14+.78*rand();ctx.fillRect(x,y,.37+rand()*(b>.992?7.6:1.83),.27+rand()*(b>.98?3.98:1.72));
    if(b>.99){
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand()*23,y-rand()*7);
      ctx.lineWidth=.36+rand()*.57;ctx.stroke();
    }
  }
  document.documentElement.style.setProperty('--distress','url('+c.toDataURL()+')');
}
