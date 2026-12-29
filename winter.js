(()=>{var ne=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};function nd(){if(!(!ri||wr))for(;qa.length;){let[i,t]=qa.shift(),e=Ya(i,t);if(!(!Tr.has(e)||ls.has(e))){wr=e,ri.postMessage([i,t]);break}}}function Rh(i){if(ri){Tr=new Set(i.map(([t,e])=>Ya(t,e)));for(let t of ls.keys())Tr.has(t)||ls.delete(t);qa=i.slice(),nd()}}function id(i,t){return ls.has(Ya(i,t))}function sd(i,t){let e=Ya(i,t),n=ls.get(e);return Tr.delete(e),ls.delete(e),n}function od(i){if(!window.Worker||!i||ri)return;let t=()=>{Xa&&(URL.revokeObjectURL(Xa),Xa=null)},e=()=>{ri?.terminate(),ri=null,wr="",ls.clear(),qa=[],Tr.clear(),t()};try{let n=i.src||(Xa=URL.createObjectURL(new Blob([i.textContent],{type:"text/javascript"})));ri=new Worker(n),ri.onerror=s=>{s.preventDefault(),e()},ri.onmessageerror=e,ri.onmessage=({data:s})=>{t(),Tr.has(wr)&&ls.set(wr,s),wr="",nd()},Rh([[0,-1],[0,0],[-1,-1],[1,-1],[-1,0],[1,0],[0,-2],[-1,-2],[1,-2]])}catch{e()}}var ri,wr,Xa,qa,Tr,ls,Ya,rd,Ih=ne(()=>{wr="",qa=[],Tr=new Set,ls=new Map,Ya=(i,t)=>i+"_"+t;rd=()=>!!ri});function ca(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function _1(i,t){return(i%t+t)%t}function Lh(i,t,e){return(1-e)*i+e*t}function Ro(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pp(){let i=Oo("canvas");return i.style.display="block",i}function Hr(i){i in ld||(ld[i]=!0,console.warn(i))}function mp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function y1(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:de,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function zh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function D1(i,t,e,n,s,r,o,a){let l;if(t.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Hi,a),l===null)return null;ll.copy(a),ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,ol);let h=D1(i,t,e,n,sl,rl,ol,Md);if(h){let u=new O;ms.getBarycoord(Md,sl,rl,ol,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,l,c,u,new Kt)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,l,c,u,new Kt)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};ms.getNormal(sl,rl,ol,f.normal),h.face=f,h.barycoord=u}return h}function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function U1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}function fl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function H1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cu(i,t,e,n){let s=J1(n);switch(e){case vu:return i*t;case tc:return i*t/s.components*s.byteLength;case ec:return i*t/s.components*s.byteLength;case yu:return i*t*2/s.components*s.byteLength;case nc:return i*t*2/s.components*s.byteLength;case _u:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case ic:return i*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case sc:case oc:return Math.max(i,8)*Math.max(t,8)/2;case lc:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tc:case Ec:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(i){switch(i){case fi:case pu:return{byteLength:1,components:1};case $r:case mu:case Zr:return{byteLength:2,components:1};case Kl:case Ql:return{byteLength:2,components:4};case ws:case Jl:case di:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Cd,cu,Rd,kl,hu,Ol,wi,Hi,vn,Ve,qi,Js,rr,uu,fu,Id,xs,Pd,Ld,Dd,Ud,Nd,Fd,zd,kd,pl,ml,Od,Bd,Vd,Hd,Gd,Wd,Xd,qd,Yd,Bl,Vl,Hl,Ks,Gl,Wl,Xl,ql,Yl,$d,Zd,Yi,jd,Jd,Kd,Qd,tp,ep,np,du,or,ar,$l,Zl,ia,Br,gs,gl,Sn,ip,sa,hi,jl,Ss,fi,pu,mu,$r,Jl,ws,di,Zr,Kl,Ql,jr,gu,xu,vu,_u,$n,Vr,Jr,tc,ec,yu,nc,ic,ra,oa,aa,la,sc,rc,oc,ac,lc,cc,hc,uc,fc,dc,pc,mc,gc,xc,vc,_c,yc,Mc,bc,Sc,wc,Tc,Ec,Ac,Cc,Rc,Ic,Pc,Fo,xl,dl,eu,nu,iu,sp,rp,Mu,op,$i,Je,Qs,zo,de,Zs,su,ap,lp,cp,bu,hp,up,fp,dp,ru,Ti,Su,ci,ko,Gi,on,Ph,vl,Kt,Ln,O,Dh,ad,Xt,Uh,ld,cd,hd,re,Er,_l,M1,Gr,b1,Fh,xn,Pe,yl,bi,Bo,Ml,nn,Fi,oi,$a,Ar,Cr,Rr,cs,hs,Xs,Io,Za,ja,qs,S1,Po,kh,qn,zi,Oh,Ja,us,Bh,Ka,Vh,bl,le,Ir,ai,w1,T1,fs,Qa,In,ud,fd,Dn,Vo,E1,dd,Pr,ki,tl,Lo,A1,C1,pd,md,gd,xd,R1,Lr,Hh,cn,li,Oi,Gh,Bi,Dr,Ur,vd,Wh,Xh,qh,Yh,$h,Zh,ms,gp,ds,el,It,an,I1,vs,Yn,Oe,nl,P1,_e,Ho,Go,Ee,L1,Xn,Jh,Nr,Pn,Do,je,Be,_d,Ys,il,yd,sl,rl,ol,Kh,al,Md,ll,Ue,_s,xp,N1,F1,ui,Wo,ps,bd,Sd,ln,Fr,zr,Sl,Xo,wl,js,z1,Wr,qo,tr,Tl,Yo,kr,wd,hl,Td,k1,Uo,No,$o,Qh,O1,B1,Mi,$s,V1,ul,ys,Si,Zo,jo,Jo,Wi,Xr,er,nr,wn,Ko,Qo,Xi,El,Al,ir,Cl,Rl,Il,Un,Ms,Pl,Ll,Dl,ta,bs,Ul,Nl,vp,Fl,qr,ea,tu,Ed,Ad,ou,sr,au,Yr,na,zl,Eu,G1,Au,W1,X1,q1,Y1,$1,Z1,j1,lu,Se,aM,Ru=ne(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Cd=0,cu=1,Rd=2,kl=0,hu=1,Ol=2,wi=3,Hi=0,vn=1,Ve=2,qi=0,Js=1,rr=2,uu=3,fu=4,Id=5,xs=100,Pd=101,Ld=102,Dd=103,Ud=104,Nd=200,Fd=201,zd=202,kd=203,pl=204,ml=205,Od=206,Bd=207,Vd=208,Hd=209,Gd=210,Wd=211,Xd=212,qd=213,Yd=214,Bl=0,Vl=1,Hl=2,Ks=3,Gl=4,Wl=5,Xl=6,ql=7,Yl=0,$d=1,Zd=2,Yi=0,jd=1,Jd=2,Kd=3,Qd=4,tp=5,ep=6,np=7,du=300,or=301,ar=302,$l=303,Zl=304,ia=306,Br=1e3,gs=1001,gl=1002,Sn=1003,ip=1004,sa=1005,hi=1006,jl=1007,Ss=1008,fi=1009,pu=1010,mu=1011,$r=1012,Jl=1013,ws=1014,di=1015,Zr=1016,Kl=1017,Ql=1018,jr=1020,gu=35902,xu=35899,vu=1021,_u=1022,$n=1023,Vr=1026,Jr=1027,tc=1028,ec=1029,yu=1030,nc=1031,ic=1033,ra=33776,oa=33777,aa=33778,la=33779,sc=35840,rc=35841,oc=35842,ac=35843,lc=36196,cc=37492,hc=37496,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,xc=37814,vc=37815,_c=37816,yc=37817,Mc=37818,bc=37819,Sc=37820,wc=37821,Tc=36492,Ec=36494,Ac=36495,Cc=36283,Rc=36284,Ic=36285,Pc=36286,Fo=2300,xl=2301,dl=2302,eu=2400,nu=2401,iu=2402,sp=3200,rp=3201,Mu=0,op=1,$i="",Je="srgb",Qs="srgb-linear",zo="linear",de="srgb",Zs=7680,su=519,ap=512,lp=513,cp=514,bu=515,hp=516,up=517,fp=518,dp=519,ru=35044,Ti=35048,Su="300 es",ci=2e3,ko=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=Math.PI/180,vl=180/Math.PI;Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==m||h!==g){let p=1-a,d=l*f+c*m+h*g+u*x,w=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let S=Math.sqrt(T),v=Math.atan2(S,d*w);p=Math.sin(p*v)/S,a=Math.sin(a*v)/S}let _=a*w;if(l=l*p+f*_,c=c*p+m*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*f,t[e+1]=l*g+h*f+c*u-a*m,t[e+2]=c*g+h*m+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new O,ad=new Ln,Xt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],x=s[0],p=s[3],d=s[6],w=s[1],T=s[4],_=s[7],S=s[2],v=s[5],M=s[8];return r[0]=o*x+a*w+l*S,r[3]=o*p+a*T+l*v,r[6]=o*d+a*_+l*M,r[1]=c*x+h*w+u*S,r[4]=c*p+h*T+u*v,r[7]=c*d+h*_+u*M,r[2]=f*x+m*w+g*S,r[5]=f*p+m*T+g*v,r[8]=f*d+m*_+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,g=e*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uh.makeScale(t,e)),this}rotate(t){return this.premultiply(Uh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uh=new Xt;ld={};cd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re=y1();_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Er===void 0&&(Er=Oo("canvas")),Er.width=t.width,Er.height=t.height;let s=Er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},M1=0,Gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nh(s[o].image)):r.push(Nh(s[o]))}else r=Nh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};b1=0,Fh=new O,xn=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gs,s=gs,r=hi,o=Ss,a=$n,l=fi,c=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=ca(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=du;xn.DEFAULT_ANISOTROPY=1;Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,_=(m+1)/2,S=(d+1)/2,v=(h+f)/4,M=(u+x)/4,A=(g+p)/4;return T>_&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=v/n,r=M/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=A/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(u-x)/w,this.z=(f-h)/w,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new xn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bo=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ml=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),Za.subVectors(this.max,Io),Ar.subVectors(t.a,Io),Cr.subVectors(t.b,Io),Rr.subVectors(t.c,Io),cs.subVectors(Cr,Ar),hs.subVectors(Rr,Cr),Xs.subVectors(Ar,Rr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Xs.z,Xs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Xs.z,0,-Xs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Xs.y,Xs.x,0];return!zh(e,Ar,Cr,Rr,Za)||(e=[1,0,0,0,1,0,0,0,1],!zh(e,Ar,Cr,Rr,Za))?!1:(ja.crossVectors(cs,hs),e=[ja.x,ja.y,ja.z],zh(e,Ar,Cr,Rr,Za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new O,new O,new O,new O,new O,new O,new O,new O],oi=new O,$a=new nn,Ar=new O,Cr=new O,Rr=new O,cs=new O,hs=new O,Xs=new O,Io=new O,Za=new O,ja=new O,qs=new O;S1=new nn,Po=new O,kh=new O,qn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):S1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);let e=Po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(kh)),this.expandByPoint(Po.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zi=new O,Oh=new O,Ja=new O,us=new O,Bh=new O,Ka=new O,Vh=new O,bl=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oh.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),us.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ja),a=us.dot(this.direction),l=-us.dot(Ja),c=us.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oh).addScaledVector(Ja,f),m}intersectSphere(t,e){zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){Bh.subVectors(e,t),Ka.subVectors(n,t),Vh.crossVectors(Bh,Ka);let o=this.direction.dot(Vh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;us.subVectors(this.origin,t);let l=a*this.direction.dot(Ka.crossVectors(us,Ka));if(l<0)return null;let c=a*this.direction.dot(Bh.cross(us));if(c<0||l+c>o)return null;let h=-a*us.dot(Vh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,m,g,x,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,m,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(w1,t,T1)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),fs.crossVectors(n,In),fs.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),fs.crossVectors(n,In)),fs.normalize(),Qa.crossVectors(In,fs),s[0]=fs.x,s[4]=Qa.x,s[8]=In.x,s[1]=fs.y,s[5]=Qa.y,s[9]=In.y,s[2]=fs.z,s[6]=Qa.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],x=n[6],p=n[10],d=n[14],w=n[3],T=n[7],_=n[11],S=n[15],v=s[0],M=s[4],A=s[8],y=s[12],b=s[1],R=s[5],P=s[9],D=s[13],F=s[2],H=s[6],X=s[10],k=s[14],N=s[3],$=s[7],J=s[11],nt=s[15];return r[0]=o*v+a*b+l*F+c*N,r[4]=o*M+a*R+l*H+c*$,r[8]=o*A+a*P+l*X+c*J,r[12]=o*y+a*D+l*k+c*nt,r[1]=h*v+u*b+f*F+m*N,r[5]=h*M+u*R+f*H+m*$,r[9]=h*A+u*P+f*X+m*J,r[13]=h*y+u*D+f*k+m*nt,r[2]=g*v+x*b+p*F+d*N,r[6]=g*M+x*R+p*H+d*$,r[10]=g*A+x*P+p*X+d*J,r[14]=g*y+x*D+p*k+d*nt,r[3]=w*v+T*b+_*F+S*N,r[7]=w*M+T*R+_*H+S*$,r[11]=w*A+T*P+_*X+S*J,r[15]=w*y+T*D+_*k+S*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],x=t[7],p=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*m-n*l*m)+x*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+p*(+e*c*u-e*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],x=t[13],p=t[14],d=t[15],w=u*p*c-x*f*c+x*l*m-a*p*m-u*l*d+a*f*d,T=g*f*c-h*p*c-g*l*m+o*p*m+h*l*d-o*f*d,_=h*x*c-g*u*c+g*a*m-o*x*m-h*a*d+o*u*d,S=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,v=e*w+n*T+s*_+r*S;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=w*M,t[1]=(x*f*r-u*p*r-x*s*m+n*p*m+u*s*d-n*f*d)*M,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*d+n*l*d)*M,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*m-n*l*m)*M,t[4]=T*M,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*d+e*f*d)*M,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*d-e*l*d)*M,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*m+e*l*m)*M,t[8]=_*M,t[9]=(g*u*r-h*x*r-g*n*m+e*x*m+h*n*d-e*u*d)*M,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*d+e*a*d)*M,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*m-e*a*m)*M,t[12]=S*M,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*p+e*u*p)*M,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*p-e*a*p)*M,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,g=r*u,x=o*h,p=o*u,d=a*u,w=l*c,T=l*h,_=l*u,S=n.x,v=n.y,M=n.z;return s[0]=(1-(x+d))*S,s[1]=(m+_)*S,s[2]=(g-T)*S,s[3]=0,s[4]=(m-_)*v,s[5]=(1-(f+d))*v,s[6]=(p+w)*v,s[7]=0,s[8]=(g+T)*M,s[9]=(p-w)*M,s[10]=(1-(f+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ir.set(s[0],s[1],s[2]).length(),o=Ir.set(s[4],s[5],s[6]).length(),a=Ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);let c=1/r,h=1/o,u=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ci)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ko)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ci)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ko)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ir=new O,ai=new le,w1=new O(0,0,0),T1=new O(1,1,1),fs=new O,Qa=new O,In=new O,ud=new le,fd=new Ln,Dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ud,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fd.setFromEuler(this),this.setFromQuaternion(fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},E1=0,dd=new O,Pr=new Ln,ki=new le,tl=new O,Lo=new O,A1=new O,C1=new Ln,pd=new O(1,0,0),md=new O(0,1,0),gd=new O(0,0,1),xd={type:"added"},R1={type:"removed"},Lr={type:"childadded",child:null},Hh={type:"childremoved",child:null},cn=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Dn,n=new Ln,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Xt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(pd,t)}rotateY(t){return this.rotateOnAxis(md,t)}rotateZ(t){return this.rotateOnAxis(gd,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pd,t)}translateY(t){return this.translateOnAxis(md,t)}translateZ(t){return this.translateOnAxis(gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Lo,tl,this.up):ki.lookAt(tl,Lo,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(ki),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xd),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R1),Hh.child=t,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xd),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,A1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,C1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new O(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;li=new O,Oi=new O,Gh=new O,Bi=new O,Dr=new O,Ur=new O,vd=new O,Wh=new O,Xh=new O,qh=new O,Yh=new Pe,$h=new Pe,Zh=new Pe,ms=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Oi.subVectors(n,e),Gh.subVectors(t,e);let o=li.dot(li),a=li.dot(Oi),l=li.dot(Gh),c=Oi.dot(Oi),h=Oi.dot(Gh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yh.setScalar(0),$h.setScalar(0),Zh.setScalar(0),Yh.fromBufferAttribute(t,e),$h.fromBufferAttribute(t,n),Zh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yh,r.x),o.addScaledVector($h,r.y),o.addScaledVector(Zh,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Oi.subVectors(t,e),li.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),li.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,n),Ur.subVectors(r,n),Wh.subVectors(t,n);let l=Dr.dot(Wh),c=Ur.dot(Wh);if(l<=0&&c<=0)return e.copy(n);Xh.subVectors(t,s);let h=Dr.dot(Xh),u=Ur.dot(Xh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Dr,o);qh.subVectors(t,r);let m=Dr.dot(qh),g=Ur.dot(qh);if(g>=0&&m<=g)return e.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ur,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return vd.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(vd,a);let d=1/(p+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},el={h:0,s:0,l:0};It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=_1(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jh(o,r,t+1/3),this.g=jh(o,r,t),this.b=jh(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return re.workingToColorSpace(an.copy(this),t),Math.round(ie(an.r*255,0,255))*65536+Math.round(ie(an.g*255,0,255))*256+Math.round(ie(an.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Je){re.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(el);let n=Lh(ds.h,el.h,e),s=Lh(ds.s,el.s,e),r=Lh(ds.l,el.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new It;It.NAMES=gp;I1=0,vs=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=Js,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pl&&(n.blendSrc=this.blendSrc),this.blendDst!==ml&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yn=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Oe=new O,nl=new Kt,P1=0,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ro(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ro(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ro(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ro(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ro(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ru&&(t.usage=this.usage),t}},Ho=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Go=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Ee=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},L1=0,Xn=new le,Jh=new cn,Nr=new O,Pn=new nn,Do=new nn,je=new O,Be=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?Go:Ho)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Jh.lookAt(t),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Pn.min,Do.min),Pn.expandByPoint(je),je.addVectors(Pn.max,Do.max),Pn.expandByPoint(je)):(Pn.expandByPoint(Do.min),Pn.expandByPoint(Do.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(t,c),je.add(Nr)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new O,l[A]=new O;let c=new O,h=new O,u=new O,f=new Kt,m=new Kt,g=new Kt,x=new O,p=new O;function d(A,y,b){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),m.sub(f),g.sub(f);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(R),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),a[A].add(x),a[y].add(x),a[b].add(x),l[A].add(p),l[y].add(p),l[b].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,y=w.length;A<y;++A){let b=w[A],R=b.start,P=b.count;for(let D=R,F=R+P;D<F;D+=3)d(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let T=new O,_=new O,S=new O,v=new O;function M(A){S.fromBufferAttribute(s,A),v.copy(S);let y=a[A];T.copy(y),T.sub(S.multiplyScalar(S.dot(y))).normalize(),_.crossVectors(v,y);let R=_.dot(l[A])<0?-1:1;o.setXYZW(A,T.x,T.y,T.z,R)}for(let A=0,y=w.length;A<y;++A){let b=w[A],R=b.start,P=b.count;for(let D=R,F=R+P;D<F;D+=3)M(t.getX(D+0)),M(t.getX(D+1)),M(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new _e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_d=new le,Ys=new bl,il=new qn,yd=new O,sl=new O,rl=new O,ol=new O,Kh=new O,al=new O,Md=new O,ll=new O,Ue=class extends cn{constructor(t=new Be,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Kh.fromBufferAttribute(u,t),o?al.addScaledVector(Kh,h):al.addScaledVector(Kh.sub(e),h))}e.add(al)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(il.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(il,yd)===null||Ys.origin.distanceToSquared(yd)>(t.far-t.near)**2))&&(_d.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(_d),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],w=Math.max(p.start,m.start),T=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=w,S=T;_<S;_+=3){let v=a.getX(_),M=a.getX(_+1),A=a.getX(_+2);s=cl(this,d,t,n,c,h,u,v,M,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let w=a.getX(p),T=a.getX(p+1),_=a.getX(p+2);s=cl(this,o,t,n,c,h,u,w,T,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],w=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=w,S=T;_<S;_+=3){let v=_,M=_+1,A=_+2;s=cl(this,d,t,n,c,h,u,v,M,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let w=p,T=p+1,_=p+2;s=cl(this,o,t,n,c,h,u,w,T,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};_s=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(x,p,d,w,T,_,S,v,M,A,y){let b=_/M,R=S/A,P=_/2,D=S/2,F=v/2,H=M+1,X=A+1,k=0,N=0,$=new O;for(let J=0;J<X;J++){let nt=J*R-D;for(let ft=0;ft<H;ft++){let wt=ft*b-P;$[x]=wt*w,$[p]=nt*T,$[d]=F,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[d]=v>0?1:-1,h.push($.x,$.y,$.z),u.push(ft/M),u.push(1-J/A),k+=1}}for(let J=0;J<A;J++)for(let nt=0;nt<M;nt++){let ft=f+nt+H*J,wt=f+nt+H*(J+1),Qt=f+(nt+1)+H*(J+1),$t=f+(nt+1)+H*J;l.push(ft,wt,$t),l.push(wt,Qt,$t),N+=6}a.addGroup(m,N,y),m+=N,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};xp={clone:lr,merge:hn},N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=F1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=U1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wo=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new O,bd=new Kt,Sd=new Kt,ln=class extends Wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(Ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,bd,Sd),e.subVectors(Sd,bd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ph*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fr=-90,zr=1,Sl=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Fr,zr,t,e);s.layers=this.layers,this.add(s);let r=new ln(Fr,zr,t,e);r.layers=this.layers,this.add(r);let o=new ln(Fr,zr,t,e);o.layers=this.layers,this.add(o);let a=new ln(Fr,zr,t,e);a.layers=this.layers,this.add(a);let l=new ln(Fr,zr,t,e);l.layers=this.layers,this.add(l);let c=new ln(Fr,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends xn{constructor(t=[],e=or,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wl=class extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _s(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:qi});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===Ss&&(e.minFilter=hi),new Sl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},js=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},z1={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new js,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new js,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new js,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new js;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Tl=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Sn,h=Sn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yo=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new le,wd=new le,hl=[],Td=new nn,k1=new le,Uo=new Ue,No=new qn,$o=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,k1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Td.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),No.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(No)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(n),t.ray.intersectsSphere(No)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),wd.multiplyMatrices(n,kr),Uo.matrixWorld=wd,Uo.raycast(t,hl);for(let o=0,a=hl.length;o<a;o++){let l=hl[o];l.instanceId=r,l.object=this,e.push(l)}hl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tl(new Float32Array(s*this.count),s,this.count,tc,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qh=new O,O1=new O,B1=new Xt,Mi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qh.subVectors(n,e).cross(O1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Qh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||B1.getNormalMatrix(t),s=this.coplanarPoint(Qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new qn,V1=new Kt(.5,.5),ul=new O,ys=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],m=r[7],g=r[8],x=r[9],p=r[10],d=r[11],w=r[12],T=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,m-h,d-g,S-w).normalize(),s[1].setComponents(c+o,m+h,d+g,S+w).normalize(),s[2].setComponents(c+a,m+u,d+x,S+T).normalize(),s[3].setComponents(c-a,m-u,d-x,S-T).normalize(),n)s[4].setComponents(l,f,p,_).normalize(),s[5].setComponents(c-l,m-f,d-p,S-_).normalize();else if(s[4].setComponents(c-l,m-f,d-p,S-_).normalize(),e===ci)s[5].setComponents(c+l,m+f,d+p,S+_).normalize();else if(e===ko)s[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);let e=V1.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ul.x=s.normal.x>0?t.max.x:t.min.x,ul.y=s.normal.y>0?t.max.y:t.min.y,ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Si=class extends xn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zo=class extends xn{constructor(t,e,n=ws,s,r,o,a=Sn,l=Sn,c,h=Vr,u=1){if(h!==Vr&&h!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jo=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jo=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new Kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wi=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,x=[],p=n/2,d=0;w(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(m,2));function w(){let _=new O,S=new O,v=0,M=(e-t)/n;for(let A=0;A<=r;A++){let y=[],b=A/r,R=b*(e-t)+t;for(let P=0;P<=s;P++){let D=P/s,F=D*l+a,H=Math.sin(F),X=Math.cos(F);S.x=R*H,S.y=-b*n+p,S.z=R*X,u.push(S.x,S.y,S.z),_.set(H,M,X).normalize(),f.push(_.x,_.y,_.z),m.push(D,1-b),y.push(g++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let b=x[y][A],R=x[y+1][A],P=x[y+1][A+1],D=x[y][A+1];(t>0||y!==0)&&(h.push(b,R,D),v+=3),(e>0||y!==r-1)&&(h.push(R,P,D),v+=3)}c.addGroup(d,v,0),d+=v}function T(_){let S=g,v=new Kt,M=new O,A=0,y=_===!0?t:e,b=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*b,0),f.push(0,b,0),m.push(.5,.5),g++;let R=g;for(let P=0;P<=s;P++){let F=P/s*l+a,H=Math.cos(F),X=Math.sin(F);M.x=y*X,M.y=p*b,M.z=y*H,u.push(M.x,M.y,M.z),f.push(0,b,0),v.x=H*.5+.5,v.y=X*.5*b+.5,m.push(v.x,v.y),g++}for(let P=0;P<s;P++){let D=S+P,F=R+P;_===!0?h.push(F,F+1,D):h.push(F+1,F,D),A+=3}c.addGroup(d,A,_===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xr=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let T=new O,_=new O,S=new O;for(let v=0;v<e.length;v+=3)m(e[v+0],T),m(e[v+1],_),m(e[v+2],S),l(T,_,S,w)}function l(w,T,_,S){let v=S+1,M=[];for(let A=0;A<=v;A++){M[A]=[];let y=w.clone().lerp(_,A/v),b=T.clone().lerp(_,A/v),R=v-A;for(let P=0;P<=R;P++)P===0&&A===v?M[A][P]=y:M[A][P]=y.clone().lerp(b,P/R)}for(let A=0;A<v;A++)for(let y=0;y<2*(v-A)-1;y++){let b=Math.floor(y/2);y%2===0?(f(M[A][b+1]),f(M[A+1][b]),f(M[A][b])):(f(M[A][b+1]),f(M[A+1][b+1]),f(M[A+1][b]))}}function c(w){let T=new O;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(w),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function h(){let w=new O;for(let T=0;T<r.length;T+=3){w.x=r[T+0],w.y=r[T+1],w.z=r[T+2];let _=p(w)/2/Math.PI+.5,S=d(w)/Math.PI+.5;o.push(_,1-S)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let T=o[w+0],_=o[w+2],S=o[w+4],v=Math.max(T,_,S),M=Math.min(T,_,S);v>.9&&M<.1&&(T<.2&&(o[w+0]+=1),_<.2&&(o[w+2]+=1),S<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function m(w,T){let _=w*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function g(){let w=new O,T=new O,_=new O,S=new O,v=new Kt,M=new Kt,A=new Kt;for(let y=0,b=0;y<r.length;y+=9,b+=6){w.set(r[y+0],r[y+1],r[y+2]),T.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),v.set(o[b+0],o[b+1]),M.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),S.copy(w).add(T).add(_).divideScalar(3);let R=p(S);x(v,b+0,w,R),x(M,b+2,T,R),x(A,b+4,_,R)}}function x(w,T,_,S){S<0&&w.x===1&&(o[T]=w.x-1),_.x===0&&_.z===0&&(o[T]=S/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},er=class i extends Xr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},nr=class i extends Xr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},wn=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let w=d*f-o;for(let T=0;T<c;T++){let _=T*u-r;g.push(_,-w,0),x.push(0,0,1),p.push(T/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){let T=w+c*d,_=w+c*(d+1),S=w+1+c*(d+1),v=w+1+c*d;m.push(T,_,v),m.push(_,S,v)}this.setIndex(m),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ko=class i extends Be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,m=new O,g=new Kt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let d=r+p/n*o;m.x=u*Math.cos(d),m.y=u*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let d=0;d<n;d++){let w=d+p,T=w,_=w+n+1,S=w+n+2,v=w+1;a.push(T,_,v),a.push(_,S,v)}}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Qo=class i extends Xr{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xi=class extends vs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},El=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=t,a=2*e-n;break;case iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:o=t,l=2*n-e;break;case iu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,d=-f*p+2*f*x-f*g,w=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,T=(-1-m)*p+(1.5+m)*x+.5*g,_=m*p-m*x;for(let S=0;S!==a;++S)r[S]=d*o[h+S]+w*o[c+S]+T*o[l+S]+_*o[u+S];return r}},Rl=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Il=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fl(e,this.TimeBufferType),this.values=fl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fl(t.times,Array),values:fl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&H1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=xl;Ms=class extends Un{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Fo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;Pl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Pl.prototype.ValueTypeName="color";Ll=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="number";Dl=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},ta=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;bs=class extends Un{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Fo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;Ul=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="vector";Nl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vp=new Nl,Fl=class{constructor(t){this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fl.DEFAULT_MATERIAL_NAME="__DEFAULT";qr=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ea=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},tu=new le,Ed=new O,Ad=new O,ou=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},sr=class extends Wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends ou{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new au}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},na=class extends qr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},zl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Eu="\\[\\]\\.:\\/",G1=new RegExp("["+Eu+"]","g"),Au="[^"+Eu+"]",W1="[^"+Eu.replace("\\.","")+"]",X1=/((?:WC+[\/:])*)/.source.replace("WC",Au),q1=/(WCOD+)?/.source.replace("WCOD",W1),Y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),$1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),Z1=new RegExp("^"+X1+q1+Y1+$1+"$"),j1=["material","materials","bones","map"],lu=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G1,"")}static parseTrackName(t){let e=Z1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);j1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=lu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];aM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Hp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Q1(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function Uv(i,t,e,n,s,r,o){let a=new It(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?e:t).get(_)),_}function x(T){let _=!1,S=g(T);S===null?d(a,l):S&&S.isColor&&(d(S,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(T,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===ia)?(h===void 0&&(h=new Ue(new _s(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:lr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cr.copy(_.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(cr)),h.material.toneMapped=re.getTransfer(S.colorSpace)!==de,(u!==S||f!==S.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,m=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ue(new wn(2,2),new ui({name:"BackgroundMaterial",uniforms:lr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=re.getTransfer(S.colorSpace)!==de,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,m=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,_){T.getRGB(Lc,Tu(i)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,_,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(a,l)},render:x,addToRenderList:p,dispose:w}}function Nv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,R,P,D,F){let H=!1,X=u(D,P,R);r!==X&&(r=X,c(r.object)),H=m(b,D,P,F),H&&g(b,D,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,R,P,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,R,P){let D=P.wireframe===!0,F=n[b.id];F===void 0&&(F={},n[b.id]=F);let H=F[R.id];H===void 0&&(H={},F[R.id]=H);let X=H[D];return X===void 0&&(X=f(l()),H[D]=X),X}function f(b){let R=[],P=[],D=[];for(let F=0;F<e;F++)R[F]=0,P[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:D,object:b,attributes:{},index:null}}function m(b,R,P,D){let F=r.attributes,H=R.attributes,X=0,k=P.getAttributes();for(let N in k)if(k[N].location>=0){let J=F[N],nt=H[N];if(nt===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),J===void 0||J.attribute!==nt||nt&&J.data!==nt.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function g(b,R,P,D){let F={},H=R.attributes,X=0,k=P.getAttributes();for(let N in k)if(k[N].location>=0){let J=H[N];J===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let nt={};nt.attribute=J,J&&J.data&&(nt.data=J.data),F[N]=nt,X++}r.attributes=F,r.attributesNum=X,r.index=D}function x(){let b=r.newAttributes;for(let R=0,P=b.length;R<P;R++)b[R]=0}function p(b){d(b,0)}function d(b,R){let P=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;P[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),F[b]!==R&&(i.vertexAttribDivisor(b,R),F[b]=R)}function w(){let b=r.newAttributes,R=r.enabledAttributes;for(let P=0,D=R.length;P<D;P++)R[P]!==b[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function T(b,R,P,D,F,H,X){X===!0?i.vertexAttribIPointer(b,R,P,F,H):i.vertexAttribPointer(b,R,P,D,F,H)}function _(b,R,P,D){x();let F=D.attributes,H=P.getAttributes(),X=R.defaultAttributeValues;for(let k in H){let N=H[k];if(N.location>=0){let $=F[k];if($===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){let J=$.normalized,nt=$.itemSize,ft=t.get($);if(ft===void 0)continue;let wt=ft.buffer,Qt=ft.type,$t=ft.bytesPerElement,Z=Qt===i.INT||Qt===i.UNSIGNED_INT||$.gpuType===Jl;if($.isInterleavedBufferAttribute){let K=$.data,rt=K.stride,pt=$.offset;if(K.isInstancedInterleavedBuffer){for(let _t=0;_t<N.locationSize;_t++)d(N.location+_t,K.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _t=0;_t<N.locationSize;_t++)p(N.location+_t);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let _t=0;_t<N.locationSize;_t++)T(N.location+_t,nt/N.locationSize,Qt,J,rt*$t,(pt+nt/N.locationSize*_t)*$t,Z)}else{if($.isInstancedBufferAttribute){for(let K=0;K<N.locationSize;K++)d(N.location+K,$.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let K=0;K<N.locationSize;K++)p(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let K=0;K<N.locationSize;K++)T(N.location+K,nt/N.locationSize,Qt,J,nt*$t,nt/N.locationSize*K*$t,Z)}}else if(X!==void 0){let J=X[k];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(N.location,J);break;case 3:i.vertexAttrib3fv(N.location,J);break;case 4:i.vertexAttrib4fv(N.location,J);break;default:i.vertexAttrib1fv(N.location,J)}}}}w()}function S(){A();for(let b in n){let R=n[b];for(let P in R){let D=R[P];for(let F in D)h(D[F].object),delete D[F];delete R[P]}delete n[b]}}function v(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let P in R){let D=R[P];for(let F in D)h(D[F].object),delete D[F];delete R[P]}delete n[b.id]}function M(b){for(let R in n){let P=n[R];if(P[b.id]===void 0)continue;let D=P[b.id];for(let F in D)h(D[F].object),delete D[F];delete P[b.id]}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function Fv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function l(c,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==$n&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let A=M===Zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==fi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==di&&!A)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:S,maxSamples:v}}function kv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mi,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,T=w*4,_=d.clippingState||null;l.value=_,_=h(g,f,T,m);for(let S=0;S!==T;++S)_[S]=e[S];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let d=m+x*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let T=0,_=m;T!==x;++T,_+=4)o.copy(u[T]).applyMatrix4(w,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Ov(i){let t=new WeakMap;function e(o,a){return a===$l?o.mapping=or:a===Zl&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$l||a===Zl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function Vv(i){let t=[],e=[],n=[],s=i,r=i-Qr+1+_p.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Qr?l=_p[o-i+Qr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,d=1,w=new Float32Array(x*g*m),T=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let v=0;v<m;v++){let M=v%3*2/3-1,A=v>2?0:-1,y=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];w.set(y,x*g*v),T.set(f,p*g*v);let b=[v,v,v,v,v,v];_.set(b,d*g*v)}let S=new Be;S.setAttribute("position",new _e(w,x)),S.setAttribute("uv",new _e(T,p)),S.setAttribute("faceIndex",new _e(_,d)),t.push(S),s>Qr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bp(i,t,e){let n=new bi(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hv(i,t,e){let n=new Float32Array(fr),s=new O(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Sp(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function wp(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Wu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===$l||l===Zl,h=l===or||l===ar;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Nc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Nc(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xv(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(u){let f=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let w=m.array;x=m.version;for(let T=0,_=w.length;T<_;T+=3){let S=w[T+0],v=w[T+1],M=w[T+2];f.push(S,v,v,M,M,S)}}else if(g!==void 0){let w=g.array;x=g.version;for(let T=0,_=w.length/3-1;T<_;T+=3){let S=T+0,v=T+1,M=T+2;f.push(S,v,v,M,M,S)}}else return;let p=new(wu(f)?Go:Ho)(f,1);p.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*o,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,n,1)}function u(f,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,g);let d=0;for(let w=0;w<g;w++)d+=m[w]*x[w];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $v(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],T=0;m===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let _=a.attributes.position.count*T,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let v=new Float32Array(_*S*4*u),M=new Bo(v,_,S,u);M.type=di,M.needsUpdate=!0;let A=T*4;for(let b=0;b<u;b++){let R=p[b],P=d[b],D=w[b],F=_*S*4*b;for(let H=0;H<R.count;H++){let X=H*A;m===!0&&(s.fromBufferAttribute(R,H),v[F+X+0]=s.x,v[F+X+1]=s.y,v[F+X+2]=s.z,v[F+X+3]=0),g===!0&&(s.fromBufferAttribute(P,H),v[F+X+4]=s.x,v[F+X+5]=s.y,v[F+X+6]=s.z,v[F+X+7]=0),x===!0&&(s.fromBufferAttribute(D,H),v[F+X+8]=s.x,v[F+X+9]=s.y,v[F+X+10]=s.z,v[F+X+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new Kt(_,S)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Zv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=Ap[t];e===void 0&&(e=new Int32Array(t),Ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function t2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Ip.set(n),i.uniformMatrix2fv(this.addr,!1,Ip),$e(e,n)}}function e2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Rp.set(n),i.uniformMatrix3fv(this.addr,!1,Rp),$e(e,n)}}function n2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Cp.set(n),i.uniformMatrix4fv(this.addr,!1,Cp),$e(e,n)}}function i2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function r2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function o2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function a2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function c2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function u2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tp.compareFunction=bu,r=Tp):r=Gp,e.setTexture2D(t||r,s)}function f2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xp,s)}function d2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qp,s)}function p2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wp,s)}function m2(i){switch(i){case 5126:return jv;case 35664:return Jv;case 35665:return Kv;case 35666:return Qv;case 35674:return t2;case 35675:return e2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return s2;case 35668:case 35672:return r2;case 35669:case 35673:return o2;case 5125:return a2;case 36294:return l2;case 36295:return c2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}function g2(i,t){i.uniform1fv(this.addr,t)}function x2(i,t){let e=eo(t,this.size,2);i.uniform2fv(this.addr,e)}function v2(i,t){let e=eo(t,this.size,3);i.uniform3fv(this.addr,e)}function _2(i,t){let e=eo(t,this.size,4);i.uniform4fv(this.addr,e)}function y2(i,t){let e=eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M2(i,t){let e=eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b2(i,t){let e=eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S2(i,t){i.uniform1iv(this.addr,t)}function w2(i,t){i.uniform2iv(this.addr,t)}function T2(i,t){i.uniform3iv(this.addr,t)}function E2(i,t){i.uniform4iv(this.addr,t)}function A2(i,t){i.uniform1uiv(this.addr,t)}function C2(i,t){i.uniform2uiv(this.addr,t)}function R2(i,t){i.uniform3uiv(this.addr,t)}function I2(i,t){i.uniform4uiv(this.addr,t)}function P2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gp,r[o])}function L2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xp,r[o])}function D2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qp,r[o])}function U2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wp,r[o])}function N2(i){switch(i){case 5126:return g2;case 35664:return x2;case 35665:return v2;case 35666:return _2;case 35674:return y2;case 35675:return M2;case 35676:return b2;case 5124:case 35670:return S2;case 35667:case 35671:return w2;case 35668:case 35672:return T2;case 35669:case 35673:return E2;case 5125:return A2;case 36294:return C2;case 36295:return R2;case 36296:return I2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return D2;case 36289:case 36303:case 36311:case 36292:return U2}}function Pp(i,t){i.seq.push(t),i.map[t.id]=t}function F2(i,t,e){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),o=Nu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pp(e,c===void 0?new Fu(a,i,t):new zu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ku(a),Pp(e,u)),e=u}}}function Lp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function O2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function B2(i){re._getMatrix(Dp,re.workingColorSpace,i);let t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Up(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O2(i.getShaderSource(t),a)}else return r}function V2(i,t){let e=B2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H2(i,t){let e;switch(t){case jd:e="Linear";break;case Jd:e="Reinhard";break;case Kd:e="Cineon";break;case Qd:e="ACESFilmic";break;case ep:e="AgX";break;case np:e="Neutral";break;case tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function G2(){re.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function X2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ha(i){return i!==""}function Np(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ou(i){return i.replace(Y2,Z2)}function Z2(i,t){let e=qt[t];if(e===void 0){let n=$2.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ou(e)}function zp(i){return i.replace(j2,J2)}function J2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function Q2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function e_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case $d:t="ENVMAP_BLENDING_MIX";break;case Zd:t="ENVMAP_BLENDING_ADD";break}return t}function n_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function i_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=K2(e),c=Q2(e),h=t_(e),u=e_(e),f=n_(e),m=W2(e),g=X2(r),x=s.createProgram(),p,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ha).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ha).join(`
`),d.length>0&&(d+=`
`)):(p=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),d=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Yi?H2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,V2("linearToOutputTexel",e.outputColorSpace),G2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=Ou(o),o=Np(o,e),o=Fp(o,e),a=Ou(a),a=Np(a,e),a=Fp(a,e),o=zp(o),a=zp(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=w+p+o,_=w+d+a,S=Lp(s,s.VERTEX_SHADER,T),v=Lp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,v),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",F=s.getShaderInfoLog(v)||"",H=P.trim(),X=D.trim(),k=F.trim(),N=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,v);else{let J=Up(s,S,"vertex"),nt=Up(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+J+`
`+nt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(X===""||k==="")&&($=!1);$&&(R.diagnostics={runnable:N,programLog:H,vertexShader:{log:X,prefix:p},fragmentShader:{log:k,prefix:d}})}s.deleteShader(S),s.deleteShader(v),A=new to(s,x),y=q2(s,x)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,z2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=v,this}function r_(i,t,e,n,s,r,o){let a=new Vo,l=new Bu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,b,R,P,D){let F=P.fog,H=D.geometry,X=y.isMeshStandardMaterial?P.environment:null,k=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),N=k&&k.mapping===ia?k.image.height:null,$=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nt=J!==void 0?J.length:0,ft=0;H.morphAttributes.position!==void 0&&(ft=1),H.morphAttributes.normal!==void 0&&(ft=2),H.morphAttributes.color!==void 0&&(ft=3);let wt,Qt,$t,Z;if($){let fe=Ei[$];wt=fe.vertexShader,Qt=fe.fragmentShader}else wt=y.vertexShader,Qt=y.fragmentShader,l.update(y),$t=l.getVertexShaderID(y),Z=l.getFragmentShaderID(y);let K=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),pt=D.isInstancedMesh===!0,_t=D.isBatchedMesh===!0,te=!!y.map,rn=!!y.matcap,L=!!k,we=!!y.aoMap,Wt=!!y.lightMap,zt=!!y.bumpMap,Mt=!!y.normalMap,Te=!!y.displacementMap,bt=!!y.emissiveMap,Jt=!!y.metalnessMap,Ze=!!y.roughnessMap,De=y.anisotropy>0,I=y.clearcoat>0,E=y.dispersion>0,V=y.iridescence>0,Y=y.sheen>0,Q=y.transmission>0,q=De&&!!y.anisotropyMap,At=I&&!!y.clearcoatMap,ot=I&&!!y.clearcoatNormalMap,St=I&&!!y.clearcoatRoughnessMap,Tt=V&&!!y.iridescenceMap,it=V&&!!y.iridescenceThicknessMap,ut=Y&&!!y.sheenColorMap,Ft=Y&&!!y.sheenRoughnessMap,Et=!!y.specularMap,ct=!!y.specularColorMap,Zt=!!y.specularIntensityMap,U=Q&&!!y.transmissionMap,st=Q&&!!y.thicknessMap,at=!!y.gradientMap,xt=!!y.alphaMap,tt=y.alphaTest>0,j=!!y.alphaHash,yt=!!y.extensions,Ht=Yi;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let Me={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:wt,fragmentShader:Qt,defines:y.defines,customVertexShaderID:$t,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:_t,batchingColor:_t&&D._colorsTexture!==null,instancing:pt,instancingColor:pt&&D.instanceColor!==null,instancingMorph:pt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Qs,alphaToCoverage:!!y.alphaToCoverage,map:te,matcap:rn,envMap:L,envMapMode:L&&k.mapping,envMapCubeUVHeight:N,aoMap:we,lightMap:Wt,bumpMap:zt,normalMap:Mt,displacementMap:f&&Te,emissiveMap:bt,normalMapObjectSpace:Mt&&y.normalMapType===op,normalMapTangentSpace:Mt&&y.normalMapType===Mu,metalnessMap:Jt,roughnessMap:Ze,anisotropy:De,anisotropyMap:q,clearcoat:I,clearcoatMap:At,clearcoatNormalMap:ot,clearcoatRoughnessMap:St,dispersion:E,iridescence:V,iridescenceMap:Tt,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:ut,sheenRoughnessMap:Ft,specularMap:Et,specularColorMap:ct,specularIntensityMap:Zt,transmission:Q,transmissionMap:U,thicknessMap:st,gradientMap:at,opaque:y.transparent===!1&&y.blending===Js&&y.alphaToCoverage===!1,alphaMap:xt,alphaTest:tt,alphaHash:j,combine:y.combine,mapUv:te&&x(y.map.channel),aoMapUv:we&&x(y.aoMap.channel),lightMapUv:Wt&&x(y.lightMap.channel),bumpMapUv:zt&&x(y.bumpMap.channel),normalMapUv:Mt&&x(y.normalMap.channel),displacementMapUv:Te&&x(y.displacementMap.channel),emissiveMapUv:bt&&x(y.emissiveMap.channel),metalnessMapUv:Jt&&x(y.metalnessMap.channel),roughnessMapUv:Ze&&x(y.roughnessMap.channel),anisotropyMapUv:q&&x(y.anisotropyMap.channel),clearcoatMapUv:At&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(y.sheenRoughnessMap.channel),specularMapUv:Et&&x(y.specularMap.channel),specularColorMapUv:ct&&x(y.specularColorMap.channel),specularIntensityMapUv:Zt&&x(y.specularIntensityMap.channel),transmissionMapUv:U&&x(y.transmissionMap.channel),thicknessMapUv:st&&x(y.thicknessMap.channel),alphaMapUv:xt&&x(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Mt||De),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(te||xt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:te&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:bt&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ve,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:yt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&y.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function d(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(w(b,y),T(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function w(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function T(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let b=g[y.type],R;if(b){let P=Ei[b];R=xp.clone(P.uniforms)}else R=y.uniforms;return R}function S(y,b){let R;for(let P=0,D=h.length;P<D;P++){let F=h[P];if(F.cacheKey===b){R=F,++R.usedTimes;break}}return R===void 0&&(R=new i_(i,b,y,r),h.push(R)),R}function v(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function M(y){l.remove(y)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:M,programs:h,dispose:A}}function o_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Op(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,m,g,x,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=p),t++,d}function a(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||a_),n.length>1&&n.sort(f||Op),s.length>1&&s.sort(f||Op)}function h(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function l_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bp,i.set(n,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new It};break;case"SpotLight":e={position:new O,direction:new O,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function h_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function f_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d_(i){let t=new c_,e=h_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new le,o=new le;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,w=0,T=0,_=0,S=0,v=0,M=0;c.sort(f_);for(let y=0,b=c.length;y<b;y++){let R=c[y],P=R.color,D=R.intensity,F=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*D,u+=P.g*D,f+=P.b*D;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],D);M++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,N=e.get(R);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=X,m++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(P).multiplyScalar(D),X.distance=F,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[x]=X;let k=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,k.updateMatrices(R),R.castShadow&&v++),n.spotLightMatrix[x]=k.matrix,R.castShadow){let N=e.get(R);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=H,_++}x++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(P).multiplyScalar(D),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=X,p++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let k=R.shadow,N=e.get(R);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,N.shadowCameraNear=k.camera.near,N.shadowCameraFar=k.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=R.shadow.matrix,T++}n.point[g]=X,g++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(D),X.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[d]=X,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==d||A.numDirectionalShadows!==w||A.numPointShadows!==T||A.numSpotShadows!==_||A.numSpotMaps!==S||A.numLightProbes!==M)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=_+S-v,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=M,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=d,A.numDirectionalShadows=w,A.numPointShadows=T,A.numSpotShadows=_,A.numSpotMaps=S,A.numLightProbes=M,n.version=u_++)}function l(c,h){let u=0,f=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let T=c[d];if(T.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(T.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(T.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(T.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Vp(i){let t=new d_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function p_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vp(i),t.set(s,[a])):r>=o.length?(a=new Vp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function x_(i,t,e){let n=new ys,s=new Kt,r=new Kt,o=new Pe,a=new El({depthPacking:rp}),l=new Al,c={},h=e.maxTextureSize,u={[Hi]:vn,[vn]:Hi,[Ve]:Ve},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ue(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hu;let d=this.type;this.render=function(v,M,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(qi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=d!==wi&&this.type===wi,F=d===wi&&this.type!==wi;for(let H=0,X=v.length;H<X;H++){let k=v[H],N=k.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let $=N.getFrameExtents();if(s.multiply($),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,N.mapSize.y=r.y)),N.map===null||D===!0||F===!0){let nt=this.type!==wi?{minFilter:Sn,magFilter:Sn}:{};N.map!==null&&N.map.dispose(),N.map=new bi(s.x,s.y,nt),N.map.texture.name=k.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let J=N.getViewportCount();for(let nt=0;nt<J;nt++){let ft=N.getViewport(nt);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),P.viewport(o),N.updateMatrices(k,nt),n=N.getFrustum(),_(M,A,N.camera,k,this.type)}N.isPointLightShadow!==!0&&this.type===wi&&w(N,A),N.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(y,b,R)};function w(v,M){let A=t.update(x);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new bi(s.x,s.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(M,null,A,f,x,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value=v.mapSize,m.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(M,null,A,m,x,null)}function T(v,M,A,y){let b=null,R=A.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let P=b.uuid,D=M.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let H=F[D];H===void 0&&(H=b.clone(),F[D]=H,M.addEventListener("dispose",S)),b=H}if(b.visible=M.visible,b.wireframe=M.wireframe,y===wi?b.side=M.shadowSide!==null?M.shadowSide:M.side:b.side=M.shadowSide!==null?M.shadowSide:u[M.side],b.alphaMap=M.alphaMap,b.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,b.map=M.map,b.clipShadows=M.clipShadows,b.clippingPlanes=M.clippingPlanes,b.clipIntersection=M.clipIntersection,b.displacementMap=M.displacementMap,b.displacementScale=M.displacementScale,b.displacementBias=M.displacementBias,b.wireframeLinewidth=M.wireframeLinewidth,b.linewidth=M.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=A}return b}function _(v,M,A,y,b){if(v.visible===!1)return;if(v.layers.test(M.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===wi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,v.matrixWorld);let D=t.update(v),F=v.material;if(Array.isArray(F)){let H=D.groups;for(let X=0,k=H.length;X<k;X++){let N=H[X],$=F[N.materialIndex];if($&&$.visible){let J=T(v,$,y,b);v.onBeforeShadow(i,v,M,A,D,J,N),i.renderBufferDirect(A,null,D,J,v,N),v.onAfterShadow(i,v,M,A,D,J,N)}}}else if(F.visible){let H=T(v,F,y,b);v.onBeforeShadow(i,v,M,A,D,H,null),i.renderBufferDirect(A,null,D,H,v,null),v.onAfterShadow(i,v,M,A,D,H,null)}}let P=v.children;for(let D=0,F=P.length;D<F;D++)_(P[D],M,A,y,b)}function S(v){v.target.removeEventListener("dispose",S);for(let A in c){let y=c[A],b=v.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function __(i,t){function e(){let U=!1,st=new Pe,at=null,xt=new Pe(0,0,0,0);return{setMask:function(tt){at!==tt&&!U&&(i.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){U=tt},setClear:function(tt,j,yt,Ht,Me){Me===!0&&(tt*=Ht,j*=Ht,yt*=Ht),st.set(tt,j,yt,Ht),xt.equals(st)===!1&&(i.clearColor(tt,j,yt,Ht),xt.copy(st))},reset:function(){U=!1,at=null,xt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,at=null,xt=null,tt=null;return{setReversed:function(j){if(st!==j){let yt=t.get("EXT_clip_control");j?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),st=j;let Ht=tt;tt=null,this.setClear(Ht)}},getReversed:function(){return st},setTest:function(j){j?K(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(j){at!==j&&!U&&(i.depthMask(j),at=j)},setFunc:function(j){if(st&&(j=v_[j]),xt!==j){switch(j){case Bl:i.depthFunc(i.NEVER);break;case Vl:i.depthFunc(i.ALWAYS);break;case Hl:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Gl:i.depthFunc(i.EQUAL);break;case Wl:i.depthFunc(i.GEQUAL);break;case Xl:i.depthFunc(i.GREATER);break;case ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=j}},setLocked:function(j){U=j},setClear:function(j){tt!==j&&(st&&(j=1-j),i.clearDepth(j),tt=j)},reset:function(){U=!1,at=null,xt=null,tt=null,st=!1}}}function s(){let U=!1,st=null,at=null,xt=null,tt=null,j=null,yt=null,Ht=null,Me=null;return{setTest:function(fe){U||(fe?K(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(fe){st!==fe&&!U&&(i.stencilMask(fe),st=fe)},setFunc:function(fe,Ni,yi){(at!==fe||xt!==Ni||tt!==yi)&&(i.stencilFunc(fe,Ni,yi),at=fe,xt=Ni,tt=yi)},setOp:function(fe,Ni,yi){(j!==fe||yt!==Ni||Ht!==yi)&&(i.stencilOp(fe,Ni,yi),j=fe,yt=Ni,Ht=yi)},setLocked:function(fe){U=fe},setClear:function(fe){Me!==fe&&(i.clearStencil(fe),Me=fe)},reset:function(){U=!1,st=null,at=null,xt=null,tt=null,j=null,yt=null,Ht=null,Me=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,w=null,T=null,_=null,S=null,v=null,M=new It(0,0,0),A=0,y=!1,b=null,R=null,P=null,D=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,k=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(N)[1]),X=k>=1):N.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),X=k>=2);let $=null,J={},nt=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),wt=new Pe().fromArray(nt),Qt=new Pe().fromArray(ft);function $t(U,st,at,xt){let tt=new Uint8Array(4),j=i.createTexture();i.bindTexture(U,j),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<at;yt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(st+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return j}let Z={};Z[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Ks),zt(!1),Mt(cu),K(i.CULL_FACE),we(qi);function K(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function rt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function pt(U,st){return u[U]!==st?(i.bindFramebuffer(U,st),u[U]=st,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function _t(U,st){let at=m,xt=!1;if(U){at=f.get(st),at===void 0&&(at=[],f.set(st,at));let tt=U.textures;if(at.length!==tt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let j=0,yt=tt.length;j<yt;j++)at[j]=i.COLOR_ATTACHMENT0+j;at.length=tt.length,xt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,xt=!0);xt&&i.drawBuffers(at)}function te(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let rn={[xs]:i.FUNC_ADD,[Pd]:i.FUNC_SUBTRACT,[Ld]:i.FUNC_REVERSE_SUBTRACT};rn[Dd]=i.MIN,rn[Ud]=i.MAX;let L={[Nd]:i.ZERO,[Fd]:i.ONE,[zd]:i.SRC_COLOR,[pl]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[ml]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function we(U,st,at,xt,tt,j,yt,Ht,Me,fe){if(U===qi){x===!0&&(rt(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),U!==Id){if(U!==p||fe!==y){if((d!==xs||_!==xs)&&(i.blendEquation(i.FUNC_ADD),d=xs,_=xs),fe)switch(U){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rr:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,T=null,S=null,v=null,M.set(0,0,0),A=0,p=U,y=fe}return}tt=tt||st,j=j||at,yt=yt||xt,(st!==d||tt!==_)&&(i.blendEquationSeparate(rn[st],rn[tt]),d=st,_=tt),(at!==w||xt!==T||j!==S||yt!==v)&&(i.blendFuncSeparate(L[at],L[xt],L[j],L[yt]),w=at,T=xt,S=j,v=yt),(Ht.equals(M)===!1||Me!==A)&&(i.blendColor(Ht.r,Ht.g,Ht.b,Me),M.copy(Ht),A=Me),p=U,y=!1}function Wt(U,st){U.side===Ve?rt(i.CULL_FACE):K(i.CULL_FACE);let at=U.side===vn;st&&(at=!at),zt(at),U.blending===Js&&U.transparent===!1?we(qi):we(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;a.setTest(xt),xt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function Mt(U){U!==Cd?(K(i.CULL_FACE),U!==R&&(U===cu?i.cullFace(i.BACK):U===Rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),R=U}function Te(U){U!==P&&(X&&i.lineWidth(U),P=U)}function bt(U,st,at){U?(K(i.POLYGON_OFFSET_FILL),(D!==st||F!==at)&&(i.polygonOffset(st,at),D=st,F=at)):rt(i.POLYGON_OFFSET_FILL)}function Jt(U){U?K(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function Ze(U){U===void 0&&(U=i.TEXTURE0+H-1),$!==U&&(i.activeTexture(U),$=U)}function De(U,st,at){at===void 0&&($===null?at=i.TEXTURE0+H-1:at=$);let xt=J[at];xt===void 0&&(xt={type:void 0,texture:void 0},J[at]=xt),(xt.type!==U||xt.texture!==st)&&($!==at&&(i.activeTexture(at),$=at),i.bindTexture(U,st||Z[U]),xt.type=U,xt.texture=st)}function I(){let U=J[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(U){wt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),wt.copy(U))}function Ft(U){Qt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Qt.copy(U))}function Et(U,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let xt=at.get(U);xt===void 0&&(xt=i.getUniformBlockIndex(st,U.name),at.set(U,xt))}function ct(U,st){let xt=c.get(st).get(U);l.get(st)!==xt&&(i.uniformBlockBinding(st,xt,U.__bindingPointIndex),l.set(st,xt))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,J={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,w=null,T=null,_=null,S=null,v=null,M=new It(0,0,0),A=0,y=!1,b=null,R=null,P=null,D=null,F=null,wt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:rt,bindFramebuffer:pt,drawBuffers:_t,useProgram:te,setBlending:we,setMaterial:Wt,setFlipSided:zt,setCullFace:Mt,setLineWidth:Te,setPolygonOffset:bt,setScissorTest:Jt,activeTexture:Ze,bindTexture:De,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Tt,texImage3D:it,updateUBOMapping:Et,uniformBlockBinding:ct,texStorage2D:ot,texStorage3D:St,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:At,scissor:ut,viewport:Ft,reset:Zt}}function y_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):Oo("canvas")}function x(I,E,V){let Y=1,Q=De(I);if((Q.width>V||Q.height>V)&&(Y=V/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(Y*Q.width),At=Math.floor(Y*Q.height);u===void 0&&(u=g(q,At));let ot=E?g(q,At):u;return ot.width=q,ot.height=At,ot.getContext("2d").drawImage(I,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+At+")."),ot}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function p(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,E,V,Y,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=E;if(E===i.RED&&(V===i.FLOAT&&(q=i.R32F),V===i.HALF_FLOAT&&(q=i.R16F),V===i.UNSIGNED_BYTE&&(q=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.R8UI),V===i.UNSIGNED_SHORT&&(q=i.R16UI),V===i.UNSIGNED_INT&&(q=i.R32UI),V===i.BYTE&&(q=i.R8I),V===i.SHORT&&(q=i.R16I),V===i.INT&&(q=i.R32I)),E===i.RG&&(V===i.FLOAT&&(q=i.RG32F),V===i.HALF_FLOAT&&(q=i.RG16F),V===i.UNSIGNED_BYTE&&(q=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RG8UI),V===i.UNSIGNED_SHORT&&(q=i.RG16UI),V===i.UNSIGNED_INT&&(q=i.RG32UI),V===i.BYTE&&(q=i.RG8I),V===i.SHORT&&(q=i.RG16I),V===i.INT&&(q=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(q=i.RGB16UI),V===i.UNSIGNED_INT&&(q=i.RGB32UI),V===i.BYTE&&(q=i.RGB8I),V===i.SHORT&&(q=i.RGB16I),V===i.INT&&(q=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),V===i.UNSIGNED_INT&&(q=i.RGBA32UI),V===i.BYTE&&(q=i.RGBA8I),V===i.SHORT&&(q=i.RGBA16I),V===i.INT&&(q=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),E===i.RGBA){let At=Q?zo:re.getTransfer(Y);V===i.FLOAT&&(q=i.RGBA32F),V===i.HALF_FLOAT&&(q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(q=At===de?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(I,E){let V;return I?E===null||E===ws||E===jr?V=i.DEPTH24_STENCIL8:E===di?V=i.DEPTH32F_STENCIL8:E===$r&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ws||E===jr?V=i.DEPTH_COMPONENT24:E===di?V=i.DEPTH_COMPONENT32F:E===$r&&(V=i.DEPTH_COMPONENT16),V}function S(I,E){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==hi?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function v(I){let E=I.target;E.removeEventListener("dispose",v),A(E),E.isVideoTexture&&h.delete(E)}function M(I){let E=I.target;E.removeEventListener("dispose",M),b(E)}function A(I){let E=n.get(I);if(E.__webglInit===void 0)return;let V=I.source,Y=f.get(V);if(Y){let Q=Y[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(I),Object.keys(Y).length===0&&f.delete(V)}n.remove(I)}function y(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let V=I.source,Y=f.get(V);delete Y[E.__cacheKey],o.memory.textures--}function b(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(E.__webglFramebuffer[Y]))for(let Q=0;Q<E.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(E.__webglFramebuffer[Y]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Y])}else{if(Array.isArray(E.__webglFramebuffer))for(let Y=0;Y<E.__webglFramebuffer.length;Y++)i.deleteFramebuffer(E.__webglFramebuffer[Y]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Y=0;Y<E.__webglColorRenderbuffer.length;Y++)E.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Y]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=I.textures;for(let Y=0,Q=V.length;Y<Q;Y++){let q=n.get(V[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(V[Y])}n.remove(I)}let R=0;function P(){R=0}function D(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function F(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function H(I,E){let V=n.get(I);if(I.isVideoTexture&&Jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,I,E);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function X(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Z(V,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function k(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Z(V,I,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function N(I,E){let V=n.get(I);if(I.version>0&&V.__version!==I.version){K(V,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let $={[Br]:i.REPEAT,[gs]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},J={[Sn]:i.NEAREST,[ip]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[jl]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},nt={[ap]:i.NEVER,[dp]:i.ALWAYS,[lp]:i.LESS,[bu]:i.LEQUAL,[cp]:i.EQUAL,[fp]:i.GEQUAL,[hp]:i.GREATER,[up]:i.NOTEQUAL};function ft(I,E){if(E.type===di&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===hi||E.magFilter===jl||E.magFilter===sa||E.magFilter===Ss||E.minFilter===hi||E.minFilter===jl||E.minFilter===sa||E.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,J[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==sa&&E.minFilter!==Ss||E.type===di&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function wt(I,E){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",v));let Y=E.source,Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));let q=F(E);if(q!==I.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[q].usedTimes++;let At=Q[I.__cacheKey];At!==void 0&&(Q[I.__cacheKey].usedTimes--,At.usedTimes===0&&y(E)),I.__cacheKey=q,I.__webglTexture=Q[q].texture}return V}function Qt(I,E,V){return Math.floor(Math.floor(I/V)/E)}function $t(I,E,V,Y){let q=I.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,Y,E.data);else{q.sort((it,ut)=>it.start-ut.start);let At=0;for(let it=1;it<q.length;it++){let ut=q[At],Ft=q[it],Et=ut.start+ut.count,ct=Qt(Ft.start,E.width,4),Zt=Qt(ut.start,E.width,4);Ft.start<=Et+1&&ct===Zt&&Qt(Ft.start+Ft.count-1,E.width,4)===ct?ut.count=Math.max(ut.count,Ft.start+Ft.count-ut.start):(++At,q[At]=Ft)}q.length=At+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let it=0,ut=q.length;it<ut;it++){let Ft=q[it],Et=Math.floor(Ft.start/4),ct=Math.ceil(Ft.count/4),Zt=Et%E.width,U=Math.floor(Et/E.width),st=ct,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Zt,U,st,at,V,Y,E.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Z(I,E,V){let Y=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=wt(I,E),q=E.source;e.bindTexture(Y,I.__webglTexture,i.TEXTURE0+V);let At=n.get(q);if(q.version!==At.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);let ot=re.getPrimaries(re.workingColorSpace),St=E.colorSpace===$i?null:re.getPrimaries(E.colorSpace),Tt=E.colorSpace===$i||ot===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let it=x(E.image,!1,s.maxTextureSize);it=Ze(E,it);let ut=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type),Et=T(E.internalFormat,ut,Ft,E.colorSpace,E.isVideoTexture);ft(Y,E);let ct,Zt=E.mipmaps,U=E.isVideoTexture!==!0,st=At.__version===void 0||Q===!0,at=q.dataReady,xt=S(E,it);if(E.isDepthTexture)Et=_(E.format===Jr,E.type),st&&(U?e.texStorage2D(i.TEXTURE_2D,1,Et,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Et,it.width,it.height,0,ut,Ft,null));else if(E.isDataTexture)if(Zt.length>0){U&&st&&e.texStorage2D(i.TEXTURE_2D,xt,Et,Zt[0].width,Zt[0].height);for(let tt=0,j=Zt.length;tt<j;tt++)ct=Zt[tt],U?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Ft,ct.data):e.texImage2D(i.TEXTURE_2D,tt,Et,ct.width,ct.height,0,ut,Ft,ct.data);E.generateMipmaps=!1}else U?(st&&e.texStorage2D(i.TEXTURE_2D,xt,Et,it.width,it.height),at&&$t(E,it,ut,Ft)):e.texImage2D(i.TEXTURE_2D,0,Et,it.width,it.height,0,ut,Ft,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){U&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Et,Zt[0].width,Zt[0].height,it.depth);for(let tt=0,j=Zt.length;tt<j;tt++)if(ct=Zt[tt],E.format!==$n)if(ut!==null)if(U){if(at)if(E.layerUpdates.size>0){let yt=Cu(ct.width,ct.height,E.format,E.type);for(let Ht of E.layerUpdates){let Me=ct.data.subarray(Ht*yt/ct.data.BYTES_PER_ELEMENT,(Ht+1)*yt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Ht,ct.width,ct.height,1,ut,Me)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,it.depth,ut,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Et,ct.width,ct.height,it.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,it.depth,ut,Ft,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Et,ct.width,ct.height,it.depth,0,ut,Ft,ct.data)}else{U&&st&&e.texStorage2D(i.TEXTURE_2D,xt,Et,Zt[0].width,Zt[0].height);for(let tt=0,j=Zt.length;tt<j;tt++)ct=Zt[tt],E.format!==$n?ut!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Et,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Ft,ct.data):e.texImage2D(i.TEXTURE_2D,tt,Et,ct.width,ct.height,0,ut,Ft,ct.data)}else if(E.isDataArrayTexture)if(U){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Et,it.width,it.height,it.depth),at)if(E.layerUpdates.size>0){let tt=Cu(it.width,it.height,E.format,E.type);for(let j of E.layerUpdates){let yt=it.data.subarray(j*tt/it.data.BYTES_PER_ELEMENT,(j+1)*tt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,ut,Ft,yt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,Ft,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,it.width,it.height,it.depth,0,ut,Ft,it.data);else if(E.isData3DTexture)U?(st&&e.texStorage3D(i.TEXTURE_3D,xt,Et,it.width,it.height,it.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,Ft,it.data)):e.texImage3D(i.TEXTURE_3D,0,Et,it.width,it.height,it.depth,0,ut,Ft,it.data);else if(E.isFramebufferTexture){if(st)if(U)e.texStorage2D(i.TEXTURE_2D,xt,Et,it.width,it.height);else{let tt=it.width,j=it.height;for(let yt=0;yt<xt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Et,tt,j,0,ut,Ft,null),tt>>=1,j>>=1}}else if(Zt.length>0){if(U&&st){let tt=De(Zt[0]);e.texStorage2D(i.TEXTURE_2D,xt,Et,tt.width,tt.height)}for(let tt=0,j=Zt.length;tt<j;tt++)ct=Zt[tt],U?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ut,Ft,ct):e.texImage2D(i.TEXTURE_2D,tt,Et,ut,Ft,ct);E.generateMipmaps=!1}else if(U){if(st){let tt=De(it);e.texStorage2D(i.TEXTURE_2D,xt,Et,tt.width,tt.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Ft,it)}else e.texImage2D(i.TEXTURE_2D,0,Et,ut,Ft,it);p(E)&&d(Y),At.__version=q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function K(I,E,V){if(E.image.length!==6)return;let Y=wt(I,E),Q=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let q=n.get(Q);if(Q.version!==q.__version||Y===!0){e.activeTexture(i.TEXTURE0+V);let At=re.getPrimaries(re.workingColorSpace),ot=E.colorSpace===$i?null:re.getPrimaries(E.colorSpace),St=E.colorSpace===$i||At===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Tt=E.isCompressedTexture||E.image[0].isCompressedTexture,it=E.image[0]&&E.image[0].isDataTexture,ut=[];for(let j=0;j<6;j++)!Tt&&!it?ut[j]=x(E.image[j],!0,s.maxCubemapSize):ut[j]=it?E.image[j].image:E.image[j],ut[j]=Ze(E,ut[j]);let Ft=ut[0],Et=r.convert(E.format,E.colorSpace),ct=r.convert(E.type),Zt=T(E.internalFormat,Et,ct,E.colorSpace),U=E.isVideoTexture!==!0,st=q.__version===void 0||Y===!0,at=Q.dataReady,xt=S(E,Ft);ft(i.TEXTURE_CUBE_MAP,E);let tt;if(Tt){U&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Zt,Ft.width,Ft.height);for(let j=0;j<6;j++){tt=ut[j].mipmaps;for(let yt=0;yt<tt.length;yt++){let Ht=tt[yt];E.format!==$n?Et!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,0,0,Ht.width,Ht.height,Et,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,Zt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,0,0,Ht.width,Ht.height,Et,ct,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,Zt,Ht.width,Ht.height,0,Et,ct,Ht.data)}}}else{if(tt=E.mipmaps,U&&st){tt.length>0&&xt++;let j=De(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Zt,j.width,j.height)}for(let j=0;j<6;j++)if(it){U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ut[j].width,ut[j].height,Et,ct,ut[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Zt,ut[j].width,ut[j].height,0,Et,ct,ut[j].data);for(let yt=0;yt<tt.length;yt++){let Me=tt[yt].image[j].image;U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,0,0,Me.width,Me.height,Et,ct,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,Zt,Me.width,Me.height,0,Et,ct,Me.data)}}else{U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Et,ct,ut[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Zt,Et,ct,ut[j]);for(let yt=0;yt<tt.length;yt++){let Ht=tt[yt];U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,0,0,Et,ct,Ht.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,Zt,Et,ct,Ht.image[j])}}}p(E)&&d(i.TEXTURE_CUBE_MAP),q.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function rt(I,E,V,Y,Q,q){let At=r.convert(V.format,V.colorSpace),ot=r.convert(V.type),St=T(V.internalFormat,At,ot,V.colorSpace),Tt=n.get(E),it=n.get(V);if(it.__renderTarget=E,!Tt.__hasExternalTextures){let ut=Math.max(1,E.width>>q),Ft=Math.max(1,E.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,St,ut,Ft,E.depth,0,At,ot,null):e.texImage2D(Q,q,St,ut,Ft,0,At,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),bt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,it.__webglTexture,0,Te(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,it.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(I,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let Y=E.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,q=_(E.stencilBuffer,Q),At=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Te(E);bt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,q,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{let Y=E.textures;for(let Q=0;Q<Y.length;Q++){let q=Y[Q],At=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),St=T(q.internalFormat,At,ot,q.colorSpace),Tt=Te(E);V&&bt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,St,E.width,E.height):bt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,St,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,St,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(E.depthTexture);Y.__renderTarget=E,(!Y.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let Q=Y.__webglTexture,q=Te(E);if(E.depthTexture.format===Vr)bt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(E.depthTexture.format===Jr)bt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function te(I){let E=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Y){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=Y}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?_t(E.__webglFramebuffer[0],I):_t(E.__webglFramebuffer,I)}else if(V){E.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Y]),E.__webglDepthbuffer[Y]===void 0)E.__webglDepthbuffer[Y]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[Y],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(I,E,V){let Y=n.get(I);E!==void 0&&rt(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&te(I)}function L(I){let E=I.texture,V=n.get(I),Y=n.get(E);I.addEventListener("dispose",M);let Q=I.textures,q=I.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=E.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let St=0;St<E.mipmaps.length;St++)V.__webglFramebuffer[ot][St]=i.createFramebuffer()}else V.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<E.mipmaps.length;ot++)V.__webglFramebuffer[ot]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(At)for(let ot=0,St=Q.length;ot<St;ot++){let Tt=n.get(Q[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&bt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){let St=Q[ot];V.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);let Tt=r.convert(St.format,St.colorSpace),it=r.convert(St.type),ut=T(St.internalFormat,Tt,it,St.colorSpace,I.isXRRenderTarget===!0),Ft=Te(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,ut,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ft(i.TEXTURE_CUBE_MAP,E);for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)rt(V.__webglFramebuffer[ot][St],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St);else rt(V.__webglFramebuffer[ot],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);p(E)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ot=0,St=Q.length;ot<St;ot++){let Tt=Q[ot],it=n.get(Tt),ut=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,it.__webglTexture),ft(ut,Tt),rt(V.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+ot,ut,0),p(Tt)&&d(ut)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Y.__webglTexture),ft(ot,E),E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)rt(V.__webglFramebuffer[St],I,E,i.COLOR_ATTACHMENT0,ot,St);else rt(V.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ot,0);p(E)&&d(ot),e.unbindTexture()}I.depthBuffer&&te(I)}function we(I){let E=I.textures;for(let V=0,Y=E.length;V<Y;V++){let Q=E[V];if(p(Q)){let q=w(I),At=n.get(Q).__webglTexture;e.bindTexture(q,At),d(q),e.unbindTexture()}}}let Wt=[],zt=[];function Mt(I){if(I.samples>0){if(bt(I)===!1){let E=I.textures,V=I.width,Y=I.height,Q=i.COLOR_BUFFER_BIT,q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),ot=E.length>1;if(ot)for(let Tt=0;Tt<E.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let St=I.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<E.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let it=n.get(E[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,Q,i.NEAREST),l===!0&&(Wt.length=0,zt.length=0,Wt.push(i.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Wt.push(q),zt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,zt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<E.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let it=n.get(E[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Te(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Jt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ze(I,E){let V=I.colorSpace,Y=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Qs&&V!==$i&&(re.getTransfer(V)===de?(Y!==$n||Q!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=X,this.setTexture3D=k,this.setTextureCube=N,this.rebindTextures=rn,this.setupRenderTarget=L,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=bt}function M_(i,t){function e(n,s=$i){let r,o=re.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===Zr)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===_u)return i.RGB;if(n===$n)return i.RGBA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===yu)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===la)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===cc)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===bc||n===Sc||n===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ec||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Rc||n===Ic||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function T_(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Tu(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,w,T,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,w,T):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===vn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===vn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=t.get(d),T=w.envMap,_=w.envMapRotation;T&&(p.envMap.value=T,hr.copy(_),hr.x*=-1,hr.y*=-1,hr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),p.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(hr)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,w,T){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=T*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,w){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===vn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let w=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){let _=T.program;n.uniformBlockBinding(w,_)}function c(w,T){let _=s[w.id];_===void 0&&(g(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",p));let S=T.program;n.updateUBOMapping(w,S);let v=t.render.frame;r[w.id]!==v&&(f(w),r[w.id]=v)}function h(w){let T=u();w.__bindingPointIndex=T;let _=i.createBuffer(),S=w.__size,v=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let T=s[w.id],_=w.uniforms,S=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let v=0,M=_.length;v<M;v++){let A=Array.isArray(_[v])?_[v]:[_[v]];for(let y=0,b=A.length;y<b;y++){let R=A[y];if(m(R,v,y,S)===!0){let P=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],F=0;for(let H=0;H<D.length;H++){let X=D[H],k=x(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,P+F,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,F),F+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,T,_,S){let v=w.value,M=T+"_"+_;if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:S[M]=v.clone(),!0;{let A=S[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[M]=v,!0}else if(A.equals(v)===!1)return A.copy(v),!0}return!1}function g(w){let T=w.uniforms,_=0,S=16;for(let M=0,A=T.length;M<A;M++){let y=Array.isArray(T[M])?T[M]:[T[M]];for(let b=0,R=y.length;b<R;b++){let P=y[b],D=Array.isArray(P.value)?P.value:[P.value];for(let F=0,H=D.length;F<H;F++){let X=D[F],k=x(X),N=_%S,$=N%k.boundary,J=N+$;_+=$,J!==0&&S-J<k.storage&&(_+=S-J),P.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=k.storage}}}let v=_%S;return v>0&&(_+=S-v),w.__size=_,w.__cache={},this}function x(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function p(w){let T=w.target;T.removeEventListener("dispose",p);let _=o.indexOf(T.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,vg,_g,yg,Mg,bg,Sg,wg,Tg,Eg,Ag,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,zg,kg,Og,Bg,Vg,Hg,Gg,Wg,Xg,qg,Yg,$g,Zg,jg,Jg,Kg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,_x,yx,Mx,bx,Sx,wx,Tx,Ex,Ax,Cx,Rx,Ix,Px,Lx,Dx,Ux,Nx,Fx,zx,kx,Ox,Bx,Vx,Hx,Gx,Wx,Xx,qx,Yx,$x,Zx,jx,Jx,Kx,Qx,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,wv,Tv,Ev,Av,Cv,Rv,Iv,Pv,Lv,qt,lt,Ei,Lc,cr,Dv,Qr,_p,fr,Iu,yp,Pu,Lu,Du,Uu,ur,Kr,Mp,Bv,Nc,Gp,Tp,Wp,Xp,qp,Ep,Ap,Cp,Rp,Ip,Fu,zu,ku,Nu,to,z2,k2,Dp,Uc,Y2,$2,j2,s_,Bu,Vu,u_,m_,g_,v_,b_,S_,Hu,Gu,hr,w_,Fc,Zi=ne(()=>{Ru();Ru();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$x=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ov=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,av=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_v=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ev=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:og,aomap_pars_fragment:ag,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:fg,iridescence_fragment:dg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:vg,color_fragment:_g,color_pars_fragment:yg,color_pars_vertex:Mg,color_vertex:bg,common:Sg,cube_uv_reflection_fragment:wg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Ag,emissivemap_fragment:Cg,emissivemap_pars_fragment:Rg,colorspace_fragment:Ig,colorspace_pars_fragment:Pg,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ug,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:qg,envmap_vertex:Fg,fog_vertex:zg,fog_pars_vertex:kg,fog_fragment:Og,fog_pars_fragment:Bg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:Yg,lights_toon_pars_fragment:$g,lights_phong_fragment:Zg,lights_phong_pars_fragment:jg,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:Qg,lights_fragment_maps:tx,lights_fragment_end:ex,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ox,map_pars_fragment:ax,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:xx,normal_fragment_maps:vx,normal_pars_fragment:_x,normal_pars_vertex:yx,normal_vertex:Mx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ex,opaque_fragment:Ax,packing:Cx,premultiplied_alpha_fragment:Rx,project_vertex:Ix,dithering_fragment:Px,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Fx,shadowmap_vertex:zx,shadowmask_pars_fragment:kx,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:Vx,skinnormal_vertex:Hx,specularmap_fragment:Gx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Yx,transmission_pars_fragment:$x,uv_pars_fragment:Zx,uv_pars_vertex:jx,uv_vertex:Jx,worldpos_vertex:Kx,background_vert:Qx,background_frag:tv,backgroundCube_vert:ev,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:ov,distanceRGBA_vert:av,distanceRGBA_frag:lv,equirect_vert:cv,equirect_frag:hv,linedashed_vert:uv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:xv,meshmatcap_frag:vv,meshnormal_vert:_v,meshnormal_frag:yv,meshphong_vert:Mv,meshphong_frag:bv,meshphysical_vert:Sv,meshphysical_frag:wv,meshtoon_vert:Tv,meshtoon_frag:Ev,points_vert:Av,points_frag:Cv,shadow_vert:Rv,shadow_frag:Iv,sprite_vert:Pv,sprite_frag:Lv},lt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Ei={basic:{uniforms:hn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:hn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:hn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:hn([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:hn([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:hn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:hn([lt.points,lt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:hn([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:hn([lt.common,lt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:hn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:hn([lt.sprite,lt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:hn([lt.common,lt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:hn([lt.lights,lt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ei.physical={uniforms:hn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};Lc={r:0,b:0,g:0},cr=new Dn,Dv=new le;Qr=4,_p=[.125,.215,.35,.446,.526,.582],fr=20,Iu=new sr,yp=new It,Pu=null,Lu=0,Du=0,Uu=!1,ur=(1+Math.sqrt(5))/2,Kr=1/ur,Mp=[new O(-ur,Kr,0),new O(ur,Kr,0),new O(-Kr,0,ur),new O(Kr,0,ur),new O(0,ur,-Kr),new O(0,ur,Kr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Bv=new O,Nc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Bv}=r;Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pu,Lu,Du),this._renderer.xr.enabled=Uu,t.scissorTest=!1,Dc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Zr,format:$n,colorSpace:Qs,depthBuffer:!1},s=bp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vv(r)),this._blurMaterial=Hv(r,t,e)}return s}_compileMaterial(t){let e=new Ue(this._lodPlanes[0],t);this._renderer.compile(e,Iu)}_sceneToCubeUV(t,e,n,s,r){let l=new ln(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(yp),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Yn({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),p=new Ue(new _s,x),d=!1,w=t.background;w?w.isColor&&(x.color.copy(w),t.background=null,d=!0):(x.color.copy(yp),d=!0);for(let T=0;T<6;T++){let _=T%3;_===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):_===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let S=this._cubeSize;Dc(s,_*S,T>2?S:0,S,S),u.setRenderTarget(s),d&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Dc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Iu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mp[(s-r-1)%Mp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ue(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*fr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):fr;p>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${fr}`);let d=[],w=0;for(let M=0;M<fr;++M){let A=M/x,y=Math.exp(-A*A/2);d.push(y),M===0?w+=y:M<p&&(w+=2*y)}for(let M=0;M<d.length;M++)d[M]=d[M]/w;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let _=this._sizeLods[s],S=3*_*(s>T-Qr?s-T+Qr:0),v=4*(this._cubeSize-_);Dc(e,S,v,3*_,2*_),l.setRenderTarget(e),l.render(u,Iu)}};Gp=new xn,Tp=new Zo(1,1),Wp=new Bo,Xp=new Ml,qp=new Xo,Ep=[],Ap=[],Cp=new Float32Array(16),Rp=new Float32Array(9),Ip=new Float32Array(4);Fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m2(e.type)}},zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N2(e.type)}},ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;to=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);F2(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};z2=37297,k2=0;Dp=new Xt;Uc=new O;Y2=/^[ \t]*#include +<([\w\d./]+)>/gm;$2=new Map;j2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;s_=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}};u_=0;m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;v_={[Bl]:Vl,[Hl]:Xl,[Gl]:ql,[Ks]:Wl,[Vl]:Bl,[Xl]:Hl,[ql]:Gl,[Wl]:Ks};b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ui({vertexShader:b_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new Hu,d={},w=e.getContextAttributes(),T=null,_=null,S=[],v=[],M=new Kt,A=null,y=new ln;y.viewport=new Pe;let b=new ln;b.viewport=new Pe;let R=[y,b],P=new zl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=S[Z];return K===void 0&&(K=new Wr,S[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=S[Z];return K===void 0&&(K=new Wr,S[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=S[Z];return K===void 0&&(K=new Wr,S[Z]=K),K.getHandSpace()};function H(Z){let K=v.indexOf(Z.inputSource);if(K===-1)return;let rt=S[K];rt!==void 0&&(rt.update(Z.inputSource,Z.frame,c||o),rt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<S.length;Z++){let K=v[Z];K!==null&&(v[Z]=null,S[Z].disconnect(K))}D=null,F=null,p.reset();for(let Z in d)delete d[Z];t.setRenderTarget(T),m=null,f=null,u=null,s=null,_=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",k),w.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,pt=null,_t=null;w.depth&&(_t=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=w.stencil?Jr:Vr,pt=w.stencil?jr:ws);let te={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new bi(f.textureWidth,f.textureHeight,{format:$n,type:fi,depthTexture:new Zo(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new bi(m.framebufferWidth,m.framebufferHeight,{format:$n,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(Z){for(let K=0;K<Z.removed.length;K++){let rt=Z.removed[K],pt=v.indexOf(rt);pt>=0&&(v[pt]=null,S[pt].disconnect(rt))}for(let K=0;K<Z.added.length;K++){let rt=Z.added[K],pt=v.indexOf(rt);if(pt===-1){for(let te=0;te<S.length;te++)if(te>=v.length){v.push(rt),pt=te;break}else if(v[te]===null){v[te]=rt,pt=te;break}if(pt===-1)break}let _t=S[pt];_t&&_t.connect(rt)}}let N=new O,$=new O;function J(Z,K,rt){N.setFromMatrixPosition(K.matrixWorld),$.setFromMatrixPosition(rt.matrixWorld);let pt=N.distanceTo($),_t=K.projectionMatrix.elements,te=rt.projectionMatrix.elements,rn=_t[14]/(_t[10]-1),L=_t[14]/(_t[10]+1),we=(_t[9]+1)/_t[5],Wt=(_t[9]-1)/_t[5],zt=(_t[8]-1)/_t[0],Mt=(te[8]+1)/te[0],Te=rn*zt,bt=rn*Mt,Jt=pt/(-zt+Mt),Ze=Jt*-zt;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ze),Z.translateZ(Jt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),_t[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let De=rn+Jt,I=L+Jt,E=Te-Ze,V=bt+(pt-Ze),Y=we*L/I*De,Q=Wt*L/I*De;Z.projectionMatrix.makePerspective(E,V,Y,Q,De,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function nt(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let K=Z.near,rt=Z.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(rt=p.depthFar)),P.near=b.near=y.near=K,P.far=b.far=y.far=rt,(D!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,F=P.far),P.layers.mask=Z.layers.mask|6,y.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let pt=Z.parent,_t=P.cameras;nt(P,pt);for(let te=0;te<_t.length;te++)nt(_t[te],pt);_t.length===2?J(P,y,b):P.projectionMatrix.copy(y.projectionMatrix),ft(Z,P,pt)};function ft(Z,K,rt){rt===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(rt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Z){return d[Z]};let wt=null;function Qt(Z,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let rt=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let pt=!1;rt.length!==P.cameras.length&&(P.cameras.length=0,pt=!0);for(let L=0;L<rt.length;L++){let we=rt[L],Wt=null;if(m!==null)Wt=m.getViewport(we);else{let Mt=u.getViewSubImage(f,we);Wt=Mt.viewport,L===0&&(t.setRenderTargetTextures(_,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(_))}let zt=R[L];zt===void 0&&(zt=new ln,zt.layers.enable(L),zt.viewport=new Pe,R[L]=zt),zt.matrix.fromArray(we.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(we.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),L===0&&(P.matrix.copy(zt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),pt===!0&&P.cameras.push(zt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(rt[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<rt.length;L++){let we=rt[L].camera;if(we){let Wt=d[we];Wt||(Wt=new jo,d[we]=Wt);let zt=u.getCameraImage(we);Wt.sourceTexture=zt}}}}for(let rt=0;rt<S.length;rt++){let pt=v[rt],_t=S[rt];pt!==null&&_t!==void 0&&_t.update(pt,K,c||o)}wt&&wt(Z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let $t=new Hp;$t.setAnimationLoop(Qt),this.setAnimationLoop=function(Z){wt=Z},this.dispose=function(){}}},hr=new Dn,w_=new le;Fc=class{constructor(t={}){let{canvas:e=pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,w=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Je;let v=0,M=0,A=null,y=-1,b=null,R=new Pe,P=new Pe,D=null,F=new It(0),H=0,X=e.width,k=e.height,N=1,$=null,J=null,nt=new Pe(0,0,X,k),ft=new Pe(0,0,X,k),wt=!1,Qt=new ys,$t=!1,Z=!1,K=new le,rt=new O,pt=new Pe,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function rn(){return A===null?N:1}let L=n;function we(C,z){return e.getContext(C,z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),L===null){let z="webgl2";if(L=we(z,C),L===null)throw we(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Wt,zt,Mt,Te,bt,Jt,Ze,De,I,E,V,Y,Q,q,At,ot,St,Tt,it,ut,Ft,Et,ct,Zt;function U(){Wt=new Wv(L),Wt.init(),Et=new M_(L,Wt),zt=new zv(L,Wt,t,Et),Mt=new __(L,Wt),zt.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),Te=new Yv(L),bt=new o_,Jt=new y_(L,Wt,Mt,bt,zt,Et,Te),Ze=new Ov(_),De=new Gv(_),I=new Q1(L),ct=new Nv(L,I),E=new Xv(L,I,Te,ct),V=new Zv(L,E,I,Te),it=new $v(L,zt,Jt),ot=new kv(bt),Y=new r_(_,Ze,De,Wt,zt,ct,ot),Q=new T_(_,bt),q=new l_,At=new p_(Wt),Tt=new Uv(_,Ze,De,Mt,V,m,l),St=new x_(_,V,zt),Zt=new E_(L,Te,zt,Mt),ut=new Fv(L,Wt,Te),Ft=new qv(L,Wt,Te),Te.programs=Y.programs,_.capabilities=zt,_.extensions=Wt,_.properties=bt,_.renderLists=q,_.shadowMap=St,_.state=Mt,_.info=Te}U();let st=new Gu(_,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=Wt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Wt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(X,k,!1))},this.getSize=function(C){return C.set(X,k)},this.setSize=function(C,z,G=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,k=z,e.width=Math.floor(C*N),e.height=Math.floor(z*N),G===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(X*N,k*N).floor()},this.setDrawingBufferSize=function(C,z,G){X=C,k=z,N=G,e.width=Math.floor(C*G),e.height=Math.floor(z*G),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,z,G,W){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,z,G,W),Mt.viewport(R.copy(nt).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(ft)},this.setScissor=function(C,z,G,W){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,z,G,W),Mt.scissor(P.copy(ft).multiplyScalar(N).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(C){Mt.setScissorTest(wt=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,G=!0){let W=0;if(C){let B=!1;if(A!==null){let et=A.texture.format;B=et===ic||et===nc||et===ec}if(B){let et=A.texture.type,ht=et===fi||et===ws||et===$r||et===jr||et===Kl||et===Ql,vt=Tt.getClearColor(),mt=Tt.getClearAlpha(),Nt=vt.r,kt=vt.g,Rt=vt.b;ht?(g[0]=Nt,g[1]=kt,g[2]=Rt,g[3]=mt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Nt,x[1]=kt,x[2]=Rt,x[3]=mt,L.clearBufferiv(L.COLOR,0,x))}else W|=L.COLOR_BUFFER_BIT}z&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Tt.dispose(),q.dispose(),At.dispose(),bt.dispose(),Ze.dispose(),De.dispose(),V.dispose(),ct.dispose(),Zt.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",yi),st.removeEventListener("sessionend",jf),Gs.stop()};function at(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Te.autoReset,z=St.enabled,G=St.autoUpdate,W=St.needsUpdate,B=St.type;U(),Te.autoReset=C,St.enabled=z,St.autoUpdate=G,St.needsUpdate=W,St.type=B}function tt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function j(C){let z=C.target;z.removeEventListener("dispose",j),yt(z)}function yt(C){Ht(C),bt.remove(C)}function Ht(C){let z=bt.get(C).programs;z!==void 0&&(z.forEach(function(G){Y.releaseProgram(G)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,G,W,B,et){z===null&&(z=_t);let ht=B.isMesh&&B.matrixWorld.determinant()<0,vt=d1(C,z,G,W,B);Mt.setMaterial(W,ht);let mt=G.index,Nt=1;if(W.wireframe===!0){if(mt=E.getWireframeAttribute(G),mt===void 0)return;Nt=2}let kt=G.drawRange,Rt=G.attributes.position,ee=kt.start*Nt,me=(kt.start+kt.count)*Nt;et!==null&&(ee=Math.max(ee,et.start*Nt),me=Math.min(me,(et.start+et.count)*Nt)),mt!==null?(ee=Math.max(ee,0),me=Math.min(me,mt.count)):Rt!=null&&(ee=Math.max(ee,0),me=Math.min(me,Rt.count));let Le=me-ee;if(Le<0||Le===1/0)return;ct.setup(B,W,vt,G,mt);let be,ve=ut;if(mt!==null&&(be=I.get(mt),ve=Ft,ve.setIndex(be)),B.isMesh)W.wireframe===!0?(Mt.setLineWidth(W.wireframeLinewidth*rn()),ve.setMode(L.LINES)):ve.setMode(L.TRIANGLES);else if(B.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),Mt.setLineWidth(Dt*rn()),B.isLineSegments?ve.setMode(L.LINES):B.isLineLoop?ve.setMode(L.LINE_LOOP):ve.setMode(L.LINE_STRIP)}else B.isPoints?ve.setMode(L.POINTS):B.isSprite&&ve.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))ve.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Dt=B._multiDrawStarts,Re=B._multiDrawCounts,ae=B._multiDrawCount,Cn=mt?I.get(mt).bytesPerElement:1,Sr=bt.get(W).currentProgram.getUniforms();for(let Rn=0;Rn<ae;Rn++)Sr.setValue(L,"_gl_DrawID",Rn),ve.render(Dt[Rn]/Cn,Re[Rn])}else if(B.isInstancedMesh)ve.renderInstances(ee,Le,B.count);else if(G.isInstancedBufferGeometry){let Dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Re=Math.min(G.instanceCount,Dt);ve.renderInstances(ee,Le,Re)}else ve.render(ee,Le)};function Me(C,z,G){C.transparent===!0&&C.side===Ve&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,Wa(C,z,G),C.side=Hi,C.needsUpdate=!0,Wa(C,z,G),C.side=Ve):Wa(C,z,G)}this.compile=function(C,z,G=null){G===null&&(G=C),d=At.get(G),d.init(z),T.push(d),G.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),C!==G&&C.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let W=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let et=B.material;if(et)if(Array.isArray(et))for(let ht=0;ht<et.length;ht++){let vt=et[ht];Me(vt,G,B),W.add(vt)}else Me(et,G,B),W.add(et)}),d=T.pop(),W},this.compileAsync=function(C,z,G=null){let W=this.compile(C,z,G);return new Promise(B=>{function et(){if(W.forEach(function(ht){bt.get(ht).currentProgram.isReady()&&W.delete(ht)}),W.size===0){B(C);return}setTimeout(et,10)}Wt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let fe=null;function Ni(C){fe&&fe(C)}function yi(){Gs.stop()}function jf(){Gs.start()}let Gs=new Hp;Gs.setAnimationLoop(Ni),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(C){fe=C,st.setAnimationLoop(C),C===null?Gs.stop():Gs.start()},st.addEventListener("sessionstart",yi),st.addEventListener("sessionend",jf),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(z),z=st.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,z,A),d=At.get(C,T.length),d.init(z),T.push(d),K.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Qt.setFromProjectionMatrix(K,ci,z.reversedDepth),Z=this.localClippingEnabled,$t=ot.init(this.clippingPlanes,Z),p=q.get(C,w.length),p.init(),w.push(p),st.enabled===!0&&st.isPresenting===!0){let et=_.xr.getDepthSensingMesh();et!==null&&Ah(et,z,-1/0,_.sortObjects)}Ah(C,z,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort($,J),te=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,te&&Tt.addToRenderList(p,C),this.info.render.frame++,$t===!0&&ot.beginShadows();let G=d.state.shadowsArray;St.render(G,C,z),$t===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=p.opaque,B=p.transmissive;if(d.setupLights(),z.isArrayCamera){let et=z.cameras;if(B.length>0)for(let ht=0,vt=et.length;ht<vt;ht++){let mt=et[ht];Kf(W,B,C,mt)}te&&Tt.render(C);for(let ht=0,vt=et.length;ht<vt;ht++){let mt=et[ht];Jf(p,C,mt,mt.viewport)}}else B.length>0&&Kf(W,B,C,z),te&&Tt.render(C),Jf(p,C,z);A!==null&&M===0&&(Jt.updateMultisampleRenderTarget(A),Jt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(_,C,z),ct.resetDefaultState(),y=-1,b=null,T.pop(),T.length>0?(d=T[T.length-1],$t===!0&&ot.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Ah(C,z,G,W){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)G=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Qt.intersectsSprite(C)){W&&pt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let ht=V.update(C),vt=C.material;vt.visible&&p.push(C,ht,vt,G,pt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Qt.intersectsObject(C))){let ht=V.update(C),vt=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),pt.copy(C.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),pt.copy(ht.boundingSphere.center)),pt.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(vt)){let mt=ht.groups;for(let Nt=0,kt=mt.length;Nt<kt;Nt++){let Rt=mt[Nt],ee=vt[Rt.materialIndex];ee&&ee.visible&&p.push(C,ht,ee,G,pt.z,Rt)}}else vt.visible&&p.push(C,ht,vt,G,pt.z,null)}}let et=C.children;for(let ht=0,vt=et.length;ht<vt;ht++)Ah(et[ht],z,G,W)}function Jf(C,z,G,W){let B=C.opaque,et=C.transmissive,ht=C.transparent;d.setupLightsView(G),$t===!0&&ot.setGlobalState(_.clippingPlanes,G),W&&Mt.viewport(R.copy(W)),B.length>0&&Ga(B,z,G),et.length>0&&Ga(et,z,G),ht.length>0&&Ga(ht,z,G),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Kf(C,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new bi(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Zr:fi,minFilter:Ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let et=d.state.transmissionRenderTarget[W.id],ht=W.viewport||R;et.setSize(ht.z*_.transmissionResolutionScale,ht.w*_.transmissionResolutionScale);let vt=_.getRenderTarget(),mt=_.getActiveCubeFace(),Nt=_.getActiveMipmapLevel();_.setRenderTarget(et),_.getClearColor(F),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),te&&Tt.render(G);let kt=_.toneMapping;_.toneMapping=Yi;let Rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),$t===!0&&ot.setGlobalState(_.clippingPlanes,W),Ga(C,G,W),Jt.updateMultisampleRenderTarget(et),Jt.updateRenderTargetMipmap(et),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let me=0,Le=z.length;me<Le;me++){let be=z[me],ve=be.object,Dt=be.geometry,Re=be.material,ae=be.group;if(Re.side===Ve&&ve.layers.test(W.layers)){let Cn=Re.side;Re.side=vn,Re.needsUpdate=!0,Qf(ve,G,W,Dt,Re,ae),Re.side=Cn,Re.needsUpdate=!0,ee=!0}}ee===!0&&(Jt.updateMultisampleRenderTarget(et),Jt.updateRenderTargetMipmap(et))}_.setRenderTarget(vt,mt,Nt),_.setClearColor(F,H),Rt!==void 0&&(W.viewport=Rt),_.toneMapping=kt}function Ga(C,z,G){let W=z.isScene===!0?z.overrideMaterial:null;for(let B=0,et=C.length;B<et;B++){let ht=C[B],vt=ht.object,mt=ht.geometry,Nt=ht.group,kt=ht.material;kt.allowOverride===!0&&W!==null&&(kt=W),vt.layers.test(G.layers)&&Qf(vt,z,G,mt,kt,Nt)}}function Qf(C,z,G,W,B,et){C.onBeforeRender(_,z,G,W,B,et),C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(_,z,G,W,C,et),B.transparent===!0&&B.side===Ve&&B.forceSinglePass===!1?(B.side=vn,B.needsUpdate=!0,_.renderBufferDirect(G,z,W,B,C,et),B.side=Hi,B.needsUpdate=!0,_.renderBufferDirect(G,z,W,B,C,et),B.side=Ve):_.renderBufferDirect(G,z,W,B,C,et),C.onAfterRender(_,z,G,W,B,et)}function Wa(C,z,G){z.isScene!==!0&&(z=_t);let W=bt.get(C),B=d.state.lights,et=d.state.shadowsArray,ht=B.state.version,vt=Y.getParameters(C,B.state,et,z,G),mt=Y.getProgramCacheKey(vt),Nt=W.programs;W.environment=C.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(C.isMeshStandardMaterial?De:Ze).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Nt===void 0&&(C.addEventListener("dispose",j),Nt=new Map,W.programs=Nt);let kt=Nt.get(mt);if(kt!==void 0){if(W.currentProgram===kt&&W.lightsStateVersion===ht)return ed(C,vt),kt}else vt.uniforms=Y.getUniforms(C),C.onBeforeCompile(vt,_),kt=Y.acquireProgram(vt,mt),Nt.set(mt,kt),W.uniforms=vt.uniforms;let Rt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=ot.uniform),ed(C,vt),W.needsLights=m1(C),W.lightsStateVersion=ht,W.needsLights&&(Rt.ambientLightColor.value=B.state.ambient,Rt.lightProbe.value=B.state.probe,Rt.directionalLights.value=B.state.directional,Rt.directionalLightShadows.value=B.state.directionalShadow,Rt.spotLights.value=B.state.spot,Rt.spotLightShadows.value=B.state.spotShadow,Rt.rectAreaLights.value=B.state.rectArea,Rt.ltc_1.value=B.state.rectAreaLTC1,Rt.ltc_2.value=B.state.rectAreaLTC2,Rt.pointLights.value=B.state.point,Rt.pointLightShadows.value=B.state.pointShadow,Rt.hemisphereLights.value=B.state.hemi,Rt.directionalShadowMap.value=B.state.directionalShadowMap,Rt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Rt.spotShadowMap.value=B.state.spotShadowMap,Rt.spotLightMatrix.value=B.state.spotLightMatrix,Rt.spotLightMap.value=B.state.spotLightMap,Rt.pointShadowMap.value=B.state.pointShadowMap,Rt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=kt,W.uniformsList=null,kt}function td(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=to.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function ed(C,z){let G=bt.get(C);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function d1(C,z,G,W,B){z.isScene!==!0&&(z=_t),Jt.resetTextureUnits();let et=z.fog,ht=W.isMeshStandardMaterial?z.environment:null,vt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Qs,mt=(W.isMeshStandardMaterial?De:Ze).get(W.envMap||ht),Nt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!G.morphAttributes.position,ee=!!G.morphAttributes.normal,me=!!G.morphAttributes.color,Le=Yi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=_.toneMapping);let be=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ve=be!==void 0?be.length:0,Dt=bt.get(W),Re=d.state.lights;if($t===!0&&(Z===!0||C!==b)){let gn=C===b&&W.id===y;ot.setState(W,C,gn)}let ae=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Re.state.version||Dt.outputColorSpace!==vt||B.isBatchedMesh&&Dt.batching===!1||!B.isBatchedMesh&&Dt.batching===!0||B.isBatchedMesh&&Dt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Dt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Dt.instancing===!1||!B.isInstancedMesh&&Dt.instancing===!0||B.isSkinnedMesh&&Dt.skinning===!1||!B.isSkinnedMesh&&Dt.skinning===!0||B.isInstancedMesh&&Dt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Dt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Dt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Dt.instancingMorph===!1&&B.morphTexture!==null||Dt.envMap!==mt||W.fog===!0&&Dt.fog!==et||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ot.numPlanes||Dt.numIntersection!==ot.numIntersection)||Dt.vertexAlphas!==Nt||Dt.vertexTangents!==kt||Dt.morphTargets!==Rt||Dt.morphNormals!==ee||Dt.morphColors!==me||Dt.toneMapping!==Le||Dt.morphTargetsCount!==ve)&&(ae=!0):(ae=!0,Dt.__version=W.version);let Cn=Dt.currentProgram;ae===!0&&(Cn=Wa(W,z,B));let Sr=!1,Rn=!1,Co=!1,Ie=Cn.getUniforms(),Gn=Dt.uniforms;if(Mt.useProgram(Cn.program)&&(Sr=!0,Rn=!0,Co=!0),W.id!==y&&(y=W.id,Rn=!0),Sr||b!==C){Mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ie.setValue(L,"projectionMatrix",C.projectionMatrix),Ie.setValue(L,"viewMatrix",C.matrixWorldInverse);let Mn=Ie.map.cameraPosition;Mn!==void 0&&Mn.setValue(L,rt.setFromMatrixPosition(C.matrixWorld)),zt.logarithmicDepthBuffer&&Ie.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ie.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Rn=!0,Co=!0)}if(B.isSkinnedMesh){Ie.setOptional(L,B,"bindMatrix"),Ie.setOptional(L,B,"bindMatrixInverse");let gn=B.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ie.setValue(L,"boneTexture",gn.boneTexture,Jt))}B.isBatchedMesh&&(Ie.setOptional(L,B,"batchingTexture"),Ie.setValue(L,"batchingTexture",B._matricesTexture,Jt),Ie.setOptional(L,B,"batchingIdTexture"),Ie.setValue(L,"batchingIdTexture",B._indirectTexture,Jt),Ie.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Ie.setValue(L,"batchingColorTexture",B._colorsTexture,Jt));let Wn=G.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&it.update(B,G,Cn),(Rn||Dt.receiveShadow!==B.receiveShadow)&&(Dt.receiveShadow=B.receiveShadow,Ie.setValue(L,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Gn.envMap.value=mt,Gn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(Gn.envMapIntensity.value=z.environmentIntensity),Rn&&(Ie.setValue(L,"toneMappingExposure",_.toneMappingExposure),Dt.needsLights&&p1(Gn,Co),et&&W.fog===!0&&Q.refreshFogUniforms(Gn,et),Q.refreshMaterialUniforms(Gn,W,N,k,d.state.transmissionRenderTarget[C.id]),to.upload(L,td(Dt),Gn,Jt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(to.upload(L,td(Dt),Gn,Jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ie.setValue(L,"center",B.center),Ie.setValue(L,"modelViewMatrix",B.modelViewMatrix),Ie.setValue(L,"normalMatrix",B.normalMatrix),Ie.setValue(L,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let gn=W.uniformsGroups;for(let Mn=0,Ch=gn.length;Mn<Ch;Mn++){let Ws=gn[Mn];Zt.update(Ws,Cn),Zt.bind(Ws,Cn)}}return Cn}function p1(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function m1(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,z,G){let W=bt.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),bt.get(C.texture).__webglTexture=z,bt.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let G=bt.get(C);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};let g1=L.createFramebuffer();this.setRenderTarget=function(C,z=0,G=0){A=C,v=z,M=G;let W=!0,B=null,et=!1,ht=!1;if(C){let mt=bt.get(C);if(mt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(mt.__webglFramebuffer===void 0)Jt.setupRenderTarget(C);else if(mt.__hasExternalTextures)Jt.rebindTextures(C,bt.get(C.texture).__webglTexture,bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Rt=C.depthTexture;if(mt.__boundDepthTexture!==Rt){if(Rt!==null&&bt.has(Rt)&&(C.width!==Rt.image.width||C.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(C)}}let Nt=C.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ht=!0);let kt=bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?B=kt[z][G]:B=kt[z],et=!0):C.samples>0&&Jt.useMultisampledRTT(C)===!1?B=bt.get(C).__webglMultisampledFramebuffer:Array.isArray(kt)?B=kt[G]:B=kt,R.copy(C.viewport),P.copy(C.scissor),D=C.scissorTest}else R.copy(nt).multiplyScalar(N).floor(),P.copy(ft).multiplyScalar(N).floor(),D=wt;if(G!==0&&(B=g1),Mt.bindFramebuffer(L.FRAMEBUFFER,B)&&W&&Mt.drawBuffers(C,B),Mt.viewport(R),Mt.scissor(P),Mt.setScissorTest(D),et){let mt=bt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,mt.__webglTexture,G)}else if(ht){let mt=z;for(let Nt=0;Nt<C.textures.length;Nt++){let kt=bt.get(C.textures[Nt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Nt,kt.__webglTexture,G,mt)}}else if(C!==null&&G!==0){let mt=bt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mt.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(C,z,G,W,B,et,ht,vt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ht!==void 0&&(mt=mt[ht]),mt){Mt.bindFramebuffer(L.FRAMEBUFFER,mt);try{let Nt=C.textures[vt],kt=Nt.format,Rt=Nt.type;if(!zt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-W&&G>=0&&G<=C.height-B&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt),L.readPixels(z,G,W,B,Et.convert(kt),Et.convert(Rt),et))}finally{let Nt=A!==null?bt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(C,z,G,W,B,et,ht,vt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ht!==void 0&&(mt=mt[ht]),mt)if(z>=0&&z<=C.width-W&&G>=0&&G<=C.height-B){Mt.bindFramebuffer(L.FRAMEBUFFER,mt);let Nt=C.textures[vt],kt=Nt.format,Rt=Nt.type;if(!zt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt),L.readPixels(z,G,W,B,Et.convert(kt),Et.convert(Rt),0);let me=A!==null?bt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,me);let Le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await mp(L,Le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(ee),L.deleteSync(Le),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,G=0){let W=Math.pow(2,-G),B=Math.floor(C.image.width*W),et=Math.floor(C.image.height*W),ht=z!==null?z.x:0,vt=z!==null?z.y:0;Jt.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ht,vt,B,et),Mt.unbindTexture()};let x1=L.createFramebuffer(),v1=L.createFramebuffer();this.copyTextureToTexture=function(C,z,G=null,W=null,B=0,et=null){et===null&&(B!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=B,B=0):et=0);let ht,vt,mt,Nt,kt,Rt,ee,me,Le,be=C.isCompressedTexture?C.mipmaps[et]:C.image;if(G!==null)ht=G.max.x-G.min.x,vt=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,Nt=G.min.x,kt=G.min.y,Rt=G.isBox3?G.min.z:0;else{let Wn=Math.pow(2,-B);ht=Math.floor(be.width*Wn),vt=Math.floor(be.height*Wn),C.isDataArrayTexture?mt=be.depth:C.isData3DTexture?mt=Math.floor(be.depth*Wn):mt=1,Nt=0,kt=0,Rt=0}W!==null?(ee=W.x,me=W.y,Le=W.z):(ee=0,me=0,Le=0);let ve=Et.convert(z.format),Dt=Et.convert(z.type),Re;z.isData3DTexture?(Jt.setTexture3D(z,0),Re=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Jt.setTexture2DArray(z,0),Re=L.TEXTURE_2D_ARRAY):(Jt.setTexture2D(z,0),Re=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let ae=L.getParameter(L.UNPACK_ROW_LENGTH),Cn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Sr=L.getParameter(L.UNPACK_SKIP_PIXELS),Rn=L.getParameter(L.UNPACK_SKIP_ROWS),Co=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,be.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Nt),L.pixelStorei(L.UNPACK_SKIP_ROWS,kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Rt);let Ie=C.isDataArrayTexture||C.isData3DTexture,Gn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let Wn=bt.get(C),gn=bt.get(z),Mn=bt.get(Wn.__renderTarget),Ch=bt.get(gn.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ch.__webglFramebuffer);for(let Ws=0;Ws<mt;Ws++)Ie&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(C).__webglTexture,B,Rt+Ws),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(z).__webglTexture,et,Le+Ws)),L.blitFramebuffer(Nt,kt,ht,vt,ee,me,ht,vt,L.DEPTH_BUFFER_BIT,L.NEAREST);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||C.isRenderTargetTexture||bt.has(C)){let Wn=bt.get(C),gn=bt.get(z);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,x1),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,v1);for(let Mn=0;Mn<mt;Mn++)Ie?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wn.__webglTexture,B,Rt+Mn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wn.__webglTexture,B),Gn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,et,Le+Mn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,et),B!==0?L.blitFramebuffer(Nt,kt,ht,vt,ee,me,ht,vt,L.COLOR_BUFFER_BIT,L.NEAREST):Gn?L.copyTexSubImage3D(Re,et,ee,me,Le+Mn,Nt,kt,ht,vt):L.copyTexSubImage2D(Re,et,ee,me,Nt,kt,ht,vt);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Gn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Re,et,ee,me,Le,ht,vt,mt,ve,Dt,be.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,et,ee,me,Le,ht,vt,mt,ve,be.data):L.texSubImage3D(Re,et,ee,me,Le,ht,vt,mt,ve,Dt,be):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,et,ee,me,ht,vt,ve,Dt,be.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,et,ee,me,be.width,be.height,ve,be.data):L.texSubImage2D(L.TEXTURE_2D,et,ee,me,ht,vt,ve,Dt,be);L.pixelStorei(L.UNPACK_ROW_LENGTH,ae),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Cn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Sr),L.pixelStorei(L.UNPACK_SKIP_ROWS,Rn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Co),et===0&&z.generateMipmaps&&L.generateMipmap(Re),Mt.unbindTexture()},this.initRenderTarget=function(C){bt.get(C).__webglFramebuffer===void 0&&Jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Jt.setTextureCube(C,0):C.isData3DTexture?Jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Jt.setTexture2DArray(C,0):Jt.setTexture2D(C,0),Mt.unbindTexture()},this.resetState=function(){v=0,M=0,A=null,Mt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}});function kc(i){let t=i.wave;for(;t<ua.length&&(i.front?.best||0)>=ua[t];)t++;return t}function Es(i){if(i>=27)return"Блокпост";if(i>=12)return"Второй эшелон";let t=Ne(i);if(t<=6)return["Высота 17","Разъезд","Чёрный бор","Пепелище","Костяной ров","Устье","Разлом"][t];let e=Math.floor((t-7)/10);return C_[fa(t)]+(e?" · "+(e+1):"")}function Fn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function ji(i){if(i<1)return null;let t=Fn(8364+i*75437),e=(i%2?-1:1)*(4.9+t()*(i>6?8.91:3.2)),n=-i*40+7+(t()-.5)*2.36,s=i===1?3:i===2?2:i===3?0:i===4||t()<Math.min(.38,.63/(i-2))?1:0;return{x:e,z:n,i,count:s,number:A_(i)}}function da(i,t){var e;return(e=i.front.records)[t]??(e[t]={})}function Bc(i){let t=i.player,e=i.front;if(t.z>=14&&e.medWave!==i.wave&&(t.hp<t.maxHp||t.z>26))return{...Ke,kind:"medic",label:"Медпункт"};let n=Math.max(1,Ne(t.z)),s=ji(n);for((s.z>t.z+6||Nn(i,n).used)&&(s=ji(++n));Nn(i,n).used&&-s.z<e.best+14;)s=ji(++n);return{...s,kind:As(i,n)?"radio":"cache",label:"Пост "+s.number}}function As(i,t){let e=ji(t);if(!e)return 0;let n=Nn(i,t),s=0;for(let r=0;r<e.count;r++)n[$p(t,r)]!==0&&s++;return s}function fn(i){if(no.has(i))return no.get(i);let t=-i*40,e=Fn((6675285^Math.imul(i,1274231))>>>0),n=(v,M)=>v+(M-v)*e(),s=[],r=[],o=[],a=[],l=[],c=[],h=[],u=(v,M,A,y=0,b=1,R=1)=>s.push({kind:v,x:M,z:A,yaw:y,r:b,h:R}),f=(v,M,A)=>u("wreck",v,M,A,1.97,1.7),m=(v,M,A)=>u("bunker",v,M,A,2.21,2.53),g=(v,M,A=Math.PI/2)=>u("sacks",v,M,A,1.04,.67),x=(v,M,A=0)=>u("hedgehog",v,M,A,.76,.98),p=(v,M,A)=>u("wall",v,M,A,1.4,2);function d(v,M,A="soldier",y=1.1,b=Math.PI){a.push({x:v,z:M,kind:A,travel:y,dir:b,band:i,key:$p(i,a.length)})}let w=ji(i),T=fa(i);if(i===-1){for(let v of[-1,1]){u("tower",v*6.6,46.85,-.17*v,1.48,5.7),u("truck",v*12.8,35.5,v*.16+3.14,2.08,2.49),u("tent",v*20.5,41.1,-.2*v,2.64,2.5),m(v*20.45,27.5,-.34*v+Math.PI),g(v*4.2,30.9),g(v*6.7,30.9),g(v*12.5,23.9),g(v*15.2,23.9),x(v*24,38.65,.7),d(v*9.2,28.2,"tank",.32,Math.PI+v*.28),d(v*15.94,40,"tank",.32,Math.PI-v*.28);for(let[M,A]of[[3.7,32.48],[6.55,32.49],[12.4,25.49],[15.13,25.48],[18,31.28],[10,40.8],[4.26,42.7],[2.55,41.1],[23.56,33.32],[6.54,22.43]])d(v*M,A,"soldier",.66);h.push([[v*21.8,22.1],[v*22.4,32],[v*25.9,44.7]]),c.push(["crate",v*5,36.81,.3],["crate",v*5.78,37.36,-.04],["crate",v*5.6,36.4,.42])}u("tent",7.8,38.8,-.14,2.57,2.45),u("truck",-6.75,38.2,Math.PI+.04,2.08,2.48),u("truck",-3.6,25.45,Math.PI-.26,2.06,2.38),d(2.8,23.76,"soldier",.84),d(-.76,35.67,"soldier",.64),d(4.92,38.1,"soldier",.32),o.push([-30,22.42,-23,22.42,-19,27,-14.95,27,-10.43,31],[16,32,19.08,34.13,25,34.13,28,31.61,31,31.61]),r.push([-16,33.6,1.86],[23,23.28,2.11],[-1,22.42,1.48])}else if(i===0){f(6,-4.2,-1.03),f(-12,8.8,1.1),f(23,-9.9,2.75),m(-9.3,-1.8,1.2),m(13.45,6.4,-2.36),m(-26.3,-7,2),m(27.6,2,-1.32),p(-3.9,-12.95,1.48),p(18,-17,-.69),p(27,12,0),p(-21.9,15,.3);for(let v of[[-5.4,2.55,-.2],[8.6,-8.35,1],[-14.6,-6,2],[4.8,14.7,2.2],[21.62,3,.65],[-19,11,2.5],[-5.2,9.8,1.2],[9.8,2,.8],[-27,2,1]])x(...v);for(let v of[[-2.6,4.8,1.58],[-2,-6,1.57],[1.32,-6,1.57],[-11.2,2,1.58],[-13.9,2,1.58],[10.6,9.1,1.65],[14,-7.6,0],[4.6,-15,2.27],[-22.7,-11.7,.29],[-12,14.2,1.29],[19.6,-12.1,2.41],[-6,-17,1.32]])g(...v);r.push([-4.3,-2.1,2.15],[7.4,4,2.35],[11,-5,1.65],[-11,-7,2.8],[0,-16,2.8],[-15,11,1.8],[-4,13,1.9],[8,15,1.3],[19,16,2.85],[-25,16,2.9],[26,-6,3.35],[-28,-11,2.2],[-25,-1,1.85],[14,1.6,1.5]),o.push([-27,-16,-18,-16,-14,-12,-8,-12,-4,-8,3,-8,6,-11,16,-11,20,-15,28,-15],[-28,8,-21,8,-17,4,-9,4,-6,7,2,7,6,11,14,11,18,7,25,7],[16,-11,16,-4,19,-1,19,6],[-18,-16,-18,-10,-21,-7,-21,7]);for(let[v,M]of[[-4,4],[6,-.6],[-6,-5],[1,-10],[9,8],[-12,-10],[-14,4],[3,11],[13,-10],[-4.42,14.9],[-8,10.78],[16.34,13.2],[2.67,16.67],[-12.25,16.5],[-23,5.4],[23,11.9]])d(v,M);d(12.4,-1.21,"tank",1.42,1.57),d(-10.7,-8.91,"tank",1.25,1.57),d(-8.7,15.32,"tank",1.1,Math.PI+.43),d(8.2,16.43,"tank",1.08,Math.PI-.65),l.push([2.93,-2.1,.93],[-5.1,5.26,-1.06],[12.7,-6.6,.61],[-11.5,-11.88,1.7],[2.28,15,-1.36],[24,7.2,2.16],[-19,-9,-.84],[-11,12.5,-1]),h.push([[-18,18],[-12,12],[-3.5,9.16],[3.69,9.26]],[[26,-2],[21,-8],[16,-13],[9,-18]],[[2.5,-12.6],[-5.5,-15.8],[-13.1,-16.7],[-20.6,-14.5]]);for(let v of[[-6.1,.67],[7.1,-1.64],[-.86,4.61],[-4.84,-5.53],[9.67,10.17],[-13,13],[-12,1.6],[1.4,-11.9],[10.1,-13],[17,15],[22,6]])c.push(["crate",...v,n(-.7,.7)]);for(let v of[[-6,-4.8,1.14],[5.4,6.24,.22],[15,15,.176],[-21,14,-1.21],[7.9,-18,.72],[-11,17,.17],[-22,-16,.91],[13,-1.9,.1]])c.push(["engine",...v])}else{let{x:v,z:M,count:A}=w,y=Math.sign(v);g(v-1.21,M-2.19),g(v+1.21,M-2.19),g(v+y*2.57,M-.5,.14),c.push(["radio",v+.86*y,M+.22,-.16*y],["crate",v+y*1.91,M+1.09,.25]);for(let R=0;R<3;R++){let P=v+y*(R-1)*1.14,D=M-(R===1?-.85:.48);R<A?d(P,D,"soldier",.46):l.push([P,D,n(-3,3)])}if(A||l.push([v-y*2.67,M+.55,-y*1.13],[v+y*1.83,M+3.71,2.36]),i===1){d(11.25,-28.3,"tank",.5,Math.PI-.44),d(9.41,-30.25),d(13.65,-27.13),d(-16.71,-24.66),m(-12.6,-28.7,.51),f(-19.6,-37.2,2.6),f(17.4,-43.2,-.85),p(4.92,-23.8,1.8),x(4.82,-32.8,.5);for(let R of[-22.7,-15.22,12.36,20.3])u("wagon",R,un(R),1.26,2.59,2.56);u("crossing",-3.2,un(-3.2)+2.19,.39,.51,2.45),u("crossing",3.7,un(3.7)-2.21,.39,.51,2.45),h.push([[-25,-34],[-17,-32],[-8.86,-31]],[[4.6,-37.2],[12.52,-34.9],[22,-32]]),o.push([-30,-24,-22,-24,-19,-27,-13,-27,-8.5,-24,-2,-24,1,-27,6,-27],[-22,-54,-9,-54,-6,-51,2,-51,6,-54,16,-54,18,-56,27,-56])}else if(i===2)f(7.3,-83.7,2.45),m(16,-67,.24),f(-14.67,-76.37,-1.16),o.push([26,-68,19,-68,15,-72,10,-72],[10,-93,3,-93,-1,-89,-14,-89,-19,-84,-29,-84]),h.push([[9.9,-97.17],[12.25,-83.5],[14.23,-74.6]]);else if(i===3){for(let[R,P,D]of[[-14,-3,.43],[11,-9,.27],[16,9,-.23],[-7,-11,-.78],[-21,14,.33]])u("gable",R,t+P,D,2.01,3.1);u("stove",5.6,t+2,-.48,1.09,3.45),u("stove",-17,t-14,.12,1.09,3.45),f(22,t-3,2.43),p(-3.9,t-1.3,1.37),p(7.63,t-14.2,1.63),o.push([-26,t+3,-18,t+3,-12,t+9,-8,t+9],[7,t+15,17,t+15,23,t+10,28,t+10]),h.push([[8,t+17],[6,t+6],[4,t-4],[-2,t-11]])}else{let R=n(-1.3,1.35);if(T==="bone"){for(let P of[-1,1])for(let D=0;D<4;D++){let F=6.7-D*.69+R,H=t-D*2.86;u("rib",P*F,H,-P*1.58+n(-.215,.19),.85,2.4)}i%2===0&&f(-y*7.86,t+8.2,.96),i===4&&m(y*15.2,t+13,1.3)}else if(T==="hive"){for(let P of[-1,1])u("nest",P*n(4.4,6.9),t-2+P*2,n(0,3),1.59,2.15),u("nest",P*n(9,13.4),t-9.17,n(0,6),1.59,2.15);m(-y*7.1,t+11,-y*1.37),o.push([-27,t-13,-17,t-13,-12,t-10,-5,t-10,0,t-6,8,t-6,12,t-3,26,t-3])}else if(T==="gate"){for(let P of[-1,1])u("spire",P*4.86,t-1.13,-P*1.49,1.26,4.55),u("spire",P*7.41,t-10.2,-P*2.11,1.26,4.55),u("rib",P*n(11,14),t-3.79,-P*1.11,.96,2.51);u("spine",-y*9.8,t+6,.41,1.07,2.38)}else if(T==="iron"){for(let P of[-1,1])f(P*n(4.38,6.9),t-2.88,.48*P+R),f(P*n(11,17),t-9.94,2.71+R);u("wagon",-y*10,t+8,1.5+R*.24,2.59,2.56),p(7.86,t-11.6,2.54),o.push([-27,t-13,-15,t-13,-9,t-16,1,t-16,4,t-13,12,t-13])}else{u("gable",-y*7.94,t+9.7,.31+R,2.13,3.27);for(let P of[-1,1])u("birch",P*5.64,t-5-.87*P,n(0,6.2),.452,4.38);u("spire",-y*9.85,t-12.33,-y*1.47,1.26,4.55),o.push([-27,t-4,-12,t-4,-8,t-8,-2,t-8,3,t-12,21,t-12])}i%3!==0&&o.push([y*28,t+1,y*20,t+1,y*16,t+4,y*14,t+4])}let b=(R,P,D)=>Math.abs(R)>D+1.7&&Math.hypot(R-v,P-M)>D+4.33&&s.every(F=>(R-F.x)**2+(P-F.z)**2>(D+F.r+.92)**2)&&a.every(F=>(R-F.x)**2+(P-F.z)**2>(D+1.83)**2)&&(i!==1||Math.abs(P-un(R))>D+2.34);for(let R=0;R<(i===2||T==="grove"?47:i<4?21:29);R++){let P=n(-29,29),D=t+n(-17,17),F=e();b(P,D,1.04)&&(i===2||T==="grove"?u(F<.59?"birch":"pine",P,D,6.28*e(),.38,4.35):T==="gate"&&F<.25&&Math.abs(P)>13?u("spire",P,D,6.28*e(),1.26,4.55):T==="hive"&&F<.28&&b(P,D,1.67)?u("nest",P,D,6.28*e(),1.59,2.15):i>=4&&T!=="iron"&&F<.67?u("spine",P,D,6.28*e(),1.03,2.35):x(P,D,n(0,3)))}for(let R=0;R<16;R++){let P=n(-29,29),D=t+n(-16,16),F=n(1.36,3.35);Math.hypot(P-v,D-M)<5.6||i===1&&Math.abs(D-un(P))<4.5||(r.push([P,D,F]),R%3===2&&l.push([P+F*.86,D+.37,n(-3,3)]))}}let _=[];for(let v of o)for(let M=0;M<v.length-2;M+=2){let A=v[M],y=v[M+1],b=v[M+2]-A,R=v[M+3]-y,P=Math.hypot(b,R);_.push({x:A,z:y,dx:b/P,dz:R/P,len:P,yaw:Math.atan2(b,R)})}let S={i,z0:t,zone:T,start:t-20,end:t+20,obstacles:s,craters:r,guards:a,fallen:l,lines:h,extras:c,segments:_,post:w};return no.size>15&&no.delete(no.keys().next().value),no.set(i,S),S}var Ne,A_,io,pi,he,so,ua,Yp,C_,fa,Ji,un,Ke,Oc,$p,Nn,no,Tn=ne(()=>{Ne=i=>Math.max(-1,Math.floor((20-i)/40)),A_=i=>String(i+6).padStart(2,"0"),io=i=>56+i*80,pi=["queen","herald","boss"],he=i=>i==="boss"||i==="queen"||i==="herald",so=i=>Math.min(1.6,Math.max(-.38,-i/115)),ua=[0,31,67,116,211,391,648];Yp=["grove","iron","hive","bone","gate"],C_={grove:"Слепая роща",iron:"Мёртвый полк",hive:"Гнездовье",bone:"Каменный зев",gate:"Чёрные шпили"},fa=i=>i<4?"field":i===4?"bone":i===5?"hive":i===6?"gate":Yp[Math.floor((i-7)/2)%Yp.length];Ji=i=>Math.sin(i*.071)*1.89+Math.sin(i*.175)*.55,un=i=>-45+i*.32,Ke={x:2.5,z:38};Oc=()=>({rev:2,best:0,cleared:0,gate:0,highWater:0,records:{},posts:0,rescued:0,cache:0,medWave:0,air:null,firstAid:!1}),$p=(i,t)=>"p"+i+"_"+t,Nn=(i,t)=>i.front.records[t]||{};no=new Map});function jp(i){let t=Ne(i),e=pa.get(t);if(!e){let n=[];for(let s=Math.max(-1,t-1);s<=t+1;s++)n.push(...fn(s).obstacles);e={obstacles:n,solid:n.filter(s=>s.h>=1.54)},pa.size>6&&pa.delete(pa.keys().next().value),pa.set(t,e)}return e}function Ai(i,t,e=fn(Ne(t))){let n=9;for(let s of e.segments){let r=i-s.x,o=t-s.z;if(Math.abs(r)>s.len+3||Math.abs(o)>s.len+3)continue;let a=Yt(r*s.dx+o*s.dz,0,s.len);n=Math.min(n,Ge(r-s.dx*a,o-s.dz*a))}return Math.sqrt(n)}function I_(i,t,e,n){let s=.13*Math.sin(i*.24+t*.19)+.09*Math.cos(t*.38-i*.13)+.05*Math.sin(i*.73)*Math.cos(t*.75);s+=se(53,173,-t)*(.23*Math.sin(i*.41+t*.41)+.33*Math.cos(t*.26-i*.23)),s+=-.96*(1-se(.72,1.39,e))+.21*(1-se(.03,.67,Math.abs(1.57-e)));for(let[o,a,l]of n.craters){let c=o-i,h=a-t;if(Math.abs(c)>l*1.35||Math.abs(h)>l*1.35)continue;let u=Math.sqrt(c*c+h*h)/l;s+=l*(.09*(1-se(0,.35,Math.abs(u-.91)))-.26*(1-se(.15,.88,u)))}let r=Math.abs(t-un(i));return n.i===1&&(s=dn(.09,s,se(1.66,3.43,r))),n.i===-1&&(s=dn(s,.058,se(39,45,t))),s}function P_(i){if(ro.has(i))return ro.get(i);let t={band:fn(i),values:new Float32Array((Jp+1)*ao).fill(NaN)};return ro.size>7&&ro.delete(ro.keys().next().value),ro.set(i,t),t}function ma(i,t){let e=i.values[t];if(e===e)return e;let n=t%ao*.5-qu,s=i.band.start+Math.floor(t/ao)*.5,r=fn(Ne(s));return i.values[t]=I_(n,s,Ai(n,s,r),r),i.values[t]}function Lt(i,t){let e=P_(Ne(t)),n=Yt((i+qu)*2,0,Zp-1e-4),s=Yt((t-e.band.start)*2,0,Jp-1e-4),r=(s|0)*ao+(n|0);return n%1===0&&s%1===0?ma(e,r):dn(dn(ma(e,r),ma(e,r+1),n%1),dn(ma(e,r+ao),ma(e,r+ao+1),n%1),s%1)}function Qi(i,t,e=.4){return!Hc(t).some(n=>Ge(i-n.x,t-n.z)<(n.r+e)**2)}function pn(i,t=!1){if(!t)for(let e=0;e<2;e++)for(let n of Hc(i.z)){let s=i.x-n.x,r=i.z-n.z,o=i.r+n.r;if(Math.abs(s)>o||Math.abs(r)>o||i.h>n.h)continue;let a=s*s+r*r;if(a<o*o){let l=o/Math.sqrt(a||1);i.x=n.x+(a?s*l:o),i.z=n.z+r*l}}i.x=Yt(i.x,-Vc,Vc),i.z=Math.min(i.z,45.4)}function Yu(i,t,e,n){let s=Math.sin(t),r=Math.cos(t),o=4,a=null;for(let h of Hc(i.z)){let u=h.x-i.x,f=h.z-i.z;if(Math.abs(u)>6||Math.abs(f)>6)continue;let m=h.r+i.r+.09,g=u*s+f*r;g<0||g>o||Math.abs(s*f-r*u)>m||g>Math.hypot(e-i.x,n-i.z)||(a=h,o=g)}if(!a)return i.steering=0,t;let l=Math.sin(t-He(i,a))>0?1:-1;(!i.steering||i.avoidingX!==a.x||i.avoidingZ!==a.z)&&(i.steering=l,i.avoidingX=a.x,i.avoidingZ=a.z);let c=a.r+i.r+.18;return He(i,a)+i.steering*Math.asin(Math.min(1,c/Math.sqrt(Ot(i,a))))}function xa(i,t,e,n,s,r,o=e){let a=Lt(i,t)+e,l=Lt(i+n*r,t+s*r)+o,c=r;for(let h of jp(t).solid){let u=h.x-i,f=h.z-t,m=u*n+f*s;if(m<.1||m>c+h.r)continue;let g=h.kind==="wall"?h.r*.78:h.r,x=g*g-(u*s-f*n)**2;if(x<=0)continue;let p=m-Math.sqrt(x);if(p>=c||p<0)continue;let d=dn(a,l,Math.min(1,m/Math.max(.01,r)));Lt(h.x,h.z)+h.h>d+.01&&(c=p)}return c}function Cs(i,t,e){let n=t.x-i.x,s=t.z-i.z,r=Math.hypot(n,s)||.001;return xa(i.x,i.z,i.h+e,n/r,s/r,r,t.h+t.r)>=r-.11}function L_(i){if(oo.has(i))return oo.get(i);let t=new Float32Array(ge*ge).fill(6);for(let e of Hc(i)){let n=Ki+e.x/mi,s=Ki+(e.z-i)/mi,r=(e.r+2.6)/mi;for(let o=Math.max(0,Math.ceil(s-r));o<=Math.min(ge-1,s+r);o++)for(let a=Math.max(0,Math.ceil(n-r));a<=Math.min(ge-1,n+r);a++){let l=o*ge+a;t[l]=Math.min(t[l],Math.sqrt(Ge(a-n,o-s))*mi-e.r)}}for(let e=ge-1;e>=0&&i+(e-Ki)*mi>45.4;e--)t.fill(0,e*ge,(e+1)*ge);return oo.size>6&&oo.delete(oo.keys().next().value),oo.set(i,t),t}function D_(i,t){let e=Math.min(30,Math.round((i.z+t.z)/20)*10),n=L_(e),s=g=>[(g%ge-Ki)*mi,e+(Math.floor(g/ge)-Ki)*mi],r=(g,x)=>Yt(Math.round(g/mi)+Ki,0,ge-1)+ge*Yt(Math.round((x-e)/mi)+Ki,0,ge-1),o=r(t.x,t.z),a=r(i.x,i.z),l=a;if(n[l]<i.r+.079){let g=1/0,x=a%ge,p=a/ge|0;for(let d=Math.max(0,p-3);d<=Math.min(ge-1,p+3);d++)for(let w=Math.max(0,x-3);w<=Math.min(ge-1,x+3);w++){let T=w+d*ge;if(n[T]<i.r+.079)continue;let[_,S]=s(T),v=_-i.x,M=S-i.z,A=v*v+M*M;if(A>=g)continue;let y=!0;for(let b=.2;b<1;b+=.2)if(!Qi(i.x+v*b,i.z+M*b,i.r-.048)){y=!1;break}y&&(g=A,l=T)}}let c=l,h=1/0,u=0,f=1;for(Xu[0]=l,ga.fill(-1),ga[l]=l;u<f;){let g=Xu[u++],x=g%ge,p=Math.floor(g/ge),d=(x-Ki)*mi-t.x,w=e+(p-Ki)*mi-t.z,T=d*d+w*w;if(T<h&&(h=T,c=g),g===o||h<.81)break;for(let _=-1;_<=1;_++)for(let S=-1;S<=1;S++){if(x+_<0||x+_>=ge||p+S<0||p+S>=ge)continue;let v=g+_+ge*S;if(ga[v]>=0)continue;let M=n[g]<i.r+.079&&n[v]>n[g]+.008;!M&&n[v]<i.r+.079||!M&&g!==l&&_&&S&&Math.min(n[g+_],n[g+ge*S])<i.r-.106||(ga[v]=g,Xu[f++]=v)}}let m=[];for(let g=c;g!==l;g=ga[g])m.push(s(g));return l!==a&&m.push(s(l)),m.reverse(),m.slice(0,14)}function Kp(i,t,e,n){if((!i.checkAt||i.age>=i.checkAt)&&(i.checkAt&&i.movingSince>=.63&&i.lastDistance-n<.29&&n>2.07&&(i.route=D_(i,t)),i.checkAt=i.age+1.18,i.movingSince=0,i.lastDistance=n),i.route?.length){for(;i.route.length&&Ge(i.x-i.route[0][0],i.z-i.route[0][1])<.111;)i.route.shift();if(i.route.length)return Zn(i.route[0][0]-i.x,i.route[0][1]-i.z)}return Yu(i,e,t.x,t.z)}var Ct,Yt,dn,Ge,Ot,Zn,He,jn,se,Vc,qu,Zp,AS,pa,Hc,ro,ao,Jp,mi,ge,Ki,ga,Xu,oo,Fe=ne(()=>{Tn();Ct=Math.PI*2,Yt=(i,t,e)=>Math.min(e,Math.max(t,i)),dn=(i,t,e)=>i+(t-i)*e,Ge=(i,t)=>i*i+t*t,Ot=(i,t)=>Ge(i.x-t.x,i.z-t.z),Zn=(i,t)=>Math.atan2(i,t),He=(i,t)=>Zn(t.x-i.x,t.z-i.z),jn=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),se=(i,t,e)=>(e=Yt((e-i)/(t-i),0,1),e*e*(3-2*e)),Vc=30.5,qu=52,Zp=qu*4,AS=fn(0).obstacles,pa=new Map;Hc=i=>jp(i).obstacles;ro=new Map,ao=Zp+1,Jp=80;mi=.75,ge=81,Ki=40,ga=new Int16Array(ge*ge),Xu=new Int16Array(ge*ge),oo=new Map});function U_(){let i=Fn(61),t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d",{alpha:!1});e.fillStyle="#fbfbf7",e.fillRect(0,0,512,512);for(let s=0;s<13650;s++){let r=i()*512,o=i()*512,a=1+i()*7,l=.43+i()*1.21;e.fillStyle=s%3===1?"#4b565c":"#746551",e.globalAlpha=.045+i()*.27,e.beginPath(),e.moveTo(r,o),e.lineTo(r+a,o-.48*a),e.lineTo(r+l,o+l),e.fill()}e.strokeStyle="#49463a";for(let s=0;s<86;s++){let r=i()*512,o=i()*512;e.globalAlpha=i()*.23+.09,e.lineWidth=.62+i()*.727,e.beginPath();for(let a=0;a<4;a++){let l=(3+9*i())*(a===3?.6:1);e.moveTo(r-a*.8,o+a*2.5),e.lineTo(r-a*.8+l,o+a*2.5-.54*l)}e.stroke()}let n=new Si(t);return n.wrapS=n.wrapT=Br,n.colorSpace=Je,n}function lo(i,t,e=!1){let n=i.onBeforeCompile.bind(i),s=e?"actor":"scenery";return i.onBeforeCompile=r=>{n(r),r.uniforms.printStrength=t.strength,r.uniforms.inferno=t.heat,r.fragmentShader=`uniform float printStrength;
uniform float inferno;
`+r.fragmentShader;let o="#include <opaque_fragment>",a=e?`
      float edge=1.-abs(dot(normalize(vViewPosition),normal));
      float shine=smoothstep(.53,.91,edge)*max(0.,normal.y+.39*abs(normal.x));
      outgoingLight+=shine*mix(vec3(.31,.39,.42),vec3(.58,.126,.014),inferno)*.62;
      outgoingLight*=1.-(.48*printStrength)*smoothstep(.82,.997,edge);
    `:"";r.fragmentShader=r.fragmentShader.replace(o,a+`
      float lum=dot(outgoingLight,vec3(.29,.58,.13));
      float stepTone=sqrt(max(.0001,lum));
      float cut=(floor(stepTone*8.0)+.5)/8.0;
      vec3 pigment=outgoingLight*mix(1.,clamp(cut*cut/(.0001+lum),.57,1.5),.54*printStrength);
      float ink=1.-smoothstep(.009,.176,lum);
      vec3 shadowTint=mix(vec3(.005,.014,.024),vec3(.025,.004,.021),inferno);
      pigment=mix(pigment*vec3(1.074,1.019,.987),
        pigment*mix(vec3(.67,.82,1.05),vec3(1.13,.64,.76),inferno)+shadowTint,ink*.82);
      outgoingLight=mix(outgoingLight,pigment,printStrength);
      `+o)},i.customProgramCacheKey=()=>"winter-print-3-"+s,i}function sm(){return{strength:{value:1},heat:{value:0}}}function rm(i){return lo(new Xi({map:U_(),vertexColors:!0}),i)}function lm(i){if(i>=-168)return se(78,192,-i);let[t,e,n]=am(i);return se(78,192,-i)*dn(im[t],im[e],n)}function X_(i,t,e,n){let s=-e,r=se(32,142,s),o=se(112,212,s),a=G_(t,e),l=Math.sin(t*.497+e*.3+Math.sin(e*.478)),c=Math.cos(e*.68+t*.363),h=l+.71*c+.54*Math.sin(t*.973+e*2.173)+.21*Math.cos(t*2.6-e*.341)+.49*a,u=se(.44,1.22,h+.37*r),f=t-Ji(e),m=Math.abs(Math.abs(f)-.985),g=(1-se(1.42,2.64+.287*h,Math.abs(f)))*(1-se(55,155,s)),x=1-se(.174,.482+a*.17,m),p=Ai(t,e,i);n.copy(F_).lerp(N_,se(-1.6,.8,h+.38)),n.lerp(Qp,se(-.31,1.48,-h)*.52),n.lerp(k_,.51*u+.143*a),n.lerp($u,(.29+.38*x+.16*a)*g),Gc.copy(B_).lerp(O_,u*.632),n.lerp(Gc,r*(.52+a*.27)),Gc.copy(V_).lerp(tm,.52+.42*l),n.lerp(Gc,o*.862),s>166&&(n.lerp(om,se(166,198,s)*(.58+.187*c+.121*a)),n.lerp(tm,(1-u)*.162*se(166,198,s)));let d=.836+.185*a+.046*c;p<2.45&&(n.lerp($u,1-se(1.35,2.45,p)),d*=.38+.62*se(.26,1.612,p));for(let[w,T,_]of i.craters){let S=w-t,v=T-e;if(Math.abs(S)>_*1.72||Math.abs(v)>_*1.72)continue;let M=Math.sqrt(S*S+v*v)/_+a*.121;n.lerp(o>.45?em:H_,1-se(.79,1.412,M)),d*=.55+.45*se(.24,1.14,M),M<.52&&s<95&&n.lerp(z_,.625)}i.i===1&&n.lerp($u,(1-se(1.1,2.4,Math.abs(e-un(t))))*.815);for(let w of i.obstacles){let T=t-w.x,_=e-w.z,S=w.r;if(Math.abs(T)>S+6||Math.abs(_)>S+5)continue;let v=Math.sqrt(T*T+_*_)/S;v<1.81&&(d*=.36+.64*se(.66,1.71,v),n.lerp(w.kind==="wreck"||w.kind==="stove"?em:Qp,.83*(1-se(.8,1.8,v))));let M=Yt((T*.81+_*.58)/1.295,0,w.h),A=Math.sqrt(Ge(T-M*1.067,_-M*.766))/(S+.065);A<1.34&&(d*=.582+.418*se(.55,1.34,A))}return n.multiplyScalar(d)}function cm(i,t){let e=pe*2,n=new wn(pe,pe,e,e);n.rotateX(-Math.PI/2);let s=i*pe,r=(t+.5)*pe,o=n.attributes.position,a=n.attributes.uv,l=n.attributes.normal,c=new Float32Array(o.count*3),h;for(let u=0;u<o.count;u++){let f=s+o.getX(u),m=r+o.getZ(u),g=Lt(f,m);if(o.setY(u,g),a.setXY(u,f*.126-m*.031,m*.126+f*.031),u%(e+1)===0&&(h=fn(Ne(m)),m<-166)){let[x,p,d]=am(m);om.copy(nm[x]).lerp(nm[p],d)}X_(h,f,m,W_).toArray(c,u*3),Wc.set(Lt(f-.5,m)-Lt(f+.5,m),1,Lt(f,m-.5)-Lt(f,m+.5)).normalize(),l.setXYZ(u,Wc.x,Wc.y,Wc.z)}return{position:o.array,uv:a.array,normal:l.array,color:c,index:n.index.array}}function hm(i,t,e,n){let s=new Be;for(let g of["position","color","uv","normal"])s.setAttribute(g,new _e(e[g],g==="uv"?2:3));let r=i*pe,o=t*pe,a=pe*2,l=new Uint16Array(e.index.length),c=[],h=0;for(let g=0;g<4;g++)for(let x=0;x<4;x++){let p=r-pe*.5+x*5,d=o+g*5,w=new nn(new Zu(p,-2.01,d),new Zu(p+5,1.33,d+5)).expandByScalar(1.61);c.push({range:w,offset:h});for(let T=0;T<10;T++){let _=((g*10+T)*a+x*10)*6;l.set(e.index.subarray(_,_+60),h),h+=60}}let u=new _e(new Uint16Array(l.length),1);u.setUsage(Ti),s.setIndex(u);let f=new Ue(s,n);f.position.set(r,0,o+pe*.5),f.receiveShadow=!0,f.frustumCulled=!1;let m=-1;return f.cover=g=>{let x=0;for(let p=0;p<c.length;p++)g.intersectsBox(c[p].range)&&(x|=1<<p);if(m!==x&&(f.visible=!!x,m=x,x)){let p=0;for(let d=0;d<c.length;d++)if(x&1<<d){let w=c[d].offset;u.array.set(l.subarray(w,w+600),p),p+=600}s.setDrawRange(0,p),u.clearUpdateRanges(),u.addUpdateRange(0,p),u.needsUpdate=!0}},f}var pe,dr,Xc,Rs,Zu,ze,N_,F_,Qp,z_,k_,$u,O_,tm,B_,V_,em,H_,nm,im,om,am,G_,W_,Gc,Wc,qc=ne(()=>{Zi();Fe();Tn();pe=20,dr=[-17,15,-12],Xc=[5,6,4],Rs=[new It(16768427).multiplyScalar(3.67),new It(10539762).multiplyScalar(1.58),new It(7560307).multiplyScalar(1.5),new It(8629468).multiplyScalar(.63)],Zu=O,ze=It;N_=new ze(15134698),F_=new ze(9415866),Qp=new ze(4744824),z_=new ze(3556947),k_=new ze(8549735),$u=new ze(5262927),O_=new ze(11236426),tm=new ze(2499888),B_=new ze(5853280),V_=new ze(5646644),em=new ze(2236205),H_=new ze(1516334),nm={bone:new ze(5514292),gate:new ze(1455174),hive:new ze(8732722),grove:new ze(4281690),iron:new ze(3746101),field:new ze(6370356)},im={bone:1,gate:.135,hive:1,grove:.024,iron:.727,field:1},om=new ze,am=i=>{let t=Math.floor(-i/40),e=-i-t*40;return[fa(t),fa(t+1),se(6,34,e)]};G_=(i,t)=>{let e=Math.imul(i*2|0,212809493)^Math.imul(t*2|0,702395653);return e=Math.imul(e^e>>>16,2246822507),((e^e>>>13)>>>0)/4294967296},W_=new ze,Gc=new ze,Wc=new Zu});function j_(i){let t=i.attributes.normal.array,e=i.attributes.color.array,n=new Uint16Array(e.length),s=new O,r=new It;for(let o=0;o<e.length;o+=9){s.fromArray(t,o);let a=Math.max(s.dot(q_),0),l=Math.max(s.dot(Y_),0);r.copy(Z_).lerp($_,s.y*.5+.5),r.r+=ju.r*a+Ju.r*l,r.g+=ju.g*a+Ju.g*l,r.b+=ju.b*a+Ju.b*l;for(let c=o;c<o+9;c+=3)n[c]=Math.min(65535,r.r*e[c]+.5),n[c+1]=Math.min(65535,r.g*e[c+1]+.5),n[c+2]=Math.min(65535,r.b*e[c+2]+.5)}return n}function um(i){if(!i.size)return null;let t=[...i.values()].filter(u=>u.points.length).map(u=>({shape:u}));if(i.clear(),!t.length)return null;let e=t.reduce((u,f)=>u+f.shape.points.length,0),n=new Float32Array(e),s=new Uint16Array(e),r=new Be,o=0;for(let u of t){n.set(u.shape.points,o);for(let f=0;f<u.shape.colors.length;f++)s[o+f]=Math.min(65535,u.shape.colors[f]*65535+.5);u.first=o,u.last=o+u.shape.points.length,u.box=new nn().setFromArray(n.subarray(o,u.last)).expandByScalar(1.85),o=u.last,u.shape=null}r.setAttribute("position",new _e(n,3));let a=new _e(s,3,!0);r.setAttribute("color",a),r.computeVertexNormals(),r.computeBoundingSphere();let l=r.attributes.normal.array,c=j_(r),h=new Int8Array(l.length);for(let u=0;u<l.length;u++)h[u]=Math.round(l[u]*127);return{positions:n,rgb:s,low:c,packed:h,chunks:t,bounds:r.boundingSphere}}function fm(i,t,e,n){if(!t)return[];let{positions:s,packed:r,low:o,rgb:a,chunks:l}=t,c=s.length;for(let p of l)p.box=new nn().copy(p.box);let h=new Be;h.boundingSphere=new qn().copy(t.bounds),h.setAttribute("position",new _e(s,3)),h.setAttribute("color",new _e(a,3,!0)),h.setAttribute("normal",new _e(r,3,!0));let u=new _e(c/3>65535?new Uint32Array(c/3):new Uint16Array(c/3),1);u.setUsage(Ti),h.setIndex(u),h.setDrawRange(0,0);let f=new Be;f.setAttribute("position",h.attributes.position),f.setAttribute("color",new _e(o,3,!0)),f.setIndex(u),f.boundingSphere=h.boundingSphere;let m=new Ue(h,e);m.frustumCulled=!1,m.castShadow=!0,m.receiveShadow=!0;let g=h.boundingSphere.clone();g.radius+=2,i.add(m);let x=()=>{h.dispose(),f.dispose()};return[{mesh:m,bounds:g,release:x,dispose(){m.removeFromParent(),x()},update(p,d,w){if(!d.intersectsSphere(g)){m.visible=!1;return}let T=w?n:e;m.material!==T&&(m.material=T,m.geometry=w?f:h);let _=0,S=u.array;for(let v of l)if(d.intersectsBox(v.box))for(let M=v.first;M<v.last;M+=9){let A=r[M],y=r[M+1],b=r[M+2];if(y<-92)continue;let R=p.x-s[M],P=p.y-s[M+1],D=p.z-s[M+2];if(A*R+y*P+b*D<-242)continue;let F=M/3;S[_++]=F,S[_++]=F+1,S[_++]=F+2}m.visible=_!==0,_&&(m.geometry.setDrawRange(0,_),u.clearUpdateRanges(),u.addUpdateRange(0,_),u.needsUpdate=!0)}}]}var q_,Y_,ju,$_,Z_,Ju,dm=ne(()=>{Zi();qc();q_=new O(...dr).normalize(),Y_=new O(...Xc).normalize(),[ju,$_,Z_,Ju]=Rs.map(i=>i.clone().multiplyScalar(1/Math.PI))});function Bt(i=0,t=0,e=0,n=0,s=0,r=0,o=1,a=o,l=o){return new tf().compose(ty.set(i,t,e),ey.setFromEuler(Q_.set(s,n,r)),ny.set(o,a,l))}function jt(i,...t){return Bt(...t).premultiply(i)}function Qu(i,t){if(!Ku.has(i)){let e=t();if(e.index){let n=e.toNonIndexed();e.dispose(),e=n}Ku.set(i,e)}return Ku.get(i)}function pm(i,t){return new Ee(i,t)}var Jn,mm,tf,J_,NS,K_,Q_,ty,ey,ny,Is,iy,Ku,dt,Vt,gm,co,zn=ne(()=>{Zi();Fe();Jn=O,mm=Ln,tf=le,J_=new tf,NS=new Jn(1,1,1),K_=new Jn(0,1,0),Q_=new Dn(0,0,0,"YXZ"),ty=new Jn,ey=new mm,ny=new Jn;Is=new It,iy=(i,t)=>{let e=new Jn(...i),n=new Jn(...t),s=n.clone().sub(e),r=s.length();return new tf().compose(e,new mm().setFromUnitVectors(K_,s.normalize()),new Jn(1,r,1))},Ku=new Map;dt=class{constructor(t=213,e=.06){this.points=[],this.colors=[],this.variation=e,this.random=Fn(t)}tri(t,e,n,s,r=!1){this.points.push(...t,...e,...n),Is.set(s);let a=1+(this.random()-.5)*this.variation*2;for(let l=0;l<3;l++)this.colors.push(Is.r*a,Is.g*a,Is.b*a);return r&&this.tri(t,n,e,s),this}face(t,e,n,s,r,o=!1){return this.tri(t,e,n,r,o),this.tri(t,n,s,r,o),this}add(t,e=J_,n=null,s=1){let r=t.attributes.position.array,o=t.attributes.color?.array,a=e.elements,l=1;n!==null&&Is.set(n);let c=e.determinant()<0;for(let h=0;h<r.length;h+=3){h%9===0&&(l=s*(1+(this.random()-.5)*2*this.variation));let u=c&&h%9!==0?h%9===3?h+3:h-3:h,f=r[u],m=r[u+1],g=r[u+2];this.points.push(a[0]*f+a[4]*m+a[8]*g+a[12],a[1]*f+a[5]*m+a[9]*g+a[13],a[2]*f+a[6]*m+a[10]*g+a[14]),o&&n===null?this.colors.push(o[u]*l,o[u+1]*l,o[u+2]*l):this.colors.push(Is.r*l,Is.g*l,Is.b*l)}return this}box(t,e,n,s,r,o,a,l=0,c=0,h=0){return this.add(Qu("box",()=>new _s(1,1,1)),Bt(e,n,s,l,c,h,r,o,a),t)}oval(t,e,n,s,r,o,a,l=0,c=0,h=0,u=1){return this.add(Qu("o"+u,()=>new er(1,u)),Bt(e,n,s,l,c,h,r,o,a),t)}rod(t,e,n,s,r=s,o=7,a=!1){let l="r"+[r/s,o,+a].join(),c=iy(e,n);return c.scale(new Jn(s,1,s)),this.add(Qu(l,()=>new Wi(r/s,1,1,o,1,a).translate(0,.5,0)),c,t)}horn(t,e,n=6){let s=null,r=new Jn,o=new Jn(1,0,0);for(let a=0;a<e.length;a++){let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=e[a];r.set(c[0]-l[0],c[1]-l[1],c[2]-l[2]).normalize(),Math.abs(r.dot(o))>.985&&o.set(0,0,1),Math.abs(r.dot(o))>.985&&o.set(0,1,0);let u=new Jn().crossVectors(r,o).normalize();o.crossVectors(u,r).normalize();let f=[];for(let m=0;m<n;m++){let g=Math.cos(Ct*m/n)*h[3],x=Math.sin(Ct*m/n)*(h[4]??h[3]);f.push([h[0]+o.x*g+u.x*x,h[1]+o.y*g+u.y*x,h[2]+o.z*g+u.z*x])}if(s)for(let m=0;m<n;m++){let g=(m+1)%n;this.tri(s[m],s[g],f[g],t),h[3]&&this.tri(s[m],f[g],f[m],t)}s=f}return this}lathe(t,e,n=10,s=Math.PI/10){let r=(o,a)=>[Math.cos(Ct*a/n+s)*o[1]+(o[4]||0),o[0],Math.sin(Ct*a/n+s)*(o[2]??o[1])+(o[3]||0)];for(let o=1;o<e.length;o++)for(let a=0;a<n;a++){let l=e[o-1],c=e[o];l[1]&&this.tri(r(l,a),r(c,a),r(l,a+1),t),c[1]&&this.tri(r(c,a),r(c,a+1),r(l,a+1),t)}return this}star(t,e,n,s,r,o=0,a=0){let l=Bt(e,n,s,o,a),c=h=>new Jn(Math.sin(h*Ct/10)*r*(h%2?.46:1),Math.cos(h*Ct/10)*r*(h%2?.46:1),0).applyMatrix4(l).toArray();for(let h=0;h<10;h++)this.tri([e,n,s],c(h+1),c(h),t,!0);return this}build(t=0){let e=new Be;if(t){let n=1/0,s=-1/0;for(let r=1;r<this.points.length;r+=3)n=Math.min(n,this.points[r]),s=Math.max(s,this.points[r]);for(let r=0;r<this.points.length;r+=3){let o=1-t+t*(this.points[r+1]-n)/(s-n||1);this.colors[r]*=o,this.colors[r+1]*=o,this.colors[r+2]*=o}}return e.setAttribute("position",pm(this.points,3)),e.setAttribute("color",pm(this.colors,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}},Vt=(i,t=2)=>new It(i).multiplyScalar(t),gm=(i,t)=>new It(i).multiplyScalar(t).getHex(),co=class{constructor(t,e){this.scene=t,this.mat=e,this.entries=new Map,this.active=[],this.temp=new It,this.frame=0}create(t,e,n){let s=new $o(t,e,n);return s.frustumCulled=!1,s.count=0,s.instanceMatrix.setUsage(Ti),s.setColorAt(0,this.temp.set(16777215)),s.instanceColor.setUsage(Ti),s.castShadow=s.receiveShadow=e===this.mat||!!e.userData.lead,this.scene.add(s),s}start(){for(let t of this.active)t.mesh.count=0,t.mesh.visible=!1;this.active.length=0}put(t,e,n=16777215,s=this.mat){if(!t)return;let r=this.entries.get(t);r||(r={mesh:this.create(t,s,8)},this.entries.set(t,r));let o=r.mesh;if(o.count===0&&(this.active.push(r),o.visible=!0),o.count>=o.instanceMatrix.count){let a=o;o=r.mesh=this.create(t,s,o.count*2),o.count=a.count,o.instanceMatrix.array.set(a.instanceMatrix.array),o.instanceColor.array.set(a.instanceColor.array),a.removeFromParent(),a.dispose()}o.setMatrixAt(o.count,e),o.setColorAt(o.count++,this.temp.set(n))}end(){for(let{mesh:t}of this.active)t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,t.count*16),t.instanceMatrix.needsUpdate=!0,t.instanceColor.clearUpdateRanges(),t.instanceColor.addUpdateRange(0,t.count*3),t.instanceColor.needsUpdate=!0}}});function $c(i=!1){let t=new dt(65,.095),e=new dt(36,.09),n=i?4667701:pr,s=i?4470581:8422480,r=i?2564903:4672568;t.box(Ps,0,.672,0,2.35,.584,3.93);for(let o of va){t.box(Ps,o*.995,.548,0,.53,.862,3.53);for(let a=0;a<6;a++){let l=(a-2.5)*.657,c=a===0||a===5?.635:.468;t.rod(Ps,[o*.711,c,l],[o*1.274,c,l],.416,.416,9),t.rod(Ls,[o*1.287,c,l],[o*1.303,c,l],.333,.333,9),t.rod(r,[o*1.309,c,l],[o*1.333,c,l],.227,.227,8),t.rod(n,[o*1.338,c,l],[o*1.355,c,l],.113,.113,7)}t.box(ho,o,1.022,0,.585,.106,3.62);for(let a=0;a<14;a++){let l=(a-6.5)*.272;t.box(ho,o,.113,l,.595,.115,.19),i&&o<0&&t.box(Ls,o,1.094,l,.591,.052,.19)}for(let a of va){t.box(ho,o,.56,a*1.928,.568,.171,.93,0,-a*1.063);for(let l=-1;l<=1;l++)t.box(Ls,o,.56-l*.214,a*(2.004+l*.131),.602,.081,.212,0,a*1.03)}(!i||o>0)&&t.box(n,o*1.035,1.093,.027,.694,.093,4.279)}t.box(n,0,1.171,-.134,1.733,.622,3.221),t.box(n,0,1.183,1.659,1.807,.201,1.189,0,.563),t.box(n,0,1.176,-1.848,1.741,.209,.925,0,-.742);for(let o of va){t.box(n,o*.914,1.252,-.09,.416,.491,3.165,0,0,o*.608),t.box(r,o*.519,1.496,-1.261,.592,.042,1.016);for(let a=0;a<7;a++)t.box(Ls,o*.519,1.532,-1.651+a*.13,.537,.033,.057);t.rod(r,[o*1.172,1.299,-1.799],[o*1.172,1.299,-.521],.192,.192,8);for(let a of[-1.646,-.695])t.rod(Ls,[o*1.172,1.299,a],[o*1.172,1.299,a+.065],.204,.204,8);t.rod(ho,[o*.722,1.347,1.447],[o*.722,1.347,1.625],.105,.105,8),i||t.rod(Yc,[o*.722,1.347,1.626],[o*.722,1.347,1.647],.08,.078,8)}if(e.lathe(r,[[-.077,0],[-.067,.772,.774],[.044,.761,.753],[.048,0]],12),e.lathe(n,[[0,0],[.01,.942,1.125,-.09],[.301,.959,1.114,-.074],[.696,.771,.926,-.116],[.699,0]],8),e.box(s,0,.689,-.115,1.176,.035,1.19),e.rod(Ls,[0,.322,.757],[0,.322,1.126],.292,.242,8),e.rod(n,[0,.322,1.12],[0,.322,i?2:3.336],.125,.073,8),i?e.rod(Ps,[0,.322,1.984],[.234,.264,2.873],.092,.071,8):(e.rod(r,[0,.322,3.321],[0,.322,3.411],.1,.101),e.rod(Ps,[0,.322,3.408],[0,.322,3.415],.073,.073),e.rod(ho,[-.649,.409,-.789],[-.714,1.929,-1.095],.019,.008,4)),e.rod(Ps,[-.243,.712,-.203],[-.243,.782,-.203],.327,.324,10),e.rod(s,[-.243,.782,-.203],[-.243,.848,-.203],.288,.294,10),e.rod(s,[.392,.672,.056],[.392,.782,.056],.14,.141),i){e.rod(Ps,[-.243,.848,-.203],[-.243,.855,-.203],.28,.293,10),e.box(Ls,-.243,1.046,-.486,.416,.548,.052,0,-.386);for(let o=0;o<6;o++)t.oval(2170401,-.745+o*.299,1.447,-1.391,.25,.15,.241,0,0,0,0)}else{for(let o of va){e.star(14032406,o*.885,.315,-.061,.236,o*Math.PI/2,-.22);for(let a=0;a<2;a++)e.box(Yc,o*.855,.347,-.398-a*.152,.041,.221,.042,0,0,o*.316)}t.star(Yc,0,1.277,1.732,.245,0,-1.006)}return{hull:t.build(.37),turret:e.build(.183)}}function xm(){let i=new dt(912,.06),t=new dt;i.horn(pr,[[0,0,-2.56,.074],[0,0,-.69,.28],[0,0,.576,.355],[0,0,1.644,.311],[0,0,1.817,.22]],9),i.oval(6001057,0,.24,.121,.223,.287,.642,0,-.18),i.rod(pr,[0,.486,.017],[0,.211,-.69],.052,.199),i.box(pr,0,.333,-2.138,.068,.864,.575,0,-.416),i.rod(Ls,[0,0,1.411],[0,0,1.542],.338,.328,9),i.rod(14760741,[0,0,1.75],[0,0,2.162],.249,.047,8);for(let e of va){let n=[0,0,-.811],s=[e*2.975,.13,.036],r=[e*3.063,.105,.623],o=[e*2.826,.139,.831],a=[0,.016,1.126];i.face(n,s,r,a,7831380,!0),i.tri(r,o,a,pr,!0),i.face(n,s,[e*2.996,.076,.198],[0,.014,-.556],3753268,!0),i.rod(pr,[0,0,1.089],[e*2.838,.125,.798],.114,.046),i.box(pr,e*.593,0,-2.101,1.09,.063,.521,-e*.271),i.rod(ho,[e*.897,0,.928],[e*.897,0,1.26],.04,.037),i.star(Yc,e*2.18,.174,.397,.424,0,-Math.PI/2),i.star(12920858,e*2.18,.185,.397,.357,0,-Math.PI/2),i.star(12002327,e*.042,.536,-2.233,.183,e*1.57),t.box(Ps,e*.504,0,0,.96,.095,.047,0,0,-.06),t.box(15907138,e*.931,-e*.056,0,.102,.096,.05)}return{body:i.build(.11),prop:t.build()}}function ef(i,t,e,n,s){if(e.kind==="tank")i(t.tank.hull,s),i(t.tank.turret,jt(s,0,1.505,.19,e.turret-e.a,.015-e.recoil*.53));else{let r=jt(s,0,0,0,0,.047*Math.sin(n),.302*Math.sin(n*1.3+e.id),.78);i(t.plane.body,r),i(t.plane.prop,jt(r,0,0,1.893,0,0,n*46))}}var va,Ps,Ls,ho,pr,Yc,nf=ne(()=>{zn();va=[-1,1],Ps=2500138,Ls=5459010,ho=4540228,pr=6449476,Yc=15784628});function oy(){let i=new dt(25,.15);for(let t of uo){i.box(5326660,0,.654,0,.235,2.15,.069,0,0,t*.79);for(let e of uo)i.box(3748665,e*.076,.654+t*e*.076,0,.054,2.15,.221,0,0,t*.79);i.box(vm,0,.706,t*.129,.371,.414,.046,0,0,.78);for(let e of uo)i.oval(ts,e*.151,.661,.177*t,.04,.041,.033,0,0,0,0);i.box(4997954,t*.087,.585,0,.053,.21,2.244,0,.106)}return i.box(vm,0,.59,0,.196,.063,2.25,0,.106),i.build(.48)}function ay(){let i=new dt(87,.17);for(let t=0;t<3;t++)for(let e=0;e<4-t%2;e++){let n=(e-1.5+t%2*.5)*.62;i.oval(t%2?10585430:10979938,.007*Math.sin(e),t*.209+.121,n,.289,.172,.423,.075*e,.075*Math.sin(e),t*.014,0),i.box(8413758,.215,t*.209+.13,n,.019,.024,.451,.068*e)}return i.build(.44)}function ly(){let i=new dt(34,.13);i.lathe(ry,[[-.43,2.45,2.34],[.111,2.573,2.501],[1.31,2.34,2.226],[1.35,0]],8,Math.PI/8),i.lathe(4735812,[[1.175,2.31,2.199],[1.328,2.31,2.199]],8,Math.PI/8),i.lathe(1908259,[[1.32,2.061,1.991],[1.773,2.05,1.954]],8,Math.PI/8);for(let t=0;t<8;t++){let e=t*Ct/8;i.box(7432546,Math.sin(e)*1.911,1.543,Math.cos(e)*1.872,.398,.509,.44,e),t%2&&i.rod(ts,[Math.sin(e+.31)*1.672,1.532,Math.cos(e+.31)*1.681],[Math.sin(e+.31)*2.92,1.523,Math.cos(e+.31)*2.92],.073,.073)}i.lathe(9406582,[[1.78,0],[1.782,2.43,2.376],[2.135,2.426,2.33],[2.28,2.27,2.163],[2.281,0]],8,Math.PI/8),i.rod(4473670,[-.62,2.253,-.29],[-.62,2.368,-.29],.74,.74,9),i.rod(5396048,[-.62,2.373,-.29],[-.62,2.418,-.29],.636,.637,9);for(let t=0;t<5;t++)i.box(2960172,-.622,2.433,-.645+t*.179,.903,.054,.073);i.box(ts,.94,2.343,.34,.834,.151,.81);for(let t=0;t<3;t++)i.box(2500136,.958,2.431,.11+t*.196,.65,.063,.089);for(let t=0;t<19;t++){let e=i.random()*Ct,n=i.random()*.6+1.32;i.oval(6050374,Math.sin(e)*n,2.28,Math.cos(e)*n,.216,.124,.154,e,0,0,0)}for(let t of uo)i.rod(ts,[t*1.254,2.144,-1.132],[t*1.254,3.163,-1.131],.038,.034,5);return i.build(.48)}function cy(){let i=new dt(562,.13);for(let t=0;t<10;t++)for(let e=0;e<8;e++){if(t>6+e*.65||t>8-Math.cos(e*.81)*3.2||t>2&&e>2&&e<5)continue;let n=(e-3.7+t%2*.46)*.421;i.box(t<2?7956570:[9391925,10902333,9193777][(e+t)%3],0,.119+t*.222,n,.404,.21,.409)}i.box(5328203,0,1.97,.911,.536,.189,1.443,0,-.151),i.box(12028e3,.207,.701,1.316,.034,1.364,.668);for(let t=0;t<9;t++)i.box(7293747,0,.012+t*.198,1.522-t*.202,.231,.242,.261,0,-.32);return i.build(.36)}function _m(i,t){let e=new dt(i,.18),n=t?5.36:2.74;e.horn(Zc,[[0,-.45,0,.303],[.062,.62,.026,.198],[.048,n*.65,.068,.118],[-.112,n*.95,.246,.065],[.034,n,.24,0]],6);for(let s=0;s<5;s++){let r=s%2?1:-1,o=n*(.247+.095*s),a=e.random()-.5,l=(e.random()+.487)*r;e.horn(Zc,[[.016,o,.051,.125],[l*.64,o+.553,a*.34,.067],[l*.713,o+.996,a*.45,.056],[l,o+1.359,a,0]],5),e.rod(Zc,[l*.64,o+.553,a*.34],[l*1.294,o+.784,a*.452],.055,0,4)}for(let s of uo)e.rod(Zc,[0,.38,0],[s*.451,-.033,s*.193],.118,.057,5);return e.build(.49)}function hy(){let i=new dt;i.rod(4732977,[0,-.248,0],[0,3.723,0],.13,.077);for(let t=0;t<2;t++){i.box(sy,0,3.04+t*.352,0,1.726,.117,.135);for(let e=0;e<4;e++)i.rod(5724501,[(e-1.5)*.43,3.065+t*.352,0],[(e-1.5)*.43,3.209+t*.352,0],.05)}return i.build(.26)}function uy(){let i=new dt;i.box(6769711,0,.357,0,.92,.706,.712);for(let t of uo){i.box(9726787,t*.367,.368,0,.101,.773,.788),i.box(ts,t*.361,.648,0,.134,.061,.812);for(let e=0;e<3;e++)i.box(8544829,0,.139+e*.193,t*.359,.911,.176,.024)}return i.box(8741689,0,.727,0,.921,.084,.73),i.star(12396312,0,.775,0,.19,0,-Math.PI/2),i.build(.39)}function fy(){let i=new dt;i.rod(ts,[-.341,.513,0],[.382,.524,0],.496,.573,10),i.rod(3091502,[-.37,.521,0],[.411,.534,0],.369,.413,9),i.box(4932158,.214,.211,-.883,1.73,.299,.725,.374);for(let t=0;t<4;t++)i.rod(ts,[-.268+t*.167,.73,0],[-.271+t*.16,1.14,.316],.087,.071);return i.box(ts,.724,.416,.186,.732,.271,.619,.067,.27),i.rod(ts,[.437,.39,.184],[1.753,.076,1.112],.118,.084),i.build(.52)}function dy(){let i=new dt(5);i.rod(7030578,[0,-.222,0],[0,3.37,0],.073,.049,7),i.rod(15185764,[0,3.31,0],[0,3.56,0],.091,0,5);let t=[[0,3.242,.023],[.506,3.268,.182],[1.08,3.178,.074],[1.52,3.397,-.254]],e=[[0,2.231,.014],[.492,2.218,.142],[1.091,2.167,.021],[1.378,2.341,-.211]];for(let n=0;n<3;n++)i.face(t[n],t[n+1],e[n+1],e[n],n%2?13834508:12132878,!0);return i.star(16761164,.264,3.01,.113,.156,-.318),i.build(.26)}function ym(){let i=$c(!0),t=new dt;return t.add(i.hull),t.add(i.turret,Bt(0,1.38,.237,-.86,-.13,-.21)),{sacks:ay(),wall:cy(),bunker:ly(),hedgehog:oy(),tree:_m(8,!0),stub:_m(93,!1),pole:hy(),crate:uy(),engine:fy(),wreck:t.build(),flag:dy()}}var Zc,ts,vm,sy,ry,uo,Mm=ne(()=>{zn();nf();Fe();Zc=4010029,ts=4801866,vm=7753788,sy=7885882,ry=8418661,uo=[-1,1]});function Em(i,t,e,n,s,r,o){for(let a=0;a<t.length;a++){let l=gy[t[a]];if(l)for(let c=0;c<l.length;c++)for(let h=0;h<3;h++)l[c][h]==="1"&&i.box(o,e+(a*4+h+.99-(t.length*4-1)*.5)*r,n+(2-c)*r,s,r*1.02,r*1.03,.024)}}function xy(){let i=new dt(990,.04);for(let t of _n)i.box(tn,4.73*t,.975,0,.23,1.95,.24),i.box(Tm,4.73*t,1.969,0,.252,.066,.27),i.box(4937040,4.73*t,.37,0,.65,.787,.68),i.rod(tn,[4.73*t,1.95,.04],[4.73*t,2.36,.04],.15,.121,6),i.oval(jc,4.73*t,2.39,.04,.129,.183,.125,0,0,0,0);i.box(_a,0,1.17,0,9.41,.322,.12);for(let t=-6;t<=6;t++)i.box(Ds,t*.724,1.172,.004,.36,.332,.153);return i.box(tn,.04,1.281,.088,1.859,.91,.073),i.box(_a,.04,1.297,.144,1.76,.817,.032),Em(i,"СТОП",-.022,1.3,.169,.101,Ds),i.build(.22)}function vy(){let i=new dt(865,.11);for(let t of _n)for(let e of _n)i.rod(Kn,[t*1.139,-.273,e*1.13],[t*.899,4.371,e*.895],.108,.093,6),i.rod(fo,[t*.991,3.52,e*.917],[-t*1.062,.23,e*1.12],.072,.078,4),i.rod(Kn,[t*.944,3.42,e*.968],[t*1.061,.27,-e*1.073],.072,.067,4),i.box(Kn,t*1.092,4.856,e*1.092,.109,2.7,.107);i.box(Kn,0,3.65,0,2.42,.26,2.42);for(let t of _n){for(let e=0;e<6;e++){let n=3.8+e*.161,s=e%2?6902594:9334350;i.box(s,0,n,t*1.11,2.343,.148,.072),i.box(s,t*1.11,n,0,.071,.148,2.15)}i.box(Ds,0,4.728,t*1.11,2.3,.06,.109),i.box(es,0,5.769,t*.689,2.85,.144,1.54,0,t*.226),i.box(Tm,0,5.86,t*.69,2.88,.098,1.564,0,t*.226)}i.box(tn,0,4.18,1.154,2.182,.71,.076),Em(i,"КПП 07",-.06,4.2,1.216,.082,Ds),i.rod(es,[.11,4.319,0],[.11,5.024,0],.092),i.rod(tn,[.087,5.22,.392],[.3,4.94,1.174],.33,.442,9),i.rod(ya,[.3,4.933,1.178],[.33,4.902,1.263],.38,.38,10),i.box(Kn,-.772,1.736,-1.203,.086,3.69,.094,0,.14);for(let t=0;t<10;t++)i.box(fo,-.421,.27+t*.332,-1.462+t*.046,.726,.07,.062);return i.build(.38)}function _y(){let i=new dt(522,.09);i.box(tn,0,.56,0,1.69,.214,4.3),i.box(mr,0,1.06,1.664,1.61,.813,1.02),i.box(mr,0,1.17,.693,1.962,1.186,1.144),i.box(8027221,0,1.744,1.641,1.666,.093,1.26),i.box(3229526,0,1.918,.82,1.774,.623,.92),i.box(12371635,0,2.263,.742,2.059,.114,1.27),i.box(mr,0,1.923,1.303,.077,.739,.089),i.box(tn,0,1.108,2.164,1.413,.698,.122);for(let t=-5;t<=5;t++)i.box(es,t*.104,1.154,2.23,.052,.567,.04);i.box(es,0,.658,2.195,2.24,.214,.237),i.box(Kn,0,.866,-1.218,2.093,.198,2.693),i.box(5328700,0,1.657,-1.222,1.94,1.52,2.46);for(let t of _n){for(let e of[-1.896,-.826,1.458])i.rod(tn,[t*.72,.54,e],[t*1.111,.54,e],.52,.521,10),i.rod(mr,[t*1.095,.54,e],[t*1.161,.54,e],.33,.339,9),i.rod(es,[t*1.161,.54,e],[t*1.209,.54,e],.126,.128,6);for(let e=0;e<4;e++)i.box(e%2?Kn:fo,1.01*t,.987+e*.148,-1.229,.099,.137,2.665);for(let e of[.245,1.28])i.box(mr,.901*t,1.964,e,.141,.657,.108);i.box(mr,t*.95,1.16,1.518,.45,.114,1.263),i.rod(ya,[.816*t,1.337,2.156],[.816*t,1.336,2.248],.125,.131,7),i.box(6844508,.527*t,2.47,-1.22,1.144,.132,2.65,0,0,-t*.236);for(let e=0;e<4;e++)i.box(3422258,.533*t,2.542,-.21-e*.71,1.124,.052,.046,0,0,-t*.236),i.box(3685688,1.002*t,1.939,-.21-e*.71,.048,.812,.046);i.star(_a,t*.993,1.406,.74,.227,t*Math.PI/2)}return i.build(.48)}function yy(){let i=new dt(155,.13);i.box(5857363,0,.475,0,3.94,1.095,4.09);for(let t of _n){i.box(8618595,t*.991,1.76,0,2.725,.11,4.273,0,0,-t*.65),i.box(Ds,t*.995,1.846,0,1.523,.021,1.499,0,0,-t*.65);for(let e of[0,1])i.box(_a,t*1.024,1.872,0,e?.321:1.217,.069,e?1.191:.327,0,0,-t*.65);i.tri([-1.966,1.012,2.048*t],[1.966,1.012,2.048*t],[0,2.546,2.048*t],mr,!0);for(let e=-1;e<=1;e++)i.rod(Kn,[t*1.919,1.057,e*1.956],[t*2.791,.026,e*2.041],.027,.023,3),i.box(Kn,t*1.952,.527,e*1.928,.103,1.164,.105)}return i.box(gr,0,.897,2.064,1.49,1.832,.109),i.box(ya,.089,.776,2.137,.657,1.529,.052),i.rod(tn,[.721,1.78,-1.191],[.721,3.468,-1.191],.125,.091),i.build(.43)}function My(){let i=new dt(157,.09);i.box(Kn,0,.354,0,.913,.679,.74);for(let t of _n)i.box(fo,t*.359,.37,0,.076,.697,.772);i.box(4675412,0,.924,0,.822,.455,.447),i.box(tn,0,.927,.238,.76,.39,.081);for(let t of _n)i.rod(Ds,[t*.252,.906,.26],[t*.252,.906,.309],.071,.071,8),i.rod(es,[t*.296,1.113,-.085],[t*.296,2.3-t*.412,-.085],.025,.018,5);i.box(my,0,1.024,.276,.322,.09,.022),i.box(es,0,1.23,0,.344,.054,.063);for(let t=0;t<3;t++)i.box(es,0,.868+t*.042,.282,.209,.022,.02);return i.build(.34)}function by(){let i=new dt(16,.12);i.box(es,0,.72,0,2.724,.338,6.959),i.box(gr,0,1.924,0,2.554,2.227,6.717);for(let t of _n){for(let e=0;e<11;e++){let n=[8471603,6566694,6042409][e%3];for(let s of _n)i.box(n,t*1.294,1+e*.184,s*2.136,.09,.176,2.482);i.box(n,0,1+e*.184,t*3.376,2.643,.174,.094)}for(let e of[-1,1]){i.box(tn,t*1.39,1.894,e*2.162,.11,.147,3.134,0,-e*.684);for(let n of[1,2])i.rod(tn,[t*.66,.456,e*(1.61+n*.648)],[t*1.07,.456,e*(1.61+n*.648)],.4,.424,8)}for(let e of[-3.36,-.978,1.017,3.36])i.box(tn,t*1.383,1.927,e,.111,2.264,.102);i.box(3422018,t*.728,3.134,0,1.54,.17,7.181,0,0,-t*.21),i.box(13293521,t*.696,3.24,-.45,1.312,.076,5.792,0,0,-t*.21),i.box(fo,t*1.33,1.937,-.68,.174,2.099,1.026)}return i.build(.44)}function Sy(){let i=new dt(639,.12);for(let t=0;t<8;t++)i.box(t%2?Ds:gr,0,.207+t*.368,0,.178,.377,.187);for(let t of _n){i.box(Ds,0,2.46,.149,2.061,.178,.055,0,0,.538*t);for(let e of _n)i.box(_a,.712*e,2.46+.423*t*e,.162,.391,.178,.077,0,0,.538*t);i.rod(gr,[t*.262,1.53,0],[t*.262,1.53,.236],.234,.233),i.rod(jc,[t*.262,1.53,.241],[t*.262,1.53,.284],.144,.147)}return i.build(.2)}function Sm(i){let t=new dt(i?235:12,.16),e=i?3353902:13092273;t.horn(e,[[0,-.37,0,.348],[0,.76,0,.234],[-.137,2.762,0,.158],[.053,4.354,0,.113],[.134,6.036,.016,0]],6);for(let n=0;n<7;n++){let s=n*2.313,r=1.625+n*.547,o=Math.sin(s),a=Math.cos(s);if(t.horn(tn,[[0,r,0,.113],[.643*o,r+.362,.733*a,.075],[o,r+.45,1.194*a,.053],[o*1.262,r+.894,1.36*a,0]],4),i&&n>1){let l=1.251-n*.114;t.horn(py,[[o*.479,r+.281,a*.768,l],[.115,r+.966,.076,.134],[.081,r+1.342,0,0]],6),t.horn(8822941,[[o*.416,r+.548,a*.521,l*.703],[.083,r+.961,.081,.05]],5)}}if(!i)for(let n=0;n<10;n++){let s=.349+n*.396;t.box(gr,-.076,s,(n%2?1:-1)*(.237-n*.014),.24,.084,.091,0,0,n%2?.114:-.162)}return t.build(.5)}function wy(){let i=new dt(684,.21);i.box(7420720,0,.89,0,1.611,1.893,1.01),i.box(tn,0,.45,.521,.975,.978,.038),i.box(4272950,0,1.141,0,1.869,.216,1.184);for(let t=0;t<12;t++)i.box(t%4?9978666:6242106,-.07,1.853+t*.207,0,.81,.199,.791),i.box(11558203,t%2?.153:-.284,1.843+t*.207,.396,.422,.172,.061);return i.box(4470842,-.075,4.302,0,.956,.259,.95),i.box(gr,-.075,4.442,0,.659,.035,.659),i.build(.43)}function Ty(){let i=new dt(305,.19);for(let t=0;t<13;t++){let e=-1.87+t*.304,n=4.098-Math.abs(e)*.914-.26*i.random(),s=t%2?5325111:6965049;t>3&&t<8?(i.box(s,e,.43,0,.298,.977,.131),i.box(s,e,(n+2.13)*.5,0,.295,n-2.13,.132)):i.box(s,e,n*.5,0,.294,n,.134),t%4&&i.box(tn,e,n-.384,0,.298,.751,.162)}for(let t of _n)i.box(2695978,1.93*t,1.31,-.047,.237,2.874,.268),i.box(Kn,.923*t,3.213,.069,.267,3.25,.259,0,0,t*.744),i.box(Kn,t*1.49,.51,1.056,.177,2.331,.144,0,1.015);for(let t of[.816,2.246])i.box(11709590,-.195,t,.14,1.671,.149,.133);return i.box(fo,-.19,1.571,.111,.116,1.349,.15),i.box(gr,.096,1.722,.153,3.056,.196,.187,0,0,.454),i.build(.41)}function wm(i){let t=new dt(171,.17);if(i){t.horn(11305576,[[0,-.56,0,.713],[0,.516,.08,.514],[.164,1.812,.26,.374],[.202,2.932,.836,.25],[.136,3.64,1.734,.143],[.083,3.842,2.55,0]],7),t.horn(15975325,[[.03,.51,.34,.194],[.16,1.84,.51,.175],[.16,2.96,1.004,.095],[.12,3.67,1.839,0]],5);for(let e of _n)t.horn(bm,[[.18,.127,.09,.348],[e*.686,.364,-.241,.347],[e*1.524,.118,-.354,0]],6),t.horn(14893346,[[e*.215,.046,.07,.159],[e*.36,.532,.18,.103],[e*.312,1.42,.35,0]],4);t.horn(tn,[[0,2.246,.444,.322],[0,2.713,.122,.136],[.054,3.576,-.169,0]],5)}else{for(let e=0;e<7;e++){let n=Ct*e/7,s=Math.cos(n),r=Math.sin(n),o=1.52+t.random()*1.41;t.horn(e%2?4202029:2104102,[[s*.3,-.36,r*.3,.652],[s*.56,o*.433,r*.47,.377],[s*.998,o*.9,r*.74,.223],[s*1.24,o,r,0]],6),t.horn(jc,[[s*.84,.05,r*.84,.085],[s*.986,o*.521,r*.748,.066],[s*1.156,o*.936,r*.869,0]],4),t.horn(bm,[[0,-.101,0,.311],[s*1.27,.04,r*1.26,.18],[s*2.254,.018,r*2.348,0]],5)}t.oval(jc,0,1.335,0,.467,.696,.462)}return t.build(.29)}function Ey(){let i=new dt(641,.112),t=Vt(5831932,2.71),e=2646891;for(let n of _n){let s=n===1?4.68:3.71;i.horn(1449005,[[n*.57,-.54,0,.883,.752],[n*.54,.72,.11,.51,.673],[n*.513,s*.635,.18,.447,.534],[n*.39,s*.881,.24,.19],[n*.688,s,.251,0]],5),i.horn(e,[[n*.782,.082,.149,.151],[n*.802,1.46,.415,.192],[n*.773,2.46,.509,.109],[n*.603,s*.858,.398,0]],5),i.horn(t,[[n*.121,.23,.261,.069],[n*.182,1.622,.56,.062],[n*.182,2.48,.557,.04],[n*.301,s*.89,.335,0]],4);for(let r=0;r<4;r++){let o=.192+.131*r,a=.852+.131*r,l=.61+.491*r;i.horn(2629175,[[n*.67,l,o,.314],[n*a,l+.13,o+.1,.165],[n*(a+.3),l+.69,o+.11,0]],4)}i.rod(3351346,[n*.56,1.016,.35],[n*1.87,-.09,.634],.284,.097,6)}return i.oval(1389116,0,1.892,.447,.611,.998,.344),i.oval(t,0,1.913,.639,.436,.739,.271),i.oval(tn,0,1.913,.865,.153,.592,.084),i.oval(Vt(16777215,2),-.158,2.087,.916,.067,.139,.05,0,0,-.19,0),i.horn(Vt(9455347,1.7),[[0,.379,.755,.119],[0,.93,.821,.077],[0,1.359,.914,0]],5),i.build(.191)}function Ay(){let i=new dt(834,.151),t=15630897,e=2823203;i.oval(5382188,0,.29,0,1.881,.549,1.79);for(let n=0;n<9;n++){let s=n*Ct/9,r=Math.sin(s),o=Math.cos(s),a=1.11+i.random()*.884;i.horn(e,[[r*.56,.205,o*.56,.476],[r*1.376,.45,o*1.34,.453],[r*1.621,.83,o*1.66,.204],[r*1.33,a,o*1.28,0]],6),i.horn(11088672,[[r*1.86,.241,o*1.85,.174],[r*1.64,.864,o*1.65,.114],[r*1.334,a,o*1.28,0]],5),i.horn(8464432,[[r,.12,o,.27],[r*2.1,.13,o*1.932,.102],[r*2.79,.079,o*3.31,0]],4)}for(let n=0;n<7;n++){let s=n*Ct/6,r=n?.89:0,o=r*Math.sin(s),a=r*Math.cos(s),l=n?1.031+.202*i.random():1.587;i.oval(11084824,o,l-.382,a,.591,.87,.52,s,.168,.18),i.oval(n%3?t:ya,o,l-.114,a,.524,.754,.464,s,.134),i.oval(ya,o+.046,l+.21,a+.035,.378,.459,.325,s,.221,.287),i.oval(8659235,o,l+.618,a,.083,.079,.191,s,.146,0,0)}return i.build(.274)}function Am(){return{nest:Ay(),spire:Ey(),tower:vy(),barrier:xy(),tent:yy(),truck:_y(),radio:My(),wagon:by(),crossing:Sy(),birch:Sm(!1),pine:Sm(!0),stove:wy(),gable:Ty(),rib:wm(!0),spine:wm(!1)}}var _n,Ds,_a,tn,gr,Kn,fo,es,Tm,py,mr,ya,my,bm,jc,gy,Cm=ne(()=>{zn();Fe();_n=[-1,1],Ds=16246467,_a=13773850,tn=1581357,gr=2630705,Kn=7557696,fo=10516310,es=4279125,Tm=15002588,py=3557964,mr=6316865,ya=Vt(16759363,2.2),my=Vt(7194836,1.35),bm=7083041,jc=Vt(16724749,2.4),gy={0:["111","101","101","101","111"],7:["111","001","010","010","010"],К:["101","101","110","101","101"],П:["111","101","101","101","101"],С:["111","100","100","100","111"],Т:["111","010","010","010","010"],О:["111","101","101","101","111"],"+":["000","010","111","010","000"]}});function xr(i,t){for(let e=t.length-1;e>=0;e--){let n=sf.get(i+" "+t[e]);if(n)return n}return null}function vr(i,t){i.hp=Math.min(i.maxHp,i.hp+t)}function Rm(i,t){t.chill>0&&t.burn>0&&(t.fracture||0)<=i.s.time&&(t.fracture=i.s.time+2,i.blast(t.x,t.z,2.17,24*(1+.01*i.s.player.stats.force),!0,"shock",!1))}function Im(i,t){let e=i.s,n=e.player;if(!ce(e,"hive")||n.clocks.nest>e.time)return;let s=i.nearest(t,10,null,!0);if(!s)return;n.clocks.nest=e.time+1;let r=Math.atan2(s.x-t.x,s.z-t.z);for(let o of[-1,1])i.projectile({x:t.x,z:t.z,h:0},r+o*.53,21*(1+.01*n.stats.force),12,13,"hive",s,.95)}var Ci,sf,ce,rf,po=ne(()=>{Ci=[["flame","laser","Лазерный огнемёт","Струя бьёт дальше на 3,7 м. Три луча в пламени пронзают врагов и поджигают их."],["bite","cannon","Лазерная кусака","Челюсти лечат вблизи. Осколки ядра возвращают здоровье и при попадании издалека."],["bite","flame","Огненная пасть","Укус горящей цели даёт ещё 1 ед. здоровья."],["bite","laser","Лазерные челюсти","Свет вытягивает челюсти. Дальность укуса растёт с 3 до 4,5 м."],["bite","saw","Зубчатая пасть","Если пила задела врага, на обратном пути она принесёт 1 ед. здоровья."],["cannon","triple","Тройная пушка","Вслед за тяжёлым ядром вылетают два малых снаряда."],["frost","saw","Ледяная пила","Каждый проход пилы оставляет холод. Три попадания замораживают врага."],["harpoon","saw","Цепная пила","На обратном пути диск подхватывает врагов и тащит за собой."],["arc","harpoon","Электрогарпун","Удар крюка передаёт электрический разряд ещё двум целям."],["bite","harpoon","Удильщик","Зацепив добычу, крюк сразу возвращает 1 ед. здоровья."],["flame","frost","Термошок","Одновременный холод и огонь взрывают цель. Повторный взрыв возможен через 2 с."],["beam","flame","Плазменный луч","Излучатель поджигает весь строй даже за пределами огненного конуса."],["laser","triple","Тройной лазер","Боковые лучи пробивают до трёх врагов каждый."],["arc","triple","Грозовой залп","Боковые выстрелы оглушают врагов при попадании."],["beam","triple","Веер лучей","У излучателя появляются два дополнительных сквозных луча."],["bile","flame","Кислотное пламя","Горящие враги получают двойной урон от луж кислоты."],["hive","rift","Гнездо разлома","При закрытии воронки на добычу вылетают две личинки. Срабатывает раз в секунду."],["frost","mortar","Град","Взрыв каждого костяного шипа замедляет всю группу."],["flame","triple","Огненный веер","Три ствола расширяют сектор огнемёта с 56° до 72°."],["bite","hive","Голодный рой","Личинки восстанавливают вдвое больше здоровья."],["bile","saw","Ядовитая пила","Диск разъедает броню. Задетые враги на секунду получают больше урона."],["beam","watch","Двойной взгляд","Луч летающего глаза проходит сквозь весь строй."],["cannon","saw","Пила-пушка","Пила взрывается в точке разворота и летит обратно."],["arc","cannon","Громовая пушка","Взрыв тяжёлого ядра на мгновение оглушает группу."]].map(([i,t,e,n],s)=>{let r=["bite","frost","harpoon","hive","bile","arc"].includes(i)?t:i;return{a:i,b:t,name:e,info:n,id:s,base:r}}),sf=new Map;for(let i of Ci)sf.set(i.a+" "+i.b,i),sf.set(i.b+" "+i.a,i);ce=(i,t)=>i.player.form===t||i.forms.includes(t),rf=i=>ce(i,"laser")?4.5:3});function _r(i,t,e){return(Gt[i].range+(i==="flame"&&e.includes("laser")?3.67:0))*(1+t.stats.range*.01)}function Us(i,t=[]){let e=Gt[i.form],n=i.stats,s=_r(i.form,i,t),r=s;for(let a of t)a===i.form||a==="watch"||a==="bite"||a==="triple"||(r=Math.max(r,_r(a,i,t)));let o=i.form==="mortar"||t.includes("mortar");return{rate:e.rate*(1+n.speed*.01),damage:e.damage*(1+n.force*.01),range:s,aimRange:r,indirect:o,crit:Math.min(.95,.05+n.crit*.01)}}function Ma(i,t=Ci[i.prefer]){return t&&[t.a,t.b].filter(e=>!i.forms.includes(e)).sort((e,n)=>Gt[e].wave-Gt[n].wave)[0]||null}function Dm(i,t){return i.range||i.phase==="dead"||i.offering||!Number.isInteger(t)||!Ma(i,Ci[t]||null)?!1:(i.prefer=i.prefer===t?null:t,!0)}function of(i,t,e){let n=kc(i),s=i.player,r=xe.filter(u=>u!==s.form&&!i.forms.includes(u)&&Gt[u].wave<=n),o=Object.keys(kn).filter(u=>(u!=="fusion"||i.forms.length>=2||!r.length)&&(!kn[u].cap||s.levels[u]<kn[u].cap)&&(kn[u].wave||1)<=n),a=u=>u.splice(Math.floor(e()*u.length),1)[0],l=[],c=i.level===1||t>=2&&e()<.5||i.firstOfWave?2:1,h=Ma(i);for(h&&r.includes(h)&&(r.splice(r.indexOf(h),1),l.push({key:h,grade:t,form:!0,goal:!0}));r.length&&l.length<c;){let u=r.filter(m=>Gt[m].wave===n),f=u.length?a(u):a(r);r=r.filter(m=>m!==f),l.push({key:f,grade:t,form:!0})}for(;l.length<3;){if(!o.length){l.push({key:a(r),grade:t,form:!0});continue}let u=o.indexOf("hp"),f=s.hp<s.maxHp*.38&&u>=0?o.splice(u,1)[0]:a(o),m=kn[f].n/(f==="hp"?1+Math.max(0,s.levels.hp-5)**1.36*.59:1),g=f==="pull"?Math.round(m*(1+.36*t)*10)/10:Math.max(1,Math.round(m*(1+.38*t)));l.push({key:f,grade:t,bonus:g})}return l}function Um(i){if(!i.offering?.length)return-1;let t=i.player,e={heal:64,splash:62,shell:55,speed:53,pull:49,crit:52,range:46,rush:45,hp:t.hp<t.maxHp*.34?200:t.levels.hp<6?56:11,force:42,fusion:40},n=r=>r.form?(r.goal?150:100)+(xr(r.key,i.forms)?16:0)+Gt[r.key].wave:(e[r.key]||20)/(r.key==="hp"?1:1+.18*t.levels[r.key]),s=0;for(let r=1;r<i.offering.length;r++)n(i.offering[r])>n(i.offering[s])&&(s=r);return s}var Gt,xe,en,kn,Pm,Lm,On=ne(()=>{Tn();po();Gt={rifle:{name:"Живой автомат",short:"Автомат",wave:1,color:"#ffc857",damage:17,rate:7.2,range:15,info:"Точная стрельба без перезарядки. С каждым пятым выстрелом пуля пробивает строй."},triple:{name:"Трезубец",wave:1,color:"#ffbd49",damage:14,rate:5.1,range:13,info:"Три ствола бьют веером. В упор все три пули попадают в одну цель."},bite:{name:"Кусака",wave:1,color:"#e6ff59",damage:24,rate:5.3,range:12.5,info:"Костяные пули. Вблизи челюсти рвут целую группу и лечат бойца."},saw:{name:"Косторез",wave:1,color:"#ffe6a5",damage:47,rate:1.87,range:11,info:"Пила режет строй насквозь и бьёт снова, возвращаясь к тебе."},flame:{name:"Огнемёт",wave:2,color:"#ff682d",damage:14,rate:10,range:7.5,info:"Конус огня поджигает всех перед тобой. Враги продолжают гореть 2,5 с."},laser:{name:"Лазерный автомат",short:"Лазер",wave:2,color:"#53fcf4",damage:17,rate:11,range:17,info:"Быстрые световые импульсы. Каждый прошивает до трёх целей."},frost:{name:"Ледобой",wave:2,color:"#93ddff",damage:29,rate:5.55,range:15,info:"Шипы замедляют врагов. Каждое третье попадание замораживает цель."},beam:{name:"Излучатель",wave:3,color:"#8affda",damage:12,rate:14,range:18,info:"Сплошной луч пронзает строй. До ×2,2 урона, если не отпускать огонь."},cannon:{name:"Лазерная пушка",short:"Лаз. пушка",wave:3,color:"#54aeff",damage:172,rate:1.2,range:18,info:"Тяжёлое ядро взрывается при попадании. Бьёт по всей группе в радиусе 3,8 м."},harpoon:{name:"Гарпун",wave:3,color:"#ffa473",damage:74,rate:2.61,range:14,info:"Пробивает панцирь и притягивает добычу прямо к стволу. Боссов удержать нельзя."},arc:{name:"Громовой угорь",short:"Угорь",wave:4,color:"#bd9bff",damage:75,rate:3,range:14,info:"Разряд перескакивает между пятью противниками. Оглушает на мгновение."},bile:{name:"Желчник",wave:4,color:"#81f45a",damage:48,rate:2.07,range:14,info:"Едкий сгусток оставляет лужу на три секунды. Кислота разъедает броню."},hive:{name:"Матка",wave:5,color:"#e1ff65",damage:48,rate:3.2,range:14,info:"Два роя живых осколков сами ищут добычу. Укусом питают симбионта."},mortar:{name:"Костяной дождь",short:"Миномёт",wave:5,color:"#ff9a53",damage:108,rate:1.77,range:19,info:"Сбрасывает на цель три шипа сверху. Поражает врагов за укрытиями."},watch:{name:"Часовой",wave:6,color:"#f497ff",damage:33,rate:5.72,range:16,info:"Стреляет импульсами. Второй глаз кружит вокруг бойца и сам прикрывает фланг."},rift:{name:"Сингулярность",short:"Разлом",wave:7,color:"#ff68b9",damage:129,rate:1.35,range:18,info:"Разрывы стягивают врагов и наносят повторный урон. Удар действует и в воздухе."}},xe=Object.keys(Gt),en={beetle:{name:"Жнец",hp:42,speed:2.9,damage:9,r:.45,reach:.37,cd:1.18,color:13383969},skitter:{name:"Бегун",hp:30,speed:4.75,damage:7,r:.34,reach:.29,cd:.95,color:16028458},wing:{name:"Ночная тень",hp:49,speed:3.65,damage:8,r:.45,reach:6.3,cd:2.8,fly:2.3,color:15159463},demon:{name:"Рогач",hp:128,speed:2.32,damage:16,r:.64,reach:.8,cd:1.65,color:16472609},spitter:{name:"Плевун",hp:94,speed:2.05,damage:13,r:.56,reach:8,cd:2.5,color:10735164},horror:{name:"Ловчий",hp:182,speed:2.64,damage:17,r:.7,reach:3.3,cd:2.3,fly:2.75,color:9591550},titan:{name:"Костолом",hp:351,speed:1.85,damage:23,r:.92,reach:2,cd:2.1,color:16201257},queen:{name:"Царица улья",hp:770,speed:2.08,damage:18,r:1.32,reach:2.87,cd:2.4,color:16745765},herald:{name:"Звонарь",hp:1120,speed:2.72,damage:21,r:1.1,reach:5.8,cd:3.7,fly:2.91,color:6811370},boss:{name:"Владыка разлома",hp:1450,speed:2.25,damage:28,r:1.36,reach:3.45,cd:2.7,color:16726546}},kn={force:{name:"Костяные шипы",icon:"bolt",n:16,stat:"к урону",unit:"%"},speed:{name:"Второе сердце",icon:"fast",n:12,stat:"к темпу стрельбы",cap:5,unit:"%"},range:{name:"Зрачок",icon:"eye",n:14,stat:"к дальности",unit:"%",cap:4},crit:{name:"Кровавая метка",icon:"cross",n:9,stat:"к шансу двойного урона",unit:"%",cap:5},shell:{name:"Панцирь",icon:"shield",n:5,stat:"к защите от ударов",unit:"%",cap:4},hp:{name:"Живые бинты",icon:"heart",n:19,stat:"к запасу здоровья и лечение",unit:""},fusion:{name:"Нервный узел",icon:"dna",n:26,stat:"к урону дополнительных форм",unit:"%"},pull:{name:"Щупальца",icon:"magnet",n:1.4,stat:"к радиусу сбора останков",unit:" м",cap:4},rush:{name:"Стальные жилы",icon:"step",n:9,stat:"к скорости бега",unit:"%",cap:4},heal:{name:"Голод",icon:"drop",n:1,stat:"здоровья за убийство",unit:"",cap:1,wave:2},splash:{name:"Споровый взрыв",icon:"burst",n:5,stat:"урона вокруг жертвы при убийстве",unit:"%",cap:3,wave:3}},Pm=["#f3d8ac","#71e5d9","#ffc54e","#ff8050"],Lm=["Обычное","Редкое","Ценное","Легендарное"]});function af(){let i=new dt(201,.03);i.rod(Qn,[-.048,0,0],[.048,0,0],.321,.321,18);for(let t of ba)i.rod(ns,[t*.031,0,0],[t*.059,0,0],.263,.263,12),i.rod(Jc,[t*.056,0,0],[t*.072,0,0],.19,.19,9),i.rod(Vt(15825177,2),[t*.068,0,0],[t*.077,0,0],.124,.124,8),i.rod(Qn,[t*.078,0,0],[t*.093,0,0],.067,.067,7);for(let t=0;t<15;t++){let e=Ct*t/15,n=t%2?15056263:Ns,s=(h,u,f)=>[f,Math.sin(h)*u,Math.cos(h)*u],r=s(e+.136,.403,0),o=s(e,.245,.052),a=s(e+.493,.267,.052),l=s(e,.245,-.052),c=s(e+.493,.267,-.052);i.tri(o,a,r,n,!0),i.tri(c,l,r,n,!0),i.tri(o,l,r,10843988,!0),i.tri(a,c,r,9922633,!0)}return i.build(.13)}function Nm(i,t,e){let n=()=>i.rod(Qn,[0,0,.631],[0,0,1.203],.141,.112,8);if(t==="saw"){n();for(let s of ba)i.horn(ns,[[s*.084,0,.73,.12],[s*.131,-.036,.918,.097],[s*.128,0,1.243,.065]],6),i.rod(Qn,[s*.094,0,1.243],[s*.175,0,1.243],.107,.107,7),i.rod(e,[s*.171,0,1.243],[s*.181,0,1.243],.067,.067,7);return{length:1.654,rotor:af()}}if(t==="bile"){n();for(let s of ba){i.oval(4092203,s*.118,.044,.922,.174,.224,.351);for(let r=0;r<3;r++){let o=.774+.172*r;i.oval(Vt(10871574,1.424),s*.238,.051,o,.073,.121,.129),i.oval(16318377,s*.29,.101,o,.027,.027,.05,0,0,0,0)}i.horn(Ns,[[s*.139,.214,.698,.062],[s*.292,.12,.849,.037],[s*.309,-.051,1.059,.029],[s*.215,-.185,1.17,0]],5)}return i.rod(4993063,[0,0,1.123],[0,0,1.365],.191,.154,9),i.rod(e,[0,0,1.334],[0,0,1.408],.178,.194,9),i.rod(Qn,[0,0,1.387],[0,0,1.417],.141,.141,9),i.oval(e,.044,-.174,1.343,.039,.111,.047,0,0,0,0),{length:1.422}}if(t==="watch"){n(),i.oval(Jc,0,.012,.988,.305,.301,.32),i.oval(e,0,.018,1.136,.255,.271,.264),i.oval(7021660,0,.018,1.294,.184,.203,.143),i.oval(Vt(16772841,2.8),0,.018,1.418,.064,.146,.039);for(let s=0;s<8;s++){let r=Ct*s/8,o=Math.cos(r),a=Math.sin(r);i.horn(s%2?ns:Ns,[[o*.121,a*.122,.683,.092],[o*.31,a*.308,.932,.066],[o*.352,a*.352,1.139,.038],[o*.211,a*.218,1.408,0]],5)}return{length:1.456}}if(t==="frost"){n(),i.rod(1590366,[0,0,.781],[0,0,1.228],.196,.119,8);let s=Vt(5430506,1.41);for(let r=0;r<7;r++){let o=Ct*r/7,a=Math.cos(o),l=Math.sin(o),c=r%2?1.39:1.502;i.horn(r%2?s:7382738,[[a*.12,l*.14,.741,.098],[a*.223,l*.233,.982,.083],[a*.196,l*.212,1.294,.063],[a*.126,l*.158,c,0]],4),i.horn(16056319,[[a*.27,l*.302,1.002,.045],[a*.232,l*.269,1.26,.041],[a*.127,l*.159,c,0]],4)}return i.horn(e,[[0,0,1,.14],[0,0,1.317,.146],[0,0,1.683,0]],6),{length:1.654}}if(t==="harpoon"){i.rod(Qn,[0,0,.732],[0,0,1.397],.07,.054,7);for(let s=0;s<10;s++)i.rod(s%2?Jc:ns,[0,0,.749+s*.041],[0,0,.788+s*.041],.139,.139,9);for(let s of ba)i.horn(Ns,[[0,0,1.574,.057],[0,s*.087,1.374,.052],[0,s*.262,1.244,0]],5),i.horn(e,[[0,0,1.507,.037],[0,s*.123,1.306,.031],[0,s*.143,1.178,0]],5),i.rod(Qn,[s*.083,-.138,.835],[s*.18,-.138,.835],.169,.169,9),i.rod(ns,[s*.181,-.138,.835],[s*.203,-.138,.835],.132,.132,9);return i.rod(15059092,[0,0,1.287],[0,0,1.662],.092,0,5),{length:1.66}}if(t==="mortar"){i.rod(Qn,[0,0,.732],[0,0,1.226],.185,.149,7);for(let s=-1;s<=1;s++){let r=s*.151,o=[r*.53,-.115,.687],a=[r*1.36,.197,1.214-s*s*.115],l=[a[0]+s*.056,a[1]+.104,a[2]+.174];i.rod(5518120,o,a,.109,.097,7),i.rod(ns,[r*1.136,.097,a[2]-.134],a,.117,.12,7),i.rod(e,a,l,.091,.068,7),i.rod(Ns,l,[r*1.963,.415,a[2]+.341],.068,0,6)}return i.box(Qn,0,-.176,.748,.31,.166,.455,0,.35),{length:1.554}}}function Fm(i){let t=new dt(872,.053),e={};for(let o of xe){let a=t.points.length/3,l=Vt(Gt[o].color,2.4);for(let c of ba){if(o==="rifle")for(let h=0;h<3;h++)t.box(ns,c*.071,.047,-.308+h*.062,.025,.135,.029,0,-.327);if(o==="triple"&&(t.rod(Qn,[c*.133,-.063,.644],[c*.317,-.081,1.27],.086,.079),t.rod(ns,[c*.275,-.072,1.128],[c*.337,-.081,1.317],.087,.086),t.rod(l,[c*.328,-.082,1.279],[c*.362,-.088,1.379],.069,.054)),o==="flame"&&(t.rod(Cy,[c*.165,-.211,.34],[c*.215,-.221,.92],.082,.104,7),t.horn(l,[[c*.221,-.21,.91,.065],[c*.233,-.22,1.128,.031],[c*.186,-.171,1.33,0]],5)),o==="laser"&&(t.rod(Qn,[c*.189,.117,.603],[c*.259,.174,1.307],.059,.061,6),t.rod(l,[c*.241,.152,.799],[c*.301,.191,1.415],.043,.037)),o==="saw")for(let h=0;h<4;h++)t.horn(Ns,[[c*.148,.097,.137+h*.098,.054],[c*.226,.175,.08+h*.098,0]],4);if(o==="beam"&&t.horn(l,[[c*.073,.215,.884,.057],[c*.118,.301,1.161,.044],[c*.073,.273,1.47,0]],5),o==="harpoon"&&t.horn(Ns,[[c*.186,-.213,.625,.082],[c*.368,-.253,.312,.054],[c*.324,-.193,.202,0]],5),o==="arc"&&t.horn(ns,[[c*.183,.131,.687,.043],[c*.367,.147,.752,.063],[c*.421,.108,1.014,.035],[c*.327,.09,1.174,0]],5),o==="rift"&&t.horn(l,[[c*.083,.016,-.142,.061],[c*.149,.138,-.264,.047],[c*.178,.174,-.421,0]],5),o==="cannon"&&(t.rod(Qn,[c*.139,-.144,.726],[c*.293,-.144,.726],.18,.196,8),t.rod(l,[c*.29,-.144,.726],[c*.314,-.144,.726],.122,.124,8)),o==="hive")for(let h=0;h<3;h++)t.oval(l,c*.176,.09,.018+h*.079,.043,.057,.061,0,0,0,0);o==="mortar"&&t.rod(Ns,[c*.118,.171,.671],[c*.253,.381,1.129],.089,.009,5),o==="bile"&&t.oval(l,c*.161,-.157,.037,.077,.11,.142,0,0,0,0)}if(o==="watch"&&(t.oval(l,0,.203,-.016,.109,.125,.124),t.oval(Jc,0,.197,.07,.044,.108,.068)),o==="frost")for(let c=0;c<3;c++)t.horn(l,[[0,.168,.229+c*.103,.078],[.024,.379+c*.037,.131+c*.104,0]],4);e[o]=[a,t.points.length/3]}let n=t.build(.24),s=new _e(new Uint16Array(n.attributes.position.count),1);s.setUsage(Ti),n.setIndex(s);let r="";return{geo:n,bite:i.bite,fangs:!1,visible:!1,configure(o,a){let l=o+":"+a.join(",");if(r===l)return;r=l;let c=0;for(let h of a){if(h===o||!e[h])continue;let[u,f]=e[h];for(let m=u;m<f;m++)s.array[c++]=m}n.setDrawRange(0,c),s.needsUpdate=!0,this.visible=c>0,this.fangs=a.includes("bite")&&o!=="bite"}}}var Qn,ns,Ns,Cy,Jc,ba,Kc=ne(()=>{Zi();zn();Fe();On();Qn=2503484,ns=10773554,Ns=16769705,Cy=11348252,Jc=3282978,ba=[-1,1]});function lf(i){let t=new dt(983,.058),e=new dt,n=new dt,s=i==="ally",r=Vt(Gt[i]?.color||16747832,2.35),o=["beam","laser","cannon","rift","arc"].includes(i),l=i==="cannon"||i==="hive"||i==="rift"||i==="flame"?.17:.121;if(t.box(5451553,0,-.01,-.21,.124,.155,.33,0,-.08),t.box(En,0,-.03,-.374,.14,.18,.045,0,-.08),t.box(zm,0,-.102,.06,.087,.22,.108,0,-.18),t.box(En,0,.018,.157,.155,.174,.445),t.box(is,0,-.14,.265,.118,.258,.151,0,-.19),s)return t.rod(is,[0,0,.34],[0,0,.99],.061,.048),t.rod(7684913,[0,0,.25],[0,0,.72],.093,.083),t.rod(En,[-.062,-.07,.238],[.062,-.07,.238],.17,.17,10),t.box(En,0,.04,.953,.043,.103,.042),{core:t.build(),length:1};for(let m=0;m<3;m++)t.box(6051410,0,-.083-m*.055,.251+m*.01,.128,.012,.156,0,-.19);t.rod(En,[0,0,.28],[0,0,1],l*.88,l*.6,9),t.oval(o?3491664:9380895,0,.033,.43,l*1.27,l*1.17,.44);for(let m of ss){t.oval(zm,m*l*1.01,.043,.5,.061,.115,.161),t.oval(o?r:Vt(16729609,2.1),m*l*1.29,.043,.5,.047,.088,.123),t.oval(o?Vt(13958911,3):Vt(16757760,2.5),m*l*1.49,.043,.5,.036,.076,.068),t.oval(is,m*(l*1.49+.035),.044,.5,.01,.072,.016),t.oval(Vt(16777168,3),m*(l*1.49+.04),.076,.466,.013,.014,.018,0,0,0,0);for(let g of ss)t.horn(yr,[[m*l*.81,.036,.264,.04],[m*l*1.25,.04+g*.099,.42,.038],[m*l*1.25,.04+g*.104,.54,.03],[m*l*.56,.06,.784,0]],5)}t.oval(r,0,l+.042,.48,.069,.047,.109),t.oval(is,0,l+.085,.48,.013,.015,.076);for(let m=0;m<5;m++){let g=.055+m*.088+(m>2?.333:0),x=l*(m>=3?.83:1);for(let p of ss)t.horn(yr,[[0,.048+x,g,.046],[p*x,.02+x*.82,g-.022,.04],[p*(x+.024),.006,g,.031],[p*x*.76,-x*.75,g+.027,.02],[p*.029,-x-.04,g+.094,0]],5);t.horn(yr,[[0,.022+x,g,.055],[0,.067+x,g-.048,.043],[0,.107+x,g-.16,0]],5)}let c=Nm(t,i,r);if(c)return{core:t.build(.18),...c};let h=.838,u=1.28,f=i==="bite"?1.58:1;if(o){let m=i==="cannon"?.158:i==="laser"?.065:.11;u=i==="cannon"?1.58:1.38,t.rod(En,[0,0,.7],[0,0,u-.12],m+.045,m+.045,9),t.rod(r,[0,0,.79],[0,0,u-.07],m+.049,m+.049,10);for(let g=0;g<4;g++){let x=.78+(u-.94)*g/3;t.rod(g%2?En:Sa,[0,0,x],[0,0,x+.069],m+.071,m+.068,10)}if(t.rod(is,[0,0,u-.073],[0,0,u-.025],m+.062,m+.073,10),t.rod(r,[0,0,u-.029],[0,0,u],m,m,10),i==="rift"){t.oval(r,0,0,1.515,.16,.16,.16),t.oval(Vt(16766207,2),0,0,1.551,.112,.114,.154);for(let g of ss)t.horn(11229050,[[0,g*.073,.734,.067],[0,g*.27,1.026,.062],[0,g*.285,1.33,.041],[0,g*.176,1.578,0]],5)}if(i==="beam"){t.rod(En,[0,0,.731],[0,.135,.837],.134,.096);for(let g of ss)t.horn(2706243,[[0,g*.156,.733,.096],[0,g*.294,.885,.064],[0,g*.336,1.158,.034],[0,g*.193,1.34,0]],6),t.rod(r,[0,g*.242,.883],[0,g*.288,1.123],.045,.034);t.rod(r,[0,0,1.344],[0,0,1.554],.08,.015,7)}if(i==="cannon"){t.rod(En,[-.204,-.158,.595],[.204,-.158,.595],.199,.199,10);for(let g of ss)t.rod(Sa,[g*.2,-.158,.595],[g*.221,-.158,.595],.168,.166,10),t.rod(En,[g*.222,-.158,.595],[g*.245,-.158,.595],.132,.133,10),t.rod(r,[g*.245,-.158,.595],[g*.248,-.158,.595],.083,.079,10)}for(let g of ss){let x=m+.097;t.horn(yr,[[0,g*.125,.62,.092],[0,g*x,.915,.075],[0,g*x*1.03,u-.105,.046],[0,g*x*.6,u+.126,0]],6),(i==="arc"||i==="rift")&&t.horn(Sa,[[g*.149,0,.65,.057],[g*.31,.05,1.05,.065],[g*.29,.06,1.34,.05],[g*.13,.04,1.61,0]],6),i==="cannon"&&t.rod(En,[g*.193,-.111,.15],[g*.175,-.108,.815],.081,.09,7),i==="laser"&&t.box(is,g*.12,.148,.213,.05,.19,.27,0,.28)}}else{let m=f*.507;if(i==="triple")for(let g=-1;g<=1;g++)t.rod(En,[g*.083,0,.654],[g*.165,0,1.27],.075,.071,7),t.rod(g===0?yr:Sa,[g*.147,0,1.172],[g*.165,0,1.26],.09,.094,7),t.rod(r,[g*.165,0,1.26],[g*.165,0,1.279],.052,.054,7);if(i==="flame"||i==="hive"){t.rod(En,[0,0,.75],[0,0,1.25],.115,.17,8);for(let g=0;g<3;g++)t.rod(g===2?r:Sa,[0,0,.93+g*.109],[0,0,.97+g*.109],.176,.175,8);for(let g of ss){t.oval(i==="flame"?11939610:4675626,.19*g,-.088,.35,.117,.126,.31);for(let x=0;x<3;x++)t.oval(r,.26*g,-.033,.235+x*.126,.062,.056,.054,0,0,0,0)}}if(i==="hive"){for(let g=0;g<6;g++){let x=Math.PI*g/3,p=Math.cos(x),d=Math.sin(x);t.horn(g%2?7766329:9743669,[[p*.101,d*.101,.633,.069],[p*.238,d*.238,.92,.121],[p*.204,d*.204,1.144,.059],[p*.17,d*.17,1.384,0]],5),t.oval(r,p*.318,d*.318,.966,.042,.047,.076,0,0,0,0),t.rod(is,[p*.101,d*.101,1.21],[p*.105,d*.105,1.314],.057,.059,6)}t.rod(r,[0,0,1.238],[0,0,1.336],.057,.051,7)}if(i==="flame"){t.rod(9122852,[0,-.183,.417],[0,-.176,1.046],.079,.059,7),t.horn(En,[[0,-.174,.561,.056],[0,-.262,.876,.034],[0,-.249,1.2,.029],[0,-.173,1.354,.036]],6),t.horn(Vt(16740372,2.24),[[0,-.173,1.356,.043],[0,-.088,1.37,.052],[0,.023,1.454,0]],5);for(let g=0;g<3;g++)t.rod(is,[0,.113,.719+g*.151],[0,.201,.672+g*.151],.054,.053)}if(i==="bite"||i==="rifle"){for(let g of ss){let x=g===1?e:n;x.horn(is,[[0,0,0,.104*f],[0,.067*f,.13*f,.087*f],[0,.132*f,m*.7,.064*f],[0,.078*f,m*.97,.039*f],[0,0,m*1.03,0]].map(([p,d,w,T])=>[p,g*d,w,T]),7),x.horn(yr,[[0,.046*g,.025,.075],[0,g*.17*f,m*.65,.047*f],[0,g*.105*f,m,0]],6);for(let p=0;p<4;p++){let d=(.138+p*.079)*f;x.rod(yr,[0,g*.122*f,d],[0,g*(p%2?-.012:-.052)*f,d+.034],.038*f,0,5)}}u=h+m}}return{core:t.build(.18),top:e.points.length?e.build():null,bottom:n.points.length?n.build():null,jawZ:h,length:u}}function Qc(i,t,e,n=0,s=0,r=null){i(t.core,e),r?.visible&&i(r.geo,e),t.rotor&&i(t.rotor,e.clone().multiply(Bt(0,0,1.243,0,s*11.5+n*5)));let o=r?.fangs,a=o?r.bite:t;if(a.top){let l=(o?.239:.06)+n,c=o?t.length-.279:t.jawZ,h=o?.86:1;i(a.top,e.clone().multiply(Bt(0,o?.091:0,c,0,-l,0,h))),i(a.bottom,e.clone().multiply(Bt(0,o?-.091:0,c,0,l,0,h)))}}var yr,zm,En,is,Sa,ss,km,wa=ne(()=>{zn();Kc();On();yr=16176030,zm=8403497,En=2696499,is=1841438,Sa=11696192,ss=[-1,1];km=()=>Object.fromEntries([...xe,"ally"].map(i=>[i,lf(i)]))});function Ea(i){let t=i?10064708:6649693,e=i?7824436:5658688,n=i?5858101:6055504,s=new dt(32),r=new dt,o=new dt,a=new dt;s.lathe(t,[[-.2,0],[-.18,.324,.207],[-.03,.275,.171],[.275,.37,.226,.018],[.46,.342,.205,.047],[.55,.21,.17,.049],[.55,0]],10),s.lathe(mo,[[-.03,.315,.206],[.062,.318,.206]],10),s.box(go,0,.016,.205,.121,.084,.022),s.star(16767600,0,.016,.22,.032),s.box(4931880,0,.27,.23,.026,.37,.019,0,.096);for(let l=0;l<3;l++)s.oval(go,0,.15+.092*l,.248,.018,.018,.012,0,0,0,0);for(let l of Ta){s.box(mo,l*.22,.326,.186,.076,.53,.041,l*.22,.058,-l*.094),s.box(go,l*.22,.4,.212,.085,.072,.025),s.box(mo,l*.22,.4,.226,.055,.04,.013);for(let u=0;u<2;u++){let f=.148+u*.12,m=.192-u*.072;s.box(5847841,l*f,.023,m,.123,.173,.098,.41*l),s.box(8934706,l*f,.061,m+.022,.135,.086,.108,.41*l,.09),s.oval(go,l*(f+.029),.042,m+.075,.014,.015,.011,0,0,0,0)}s.oval(t,l*.336,.366,.073,.156,.187,.158,0,0,0,i?1:0);let c=[l*.36,.12,l===1?.32:.136];s.rod(t,[l*.342,.383,.03],c,.15,.129);let h=l===1?[-.137,.289,.86]:[-.24,.295,.42];s.rod(t,c,h,.128,.092),s.oval(10977617,...h,.095,.1,.118,0,0,0,0),s.box(6904626,l*.32,.503,.046,.114,.044,.213,0,0,-l*.225),s.box(hf,l*.32,.516,.108,.107,.039,.057,0,0,-l*.225)}s.box(6443318,0,.23,-.229,.485,.442,.237),s.box(8548163,0,.284,-.318,.485,.25,.093,0,.064),s.box(5587237,0,.394,-.22,.498,.086,.201),s.rod(i?13014085:9733724,[-.335,.465,-.212],[.335,.465,-.212],.113,.113,10);for(let l of Ta)s.rod(mo,[l*.15,.465,-.212],[l*.195,.465,-.212],.12,.12,10),s.rod(8675370,[l*.33,.465,-.212],[l*.342,.465,-.212],.078,.081),s.box(mo,l*.167,.236,-.365,.048,.398,.022),s.box(go,l*.167,.191,-.383,.065,.086,.015);if(s.rod(i?10227989:5067062,[0,.49,.04],[0,.639,.056],.256,.214,10),s.oval(i?hf:5989446,0,.58,.031,.293,.094,.282,0,.075,.076),s.oval(i?3748657:12223315,0,.766,.091,.23,.258,.225,0,0,0,i?1:0),i){s.oval(3157552,0,.722,.253,.194,.18,.126);for(let l of Ta){let c=[l*.092,.801,.267],h=[l*.114,.816,.361];s.rod(2104085,c,h,.095,.1,9),s.rod(go,h,[l*.117,.817,.376],.094,.094,9),s.rod(Vt(16755993,1.55),[l*.116,.817,.376],[l*.12,.818,.392],.073,.074,9),s.oval(16774851,l*.109,.853,.392,.013,.024,.012,0,0,.3,0)}s.rod(Om,[0,.733,.28],[0,.655,.492],.076,.102,10),s.rod(7827817,[0,.667,.467],[0,.657,.486],.112,.112,10),s.rod(cf,[0,.661,.492],[0,.653,.514],.091,.094,10),s.rod(5523777,[0,.653,.514],[0,.652,.519],.056,.055,10)}else s.box(5321766,0,.755,.269,.205,.05,.038),s.oval(13668965,0,.71,.29,.05,.052,.043,0,0,0,0),s.box(mo,0,.645,.271,.115,.027,.034);s.lathe(n,[[.828,0],[.832,.283,.303,.076],[.905,.261,.27,.073],[1.037,.211,.214,.067],[1.106,.112,.114,.067],[1.12,0]],i?14:10),s.lathe(3685417,[[.809,.283,.306,.081],[.842,.293,.31,.083],[.854,.265,.283,.079]],12),s.star(15935766,0,.93,.35,.087,0,-.27);for(let l of Ta)s.oval(3814947,l*.255,.9,.073,.018,.019,.019,0,0,0,0);return r.rod(e,[0,0,0],[0,-.432,.02],.151,.14,8),r.oval(e,0,-.27,.019,.165,.226,.193,0,0,0,0),r.rod(6246702,[0,-.38,.017],[0,-.456,.027],.141,.119,7),o.rod(cf,[0,0,0],[0,-.406,-.014],.124,.091),o.rod(4339242,[0,-.058,0],[0,-.125,0],.14,.13),o.box(Om,0,-.382,.062,.22,.143,.34,0,.066),o.box(1512985,0,-.455,.059,.235,.055,.368),o.oval(cf,0,-.368,.162,.119,.074,.111,0,0,0,0),a.face([-.119,.018,0],[.09,.045,0],[.078,.02,-.294],[-.059,-.028,-.271],16722967,!0),a.tri([-.119,.018,0],[-.059,-.028,-.271],[-.154,.043,-.32],hf,!0),{body:s.build(.29),thigh:r.build(.18),shin:o.build(.23),scarf:a.build()}}function Fs(i,t,e,n,s,r=!1,o=!1){let a=r?t.hero:t.soldier,l=e.h>.04,c=o?0:e.motion||0,h=e.walk||0,u=Math.sin(h)*c,f=(e.recoil||0)*7,m=o?0:.03*Math.abs(Math.sin(h))*c+Math.sin(4*n+e.id)*.006,g=jt(s,0,.951+m,0),x=jt(g,0,0,0,.044*u,.061+.039*c-f*.055+(e.pitch||0)*.76,-.03*u);i(a.body,x);let p=o?0:jn(e.a,e.dir??e.a),d=1;Math.abs(p)>Math.PI/2&&(p-=Math.PI*Math.sign(p),d=-1);for(let T of Ta){let _=d*T*u,S=jt(g,0,-.039,0,p),v=jt(S,T*.157,0,0,0,o?T*.13:l?-.58+T*.52:-.17+_*.66,T*.087),M=jt(v,0,-.43,.02,0,o?.07:l?.86:.19+Math.max(0,Math.cos(h)*T)*c*1.05,-T*.065);i(a.thigh,v),i(a.shin,M)}let w=jt(x,-.225,.363,.402-f*.06,0,-.039-f*.065+(e.pitch||0)*.24,.02,r?1:.94);if(Qc(i,t.guns[r?e.form:"ally"],w,f*(e.form==="bite"?.41:.126)+.07*Math.sin(n*4)+(e.biting||0)*2.39,n,r?t.grafts:null),r){let T=.118,_=.595,S=-.192;for(let v=0;v<6;v++){let M=n*5.71-v*.992,A=.27+.174*Math.sin(n*1.7)+.245*Math.sin(M*.751)-.13*c,y=(v===0?.246:-.246+.11*c)+.26*Math.cos(M),b=.293*Math.sin(y),R=.269*Math.cos(y),P=jt(x,T,_,S,A,y,.413+.376*Math.sin(M),1.57-.095*v,1,1.085);i(a.scarf,P),T-=R*Math.sin(A),_+=b,S-=R*Math.cos(A)}}}var Ta,mo,Om,cf,go,hf,Aa=ne(()=>{zn();wa();Fe();Ta=[-1,1],mo=5781797,Om=2828066,cf=2368297,go=12682816,hf=14033433});function Iy(i,t,e,n){let s=Fn((Math.imul(i,19349663)^Math.imul(t,83492791)^727301)>>>0),r=(i-.5)*pe,o=t*pe,a=r+pe,l=o+pe,c=(_,S)=>_+s()*(S-_),h=new Map,u=[],f=[],m=[],g=(_,S)=>{let v=Math.floor((_-r)*.2)*100+Math.floor((S-o)*.2);return h.has(v)||h.set(v,new dt(22,.064)),h.get(v)},x=(_,S)=>_>=r&&_<a&&S>=o&&S<l,p=(_,S,v,M,A)=>f.push([_,S,v,M,A]),d=(_,S,v=0,M=1,A=0,y=0,b=0)=>Bt(_,Lt(_,S)+b,S,v,A,y,M);function w(_,S,v,...M){let A=d(S,v,...M);return g(S,v).add(e[_],A),A}let T=fn(Ne(o+pe/2));for(let _ of T.obstacles){let{kind:S,x:v,z:M,yaw:A,r:y}=_;if(x(v,M)){if(S==="wreck")w(S,v,M,A,.99,c(-.086,.087),c(-.136,.124),-.218),u.push({x:v-Math.sin(A),z:M-Math.cos(A),h:1.39,r:1.14}),u.push({x:v+.36,z:M+.125,h:1.9,r:.61});else{if(w(S,v,M,A),S==="bunker"&&v<0&&M>-40&&w("flag",v+.31,M-.85,-.26,.846,0,0,2.24),(S==="stove"||S==="spine")&&u.push({x:v+.33,z:M+.61,h:S==="stove"?.24:.99,r:S==="stove"?.717:.553}),S==="wagon"&&v<0&&v>-18&&u.push({x:v+.723,z:M-.4,h:2.6,r:1.16}),S==="truck")for(let b of[-1,1]){let R=new Ca(b*.816,1.35,2.284).applyMatrix4(d(v,M,A));m.push({x:R.x,z:R.z,y:R.y,a:A,r:1.54,beam:!0})}if(S==="nest"||S==="spire"){let b=S==="spire",R=new Ca(0,b?1.91:2.02,b?.86:0).applyMatrix4(d(v,M,A));m.push({x:R.x,z:R.z,y:R.y,a:A,r:b?1.87:2.74,kind:S})}S==="tower"&&(w("flag",v+.91,M-.88,-.211,1.13,0,0,5.96),m.push({x:v+.3,z:M-.26,y:5.18,a:Math.PI+(v<0?.281:-.281),r:2.89,beam:!0}))}p(v,M,A,S==="sacks"?.58:y*1.15,y*1.33);for(let b=0;b<(y>1.5?14:3);b++){let R=c(0,Ct),P=y*c(1,1.61),D=v+Math.sin(R)*P,F=M+Math.cos(R)*P;g(D,F).box(S==="wall"?8803130:b%2?5524296:3882562,D,Lt(D,F)+.047,F,c(.08,.42),c(.09,.26),c(.09,.282),R,c(-.42,.33),c(-.21,.56))}}}for(let[_,S,v,M]of T.extras)x(S,v)&&(w(_,S,v,M,_==="engine"?.75:_==="crate"?.858:1),p(S,v,M,.841,.79),_==="engine"&&s()<.38&&u.push({x:S,z:v,h:.42,r:.43}));for(let[_,S,v]of T.fallen){if(!x(_,S))continue;let M=d(_,S,v,1,Math.PI*.508,c(-.29,.25),.198),A=g(_,S);Fs((b,R)=>A.add(b,R,null,.689),n,{kind:"soldier",dir:v,a:v,h:0,motion:0,walk:2,id:1},0,M,!1,!0),A.add(n.guns.ally.core,d(_-.695,S-.281,v+.91,1,0,1.57,.114),null,.86),p(_+.9*Math.sin(v),S+.9*Math.cos(v),v,.679,1.52);let y=5383467;for(let b=0;b<6;b++){let R=_+Math.sin(v)*.915+c(-.47,.47),P=S+Math.cos(v)*.915+c(-.37,.34);A.oval(y,R,Lt(R,P)+.019,P,c(.057,.372),.029,c(.049,.372),v,0,0,0)}}for(let{x:_,z:S,dx:v,dz:M,len:A,yaw:y}of T.segments){let b=Math.ceil(A/.684),R=A/b;for(let P=0;P<b;P++){let D=_+v*(P+.5)*R,F=S+M*(P+.5)*R;if(!x(D,F))continue;let H=Lt(D,F),X=g(D,F);s()<.93&&X.box(gm(th,c(.7,1.18)),D,H+.058,F,c(1.12,1.57),.103,R*.951,y+c(-.04,.04),c(-.056,.056));for(let k of[-1,1]){let N=D+k*M*.883,$=F-k*v*.883;if(!(Ai(N,$)<.673)&&(P%4===1&&X.rod(3419690,[N-k*M*.074,H-.04,$+k*v*.074],[N,H+1.317,$],.096,.076,5),X.box(5258034,N,H+.539,$,.125,1.021,R+.05,y,0,c(-.082,.071)),P%2===0))for(let J=0;J<2;J++){let nt=N+k*M*.143+v*R*.42,ft=$-k*v*.143+M*R*.42;X.box(J?8873036:6901822,nt,H+.668+J*.256,ft,.232,.22,R*1.98,y,c(-.056,.061)),J&&T.i<3&&s()<.57&&X.box(11844272,nt,H+1.056,ft,.253,.079,R*1.418,y)}}}}for(let _ of T.lines){let S;for(let[v,M]of _){let A=d(v,M,.312,.955,.059*Math.sin(v),.165*Math.cos(M));if(x(v,M)&&g(v,M).add(e.pole,A),S)for(let y of[-1,1]){let b=new Ca(.652*y,3.493,0).applyMatrix4(S),R=new Ca(.652*y,3.493,0).applyMatrix4(A),P=b;for(let D=1;D<=7;D++){let F=b.clone().lerp(R,D/7);F.y-=.816*Math.sin(D*Math.PI/7),x(P.x,P.z)&&g(P.x,P.z).rod(uf,P.toArray(),F.toArray(),.018,.018,3,!0),P=F}}S=A}}if(T.i===1){let _=Math.atan2(1,.32);for(let S=-61;S<=61;S++){let v=S*.689,M=un(v);if(!x(v,M))continue;let A=g(v,M);(Math.abs(v)<3.3||s()<.92)&&A.box(th,v,.127,M,2.48,.111,.277,_+c(-.041,.041));for(let y of[-1,1]){let b=v+y*.247,R=M-y*.769;A.box(uf,b,.19,R,.136,.116,.748,_),A.box(Hm,b,.263,R,.144,.044,.741,_)}Math.abs(v)<2.47&&A.box(9470571,v,.233,M,1.456,.091,.646,_)}}if(T.i===-1){x(0,46.28)&&w("barrier",0,46.28,0);for(let _=-10;_<=10;_++)if(Math.abs(_)>1){let S=_*3,v=46.5;if(!x(S,v))continue;let M=g(S,v);for(let A=0;A<6;A++)M.box(A%2?5066055:5789515,S-1.254+A*.5,1,v,.478,2.12+c(-.046,.17),.136);for(let A of[.427,1.722])M.box(th,S,A,v-.089,3,.149,.155);M.box(Gm,S,2.139,v,3,.113,.245),_%3===0&&w("hedgehog",S,44.58,.27)}for(let _ of[-15,-9,1,6,11,23])x(_,53)&&w(_===6?"tent":"truck",_,53,3.079+_%2*.18)}for(let _=0;_<48;_++){let S=o+_*pe/48,v=Ji(S),M=Math.atan((Ji(S+.1)-Ji(S-.1))/.2);if(!(S>46||S<-141))for(let A of[-1,1]){let y=v+A*.97;!x(y,S)||Ai(y,S)<1.35||s()<(S<0?Math.min(.94,.245-S*.0061):.147)||g(y,S).box(4540753,y,Lt(y,S)+.019,S,c(.31,.468),.033,.114,M+c(-.07,.08))}}for(let[_,S,v]of T.craters){if(!x(_,S))continue;let M=g(_,S);for(let y=0;y<18;y++){let b=Ct*y/18,R=v*c(.791,1.101),P=_+R*Math.sin(b),D=S+R*Math.cos(b);M.oval(y%3===0?4539722:5788242,P,Lt(P,D)+.023,D,v*c(.054,.197),v*c(.03,.081),v*c(.064,.141),b,0,0,0)}let A=Lt(_,S)+.077;M.rod(T.i>3?3675681:4478051,[_,A-.16,S],[_,A,S],v*.354,v*.43,11),M.rod(T.i>3?Ry:7439756,[_+.04,A,S-.081],[_+.04,A+.017,S-.081],v*.317,v*.315,11)}return{groups:h,cell:g,shadows:f,fires:u,beacons:m,rng:s,rnd:c,band:T,place:w,mark:p,here:x,loX:r,loZ:o,hiX:a,hiZ:l}}function Py(i){let{band:t,rng:e,rnd:n,cell:s,loX:r,loZ:o,hiX:a,hiZ:l,place:c,mark:h,here:u}=i,f=Math.abs(r+pe/2)<=35;for(let g of[-1,1]){let x=g*(30.5+.79);if(x>=r&&x<a)for(let p=0;p<8;p++){let d=o+p*pe/8;if(d>45.4+1)continue;let w=Lt(x,d),T=s(x,d);T.rod(th,[x,w-.288,d],[x+.068,w+1.571,d],.106,.077,5),p%2===0&&T.box(12859432,x+.049,w+1.211,d,.148,.177,.393,.182,.136);for(let _ of[.539,1.103])T.rod(uf,[x,w+_,d],[x,Lt(x,d+pe/8)+_,d+pe/8],.033,.033,4);for(let _=0;_<3;_++)T.rod(Hm,[x,w+.832,d+_*.831],[x,w+1.25,d+_*.831+.222],.039,0,4)}}let m=t.i===2||t.zone==="grove";for(let g=0;g<(m?29:f?14:8);g++){let x=n(r,a),p=n(o,l);if(Math.abs(x)<(m?3.48:12.54)||!Qi(x,p,1.2)||Ai(x,p)<1.67||Math.abs(x)<23&&!m&&e()<.62)continue;let d=t.i<=0?"pine":t.zone==="grove"||t.i<=2&&e()<.32?"birch":t.i>3&&e()<.42?"spine":e()<.5?"stub":"tree",w=m&&Math.abs(x)<25?n(.36,.71):n(.697,1.31);c(d,x,p,n(0,Ct),w,n(-.168,.177),n(-.16,.17)),h(x,p,0,.522,.918)}for(let g=0;g<(f?138:33);g++){let x=n(r,a),p=n(o,l),d=Lt(x,p),w=s(x,p),T=e();if(!(Ai(x,p)<1.43||g%3!==1&&Math.abs(x-Ji(p))<1.64))if(T<.19){let _=t.i>3?6890291:e()>.5?7168074:9273713;for(let S=0;S<5;S++){let v=x+n(-.218,.248),M=p+n(-.187,.176);w.tri([v-.055,d-.033,M],[v+.041,d-.039,M+.054],[v-n(.042,.233),d+n(.167,.489),M+.078],_,!0)}}else if(T<.84){let _=n(.047,.176),S=n(.76,1.87),v=t.i<=2&&g%3===0?Gm:g%3?5065808:7692372,M=[x+_*S,d+.002,p+_*.381],A=[x-_*S*.61,d-.018,p+_],y=[x-_*S,d-.022,p-_*.51],b=[x+_*S*.577,d-.029,p-_],R=[x,d+.84*_,p];w.tri(M,R,A,v),w.tri(A,R,y,v),w.tri(y,R,b,v),w.tri(b,R,M,v)}else T<.97?w.box(g%2?7755065:4471092,x,d+.046,p,n(.082,.238),.096,n(.223,1.114),e()*Ct,n(-.154,.169),e()*.42):w.oval(5655883,x,d,p,.284,.222,.251,e()*Ct,0,0,0)}if(t.i>2){let g=t.i>3,x=t.zone==="grove"||t.zone==="gate";for(let p=0;p<(g?8:3);p++){let d=n(r,a),w=n(o,l),T=n(0,Ct);if(!Qi(d,w,1))continue;let _=s(d,w);for(let S=0;S<11;S++){T+=n(-.768,.696);let v=d+Math.sin(T)*.628,M=w+Math.cos(T)*.628;if(!u(v,M))break;let A=(g?.132:.069)*(1-S*.066),y=Lt(d,w)+.023,b=Lt(v,M)+.024;_.rod(2757664,[d,y,w],[v,b,M],A*1.832,A*1.612,4),_.rod(x?p%3===0?11402239:371651:p%3===0?16756020:16724755,[d,y+A*1.469,w],[v,b+A*1.46,M],A*.73,A*.616,4),d=v,w=M}}}}function ff(){return{...ym(),...Am()}}function df(i,t,e,n){let s=cm(i,t),r=Iy(i,t,e,n);Py(r);let{fires:o,shadows:a,beacons:l}=r;return{floor:s,fires:o,shadows:a,beacons:l,sector:um(r.groups)}}function Wm(i,t,e){let n=null,s=rm(e),r=lo(new Xi({vertexColors:!0,side:Ve}),e),o=new Yn({vertexColors:!0,side:Ve}),a=new Map,l=[],c=[],h=[],u=[],f=new Ca(999,999,999),m=new nn,g="",x="",p=0,d=[],w=0,T=0;function _(M,A){let y=sd(M,A);y?T++:y=df(M,A,n??(n=ff()),t);let b=hm(M,A,y.floor,s);i.add(b);let{fires:R,shadows:P,beacons:D}=y,F=fm(i,y.sector,r,o);a.set(M+"_"+A,{x:M,z:A,floor:b,fires:R,shadows:P,beacons:D,parts:F}),w++}function S(){for(let M of[u,l,c,h])M.length=0;for(let M of a.values())u.push(...M.parts),l.push(...M.fires),c.push(...M.shadows),h.push(...M.beacons)}function v(M){let{cx:A,cz:y,radiusX:b,radiusZ:R,camera:P,frustum:D,level:F}=M,H=Bm(A-b*1.35-11),X=Bm(A+b*1.35+11),k=Vm(y-R*1.45-12),N=Math.min(3,Vm(y+R+12)),$=H+"_"+X+"_"+k+"_"+N,J=!1;if(g!==$){g=$,d=[];for(let[ft,wt]of a)if(wt.x<H||wt.x>X||wt.z<k||wt.z>N){wt.floor.geometry.dispose(),i.remove(wt.floor);for(let Qt of wt.parts)Qt.dispose();a.delete(ft),J=!0}for(let ft=H;ft<=X;ft++)for(let wt=k;wt<=N;wt++)a.has(ft+"_"+wt)||d.push([ft,wt]);let nt=([ft,wt])=>Ge(ft*pe-A,(wt+.5)*pe-y);d.sort((ft,wt)=>nt(ft)-nt(wt)),Rh(d)}if(d.length){let nt=0;for(let ft=0;ft<d.length;){let[wt,Qt]=d[ft];m.min.set((wt-.5)*pe-3,-1.6,Qt*pe-3),m.max.set((wt+.5)*pe+3,6.72,(Qt+1)*pe+3),D.intersectsBox(m)||nt<1&&(!rd()||id(wt,Qt))?(_(wt,Qt),d.splice(ft,1),J=!0,nt++):ft++}}if(J&&S(),!(!J&&f.distanceToSquared(P.position)<1.98&&x===F&&p===P.aspect)){f.copy(P.position),x=F,p=P.aspect;for(let nt of a.values())nt.floor.cover(D);for(let nt of u)nt.update(P.position,D,F==="eco")}}return{update:v,groups3D:{parts:u},fires:l,shadows:c,beacons:h,tiles:a,ground:s,scenery:r,get created(){return w},get async(){return T}}}var th,Hm,uf,Gm,Ca,Bm,Vm,Ry,pf=ne(()=>{Zi();dm();Ih();zn();Mm();Cm();Aa();Fe();Tn();qc();th=8414032,Hm=4277329,uf=2302769,Gm=14344667,Ca=O,Bm=i=>Math.floor(i/pe+.5),Vm=i=>Math.floor(i/pe),Ry=Vt(16741136,1.54)});function Ut(i,t=""){return'<svg class="icon '+t+'" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.95" stroke-linejoin="miter" stroke-linecap="square">'+Ly[i]+"</svg>"}function Xm(){return`<svg viewBox="-3 -4 491 259" class="wordmark" role="img" aria-label="Это конец?">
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
  </svg>`}function qm(){let i=document.createElement("canvas");i.width=620,i.height=450;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,620,450),t.globalCompositeOperation="destination-out";let e=1243,n=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;for(let s=0;s<18240;s++){let r=n()*620,o=n()*450,a=n();t.globalAlpha=.14+.78*n(),t.fillRect(r,o,.37+n()*(a>.992?7.6:1.83),.27+n()*(a>.98?3.98:1.72)),a>.99&&(t.beginPath(),t.moveTo(r,o),t.lineTo(r+n()*23,o-n()*7),t.lineWidth=.36+n()*.57,t.stroke())}document.documentElement.style.setProperty("--distress","url("+i.toDataURL()+")")}var Ly,eh=ne(()=>{Ly={map:'<path d="M2 5l6-2 8 2 6-2v16l-6 2-8-2-6 2ZM8 3v16m8-14v16M3 15l4-5 5 3 7-5"/>',tower:'<circle cx="12" cy="9" r="2"/><path d="M8 21l4-10 4 10M10 18h4M8 5a6 6 0 000 8m8 0a6 6 0 000-8M5 2a10 10 0 000 14m14 0a10 10 0 000-14"/>',north:'<path stroke-width="2.6" d="M4 15l8-8 8 8M4 21l8-8 8 8"/>',ground:'<path d="M2 19h20L17 8l-4 6L9 4 2 19Zm1-9h2m15-6v2"/>',flare:'<path d="M4 17l5-7L20 2l2 1-5 11-7 5-6-2zM8 19l-4 4M4 15l-2 2m10 3-2 2M9 10l8 4"/>',play:'<path d="M5 2l16 10L5 22z" fill="currentColor" stroke="none"/>',pause:'<path d="M7.5 4v16m9-16v16" stroke-width="5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM15 8a6 6 0 010 8m3-11a10 10 0 010 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6l-6 6"/>',expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',shrink:'<path d="M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5"/>',gear:'<path d="M10 2h4l.8 2.6 1.8.9 2.5-.6 2 3.4-1.6 2V13l1.6 2.2-2 3.5-2.7-.6-1.7 1-.7 2.9h-4l-.9-2.9-1.8-1-2.5.6-2-3.5 1.7-2.2v-2.3L2.8 8.4l2-3.5 2.6.7 1.9-1z"/><circle cx="12" cy="12" r="3.5"/>',book:'<path d="M12 6C9 4 6 4 2 4v14c4 0 7 .1 10 2 3-1.9 6-2 10-2V4c-4 0-7 0-10 2v14M6 9l2 .5M6 13l2 .5M16 9.5l2-.5M16 13.5l2-.5"/>',dossier:'<path d="M4 4h16v17H4zM8 4V2m8 2V2M8 17h8M12 7l1.1 2.3 2.7.4-1.9 1.8.5 2.5-2.4-1.2L9.6 14l.5-2.5-1.9-1.8 2.7-.4z"/>',close:'<path d="M5 5l14 14M5 19L19 5"/>',prev:'<path d="M15 4l-8 8 8 8"/>',next:'<path d="M9 4l8 8-8 8"/>',back:'<path d="M21 12H3m8-8l-8 8 8 8"/>',restart:'<path d="M4 9a9 9 0 1 1 1 9M4 3v6h6"/>',star:'<path fill="currentColor" stroke="none" d="M12 0l3.2 8.2L24 9l-6.7 5.6L19.4 23 12 18.3 4.6 23l2.1-8.4L0 9l8.8-.8Z"/>',medal:'<path d="M4 3h16l-2 6-6 3-6-3zM8 3l1 5m7-5l-1 5"/><circle cx="12" cy="16.5" r="5"/><path d="M12 15v3"/>',cross:'<circle cx="12" cy="12" r="7.5"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/><circle cx="12" cy="12" r="1"/>',kill:'<path d="M7 18l-4-2V8l3-4 6-2 6 2 3 4v8l-4 2v3H7zM10 19v2m4-2v2M7 10l3 1v2H7zM17 10l-3 1v2h3z"/>',jump:'<path d="M4 12l8-8 8 8m-8-7v13M4 21h16" stroke-width="2.7"/>',move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6l3 3-3 3"/>',bolt:'<path d="M14 2L4 14h7l-1 8 10-12h-7z"/>',fast:'<path d="M3 18l6-6-6-6m7 12l6-6-6-6m8 12l5-6-5-6" stroke-width="3"/>',eye:'<path d="M1 12Q12-3 23 12 12 27 1 12Z"/><circle cx="12" cy="12" r="4"/><path d="M12 10v4"/>',shield:'<path d="M4 5l8-3 8 3v6q0 6-8 11-8-5-8-11zM12 6v11"/>',heart:'<path d="M12 21L3 12C-2 5 7-1 12 6c5-7 14-1 9 6z"/><path d="M8 11h8m-4-4v8"/>',magnet:'<path d="M4 14V3h5v11a3 3 0 006 0V3h5v11a8 8 0 01-16 0zM4 8h5m6 0h5"/>',step:'<path d="M7 4l9 2-2 8 7 4v3H3v-3l2-4 2-1 1-5M3 8h3M1 12h4"/>',drop:'<path d="M12 2C9 7 5 11 5 15a7 7 0 0014 0c0-4-4-8-7-13zM9 15l2 3"/>',burst:'<path d="M9 9L12 1l3 8 7-4-4 8 5 3-8 1-3 6-3-6-8-1 5-4-4-7z"/>',health:'<path stroke="none" fill="currentColor" d="M8 2h8v6h6v8h-6v6H8v-6H2V8h6z"/>',bio:'<path d="M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10"/>',dna:'<path d="M6 2c0 11 12 9 12 20M18 2C18 13 6 11 6 22M7 5h10M9 9h6M7 19h10M9 15h6"/>',gun:'<path d="M1 10h3V8h11l1-2h2v2h5v3h-8l2 5-3 1-2-6H9l-1 7H5l1-7-5 3z" fill="currentColor" stroke-width="1.2"/>',rotate:'<path d="M4 11c-5 4 2 8 8 8s13-4 8-8M3 16l1-5 5 1m0-6l3-3 3 3M12 4v10"/>',exit:'<path d="M10 4H4v16h6m-1-8h12m-5-5l5 5-5 5"/>',save:'<path d="M3 3h14l4 4v14H3zM7 3v6h9V3M8 21v-8h8v8"/>',aim:'<circle cx="12" cy="12" r="7"/><path d="M12 0v7m0 10v7M0 12h7m10 0h7"/>'}});function Ra(i,t){return t.length===xe.length?"Полный симбиоз":xr(i,t)?.name||Gt[i].name}function nh(i){var e,n;let t=i.player;return t.clocks??(t.clocks={}),(e=t.stats).fusion??(e.fusion=0),(n=t.levels).fusion??(n.fusion=0),i.forms=[...new Set(["rifle",...i.forms.filter(s=>xe.includes(s)),t.form])],Us(t,i.forms)}function ih(i,t){t.dead||(t.chill>0||(t.coldHits=0),t.chill=1.52,t.coldHits=(t.coldHits||0)+1,t.coldHits>=3&&(t.coldHits=0,he(t.kind)||(t.stun=Math.max(.638,t.stun)),i.event("spark",{x:t.x,z:t.z,h:t.h+.62,color:9957375})))}function $m(i,t,e,n,s){let r=[];for(;t&&r.length<s;){r.push(t),t.stun=Math.max(t.stun,.25);let o=i.nearest(t,5.5,r,!0);o&&(i.event("ray",{x:t.x,z:t.z,h:t.h+.7,x2:o.x,z2:o.z,h2:o.h+.7,style:"arc",hit:!0}),i.damage(o,e*.84**r.length,!0,n)),t=o}}function jm(i,t,e,n,s,r,o,a){let l=i.s,c=l.player,h=c.h+1.24,u=(f,m,g,x=n,p=t,d=!1)=>i.ray(f,c.x,c.z,s,m,g,x,!0,p,h,r,d);switch(t){case"rifle":u(e,.13,c.shots%5===0?5:1);break;case"triple":for(let f=-1;f<=1;f++)u(e+.2*f,.16,ce(l,"laser")?3:1,n,ce(l,"laser")?"laser":"triple",f!==0);break;case"bite":{let f=!1,m=!1;for(let g of l.foes)!g.dead&&Ot(c,g)<(rf(l)+g.r)**2&&(Math.abs(jn(e,He(c,g)))<1.24||Ot(c,g)<1)&&Cs(c,g,1.24)&&(g.burn>0&&(m=!0),i.damage(g,n*1.52,!0,r),f=!0);f?(vr(c,(a?1:1.25)+(m?1:0)),c.biting=.18,i.event("bite",{x:c.x,z:c.z,a:e})):a||u(e,.28,2);break}case"flame":{let f=ce(l,"laser"),m=ce(l,"triple")?.628:.49;for(let g of l.foes)!g.dead&&Ot(c,g)<(s+g.r)**2&&(Math.abs(jn(e,He(c,g)))<m||Ot(c,g)<1)&&Cs(c,g,1.14)&&(i.damage(g,n,!0,r),g.burn=2.5,g.firePower=Math.max(g.firePower||0,n*.78));if(f)for(let g=-1;g<=1;g++){let x=e+g*.257,p=u(x,.168,3,n*.421,"laser");p&&!p.dead&&(p.burn=2.5,p.firePower=Math.max(p.firePower||0,n*.78))}i.event("flame",{x:c.x,z:c.z,h,a:e,range:s,laser:f,arc:m});break}case"laser":if(u(e,.16,3),a&&ce(l,"triple")&&["cannon","rift","saw","bile"].includes(c.form))for(let f of[-1,1])u(e+f*.21,.16,3,n*.32,"laser",!0);break;case"frost":u(e,.266,2);break;case"beam":if(u(e,.29,99,n*(1+Math.min(1.2,c.focus*.6))),a&&ce(l,"triple"))for(let f of[-1,1])u(e+f*.21,.142,99,n*.29,"beam",!0);break;case"cannon":case"rift":case"saw":case"bile":{let f=t==="cannon"?27:t==="saw"?16:t==="bile"?14:18;if(i.projectile(c,e,n,f,s,t,o,h-c.h),a&&t==="cannon"&&ce(l,"triple"))for(let m of[-1,1])i.projectile(c,e+m*.21,n*.33,f,s,t,null,h-c.h,!0);break}case"harpoon":{let f=u(e,.29,1);f&&!f.dead&&!he(f.kind)&&(f.pull=.357,f.stun=Math.max(f.stun,.421),f.charge=0,ce(l,"bite")&&vr(c,1)),f&&ce(l,"arc")&&$m(i,f,n*.42,!1,2);break}case"arc":{$m(i,u(e,.44,1),n,r,4);break}case"hive":for(let f of[-1,1])i.projectile(c,e+f*.34,n,12,s,"hive",o);break;case"mortar":{let f=o?Math.sqrt(Ot(c,o)):Math.min(8,s),m=c.x+Math.sin(e)*f,g=c.z+Math.cos(e)*f;for(let x=-1;x<=1;x++){let p=.423+(x+1)*.107;l.strikes.push({x:m+x*1.59*Math.cos(e),z:g-x*1.59*Math.sin(e),r:1.917,life:p,span:p,source:-4,damage:n*.55})}break}case"watch":u(e,.185,2);break}}function mf(i){return 1+.01*(i.stats.force+i.stats.fusion)}function Jm(i,t){let e=i.s,n=t.form,s=t.a,r=i.rng()<i.stats.crit,{range:o,rate:a}=i.stats,l=i.stats.damage*(r?2:1),c=t.h+1.24,h=e.foes.find(f=>f.id===t.target&&!f.dead);if(t.shots++,t.recoil=.12,t.cd+=1/a,i.event("fire",{kind:n,x:t.x,z:t.z,h:c,a:s}),jm(i,n,s,l,o,r,h,!1),e.forms.length<2)return;let u=mf(t);if(n!=="rifle"&&e.forms.includes("rifle")&&t.shots%5===0&&i.ray(s,t.x,t.z,Math.max(o,_r("rifle",t,e.forms)),.211,5,18*u,!0,"rifle",c),n!=="triple"&&e.forms.includes("triple"))for(let f of[-1,1]){let m=s+f*.21;if(n==="cannon"||n==="rift"||n==="bile"||n==="saw")i.projectile(t,m,l*.341,n==="cannon"?27:17,o,n,null,1.24,!0);else{let g=n==="beam"?"beam":ce(e,"laser")?"laser":n==="frost"?"frost":"triple";i.ray(m,t.x,t.z,o,.157,g==="beam"?99:g==="laser"?3:1,l*.32,!0,g,c,r,!0)}}}function Km(i,t,e,n){let s=i.s,r=s.forms,o=t.clocks;if(t.biting=Math.max(0,(t.biting||0)-e),ce(s,"watch")&&(o.watch||0)<=s.time){let h=gf(t,s.time),u=i.nearest(h,12,n?[n]:null)||i.nearest(h,12);if(u){o.watch=s.time+Ym.watch;let f=He(h,u);i.ray(f,h.x,h.z,12,.217,ce(s,"beam")?99:2,23*mf(t),!0,"watch",h.h)}}if(r.length<2)return;if(!t.trigger){if(t.volley==null||s.time-t.volley>.119)return;n=s.foes.find(h=>h.id===t.volleyTarget&&!h.dead)}let a=t.trigger?s.time:t.volley,l=t.trigger?t.a:t.volleyYaw,c=0;for(let h of r){if(h===t.form||h==="rifle"||h==="triple"||h==="watch"||o[h]>a||h==="bite"&&!s.foes.some(p=>!p.dead&&Ot(p,t)<(rf(s)+p.r)**2))continue;let u=Gt[h],f=mf(t),m=_r(h,t,r),g=n&&!n.dead&&Ot(t,n)<m*m?n:null;o[h]=s.time+Ym[h]/(1+.003*t.stats.speed);let x=u.damage*f*(h==="flame"?.641:h==="beam"?.527:.58);if(jm(i,h,l,x,m,!1,g,!0),++c>=2)break}c<2?t.volley=null:t.trigger&&(t.volley=s.time,t.volleyYaw=l,t.volleyTarget=n?.id??-1)}function Qm(i,t,e){let n=i.s,s=n.player;t.contacts??(t.contacts=[]),t.returning&&(t.a=Zn(s.x-t.x,s.z-t.z),t.dx=Math.sin(t.a),t.dz=Math.cos(t.a),t.h+=(s.h+.82-t.h)*Math.min(1,e*7));let r=t.speed*e*(t.returning?1.29:1);t.x+=t.dx*r,t.z+=t.dz*r,t.life-=e,t.travel+=r;for(let o of n.foes)o.dead||t.contacts.includes(o.id)||Ot(o,t)>(o.r+.51)**2||(t.contacts.push(o.id),t.bloody=!0,ce(n,"bile")&&(o.corrosion=1.1),ce(n,"frost")&&ih(i,o),(t.fork&&ce(n,"arc")||t.returning&&ce(n,"harpoon")&&!he(o.kind))&&(o.stun=Math.max(o.stun,.182),t.returning&&ce(n,"harpoon")&&!he(o.kind)&&(o.pull=.174)),i.damage(o,t.damage,!0),i.event("spark",{x:t.x,z:t.z,h:t.h,color:16766620}));if(t.returning){let o=Ot(t,s)<.18489999999999998;return o&&t.bloody&&ce(n,"bite")&&vr(s,1),t.life<=0||o}return(t.travel>=Math.min(t.cap,t.range)||Math.abs(t.x)>33)&&(t.returning=!0,t.contacts=[],t.life=2.41,ce(n,"cannon")&&i.blast(t.x,t.z,2.26,t.damage*.69,!0,"blade")),!1}function t0(i,t,e){let n=i.s.player,s=He(t,n),r=Math.sqrt(Ot(t,n)),o=Yt(r-1.26,0,e*19);t.x+=Math.sin(s)*o,t.z+=Math.cos(s)*o,t.pull-=e,pn(t,!!t.fly)}var Zm,gf,Ym,Ia=ne(()=>{On();po();Tn();Fe();Zm={rifle:"Каждый пятый выстрел пробивает строй",triple:"Два боковых выстрела в каждом залпе",bite:"Челюсти кусают вблизи и лечат",saw:"Возвратная пила режет дважды",flame:"Огненный конус и поджог",laser:"Лучи пробивают три цели",frost:"Холод замедляет и замораживает",beam:"Сквозной луч крепнет от долгого огня",cannon:"Разрывное ядро с большим радиусом",harpoon:"Крюк подтягивает добычу",arc:"Электрическая цепь на пять целей",bile:"Едкие лужи ослабляют броню",hive:"Две личинки преследуют цель",mortar:"Шипы бьют сверху через укрытия",watch:"Второй глаз прикрывает фланг",rift:"Воронка стягивает всю стаю"};gf=(i,t)=>({x:i.x+Math.sin(t*2.354)*1.45,z:i.z+Math.cos(t*2.354)*1.45,h:1.69+.23*Math.sin(t*4.524)+i.h}),Ym={bite:.442,saw:1.45,flame:.187,laser:.28,frost:.684,beam:.127,cannon:1.467,harpoon:1.46,arc:1.138,bile:2.34,hive:1.392,mortar:2.45,watch:.411,rift:2.845}});function Ri(i,t,e){let n=i.s;return!n.range||!Array.isArray(t)||!t.every(s=>xe.includes(s))||!xe.includes(e)?!1:(n.forms=[...new Set(["rifle",...t])],n.player.form=n.forms.includes(e)?e:"rifle",n.level=n.forms.length,i.stats=nh(n),vf(i,n.range.lane),!0)}function e0(i,t=null){return i.s.range={lane:0},t&&xe.includes(t)?Ri(i,[t],t):Ri(i,["laser","flame"],"flame")}function xf(i,t,e=!1){let n=i.s;if(!n.range||!xe.includes(t)||e&&t==="rifle")return!1;if(e){let s=n.forms.filter(r=>r!==t);return Ri(i,s,n.player.form===t?s.at(-1):n.player.form)}return Ri(i,[...n.forms,t],t)}function vf(i,t){let e=i.s,n=e.player;return e.range?(t=(t+zs.length)%zs.length,e.range={lane:t,total:0,history:new Float32Array(120),frame:0,damage:0,last:0,dps:0},e.loot=[],e.shots=[],e.allies=[],e.foes=[],e.corpses=[],e.strikes=[],e.zones=[],e.score=e.kills=e.combo=e.comboTime=e.bosses=e.peak=e.spawned=0,e.total=8,e.spawnCD=0,e.phase="fight",e.offering=null,e.source="",e.organ=null,e.front.air=null,Object.assign(n,{x:0,z:0,a:Math.PI,dir:Math.PI,h:0,vy:0,hp:n.maxHp,invul:0,flash:0,motion:0,dead:!1,cd:0,jumpCD:0,focus:0,trigger:!1,target:-1,clocks:{},shots:0,biting:0,volley:null,recoil:0,pitch:0}),n0(i),i.fx.length=0,!0):!1}function n0(i){let t=i.s,e=t.range.lane;if(t.spawned=0,e===0)for(let[n,s,r]of Dy){let o=i.spawn(n);Object.assign(o,{x:s+t.player.x,z:r+t.player.z,a:0,cd:1e6,age:1,still:!0,speed:0,hp:7e3,maxHp:7e3,chargeCD:1e6})}else if(e===1)for(let n of Uy)i.spawn(n);else{let n=i.spawn(pi[e-2]);Object.assign(n,{roar:1.3,hp:n.maxHp*4,maxHp:n.maxHp*4}),!t.player.x&&!t.player.z&&Object.assign(n,{x:0,z:-9.78,a:0})}t.spawnCD=1.45,t.total=t.foes.length}function i0(i,t){let e=i.s,n=e.range,s=n.frame%n.history.length;n.last+=n.damage-n.history[s],n.history[s]=n.damage,n.damage=0,n.frame++,n.dps=Math.round(n.last*.5),(e.foes.length===0||n.lane>1&&!e.foes.some(r=>pi.includes(r.kind)))&&(e.spawnCD-=t,e.spawnCD<=0&&(e.foes=[],n0(i))),e.player.hp<e.player.maxHp&&e.player.invul<=0&&(e.player.hp=Math.min(e.player.maxHp,e.player.hp+t*4.7))}var zs,Dy,Uy,Pa=ne(()=>{On();Ia();Tn();zs=["Мишени","Стая","Царица","Звонарь","Владыка"];Dy=[["beetle",0,-2.4],["demon",-.2,-4.32],["demon",.32,-6.4],["titan",0,-9.21],["wing",-3.33,-4.37],["demon",3.11,-4.61],["beetle",-2.91,2.67],["beetle",3.56,2.9]],Uy=["skitter","beetle","wing","demon","horror","beetle","spitter","titan","skitter","demon","beetle","wing"]});function s0(){return{queen:0,herald:0,boss:0,hatch:0}}function r0(i,t){let e=i.s,n=e.player,s=t.organ,r=n.organs,o=s==="boss"?1:Math.min(3,r[s]+1),a=r[s]===o;a&&(e.score+=900,e.rerolls=Math.min(3,e.rerolls+1)),r[s]=o,r.hatch=0;let l=Ii[s].name+(a?" · +900 очков":o>1?" · Ур. "+o:"");i.open(t.grade,l,s),i.event("pulse",{x:n.x,z:n.z,r:3.84,color:Ii[s].color})}function o0(i,t,e,n){let s=t.organs;if(!s.queen||(s.hatch-=e,s.hatch>0||!t.trigger||!n||n.dead))return;s.hatch=6;let r=He(t,n),o=38+i.s.wave*4+Math.min(96,i.s.front.best*.09);for(let a=0;a<=s.queen;a++)i.projectile(t,r+(a-s.queen*.5)*.304,o,13,22,"hive",n,1.08);i.event("burst")}function a0(i,t){let e=t.organs.herald;if(!e)return;let n=3+e;i.s.shots=i.s.shots.filter(s=>s.kind!=="acid"&&s.kind!=="venom"||Ot(t,s)>n*n?!0:(i.event("spark",{x:s.x,z:s.z,h:s.h,color:7399918}),!1)),i.event("pulse",{x:t.x,z:t.z,r:n,color:Ii.herald.color})}function l0(i,t){return t.organs.boss?(t.organs.boss=0,t.invul=2,t.hp=Math.ceil(.6*t.maxHp),i.event("number",{x:t.x,z:t.z,amount:t.hp,heal:!0}),i.event("pulse",{x:t.x,z:t.z,r:5,color:Ii.boss.color}),i.notice("Второе дыхание · Сердце бьётся","evolve"),!0):!1}var Ii,sh=ne(()=>{Fe();Ii={queen:{name:"Выводок",icon:"bio",color:16760369,info:i=>"Раз в 6 с выпускает "+(i+1)+" самонаводящихся личинки."},herald:{name:"Отзвук",icon:"burst",color:5303551,info:i=>"Прыжок гасит вражеские снаряды в радиусе "+(i+3)+" м."},boss:{name:"Второе дыхание",icon:"heart",color:16729908,info:()=>"Один раз спасает от гибели и возвращает 60% здоровья."}}});function f0(i,t,e){let n=i?.score||0;return`<div id="cover"></div><div id="embers"></div>
  <div class="tools">
    ${Bn("audio",e.mute?"mute":"sound",e.mute?"Включить звук":"Выключить звук")}
    ${Bn("settings","gear","Настройки")}
    ${document.fullscreenEnabled?Bn("full","expand","На весь экран"):""}
  </div>
  <div class="home-panel${t?" with-save":""}">
    <h1>${Xm()}</h1>
    <nav>
      ${br(t?"continue":"start",t?"Продолжить":"В бой")}
      ${t?ue("new",Ut("restart")+"Новый бой","nav-link"):""}
      ${ue("range",Ut("cross")+"Полигон","nav-link")}
      ${ue("archive",Ut("dossier")+"Досье","nav-link")}
      ${ue("help",Ut("book")+"Как играть","nav-link")}
    </nav>
  </div>
  ${n?`<div class="best">${Ut("medal")}<strong>${Pi(n)}</strong><i></i>Волна ${i.wave}${i.distance?" <i></i>"+Pi(i.distance)+" м":""}</div>`:""}`}function d0(){let i=(t,e)=>`<div id="${t}" class="stick"><div class="axis"></div><div class="knob">${Ut(e)}</div></div>`;return`<div class="top-left hud">
    <div class="health">${Ut("health")}<strong id="currentHp">110</strong><small id="maxHp"> / 110</small><div class="bar"><i id="hpBar"></i></div></div>
    <div class="dna">${Ut("bio")}<div class="bar"><i id="bioBar"></i></div><span id="amount"></span></div>
    <button class="gun-status" data-action="assembly" aria-label="Симбионт. Сменить основной выстрел">${Ut("gun")}<b id="gunName"></b><b id="formCount"></b><span class="organs">${Object.keys(Ii).map(t=>`<i id="mark-${t}" hidden>${Ut(Ii[t].icon)}</i>`).join("")}</span><span id="gunLevel"></span>${Ut("next","open-gun")}</button>
  </div>
  <div class="top-mid hud">
    <button class="wave-label" data-action="map" aria-label="Карта фронта">${Ut("map")}<span><b id="wave">Волна 01</b><span id="waveInfo"></span></span></button>
    <div class="bar"><i id="waveBar"></i></div>
    <div id="position"><b id="distance">0 м</b><span id="location"></span></div>
  </div>
  <div class="top-right"><div class="points hud"><b id="pts">0</b><span>${Ut("kill")}<em id="kills">0</em></span></div>${Bn("pause","pause","Пауза")}</div>
  <div id="combo"></div><div id="bossBar" hidden><strong id="chiefName"></strong><span id="weak"></span><div class="bar"><i></i></div></div>
  <div id="alert" aria-live="polite"></div><div id="tips"></div>
  <div id="pad"><div class="zone" id="moveZone"></div><div class="zone" id="aimZone"></div>
    ${i("moveStick","move")}${i("aimStick","cross")}
    <button type="button" id="jump" aria-label="Прыжок">${Ut("jump")}<span></span></button>
  </div>`}function _f(i){let t=(n,s,r)=>`<div class="setting"><b>${n}</b><div class="segments">${r.map(([o,a])=>ue("set/"+s+"/"+o,a,i[s]===o?"selected":"")).join("")}</div></div>`,e=(n,s,r=!1)=>`<div class="setting"><b>${n}</b>${ue("toggle/"+s,"<i></i>",!!i[s]!==r?"switch on":"switch",n)}</div>`;return`<article class="panel config">${u0("Параметры","Настройки")}<div class="scroll">
    ${t("Графика","quality",[["auto","Авто"],["eco","Эко"],["normal","Норма"],["high","Высокая"]])}
    ${t("Рисунок","style",[["print","Плакат"],["light","Мягкий свет"]])}
    ${t("Камера","zoom",[["close","Ближе"],["mid","Средняя"],["far","Дальше"]])}
    ${t("Кнопки","size",[["small","Малые"],["mid","Обычные"],["large","Большие"]])}
    ${e("Автовыбор улучшений","autoPick")}${e("Звук","mute",!0)}${e("Музыка","music")}${e("Вибрация","vibrate")}${e("Тряска камеры","shake")}${e("Числа урона","numbers")}
    ${document.fullscreenEnabled?ue("full",Ut(document.fullscreenElement?"shrink":"expand")+(document.fullscreenElement?"Свернуть":"На весь экран"),"minor"):""}
    <div class="install-row" hidden>${ue("install",Ut("save")+"Установить игру","minor")}</div>
    <footer class="version"><span>Зимний фронт · 2.0.0</span><span id="offlineStatus"></span></footer>
  </div></article>`}function p0(){let i=(t,e,n)=>'<div class="hint">'+Ut(t)+"<div><b>"+e+"</b><p>"+n+"</p></div></div>";return`<article class="panel help">${u0("Приказ № 7","Путь к разлому")}
    <div class="scroll hints">
    ${i("map","Линия фронта","Вверх — к разлому. Чем дальше, тем опаснее враги и ценнее оружие. Вниз — к своим. Нажми на номер волны, чтобы открыть карту.")}
    ${i("tower","Полевые посты","Войди в голубой круг для вызова авиации и лечения. В жёлтом круге забери оружие погибших. Каждый пост срабатывает один раз.")}
    ${i("move","Движение","Веди левый стик. В окопах получаешь на 22% меньше урона.")}
    ${i("cross","Стрельба","Нажми или держи правый стик для автонаводки. Потяни его, чтобы целиться вручную.")}
    ${i("jump","Прыжок","Кнопка над левым стиком. Перепрыгивай мешки, ежи и удары по земле.")}
    ${i("gun","Слияние","Подбирай золотое оружие и встраивай новые формы. Все 16 могут работать вместе. Особые пары указаны во вкладке «Сочетания». Нажми на оружие под здоровьем, чтобы сменить основной выстрел.")}
    ${i("cross","Выбрать цель","Открой оружие и найди нужную пару в «Сочетаниях». Отметь её целью. Как только откроется нужная форма, она появится первой при следующем улучшении.")}
    ${i("bolt","Сочетания","Лазер и огнемёт прошивают стаю горящими лучами. Пушка с «Кусакой» взрывает дальние цели и лечит тебя укусом вблизи.")}
    ${i("cross","Полигон","В главном меню можно собрать любое оружие. Вверху переключай мишени, стаю или босса. После поражения можно взять на полигон все найденные в бою формы. Рекорд не изменится.")}
    ${i("fast","Автовыбор","В настройках можно включить прокачку без пауз. Приоритет у новых форм и лечения при тяжёлом ранении. Выбранный тобой основной выстрел сохраняется.")}
    ${i("bio","Биомасса","Собирай зелёные останки, даже если врага убил союзник. Полная шкала даёт ещё один выбор.")}
    ${i("health","В тылу","У шлагбаума есть медпункт, который полностью лечит раз за волну. За каждым новым постом остаётся всё меньше защитников.")}
    ${i("kill","Боссы","Первый босс ждёт в 56 метрах от старта. Дальше — каждые 80 метров и на каждой пятой волне. Если бежать прямо, босс прыгнет наперерез. После прыжка или залпа он уязвим.")}
    ${i("dna","Наследие боссов","Подбери светящееся ядро. Царица даёт рой личинок, Звонарь — защиту от снарядов при прыжке, Владыка — вторую жизнь. Эти способности остаются при смене оружия.")}
    <p class="key-guide">На компьютере — WASD, пробел и мышь. F — автоогонь, M — карта, E — оружие, Esc — пауза.</p>
    </div>
  </article>`}function m0(i){let t=Us(i.player,i.forms),e=n=>n.toLocaleString("ru-RU",{maximumFractionDigits:1});return`<article class="panel compact"><div class="eyebrow">${i.range?"ПОЛИГОН":"ВОЛНА "+ti(i.wave)} &nbsp; / &nbsp; ${c0(i.time)}</div><h2>Пауза</h2>
    <button class="pause-stats" data-action="assembly">${Ut("gun")}${Ra(i.player.form,i.forms)} · ${i.forms.length}/${xe.length} ${Ut("next")}</button>
    <div class="combat-data"><span>Урон <b>${e(t.damage)}</b></span><span>Темп <b>${e(t.rate)}/с</b></span><span>Радиус <b>${e(t.range)} м</b></span></div>
    ${br("resume","Продолжить")}
    <div class="compact-links">${i.range?ue("lane",Ut("cross")+zs[i.range.lane],"minor"):ue("map",Ut("map")+"Карта","minor")}${ue("settings",Ut("gear")+"Настройки","minor")}${ue("help",Ut("book")+"Как играть","minor")}</div>
    ${ue("home",i.range?Ut("back")+"Выйти с полигона":Ut("save")+"Сохранить и выйти","minor")}
  </article>`}function g0(){return`<article class="panel compact"><h2>Новый бой?</h2><p>Текущая попытка завершится. Рекорд и досье сохранятся.</p>${br("start","В бой")}${ue("back","Отмена","minor")}</article>`}function x0(i,t,e){let n=(s,r)=>"<div><strong>"+r+"</strong><small>"+s+"</small></div>";return`<article class="panel compact over">
    <div class="eyebrow">${e?"Новый рекорд":"Рекорд · "+Pi(t)}</div><h2>Рубеж пал</h2>
    <div class="score-total">${Pi(i.score)} <span>очков</span></div>
    <div class="stats">${n("Волна",i.wave)}${n("Убито",i.kills)}${n("Время",c0(i.time))}${n("Рубеж",Pi(i.front.best)+" м")}</div>
    <div class="after-action">Постов ${i.front.posts} &nbsp; / &nbsp; Боссов ${i.bosses} &nbsp; / &nbsp; Серия ×${i.peak}</div>
    ${br("start","Ещё бой","restart")}<div class="compact-links">${i.forms.length>1?ue("retryBuild",Ut("gun")+"На полигон · "+i.forms.length+"/"+xe.length,"minor"):""}${ue("home","В меню","minor")}</div>
  </article>`}function Ny(i){let t=i%5*360,e=Math.floor(i/5)*160,n=window.LOCAL_ASSETS?.["img/pairs.webp"]||"img/pairs.webp";return'<svg class="hybrid-art" viewBox="0 0 360 160" aria-hidden="true"><svg width="360" height="160" viewBox="'+t+" "+e+' 360 160" overflow="hidden"><image width="1800" height="800" href="'+n+'"/></svg></svg>'}function rh(i){let t=i.offering.map((s,r)=>{let o=Gt[s.key],a=kn[s.key],l=s.goal?"Цель":s.form?"Слияние":Lm[s.grade],c=s.form?'<img draggable="false" alt="" src="'+(window.LOCAL_ASSETS?.["img/"+s.key+".webp"]||"img/"+s.key+".webp")+'">':Ut(a.icon),h=s.form?o.info:"+"+String(s.bonus).replace(".",",")+a.unit+" "+a.stat,u=s.form?"Урон "+o.damage+" · "+o.range.toLocaleString("ru-RU")+" м":"Усиление",f=!1;if(s.form){let g=s.goal&&Ci[i.prefer],p=(g&&(i.forms.includes(g.a)||i.forms.includes(g.b))?g:null)||xr(s.key,[i.player.form])||xr(s.key,i.forms),d=xe.every(w=>i.forms.includes(w)||w===s.key);(d||p)&&(f=!0,l=d?"Полный симбиоз":p.name,c=Ny(d?24:p.id),h=d?"Все 16 форм работают вместе. Основной ствол можно менять прямо в бою.":p.info,u=d?"16 из 16":"+ "+Gt[p.a===s.key?p.b:p.a].name)}let m=`<span class="card-label">${Ut(s.goal?"cross":s.form?"dna":"star")}${l}<em>№ ${ti(r+1)}</em></span>
    <span class="graphic"><span class="sunburst"></span>${c}</span><span class="card-text"><strong>${s.form?o.name:a.name}</strong><span>${h}</span></span>
    <span class="card-foot">${u}${Ut("next")}</span>`;return ue("pick/"+r,m,"choice "+(s.form?"evolution":"modification")+(s.goal?" chosen":"")+(f?" paired":"")).replace("<button",'<button style="--accent:'+(s.form?o.color:Pm[s.grade])+'"')}).join(""),e=i.organ&&Ii[i.organ],n=e?`<div class="eyebrow">${e.info(i.player.organs[i.organ])}</div><h2>${i.source}</h2>`:`<div class="eyebrow">${i.source} &nbsp; / &nbsp; Ур. ${ti(i.level+1)}</div><h2>${i.offering.some(s=>s.form)?"Что присоединить?":"Что усилить?"}</h2>`;return`<article class="upgrade"><div class="upgrade-head${e?" gifted":""}">${n}</div><div class="choices">${t}</div>
    <div class="options"><span>${Ut("gun")}${Gt[i.player.form].short||Gt[i.player.form].name} · ${i.forms.length}/${xe.length}</span>${i.rerolls?ue("roll",Ut("restart")+"Обновить · "+i.rerolls,"minor"):"<span>Замена использована</span>"}</div>
  </article>`}function yf(i){return Ci.map(e=>({...e,count:Number(i.forms.includes(e.a))+Number(i.forms.includes(e.b))})).sort((e,n)=>n.count-e.count)}function Fy(i,t,e){let n=t.id===e.id,s=r=>'<i class="'+(i.forms.includes(r)?"known":"")+'">'+Gt[r].name+"</i>";return ue("links/"+t.id,"<b>"+t.name+(i.prefer===t.id?Ut("cross"):t.count===2?Ut("star"):"")+"</b><em>"+s(t.a)+" + "+s(t.b)+"</em><small>"+t.info+"</small>","recipe"+(t.count===2?" linked":"")+(n?" fitted":"")).replace("<button",'<button aria-pressed="'+n+'"')}function zy(i,t,e){if(e)return t?"Нажми «Испытать», чтобы стрелять этой парой.":"Нажми на форму для смены ствола. Кнопки + и − меняют состав.";if(t){let n=Ma(i,t);if(!n)return"Обе формы уже в оружии. Звезда отмечает активные сочетания.";let s=Gt[n].wave,r=i.prefer===t.id,o=s>kc(i)?"Волна "+s+" или "+ua[s-1]+" м":"В следующем выборе";return'<div class="pin-row">'+ue("pin/"+t.id,Ut("cross")+(r?"Отменить цель":"Выбрать цель"),r?"pin active":"pin")+"<span><b>"+Gt[n].name+"</b><br>"+o+"</span></div>"}return Ma(i)?ue("links/"+i.prefer,Ut("cross")+"Цель · "+Ci[i.prefer].name+Ut("next"),"show-goal"):i.forms.length===1?"Собирай оружие. Наметь цель во вкладке «Сочетания».":"Все свойства действуют вместе. Нажми на форму, чтобы сменить основной выстрел."}function v0(i,t=null){let e=i.player,n=i.forms.length,s=n+"/"+xe.length,r=!!i.range,o=(r?xe:i.forms.slice().reverse()).map(f=>{let m="img/"+f+".webp",g=window.LOCAL_ASSETS?.[m]||m,x=i.forms.includes(f),p=ue("core/"+f,`<img src="${g}" alt="" draggable="false"><span><b>${Gt[f].name}</b><small>${Zm[f]}</small></span>${Ut(f===e.form?"star":"next")}`,"part"+(f===e.form?" fitted":"")).replace("<button",'<button aria-pressed="'+(f===e.form)+'"');if(!r)return p;let d=f==="rifle"?'<span class="fixed-base">'+Ut("gun")+"</span>":ue((x?"detach/":"attach/")+f,x?"−":"+","toggle-module",(x?"Снять ":"Добавить ")+Gt[f].name);return'<div class="module-slot'+(x?" fitted-part":"")+'">'+p+d+"</div>"}).join(""),a=Us(e,i.forms),l=yf(i),c=l.filter(f=>f.count===2).length,h=t?l.map(f=>Fy(i,f,t)).join(""):o,u=f=>f.toLocaleString("ru-RU",{maximumFractionDigits:1});return`<article class="workshop${r?" practice":""}">
    <div class="bench-head">${h0()}<b>${t?"Образец":r?"Полигон":"Симбионт"}</b><span>${Ut("dna")}${t?c+"/"+l.length:s}</span></div>
    <div class="assembly-preview" id="benchDrag" aria-label="Модель оружия. Проведи пальцем, чтобы повернуть"></div>
    <div class="loadout">
      <h2>${t?t.name:Ra(e.form,i.forms)}</h2>
      <div class="spec">${t?r?"Пробная сборка":t.count===2?"Уже действует":t.count?"Собрана 1 из 2 форм":"Нужно собрать обе формы":"Урон "+u(a.damage)+" · "+u(a.rate)+"/с · "+u(a.range)+"&nbsp;м"}</div>
      ${br(r?"testGun":"resume",r?"Испытать":"К бою")}
    </div>
    <section class="build-list">
      <div class="segments tabs">${ue("loadout",r?"Сборка":"Моё оружие",t?"":"selected")}${ue("links","Сочетания",t?"selected":"")}</div>
      ${r&&!t?'<div class="range-tools">'+ue("all","Все 16 форм")+ue("strip","Сбросить")+"</div>":""}
      <div class="assembly-hint">${zy(i,t,r)}</div>
      <div class="scroll" id="components">${h}</div>
    </section>
  </article>`}function _0(i,t){let e=Mr.indexOf(i),n=Gt[i],s=en[i],r=n?"Арсенал":s?"Бестиарий":"Боец",o=n?n.name:s?s.name:"Стрелок",a=n?"Урон "+n.damage+" · "+n.rate.toLocaleString("ru-RU")+" выстр./с · "+n.range.toLocaleString("ru-RU")+" м":s?"Базовое здоровье "+s.hp+" · Урон "+s.damage:"Красная армия · 1944 год",l=n?n.info:s?ky[i]:"Красноармеец Громов нашёл в окопе автомат. Когда он потянулся к затвору, на ствольной коробке открылся глаз. С тех пор они сражаются вместе.",c=(h,u,f)=>ue("jumpTo/"+h,u,f?"selected":"");return`<div id="dragModel"></div><div class="archive-head">${Bn("home","back","В меню")}
    <div class="segments">${c("hero","Боец",i==="hero")}${c("rifle","Арсенал",n)}${c("beetle","Бестиарий",s)}</div></div>
    <div class="archive-info"><div class="eyebrow">${r} &nbsp; / &nbsp; ${ti(e+1)} – ${ti(Mr.length)}</div>
    <h2>${o}</h2><p>${l}</p><div class="data">${a}</div>
    ${n?'<div class="found">'+Ut(t.includes(i)?"star":"eye")+(t.includes(i)?"Испытано в бою":"Волна "+n.wave+(n.wave>1?" или рубеж "+ua[n.wave-1]+" м":""))+"</div>":""}
    <div class="pager">${Bn("previous","prev","Предыдущая модель")}${n?ue("range/"+i,"Испытать","minor"):""}${Bn("next","next","Следующая модель")}</div></div>
    <div class="drag-note${n?" weapon-note":""}">${Ut("rotate")}Вращай · Коснись для атаки</div>`}var oe,Pi,ti,c0,ue,Bn,br,h0,u0,Mr,ky,oh=ne(()=>{eh();Pa();Tn();sh();po();Ia();On();oe=i=>document.getElementById(i),Pi=i=>Math.floor(i).toLocaleString("ru-RU"),ti=i=>String(i).padStart(2,"0"),c0=i=>ti(Math.floor(i/60))+":"+ti(Math.floor(i%60)),ue=(i,t,e="",n="")=>'<button type="button" data-action="'+i+'" class="'+e+'"'+(n?' aria-label="'+n+'" title="'+n+'"':"")+">"+t+"</button>",Bn=(i,t,e)=>ue(i,Ut(t),"square",e),br=(i,t,e="play")=>ue(i,Ut(e)+"<span>"+t+"</span>","primary"),h0=()=>Bn("back","close","Закрыть"),u0=(i,t)=>'<header class="head"><div><div class="eyebrow">'+i+"</div><h2>"+t+"</h2></div>"+h0()+"</header>";Mr=["hero",...xe,...Object.keys(en)],ky={beetle:"Идёт по земле и режет жвалами. Двигайся вбок, когда он разводит челюсти.",skitter:"Меньше и быстрее жнеца. Прорывается в тыл и атакует стаей.",wing:"Перелетает через заграждения и атакует даже самолёты. Уклоняйся от фиолетовых сгустков.",demon:"Рывком сокращает дистанцию. Отойди до удара когтями.",spitter:"Извергает едкую кислоту с дальней дистанции. Смотри за зелёными снарядами.",horror:"Парит над землёй. Поднимает щупальца перед ударом по площади.",titan:"Тяжёлый демон. Бьёт по земле обеими лапами. Перепрыгни удар или покинь круг.",queen:"Выпускает бегунов и плюётся веером. Когда раскрывает надкрылья, попадай в светлую кладку — урон выше на 75%.",herald:"Удар звона проходит по линии из пяти кругов. Беги поперёк или прыгай, затем стреляй в открытый глаз.",boss:"Выходит из разлома на каждой пятой волне. Бьёт по площади и выпускает кольцо снарядов."}});function M0(i){let t=i.front,e=i.player,n=Bc(i),s=i.foes.find(u=>he(u.kind)),r=s?s.kind:pi[t.gate%pi.length],o=s?Mf(e,s):Math.max(0,Math.ceil(io(t.gate)+e.z)),a=(u,f,m,g)=>'<div class="dispatch">'+Ut(u)+"<div><b>"+f+"</b><em>"+m+" м</em><small>"+g+"</small></div></div>",l=n.kind==="medic",c=l?"Полное лечение":n.kind==="radio"?"Выживших "+As(i,n.i)+" · Вызов авиации":"Связи нет · Забрать оружие",h=s?"В бою · Уязвим после залпа":o?"Следующий рубеж":"Ждёт на рубеже";return`<article class="atlas">
    <div class="sheet"><canvas id="chart" role="img" aria-label="Линия фронта. Красная звезда — боец, треугольники — противники, синие точки — союзники"></canvas>
      <div class="map-keys">${Bn("chart/-1","prev","К блокпосту")}${Bn("chart/0","cross","К бойцу")}${Bn("chart/1","next","Вперёд")}</div>
    </div>
    <div class="report"><header><div><div class="eyebrow">Карта фронта</div><h2>${Es(e.z)}</h2></div>${Bn("back","close","Закрыть")}</header>
    <section>
      ${a(l?"health":n.kind==="radio"?"tower":"gun",n.label,Mf(e,n),c)}
      ${a("kill",en[r].name,o,h)}
      ${l?a("ground","Передовая",Math.max(0,Math.round(e.z)),"Выше по карте · К разлому"):a("health","Медпункт",Mf(e,Ke),t.medWave===i.wave?"Закрыт до следующей волны":"Внизу карты · У шлагбаума")}
    </section>
    <div class="logbook"><span>Рубеж <b>${Pi(t.best)} м</b></span><span>Посты <b>${t.posts}</b></span><span>Боссы <b>${i.bosses}</b></span></div>
    ${br("resume","К бою")}
    </div></article>`}function ah(i,t=0){let e=document.getElementById("chart");if(!e)return;let n=e.clientWidth,s=e.clientHeight;if(!n||!s)return;let r=Math.min(2,Math.max(1.38,window.devicePixelRatio||1));e.width=Math.floor(n*r),e.height=Math.floor(s*r);let o=e.getContext("2d",{alpha:!1});o.scale(r,r);let a=i.player,l=i.front,c=Math.min(n/98,s/112),h=Yt(Math.min(n/29,s/24),11,20),u=Math.min(45.4+8-s*.5/c,a.z-9),f=Math.min(-l.best-51,-io(l.gate)-18),m=u<45.4+8-s*.5/c-1?-Math.ceil((45.4+8-s*.5/c-u)/60):0,g=Math.max(0,Math.ceil((u-f)/60));t=Yt(t,m,g);let x=Math.max(f,Math.min(45.4+8-s*.5/c,u-t*60)),p=n*.5,d=k=>p+c*k,w=k=>s*.5+(k-x)*c,T=x-s*.5/c,_=x+s*.5/c,S=document.querySelectorAll(".map-keys button");S[0].disabled=t<=m,S[1].disabled=t===0,S[2].disabled=t>=g;let v=(k,N,$=1,J=null)=>{o.beginPath();for(let[nt,ft]of k)o.lineTo(nt,ft);J&&(o.closePath(),o.fillStyle=J,o.fill()),N&&(o.strokeStyle=N,o.lineWidth=$,o.stroke())},M=(k,N,$,J,nt=1,ft="left",wt=!1,Qt="Mono")=>{o.font=(Qt==="Os"?"700 ":"600 ")+Math.round(h*nt)+"px "+Qt+",sans-serif",o.textAlign=ft,o.textBaseline="middle";let $t=o.measureText(k).width;if(wt){let Z=ft==="left"?N:ft==="right"?N-$t:N-$t*.5;o.fillStyle=wt===!0?Vn:wt,o.fillRect(Z-4,$-h*.74*nt,$t+8,h*1.48*nt)}o.fillStyle=J,o.fillText(k,N,$+.4)},A=(k,N,$,J,nt,ft=1)=>{o.beginPath(),o.arc(k,N,$,0,Ct),J&&(o.fillStyle=J,o.fill()),nt&&(o.lineWidth=ft,o.strokeStyle=nt,o.stroke())},y=Fn(36151);o.fillStyle=Vn,o.fillRect(0,0,n,s),o.fillStyle="#99825420",o.fillRect(0,0,d(-30.5),s),o.fillRect(d(30.5),0,n,s);for(let k of[-1,1])for(let N=0;N<5;N++){let $=[];for(let J=0;J<=s+8;J+=6){let nt=J-x*c,ft=d(k*(34+N*5+Math.sin(.03*nt+k)*3.5+Math.cos(.059*nt)*1.5+Math.sin(.017*nt+N)*1.3));$.push([ft,J])}v($,"#9173463a",.86)}for(let k=-Math.ceil(n/c/20)*10;k<n/c/2;k+=10)v([[d(k),0],[d(k),s]],"#41626b33",.86);for(let k=Math.floor(T/10)*10;k<_+1;k+=10)v([[0,w(k)],[n,w(k)]],"#41626b38",.86),k%20===0&&w(k)>48&&w(k)<s-16&&M(k>0?"−"+k:String(-k),n-9,w(k)-h*.57,"#635641b5",.78,"right");let b=Ne(_),R=Ne(T),P=[];for(let k=T-1;k<=Math.min(45.4,_+2);k+=1.1)P.push([d(Ji(k)),w(k)]);v(P,"#64513192",c*2.61),v(P,"#f6e7c2",c*1.68),w(-45)>-c*11&&w(-45)<s+c*11&&(v([[d(-30.5),w(un(-30.5))],[d(30.5),w(un(30.5))]],gi,c*1.36),o.setLineDash([c*2,c*2]),v([[d(-30.5),w(un(-30.5))],[d(30.5),w(un(30.5))]],Vn,c*.8),o.setLineDash([]));for(let k=b;k<=R;k++){let N=fn(k);for(let[rt,pt,_t]of N.craters)A(d(rt),w(pt),_t*c*.76,"#503a2834","#66402449");for(let rt of N.segments){let pt=d(rt.x),_t=w(rt.z),te=[[pt,_t],[pt+rt.dx*rt.len*c,_t+rt.dz*rt.len*c]];v(te,La,c*1.81),v(te,Vn,c*.72)}for(let rt of N.obstacles){let pt=rt.r*c;o.save(),o.translate(d(rt.x),w(rt.z)),o.rotate(-rt.yaw),rt.kind==="sacks"?v([[-pt,0],[pt,0]],gi,c*.92):rt.kind==="hedgehog"||rt.kind==="rib"?(v([[-pt,-pt],[pt,pt]],La,1.36),v([[pt,-pt],[-pt,pt]],La,1.36)):rt.kind==="pine"||rt.kind==="birch"?A(0,0,pt*3,"#67805960","#49645194"):rt.kind==="bunker"?A(0,0,pt,gi,Vn,1.2):(o.fillStyle=rt.kind==="wreck"?"#704736":rt.kind==="spine"?"#992b1a":gi,o.fillRect(-pt*.67,-pt,pt*1.34,pt*2)),o.restore()}if(!N.post)continue;let $=N.post,J=d($.x),nt=w($.z),ft=Math.sign($.x),wt=Nn(i,k).used,Qt=As(i,k),$t=wt?"#83755f":Qt?y0:La;A(J,nt,h*.627,Vn,$t,1.63),o.fillStyle=$t,o.fillRect(J-h*.31,nt-h*.31,h*.62,h*.62);let Z=d(ft*16);v([[J,nt],[Z-ft*3,nt+h*.28]],$t,1.52);let K="Пост "+$.number+(wt?" ✓":Qt?"":" ×");nt>0&&nt<s&&M(K,Z,Yt(nt+h*.28,h*1.29,s-h*1.23),wt?$t:Vn,.99,ft<0?"right":"left",wt?Vn:$t,"Os")}if(w(45.4)<s+5){let k=w(45.4);v([[d(-30.5),k],[d(30.5),k]],gi,c*1.85),o.setLineDash([c*2,c*2]),v([[d(-30.5),k],[d(30.5),k]],Vn,c*1.84),o.setLineDash([]),M("БЛОКПОСТ",d(-7),k-h,gi,.91,"right",!0,"Os");let N=d(Ke.x),$=w(Ke.z);v([[N-h*.44,$],[N+h*.44,$]],rs,h*.37),v([[N,$-h*.44],[N,$+h*.44]],rs,h*.37)}for(let k=Math.max(0,Math.floor((-_-56)/80));k<=(-T-56)/80;k++){let N=w(-io(k));o.setLineDash([6,5]),v([[0,N],[n,N]],k<l.gate?La:rs,1.42),o.setLineDash([]),k>=l.gate&&M(en[pi[k%pi.length]].name.toUpperCase(),d(6.4),Yt(N,h*1.36,s-h*1.41),Vn,.88,"left",rs,"Os")}for(let k of i.allies)!k.dead&&k.kind!=="plane"&&A(d(k.x),w(k.z),k.kind==="tank"?h*.353:h*.206,y0,Vn,.736);for(let k of i.foes){let N=d(k.x),$=w(k.z),J=h*(he(k.kind)?.81:.328);v([[N-J,$-J*.81],[N+J,$-J*.81],[N,$+J]],Vn,1,rs)}let D=d(a.x),F=w(a.z),H=h*1.03;A(D,F,H*1.23,Vn,rs,1.6);let X=[];for(let k=0;k<10;k++){let N=k*Ct/10,$=k%2===0?H:H*.442;X.push([D+$*Math.sin(N),F-$*Math.cos(N)])}v(X,rs,.91,rs),o.fillStyle="#5739142a";for(let k=0;k<4903;k++)o.fillRect(n*y(),s*y(),y()*2.1,y());return o.fillStyle="#5c463312",o.fillRect(0,s*.5-2,n,6),o.fillStyle="#fffde02f",o.fillRect(0,s*.5+3,n,2),o.strokeStyle=gi,o.lineWidth=1.5,o.strokeRect(4,4,n-8,s-8),M("С",h*1.89,h*1.63,gi,1,"center"),v([[h*1.89,h*2.18],[h*1.43,h*3.49],[h*1.89,h*3.16],[h*2.35,h*3.49]],gi,1.01,rs),M("10 м",14,s-23,gi,.87,"left",!0),v([[14,s-17],[14,s-13],[14+10*c,s-13],[14+10*c,s-17]],gi,1.7),t}var gi,y0,rs,La,Vn,Mf,b0=ne(()=>{eh();oh();Tn();On();Fe();gi="#182f3c",y0="#195873",rs="#b62d20",La="#755d3a",Vn="#efe2c0",Mf=(i,t)=>Math.round(Math.hypot(t.x-i.x,t.z-i.z))});function w0(i){let t=Array.isArray(i?.forms)?i.forms.filter(e=>xe.includes(e)):[];return{score:Sf(i?.score),wave:Sf(i?.wave),distance:Sf(i?.distance),forms:[...new Set(["rifle",...t])]}}function T0(i){let t=i?.player;return!S0(t)||!bf(Gt,t.form)||!(t.hp>0)||!ks(t.maxHp)||!Array.isArray(i.forms)||i.range||!["fight","rest"].includes(i.phase)||!["seed","wave","time","serial","level","total","spawned","xp","need"].every(e=>ks(i[e]))||!Object.keys(kn).every(e=>e==="fusion"||ks(t.stats?.[e])&&ks(t.levels?.[e]))||!["foes","allies","shots","loot","corpses","zones","strikes"].every(e=>Array.isArray(i[e])&&i[e].every(S0))||!i.foes.every(e=>bf(en,e.kind))||!i.allies.every(e=>["soldier","plane","tank"].includes(e.kind))||i.front?.rev===2&&(!ks(i.front.best)||!i.front.records)||i.offering&&(!Array.isArray(i.offering)||i.offering.length!==3||!i.offering.every(e=>e&&bf(e.form?Gt:kn,e.key)&&(e.form||ks(e.bonus))))||typeof i.source!="string"||/[<>&]/.test(i.source)?null:i}var ks,bf,S0,Sf,E0=ne(()=>{On();ks=Number.isFinite,bf=(i,t)=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(i,t),S0=i=>ks(i?.x)&&ks(i?.z),Sf=i=>Number.isSafeInteger(i)&&i>=0?i:0});function lh(i,t,e=!1){let n=i.front,s=i.player,r=Ne(s.z);if(e){for(let a of[-1,0]){let l=Nn(i,a);for(let c of Object.keys(l))c.startsWith("p")&&l[c]===0&&delete l[c]}if(s.z>-55){let a=i.allies.filter(l=>l.kind==="plane"&&!l.dead).length;a<1&&t(i,"plane",-26,s.z-5.6),a<2&&s.z>=-15&&t(i,"plane",34,s.z+6.9)}}let o=new Set;for(let a=i.allies.length-1;a>=0;a--){let l=i.allies[a];l.key&&(Math.abs(l.homeZ-s.z)>28||Math.abs(l.homeX-s.x)>33?(da(i,l.band)[l.key]=Math.max(0,l.hp),i.allies.splice(a,1)):o.add(l.key))}for(let a=Math.max(-1,r-1);a<=r+1;a++){let l=Nn(i,a);for(let c of fn(a).guards){if(Math.abs(c.z-s.z)>23||Math.abs(c.x-s.x)>28||o.has(c.key)||l[c.key]===0)continue;let h=t(i,c.kind,c.x,c.z);h.key=c.key,h.band=a,h.travel=c.travel,h.baseAngle=h.a=h.turret=c.dir,h.dir=c.dir,l[c.key]>0&&(h.hp=Math.min(l[c.key],h.maxHp))}}n.wakeZ=s.z,n.wakeX=s.x}function A0(i,t){if(i.front?.rev!==2){i.front=Oc(),i.front.best=Math.max(0,-i.player.z),i.allies=i.allies.filter(e=>e.kind==="plane");for(let e of i.foes)e.route=null,pn(e,e.fly);for(let e of i.loot)pn(e);pn(i.player),lh(i,t,!0)}}function Oy(i,t){let e=i.s,n=e.player,s=e.front,r=da(e,t.i);if(r.used)return;let o=As(e,t.i);r.used=!0,s.posts++,e.score+=o?750:525,e.rerolls=Math.min(3,e.rerolls+1);let a="Пост "+t.number;if(o){s.rescued++;let l=Math.min(Math.ceil(n.maxHp*.32),n.maxHp-n.hp);n.hp+=l,l>0&&i.event("number",{x:n.x,z:n.z,amount:l,heal:!0}),s.air={x:t.x,z:t.z,age:0,pass:0},i.notice(a+" · Авиация в пути","radio"),i.event("radio"),i.drop("gun",t.x,t.z+2.38,1,Math.min(3,i.grade()+1))}else s.cache++,i.notice(a+" · Связь потеряна","danger"),n.invul=Math.max(1.65,n.invul),i.open(Math.min(3,i.grade()+1),"Пост "+t.number+" · Оружие погибших")}function By(i,t){let e=i.s,n=e.front,s=n.air,r=e.player;if(!s)return;if(s.age+=t,s.age>6.4){n.air=null;return}if(s.pass>=2||s.age<.25+s.pass*2.9)return;let o=s.pass?-1:1,a=e.foes.filter(l=>!l.dead&&Ot(r,l)<26**2).sort((l,c)=>Ot(r,l)-Ot(r,c));s.from=r.x,s.line=r.z-3.6,s.pass++,i.event("plane",{dir:o});for(let l=0;l<5;l++){let c=a[l],h=c?.x??r.x+o*(l-2)*3.66,u=c?.z??r.z-(s.pass===1?5.2:2.5),f=1.06+.061*o*Yt(h-r.x,-7,7);e.strikes.push({x:h,z:u,r:2.94,life:f,span:f,source:-2})}}function C0(i,t,e){let n=i.s,s=n.player,r=n.front;(Math.abs(r.wakeZ-s.z)>2.75||Math.abs(r.wakeX-s.x)>2.75)&&lh(n,e);let o=-s.z,a=r.best,l=Ne(s.z);if(r.best=Math.max(a,o),o>a&&(n.score+=(Math.floor(o)-Math.floor(a))*12),Es(s.z)!==r.place&&(r.place&&n.time>1&&i.event("sector",{title:Es(s.z),n:l}),r.place=Es(s.z)),l>r.highWater&&(r.highWater=l,n.phase==="fight"&&!n.reinforced&&(n.reinforced=!0,n.total+=Math.min(8,3+l),n.spawnCD=Math.min(.32,n.spawnCD))),s.z>27&&r.medWave!==n.wave&&s.hp<s.maxHp&&Ot(s,Ke)<2.12**2){r.medWave=n.wave;let c=s.maxHp-s.hp;s.hp=s.maxHp,i.event("pickup",{kind:"aid"}),i.event("number",{x:s.x,z:s.z,amount:c,heal:!0}),i.notice("Медпункт · Здоровье восстановлено","radio")}if(l>0){let c=ji(l);Ot(s,c)<2.05**2&&!Nn(n,l).used&&Oy(i,c)}if(o>=io(r.gate)&&!n.foes.some(c=>he(c.kind))&&n.foes.length<42){n.phase==="rest"&&i.nextWave(n.wave+1);let c=r.gate++,h=Math.min(6,2+Math.floor(c*.75));n.total+=1+h,n.spawnCD=Math.min(.72,n.spawnCD);let u=i.spawn(pi[c%pi.length]);u.guardian=c,u.roar=1.32,n.artillery=Math.max(5,n.artillery)}By(i,t)}function R0(i,t){let e=i.s;for(let n of e.strikes)if(!(n.life>t)&&(n.source===-4&&i.blast(n.x,n.z,n.r,n.damage,!0,"mortar"),n.source===-2&&i.blast(n.x,n.z,n.r,105+e.wave*23+Math.min(160,e.front.best*.82),!1,"air"),n.source===-3&&e.foes.some(s=>s.id===n.owner&&!s.dead))){i.event("blast",{x:n.x,z:n.z,r:n.r,style:"sonic"});for(let s of[e.player,...e.allies])s.kind!=="plane"&&Ot(n,s)<(n.r+s.r*.3)**2&&i.hurt(s,n.damage)}}function I0(i,t){let e=i.s.player,n=e.z>30?-1:Math.abs(e.dz||0)>.4?Math.sign(e.dz):e.z<t.z?-1:1,s,r;for(let o=0;o<18&&(s=Yt(e.x+(i.rng()-.5)*21,-29,29),r=Math.min(44,e.z+n*(11+i.rng()*4)),!(Qi(s,r,t.r)&&Ot(e,{x:s,z:r})>84));o++);t.x=s,t.z=r,t.wind=t.charge=0,t.vault=null,t.h=t.fly||0,t.route=null,t.checkAt=null,t.steering=0,t.age=0,t.cd=.65,t.roar=Math.max(1.4,t.roar),t.chargeCD=3.1,t.hunter=!0,pn(t,t.fly),i.s.strikes=i.s.strikes.filter(o=>o.source!==t.id&&o.owner!==t.id),i.event("spawn",{x:s,z:r,giant:!1})}function P0(i,t,e){let n=i.s,s=n.player;if(!t.vault){if(t.wind>0||t.age<1.62||t.leapAfter>n.time||t.charge>0)return!1;let a=Ot(s,t);if(a<11.4**2||a<16**2&&(s.dx||0)*(s.x-t.x)+(s.dz||0)*(s.z-t.z)<2)return!1;let l={x:s.x+Yt((s.dx||0)*1.13,-7,7),z:s.z+Yt((s.dz||0)*1.13,-7,7),r:t.r,h:0};pn(l,!!t.fly);let c=t.fly?1.16:t.kind==="queen"?1.28:1.47,h=t.fly?2.47:t.kind==="queen"?2.85:3.57;t.a=Math.atan2(l.x-t.x,l.z-t.z),t.vault={x:t.x,z:t.z,u:l.x,v:l.z,t:0,span:c,r:h},t.route=null,t.motion=0,t.exposed=0,n.strikes.push({x:l.x,z:l.z,source:t.id,owner:t.id,r:h,life:c,span:c}),i.event("warning")}let r=t.vault;r.t+=e;let o=Yt((r.t/r.span-.279)/.721,0,1);if(t.x=r.x+(r.u-r.x)*o,t.z=r.z+(r.v-r.z)*o,t.h=(t.fly||0)+(t.fly?1.41:3.64)*4*o*(1-o),r.t+1e-7>=r.span){t.vault=null,t.x=r.u,t.z=r.v,t.h=t.fly||0,t.leapAfter=n.time+(t.fly?3.7:4.95),t.cd=.99,t.roar=1.27,t.exposed=1.28,t.chargeCD=1.74,t.route=null,t.recoil=.32,i.event("blast",{x:t.x,z:t.z,r:r.r,style:t.fly?"sonic":"enemy"});for(let a of[s,...n.allies])a.kind!=="plane"&&Ot(a,t)<(r.r+a.r*.26)**2&&i.hurt(a,Math.ceil(t.damage*.91))}return!0}function L0(i,t,e){if(t.wind>0||t.age<1||t.roar>0||t.vault)return;let n=t.hp/t.maxHp,s=i.s.player,r=Math.atan2(s.x-t.x,s.z-t.z);if(i.event("warning"),t.kind==="queen"){if(i.s.foes.length<=38&&t.age<24)for(let o of[-1,1]){let a=i.spawn("skitter");i.s.total++,a.x=t.x+o*1.8,a.z=t.z+.4,pn(a)}for(let o=-3;o<=3;o++)i.projectile(t,r+o*.294,t.damage*.54,5.9,13,"acid",null,.95);t.roar=n>.48?5.46:3.84,t.exposed=1.48}else if(t.kind==="herald"){let o=!t.pattern;t.pattern=o;for(let a=-2;a<=2;a++){let l=1.05+Math.abs(a)*.25,c=o?a*2.47:0,h=o?0:a*2.47;i.s.strikes.push({x:s.x+c+(s.dx||0)*.82,z:s.z+h+(s.dz||0)*.82,r:1.99,life:l,span:l,source:-3,owner:t.id,damage:t.damage})}t.roar=n>.45?5.3:3.98,t.exposed=1.58}else{for(let o=0;o<13;o++)i.projectile(t,o*Math.PI*2/13+t.age,Math.ceil(t.damage*.64),5.22,15,"acid",null,.75);t.roar=4.8,t.exposed=1.43}}var D0=ne(()=>{Tn();Fe()});function Tf(i,t,e,n){let s=t==="tank",r=t==="plane",o=s?315:r?94:85,a={...Ef(e,n,s?1.48:r?.85:.38),id:i.serial++,kind:t,hp:o,maxHp:o,cd:.4+i.serial%3*.25,homeX:e,homeZ:n,dir:e<0?1:-1,turret:Math.PI,attack:0,h:r?5:0};return i.allies.push(a),a}var hh,wf,U0,Af,Ef,Vy,ch,Cf=ne(()=>{Fe();On();Ia();Pa();po();sh();Tn();D0();hh=1/60,wf=Vc,U0=()=>Object.fromEntries(Object.keys(kn).map(i=>[i,0])),Af=()=>({x:0,z:0,trigger:!1,manual:!1,yaw:0,jump:!1}),Ef=(i,t,e)=>({x:i,z:t,r:e,h:0,vy:0,a:Math.PI,walk:0,motion:0,flash:0,recoil:0,cd:0,dead:!1});Vy=[[-2.7,.55],[9.5,-2.6],[-4.6,-12],[-17,7.7],[16.5,12],[-6,21.1],[13,-17],[26,2.9]],ch=class{constructor(t=null,e=Date.now()>>>0){var n;if(this.fx=[],this.s=t||{seed:e,front:Oc(),time:0,serial:1,phase:"fight",wave:1,waveTime:0,rest:0,total:0,spawned:0,spawnCD:0,score:0,kills:0,alliedKills:0,bosses:0,level:1,xp:0,need:13,rerolls:1,firstOfWave:!0,combo:0,comboTime:0,peak:0,forms:["rifle"],offering:null,source:"",player:{...Ef(0,0,.41),id:0,kind:"player",hp:110,maxHp:110,invul:0,dir:-2.196,a:-2.196,shots:0,form:"rifle",stats:U0(),levels:U0(),focus:0,jumpCD:0,target:-1,trigger:!1},foes:[],loot:[],allies:[],corpses:[],shots:[],zones:[],strikes:[],artillery:8,dropCounter:0},this.rng=()=>(this.s.seed=Math.imul(1664525,this.s.seed)+1013904223>>>0)/4294967296,(n=this.s.player).organs??(n.organs=s0()),this.stats=nh(this.s),t&&A0(this.s,Tf),!t){this.nextWave(1);for(let[s,r]of Vy)this.drop("gun",s,r,1,0,!0);for(let[s,r]of[[5,2.6],[-9,-9],[0,12.7],[-17,12],[22,-7]])this.drop("aid",s,r,32,0,!0);for(let s=0;s<4;s++)this.spawn()}}event(t,e={}){this.fx.length<420&&this.fx.push({t,...e})}notice(t,e="info"){this.event("notice",{text:t,k:e})}nextWave(t){let e=this.s;if(e.wave=t,e.artillery=t===1?6.4:3.8+e.wave%3,e.phase="fight",e.waveTime=0,e.rest=0,e.firstOfWave=!0,e.spawnCD=.45,e.total=Math.round((12+t*4+Math.floor(t**1.3*.7))*(1+.32*so(e.player.z))),e.spawned=0,e.reinforced=!1,e.rerolls=Math.max(1,e.rerolls),e.waveBoss=t%5===0,lh(e,Tf,!0),t>1){for(let n of e.allies)n.hp=Math.min(n.hp+n.maxHp*.28,n.maxHp);for(let n of e.loot)n.kind==="gun"&&(n.grade=Math.max(n.grade,Math.min(3,Math.floor(t/4))));t%2===0&&!e.loot.some(n=>n.kind==="gun"&&Ot(n,e.player)<202)&&this.dropNearby("gun",6+this.rng()*3,1,this.grade()),this.event("wave",{n:t,boss:t%5===0})}}grade(){return Yt(Math.floor((this.s.wave-1)/3+this.rng()*.91+Math.min(2.23,this.s.front.best/128)),0,3)}drop(t,e,n,s,r=0,o=!1){let a=this.s;if(t==="bio"&&a.loot.length>=115){let c=a.loot.find(h=>h.kind==="bio");if(c){c.value+=s,c.life=40;return}}let l={id:a.serial++,kind:t,x:e,z:n,r:.12,h:0,value:s,grade:r,life:o?-1:t==="gun"?50:36};return pn(l),a.loot.push(l),l}dropNearby(t,e,n,s){let r=this.s.player,o,a;for(let l=0;l<14;l++){let c=this.rng()*Ct;if(o=r.x+e*Math.sin(c),a=r.z+e*Math.cos(c),Math.abs(o)<wf-.8&&a<45.4-.65&&Qi(o,a,.65))break}this.drop(t,o,a,n,s)}open(t,e,n=null){let s=this.s;s.organ=n,s.source=e,s.offering=of(s,t,this.rng),s.player.trigger=!1,s.player.focus=0,s.player.volley=null,this.event("pickup",{kind:"gun"})}reroll(){let t=this.s;if(!t.offering||t.rerolls<1)return!1;let e=t.offering.map(n=>n.key);for(let n=0;n<8;n++){let s=of(t,t.offering[0].grade,this.rng);if(t.offering=s,!s.every(r=>e.includes(r.key)))break}return t.rerolls--,!0}chooseAuto(){return this.choose(Um(this.s),!0)}choose(t,e=!1){let n=this.s,s=n.offering?.[t],r=n.player;if(!s)return!1;if(s.form){e||(r.fixed=null),n.forms.includes(s.key)||n.forms.push(s.key),(!e||!r.fixed||!n.forms.includes(r.fixed))&&(r.form=s.key,r.cd=0,r.focus=0,r.shots=0);let o=Ci[n.prefer],a=o&&n.forms.includes(o.a)&&n.forms.includes(o.b);a&&(n.prefer=null,(!r.fixed||!e)&&(r.form=o.base)),this.notice((a?o.name:Ra(s.key,n.forms))+" · ×"+n.forms.length,"evolve")}else r.levels[s.key]++,r.stats[s.key]+=s.bonus,s.key==="hp"&&(r.maxHp+=s.bonus,r.hp=Math.min(r.maxHp,r.hp+s.bonus+25)),this.notice(kn[s.key].name,"evolve");return e&&n.organ&&this.notice(n.source,"evolve"),n.level++,n.offering=null,n.organ=null,n.firstOfWave=!1,r.invul=Math.max(.69,r.invul),this.stats=Us(r,n.forms),this.event("evolve",{x:r.x,z:r.z,form:r.form}),!0}collect(t){let e=this.s,n=e.player;for(let s=e.loot.length-1;s>=0;s--){let r=e.loot[s],o=r.kind==="bio",a=r.kind==="aid";if(r.life>=0&&(r.life-=t)<=0){e.loot.splice(s,1);continue}if(a&&n.hp>=n.maxHp)continue;let l=Math.sqrt(Ot(r,n)),c=r.organ?3.5:o?2.9+n.stats.pull:a?1.1:1.08;if(!(l>c)){if(o&&l>.6){let h=Math.min(1,t*(6+9/l));r.x+=(n.x-r.x)*h,r.z+=(n.z-r.z)*h;continue}if(e.loot.splice(s,1),a){let h=Math.min(n.maxHp-n.hp,r.value);n.hp+=h,this.event("pickup",{kind:"aid"}),this.event("number",{x:n.x,z:n.z,amount:Math.ceil(h),heal:!0})}else if(o)e.xp+=r.value,this.event("pickup",{kind:"bio"});else if(r.organ){r0(this,r);return}else{this.open(r.grade,"Оружие найдено");return}}}e.xp>=e.need&&(e.xp-=e.need,e.need=Math.min(15+Math.floor(e.total*(2+e.wave/6)*.95),Math.ceil(e.need*1.38+5)),this.open(this.grade(),"Биомасса собрана"))}spawn(t=null){let e=this.s,n=e.player,s=e.wave,r=e.spawned,o=this.rng,a="beetle",l=o();t?a=t:(e.waveBoss??(s%5===0&&r===2))&&r>=2&&!e.foes.some(S=>he(S.kind))?(a="boss",e.waveBoss=!1):(s>=3||n.z<-87)&&(r===6||l<.058)?a="titan":(s>=3||n.z<-54)&&l<.16?a="horror":(s>=2||n.z<-22)&&l<.28?a="spitter":r===5||r===e.total-1||s>=2&&l<.44?a="demon":r===3||l<.61&&r>4?a="wing":r>2&&l<.77&&(a="skitter");let c=en[a],h=c.fly||0,u=so(n.z),f=s-1+Math.max(0,(-n.z-19)/73),m=he(a),g=!m&&(s>=4||u>.63)&&o()<Math.min(.29,s*.012+Math.max(0,u)*.053),x=g?1.24:.92+o()*.16,p,d;if(!t&&s===1&&r<4&&Math.abs(n.z)<5)[p,d]=[[-2.8,-4.4],[4,2.65],[3.1,-6],[-7.2,-4.8]][r];else{let S=!m&&r%7===6&&e.allies.find(v=>v.kind!=="plane"&&v.z<n.z&&Ot(v,n)<164)||n;for(let v=0;v<25;v++){let M=m?.56:n.z>14?1.13:o()<.73?1.42:2.93,A=Math.PI+(o()*2-1)*M,y=(m?9.56:8.74)+o()*5;if(p=Yt(S.x+y*Math.sin(A),-wf,wf),d=Math.min(45.4,S.z+y*Math.cos(A)),Ge(p-n.x,d-n.z)>74&&Qi(p,d,c.r*x+.12))break}}let w=(1.08+.19*f+.0245*f*f)*(1+u*.19)*(m?1.22:1),T=Math.ceil(c.hp*w*(g?1.85:1)),_={...Ef(p,d,c.r*x),kind:a,id:e.serial++,elite:g,size:x,hp:T,maxHp:T,speed:c.speed*(1+Math.min(.84,f*.057+.11*u))*(g?1.13:1),damage:Math.round(c.damage*(1+f*.094+.15*u+Math.max(0,f-6)*.045+Math.max(0,f-18)**2*.00114)*(g?1.35:1)),hunter:!(r===3||r%5===2||r%5===4||r%7===6),fly:h,h,cd:.4+o()*.7,walk:o()*6,wind:0,stun:0,burn:0,ember:0,age:0,a:Zn(n.x-p,n.z-d),victim:0,charge:0,chargeCD:m?4:7+o()*5,roar:0};return pn(_,!!h),e.foes.push(_),e.spawned++,this.event("spawn",{x:_.x,z:_.z,giant:m}),m&&(this.notice(c.name,"danger"),this.event("chief",{title:c.name,kind:a,x:p,z:d})),_}damage(t,e,n=!1,s=!1,r=!0){if(t.dead)return;let o=this.s,a=o.player;if(e=Math.max(1,Math.round(e*(n&&t.exposed>0?1.75:1)*(t.corrosion>0?1.232:1))),o.range&&n){let u=Math.min(e,t.hp);o.range.damage+=u,o.range.total+=u}if(t.hp-=e,t.flash=.105,n&&this.event("number",{id:t.id,x:t.x,z:t.z,h:t.h,amount:e,crit:s}),t.hp>0)return;t.dead=!0;let l=he(t.kind),c=t.kind==="titan"||t.kind==="horror",h=l?16:t.elite?6:c?4:t.kind==="demon"?2:1;if(this.event("kill",{x:t.x,z:t.z,h:t.h,kind:t.kind,size:t.r,color:en[t.kind].color}),n?(o.kills++,o.combo=o.comboTime>0?o.combo+1:1,o.comboTime=2.6,o.peak=Math.max(o.combo,o.peak),o.score+=h*(100+o.wave*5+Math.min(10,o.combo-1)*10),a.hp=Math.min(a.maxHp,a.hp+a.stats.heal)):(o.alliedKills++,o.score+=h*20),o.corpses.push({x:t.x,z:t.z,a:t.a,kind:t.kind,size:t.size,life:9}),o.corpses.length>18&&o.corpses.shift(),o.range){o.strikes=o.strikes.filter(u=>u.owner!==t.id);return}if(l&&(o.bosses++,t.guardian!=null&&o.front.cleared++,a.hp=Math.min(a.maxHp,a.hp+Math.ceil(a.maxHp*.17)),o.score+=1750,o.rerolls=Math.min(3,o.rerolls+1),this.notice(en[t.kind].name+" повержен"+(t.kind==="queen"?"а":""),"evolve"),o.strikes=o.strikes.filter(u=>u.owner!==t.id)),this.drop("bio",t.x,t.z,(l?6:h)+Math.floor((o.wave-1)/6),this.grade()),o.dropCounter++,l||o.dropCounter>=o.total+3){let u=this.drop("gun",t.x+.22,t.z-.28,1,l?3:this.grade());l&&(u.organ=t.kind),o.dropCounter=0}else this.rng()<(a.hp<a.maxHp*.4?.085:.03)&&this.drop("aid",t.x-.28,t.z,20+Math.min(20,o.wave*2));n&&r&&a.stats.splash>0&&this.blast(t.x,t.z,2.65,t.maxHp*a.stats.splash*.01,!0,"spore",!1)}hurt(t,e,n=!1){if(t.dead)return;let s=this.s,r=s.player;if(t===r){if(r.invul>0||r.h>.53&&!n)return;r.invul=.52,e=Math.max(1,Math.round(e*(1-Math.min(.72,r.stats.shell*.01))*(Ai(r.x,r.z)<1?.78:1))),this.event("hurt",{amount:e})}if(t.hp-=e,t.flash=.18,t.hp>0)return;if(t===r&&s.range){r.hp=r.maxHp,r.invul=2,this.notice("Полигон · Здоровье восстановлено","radio");return}if(t===r&&l0(this,r))return;if(t.dead=!0,t.hp=0,t===r){s.phase="dead",this.event("end");return}t.key&&(da(s,t.band)[t.key]=0);let o=t.kind==="soldier";this.event("kill",{x:t.x,z:t.z,h:t.h,kind:t.kind,size:t.r,color:o?11217698:16751930}),s.corpses.push({x:t.x,z:t.z,a:t.a,kind:t.kind,size:1,key:t.key,life:24}),o&&this.rng()<.074?this.drop("gun",t.x,t.z,1,this.grade()):this.drop("bio",t.x,t.z,2,this.grade())}blast(t,e,n,s,r,o="blast",a=!0){this.event("blast",{x:t,z:e,r:n,style:o});let l=this.s,c=l.player;for(let h of this.s.foes){let u=Math.sqrt(Ge(h.x-t,h.z-e));h.dead||u>=n+h.r||(r&&(o==="mortar"&&ce(l,"frost")&&ih(this,h),o==="cannon"&&(ce(l,"arc")&&(h.stun=Math.max(h.stun,.332)),ce(l,"bite")&&!(c.clocks.fang>l.time)&&(vr(c,1),c.clocks.fang=l.time+.69,this.event("spark",{x:h.x,z:h.z,h:h.h+.647,color:13893469})))),this.damage(h,s*(1-.4*Math.min(1,u/n)),r,!1,a))}}nearest(t,e,n=null,s=!1){let r=e*e,o=null;for(let a of this.s.foes){if(a.dead||n?.includes(a))continue;let l=Ot(t,a);l<r&&(s||Cs(t,a,t.kind==="tank"?1.69:t.kind==="plane"?1:1.24))&&(r=l,o=a)}return o}ray(t,e,n,s,r,o,a,l,c,h,u=!1,f=!1){let m=Math.sin(t),g=Math.cos(t),x=h,p=s,d=[];for(let v of this.s.foes){if(v.dead)continue;let M=v.x-e,A=v.z-n,y=m*M+g*A;y<-.05||y>s+v.r||Math.abs(g*M-m*A)>v.r+r||d.push({e:v,d:y})}d.sort((v,M)=>v.d-M.d);let w=d[0]?.e,T=w?Math.max(.08,d[0].d):s,_=w?w.h+w.r*1.15:h,S=xa(e,n,h,m,g,T,_);if(S<T-.06)d.length=0,p=S,this.event("spark",{x:e+m*p,z:n+g*p,h,color:16763254});else if(o>1&&T<s){p=xa(e,n,h,m,g,s,Math.max(_,h));for(let v=1;v<d.length;v++)if(d[v].d>p){d.length=v;break}p=Math.max(p,T)}for(let v=0;v<Math.min(d.length,o);v++){let{e:M,d:A}=d[v];x=M.h+M.r*1.15,v===o-1&&(p=A),c==="frost"&&ih(this,M),f&&ce(this.s,"arc")&&(M.stun=Math.max(M.stun,.148)),(c==="laser"||c==="beam")&&ce(this.s,"flame")&&(M.burn=2.5,M.firePower=Math.max(M.firePower||0,a*.47)),this.damage(M,a,l,u)}return this.event("ray",{x:e,z:n,h,x2:e+m*p,z2:n+g*p,h2:x,style:c,hit:d.length>0,a:t}),d[0]?.e}projectile(t,e,n,s,r,o,a=null,l=1.1,c=!1){let h=Math.sin(e),u=Math.cos(e),f=a?Math.sqrt(Ot(t,a)):r,m=xa(t.x,t.z,t.h+l,h,u,r,a?a.h+a.r:1);this.s.shots.push({cap:m,fork:c,x:t.x,z:t.z,h:t.h+l,dx:h,dz:u,a:e,kind:o,endH:a?a.h+a.r:1,startH:t.h+l,target:a?.id??-1,dist:f,travel:0,speed:s,range:r,damage:n,life:r/s+1})}fire(t){Jm(this,t)}setBase(t,e=!1){let n=this.s,s=n.player;return n.phase==="dead"||n.offering||!n.forms.includes(t)||!Gt[t]?!1:(e&&(s.fixed=t),s.form!==t&&(s.form=t,s.focus=0,s.volley=null,this.stats=Us(s,n.forms)),!0)}avoidTanks(t){for(let e of this.s.allies){if(e.kind!=="tank"||e.dead||Ot(e,t)>18)continue;let n=t.x-e.x,s=t.z-e.z,r=Math.sin(e.a),o=Math.cos(e.a),a=Yt(r*n+o*s,-.88,.88),l=n-r*a,c=s-o*a,h=Math.sqrt(Ge(l,c)),u=t.r+1.38;h<u&&(t.x+=l*(u-h)/(h||1),t.z+=(h?c/h:1)*(u-h))}}updatePlayer(t,e){let n=this.s,s=n.player;s.cd=Math.max(-t,s.cd-t),s.recoil=Math.max(0,s.recoil-t),s.flash=Math.max(0,s.flash-t),s.invul=Math.max(0,s.invul-t),s.jumpCD=Math.max(0,s.jumpCD-t),e.jump&&s.jumpCD<=0&&s.h<=0&&(s.vy=9.4,s.jumpCD=1.12,a0(this,s),this.event("jump",{x:s.x,z:s.z})),(s.vy>0||s.h>0)&&(s.vy-=24*t,s.h+=s.vy*t,s.h<=0&&(s.h=0,s.vy=0,this.event("land",{x:s.x,z:s.z})));let r=Math.hypot(e.x,e.z),o=5.25*(1+s.stats.rush*.01)*(s.h>0?1.12:1),a=o*t/Math.max(1,r);s.x+=e.x*a,s.z+=e.z*a,this.avoidTanks(s),pn(s),s.dx=e.x*a/t,s.dz=e.z*a/t,s.motion=Math.min(1,r),r>.04&&(s.dir=Zn(e.x,e.z),s.walk+=Math.min(1,r)*t*o*2.73),s.trigger=e.trigger;let l=null;if(e.trigger){if(e.manual){s.a=e.yaw;let c=this.stats.aimRange**2;for(let h of n.foes){let u=Ot(s,h);!h.dead&&u<c&&(this.stats.indirect||Cs(s,h,1.24))&&Math.abs(jn(s.a,He(s,h)))<Math.atan2(h.r+.15,Math.sqrt(u))&&(l=h,c=u)}}else l=this.nearest(s,this.stats.aimRange,null,s.form==="mortar"),!l&&this.stats.indirect&&(l=this.nearest(s,this.stats.aimRange,null,!0)),l&&(s.a=He(s,l));s.target=l?.id??-1,s.focus+=t,s.cd<=0&&this.fire(s)}else s.focus=0,s.target=-1,r>.04&&(s.a+=jn(s.a,s.dir)*Math.min(1,t*12));o0(this,s,t,l),Km(this,s,t,l),s.pitch=(s.pitch||0)+(this.aimPitch(s,l)-(s.pitch||0))*Math.min(1,t*20)}aimPitch(t,e){if(!e)return 0;let n=Lt(e.x,e.z)+e.h+e.r-Lt(t.x,t.z)-t.h-1.21;return Yt(-Math.atan2(n,Math.max(1.1,Math.sqrt(Ot(t,e)))),-.45,.276)}updateAllies(t){let e=this.s,n=e.player;for(let s of e.allies){if(s.dead)continue;let r=s.kind==="tank",o=s.kind==="plane";s.cd-=t,s.flash=Math.max(0,s.flash-t),s.recoil=Math.max(0,s.recoil-t),s.attack=Math.max(0,s.attack-t);let a=null,l=o?12:r?16:9.2;if(s.scan=(s.scan||0)-t,s.target!=null&&(a=e.foes.find(h=>h.id===s.target&&!h.dead&&Ot(h,s)<=l*l)),(s.scan<=0||!a&&s.target!=null)&&(a=this.nearest(s,l),s.target=a?.id??null,s.scan=(o?.079:.187)+.013*(s.id%4)),s.motion=0,o){if(s.h=5.9+Math.sin(s.walk)*.65,s.x+=s.dir*t*9.2,s.z+=Math.sin(s.walk*.4)*.6*t,s.a=s.dir*Math.PI/2,s.walk+=t,Math.abs(s.x)>44){if(n.z<-63&&this.rng()<.84){s.dead=!0;continue}s.x=-s.dir*43,s.z=Math.min(45.4,n.z+(this.rng()-.5)*19),s.dir===1&&this.event("plane")}}else if(r){let h=Math.sin(e.time*.29+s.homeX)*(s.travel??.82);s.a=s.baseAngle??1.57,s.x=s.homeX+Math.sin(s.a)*h,s.z=s.homeZ+Math.cos(s.a)*h,s.motion=.12,a&&(s.turret+=jn(s.turret,He(s,a))*Math.min(1,t*2.7))}else{let h=s.travel??1.16,u=s.homeX+Math.cos(e.time*.49+s.id)*h,f=s.homeZ+Math.sin(s.id+e.time*.49)*h;if(a&&Ot(s,a)<4.9&&Ge(s.x-s.homeX,s.z-s.homeZ)<8&&(u=s.x+(s.x-a.x)*2,f=s.z+(s.z-a.z)*2),Ge(u-s.x,f-s.z)>.24){let m=Yu(s,Zn(u-s.x,f-s.z),u,f),g=t*(a?1.6:2.6);s.x+=Math.sin(m)*g,s.z+=Math.cos(m)*g,this.avoidTanks(s),pn(s),s.walk+=g*3,s.motion=.73,s.dir=m}s.a=a?He(s,a):s.motion>.05?s.dir:s.baseAngle??Math.PI,s.pitch=this.aimPitch(s,a)}if(!a||s.cd>0||!Cs(s,a,o?1:r?1.68:1.23)||r&&Math.abs(jn(s.turret,He(s,a)))>.19)continue;s.recoil=.14,s.attack=.23;let c=1+.062*(e.wave-1);if(r)this.projectile(s,He(s,a),60*c,16,16,"shell",a,1.58),s.cd=4.1,this.event("tank",{x:s.x,z:s.z});else{let h=He(s,a)+(this.rng()-.5)*(o?.075:.19);this.ray(h,s.x,s.z,o?13:10,.07,1,(o?10:5)*c,!1,o?"strafe":"ally",s.h+1.17),s.cd=o?.36:.79+this.rng()*.68}}}targetFor(t){let e=this.s;if(t.hunter||he(t.kind)||Ot(e.player,t)>22**2)return e.player;let n=e.player,s=Ot(t,n)*1.06;for(let r of e.allies){if(r.dead||r.kind==="plane"&&!t.fly&&t.kind!=="spitter"||t.kind==="boss")continue;let o=Ot(t,r)*(r.kind==="plane"?.32:1);o<s&&(s=o,n=r)}return n}windUp(t,e){let n=he(t.kind),s=t.kind==="titan",r=t.kind==="horror";if(t.wind=n?1.12:s?.85:r?.78:t.kind==="demon"?.47:t.kind==="spitter"?.61:.32,t.maxWind=t.wind,t.victim=e.id,t.tx=e.x,t.tz=e.z,t.a=He(t,e),n||s||r){let o=n?.62:s?.496:.39;t.tx+=Yt((e.dx||0)*o,-3.1,3.1),t.tz+=Yt((e.dz||0)*o,-3.1,3.1);let a=n?4.2:s?2.65:2.16;this.s.strikes.push({x:t.tx,z:t.tz,r:a,life:t.wind,span:t.wind,source:t.id})}}swing(t,e){let n=en[t.kind],s=he(t.kind);if(t.cd=n.cd,t.recoil=.26,t.kind==="wing"||t.kind==="spitter"){if(e&&!e.dead){let r=e.kind==="plane",o=Math.sqrt(Ot(t,e))/(r?15:t.fly?6.3:7.5),a=o*(t.kind==="spitter"?.94:.66),l=r?Zn(e.x-t.x+e.dir*9.2*o,e.z-t.z):Zn(e.x-t.x+(e.dx||0)*a,e.z-t.z+(e.dz||0)*a);if(this.projectile(t,l,t.damage,r?15:t.fly?6.3:7.5,14,t.fly?"venom":"acid",e,t.fly?.06:.76),t.elite&&!r)for(let c of[-1,1])this.projectile(t,l+c*.303,t.damage*.73,t.fly?6.1:7.18,13,t.fly?"venom":"acid",e,t.fly?.06:.76)}}else if(s||t.kind==="titan"||t.kind==="horror"){let r=s?4.2:t.kind==="titan"?2.65:2.16;this.event("blast",{x:t.tx,z:t.tz,r,style:"enemy"});for(let o of[this.s.player,...this.s.allies])Ge(o.x-t.tx,o.z-t.tz)<(r+o.r*.35)**2&&o.kind!=="plane"&&this.hurt(o,t.damage);if(t.kind==="boss")for(let o=0;o<12;o++)this.projectile(t,Ct*o/12+t.a,Math.ceil(t.damage*.52),5,13,"acid",null,.6)}else e&&!e.dead&&Ot(t,e)<(t.r+e.r+n.reach+(e.kind==="tank"?1.19:.38))**2&&this.hurt(e,t.damage)}updateFoes(t){let e=this.s;for(let n=0;n<e.foes.length;n++){let s=e.foes[n];if(s.dead)continue;let r=en[s.kind],o=he(s.kind);if(s.age+=t,s.cd-=t,!s.vault&&Ot(s,e.player)>(o?27:39)**2&&I0(this,s),o&&(s.exposed=Math.max(0,(s.exposed||0)-t)),s.roar-=t,s.chargeCD-=t,s.motion=0,s.stun-=t,s.flash=Math.max(0,s.flash-t),s.recoil=Math.max(0,s.recoil-t),s.fly&&(s.h=s.fly+Math.sin(s.age*3+s.id)*.28),s.burn>0&&(Rm(this,s),s.dead||(s.burn-=t,s.ember-=t,s.ember<=0&&(s.ember=.25,this.damage(s,s.firePower,!0),s.dead))))continue;if(s.chill>0&&(s.chill-=t),s.corrosion>0&&(s.corrosion-=t),o){if(P0(this,s,t))continue;L0(this,s,t)}if(s.pull>0&&t0(this,s,t),s.still){pn(s,!!s.fly);continue}if(s.wind>0){s.wind-=t,s.wind<=0&&this.swing(s,s.victim===0?e.player:e.allies.find(u=>u.id===s.victim));continue}if(s.stun>0&&!o||s.age<.25)continue;let a=this.targetFor(s),l=Math.sqrt(Ot(s,a)),c=He(s,a),h=s.r+a.r+r.reach+(a.kind==="tank"?.72:0);if((r.fly||s.kind==="spitter")&&l<h+1&&!Cs(s,a,.83)&&(h=1.62),(s.kind==="demon"||o&&!s.fly)&&s.chargeCD<0&&l>4.8&&l<12&&(s.charge=.62,s.chargeCD=o?6:9,s.chargeA=c),s.charge>0&&(s.charge-=t,c=s.chargeA,l<h&&(s.charge=0)),l<=h&&s.cd<=0)s.route=null,s.movingSince=0,this.windUp(s,a);else if(l>h*.9){let u=s.fly||s.charge>0?c:Kp(s,a,c,l);s.movingSince=(s.movingSince||0)+t,s.a+=jn(s.a,u)*Math.min(1,t*14);let f=s.speed*t*(s.charge>0?3.3:1)*(s.chill>0?o?.818:.52:1);s.x+=Math.sin(u)*f,s.z+=Math.cos(u)*f,s.walk+=f*3/s.size,s.motion=1}else s.a=c;for(let u=0;u<n;u++){let f=e.foes[u];if(f.dead||!!f.fly!=!!s.fly)continue;let m=s.x-f.x,g=s.z-f.z,x=.92*(s.r+f.r);if(Math.abs(m)>x||Math.abs(g)>x)continue;let p=Math.sqrt(m*m+g*g)||.001;if(p<x){let d=(x-p)*.48/p;o||(s.x+=m*d,s.z+=g*d),!he(f.kind)&&!f.wind&&(f.x-=m*d,f.z-=g*d)}}s.fly||this.avoidTanks(s),pn(s,!!s.fly)}}updateShots(t){let e=this.s;for(let n=e.shots.length-1;n>=0;n--){let s=e.shots[n],r=s.kind==="venom"||s.kind==="acid",o=s.kind==="hive";if(s.kind==="saw"){Qm(this,s,t)&&e.shots.splice(n,1);continue}let a=t*s.speed;if(o){let h=e.foes.find(u=>!u.dead&&u.id===s.target)||this.nearest(s,6.5);h&&(s.a+=jn(s.a,He(s,h))*Math.min(1,t*11),s.dx=Math.sin(s.a),s.dz=Math.cos(s.a),s.endH=h.h+.5)}s.x+=s.dx*a,s.z+=s.dz*a,s.travel+=a,s.life-=t;let l=Math.min(1,s.travel/Math.max(.1,s.dist));s.h=s.startH+(s.endH-s.startH)*l+(s.kind==="shell"||s.kind==="acid"||s.kind==="bile"?1.26*Math.sin(Math.PI*l):0);let c=s.travel>=Math.min(s.range,s.cap??s.range)||s.life<=0||Math.abs(s.x)>40||s.z>45.4+5||Math.abs(s.z-e.player.z)>54;if(r){for(let h of[e.player,...e.allies])if(!(h.dead||h.kind==="plane"&&h.id!==s.target||Ot(h,s)>(h.r+.2)**2)&&!(h===e.player&&h.h>.53||Math.abs(s.h-h.h)>(h.kind==="tank"?2:1.65))){this.hurt(h,s.damage),c=!0,this.event("spark",{x:s.x,z:s.z,h:s.h,color:14526719});break}}else{let h=null;for(let u of e.foes)if(!u.dead&&Ot(s,u)<(u.r+.32)**2){c=!0,h=u;break}(s.kind==="shell"||s.kind==="bile")&&s.travel>=s.dist&&(c=!0),c&&(h&&s.fork&&ce(e,"arc")&&(h.stun=Math.max(h.stun,.148)),o?h&&(this.damage(h,s.damage,!0),vr(e.player,ce(e,"bite")?.76:.38),this.event("spark",{x:s.x,z:s.z,h:s.h,color:12385357})):s.kind==="bile"?(e.zones.push({x:s.x,z:s.z,life:3,r:3.2,tick:0,damage:s.damage*.167,kind:"bile"}),this.blast(s.x,s.z,2.37,s.damage,!0,"bile")):s.kind==="rift"?(e.zones.push({x:s.x,z:s.z,life:1.76,r:3.68,tick:0,damage:s.damage*.151}),this.blast(s.x,s.z,3.31,s.damage,!0,"rift")):this.blast(s.x,s.z,s.kind==="shell"?2.65:3.8,s.damage,s.kind!=="shell",s.kind))}c&&e.shots.splice(n,1)}for(let n of e.zones){n.life-=t,n.tick-=t;for(let s of e.foes)s.dead||Ot(s,n)>n.r**2||(n.kind==="bile"?s.corrosion=1.1:!he(s.kind)&&!s.wind&&(s.x+=(n.x-s.x)*t*2,s.z+=(n.z-s.z)*t*2),n.tick<=0&&this.damage(s,n.damage*(n.kind==="bile"&&s.burn>0?2:1),!0));n.tick<=0&&(n.tick=.36),n.life<=0&&n.kind!=="bile"&&Im(this,n)}e.zones=e.zones.filter(n=>n.life>0)}shelling(t){let e=this.s,n=e.wave;if(!(e.phase!=="fight"||e.waveTime<1)){if(e.artillery-=t,e.artillery<=0&&e.spawned<e.total){let s=Math.min(3.16,1.75+n*.144),r=Math.max(1.1,1.81-n*.047),o=this.rng()*Ct,a=n>3?3:n>1?2:1;for(let l=0;l<a;l++){let c=l===0?0:s*1.731,h=o+Math.PI*l,u=e.player.x+Math.sin(h)*c,f=e.player.z+Math.cos(h)*c;e.strikes.push({x:u,z:f,r:s,life:r+l*.17,span:r+l*.17,source:-1})}e.artillery=Math.max(5.61,10.84-n*.49)+this.rng()*2,(n===1||e.waveTime<9)&&this.notice("Обстрел! Выйди из круга","danger"),this.event("warning",{incoming:r})}for(let s of e.strikes)if(!(s.source!==-1||s.life>t)){this.event("blast",{x:s.x,z:s.z,r:s.r,style:"enemy"});for(let r of[e.player,...e.allies])r.kind!=="plane"&&Ot(s,r)<s.r**2&&this.hurt(r,15+Math.round(n*1.6));for(let r of e.foes)!r.fly&&!r.dead&&Ot(s,r)<s.r**2&&this.damage(r,40+n*6)}}}updateWave(t){let e=this.s,n=e.wave;if(e.phase==="rest"){e.rest-=t,e.rest<=0&&this.nextWave(n+1);return}if(e.spawnCD-=t,e.spawned<e.total&&e.spawnCD<=0&&e.foes.length<Math.min(42,10+n*2+Math.floor(so(e.player.z)*10))){let s=e.spawned===4||e.spawned%9===0?2+Math.floor(n/4):0,r=Math.min(42-e.foes.length,e.total-e.spawned,1+Math.min(5,Math.floor(n*.193))+(this.rng()<.34?1:0)+s);for(let o=0;o<r;o++)this.spawn();e.spawnCD=Math.max(.411,1.26-.046*n)*(.83+this.rng()*.36)/(1+so(e.player.z)*.34)}if(e.spawned>=e.total&&!e.foes.length){if(e.waveBoss){e.waveBoss=!1,e.total++,this.spawn("boss");return}e.strikes=e.strikes.filter(s=>s.source===-2),e.phase="rest",e.rest=e.restSpan=5/(1+Math.max(0,so(e.player.z))*.56),e.score+=400*n,e.player.hp=Math.min(e.player.maxHp,e.player.hp+Math.ceil(.16*e.player.maxHp)),this.event("clear",{n})}}step(t,e){let n=this.s;if(!(n.offering||n.phase==="dead")){if(n.time+=t,n.waveTime+=t,n.comboTime-=t,n.comboTime<=0&&(n.combo=0),this.updatePlayer(t,e),n.range||(C0(this,t,Tf),this.updateAllies(t)),this.updateFoes(t),this.updateShots(t),n.range||this.shelling(t),R0(this,t),n.foes=n.foes.filter(s=>!s.dead),n.allies=n.allies.filter(s=>!s.dead),n.corpses=n.corpses.filter(s=>(s.life-=t)>0),n.strikes=n.strikes.filter(s=>(s.life-=t)>0&&(s.source<0||n.foes.some(r=>r.id===s.source))),n.range){i0(this,t);return}n.player.dead||(this.updateWave(t),n.offering||this.collect(t))}}}});function F0(){let i=new dt(74,.148),t=new dt(812,.124),e=new dt(51,.155),n=new dt(121,.084);i.oval(Rf,0,.02,-.15,1.027,.735,1.471),i.oval(uh,0,.36,-.63,.896,.857,1.08),i.oval(Hy,0,.116,.95,.748,.545,.653);for(let s=0;s<9;s++){let r=Ct*s/9;i.oval(s%2?N0:If,Math.cos(r)*.46,.991,-.609+Math.sin(r)*.638,.26,.22,.259,0,0,0,0)}i.oval(If,0,1.13,-.569,.37,.31,.48),i.horn(ei,[[0,.34,1.182,.223],[0,.681,1.459,.165],[0,1.064,1.535,.087],[0,1.52,1.231,0]],7);for(let s of fh){i.horn(ei,[[s*.227,.35,1.172,.215],[s*.681,.483,1.264,.184],[s*.973,.756,1.23,.094],[s*1.19,1.182,.927,0]],7),i.horn(Lf,[[s*.164,.447,1.482,.063],[s*.374,.587,1.281,.135],[s*.583,.61,.997,.093],[s*.749,.442,.56,0]],6);for(let r=0;r<3;r++)i.oval(If,s*(.219+.146*r),.264-.071*r,1.541-.09*r,.114,.079,.082,0,0,s*.22,0);for(let r=0;r<5;r++){let o=.328-.077*r;i.rod(ei,[s*o,-.038,1.595],[s*(o-.014),-.344+.032*r,1.671],.071,0,5)}i.rod(4989744,[s*.254,-.116,-1.3],[s*.229,.284,-1.857],.249,.14)}t.oval(8263457,.772,.418,-.779,.718,.617,1.266,.023,.097,.22),t.oval(uh,.79,.707,-.64,.614,.452,1.006,0,.222,.54),t.horn(ei,[[.242,.757,.377,.161],[.642,1.231,-.381,.193],[1.064,1.261,-1.12,.149],[1.312,.868,-2.376,0]],7);for(let s=0;s<4;s++){let r=.083-s*.456,o=1.13+.167*Math.sin(s*1.18);t.horn(s%2?Lf:ei,[[.43,.826,r,.134],[o*.817,1.159,r-.137,.137],[o,.954,r-.25,.109],[o+.384,.22,r-.618,0]],6),t.horn(Rf,[[o*.89,.647,r,.173],[o*1.11,1.289,r-.243,.139],[o*1.29,1.458,r-.822,0]],5),t.oval(N0,o*.915,1.257,r-.1,.09,.115,.104,0,0,0,0)}e.horn(ei,[[0,0,0,.266],[.604,-.045,.47,.207],[.743,-.117,1.207,.16],[.563,-.131,1.786,.091],[-.095,.032,2.123,0]],7),e.horn(uh,[[.018,.008,.019,.278],[.65,.016,.492,.175],[.837,-.058,1.361,0]],6);for(let s=0;s<3;s++)e.rod(ei,[.689,-.061,.674+.299*s],[.339,.032,1.029+.292*s],.143,0,5);return n.horn(Rf,[[0,0,0,.249],[.481,.471,.018,.262],[1.18,.588,.12,.158],[1.665,-.231,.188,.139],[1.693,-.941,.286,0]],6),n.horn(uh,[[.262,.341,.09,.174],[.926,.748,.162,.212],[1.37,.369,.202,.134],[1.573,-.127,.281,0]],5),n.horn(ei,[[.795,.62,.091,.157],[1.066,.891,.035,.139],[1.317,1.19,-.133,0]],6),{body:i.build(.28),carapace:t.build(.29),pincer:e.build(.34),leg:n.build(.38)}}function z0(i,t,e,n,s,r,o){let a=e.walk||0,l=e.motion||0,c=jt(s,0,.986+.039*Math.sin(a*2)*l+.071*Math.sin(n*3),0,0,-r*.22+o*.095,.03*Math.sin(a)*l);i(t.body,c);let h=Math.min(1,r+.086+.067*Math.sin(3*n)+(e.exposed>0?.85:0));for(let u of fh){let f=jt(c,1.344*u,.298,-.08,-.147*u*h,-.085,-u*h*.955);i(t.carapace,jt(f,-1.344*u,-.123,.01,0,0,0,u,1,1)),i(t.pincer,jt(c,.397*u,-.037,.942,u*(.312*r-.089-o*.234+.096*Math.sin(5*n)),0,.11*u,u,1,1));for(let m=-1;m<=1;m++){let g=a*1.94+Math.PI*(m+u*.5);i(t.leg,jt(c,u*.639,0,m*.534,-u*(m*.86+.24*l*Math.sin(g)),0,u*(.238*Math.max(0,Math.cos(g))*l),u,1,1))}}}function k0(){let i=new dt(261,.08),t=new dt(877),e=new dt(188,.087),n=new dt(371,.163);i.lathe(1319990,[[-.947,0],[-.524,.443,.413],[-.08,.711,.647],[.455,.717,.42],[.911,.316,.256],[1.119,0]],9),i.oval(2638154,0,.01,.329,.719,.778,.426),i.oval(Pf,0,.115,.654,.42,.465,.196),i.oval(16643261,0,.155,.819,.304,.29,.08),i.oval(861745,0,.171,.913,.082,.273,.031);for(let s of fh){i.horn(ei,[[s*.14,-.146,.639,.154],[s*.404,.076,.677,.189],[s*.381,.53,.457,.178],[s*.276,.953,.205,.131],[s*.66,1.545,-.194,0]],7),i.horn(15571817,[[s*.338,.035,.617,.177],[s*.26,-.281,.668,.136],[s*.104,-.645,.713,.084],[0,-1.068,.627,0]],6);for(let r=0;r<3;r++){let o=.128+r*.273;i.horn(ei,[[s*.137,o,.663,.078],[s*.66,o+.193,.382,.134],[s*.883,o+.371,-.154,.112],[s*1.147,o+.603,-.574,0]],5)}}for(let s=0;s<24;s++){let r=s*Ct/24,o=r+Ct/24,a=(l,c,h)=>[Math.cos(l)*c,Math.sin(l)*c,h];t.rod(s%3?1851981:Lf,a(r,1.45,0),a(o,1.45,0),.093,.106,5),t.rod(Pf,a(r,1.323,.09),a(o,1.31,.09),.041,.035,4),s%2===0&&t.horn(ei,[[...a(r,1.384,.06),.126],[...a(r+.092,1.683,0),.073],[...a(r+.09,s%4?1.913:2.104,-.105),0]],5)}e.horn(2246484,[[0,0,0,.273],[.661,.247,-.345,.32],[1.384,.438,-.477,.277],[2.219,.647,-.69,.129],[2.869,.8,-.88,0]],6),e.horn(ei,[[.022,.024,.126,.176],[.697,.428,-.098,.145],[1.427,.621,-.322,.106],[2.346,.766,-.56,0]],6);for(let s=0;s<4;s++){let r=.442+s*.466;e.horn(Pf,[[r,.193+r*.26,.037-.272*r,.064],[r+.197,-.049+.262*r,-.245*r,.046],[r+.661,-.252+.222*r,-.21*r,0]],4)}return n.horn(1456707,[[0,0,0,.141],[.094,-.146,0,.129],[.116,-.456,.018,.103]],5),n.rod(4369583,[.081,-.201,.018],[.095,-.275,.01],.137,.125,5),{body:i.build(.244),halo:t.build(),feather:e.build(.183),feel:n.build()}}function O0(i,t,e,n,s,r,o,a){let l=jt(s,0,Math.sin(n*4)*.155,0,0,.19-r*.33+o*.236,.081*Math.sin(n*2));i(t.body,l),i(t.halo,jt(l,0,.188,-.692,0,-.437,n*.28+r*.41,1+.11*Math.sin(n*3)));for(let h of fh)for(let u=0;u<3;u++)i(t.feather,jt(l,h*.49,.44-.27*u,-.026,-h*(.08+.22*u),0,h*(.24+Math.sin(n*4-u*.66)*.214-.357*u+r*.55),h*(1-u*.187),1,1));let c=a?4:7;for(let h=0;h<c;h++){let u=Ct*h/c,f=jt(l,Math.cos(u)*.347,-.521,Math.sin(u)*.246,-u,.151+.097*Math.cos(u+n),.182+.33*r);for(let m=0;m<6;m++)i(t.feel,f),f=jt(f,.114,-.401,.019,0,-.148*Math.sin(n*4-m+u)-o*.173,.442*Math.sin(n*3-m*.914+h),.91)}}var Rf,Hy,ei,Lf,uh,N0,If,Pf,fh,B0=ne(()=>{zn();Fe();Rf=2297633,Hy=1643557,ei=16242337,Lf=12218935,uh=12131091,N0=Vt(16734220,2.78),If=Vt(16764217,2.41),Pf=Vt(4252905,2.36),fh=[-1,1]});function Uf(i){let t=i==="spitter",e=i==="skitter",n=t?7436332:e?16745247:12919322,s=new dt(73,.14),r=new dt,o=new dt,a=t?Vt(13303577,1.6):dh;s.oval(V0,0,0,-.089,.47,.375,.665),s.oval(Df,0,0,.364,.341,.31,.339),s.oval(3547952,0,-.025,.583,.243,.192,.211,0,-.25),s.rod(V0,[0,.135,.325],[0,.06,.806],.201,0,5);for(let l of Os){if(s.oval(n,l*.219,.178,-.165,.293,.323,.62,-l*.09,.146,-l*.095),s.oval(n,l*.211,.184,.252,.233,.229,.31,l*.05,.3,l*.14,0),s.horn(n,[[l*.286,.27,.262,.16],[l*.186,.26,.567,.1],[l*.084,.097,.823,0]],5),t)for(let c=0;c<3;c++){let h=-.59+c*.267;s.oval(c===1?Vt(13819665,1.45):12834067,l*.253,.31,h,.243,.292,.225),s.oval(a,l*.318,.546,h,.062,.052,.089,0,0,0,0)}for(let c=0;c<3;c++){let h=l*(.122+c*.099),u=.44-c*.054,f=.035-c*.206;s.horn(t?10849603:Df,[[h,u,f,.116],[h*1.27,u+.189,f-.189,.077],[h*1.65,u+.274,f-.49,0]],5)}for(let c=0;c<2;c++)s.oval(a,l*(.079+.092*c),.097-.076*c,.747-c*.053,.055,.039,.036,0,0,-.28*l,0);s.rod(7617574,[l*.1,.158,.58],[l*.51,.397,.697],.048,0,4)}return t&&s.oval(a,0,-.13,.738,.089,.101,.105,0,0,0,0),r.horn(Df,[[0,0,0,.102],[.348,.192,0,.093],[.539,.065,0,.085],[.677,-.206,.01,.057],[.72,-.482,.072,0]],5),r.horn(n,[[.234,.124,0,.067],[.386,.187,0,.118],[.55,.019,0,.107],[.633,-.188,.032,0]],5),o.horn(xo,[[0,0,0,.101],[.065,-.072,.106,.077],[.022,-.159,.247,.046],[-.151,-.209,.397,0]],6),o.rod(xo,[.065,-.072,.106],[-.062,-.08,.171],.052,0,4),{body:s.build(.32),leg:r.build(.32),jaw:o.build()}}function H0(i=!1){let t=new dt(634,.115),e=new dt(145,.14),n=new dt(46,.1),s=3286582,r=4731968,o=2366763;t.lathe(o,[[-.51,0],[-.45,.361,.268],[.019,.34,.236],[.44,.61,.329,.04],[.65,.783,.353,.06],[.804,.496,.285,.073],[.895,0]],8),t.oval(9314838,0,.272,.189,.395,.579,.194),t.oval(o,0,.288,-.168,.493,.578,.22);for(let a of Os){t.oval(r,a*.325,.546,.245,.382,.272,.281,0,0,a*.232),t.oval(s,a*.262,.558,-.177,.392,.364,.29);for(let l=0;l<3;l++)t.oval(s,a*(.169+.036*l),-.185+.192*l,.243,.242,.169,.169,0,.18,.48*a,0),t.rod(Da,[a*.016,-.24+.188*l,.33],[a*.326,-.107+.197*l,.334],.026,.012,4);t.horn(Da,[[a*.046,.465,.45,.047],[a*.28,.643,.507,.031],[a*.343,.568,.494,.018],[a*.644,.719,.321,0]],4),t.oval(s,a*.316,-.218,.016,.221,.298,.264,0,0,0,0),t.horn(r,[[a*.45,.589,-.01,.227],[a*.663,.76,.04,.196],[a*1.05,.966,-.058,0]],6);for(let l=0;l<3;l++){let c=a*(.322+l*.145);t.horn(s,[[c,.748,-.086,.161],[c*1.23,.968,-.17,.084],[c*1.45,1.073,-.428,0]],5)}}t.oval(o,0,.937,.297,.33,.347,.326,0,.16),t.oval(Da,0,.866,.536,.21,.225,.086,0,0,0,0),t.horn(s,[[0,.991,.536,.165],[0,1.17,.392,.141],[0,1.48,.288,0]],6);for(let a of Os){t.horn(r,[[a*.037,.952,.626,.061],[a*.194,1.083,.536,.104],[a*.34,1.133,.25,.04]],6),t.oval(dh,a*.137,.984,.616,.102,.029,.039,0,0,a*.352,0),t.horn(s,[[a*.216,.96,.489,.128],[a*.18,.786,.497,.105],[a*.029,.584,.532,0]],5);for(let l=0;l<3;l++){let c=a*(.035+l*.048),h=.925-l*.023;t.rod(o,[c,h,.624],[c*.88,h-.078,.63],.025,0,5),t.rod(dh,[c*.81,.719,.577],[c,.835,.621],.025,0,5)}if(t.horn(xo,[[a*.18,1.026,.262,.169],[a*.396,1.066,.283,.155],[a*.586,1.184,.247,.116],[a*.62,1.382,.234,.083],[a*.535,1.563,.287,.049],[a*.326,1.703,.486,0]],7),t.rod(11765076,[a*.319,1.055,.272],[a*.369,1.065,.27],.172,.171),i){t.horn(xo,[[a*.287,1.093,.226,.115],[a*.664,1.224,.351,.096],[a*.947,1.212,.682,.068],[a*1.092,1.103,1.108,0]],6);for(let l=0;l<5;l++){let c=a*(.089+l*.147),h=1.74-l*.13;t.horn(12523826,[[c,.664,-.134,.132],[c*1.19,h-.33,-.315,.126],[c*1.41,h,-.277,0]],5)}}}if(i){t.rod(4001302,[0,.391,.399],[0,.391,.54],.355,.326,12);for(let a=0;a<14;a++){let l=a*Ct/14,c=l+Ct/14;t.rod(a%2?xo:14062152,[Math.sin(l)*.329,.39+Math.cos(l)*.329,.561],[Math.sin(c)*.329,.39+Math.cos(c)*.329,.562],.052,.058,5),t.oval(Da,Math.sin(l)*.241,.39+Math.cos(l)*.241,.566,.076,.078,.093,0,0,0,0)}t.oval(dh,0,.39,.602,.093,.145,.058)}e.oval(11938066,.045,-.29,0,.212,.401,.223),e.oval(r,.026,-.194,-.022,.261,.349,.284),e.oval(s,.08,.036,0,.361,.295,.382);for(let a=0;a<3;a++)e.horn(a%2?r:s,[[.16,.098-a*.103,.115,.19],[.362,.169-a*.12,.119,.104],[.612,.322-a*.121,-.074,0]],5);e.horn(o,[[.076,-.463,0,.202],[.189,-.65,.067,.269],[.239,-.952,.152,.292],[.201,-1.151,.248,.189]],7),e.oval(s,.157,-1.136,.271,.297,.252,.271),e.horn(Da,[[.202,-.493,.176,.039],[.262,-.709,.294,.033],[.371,-.845,.295,.023],[.328,-1.087,.403,0]],5),e.horn(r,[[.332,-.938,.066,.115],[.429,-.736,-.034,.109],[.497,-.446,-.223,0]],6);for(let a=0;a<3;a++){let l=.011+a*.161;e.horn(xo,[[l,-1.233,.358,.094],[l+.035,-1.401,.449,.067],[l-.026,-1.575,.516,.049],[l-.146,-1.669,.554,0]],6)}n.oval(s,0,-.156,.081,.202,.35,.228,0,-.4),n.rod(11217691,[0,-.246,.092],[0,-.426,.144],.17,.161),n.horn(o,[[0,-.336,.135,.221],[0,-.524,.072,.164],[0,-.681,-.006,.157],[0,-.937,.054,.194]],6),n.horn(r,[[0,-.632,.074,.116],[0,-.401,.217,.149],[0,-.207,.33,0]],5),n.oval(o,0,-.891,.086,.21,.138,.253);for(let a of Os)n.rod(12686694,[a*.079,-.947,.171],[a*.102,-1.014,.377],.111,.058,5);return{body:t.build(.25),arm:e.build(.16),leg:n.build(.27)}}function G0(i){let t=new dt(168,.135),e=new dt,n=new dt,s=i?6367383:9970280,r=i?9777088:13119616,o=3545156;t.lathe(s,[[-.136,0],[-.135,.582,.436,.042],[.121,.474,.369,.028],[.286,.336,.247],[.437,0]],8),t.oval(3019582,0,-.099,.098,.387,.318,.351),t.oval(Vt(16001712,2.75),0,-.047,.389,.184,.192,.102),t.oval(Vt(16758762,1.6),0,-.028,.481,.097,.141,.038),t.oval(5572160,0,-.021,.526,.031,.125,.011),t.oval(Vt(16474350,2.7),0,.282,.244,.075,.128,.034,0,-.68,0,0);for(let c of Os)t.horn(6627692,[[0,.217,.278,.139],[c*.238,.093,.411,.091],[c*.64,-.162,.391,0]],6),t.horn(o,[[c*.234,.09,0,.146],[c*.34,.312,-.104,.074],[c*.378,.611,-.258,0]],6),t.oval(Vt(16738021,2),c*.21,-.205,.327,.073,.029,.076,0,0,.3*c,0);let a=[[0,0,0],[.304,.334,-.168],[.686,.515,-.251],[.96,.255,-.35],[1.12,-.277,-.371],[.764,-.108,-.223],[.659,-.259,-.141],[.34,-.187,-.105],[.254,-.307,-.054]];for(let c=1;c<a.length-1;c++)e.tri(a[0],a[c],a[c+1],c%2?s:r,!0);e.horn(o,[[0,0,0,.082],[.304,.334,-.168,.069],[.686,.515,-.251,.066],[.96,.255,-.35,.04],[1.12,-.277,-.371,0]],5),e.rod(o,a[2],[.744,.73,-.29],.064,0,5),e.rod(o,a[2],a[6],.04,.017,5),e.rod(o,a[1],a[8],.031,.016,5),n.horn(r,[[0,0,0,.078],[.052,-.183,.008,.069],[0,-.33,.025,.058]],5);let l=new dt;return l.horn(r,[[0,0,0,.064],[-.079,-.214,.033,.046],[-.036,-.324,.052,.025],[.047,-.452,.056,0]],5),{body:t.build(.19),wing:e.build(),arm:n.build(),tip:l.build()}}function W0(){let i=H0();return{beetle:Uf("beetle"),skitter:Uf("skitter"),spitter:Uf("spitter"),demon:i,titan:i,boss:H0(!0),queen:F0(),herald:k0(),wing:G0(!1),horror:G0(!0)}}function ph(i,t,e,n,s,r=!1,o=!1){let a=e.kind,l=t.foes[a],c=e.walk||0,h=e.motion||0,u=e.wind>0?1-e.wind/e.maxWind:0,f=(e.recoil||0)*4,m=r?1:0;if(a==="queen")return z0(i,l,e,n,s,u,f);if(a==="herald")return O0(i,l,e,n,s,u,f,o);if(l.jaw){let g=a==="spitter"?1.15:a==="skitter"?.77:1,x=jt(s,0,(.474+.038*Math.sin(c*2)*h)*g,0,0,-u*.25+f*.18,.065*h*Math.sin(c),g);i(l.body,x);for(let p of Os){i(l.jaw,jt(x,.194*p,-.012,.625,p*(u*.77+.073*Math.sin(n*7)-f*.28),0,0,p,1,1));for(let d=-1;d<=1;d++){let w=c*2.3+Math.PI*(d+p*.5);i(l.leg,jt(x,p*.287,-.023,.287*d,-p*(d*.69+.298*h*Math.sin(w)),0,p*(.365*Math.max(0,Math.cos(w))*h+m*.92),p,1,1))}}}else if(l.wing){let g=jt(s,0,.064*Math.sin(n*5),0,0,u*-.28+f*.16,Math.cos(n*4)*.088,a==="horror"?1.47:1);i(l.body,g);for(let p of Os)i(l.wing,jt(g,p*.338,.017,-.02,-p*.189,0,p*(Math.sin(n*9+e.id)*.49+.12),p,1,1));let x=o?3:6;for(let p=0;p<x;p++){let d=Ct*p/x,w=Math.sin(n*3.2+p),T=o?2:3,_=jt(g,Math.cos(d)*.191,-.231,Math.sin(d)*.184,0,.25+.23*Math.sin(d)-f*.84,Math.cos(d)*.511+.24*w);for(let S=0;S<T;S++)i(l.arm,_),_=jt(_,0,-.308,.019,0,Math.sin(n*3-S+p)*.335,Math.cos(n*4-S+p)*.471,.948);i(l.tip,_)}}else{let g=a==="boss"?1.86:a==="titan"?1.226:.877,x=jt(s,0,(1.292+.027*Math.sin(n*3+e.id)+.073*Math.abs(Math.sin(c))*h-u*.151)*g,0,0,0,0,g),p=jt(x,0,0,0,.11*Math.sin(c)*h,.171+Math.cos(n*3+e.id)*.027+f*.322-u*.29,.035*Math.sin(c));i(l.body,p);for(let d of Os)i(l.arm,jt(p,.674*d,.548,0,-d*.145,d*Math.sin(c)*h*.492-u*1.93-f*.689,d*(.102+.023*Math.sin(n*3+e.id)+u*.53),d,1,1)),i(l.leg,jt(x,.266*d,-.273,0,d*.119,-d*Math.sin(c)*h*.464,d*.146))}}var Os,xo,Df,V0,Da,dh,Nf=ne(()=>{zn();B0();Fe();Os=[-1,1],xo=15912096,Df=2498606,V0=1446175,Da=Vt(16728593,2.6),dh=Vt(16760085,3)});function Wy(){let i=document.createElement("canvas");i.width=i.height=640;let t=Fn(75),e=i.getContext("2d",{alpha:!1}),n=e.createRadialGradient(320,320,39,320,320,432);n.addColorStop(0,"#3a5b65"),n.addColorStop(.59,"#1b3445"),n.addColorStop(1,"#101e2b"),e.fillStyle=n,e.fillRect(0,0,640,640);for(let o=0;o<=32;o++)e.fillStyle=o%4?"#9ccbd811":"#b0ddd625",e.fillRect(20*o,0,1,640),e.fillRect(0,20*o,640,1);e.translate(320,320);for(let o=-3;o<4;o++)for(let a=-3;a<4;a++)e.fillStyle="#cef7ee39",e.fillRect(a*80-4,o*80,9,1),e.fillRect(a*80,o*80-4,1,9);e.strokeStyle="#9acdd333",e.lineWidth=1.2;for(let o of[177,232,239])e.beginPath(),e.arc(0,0,o,0,Ct),e.stroke();for(let o=0;o<108;o++)e.fillStyle=o%9?"#c7e7d433":"#f5d7a488",e.fillRect(-.5,238,1,o%9?4:13),e.rotate(Ct/108);for(let o=0;o<26087;o++)e.fillStyle=o%3?"#13172225":"#c3cbb81c",e.fillRect(t()*640-320,t()*640-320,1+t(),1);let s=e.createRadialGradient(0,0,248,0,0,318);s.addColorStop(0,"#0e1c2800"),s.addColorStop(1,"#0e1c28"),e.fillStyle=s,e.fillRect(-320,-320,640,640);let r=new Si(i);return r.colorSpace=Je,r}function Xy(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");t.translate(256,256),t.fillStyle="#0f1f28",t.beginPath(),t.arc(0,0,254,0,Ct),t.fill();let e=t.createRadialGradient(0,0,29,0,0,239);e.addColorStop(0,"#060d14"),e.addColorStop(1,"#2c424b"),t.fillStyle=e,t.beginPath(),t.arc(0,0,247,0,Ct),t.fill();for(let r of[208,245])t.strokeStyle="#d5ba7b",t.lineWidth=2,t.beginPath(),t.arc(0,0,r,0,Ct),t.stroke();for(let r=0;r<96;r++)t.fillStyle=r%4?"#97a7a7":"#f5d29a",t.fillRect(-1,215,2,r%4?12:20),r%24===0&&(t.fillStyle="#eb5229",t.fillRect(-7,203,14,36)),t.rotate(Ct/96);let n=new Si(i);n.colorSpace=Je,n.anisotropy=4;let s=new Ue(new wn(2,2),new Yn({map:n,transparent:!0,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s}function X0(i,t,e){let n=i.demo=new tr;n.background=Wy(),i.demoBatch=new co(n,t()),i.demoCamera=new sr(-1,1,1,-1,.1,85);let s=e(n,!1);s.key.position.set(-5,7,5),s.key.intensity=1.15,s.fill.position.set(1,3,-5),s.fill.color.set(11397887),s.fill.intensity=2.14,n.add(new na(16772314,.35)),i.pedestal=Xy(),n.add(i.pedestal),i.flash=new Ue(new nr(1),new Yn({color:16741414})),n.add(i.flash)}function q0(i,t,e,n,s){let r=i.demo,o=i.demoBatch,a=i.libs,l=a.guns[t],c=a.foes[t],h=($,J)=>o.put($,J),u=i.demoCamera,f=i.w,m=i.h,g=f<=m,x=i.galleryRect||{top:m*.12,bottom:m*.576},p=s?.rect,d=p?.width??f*(g?.936:.519),w=Math.max(30,p?.height??(g?x.bottom-x.top:m*.802)),T=p?p.left+d*.5:f*(g?.5:.706),_=p?p.top+w*.5:g?x.top+w*.5:m*.494;a.grafts.configure(t,s?.forms||[]);let S=a.grafts.fangs,[v,M,A,y]=l?[l.length+(S?1.29:.789),s?1.292:1.19,0,0]:Gy[t],b=Math.max(v/d,M/w);Object.assign(u,{left:-T*b,right:(f-T)*b,top:_*b,bottom:(_-m)*b}),u.position.set(0,A+(l?2.43:6.23),25),u.lookAt(0,A,0),u.updateProjectionMatrix();let R=s?Math.min(w*2.32,d*1.37):Math.min(w*1.12,d*.806),P=r.background;P.repeat.set(f/R,m/R),P.offset.set(.5-T/R,.5-(m-_)/R),i.pedestal.visible=!!y,i.pedestal.scale.setScalar(y),i.flash.visible=!1;let D=e-(i.actedAt??-1e3),F=n-(c?.halo?.37:t==="hero"?.958:.684),H=Math.max(0,1-D/.304),X=D<.41?.41-D:0,k=D>.41&&D<.91?Math.sin((D-.41)*Math.PI*2):0,N=Bt(0,en[t]?.fly||0,0,F);if(o.start(),l){let $=jt(Bt(0,Math.sin(e*2.7)*.024,0,n+Math.PI/2-(t==="triple"?.59:.317),-.071-H*.128,.202),0,0,-(l.length-.36)*.5-H*.087-(S?.196:0));Qc(h,l,$,.154*Math.sin(e*3)+.211+H*.511,e,s?a.grafts:null),H>.25&&(i.flash.position.set(0,0,l.length+.085).applyMatrix4($),i.flash.visible=!0,i.flash.material.color.set(Gt[t].color),i.flash.quaternion.setFromRotationMatrix($),i.flash.scale.set(.157*H,.117*H,.33*H))}else c?ph(h,a,{kind:t,walk:e*4,id:1,motion:.07,wind:X,maxWind:.41,recoil:k*.194,exposed:D<1.41||e%4.4>2.9?1:0},e,N):Fs(h,a,{form:"rifle",h:0,walk:0,id:1,a:F,dir:F,recoil:.138*H},e,N,!0);o.end(),i.renderer.render(r,u)}var Gy,Y0=ne(()=>{Zi();zn();wa();Nf();Aa();On();Fe();Gy={hero:[3.87,3.25,1.012,1.38],beetle:[2.98,1.99,.54,1.28],skitter:[2.38,1.64,.46,1.01],spitter:[3.31,2.21,.57,1.52],wing:[3.73,4.3,1.654,1.52],demon:[3.24,3.38,1.16,1.23],titan:[4.42,4.72,1.661,1.71],horror:[5.25,5.34,2.096,2.03],queen:[7.6,4.97,1.423,3.18],herald:[8.21,7.39,2.808,2.73],boss:[6.87,7.61,2.713,2.62]}});function Ff(i){let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d"),n=e.createRadialGradient(48,48,0,48,48,48);for(let[s,r]of i)n.addColorStop(s,"rgba(255,255,255,"+r+")");return e.fillStyle=n,e.fillRect(0,0,96,96),new Si(t)}function $y(){let i={transparent:!0,depthWrite:!1},t=ni({fog:!1}),e=ni({...i,blending:rr,map:Ff([[0,.89],[.15,.61],[.53,.143],[1,0]])}),n=ni({...i,map:Ff([[0,.76],[.47,.558],[.76,.29],[1,0]]),opacity:.87}),s=ni({...i,map:Ff([[0,.68],[.45,.44],[.76,.23],[1,0]]),opacity:.69}),r=ni({...i,opacity:.25,blending:rr}),o=ni({...i,opacity:.89,side:Ve,depthTest:!0}),a=ni({...i,opacity:.24,side:Ve}),l=new dt;l.box(14603962,0,0,0,.577,.355,.458),l.box(11808033,0,.186,0,.137,.017,.401),l.box(11808033,0,.186,0,.402,.018,.134),l.box(11808033,0,0,.234,.091,.271,.021),l.box(11808033,0,0,.234,.278,.092,.021);let c=new dt;return c.box(16769431,0,.032,0,.669,.156,.128),c.box(16760649,-.315,0,0,.354,.227,.119,0,0,.119),c.box(16758847,-.089,-.126,0,.111,.251,.116,0,0,-.342),c.box(16772508,.125,-.112,0,.168,.244,.117,0,0,.242),c.box(16773826,.43,.042,0,.23,.069,.081),{sawBlade:[af(),ni({vertexColors:!0,side:Ve})],cone:[new Wi(.04,.49,1,8,1,!0),ni({...i,opacity:.123,blending:rr,side:Ve})],boot:[new wn(1,1),ni({...i,opacity:.586})],glow:[new wn(1,1),e],shadow:[new wn(1,1),n],smoke:[new wn(1,1),s],beam:[new Wi(.5,.5,1,5,1,!0),t],shard:[new nr(1),t],pillar:[new Wi(.071,.21,1,7,1,!0),r],hoop:[new Ko(.94,1,40),o],disk:[new Jo(1,32),a],kit:[l.build(),ni({vertexColors:!0})],gun:[c.build(),ni({vertexColors:!0})],speck:[new Qo(1),t],shell:[new er(1,1),t]}}function vo(i,t,e,n,s,r){for(let o=0;o<e;o++){let a=Math.random()*Ct,l=s*(Math.random()+.25),c=.19+Math.random()*.34;i.push({type:"bit",p:t.clone(),v:new ke(Math.sin(a)*l,Math.random()*s*1.5,Math.cos(a)*l),size:r*(.45+Math.random()),color:Array.isArray(n)?n[o%n.length]:n,life:c,duration:c})}}var ke,$0,ni,qy,Z0,Yy,UT,We,NT,j0,J0,mh,K0=ne(()=>{Zi();zn();On();sh();Ia();po();Kc();Tn();Fe();ke=O,$0=new ke(0,1,0),ni=(i={})=>new Yn(i),qy=[16711663,9763583,4442367,1535723],Z0=[16775053,16749859,16735763,13381655],Yy={ally:"#ffe191",strafe:"#8dfef2",...Object.fromEntries(Object.entries(Gt).map(([i,t])=>[i,t.color]))};UT=new It,We=(i,t,e=0)=>new ke(i,Lt(i,t)+e,t),NT=Vt(16732195,1.6),j0=new Ln,J0=new ke;mh=class{constructor(t){this.v=t,this.library=$y(),this.reset()}reset(){this.steps=[],this.foot=-1,this.parts=[],this.shake=0}tune(t){this.crowded=t.forms.length>7||t.foes.length>18||t.shots.length>23,this.cap=this.v.detail?this.crowded?284:415:this.crowded?158:229}put(t,e,n=16777215){let[s,r]=this.library[t];this.v.batch.put(s,e,n,r)}line(t,e,n,s){let r=J0.subVectors(e,t),o=r.length();if(o<.01)return;let a=new le().compose(new ke().lerpVectors(t,e,.5),j0.setFromUnitVectors($0,r.normalize()),new ke(n,o,n));this.put("beam",a,s)}ground(t,e,n,s,r,o=.074,a=s,l=0){this.put(t,Bt(e,Lt(e,n)+o,n,l,-Math.PI/2,0,s,a,1),r)}glow(t,e,n,s=!1){let r=new le().compose(t,this.v.camera.quaternion,J0.setScalar(e));this.put(s?"smoke":"glow",r,n)}shadow(t,e,n,s,r,o=2168608){let a=Bt(t,Lt(t,e)+.055,e,r,-Math.PI/2,0,n*2.22,s*2.22,1);this.put("shadow",a,o)}event(t){let e=this.parts,n=this.crowded,s=this.v.detail&&!n;switch(t.t){case"ray":{let r=t.style==="ally"||t.style==="strafe",o=["laser","beam","arc","watch","frost"].includes(t.style),a=We(t.x,t.z,t.h),l=We(t.x2,t.z2,t.h2),c=t.a===void 0||t.style==="watch"?0:r?.86:1.31,h=r?.074:t.style==="harpoon"?.211:o?n?.073:.111:.069,u=l.clone().sub(a);u.length()>c&&a.addScaledVector(u.normalize(),c);let f=Yy[t.style];if(t.style==="arc"){let m=a,g=s?8:4;for(let x=1;x<=g;x++){let p=a.clone().lerp(l,x/g);x!==g&&(p.y+=Math.random()*.52-.22,p.x+=Math.random()*.49-.21,p.z+=Math.random()*.47-.23),e.push({type:"line",a:m,b:p,color:f,life:.134,duration:.134,width:n?.046:.075,energy:!0}),m=p}}else e.push({type:"line",a,b:l,color:f,life:h,duration:h,width:r?.026:o?t.style==="beam"?n?.071:.136:n?.052:.077:t.style==="harpoon"?.094:.047,energy:o});t.hit&&!r&&!n&&vo(e,l,s?3:2,[f,16775111,14110240],2.4,.062);break}case"fire":{let r=We(t.x+Math.sin(t.a)*1.47,t.z+Math.cos(t.a)*1.47,t.h+.094),o=Gt[t.kind].color;e.push({type:"flare",p:r,color:o,life:.081,duration:.081,size:t.kind==="cannon"?1.94:1.09}),this.shake=Math.max(this.shake,t.kind==="cannon"?.119:t.kind==="triple"?.046:.021),(t.kind==="rifle"||t.kind==="triple")&&vo(e,r,2,16764509,1.83,.041);break}case"flame":{let r=s?10:n?3:5;for(let o=0;o<r;o++){let a=t.a+(Math.random()-.5)*(t.arc||.49)*2,l=.36+Math.random()*.12,c=We(t.x+Math.sin(a)*1.31,t.z+Math.cos(a)*1.31,t.h),h=new ke(Math.sin(a),Math.random()*.139-.026,Math.cos(a));h.multiplyScalar((t.range-1)*(.64+Math.random()*.49)/l),e.push({type:"flame",p:c,v:h,laser:t.laser&&o%4!==0,life:l,duration:l,size:.217+Math.random()*.254})}break}case"kill":{let r=We(t.x,t.z,t.h+.531),o=[t.color,t.color,3087915,5382186,12795930];vo(e,r,s?16:n?4:7,o,4,.121*t.size+.044),(he(t.kind)||t.kind==="tank"||t.kind==="plane")&&this.event({t:"blast",x:t.x,z:t.z,r:4,style:"blast"});break}case"spark":vo(e,We(t.x,t.z,t.h),n?2:6,t.color,2,.069);break;case"blast":case"evolve":case"land":case"bite":{let r=t.t==="land",o=t.t==="bite",a=t.style==="shock"||t.style==="blade"||t.style==="spore",l=t.style==="shock"?13040127:t.style==="blade"?5544927:r?13430783:t.style==="bile"?10148675:t.style==="mortar"?16768912:t.style==="air"?10418943:t.style==="sonic"?11744499:o?13893469:t.t==="evolve"?Gt[t.form].color:t.style==="rift"?15092220:t.style==="spore"?14806859:t.style==="cannon"?5231871:16741925,c=We(t.x,t.z,.37),h=o?.154:r||n?.247:.469;if((!n||!a)&&e.push({type:"wave",p:c,color:l,life:h,duration:h,size:t.r||(o?2.4:r?1.081:3.4)}),!r&&!o&&!a&&e.push({type:"flare",p:c,color:l,life:.351,duration:.351,size:n?3.47:6.21}),vo(e,c,n?3:r||o||a?6:s?29:13,[l,l,16114088],r?1.7:5.42,r?.052:.106),t.t==="blast"&&!a){this.shake=Math.max(this.shake,t.style==="enemy"?.157:n?.032:t.style==="mortar"?.061:.084);let u=t.style==="bile"?[12316503,7324201]:t.style==="mortar"?[14988136,14933713]:t.style==="sonic"?[16478463,5405893]:t.style==="air"?[14020607,16747582]:t.style==="cannon"?[8583935,4754431]:t.style==="rift"?[16736938,14120702]:[16759361,16741148];for(let f=0;f<(s?11:n?3:6);f++){let m=f*2.399,g=.194+Math.random()*.357,x=new ke(Math.sin(m),.7+.74*Math.random(),Math.cos(m));e.push({type:"blast",p:c.clone(),v:x.multiplyScalar(1.98+Math.random()*1.37),size:(t.r||3)*(n?.14:.238),color:u[f%2],life:g,duration:g})}}break}case"pulse":{let r=We(t.x,t.z,.42);for(let o of[.36,.52])e.push({type:"wave",p:r,color:t.color,life:o,duration:o,size:t.r});vo(e,r,s?14:5,[t.color,16769734],3.6,.092);break}case"hurt":this.shake=.17;break}e.length>this.cap&&e.splice(0,e.length-this.cap)}dynamic(t){let e=this.parts;for(let n=e.length-1;n>=0;n--){let s=e[n];if(s.drawn?s.life-=t:s.drawn=!0,s.life<=0){e[n]=e[e.length-1],e.pop();continue}let r=s.life/s.duration,o=1-r;switch(s.type){case"bit":{s.v.y-=t*12.7,s.p.addScaledVector(s.v,t);let a=s.size*(.211+r*.812);this.put("speck",Bt(s.p.x,s.p.y,s.p.z,r*6,r,0,a,a*1.7,a),s.color);break}case"line":{if(s.energy)this.line(s.a,s.b,s.width*2.1*r,s.color),this.line(s.a,s.b,s.width*1.28*r,16777215),this.glow(s.b,.62*r,s.color);else{let a=s.a.clone().lerp(s.b,o*.96);this.line(a,s.b,s.width*(.4+r),s.color)}break}case"blast":{s.p.addScaledVector(s.v,t);let a=s.size*(.46+o);r>.27&&this.put("shard",Bt(...s.p.toArray(),r,o,0,a*r,a*r*1.29,a*r),s.color),this.v.detail&&!this.crowded&&r<.77&&this.glow(s.p,a*2.86*Math.sin(r*3.14),5456961,!0);break}case"wave":this.ground("hoop",s.p.x,s.p.z,.061+s.size*(1-r*r),s.color,.113+o*.14);break;case"flare":this.glow(s.p,s.size*r,s.color);break;case"flame":{s.p.addScaledVector(s.v,t);let a=s.size*(.52+Math.sin(o*Math.PI)),l=(s.laser?qy:Z0)[Math.min(3,Math.floor(o*4))];this.put("shard",Bt(...s.p.toArray(),o,o*1.4,0,a*.675,a,a*.71),l),this.glow(s.p,a*3.7,l);break}}}}fire(t,e,n,s,r,o=!0){let a=Lt(t,e)+n,l=this.v.detail&&(o||!this.crowded)?6:this.crowded&&!o?2:3;for(let c=0;c<l;c++){let h=(r*1.57+c/l)%1,u=c*2.34,f=.29*s*(1-h*.583);this.put("shard",Bt(t+Math.sin(u)*.32*s-h*s*.22,a+h*s*1.17,e+Math.cos(u)*.25*s,0,.08,.174,f,f*(1.94+h*1.3),f),Z0[Math.floor(h*4)])}if(this.glow(new ke(t,a+.46*s,e),2.92*s,16740892),o)for(let c=0;c<l;c++){let h=(.29*r+c/l)%1,u=new ke(t-s*(1.93*h+.23)+Math.sin(c*5.4)*s*.46,a+s*(1.1+3.32*h),e+Math.cos(c*.7)*s*.41);this.glow(u,(1.4+3*Math.sin(Math.PI*h))*s,3222058,!0)}}beacons(t){for(let e of this.v.terrain.beacons){if(!this.v.near(e.x,e.z,6))continue;if(e.kind){let h=e.kind==="spire",u=h?4449279:16744490,f=.8+.26*Math.cos(t*3.171+e.x);if(this.glow(new ke(e.x,e.y,e.z),f*e.r,u),!this.v.detail)continue;for(let m=0;m<5;m++){let g=t*1.341+m*2.61,x=(t*.47+m*.2)%1,p=.116*(1-x);this.put("shard",Bt(e.x+.78*Math.sin(g),e.y+1.89*x,e.z+.72*Math.cos(g),g,0,.225,p,p*(h?2.32:1.13),p),u)}continue}let n=e.y>3,s=e.a+(n?.393*Math.sin(t*.69+e.x*.08):0),r=n?7.81:3.34,o=We(e.x+Math.sin(s)*r,e.z+Math.cos(s)*r,.107);if(this.glow(new ke(e.x,e.y,e.z),n?2.47:.926,16766340),!this.v.detail)continue;let a=new ke(e.x,e.y,e.z),l=o.clone().sub(a),c=new le().compose(a.lerp(o,.5),j0.setFromUnitVectors($0,l.negate().normalize()),new ke(e.r,n?9.574:3.59,e.r));this.put("cone",c,16772516),this.glow(o,e.r*1.41,16362065)}}stations(t,e){let n=Ne(t.player.z);for(let o=Math.max(1,n-1);o<=n+1;o++){let a=ji(o);if(!this.v.near(a.x,a.z,3.5)||Nn(t,o).used)continue;let l=As(t,o),c=l?6094844:16761394,h=.5+.5*Math.cos(e*3.85),u=We(a.x+Math.sign(a.x)*.86-.283,a.z+.13,2.73);this.glow(u,.85+h*.85,c),this.put("shard",Bt(u.x,u.y,u.z,0,0,0,.085),c),this.ground("hoop",a.x,a.z,1.87,c,.126),l?this.ground("hoop",a.x,a.z,.22+1.64*(e*.73%1),13564923,.136):this.put("gun",Bt(a.x,Lt(a.x,a.z)+.63+.12*h,a.z,-.37,-.81,.32,1.25))}let s=t.front;t.wave!==s.medWave&&this.v.near(Ke.x,Ke.z)&&(this.ground("hoop",Ke.x,Ke.z,1.53,7536609,.155),this.put("kit",Bt(Ke.x,Lt(Ke.x,Ke.z)+.64+.1*Math.sin(e*3),Ke.z,.262,0,0,1.48)),this.glow(We(Ke.x,Ke.z,.58),1.94,5763016));let r=s.air;if(r&&this.v.near(r.x,r.z,5)){for(let o=0;o<7;o++){let a=(r.age*.571+o/7)%1,l=We(r.x-a*1.53+Math.sin(o*3.64)*.29,r.z+Math.cos(o*2.78)*.23,.277+3.332*a);this.glow(l,1.13+1.5*Math.sin(a*3.14),13712422,!0)}this.glow(We(r.x,r.z,.36),1.834,16659736)}}weather(t,e){let n=t.player,s=this.v,r=1-s.look.heat.value,o=s.detail,a=o?133:57,l=32,c=27,h=(m,g)=>m-g*Math.floor(m/g);for(let m=0;m<a;m++){let g=m/a<r,x=g?1:-1,p=.71+.59*(m%6)/5,d=e*p,w=n.x+h(m*17.891-d*1.35+.28*Math.sin(m+d*2)-n.x+16,l)-16,T=n.z+h(m*7.79+e*.37+.25*Math.cos(d+m)-n.z+13,c)-13;if(!s.near(w,T,2))continue;let _=h(m*1.339-d*x*1.524,6.5)-.51,S=g?m%4?15922668:11851751:m%4?15366711:16757540,v=.012+.009*p;this.put("speck",Bt(w,_,T,0,.023,-x*.86,v,(g?.073:.053)*p,v),S)}if(!o)return;let u=this.steps,f=u.at(-1);if(n.motion>.2&&n.h===0&&(!f||(f.x-n.x)**2+(f.z-n.z)**2>.59)){let m=this.foot*-.128;this.foot=-this.foot,u.push({x:n.x+Math.cos(n.dir)*m,z:n.z-Math.sin(n.dir)*m,a:n.dir,t:e})}for(;u.length&&(u.length>24||u[0].t<e-5);)u.shift();for(let m of u)s.near(m.x,m.z)&&this.ground("boot",m.x,m.z,.167,r>.5?2700357:9386795,.046,.31,m.a)}world(t,e){let n=t.time,s=t.player;if(ce(t,"watch")){let r=gf(s,n),o=Lt(s.x,s.z)+r.h,a=Math.atan2(r.x-s.x,r.z-s.z);this.put("shell",Bt(r.x,o,r.z,a,0,.12,.245,.266,.247),2561080),this.put("shell",Bt(r.x,o+.125,r.z+.103,a,0,0,.186,.199,.191),15296767),this.put("shard",Bt(r.x,o+.263,r.z+.184,a,.651,.28,.071,.112,.065),3544904),this.glow(new ke(r.x,o,r.z),.916,9515710);for(let l=0;l<5;l++){let c=l*Ct/5+n*3;this.put("shard",Bt(r.x+.267*Math.cos(c),o+.026,r.z+.267*Math.sin(c),-c,.86,.11,.069,.283,.061),16772015)}this.shadow(r.x,r.z,.294,.356,a)}t.range||this.stations(t,n),this.beacons(n);for(let[r,o,a,l,c]of this.v.terrain.shadows)this.v.near(r,o,4)&&this.shadow(r,o,l,c,a);for(let r of this.v.terrain.fires)this.v.near(r.x,r.z,4)&&this.fire(r.x,r.z,r.h,r.r,n+((r.x*.95+r.z)%7+7));for(let r of t.loot){if(!this.v.near(r.x,r.z,2)||r.life>0&&r.life<3&&Math.sin(n*11)<-.46)continue;let o=r.x,a=r.z,l=r.kind==="gun",c=r.kind==="aid",h=l?16758573:c?16734790:10025564,u=Lt(o,a)+.34+.076*Math.sin(r.id+n*3.54);if(r.organ){h=Ii[r.organ].color;let f=.299+.047*Math.sin(n*5);this.put("shell",Bt(o,u+.44,a,n,0,0,f,f*1.37,f),h);for(let m=0;m<5;m++){let g=m*Ct/5+n*2.3,x=o+Math.cos(g)*.51,p=a+Math.sin(g)*.51;this.put("shard",Bt(x,u+.412,p,g,.431,.1,.086,.264,.095),16771778)}this.glow(new ke(o,u+.644,a),1.791,h),this.ground("hoop",o,a,1.01,h,.17),this.put("pillar",Bt(o,u+1.18,a,0,0,0,1.92,2.89,1.92),h)}else if(l||c)this.ground("hoop",o,a,l?.637:.504,h,.137),this.put(l?"gun":"kit",Bt(o,u+.219,a,.302*Math.sin(n*1.71+r.id),l?-.8:0,l?.27:0,1.08)),l&&this.put("pillar",Bt(o,u+.467,a,0,0,0,1.14,1.874,1),h);else{let f=.129+.023*Math.min(r.value,6);this.put("shard",Bt(o,u,a,n*3,.22,.13,f,f*1.44,f),13959042)}this.glow(new ke(o,u,a),l?1.76:c?1.04:.724,h)}for(let r of t.shots){if(!this.v.near(r.x,r.z,4))continue;let o=r.kind==="venom"?16724924:r.kind==="acid"?13500188:r.kind==="shell"?16759088:Gt[r.kind].color,a=We(r.x,r.z,r.h),l=r.kind==="hive"?.117:r.kind==="rift"?.37:.219;if(r.kind==="saw"){this.put("sawBlade",Bt(...a.toArray(),n*28,.14,1.57,1.07),16777215),this.shadow(r.x,r.z,.47,.48,r.a),this.glow(a,1.081,16748595);continue}this.put("shell",Bt(...a.toArray(),0,0,0,l),o),this.glow(a,l*(this.crowded?3.561:5.42),o),this.line(new ke(a.x-r.dx*.85,a.y,a.z-r.dz*.85),a,.08,o),(r.kind==="venom"||r.kind==="acid")&&this.ground("hoop",r.x,r.z,.382,16730905)}for(let r of t.strikes){if(!this.v.near(r.x,r.z,6))continue;if(r.source===-4){let c=r.life*23,h=We(r.x-c*.122,r.z,c+.45);this.put("shard",Bt(...h.toArray(),.46,.021,.126,.186,.867,.164),16769201),this.line(h,h.clone().add(new ke(-.249,1.947,0)),.08,16756044),this.crowded||this.ground("hoop",r.x,r.z,r.r*.682,16764011,.131);continue}let o=r.source===-2,a=r.source===-3,l=o?2809071:a?16598984:16725025;if(this.ground("hoop",r.x,r.z,r.r,l,.143),this.ground("disk",r.x,r.z,r.r,l,.139),o&&r.life<.46){let c=r.life*15,h=We(r.x-c*.34,r.z,c);this.put("shard",Bt(...h.toArray(),0,.04,.34,.17,.416,.163),1516334),this.line(h,h.clone().add(new ke(-.54,1.59,0)),.087,13762559)}if(r.source===-1&&r.life<.472){let c=r.life*28,h=We(r.x+.264*c,r.z+.128*c,c);this.put("shard",Bt(...h.toArray(),0,.136,-.252,.137,.342,.134),16763750),this.line(h,h.clone().add(new ke(.419,1.64,.211)),.08,16770195),this.glow(h,.986,16749084)}this.ground("hoop",r.x,r.z,r.r*(1-.986*r.life/r.span),o?13893631:a?16483805:16757810,.168)}for(let r of t.zones)if(this.v.near(r.x,r.z,r.r)){if(r.kind==="bile"){this.ground("disk",r.x,r.z,r.r,6862884);for(let o=0;o<(this.crowded?2:6);o++){let a=o*2.399,l=r.x+r.r*.64*Math.sin(a),c=r.z+r.r*.64*Math.cos(a);this.ground("hoop",l,c,.16+.38*((r.life*2+o*.21)%1),12842042,.141)}this.glow(We(r.x,r.z,.26),1.89,4757284);continue}if(this.ground("disk",r.x,r.z,r.r,4849756),this.crowded)this.ground("hoop",r.x,r.z,r.r*(r.life*.732%1),13394617,.14),this.glow(We(r.x,r.z,.46),r.r*.72,9974690);else{for(let o=0;o<3;o++)this.ground("hoop",r.x,r.z,r.r*((r.life*.83+o/3)%1),16737757,.192);this.glow(We(r.x,r.z,.56),r.r*1.4,15546085)}}this.weather(t,n),this.dynamic(e)}}});function zf(){let i=new Xi({vertexColors:!0,side:Ve});return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",qt.normal_fragment_begin.replace("normal *= faceDirection;",""))},i.customProgramCacheKey=()=>"limbs-1",i}function Zy(i){let t=lo(zf(),i,!0),e=t.onBeforeCompile;return t.onBeforeCompile=n=>{e(n);let s="#include <project_vertex>";n.vertexShader=n.vertexShader.replace(s,s+`
 gl_Position.z+=projectionMatrix[3][2]*3.74/max(.1,gl_Position.w-3.74);
`)},t.customProgramCacheKey=()=>"winter-lead-1",t.userData.lead=!0,t}function jy(){return{material:zf(),hero:Ea(!0),soldier:Ea(!1),guns:km(),foes:W0(),tank:$c(),plane:xm()}}function Q0(i,t){let e=new ea(Rs[1],Rs[2],1),n=new Yr(Rs[0],1);n.position.set(...dr),n.castShadow=t,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-18,right:18,bottom:-18,top:18,near:1,far:82}),n.shadow.camera.updateProjectionMatrix(),n.shadow.bias=-42e-5,n.shadow.normalBias=.034,n.shadow.radius=1.56;let s=new Yr(Rs[3],1);return s.position.set(...Xc),i.add(e,n,n.target,s),{key:n,sky:e,fill:s}}var Ua,gh,Jy,xh,t1=ne(()=>{Zi();zn();Aa();Y0();wa();Kc();Nf();nf();pf();K0();Fe();qc();Tn();Ua=[12505807,9017774,14256743,12797490,5216684].map(i=>new It(i)),gh=O;Jy={eco:{ratio:1,area:52e4},normal:{ratio:1.53,area:1024e3},high:{ratio:2.16,area:205e4}},xh=class{constructor(t,e){this.canvas=t,this.settings=e,this.renderer=new Fc({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,stencil:!1}),this.renderer.setClearColor(9267287),this.renderer.shadowMap.type=kl,this.frustum=new ys,this.boundsSphere=new qn,this.clipMat=new le,this.iter=0,this.libs=jy(),this.libs.grafts=Fm(this.libs.guns),this.look=sm(),lo(this.libs.material,this.look,!0),this.lead=Zy(this.look),this.scene=new tr,this.scene.fog=new qo(12948850,20,50),this.camera=new ln(43,1,.3,96),this.batch=new co(this.scene,this.libs.material),this.fx=new mh(this),this.lights=Q0(this.scene,!0),this.cx=this.cz=this.cy=0,this.autoLevel="normal",this.scale=1,this.avg=0,this.frames=0,this.resetQuality(),this.terrain=null,this.gameCreated=!1}releaseBuffers(){for(let t of this.terrain?.groups3D.parts||[])t.release();for(let t of[this.scene,this.demo])t?.traverse(e=>{e.geometry?.dispose(),e.isInstancedMesh&&e.dispose()})}buildWorld(){this.terrain||(this.terrain=Wm(this.scene,this.libs,this.look))}resize(){let t=this.w=window.innerWidth,e=this.h=window.innerHeight,n=Jy[this.level],s=Math.min(n.ratio,Math.max(1.17,window.devicePixelRatio||1),Math.sqrt(n.area/(t*e)))*this.scale,r=Math.floor(t*s),o=Math.floor(e*s);(this.canvas.width!==r||this.canvas.height!==o)&&this.renderer.setSize(r,o,!1),this.camera.aspect=t/e,this.baseDistance=17.7*(this.settings.zoom==="close"?.823:this.settings.zoom==="far"?1.214:1)*Math.max(1,Math.min(1.74,.79/this.camera.aspect)),this.camera.fov=43,this.camera.updateProjectionMatrix(),this.frameDistance(this.baseDistance)}frameDistance(t){this.distance=t,this.radiusX=this.distance*this.camera.aspect*.48,this.radiusZ=this.distance*.69,this.scene.fog.near=this.distance+.4,this.scene.fog.far=this.distance+16.73}resetQuality(){this.level=this.settings.quality==="auto"?this.autoLevel:this.settings.quality,this.scale=1,this.frames=0,this.avg=0,this.setDetails(),this.resize()}setDetails(){this.detail=this.level!=="eco",this.lights.key.castShadow=this.detail,this.renderer.shadowMap.enabled=this.detail,this.renderer.shadowMap.type=this.level==="high"?Ol:kl,this.renderer.shadowMap.autoUpdate=this.level==="high",this.renderer.shadowMap.needsUpdate=!0}measure(t){if(this.settings.quality!=="auto"||t>2||t<=0||(this.frames++,this.avg+=t,this.avg<2.4&&(this.avg<1.05||this.frames>15)))return;let e=this.frames/this.avg;if(this.frames=0,this.avg=0,this.fps=e,e<34)if(this.scale>.81&&e>=17)this.scale=.8;else if(this.level!=="eco")this.level=this.autoLevel="eco",this.setDetails(),this.scale=e<14?.83:1;else if(this.scale>.74)this.scale=.72;else return;else if(e>56&&this.scale<1)this.scale=Math.min(1,this.scale+.08);else return;this.resize()}near(t,e,n=1){return Math.abs(t-this.cx)<this.radiusX+n&&Math.abs(e-this.cz)<this.radiusZ+n}focus(t,e,n=!1){let s=t.player,r=n?1:1-Math.exp(-e*8.4),o=s.trigger?.58:.31,a=t.foes.find(y=>he(y.kind)&&!y.dead),l=this.camera.aspect,c=this.baseDistance,h=a?a.x-s.x:0,u=a?a.z-s.z:0,f=a?1-se(15.5,25.5,Math.hypot(h,u)):0,m=Math.max(Math.abs(h)*2.18/l,u*1.64+5,-u*1.29+5),g=Yt(m,c*(l<.84?1.13:1.192),Math.min(44,c*1.44)),x=dn(c,g,f);(Math.abs(x-this.distance)>.022||n)&&this.frameDistance(dn(this.distance,x,n?1:1-Math.exp(-e*2.96)));let p=Math.min(4.94,x*l*.178),d=Yt(h*.431,-p,p),w=Yt(u*(u>0?.562:.416)-.241-(a?.fly||0)*.315,-x*.169,x*.248),T=dn(Math.sin(s.a)*o,d,f),_=dn(Math.cos(s.a)*o-1.19,w,f);this.cx=dn(this.cx,s.x+T,r),this.cz=dn(this.cz,s.z+_,r),this.cy=dn(this.cy,Lt(s.x,s.z)*.47+.47+s.h*.16+.65*f,r);let S=this.fx.shake;this.fx.shake=Math.max(0,S-e*.85),this.settings.shake===!1&&(S=0);let v=this.cx+(Math.random()-.5)*S*2,M=this.cz+(Math.random()-.5)*S*2;this.camera.position.set(v,this.cy+this.distance*.751,M+this.distance*.66),this.camera.lookAt(v,this.cy,M),this.camera.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.clipMat.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));let A=this.lights.key;A.position.set(Math.round(v*3)/3+dr[0],dr[1],Math.round(M*3)/3+dr[2]),A.target.position.set(Math.round(v*3)/3,0,Math.round(M*3)/3)}start(t){this.buildWorld(),this.fx.reset(),this.fx.tune(t),this.focus(t,0,!0),this.gameCreated=!0}project(t,e,n){let s=new gh(t,e,n).project(this.camera);return[(s.x+1)*this.w*.5,(1-s.y)*this.h*.5]}showActor(t,e,n=!1,s=!1){let r=this.batch,o=this.libs,a=this.fx;if(this.boundsSphere.center.set(t.x,(t.h||0)+.91,t.z),this.boundsSphere.radius=t.kind==="tank"||t.kind==="plane"?3.6:he(t.kind)?4.7:2.56,!this.frustum.intersectsSphere(this.boundsSphere))return;let l=Lt(t.x,t.z),c=s?1.119:t.size||1,h=Bt(t.x,l+(t.h||0),t.z,t.a,0,0,c),u=t.flash>.038?Vt(16764858,2.04):t.chill>0?Vt(9426431,2.54):t.corrosion>0?Vt(9961330,1.64):t.elite?Vt(16758408,1.56):s?Vt(16772547,1.65):16777215,f=(m,g)=>r.put(m,g,u,s?this.lead:this.libs.material);s||t.kind==="soldier"?(a.shadow(t.x,t.z,.646,.693,t.a),Fs(f,o,t,e,h,s)):n?(t.kind==="tank"?a.shadow(t.x,t.z,1.889,2.78,t.a):a.shadow(t.x-1.2,t.z+1.24,2.671,1.2,t.a),ef(f,o,t,e,h)):(a.shadow(t.x,t.z,t.r*1.61,t.r*1.8,t.a),ph(f,o,t,e,h,!1,!this.detail||Ge(t.x-this.cx,t.z-this.cz)>182),t.burn>0&&a.fire(t.x,t.z,t.h+.521,t.r*1.61,e+t.id,!1))}airCover(t,e){if(!t?.pass)return;let n=t.pass===1?1:-1,s=t.age-.25-(t.pass-1)*2.9,r=t.from+n*(s-.94)*17.45,o=t.line+.9*s;if(s>2.7||!this.near(r,o,5))return;let a=4.22+Math.max(0,s-1)*1.22,l=Bt(r,a,o,n*1.519,0,-n*.19,1.114);if(this.fx.shadow(r+1.74,o+1.29,2.86,1.92,n*1.519,1119267),ef((c,h)=>this.batch.put(c,h),this.libs,{kind:"plane",id:76},e,l),this.fx.glow(new gh(r-n*1.86,a,o),.73,16741910),this.detail)for(let c of[-1,1]){let h=new gh(2.28*c,0,.184).applyMatrix4(jt(l,0,0,0,0,0,.302*Math.sin(e*1.3+76)));this.fx.line(h,h.clone().add(new gh(-n*3,-.067,-.13)),.026,12116712)}}fallen(t,e){let n=Ne(t.player.z);for(let s=Math.max(1,n-1);s<=n+1;s++){let r=Nn(t,s);if(t.front.records[s])for(let o of fn(s).guards){if(r[o.key]!==0||!this.near(o.x,o.z,2)||o.kind!=="soldier"||t.corpses.some(l=>l.key===o.key))continue;let a=Bt(o.x,Lt(o.x,o.z)+.173,o.z,o.x*1.777,1.526,.24);Fs((l,c)=>this.batch.put(l,c,10066329),this.libs,{...o,h:0,a:o.dir,id:1},e,a,!1,!0),this.fx.shadow(o.x,o.z,.76,1.07,0,6363925)}}}render(t,e){this.focus(t,e);let n=t.player,s=t.time,r=this.fx;r.tune(t),this.look.strength.value=this.settings.print??(this.settings.style==="light"?0:1.13);let o=-this.cz,a=this.look.heat.value=lm(this.cz);this.scene.fog.color.copy(Ua[0]).lerp(Ua[1],se(32,74,o)).lerp(Ua[2],se(75,120,o)).lerp(Ua[3],se(116,195,o)).lerp(Ua[4],se(188,224,o)*(1-a)),this.lights.key.color.copy(Rs[0]),this.lights.key.color.g*=1-.46*a,this.lights.key.color.b*=1-.43*a,this.terrain.update(this),this.level==="normal"&&(this.iter++%2===0||e===0)&&(this.renderer.shadowMap.needsUpdate=!0),this.batch.start(),this.fallen(t,s);for(let l of t.corpses){if(!this.near(l.x,l.z))continue;let c=Bt(l.x,Lt(l.x,l.z)+.103,l.z,l.a,.09,0,l.size);l.kind==="soldier"?Fs((h,u)=>this.batch.put(h,u,10066329),this.libs,{...l,h:0,id:1},s,jt(c,0,.031,0,0,1.56,0),!1,!0):this.libs.foes[l.kind]&&this.batch.put(this.libs.foes[l.kind].body,jt(c,0,.056,0,0,Math.PI,.12,.774,.476,.782),12030599),r.shadow(l.x,l.z,.66,.92,0,6626837)}for(let l of t.allies)this.near(l.x,l.z,5)&&this.showActor(l,s,!0);for(let l of t.foes)this.near(l.x,l.z,3.54)&&this.showActor(l,s);this.libs.grafts.configure(n.form,t.forms),this.showActor(n,s,!0,!0),this.airCover(t.front.air,s),r.ground("hoop",n.x,n.z,.809,16771234,.169),n.invul>.02&&r.ground("hoop",n.x,n.z,.948,8582911,.251),r.world(t,e),this.batch.end(),this.renderer.render(this.scene,this.camera)}showcase(t,e,n=0,s=null){this.demo||X0(this,zf,Q0),q0(this,t,e,n,s)}}});var Na,vh,e1=ne(()=>{Fe();Cf();Na=i=>document.getElementById(i),vh=class{constructor(t,e,n){this.active=t,this.view=e,this.engage=n,this.sticks=new Map,this.keys=new Set,this.jump=!1,this.tap=null,this.i=Af();let s=Na("pad");this.pad=s;for(let r of["move","aim"]){let o=Na(r+"Zone");o.addEventListener("pointerdown",a=>this.down(a,r)),o.addEventListener("pointermove",a=>this.move(a)),o.addEventListener("pointerup",a=>this.up(a,!0)),o.addEventListener("lostpointercapture",a=>this.up(a,!1)),o.addEventListener("pointercancel",a=>this.up(a,!1))}Na("jump").addEventListener("pointerdown",r=>{this.active()&&(r.preventDefault(),this.engage(),this.jump=!0)}),s.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("keydown",r=>{this.active()&&(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft","KeyW","KeyS","KeyA","KeyD","KeyF"].includes(r.code)&&r.preventDefault(),r.code==="Space"&&!r.repeat&&(this.jump=!0),this.keys.add(r.code))}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("resize",()=>this.clear())}down(t,e){if(!this.active())return;t.preventDefault(),this.engage();let n=t.pointerType==="mouse",s=n&&t.button===0;if(n&&t.button!==0&&t.button!==2)return;let r=Na(e+"Stick"),o=r.getBoundingClientRect(),a=o.left+o.width*.5,l=o.top+o.height*.5,c=Math.hypot(t.clientX-a,t.clientY-l),h=c<=o.width*.61;n&&!h&&(e="aim",r=Na("aimStick"));for(let f of this.sticks.values())if(f.key===e)return;t.currentTarget.setPointerCapture(t.pointerId),(e==="aim"||!h)&&(a=t.clientX,l=t.clientY);let u={key:e,el:r,x:a,y:l,r:o.width*.33,abs:s&&!h,auto:n&&t.button===2,dx:0,dz:0,yaw:0,manual:!1,sampled:!1,start:performance.now()};r.classList.add("engaged"),this.sticks.set(t.pointerId,u),this.move(t)}move(t){let e=this.sticks.get(t.pointerId);if(!e)return;let n=t.clientX-e.x,s=t.clientY-e.y;if(e.abs){let a=this.view();n=t.clientX-a[0],s=t.clientY-a[1]}let r=Math.hypot(n,s),o=e.abs?1:Yt((r/e.r-.12)/.88,0,1);e.key==="aim"&&(e.manual=!e.auto&&(r>e.r*.24||e.abs),e.manual?e.yaw=Zn(n,s/.751):o=0),e.dx=o*n/(r||1),e.dz=o*s/(r||1),e.el.firstElementChild.nextElementSibling.style.transform="translate("+e.dx*e.r+"px,"+e.dz*e.r+"px)"}up(t,e){let n=this.sticks.get(t.pointerId);n&&(e&&this.active()&&n.key==="aim"&&!n.sampled&&(this.tap={manual:n.manual,yaw:n.yaw}),this.sticks.delete(t.pointerId),n.el.classList.remove("engaged"),n.el.lastElementChild.style.transform="")}sample(){let t=this.keys,e=+(t.has("KeyD")||t.has("ArrowRight"))-+(t.has("KeyA")||t.has("ArrowLeft")),n=+(t.has("KeyS")||t.has("ArrowDown"))-+(t.has("KeyW")||t.has("ArrowUp")),s=t.has("KeyF"),r=!1,o=0;for(let l of this.sticks.values())l.key==="move"?(e=l.dx,n=l.dz):(l.manual||performance.now()-l.start>42)&&(s=!0,r=l.manual,o=l.yaw,l.sampled=!0);this.tap&&(s=!0,r=this.tap.manual,o=this.tap.yaw,this.tap=null);let a=this.jump;return this.jump=!1,this.i={x:e,z:n,trigger:s,manual:r,yaw:o,jump:a},this.i}clear(t=!1){if(!t){for(let e of this.sticks.keys())this.up({pointerId:e},!1);this.keys.clear()}this.jump=!1,this.tap=null,this.i=Af()}}});var Ky,_h,n1=ne(()=>{Ky={breech:[.08,.31],bolt:[1.58,.291],tank:[3.58,1.871],flyover:[6.948,2.421],clicks:[10.661,.481],insect:[10.666,1.574],howl:[13.822,1.868],jaws:[17.538,.312],molt:[17.535,1.619],incoming:[20.373,.933],boom:[21.392,1.964]},_h=class{constructor(t){this.settings=t,this.buffer=null,this.ctx=null,this.live=!1,this.last={},this.musicLoading=!1}unlock(){if(!this.settings.mute){if(!this.ctx)try{let t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.bus=t.createGain(),n=t.createDynamicsCompressor();e.gain.value=.55,e.connect(n),n.connect(t.destination),n.threshold.value=-17,n.ratio.value=6,n.attack.value=.003,n.release.value=.175,this.bg=t.createGain(),this.bg.connect(t.destination),this.bg.gain.value=.001,this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);let s=this.noise.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1}catch{this.ctx=null;return}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.sync()}}sync(){let t=this.ctx;if(!t)return;let{mute:e,music:n}=this.settings,s=t.currentTime;this.bus.gain.setTargetAtTime(e||document.hidden?0:.63,s,.019),this.live&&!e&&!this.loadingFX&&!this.foley&&(this.loadingFX=!0,fetch(window.LOCAL_ASSETS?.["audio/front.ogg"]||"audio/front.ogg").then(o=>o.arrayBuffer()).then(o=>t.decodeAudioData(o)).then(o=>{this.foley=o}).catch(()=>{this.loadingFX=!1}));let r=n&&!e&&this.live&&!document.hidden;this.bg.gain.setTargetAtTime(r?.316:0,s,r?.354:.076),r&&!this.musicLoading&&!this.track&&(this.musicLoading=!0,fetch(window.LOCAL_ASSETS?.["audio/line.ogg"]||"audio/line.ogg").then(o=>o.arrayBuffer()).then(o=>t.decodeAudioData(o)).then(o=>{let a=this.track=t.createBufferSource();a.buffer=o,a.loop=!0,a.connect(this.bg),a.start()}).catch(()=>{this.musicLoading=!1}))}sample(t,e,n=1,s=0,r=s){if(!this.foley)return!1;let o=this.ctx,[a,l]=Ky[t],c=l/n,h=o.currentTime,u=o.createBufferSource(),f=o.createGain();if(u.buffer=this.foley,u.playbackRate.value=n,f.gain.setValueAtTime(e,h),f.gain.setValueAtTime(e,h+c*.718),f.gain.exponentialRampToValueAtTime(1e-4,h+c),u.connect(f),(s||r)&&o.createStereoPanner){let m=o.createStereoPanner();m.pan.setValueAtTime(s,h),m.pan.linearRampToValueAtTime(r,h+c*.91),f.connect(m),m.connect(this.bus)}else f.connect(this.bus);return u.start(h,a),u.stop(h+c),!0}play(t){this.live=t,this.sync()}limit(t,e){let n=this.ctx.currentTime;return n-(this.last[t]??-10)<e?!1:(this.last[t]=n,!0)}noiseFX(t,e,n,s=0,r="lowpass"){let o=this.ctx,a=o.createBufferSource(),l=o.createBiquadFilter(),c=o.createGain(),h=o.currentTime+s;a.buffer=this.noise,a.loop=!0,a.playbackRate.value=.85+Math.random()*.24,l.type=r,l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(Math.max(120,t*.22),h+n),c.gain.setValueAtTime(e,h),c.gain.exponentialRampToValueAtTime(1e-4,h+n),a.connect(l),l.connect(c),c.connect(this.bus),a.start(h,Math.random()*.18),a.stop(h+n)}tone(t,e,n,s,r="sine",o=0){let a=this.ctx,l=a.createOscillator(),c=a.createGain(),h=a.currentTime+o;l.type=r,l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(e,h+n),c.gain.setValueAtTime(1e-4,h),c.gain.exponentialRampToValueAtTime(s,h+.004),c.gain.exponentialRampToValueAtTime(1e-4,h+n),l.connect(c),c.connect(this.bus),l.start(h),l.stop(h+n+.01)}click(){this.unlock(),!(!this.ctx||this.settings.mute)&&(this.noiseFX(3200,.28,.111),this.tone(417,198,.096,.112,"triangle"))}vibrate(t){this.settings.vibrate&&navigator.vibrate&&navigator.userActivation?.hasBeenActive&&navigator.vibrate(t)}event(t,e){if(t.t==="hurt"&&this.vibrate(46),t.t==="evolve"&&this.vibrate([16,31,22]),!this.ctx||this.settings.mute)return;let n=t.kind,s=e&&t.x!=null?Math.max(-.72,Math.min(.72,(t.x-e.x)*.079)):0;switch(t.t){case"fire":{if(!this.limit("fire",.047))break;(n==="rifle"||n==="triple")&&this.limit("reload",.116)&&this.sample(Math.random()<.5?"bolt":"breech",.636,.92+Math.random()*.21),n==="cannon"&&this.sample("tank",.538,1.28),n==="bile"&&this.sample("jaws",.548,.879),n==="laser"||n==="beam"||n==="arc"?(this.tone(n==="beam"?465:1130,n==="arc"?69:145,n==="beam"?.134:.17,.136,n==="arc"?"sawtooth":"triangle"),this.noiseFX(3940,.115,.133,0,"bandpass")):n==="saw"||n==="harpoon"?(this.noiseFX(1212,.48,.271),this.tone(n==="saw"?262:183,58,n==="saw"?.603:.294,.132,"sawtooth"),this.noiseFX(3320,.173,.252,.11,"bandpass")):n==="frost"||n==="watch"?(this.tone(n==="frost"?1743:813,329,.182,.121,"triangle"),this.noiseFX(n==="frost"?6220:2456,.177,.201,.013,"bandpass")):n==="bile"||n==="mortar"?(this.noiseFX(467,.994,.419),this.tone(222,37,.314,.314),this.tone(n==="bile"?648:157,105,.3,.107,"triangle",.034)):n==="flame"?(this.noiseFX(1025,.623,.441),this.noiseFX(220,.985,.5)):n==="cannon"||n==="rift"?(this.tone(645,42,.337,.297,"triangle"),this.noiseFX(2207,.887,.59),this.tone(154,24,.55,.679)):n==="hive"||n==="bite"?(this.noiseFX(896,.537,.249),this.tone(198,51,.284,.292,"sawtooth")):(this.noiseFX(5760,.62,.093),this.tone(177+Math.random()*26,42,.164,.61),this.noiseFX(1278,n==="triple"?1.58:.95,.292),this.noiseFX(3723,.168,.086,.064,"bandpass"),n==="triple"&&this.noiseFX(1710,.872,.225,.041));break}case"ray":(t.style==="ally"||t.style==="strafe")&&this.limit("soldier",.12)&&(this.noiseFX(1637,.193,.243),this.tone(106,59,.148,.079));break;case"bite":this.limit("bite",.227)&&this.sample("jaws",.744,.81+Math.random()*.293);break;case"blast":case"tank":if(t.style==="spore"||t.style==="shock"||t.style==="blade"||!this.limit("blast",.186))break;t.t==="tank"&&this.sample("tank",.968,.884+Math.random()*.181,s),(t.style==="air"||t.style==="enemy")&&this.sample("boom",.631,1+Math.random()*.178,s),this.tone(121,25,.66,.86),this.noiseFX(1664,1.33,.64),this.noiseFX(463,.98,.857,.107);break;case"kill":this.limit("kill",.119)&&(this.noiseFX(1911,.389,.245),this.tone(198,31,.351,.124,"triangle"));break;case"spawn":(t.giant||this.limit("creature",6))&&this.live&&(t.giant||this.sample(this.limit("swarm",16)?"insect":"clicks",.229,.873+Math.random()*.171,s),this.tone(t.giant?87:149,47,.75,t.giant?.22:.054,"sawtooth"),this.noiseFX(570,.3,.638));break;case"jump":this.noiseFX(861,.57,.37),this.tone(92,262,.234,.118);break;case"land":this.noiseFX(934,.37,.197),this.tone(109,43,.176,.28);break;case"warning":if(t.incoming&&this.sample("incoming",.241,.918/t.incoming,s))break;this.tone(1580,282,.981,.13,"triangle"),this.noiseFX(2688,.137,.828);break;case"chief":this.vibrate([54,71,54]),this.sample("howl",.75,t.kind==="herald"?1.37:t.kind==="queen"?1.08:.817,s),this.noiseFX(258,1.17,1.98),this.tone(84,27,1.94,.57,"triangle"),this.tone(73,31,1.36,.16,"sawtooth",.16);break;case"pulse":this.tone(927,211,.52,.152,"triangle"),this.noiseFX(2555,.307,.38);break;case"burst":this.tone(343,81,.246,.12,"sawtooth");break;case"radio":this.noiseFX(3820,.25,.52,0,"bandpass"),this.tone(1245,1190,.097,.121,"square",.048),this.tone(1245,1180,.184,.106,"square",.19),this.noiseFX(2270,.317,.48,.347,"bandpass");break;case"plane":if(this.limit("flyover",1.3)){let r=(t.dir||1)*.846;this.sample("flyover",1.64,.895,-r,r)}this.noiseFX(683,.342,.821),this.tone(194,81,1.6,.035,"sawtooth"),this.tone(139,67,1.45,.068,"sawtooth",.66),this.noiseFX(942,.38,1.42,.675);break;case"hurt":this.noiseFX(787,.98,.392),this.tone(197,41,.378,.33,"triangle");break;case"clear":case"evolve":t.t==="evolve"&&this.sample("molt",.942,1.183),this.tone(226,996,.475,.13,"triangle"),this.noiseFX(2892,.246,.619);break;case"pickup":this.limit("pickup",.084)&&(this.tone(n==="bio"?882:482,n==="aid"?1343:1642,n==="bio"?.117:.261,n==="bio"?.068:.136),n==="gun"&&this.noiseFX(2277,.42,.122,.074));break;case"end":this.tone(106,28,1.553,.45),this.noiseFX(1907,.669,.753);break}}}});function yh(i,t){oe(i).style.transform="scaleX("+Yt(t,0,1).toFixed(3)+")"}var Xe,Mh,i1=ne(()=>{Fe();On();Pa();Tn();oh();Xe=(i,t)=>{let e=oe(i);t=String(t),e.textContent!==t&&(e.textContent=t)};Mh=class{constructor(t,e){this.v=t,this.settings=e,this.ctx=oe("markers").getContext("2d"),this.resize(),this.reset()}reset(){this.points=[],this.damaged=0,this.hintTime=0,this.fired=!1,this.stepped=!1,this.guided=!1,oe("alert").className="",oe("wound").style.opacity=0}size(){return this.v.w>this.v.h?Yt(this.v.h*.021,11,20):Yt(this.v.w*.031,11,20)}resize(){let t=this.ctx.canvas,e=this.v.w,n=this.v.h,s=Math.min(1.6,window.devicePixelRatio||1,Math.sqrt(17e5/(e*n)));t.width=Math.ceil(e*s),t.height=Math.ceil(n*s),this.ctx.setTransform(s,0,0,s,0,0)}event(t){if(t.t==="number"&&(this.settings.numbers||t.heal)){let e=this.points,n=this.v.fx.crowded,s=e.find(r=>r.life>(n?.273:.399)&&r.heal===t.heal&&(t.id!==void 0?r.id===t.id:Ge(r.x-t.x,r.z-t.z)<.58));if(s){s.amount+=t.amount,s.crit||(s.crit=t.crit),s.x=t.x,s.z=t.z;return}e.length>=(n?11:19)&&e.shift(),e.push({...t,dx:Math.random()*15-7.5,life:.623})}t.t==="hurt"&&(this.damaged=.367),t.t==="notice"&&this.say(t.text,t.k),t.t==="sector"&&this.say(t.title,"sector"),t.t==="clear"&&this.say("Волна "+ti(t.n)+" отбита","evolve"),t.t==="wave"&&!t.boss&&this.say("Волна "+ti(t.n)),t.t==="fire"&&(this.fired=!0)}say(t,e=""){let n=oe("alert");n.className="",n.textContent=t,n.offsetWidth,n.className=e+" visible"}sync(t,e){let n=t.player;Xe("currentHp",Math.ceil(n.hp)),Xe("maxHp","/ "+n.maxHp),Xe("amount",t.range?t.forms.length+"/"+xe.length:t.xp+"/"+t.need),yh("hpBar",n.hp/n.maxHp),yh("bioBar",t.range?t.forms.length/xe.length:t.xp/t.need),Xe("gunName",Gt[n.form].short||Gt[n.form].name),Xe("gunLevel",t.range?"Сборка":"Ур. "+ti(t.level)),Xe("formCount",t.forms.length>1?"×"+t.forms.length:""),t.range?(Xe("wave","ПОЛИГОН"),Xe("waveInfo",zs[t.range.lane]+" ›"),yh("waveBar",t.foes.length/t.total),Xe("location","урона/с"),Xe("distance",Pi(t.range.dps))):(Xe("wave","ВОЛНА "+ti(t.wave)),Xe("waveInfo",t.phase==="rest"?"Отдых · "+Math.ceil(t.rest)+" с":"Врагов "+(Math.max(0,t.total-t.spawned)+t.foes.length)),yh("waveBar",t.phase==="rest"?t.rest/(t.restSpan||5):(t.spawned-t.foes.length)/t.total),Xe("location",Es(n.z)),Xe("distance",n.z>1?"−"+Math.floor(n.z)+" м":Math.max(0,Math.floor(-n.z))+" м"));for(let o of["queen","herald","boss"])oe("mark-"+o).hidden=!n.organs[o];Xe("pts",Pi(t.range?t.range.total:t.score)),Xe("kills",t.kills),Xe("combo",t.combo>=3?"×"+t.combo:"");let s=t.foes.find(o=>he(o.kind));oe("bossBar").hidden=!s,s&&(Xe("chiefName",en[s.kind].name),Xe("weak",s.exposed>0?"+75% урона":""),oe("bossBar").classList.toggle("weak",s.exposed>0),oe("bossBar").querySelector("i").style.transform="scaleX("+s.hp/s.maxHp+")"),oe("jump").style.setProperty("--cd",Math.ceil(100*n.jumpCD/1.12)+"%"),this.damaged=Math.max(0,this.damaged-e),oe("wound").style.opacity=String(Math.max(this.damaged*2.46,n.hp/n.maxHp<.25?.23+.16*Math.sin(t.time*5):0)),n.motion>.1&&(this.stepped=!0),this.hintTime+=e;let r="";if(t.range&&this.hintTime<7)r=this.hintTime<3.5?"Смена мишени — кнопка «Полигон»":"Сборка — оружие под здоровьем";else if(!t.range&&t.wave===1&&!this.guided){let o=matchMedia("(pointer:coarse)").matches;!this.fired&&this.hintTime<5.4?r=o?"Зажми правый стик для автоогня":"Удерживай F или стреляй мышью":this.hintTime<10&&t.level===1?r=o?"Левым стиком иди к золотому оружию":"Подойди к золотому оружию · WASD":t.level>1&&this.hintTime<11?r="Собирай зелёные останки":this.hintTime<17&&n.z>-20?r="Вверх к постам · Вниз к медпункту":this.hintTime<24&&t.front.posts===0&&n.z<-20&&(r="Голубой круг вызывает авиацию")}Xe("tips",s?"":r)}waypoint(t,e,n){let s=this.v,r=s.w,o=s.h,a=t.player,l=Bc(t),c=l.x-a.x,h=l.z-a.z,u=Math.hypot(c,h),f=l.kind==="medic",m=l.kind==="cache";if(u>48||!f&&a.z>3||t.foes.some(D=>he(D.kind))&&u>17)return;let g=n*.798,x=n*1.5,p=m?"#ffd167":"#98f2f1",d="#0d2430",[w,T]=s.project(l.x,Lt(l.x,l.z)+2.54,l.z),_=w<x||w>r-x||T<.11*o||T>o-x||h>s.distance*.52,S=Math.atan2(h*.751,c),v=r<o,M=w,A=T;if(_){let D=Math.cos(S),F=Math.sin(S),H=Math.min((r*.5-x)/(Math.abs(D)||.001),(o*.5-x)/(Math.abs(F)||.001));if(M=r*.5+H*D,A=o*.5+H*F,A<o*.3){let X=v?o*.139:Math.max(n*6.9,o*.148);A=Math.max(A,X),!v&&M>r*.39&&M<r*.61&&(M=r*(c<0?.346:.654))}else v&&A>o*.75?A=o*.73:A>o*.6&&Math.abs(M/r-.5)>.257&&(A=o*.59)}M=Yt(M,n*2.2,r-n*2.2),A=Yt(A,n*1.42,o-n*1.42);let y=u<10?f?"Медпункт":m?"Оружие":"Связь":Math.round(u)+" м";e.save(),e.translate(Math.round(M),Math.round(A)),e.textAlign="center",e.textBaseline="middle",e.font="700 "+Math.round(n*1.02)+"px Os,sans-serif";let b=e.measureText(y).width,P=(M>r*.5?1:-1)<0?-g*1.28-b-n*.55:g*1.1;e.fillStyle="#0d232de2",e.fillRect(P,-g,b+n*.69,2*g),e.fillStyle=p,e.fillText(y,P+b*.5+n*.345,-.2),e.fillStyle=d,e.lineWidth=1.26,e.strokeStyle=p,e.beginPath(),e.moveTo(0,-g*1.31),e.lineTo(g*1.31,0),e.lineTo(0,g*1.31),e.lineTo(-g*1.31,0),e.closePath(),e.fill(),e.stroke(),e.fillStyle=p,f?(e.fillRect(-g*.161,-g*.611,g*.322,g*1.222),e.fillRect(-g*.611,-g*.161,g*1.222,g*.322)):m?(e.fillRect(-g*.53,-g*.31,g*1.06,g*.34),e.fillRect(-g*.32,0,g*.23,g*.44)):(e.fillRect(-g*.36,-g*.61,g*.16,g*1.202),e.beginPath(),e.moveTo(-g*.286,-g*.61),e.lineTo(g*.663,-g*.311),e.lineTo(-g*.286,0),e.closePath(),e.fill()),_&&(e.rotate(S),e.beginPath(),e.moveTo(g*2.21,0),e.lineTo(g*1.38,-g*.56),e.lineTo(g*1.38,g*.56),e.closePath(),e.strokeStyle=d,e.lineWidth=2.1,e.stroke(),e.fill()),e.restore()}draw(t,e,n){let s=this.ctx,r=this.v,o=r.w,a=r.h,l=t.player,c=this.size();s.clearRect(0,0,o,a);let[h,u]=r.project(l.x,Lt(l.x,l.z)+l.h+1.154,l.z),f=Math.max(c*1.44,a*1.33/r.distance),m=(p,d,w=!1)=>{let[T,_]=r.project(p.x,Lt(p.x,p.z)+d,p.z);Math.abs(T-h)<f&&Math.abs(_-u)<f&&(_=u-f);let S=l.target===p.id,v=Yt(p.r*1.72,.91,2.37)*c;if(w&&(s.beginPath(),s.moveTo(T-c*.326,_-c*.27),s.lineTo(T,_),s.lineTo(T+c*.326,_-c*.27),s.lineWidth=c*.295,s.strokeStyle="#22201faf",s.stroke(),s.lineWidth=c*.146,s.strokeStyle="#9dedff",s.stroke()),p.hp<p.maxHp&&!he(p.kind)&&(!w||p.hp/p.maxHp<.75)){let M=T-v,A=Math.max(2,c*.17);s.fillStyle="#1d1b19dc",s.fillRect(M-1,_+2,v*2+2,A+2),s.fillStyle=w?"#84dbea":p.elite?"#ffad2b":"#ff4624",s.fillRect(M,_+3,v*2*(p.hp/p.maxHp),A)}if(S){let[M,A]=r.project(p.x,Lt(p.x,p.z)+p.h+p.r,p.z),y=c*(p.r*1.74+.67);for(let b=0;b<4;b++){let R=b*Math.PI/2+Math.PI/4;s.beginPath(),s.arc(M,A,y,R-.29,R+.29),s.lineWidth=3.6,s.strokeStyle="#301c11af",s.stroke(),s.lineWidth=1.82,s.strokeStyle="#ffefb7",s.stroke()}}};if(n?.manual&&l.trigger){let p=Math.sin(l.a),d=Math.cos(l.a),w=_r(l.form,l,t.forms),[T,_]=r.project(l.x,Lt(l.x,l.z)+l.h+.98,l.z),[S,v]=r.project(l.x+w*p,Lt(l.x,l.z)+l.h+.98,l.z+w*d);s.beginPath(),s.moveTo(T+.07*(S-T),_+.07*(v-_)),s.lineTo(S,v),s.setLineDash([4,6]),s.strokeStyle="#ffefb69a",s.lineWidth=1.72,s.stroke(),s.setLineDash([])}for(let p of t.allies)r.near(p.x,p.z)&&m(p,p.h+(p.kind==="tank"?2.953:p.kind==="plane"?1.064:2.488),!0);for(let p of t.foes){let d=p.fly?p.h+1.072:p.r*(p.kind==="demon"||p.kind==="titan"||p.kind==="boss"?4.884:2.59);if(r.near(p.x,p.z)&&p.age>.08&&m(p,d),t.range||t.total-t.spawned+t.foes.length<=3||he(p.kind)){let[w,T]=r.project(p.x,Lt(p.x,p.z)+p.h+.8,p.z),_=he(p.kind),S=o>a,v=S?a*.182:a*.13,M=_?S?a*.826:a*.779:a*.909;if(w>0&&w<o&&T>v&&T<M&&p.z<r.camera.position.z)continue;let A=Math.atan2((p.z-l.z)*.751,p.x-l.x),y=Math.sin(A)<0?a/2-v:M-a/2,b=Math.min((o/2-19)/(Math.abs(Math.cos(A))||.001),y/(Math.abs(Math.sin(A))||.001));s.save(),s.translate(o/2+b*Math.cos(A),a/2+b*Math.sin(A)),s.rotate(A),_&&(s.beginPath(),s.arc(0,0,c*1.173,0,Ct),s.fillStyle="#20141ce8",s.fill(),s.strokeStyle="#ffcc8c",s.lineWidth=1.29,s.stroke()),s.beginPath(),s.moveTo(9,0),s.lineTo(-6,-7),s.lineTo(-6,7),s.closePath(),s.fillStyle="#ff5527",s.fill(),s.strokeStyle="#421209",s.lineWidth=1.33,s.stroke(),s.restore()}}for(let p of t.strikes){if(p.source===-4||!r.near(p.x,p.z,p.r+2)||p.z>r.camera.position.z)continue;let[d,w]=r.project(p.x,Lt(p.x,p.z)+.1,p.z),T=Math.max(1,r.project(p.x+p.r,Lt(p.x,p.z)+.1,p.z)[0]-d),_=p.source===-2,S=p.source===-3;_&&s.setLineDash([8,6]),s.beginPath(),s.ellipse(d,w,T,T*.79,0,0,Ct),s.lineWidth=_?1.65:2.08,s.strokeStyle=_?"#9efbff":S?"#ff48b9":"#f43a25",s.stroke(),_?s.setLineDash([]):(s.fillStyle=S?"#fa128120":"#fc42172b",s.fill(),p.life<.32&&(s.fillStyle="#ffebca",s.fillRect(d-1,w-c*.65,2,c*.87),s.fillRect(d-1,w+c*.46,2,2)))}t.range||this.waypoint(t,s,c),s.textAlign="center";let g=r.fx.crowded,x=[];for(let p=this.points.length-1;p>=0;p--){let d=this.points[p],w=d.life/.623;if((d.life-=e)<=0){this.points.splice(p,1);continue}let[T,_]=r.project(d.x,Lt(d.x,d.z)+(d.h||0)+1.73,d.z);if(T+=d.dx,_-=(1-w)*c*2.64,Math.abs(T-h)<f&&Math.abs(_-u)<f&&(_=u-f-.54*c),_<0||T<0||T>o||_>a)continue;if(g&&!d.heal){if(x.some(v=>Math.abs(v.x-T)<c*2.7&&Math.abs(v.y-_)<c*1.318))continue;x.push({x:T,y:_})}s.font="700 "+Math.round(c*(d.crit?g?1.163:1.396:g?1.026:1.135))+"px Os,sans-serif",s.globalAlpha=Math.min(1,3*w),s.fillStyle=d.heal?"#b1ff5d":d.crit?"#ffd442":"#fff2db",s.strokeStyle="#251716cd",s.lineWidth=2.97;let S=(d.heal?"+":"")+d.amount;s.strokeText(S,T,_),s.fillText(S,T,_)}s.globalAlpha=1}}});var sM={};function Sh(i,t){try{return JSON.parse(localStorage.getItem(Of+i))??t}catch{return t}}function To(i,t){try{return t===null?localStorage.removeItem(Of+i):localStorage.setItem(Of+i,JSON.stringify(t)),!0}catch{return!1}}function Va(){let i=document.querySelector(".install-row");i&&(i.hidden=!So);let t=oe("offlineStatus");t&&(t.textContent=window.LOCAL_ASSETS?"Автономный файл":navigator.serviceWorker?.controller?"Доступно без сети":"")}function Eo(){if(_o?.destroy(),_o=null,!(!window.CloseWatcher||!matchMedia("(pointer:coarse)").matches||ye==="home"&&!Pt))try{_o=new CloseWatcher,_o.onclose=()=>{_o=null,ye==="archive"||Pt==="pause"||Pt==="dead"||Pt==="upgrade"?(An(),Ha()):Pt?ka():ye==="battle"&&as()}}catch{}}function $f(){document.body.dataset.size=qe.size;for(let t of document.querySelectorAll('[data-action="full"]')){let e=!!document.fullscreenElement,n=e?"Свернуть":"На весь экран";t.innerHTML=Ut(e?"shrink":"expand")+(t.classList.contains("minor")?n:""),t.title=t.ariaLabel=n}let i=document.querySelector('[data-action="audio"]');i&&(i.innerHTML=Ut(qe.mute?"mute":"sound"),i.title=i.ariaLabel=qe.mute?"Включить звук":"Выключить звук"),yn.sync()}function Qy(){xi.innerHTML='<div class="panel compact"><h2>Нет WebGL 2</h2><p>Открой игру в свежем Chrome с аппаратным ускорением.</p><button class="minor" data-action="reload">Повторить</button><button class="minor" data-action="home">В меню</button></div>',Ae(xi,!0)}function r1(){if(Ce)return!0;try{return Ce=new xh(Ao,qe),si=new Mh(Ce,qe),!0}catch(i){return console.error(i),Qy(),!1}}function An(){if(!gt||ye!=="battle"||gt.s.range||gt.s.phase==="dead")return;let i=gt.s;!To("run",i)&&!s1&&(s1=!0,si.say("Сохранение недоступно","danger")),Ba=i,Yf=i.time}function Zf(){if(!gt||gt.s.range)return;let i=mn.forms.length;mn.forms=[...new Set([...mn.forms,...gt.s.forms])],mn.forms.length>i&&To("best",mn)}function Ha(){if(Bf++,Ui.clear(),Hn=null,document.body.classList.remove("inspecting"),Fa="idle",ye="home",Pt="",bh=!1,Ae(os,!0),Ae(wo,!1),Ae(_i,!1),Ae(xi,!1),Ae(Ao,!1),Ae(oe("markers"),!1),oe("wound").style.opacity=0,yn.play(!1),os.className="",Eo(),os.innerHTML=f0(mn,Ba,qe),!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let i=0;i<38;i++){let t=document.createElement("i");t.style.cssText="left:"+Math.random()*100+"%;top:"+(-10+Math.random()*89)+"%;--s:"+(1+Math.random()*1.95)+"px;--d:-"+Math.random()*7+"s;--t:"+(3+Math.random()*4)+"s",oe("embers").append(t)}$f()}function Di(i,t){Pt==="assembly"&&i!=="assembly"&&a1(),Ui.clear(i==="upgrade"),Pt=i,_i.innerHTML=t,Ae(_i,!0),yn.play(!1),document.activeElement?.blur(),Va(),Eo()}function ka(){if(ye==="battle"){if(gt.s.phase==="dead")return;if(gt.s.range&&!gt.s.practiced&&Pt==="assembly"){Ha();return}if(gt.s.offering){Di("upgrade",rh(gt.s));return}Pt==="pause"||(Pt==="map"||Pt==="assembly")&&qf?wh():as()}else Pt="",Ae(_i,!1),Eo()}function as(){ye!=="battle"||gt.s.phase==="dead"||gt.s.offering||(An(),Di("pause",m0(gt.s)))}function o1(){if(!(!gt||gt.s.phase==="dead"||gt.s.offering||ye!=="battle")){if(gt.s.range){l1();return}qf=!Pt,An(),Di("map",M0(gt.s)),Oa=ah(gt.s,0)??0}}function a1(){document.body.classList.remove("inspecting"),Hn=null,ii=null,gt&&Th(0,0)}function Bs(i,t=null){if(!gt||ye!=="battle"||gt.s.phase==="dead"||gt.s.offering)return;let e=Pt!=="assembly";if(!e&&i){if(gt.s.range){if(!xf(gt,i))return}else if(!gt.setBase(i,!0))return}e&&(qf=!Pt);let n=t==null?null:yf(gt.s).find(l=>t===""||l.id===+t),s=e||!!n!=!!Hn?.sample,r=s?0:oe("components").scrollTop;if(An(),Di("assembly",v0(gt.s,n)),document.body.classList.add("inspecting"),oe("components").scrollTop=r,s){let l=oe("components"),c=l.querySelector(".fitted");c&&c.offsetTop+c.offsetHeight>l.clientHeight&&(l.scrollTop=Math.max(0,c.offsetTop-1))}let o=oe("benchDrag"),a=n?.base??gt.s.player.form;h1(o,a),Hn={rect:o.getBoundingClientRect(),base:a,sample:n,forms:n?["rifle",n.a,n.b]:gt.s.forms},document.fonts.ready.then(()=>{Hn&&(Hn.rect=oe("benchDrag").getBoundingClientRect())}),Li()}function l1(){if(!gt?.s.range)return;let i=gt.s;vf(gt,i.range.lane+1),Ce.start(i),si.reset(),si.say(zs[i.range.lane],"sector"),Pt==="pause"&&(Th(0,0),as())}function tM(i,t){if(!gt?.s.range||Pt!=="assembly")return;let e=gt.s;if(i==="testGun"){if(Hn.sample){let{a:n,b:s,base:r}=Hn.sample;Ri(gt,[n,s],r)}e.practiced=!0,To("range",{forms:e.forms,base:e.player.form}),Ce.start(e),si.reset(),wh();return}i==="strip"&&Ri(gt,["rifle"],"rifle"),i==="all"&&Ri(gt,xe,e.player.form),i==="attach"&&Ri(gt,[...e.forms,t],e.player.form),i==="detach"&&xf(gt,t,!0),Bs(),i==="strip"&&(oe("components").scrollTop=0)}function wh(){Vs||!gt||gt.s.phase==="dead"||gt.s.offering||(Pt==="assembly"&&a1(),Ui.clear(Pt==="upgrade"),Ae(_i,!1),Pt="",yn.play(!0),Hs=vi(),yo=0,Eo(),Li())}async function za(i=!1,t=!1){if(Fa==="loading"||Vs)return;Fa="loading";let e=++Bf;if(Ae(xi,!0),xi.innerHTML='<div class="loading-mark">★</div><span>'+(t?"НА ПОЛИГОН":"НА ПЕРЕДОВУЮ")+"</span>",await eM(),e!==Bf)return;if(!r1()){Fa="idle";return}let n=new ch(i?Ba:null);if(t){let r=t===!0?Sh("range",null):typeof t=="object"?t:null;e0(n,typeof t=="string"?t:null),r&&Ri(n,r.forms,r.base)}gt=n,wo.classList.toggle("practicing",!!t);let s=wo.querySelector(".wave-label");s.ariaLabel=t?"Сменить мишень":"Карта фронта",s.querySelector(".icon").outerHTML=Ut(t?"cross":"map"),ye="battle",Pt="",Ae(_i,!1),Ae(os,!1),Ae(wo,!0),Ae(Ao,!0),Ae(oe("markers"),!0),Ui.clear(),si.reset(),Ce.resize(),si.resize(),Ce.start(n.s),yn.play(!0),Hs=vi(),yo=0,Yf=n.s.time,Fa="ready",An(),Th(0,0),t?Bs():n.s.offering||Eo(),Ae(xi,!1),Hs=vi(),document.hidden&&as(),Li()}function c1(){for(let i of gt.fx)Ce.fx.event(i),yn.event(i,gt.s.player),si.event(i);gt.fx.length=0}function nM(){let i=gt.s;Zf();let t=i.score>mn.score;mn.distance=Math.max(mn.distance||0,Math.floor(i.front.best)),mn.score=Math.max(mn.score,i.score),mn.wave=Math.max(mn.wave,i.wave),To("best",mn),To("run",null),Ba=null,Di("dead",x0(i,mn.score,t))}function Th(i,t){let e=gt.s;for(yo+=i;yo>=hh;)if(gt.step(hh,Ui.sample()),yo-=hh,e.offering&&qe.autoPick&&e.phase!=="dead"&&gt.chooseAuto()&&(Zf(),An()),e.offering||e.phase==="dead"){yo=0;break}c1(),Ce.render(e,i),si.sync(e,i),si.draw(e,i,Ui.i),e.phase==="dead"?nM():e.offering?(An(),Di("upgrade",rh(e)),bh=!0,setTimeout(()=>{bh=!1},165)):e.time-Yf>3.8&&An(),Pt||Ce.measure(t)}function Li(){Vf===null&&!document.hidden&&(Vf=requestAnimationFrame(iM))}function iM(i){Vf=null;let t=Math.max(0,(i-Hs)*.001),e=Math.min(.117,t);if(document.hidden||Vs)return;let n=Pt==="assembly"||ye==="archive";if(((qe.quality==="eco"||n&&ii==null&&i-bo>1200)&&t<.03||qe.quality==="auto"&&t<.0103)&&(n||ye==="battle"&&!Pt)){Li();return}Hs=i,Pt==="assembly"&&Hn?(Ce.showcase(Hn.base,i*.001,Mo,Hn),Li()):ye==="archive"?(!ii&&i-bo>1700&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(Mo+=e*.199),Ce.showcase(Xf,i*.001,Mo),Li()):ye==="battle"&&!Pt&&(Th(e,t),Pt||Li())}function Hf(){if(ye!=="archive")return;let i=os.querySelector(".archive-head"),t=os.querySelector(".archive-info");Ce.galleryRect={top:i.getBoundingClientRect().bottom+9,bottom:t.getBoundingClientRect().top-6}}function Gf(i="hero"){Vs||!r1()||(Xf=i,bo=vi(),Mo=0,ii=null,ye="archive",Pt="",Ae(os,!0),Ae(Ao,!0),Ae(_i,!1),Ae(wo,!1),Ae(oe("markers"),!1),os.className="archive",os.innerHTML=_0(i,mn.forms),h1(oe("dragModel"),i),Hf(),document.fonts.ready.then(Hf),Hs=vi(),Eo(),Li())}function h1(i,t){let e=0;ii=null,Mo=0,bo=vi(),Ce.actedAt=null,i.addEventListener("pointerdown",s=>{i.setPointerCapture(s.pointerId),ii=s.clientX,e=0}),i.addEventListener("pointermove",s=>{ii!=null&&(e+=Math.abs(s.clientX-ii),Mo+=(s.clientX-ii)*.014,ii=s.clientX,bo=vi())});let n=s=>{ii!=null&&e<7&&s.type==="pointerup"&&(yn.unlock(),Ce.actedAt=vi()*.001,Gt[t]||t==="hero"?yn.event({t:"fire",kind:t==="hero"?"rifle":t}):yn.event({t:"kill"})),ii=null,bo=vi()};i.addEventListener("pointerup",n),i.addEventListener("lostpointercapture",n)}function Wf(i){Gf(Mr[(Mr.indexOf(Xf)+i+Mr.length)%Mr.length])}function Eh(){!Ce||Vs||(Ce.resize(),si.resize(),Hf(),Pt==="map"&&(Oa=ah(gt.s,Oa)??0),Pt==="assembly"&&Hn?Hn.rect=oe("benchDrag").getBoundingClientRect():ye==="battle"&&Pt&&(Ce.render(gt.s,0),si.draw(gt.s,0,null)),$f())}function kf(i,t=!1){To("settings",qe),Ce&&t&&Ce.resetQuality(),Pt==="settings"&&(Di("settings",_f(qe)),_i.querySelector(".scroll").scrollTop=i),$f(),t&&Eh()}function u1(i){Pt!=="upgrade"||bh||gt.choose(+i)&&(Zf(),An(),c1(),wh())}var Of,qe,mn,Ba,yn,Ce,gt,si,ye,Pt,Fa,Bf,Xf,Mo,ii,bo,Oa,qf,Hn,So,_o,Vs,Hs,yo,Yf,bh,Vf,s1,os,wo,_i,xi,Ao,vi,Ae,Ui,eM,f1=ne(()=>{b0();E0();Pa();Cf();t1();e1();n1();i1();eh();Fe();On();oh();Of="eto-konec-v1-";qe={style:"print",autoPick:!1,quality:"auto",zoom:"mid",size:"mid",mute:!1,music:!0,shake:!0,vibrate:!0,numbers:!0,...Sh("settings",{})};["eco","normal","high","auto"].includes(qe.quality)||(qe.quality="auto");mn=w0(Sh("best",null)),Ba=T0(Sh("run",null)),yn=new _h(qe),Ce=null,gt=null,si=null,ye="home",Pt="",Fa="idle",Bf=0,Xf="hero",Mo=0,ii=null,bo=0,Oa=0,qf=!1,Hn=null,So=null,_o=null,Vs=!1;window.addEventListener("beforeinstallprompt",i=>{So=i,Va()});window.addEventListener("appinstalled",()=>{So=null,Va()});Hs=0,yo=0,Yf=0,bh=!1,Vf=null,s1=!1,os=oe("front"),wo=oe("game"),_i=oe("modal"),xi=oe("loading"),Ao=oe("world"),vi=()=>performance.now(),Ae=(i,t)=>i.hidden=!t;qm();wo.innerHTML=d0();Ui=new vh(()=>ye==="battle"&&!Pt,()=>{let i=gt.s.player;return Ce.project(i.x,Lt(i.x,i.z)+.98+i.h,i.z)},()=>yn.unlock());eM=()=>new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));document.addEventListener("click",i=>{let t=i.target.closest("button[data-action]");if(!t||t.closest("[hidden]"))return;let[e,n,s]=t.dataset.action.split("/");switch(e!=="pick"&&e!=="audio"&&yn.click(),e){case"start":za();break;case"range":za(!1,n||!0);break;case"retryBuild":Pt==="dead"&&za(!1,{forms:gt.s.forms,base:gt.s.player.form});break;case"lane":l1();break;case"testGun":case"strip":case"all":case"attach":case"detach":tM(e,n);break;case"continue":za(!0);break;case"new":Di("new",g0());break;case"settings":Di(e,_f(qe));break;case"help":Di(e,p0());break;case"back":ka();break;case"home":An(),Ha();break;case"pause":as();break;case"map":o1();break;case"assembly":Bs();break;case"core":Bs(n);break;case"links":Bs(null,n??"");break;case"loadout":Bs();break;case"pin":Pt==="assembly"&&Dm(gt.s,Number(n))&&Bs(null,n);break;case"chart":Oa=ah(gt.s,+n?Oa+Number(n):0)??0;break;case"resume":wh();break;case"archive":Gf();break;case"jumpTo":Gf(n);break;case"next":Wf(1);break;case"previous":Wf(-1);break;case"install":if(So){let r=So;So=null,Va(),r.prompt().catch(()=>{})}break;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{t.title="Открой в отдельной вкладке"});break;case"audio":qe.mute=!qe.mute,yn.click(),kf();break;case"set":qe[n]=s,kf(_i.querySelector(".scroll")?.scrollTop||0,n==="zoom"||n==="quality");break;case"toggle":qe[n]=!qe[n],yn.unlock(),kf(_i.querySelector(".scroll")?.scrollTop||0);break;case"roll":gt.reroll()&&(_i.innerHTML=rh(gt.s),An());break;case"pick":u1(n);break;case"reload":location.reload();break}});document.addEventListener("keydown",i=>{if(!i.repeat)if(i.code==="KeyE"&&ye==="battle")Pt==="assembly"?ka():(!Pt||Pt==="pause")&&Bs();else if(i.code==="KeyM"&&ye==="battle")Pt==="map"?ka():(!Pt||Pt==="pause")&&o1();else if(i.code==="Escape"||i.code==="KeyP"){if(i.code==="Escape"&&_o&&i.preventDefault(),Pt==="upgrade")return;Pt==="dead"||ye==="archive"?Ha():Pt?ka():as()}else Pt==="upgrade"&&/^Digit[123]$/.test(i.code)?u1(Number(i.key)-1):ye==="archive"&&["ArrowRight","ArrowLeft"].includes(i.code)?Wf(i.code==="ArrowLeft"?-1:1):i.code==="Enter"&&ye==="home"&&!Pt&&i.target===document.body&&(yn.click(),za(!!Ba))});window.addEventListener("resize",Eh);document.addEventListener("fullscreenchange",Eh);window.addEventListener("pagehide",()=>{Ui.clear(),An()});window.addEventListener("blur",()=>{Ui.clear(),!Pt&&ye==="battle"&&as()});document.addEventListener("visibilitychange",()=>{document.hidden?(Ui.clear(),An(),Pt||as(),yn.sync()):(Hs=vi(),(ye==="archive"||ye==="battle"&&(!Pt||Pt==="assembly"))&&Li())});Ao.addEventListener("webglcontextlost",i=>{i.preventDefault(),Vs=!0,Ui.clear(),An(),Pt||as(),Ce?.releaseBuffers(),ye!=="home"&&(xi.innerHTML='<div class="loading-mark">★</div><span>ВОССТАНОВЛЕНИЕ ГРАФИКИ</span>',Ae(xi,!0)),setTimeout(()=>{Vs&&!xi.hidden&&(xi.innerHTML='<span>Графика недоступна</span><button class="minor" data-action="reload">Перезагрузить</button>')},7e3)});Ao.addEventListener("webglcontextrestored",()=>requestAnimationFrame(()=>{Vs=!1,Ce&&(Ce.renderer.shadowMap.needsUpdate=!0,Eh()),Ae(xi,!1),Hs=vi(),Li()}));if("serviceWorker"in navigator&&location.protocol!=="file:"&&!window.LOCAL_ASSETS){navigator.serviceWorker.addEventListener("controllerchange",Va);let i=()=>navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});document.readyState==="complete"?i():window.addEventListener("load",i)}Ha()});Ih();pf();Aa();wa();if(typeof document>"u"){let i={soldier:Ea(!1),guns:{ally:lf("ally")}},t=ff();self.onmessage=({data:[e,n]})=>{let s=df(e,n,t,i),r=[];for(let o of[s.floor,s.sector])if(o)for(let a of Object.values(o))ArrayBuffer.isView(a)&&r.push(a.buffer);self.postMessage(s,r)}}else od(document.currentScript),Promise.resolve().then(()=>f1());})();
