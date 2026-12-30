import {Shape} from './geometry.js';
import {elevation,TAU} from './field.js';
import {EDGE,SIDE,REAR} from './front.js';

function frond(s,x,y,z,a,len,dy,color,accent){
  const p=(u,v,h)=>[x+Math.sin(a)*u+Math.cos(a)*v,y+h,z+Math.cos(a)*u-Math.sin(a)*v];
  const base=p(0,0,0),tip=p(len,0,dy),top=p(len*.51,0,dy*.52+len*.27);
  for(const v of [-1,1]){
    const l=p(len*.36,v*len*.19,dy*.36+len*.141);
    const r=p(len*.72,v*len*.127,dy*.7+len*.08);
    s.tri(base,l,top,color,true).tri(l,r,top,accent,true).tri(top,r,tip,color,true);
  }
  s.rod(accent,base,top,len*.021,.021,4);
  s.rod(accent,top,tip,.021,0,4);
}
function tree(high){
  const s=new Shape(high?365:713,.131);
  if(high){
    s.horn(0x47372e,[[0,-.35,0,.393],[.06,.42,0,.321],[-.12,1.82,.06,.233],[.27,3.14,.076,.12]],7);
    for(let j=0;j<6;j++){
      const a=j*TAU/6;
      s.horn(j%2?0x654228:0x2e392b,[[0,.73,.021,.163],[.41*Math.sin(a),.169,.41*Math.cos(a),.159],[1.03*Math.sin(a),-.14,1.03*Math.cos(a),0]],5);
    }
    for(let j=0;j<8;j++){
      const a=j*2.417,d=1.56+Math.cos(j)*.382;
      frond(s,.21,3.05,.08,a,d,j%2?-.73:.29,j%2?0x17624c:0x437a36,j%2?0x2e8c57:0x6e9f3e);
    }
    for(const v of [-1,1])s.horn(0x76a344,[[v*.194,3.06,0,.029],[v*.89,2.07,.03,.04],[v*.65,1.07,-.135,.024],[v*.49,.85,-.125,0]],4);
  }
  for(let j=0;j<(high?6:10);j++){
    const a=j*2.48;
    frond(s,0,.1,0,a,.7+.36*Math.sin(j*3.63),.38+.72*Math.sin(j*.9)**2,j%2?0x297648:0x155c49,j%2?0x84bf52:0x56a64d);
  }
  if(!high)for(let j=0;j<3;j++){
    const x=.25*Math.cos(j*2.4),z=.33*Math.sin(2.4*j);
    s.rod(0x475124,[0,.21,0],[x,1.14,z],.043,.037,5);
    s.oval(j%2?0xffa033:0xe34a26,x,1.2,z,.105,.19,.097,.2,.19,0,0);
  }
  return s.build(.39);
}
function glacier(tall){
  const s=new Shape(661,.12);
  for(let i=0;i<(tall?5:4);i++){
    const a=TAU*i/5,d=i?.449:0,x=Math.sin(a)*d,z=Math.cos(a)*d;
    const h=(i?.66+Math.cos(i*1.73)*.37:1)*(tall?3.87:2.361),r=i?.364:.56;
    const top=[x*1.73+.16,h,z*1.77-.07];
    for(let j=0;j<5;j++){
      const pp=(k,y)=>[x*(1+y)+Math.cos(k*TAU/5)*r*(1-.21*y),y*h,z*(1+y)+Math.sin(k*TAU/5)*r*(1-.21*y)];
      const p=pp(j,.68),q=pp(j+1,.68);
      s.face(pp(j,-.31),pp(j+1,-.31),q,p,[0x277ec1,0x1563a0,0x99edff,0x168ecb,0x49d2ea][j],true);
      s.tri(p,q,top,j%2?0xdfffff:0x7eeafd,true);
      if(j===2)s.rod(0xd3ffff,p,top,.045,.012,4);
    }
  }
  return s.build(.34);
}
export function biomeProps(){
  return {palm:tree(true),fern:tree(false),shard:glacier(false),icewall:glacier(true)};
}
export function wildTile(t){
  const {band,cell,loX,loZ,hiX,hiZ,rnd,rng,here,place}=t;
  const l=Math.sign(loX+hiX),green=l<0,center=l*SIDE;
  for(const pool of band.pools){
    if(!here(pool.x,pool.z))continue;
    const {x,z,r,kind}=pool,g=cell(x,z);
    for(let j=0;j<22;j++){
      const a=TAU*j/22,d=r*rnd(.91,1.112),u=x+Math.cos(a)*d,v=z+Math.sin(a)*d,y=elevation(u,v);
      if(kind==='ice'){
        if(j%5===0)g.rod(0xe2ffff,[u,y+.031,v],[u+1.48,y+.049,v-.62],.026,.01,3);
      }else{
        const c=kind==='poison'?(j%3?0xc2ed36:0xbb60b5):j%2?0x523326:0x42866b;
        g.oval(c,u,y+.035,v,.286,.055,.162,a,0,0,0);
        if(j%3)g.rod(0x668533,[u,y,v],[u-.05,y+rnd(.27,.61),v+.159],.046,.012,4);
      }
    }
  }
  for(let j=0;j<(green?75:49);j++){
    const x=rnd(loX,hiX),z=rnd(loZ,hiZ);
    if(Math.abs(x)<31.46||z>REAR)continue;
    const y=elevation(x,z),g=cell(x,z);
    if(Math.abs(x)>EDGE+1){
      if(j%4===0&&Math.abs(x)<EDGE+14)place(green?'palm':'icewall',x,z,rng()*TAU,rnd(.86,1.43));
      continue;
    }
    if(green){
      if(Math.abs(x-center-Math.sin(z*.153)*1.45)<2.46){
        g.box(0x724f32,x,y+.015,z,.71,.06,.17,.23);
      }else{
        const colors=[0x235444,0x42672a,0x9a9d32,0x588534];
        for(let k=0;k<3;k++){
          const a=k*TAU/3,h=rnd(.22,.68);
          g.tri([x-.154,y-.04,z],[x+.16,y-.053,z+.076],[x+.317*Math.sin(a),y+h,z+.34*Math.cos(a)],colors[(j+k)%4],true);
        }
        if(j%7===0)g.oval(0xff8132,x,y+.357,z,.106,.083,.102,0,0,0,0);
      }
    }else if(j%4){
      const h=rnd(.128,.413);
      g.rod(j%2?0x97d8e8:0xe0ffff,[x,y-.047,z],[x+.145,y+h,z-.076],.138,.024,4);
    }else g.oval(0xccf0f5,x,y-.034,z,.69,.12,.33,-.42,0,0,0);
  }
  if(!green){
    // A blue shelf over a dark chasm, with hairline fractures branching off.
    for(let j=0;j<5;j++){
      let x=rnd(loX,hiX),z=rnd(loZ,hiZ),a=rnd(-1.52,1.52);
      if(x<31.8||z>REAR)continue;
      const g=cell(x,z);
      for(let k=0;k<19;k++){
        a+=rnd(-.92,.92);
        const u=x+Math.sin(a)*.61,v=z+Math.cos(a)*.61;
        if(!here(u,v)||u<31.32)break;
        const h=elevation(x,z),b=elevation(u,v),r=.136*(1-k/22);
        g.rod(0x16436e,[x,h+.01,z],[u,b+.01,v],r*1.38,r*1.27,4);
        g.rod(0x10b6ef,[x,h+r*1.14,z],[u,b+r*1.14,v],r*.73,r*.68,4);
        g.rod(0xa7fcff,[x,h+r*1.69,z],[u,b+r*1.69,v],r*.372,r*.299,4);
        x=u;z=v;
      }
    }
  }
  if(loX<=EDGE*l&&hiX>=EDGE*l){
    for(let j=0;j<12;j++){
      const x=l*(EDGE+1.2),z=loZ+(hiZ-loZ)*j/12;
      if(z>REAR+2)continue;
      place(green?'fern':'shard',x,z,rnd(-3,3),rnd(1.09,1.57));
    }
  }
}
