// Small woodcut-style glyphs used on the mutation cards and specimen sheets.
const wedges=(n,r,shape,step=360/n)=>Array.from({length:n},(_,i)=>
  '<g transform="rotate('+i*step+') translate(0 '+(-r)+')">'+shape+'</g>').join('');
const circle=(r,fill='none',stroke='currentColor',w=1)=>'<circle r="'+r+'" stroke="'+stroke+'" stroke-width="'+w+'" fill="'+fill+'"/>';
const disk=(r,c='currentColor')=>circle(r,c,'none');
const teeth=wedges(14,34,'<path d="M-8 1L-5 -5 8 3 0 18Z"/>');
const saw=wedges(16,33,'<path d="M-9 2L12 -9 6 5 -6 6Z"/>')+circle(30,'none','currentColor',4);
const eye='<path d="M-32 0Q-4 -30 32 0Q-4 31 -32 0Z" fill="currentColor"/>'+disk(13,'#172431')+disk(7)+'<circle cx="3" cy="-4" r="3" fill="#172431"/>';
const sun=wedges(12,29,'<path d="M-3 3L2 -13 4 -1Z"/>')+circle(27,'none','currentColor',2);
const designs={
  orbit:saw+wedges(3,16,'<path d="M0 0Q-7 -5 0 -11Q7 -5 0 0Z"/>')+eye,
  echo:'<g transform="rotate(-23) translate(0 -14)">'+eye+'</g><g transform="rotate(-23) translate(0 14)">'+eye+'</g>',
  maw:teeth+circle(35)+disk(11)+wedges(8,8,'<path fill="#172431" d="M-2 -3L0 1 2 -3Z"/>'),
  mirror:wedges(3,27,'<path d="M-21 12L-21 -9H21L21 12 9 0H-10Z"/>')+circle(15,'none','currentColor',3)+disk(7),
  storm:wedges(3,31,disk(6)+circle(10)+'<path d="M-6 8L-27 36 -10 28 -24 46 4 18 -13 26Z"/>')+disk(6),
  spring:wedges(4,16,'<path d="M0 -23L8 -5H3V9H-3V-5H-8Z"/>')+disk(6),
  time:wedges(12,36,'<path d="M-1 2V-5H2V3Z"/>')+circle(30)+
    '<path d="M-17 -22H17V-17L5 0 17 17V22H-17V17L-5 0 -17 -17ZM-11 -16L0 -2 11 -16Z" fill-rule="evenodd"/><circle r="3" fill="#172431"/>',
  ghosts:teeth+'<g transform="scale(.52)">'+eye+'</g>',
  air:wedges(2,11,'<path d="M-31 -2L-3 -9 7 -24 9 -23 6 -9 30 -2 28 2 0 -1 -29 2Z"/>')+disk(5),
  sun:sun+wedges(9,22,'<path d="M-6 0L3 -3 2 5Z"/>')+'<g transform="scale(.58)">'+eye+'</g>'
};
export const badge=(id,cls='')=>'<svg viewBox="-48 -48 96 96" class="specimen '+cls+'" aria-hidden="true" fill="currentColor">'+
  circle(46,'#122130')+circle(43)+wedges(24,41,'<path d="M-.6 -.5H.6V1H-.6Z"/>')+(designs[id]||eye)+'</svg>';
