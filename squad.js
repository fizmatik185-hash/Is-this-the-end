(()=>{var qe=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};function Op(){if(!(!Ci||go))for(;lc.length;){let[n,e]=lc.shift(),t=cc(n,e);if(!(!xo.has(t)||Wr.has(t))){go=t,Ci.postMessage([n,e]);break}}}function nu(n){if(Ci){xo=new Set(n.map(([e,t])=>cc(e,t)));for(let e of Wr.keys())xo.has(e)||Wr.delete(e);lc=n.slice(),Op()}}function Bp(n,e){return Wr.has(cc(n,e))}function Hp(n,e){let t=cc(n,e),i=Wr.get(t);return xo.delete(t),Wr.delete(t),i}function Gp(n){if(!window.Worker||!n||Ci)return;let e=()=>{ac&&(URL.revokeObjectURL(ac),ac=null)},t=()=>{Ci?.terminate(),Ci=null,go="",Wr.clear(),lc=[],xo.clear(),e()};try{let i=n.src||(ac=URL.createObjectURL(new Blob([n.textContent],{type:"text/javascript"})));Ci=new Worker(i),Ci.onerror=r=>{r.preventDefault(),t()},Ci.onmessageerror=t,Ci.onmessage=({data:r})=>{e(),xo.has(go)&&Wr.set(go,r),go="",Op()},nu([[0,-1],[0,0],[-1,-1],[1,-1],[-1,0],[1,0],[0,-2],[-1,-2],[1,-2]])}catch{t()}}var Ci,go,ac,lc,xo,Wr,cc,Vp,iu=qe(()=>{go="",lc=[],xo=new Set,Wr=new Map,cc=(n,e)=>n+"_"+e;Vp=()=>!!Ci});function ml(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function t2(n,e){return(n%e+e)%e}function su(n,e,t){return(1-t)*n+t*e}function za(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Ju(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jm(){let n=Xa("canvas");return n.style.display="block",n}function Do(n){n in Xp||(Xp[n]=!0,console.warn(n))}function Km(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function n2(){let n={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=Po(r.r),r.g=Po(r.g),r.b=Po(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Er?Ga:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Do("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Do("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ns]:{primaries:e,whitePoint:i,transfer:Ga,toXYZ:qp,fromXYZ:$p,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:qp,fromXYZ:$p,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}function _r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function lu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function hu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Is.fromArray(n,s);let a=r.x*Math.abs(Is.x)+r.y*Math.abs(Is.y)+r.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function wu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function m2(n,e,t,i,r,s,o,a){let l;if(e.side===kn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===br,a),l===null)return null;Sc.copy(a),Sc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sc);return c<t.near||c>t.far?null:{distance:c,point:Sc.clone(),object:n}}function Tc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,_c),n.getVertexPosition(l,bc),n.getVertexPosition(c,Mc);let h=m2(n,e,t,i,_c,bc,Mc,rm);if(h){let f=new F;Jr.getBarycoord(rm,_c,bc,Mc,f),r&&(h.uv=Jr.getInterpolatedAttribute(r,a,l,c,f,new it)),s&&(h.uv1=Jr.getInterpolatedAttribute(s,a,l,c,f,new it)),o&&(h.normal=Jr.getInterpolatedAttribute(o,a,l,c,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};Jr.getNormal(_c,bc,Mc,u.normal),h.face=u,h.barycoord=f}return h}function qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=qs(n[t]);for(let r in i)e[r]=i[r]}return e}function g2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ku(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}function Cc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function S2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function td(n,e,t,i){let r=k2(i);switch(t){case Xu:return n*e;case gh:return n*e/r.components*r.byteLength;case xh:return n*e/r.components*r.byteLength;case $u:return n*e*2/r.components*r.byteLength;case vh:return n*e*2/r.components*r.byteLength;case qu:return n*e*3/r.components*r.byteLength;case xi:return n*e*4/r.components*r.byteLength;case yh:return n*e*4/r.components*r.byteLength;case fl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dl:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bh:case wh:return Math.max(n,16)*Math.max(e,8)/4;case _h:case Mh:return Math.max(n,8)*Math.max(e,8)/2;case Sh:case Th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hh:case Vh:case Gh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wh:case Xh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qh:case $h:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k2(n){switch(n){case zi:case Hu:return{byteLength:1,components:1};case Bo:case Vu:case Ho:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case os:case dh:case Ui:return{byteLength:4,components:1};case Gu:case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var fm,Uu,um,eh,Nu,th,ji,br,kn,Zt,Tr,zs,Gs,Fu,Ou,dm,Qr,pm,mm,gm,xm,vm,ym,_m,bm,Ic,Pc,Mm,wm,Sm,Tm,Am,Em,Cm,Rm,Im,nh,ih,rh,Us,sh,oh,ah,lh,ch,Pm,Lm,Ar,km,Dm,zm,Um,Nm,Fm,Om,Bu,Ws,Xs,hh,fh,cl,Lo,Kr,Lc,Gn,Bm,hl,ki,uh,ss,zi,Hu,Vu,Bo,dh,os,Ui,Ho,ph,mh,Vo,Gu,Wu,Xu,qu,xi,ko,Go,gh,xh,$u,vh,yh,fl,ul,dl,pl,_h,bh,Mh,wh,Sh,Th,Ah,Eh,Ch,Rh,Ih,Ph,Lh,kh,Dh,zh,Uh,Nh,Fh,Oh,Bh,Hh,Vh,Gh,Wh,Xh,qh,$h,Va,kc,Rc,Cu,Ru,Iu,Hm,Vm,Yu,Gm,Er,an,Ns,Ga,gt,ks,Pu,Wm,Xm,qm,Zu,$m,Ym,Zm,jm,Lu,Ji,ju,Li,Wa,Mr,_n,ru,Dc,it,ti,F,ou,Wp,Je,au,Xp,qp,$p,ct,vo,zc,i2,zo,r2,cu,Ln,Ft,Uc,Yi,qa,Nc,dn,mr,Ri,hc,yo,_o,bo,Xr,qr,Rs,Ua,fc,uc,Is,s2,Na,fu,mi,gr,uu,dc,$r,du,pc,pu,Fc,ft,Mo,Ii,o2,a2,Yr,mc,Qn,Yp,Zp,ni,$a,l2,jp,wo,xr,gc,Fa,c2,h2,Jp,Kp,Qp,em,f2,So,mu,wn,Pi,vr,gu,yr,To,Ao,tm,xu,vu,yu,_u,bu,Mu,Jr,Qm,Zr,xc,Ue,bn,u2,es,gi,$t,vc,d2,Tt,Ya,Za,zt,p2,pi,Su,Eo,ei,Oa,on,Yt,nm,Ps,yc,im,_c,bc,Mc,Tu,wc,rm,Sc,Vt,ts,e0,x2,v2,Di,ja,jr,sm,om,Mn,Co,Ro,Oc,Ja,Bc,Ds,y2,Uo,Ka,Fs,Hc,Qa,Io,am,Ac,lm,_2,Ba,Ha,el,Au,b2,M2,$i,Ls,w2,Ec,ns,Zi,tl,nl,il,wr,No,Os,Bs,Wn,rl,sl,Sr,Vc,Gc,Hs,Wc,Xc,qc,ii,is,$c,Yc,Zc,ol,rs,jc,Jc,t0,Kc,Fo,al,Eu,cm,hm,ku,Vs,Du,Oo,ll,Qc,Qu,T2,ed,A2,E2,C2,R2,I2,P2,L2,zu,Pt,cw,nd=qe(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */fm=0,Uu=1,um=2,eh=0,Nu=1,th=2,ji=3,br=0,kn=1,Zt=2,Tr=0,zs=1,Gs=2,Fu=3,Ou=4,dm=5,Qr=100,pm=101,mm=102,gm=103,xm=104,vm=200,ym=201,_m=202,bm=203,Ic=204,Pc=205,Mm=206,wm=207,Sm=208,Tm=209,Am=210,Em=211,Cm=212,Rm=213,Im=214,nh=0,ih=1,rh=2,Us=3,sh=4,oh=5,ah=6,lh=7,ch=0,Pm=1,Lm=2,Ar=0,km=1,Dm=2,zm=3,Um=4,Nm=5,Fm=6,Om=7,Bu=300,Ws=301,Xs=302,hh=303,fh=304,cl=306,Lo=1e3,Kr=1001,Lc=1002,Gn=1003,Bm=1004,hl=1005,ki=1006,uh=1007,ss=1008,zi=1009,Hu=1010,Vu=1011,Bo=1012,dh=1013,os=1014,Ui=1015,Ho=1016,ph=1017,mh=1018,Vo=1020,Gu=35902,Wu=35899,Xu=1021,qu=1022,xi=1023,ko=1026,Go=1027,gh=1028,xh=1029,$u=1030,vh=1031,yh=1033,fl=33776,ul=33777,dl=33778,pl=33779,_h=35840,bh=35841,Mh=35842,wh=35843,Sh=36196,Th=37492,Ah=37496,Eh=37808,Ch=37809,Rh=37810,Ih=37811,Ph=37812,Lh=37813,kh=37814,Dh=37815,zh=37816,Uh=37817,Nh=37818,Fh=37819,Oh=37820,Bh=37821,Hh=36492,Vh=36494,Gh=36495,Wh=36283,Xh=36284,qh=36285,$h=36286,Va=2300,kc=2301,Rc=2302,Cu=2400,Ru=2401,Iu=2402,Hm=3200,Vm=3201,Yu=0,Gm=1,Er="",an="srgb",Ns="srgb-linear",Ga="linear",gt="srgb",ks=7680,Pu=519,Wm=512,Xm=513,qm=514,Zu=515,$m=516,Ym=517,Zm=518,jm=519,Lu=35044,Ji=35048,ju="300 es",Li=2e3,Wa=2001,Mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=Math.PI/180,Dc=180/Math.PI;it=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*x,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),y=Math.atan2(T,p*_);m=Math.sin(m*y)/T,a=Math.sin(a*y)/T}let v=a*_;if(l=l*m+u*v,c=c*m+d*v,h=h*m+g*v,f=f*m+x*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],u=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-a*d,e[t+2]=c*g+h*d+a*u-l*f,e[t+3]=h*g-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),u=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ou.copy(this).projectOnVector(e),this.sub(ou)}reflect(e){return this.sub(ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new F,Wp=new ti,Je=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],_=r[1],M=r[4],v=r[7],T=r[2],y=r[5],w=r[8];return s[0]=o*x+a*_+l*T,s[3]=o*m+a*M+l*y,s[6]=o*p+a*v+l*w,s[1]=c*x+h*_+f*T,s[4]=c*m+h*M+f*y,s[7]=c*p+h*v+f*w,s[2]=u*x+d*_+g*T,s[5]=u*m+d*M+g*y,s[8]=u*p+d*v+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*s,d=c*s-o*l,g=t*f+i*u+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(au.makeScale(e,t)),this}rotate(e){return this.premultiply(au.makeRotation(-e)),this}translate(e,t){return this.premultiply(au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},au=new Je;Xp={};qp=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$p=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct=n2();zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vo===void 0&&(vo=Xa("canvas")),vo.width=e.width,vo.height=e.height;let r=vo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=vo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_r(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_r(t[i]/255)*255):t[i]=_r(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i2=0,zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=ml(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lu(r[o].image)):s.push(lu(r[o]))}else s=lu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};r2=0,cu=new F,Ln=class n extends Mr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Kr,r=Kr,s=ki,o=ss,a=xi,l=zi,c=n.DEFAULT_ANISOTROPY,h=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=ml(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lo:e.x=e.x-Math.floor(e.x);break;case Kr:e.x=e.x<0?0:1;break;case Lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lo:e.y=e.y-Math.floor(e.y);break;case Kr:e.y=e.y<0?0:1;break;case Lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Bu;Ln.DEFAULT_ANISOTROPY=1;Ft=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,T=(p+1)/2,y=(h+u)/4,w=(f+x)/4,E=(g+m)/4;return M>v&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=y/i,s=w/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=y/r,s=E/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=w/s,r=E/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends Mr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Ln(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ki,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new zo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class extends Uc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qa=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Nc=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(s,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hc.copy(i.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),fc.subVectors(this.max,Ua),yo.subVectors(e.a,Ua),_o.subVectors(e.b,Ua),bo.subVectors(e.c,Ua),Xr.subVectors(_o,yo),qr.subVectors(bo,_o),Rs.subVectors(yo,bo);let t=[0,-Xr.z,Xr.y,0,-qr.z,qr.y,0,-Rs.z,Rs.y,Xr.z,0,-Xr.x,qr.z,0,-qr.x,Rs.z,0,-Rs.x,-Xr.y,Xr.x,0,-qr.y,qr.x,0,-Rs.y,Rs.x,0];return!hu(t,yo,_o,bo,fc)||(t=[1,0,0,0,1,0,0,0,1],!hu(t,yo,_o,bo,fc))?!1:(uc.crossVectors(Xr,qr),t=[uc.x,uc.y,uc.z],hu(t,yo,_o,bo,fc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mr=[new F,new F,new F,new F,new F,new F,new F,new F],Ri=new F,hc=new dn,yo=new F,_o=new F,bo=new F,Xr=new F,qr=new F,Rs=new F,Ua=new F,fc=new F,uc=new F,Is=new F;s2=new dn,Na=new F,fu=new F,mi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):s2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Na,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(fu)),this.expandByPoint(Na.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gr=new F,uu=new F,dc=new F,$r=new F,du=new F,pc=new F,pu=new F,Fc=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){uu.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(uu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(dc),a=$r.dot(this.direction),l=-$r.dot(dc),c=$r.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=s*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(uu).addScaledVector(dc,u),d}intersectSphere(e,t){gr.subVectors(e.center,this.origin);let i=gr.dot(this.direction),r=gr.dot(gr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,i,r,s){du.subVectors(t,e),pc.subVectors(i,e),pu.crossVectors(du,pc);let o=this.direction.dot(pu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$r.subVectors(this.origin,e);let l=a*this.direction.dot(pc.crossVectors($r,pc));if(l<0)return null;let c=a*this.direction.dot(du.cross($r));if(c<0||l+c>o)return null;let h=-a*$r.dot(pu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,r,s,o,a,l,c,h,f,u,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,u,d,g,x,m)}set(e,t,i,r,s,o,a,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Mo.setFromMatrixColumn(e,0).length(),s=1/Mo.setFromMatrixColumn(e,1).length(),o=1/Mo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;t[0]=u+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;t[0]=u-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o2,e,a2)}lookAt(e,t,i){let r=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Yr.crossVectors(i,Qn),Yr.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Yr.crossVectors(i,Qn)),Yr.normalize(),mc.crossVectors(Qn,Yr),r[0]=Yr.x,r[4]=mc.x,r[8]=Qn.x,r[1]=Yr.y,r[5]=mc.y,r[9]=Qn.y,r[2]=Yr.z,r[6]=mc.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],M=i[7],v=i[11],T=i[15],y=r[0],w=r[4],E=r[8],b=r[12],S=r[1],R=r[5],P=r[9],k=r[13],O=r[2],G=r[6],V=r[10],U=r[14],z=r[3],$=r[7],J=r[11],ie=r[15];return s[0]=o*y+a*S+l*O+c*z,s[4]=o*w+a*R+l*G+c*$,s[8]=o*E+a*P+l*V+c*J,s[12]=o*b+a*k+l*U+c*ie,s[1]=h*y+f*S+u*O+d*z,s[5]=h*w+f*R+u*G+d*$,s[9]=h*E+f*P+u*V+d*J,s[13]=h*b+f*k+u*U+d*ie,s[2]=g*y+x*S+m*O+p*z,s[6]=g*w+x*R+m*G+p*$,s[10]=g*E+x*P+m*V+p*J,s[14]=g*b+x*k+m*U+p*ie,s[3]=_*y+M*S+v*O+T*z,s[7]=_*w+M*R+v*G+T*$,s[11]=_*E+M*P+v*V+T*J,s[15]=_*b+M*k+v*U+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*f-r*c*f-s*a*u+i*c*u+r*a*d-i*l*d)+x*(+t*l*d-t*c*u+s*o*u-r*o*d+r*c*h-s*l*h)+m*(+t*c*f-t*a*d-s*o*f+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-t*l*f+t*a*u+r*o*f-i*o*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=f*m*c-x*u*c+x*l*d-a*m*d-f*l*p+a*u*p,M=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,v=h*x*c-g*f*c+g*a*d-o*x*d-h*a*p+o*f*p,T=g*f*l-h*x*l-g*a*u+o*x*u+h*a*m-o*f*m,y=t*_+i*M+r*v+s*T;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/y;return e[0]=_*w,e[1]=(x*u*s-f*m*s-x*r*d+i*m*d+f*r*p-i*u*p)*w,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*p+i*l*p)*w,e[3]=(f*l*s-a*u*s-f*r*c+i*u*c+a*r*d-i*l*d)*w,e[4]=M*w,e[5]=(h*m*s-g*u*s+g*r*d-t*m*d-h*r*p+t*u*p)*w,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*w,e[7]=(o*u*s-h*l*s+h*r*c-t*u*c-o*r*d+t*l*d)*w,e[8]=v*w,e[9]=(g*f*s-h*x*s-g*i*d+t*x*d+h*i*p-t*f*p)*w,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*p+t*a*p)*w,e[11]=(h*a*s-o*f*s-h*i*c+t*f*c+o*i*d-t*a*d)*w,e[12]=T*w,e[13]=(h*x*r-g*f*r+g*i*u-t*x*u-h*i*m+t*f*m)*w,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*w,e[15]=(o*f*r-h*a*r+h*i*l-t*f*l-o*i*u+t*a*u)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,u=s*c,d=s*h,g=s*f,x=o*h,m=o*f,p=a*f,_=l*c,M=l*h,v=l*f,T=i.x,y=i.y,w=i.z;return r[0]=(1-(x+p))*T,r[1]=(d+v)*T,r[2]=(g-M)*T,r[3]=0,r[4]=(d-v)*y,r[5]=(1-(u+p))*y,r[6]=(m+_)*y,r[7]=0,r[8]=(g+M)*w,r[9]=(m-_)*w,r[10]=(1-(u+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Mo.set(r[0],r[1],r[2]).length(),o=Mo.set(r[4],r[5],r[6]).length(),a=Mo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ii.copy(this);let c=1/s,h=1/o,f=1/a;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,t.setFromRotationMatrix(Ii),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Li,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Li)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Wa)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Li,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Li)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Wa)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Mo=new F,Ii=new ft,o2=new F(0,0,0),a2=new F(1,1,1),Yr=new F,mc=new F,Qn=new F,Yp=new ft,Zp=new ti,ni=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zp.setFromEuler(this),this.setFromQuaternion(Zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";$a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l2=0,jp=new F,wo=new ti,xr=new ft,gc=new F,Fa=new F,c2=new F,h2=new ti,Jp=new F(1,0,0),Kp=new F(0,1,0),Qp=new F(0,0,1),em={type:"added"},f2={type:"removed"},So={type:"childadded",child:null},mu={type:"childremoved",child:null},wn=class n extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new ni,i=new ti,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Je}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(Jp,e)}rotateY(e){return this.rotateOnAxis(Kp,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,t){return jp.copy(e).applyQuaternion(this.quaternion),this.position.add(jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jp,e)}translateY(e){return this.translateOnAxis(Kp,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gc.copy(e):gc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Fa,gc,this.up):xr.lookAt(gc,Fa,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),wo.setFromRotationMatrix(xr),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(em),So.child=e,this.dispatchEvent(So),So.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f2),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(em),So.child=e,this.dispatchEvent(So),So.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,c2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,h2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};wn.DEFAULT_UP=new F(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Pi=new F,vr=new F,gu=new F,yr=new F,To=new F,Ao=new F,tm=new F,xu=new F,vu=new F,yu=new F,_u=new Ft,bu=new Ft,Mu=new Ft,Jr=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pi.subVectors(e,t),r.cross(Pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pi.subVectors(r,t),vr.subVectors(i,t),gu.subVectors(e,t);let o=Pi.dot(Pi),a=Pi.dot(vr),l=Pi.dot(gu),c=vr.dot(vr),h=vr.dot(gu),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,yr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yr.x),l.addScaledVector(o,yr.y),l.addScaledVector(a,yr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return _u.setScalar(0),bu.setScalar(0),Mu.setScalar(0),_u.fromBufferAttribute(e,t),bu.fromBufferAttribute(e,i),Mu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(_u,s.x),o.addScaledVector(bu,s.y),o.addScaledVector(Mu,s.z),o}static isFrontFacing(e,t,i,r){return Pi.subVectors(i,t),vr.subVectors(e,t),Pi.cross(vr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),Pi.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;To.subVectors(r,i),Ao.subVectors(s,i),xu.subVectors(e,i);let l=To.dot(xu),c=Ao.dot(xu);if(l<=0&&c<=0)return t.copy(i);vu.subVectors(e,r);let h=To.dot(vu),f=Ao.dot(vu);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(To,o);yu.subVectors(e,s);let d=To.dot(yu),g=Ao.dot(yu);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ao,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return tm.subVectors(s,r),a=(f-h)/(f-h+(d-g)),t.copy(r).addScaledVector(tm,a);let p=1/(m+x+u);return o=x*p,a=u*p,t.copy(i).addScaledVector(To,o).addScaledVector(Ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zr={h:0,s:0,l:0},xc={h:0,s:0,l:0};Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=t2(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=wu(o,s,e+1/3),this.g=wu(o,s,e),this.b=wu(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=an){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let i=Qm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return ct.workingToColorSpace(bn.copy(this),e),Math.round(at(bn.r*255,0,255))*65536+Math.round(at(bn.g*255,0,255))*256+Math.round(at(bn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(bn.copy(this),t);let i=bn.r,r=bn.g,s=bn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=an){ct.workingToColorSpace(bn.copy(this),e);let t=bn.r,i=bn.g,r=bn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Zr),this.setHSL(Zr.h+e,Zr.s+t,Zr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zr),e.getHSL(xc);let i=su(Zr.h,xc.h,t),r=su(Zr.s,xc.s,t),s=su(Zr.l,xc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ue;Ue.NAMES=Qm;u2=0,es=class extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=ml(),this.name="",this.type="Material",this.blending=zs,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Pc,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==br&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ic&&(i.blendSrc=this.blendSrc),this.blendDst!==Pc&&(i.blendDst=this.blendDst),this.blendEquation!==Qr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gi=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$t=new F,vc=new it,d2=0,Tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lu,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix3(e),this.setXY(t,vc.x,vc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=za(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=za(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=za(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=za(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=za(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),i=Vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),i=Vn(i,this.array),r=Vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),i=Vn(i,this.array),r=Vn(r,this.array),s=Vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lu&&(e.usage=this.usage),e}},Ya=class extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Za=class extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},zt=class extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},p2=0,pi=new ft,Su=new wn,Eo=new F,ei=new dn,Oa=new dn,on=new F,Yt=class n extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ju(e)?Za:Ya)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Oa.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(ei.min,Oa.min),ei.expandByPoint(on),on.addVectors(ei.max,Oa.max),ei.expandByPoint(on)):(ei.expandByPoint(Oa.min),ei.expandByPoint(Oa.max))}ei.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(Eo.fromBufferAttribute(e,c),on.add(Eo)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new F,l[E]=new F;let c=new F,h=new F,f=new F,u=new it,d=new it,g=new it,x=new F,m=new F;function p(E,b,S){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,S),u.fromBufferAttribute(s,E),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[E].add(x),a[b].add(x),a[S].add(x),l[E].add(m),l[b].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,b=_.length;E<b;++E){let S=_[E],R=S.start,P=S.count;for(let k=R,O=R+P;k<O;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new F,v=new F,T=new F,y=new F;function w(E){T.fromBufferAttribute(r,E),y.copy(T);let b=a[E];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(y,b);let R=v.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,b=_.length;E<b;++E){let S=_[E],R=S.start,P=S.count;for(let k=R,O=R+P;k<O;k+=3)w(e.getX(k+0)),w(e.getX(k+1)),w(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Tt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nm=new ft,Ps=new Fc,yc=new mi,im=new F,_c=new F,bc=new F,Mc=new F,Tu=new F,wc=new F,rm=new F,Sc=new F,Vt=class extends wn{constructor(e=new Yt,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){wc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(Tu.fromBufferAttribute(f,e),o?wc.addScaledVector(Tu,h):wc.addScaledVector(Tu.sub(t),h))}t.add(wc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(s),Ps.copy(e.ray).recast(e.near),!(yc.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(yc,im)===null||Ps.origin.distanceToSquared(im)>(e.far-e.near)**2))&&(nm.copy(s).invert(),Ps.copy(e.ray).applyMatrix4(nm),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let y=a.getX(v),w=a.getX(v+1),E=a.getX(v+2);r=Tc(this,p,e,i,c,h,f,y,w,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=Tc(this,o,e,i,c,h,f,_,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,T=M;v<T;v+=3){let y=v,w=v+1,E=v+2;r=Tc(this,p,e,i,c,h,f,y,w,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,M=m+1,v=m+2;r=Tc(this,o,e,i,c,h,f,_,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};ts=class n extends Yt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2));function g(x,m,p,_,M,v,T,y,w,E,b){let S=v/w,R=T/E,P=v/2,k=T/2,O=y/2,G=w+1,V=E+1,U=0,z=0,$=new F;for(let J=0;J<V;J++){let ie=J*R-k;for(let xe=0;xe<G;xe++){let Ie=xe*S-P;$[x]=Ie*_,$[m]=ie*M,$[p]=O,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=y>0?1:-1,h.push($.x,$.y,$.z),f.push(xe/w),f.push(1-J/E),U+=1}}for(let J=0;J<E;J++)for(let ie=0;ie<w;ie++){let xe=u+ie+G*J,Ie=u+ie+G*(J+1),rt=u+(ie+1)+G*(J+1),Qe=u+(ie+1)+G*J;l.push(xe,Ie,Qe),l.push(Ie,rt,Qe),z+=6}a.addGroup(d,z,b),d+=z,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};e0={clone:qs,merge:Sn},x2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x2,this.fragmentShader=v2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=g2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ja=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jr=new F,sm=new it,om=new it,Mn=class extends ja{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dc*2*Math.atan(Math.tan(ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jr.x,jr.y).multiplyScalar(-e/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jr.x,jr.y).multiplyScalar(-e/jr.z)}getViewSize(e,t){return this.getViewBounds(e,sm,om),t.subVectors(om,sm)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ru*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Co=-90,Ro=1,Oc=class extends wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mn(Co,Ro,e,t);r.layers=this.layers,this.add(r);let s=new Mn(Co,Ro,e,t);s.layers=this.layers,this.add(s);let o=new Mn(Co,Ro,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Co,Ro,e,t);a.layers=this.layers,this.add(a);let l=new Mn(Co,Ro,e,t);l.layers=this.layers,this.add(l);let c=new Mn(Co,Ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ja=class extends Ln{constructor(e=[],t=Ws,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bc=class extends Yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ja(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ts(5,5,5),s=new Di({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:Tr});s.uniforms.tEquirect.value=t;let o=new Vt(r,s),a=t.minFilter;return t.minFilter===ss&&(t.minFilter=ki),new Oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ds=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},y2={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ds;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ka=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hc=class extends Ln{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Gn,h=Gn,f,u){super(null,o,a,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qa=class extends Tt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Io=new ft,am=new ft,Ac=[],lm=new dn,_2=new ft,Ba=new Vt,Ha=new mi,el=class extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Io),lm.copy(e.boundingBox).applyMatrix4(Io),this.boundingBox.union(lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Io),Ha.copy(e.boundingSphere).applyMatrix4(Io),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),e.ray.intersectsSphere(Ha)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Io),am.multiplyMatrices(i,Io),Ba.matrixWorld=am,Ba.raycast(e,Ac);for(let o=0,a=Ac.length;o<a;o++){let l=Ac[o];l.instanceId=s,l.object=this,t.push(l)}Ac.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hc(new Float32Array(r*this.count),r,this.count,gh,Ui));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Au=new F,b2=new F,M2=new Je,$i=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Au.subVectors(i,t).cross(b2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Au),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||M2.getNormalMatrix(e),r=this.coplanarPoint(Au).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new mi,w2=new it(.5,.5),Ec=new F,ns=class{constructor(e=new $i,t=new $i,i=new $i,r=new $i,s=new $i,o=new $i){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],M=s[13],v=s[14],T=s[15];if(r[0].setComponents(c-o,d-h,p-g,T-_).normalize(),r[1].setComponents(c+o,d+h,p+g,T+_).normalize(),r[2].setComponents(c+a,d+f,p+x,T+M).normalize(),r[3].setComponents(c-a,d-f,p-x,T-M).normalize(),i)r[4].setComponents(l,u,m,v).normalize(),r[5].setComponents(c-l,d-u,p-m,T-v).normalize();else if(r[4].setComponents(c-l,d-u,p-m,T-v).normalize(),t===Li)r[5].setComponents(c+l,d+u,p+m,T+v).normalize();else if(t===Wa)r[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=w2.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ec.x=r.normal.x>0?e.max.x:e.min.x,Ec.y=r.normal.y>0?e.max.y:e.min.y,Ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zi=class extends Ln{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tl=class extends Ln{constructor(e,t,i=os,r,s,o,a=Gn,l=Gn,c,h=ko,f=1){if(h!==ko&&h!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nl=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},il=class n extends Yt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new F,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wr=class n extends Yt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],d=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2));function _(){let v=new F,T=new F,y=0,w=(t-e)/i;for(let E=0;E<=s;E++){let b=[],S=E/s,R=S*(t-e)+e;for(let P=0;P<=r;P++){let k=P/r,O=k*l+a,G=Math.sin(O),V=Math.cos(O);T.x=R*G,T.y=-S*i+m,T.z=R*V,f.push(T.x,T.y,T.z),v.set(G,w,V).normalize(),u.push(v.x,v.y,v.z),d.push(k,1-S),b.push(g++)}x.push(b)}for(let E=0;E<r;E++)for(let b=0;b<s;b++){let S=x[b][E],R=x[b+1][E],P=x[b+1][E+1],k=x[b][E+1];(e>0||b!==0)&&(h.push(S,R,k),y+=3),(t>0||b!==s-1)&&(h.push(R,P,k),y+=3)}c.addGroup(p,y,0),p+=y}function M(v){let T=g,y=new it,w=new F,E=0,b=v===!0?e:t,S=v===!0?1:-1;for(let P=1;P<=r;P++)f.push(0,m*S,0),u.push(0,S,0),d.push(.5,.5),g++;let R=g;for(let P=0;P<=r;P++){let O=P/r*l+a,G=Math.cos(O),V=Math.sin(O);w.x=b*V,w.y=m*S,w.z=b*G,f.push(w.x,w.y,w.z),u.push(0,S,0),y.x=G*.5+.5,y.y=V*.5*S+.5,d.push(y.x,y.y),g++}for(let P=0;P<r;P++){let k=T+P,O=R+P;v===!0?h.push(O,O+1,k):h.push(O+1,O,k),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},No=class n extends Yt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(s.slice(),3)),this.setAttribute("uv",new zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new F,v=new F,T=new F;for(let y=0;y<t.length;y+=3)d(t[y+0],M),d(t[y+1],v),d(t[y+2],T),l(M,v,T,_)}function l(_,M,v,T){let y=T+1,w=[];for(let E=0;E<=y;E++){w[E]=[];let b=_.clone().lerp(v,E/y),S=M.clone().lerp(v,E/y),R=y-E;for(let P=0;P<=R;P++)P===0&&E===y?w[E][P]=b:w[E][P]=b.clone().lerp(S,P/R)}for(let E=0;E<y;E++)for(let b=0;b<2*(y-E)-1;b++){let S=Math.floor(b/2);b%2===0?(u(w[E][S+1]),u(w[E+1][S]),u(w[E][S])):(u(w[E][S+1]),u(w[E+1][S+1]),u(w[E+1][S]))}}function c(_){let M=new F;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(_),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){let _=new F;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];let v=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(v,1-T)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],T=o[_+4],y=Math.max(M,v,T),w=Math.min(M,v,T);y>.9&&w<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let _=new F,M=new F,v=new F,T=new F,y=new it,w=new it,E=new it;for(let b=0,S=0;b<s.length;b+=9,S+=6){_.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),y.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),T.copy(_).add(M).add(v).divideScalar(3);let R=m(T);x(y,S+0,_,R),x(w,S+2,M,R),x(E,S+4,v,R)}}function x(_,M,v,T){T<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Os=class n extends No{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Bs=class n extends No{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wn=class n extends Yt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,u=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*u-o;for(let M=0;M<c;M++){let v=M*f-s;g.push(v,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let M=_+c*p,v=_+c*(p+1),T=_+1+c*(p+1),y=_+1+c*p;d.push(M,v,y),d.push(v,T,y)}this.setIndex(d),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},rl=class n extends Yt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/r,d=new F,g=new it;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,M=_,v=_+i+1,T=_+i+2,y=_+1;a.push(M,v,y),a.push(v,T,y)}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sl=class n extends No{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Sr=class extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vc=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Hs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wc=class extends Hs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:s=e,a=2*t-i;break;case Iu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ru:o=e,l=2*i-t;break;case Iu:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let T=0;T!==a;++T)s[T]=p*o[h+T]+_*o[c+T]+M*o[l+T]+v*o[f+T];return s}},Xc=class extends Hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},qc=class extends Hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cc(t,this.TimeBufferType),this.values=Cc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Cc(e.times,Array),values:Cc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case kc:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&S2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Rc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=kc;is=class extends ii{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Va;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;$c=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};$c.prototype.ValueTypeName="color";Yc=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};Yc.prototype.ValueTypeName="number";Zc=class extends Hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)ti.slerpFlat(s,0,o,c-a,o,c,l);return s}},ol=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;rs=class extends ii{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Va;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;jc=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};jc.prototype.ValueTypeName="vector";Jc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},t0=new Jc,Kc=class{constructor(e){this.manager=e!==void 0?e:t0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";Fo=class extends wn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},al=class extends Fo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eu=new ft,cm=new F,hm=new F,ku=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(cm),hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hm),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vs=class extends ja{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends ku{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oo=class extends Fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Du}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ll=class extends Fo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Qc=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Qu="\\[\\]\\.:\\/",T2=new RegExp("["+Qu+"]","g"),ed="[^"+Qu+"]",A2="[^"+Qu.replace("\\.","")+"]",E2=/((?:WC+[\/:])*)/.source.replace("WC",ed),C2=/(WCOD+)?/.source.replace("WCOD",A2),R2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),I2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),P2=new RegExp("^"+E2+C2+R2+I2+"$"),L2=["material","materials","bones","map"],zu=class{constructor(e,t,i){let r=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T2,"")}static parseTrackName(e){let t=P2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);L2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=zu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];cw=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function T0(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function z2(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}function g_(n,e,t,i,r,s,o){let a=new Ue(0),l=s===!0?0:1,c,h,f=null,u=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,T=g(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===cl)?(h===void 0&&(h=new Vt(new ts(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:qs(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),$s.copy(v.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler($s)),h.material.toneMapped=ct.getTransfer(T.colorSpace)!==gt,(f!==T||u!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Vt(new Wn(2,2),new Di({name:"BackgroundMaterial",uniforms:qs(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ct.getTransfer(T.colorSpace)!==gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=T,u=T.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Yh,Ku(n)),i.buffers.color.setClear(Yh.r,Yh.g,Yh.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:_}}function x_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(S,R,P,k,O){let G=!1,V=f(k,P,R);s!==V&&(s=V,c(s.object)),G=d(S,k,P,O),G&&g(S,k,P,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(S,R,P,k),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,R,P){let k=P.wireframe===!0,O=i[S.id];O===void 0&&(O={},i[S.id]=O);let G=O[R.id];G===void 0&&(G={},O[R.id]=G);let V=G[k];return V===void 0&&(V=u(l()),G[k]=V),V}function u(S){let R=[],P=[],k=[];for(let O=0;O<t;O++)R[O]=0,P[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,R,P,k){let O=s.attributes,G=R.attributes,V=0,U=P.getAttributes();for(let z in U)if(U[z].location>=0){let J=O[z],ie=G[z];if(ie===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),J===void 0||J.attribute!==ie||ie&&J.data!==ie.data)return!0;V++}return s.attributesNum!==V||s.index!==k}function g(S,R,P,k){let O={},G=R.attributes,V=0,U=P.getAttributes();for(let z in U)if(U[z].location>=0){let J=G[z];J===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));let ie={};ie.attribute=J,J&&J.data&&(ie.data=J.data),O[z]=ie,V++}s.attributes=O,s.attributesNum=V,s.index=k}function x(){let S=s.newAttributes;for(let R=0,P=S.length;R<P;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){let P=s.newAttributes,k=s.enabledAttributes,O=s.attributeDivisors;P[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),O[S]!==R&&(n.vertexAttribDivisor(S,R),O[S]=R)}function _(){let S=s.newAttributes,R=s.enabledAttributes;for(let P=0,k=R.length;P<k;P++)R[P]!==S[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function M(S,R,P,k,O,G,V){V===!0?n.vertexAttribIPointer(S,R,P,O,G):n.vertexAttribPointer(S,R,P,k,O,G)}function v(S,R,P,k){x();let O=k.attributes,G=P.getAttributes(),V=R.defaultAttributeValues;for(let U in G){let z=G[U];if(z.location>=0){let $=O[U];if($===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){let J=$.normalized,ie=$.itemSize,xe=e.get($);if(xe===void 0)continue;let Ie=xe.buffer,rt=xe.type,Qe=xe.bytesPerElement,Z=rt===n.INT||rt===n.UNSIGNED_INT||$.gpuType===dh;if($.isInterleavedBufferAttribute){let K=$.data,ae=K.stride,ve=$.offset;if(K.isInstancedInterleavedBuffer){for(let Te=0;Te<z.locationSize;Te++)p(z.location+Te,K.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Te=0;Te<z.locationSize;Te++)m(z.location+Te);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let Te=0;Te<z.locationSize;Te++)M(z.location+Te,ie/z.locationSize,rt,J,ae*Qe,(ve+ie/z.locationSize*Te)*Qe,Z)}else{if($.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)p(z.location+K,$.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let K=0;K<z.locationSize;K++)M(z.location+K,ie/z.locationSize,rt,J,ie*Qe,ie/z.locationSize*K*Qe,Z)}}else if(V!==void 0){let J=V[U];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}_()}function T(){E();for(let S in i){let R=i[S];for(let P in R){let k=R[P];for(let O in k)h(k[O].object),delete k[O];delete R[P]}delete i[S]}}function y(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let P in R){let k=R[P];for(let O in k)h(k[O].object),delete k[O];delete R[P]}delete i[S.id]}function w(S){for(let R in i){let P=i[R];if(P[S.id]===void 0)continue;let k=P[S.id];for(let O in k)h(k[O].object),delete k[O];delete P[S.id]}}function E(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function v_(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==xi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===Ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==zi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ui&&!E)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:y}}function __(n){let e=this,t=null,i=0,r=!1,s=!1,o=new $i,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||r;return r=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let _=s?0:i,M=_*4,v=p.clippingState||null;l.value=v,v=h(g,u,M,d);for(let T=0;T!==M;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function b_(n){let e=new WeakMap;function t(o,a){return a===hh?o.mapping=Ws:a===fh&&(o.mapping=Xs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===hh||a===fh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function w_(n){let e=[],t=[],i=[],r=n,s=n-Xo+1+n0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Xo?l=n0[o-n+Xo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let y=0;y<d;y++){let w=y%3*2/3-1,E=y>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];_.set(b,x*g*y),M.set(u,m*g*y);let S=[y,y,y,y,y,y];v.set(S,p*g*y)}let T=new Yt;T.setAttribute("position",new Tt(_,x)),T.setAttribute("uv",new Tt(M,m)),T.setAttribute("faceIndex",new Tt(v,p)),e.push(T),r>Xo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function s0(n,e,t){let i=new Yi(n,e,t);return i.texture.mapping=cl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function S_(n,e,t){let i=new Float32Array(js),r=new F(0,1,0);return new Di({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xd(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function o0(){return new Di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xd(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function a0(){return new Di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function xd(){return`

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
	`}function T_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===hh||l===fh,h=l===Ws||l===Xs;if(c||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Jh(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Jh(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function A_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Do("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function E_(n,e,t,i){let r={},s=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let M=0,v=_.length;M<v;M+=3){let T=_[M+0],y=_[M+1],w=_[M+2];u.push(T,y,y,w,w,T)}}else if(g!==void 0){let _=g.array;x=g.version;for(let M=0,v=_.length/3-1;M<v;M+=3){let T=M+0,y=M+1,w=M+2;u.push(T,y,y,w,w,T)}}else return;let m=new(Ju(u)?Za:Ya)(u,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function h(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function C_(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*o),t.update(d,i,1)}function c(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,u*o,g),t.update(d,i,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function f(u,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function R_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function I_(n,e,t){let i=new WeakMap,r=new Ft;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*T*4*f),w=new qa(y,v,T,f);w.type=Ui,w.needsUpdate=!0;let E=M*4;for(let S=0;S<f;S++){let R=m[S],P=p[S],k=_[S],O=v*T*4*S;for(let G=0;G<R.count;G++){let V=G*E;d===!0&&(r.fromBufferAttribute(R,G),y[O+V+0]=r.x,y[O+V+1]=r.y,y[O+V+2]=r.z,y[O+V+3]=0),g===!0&&(r.fromBufferAttribute(P,G),y[O+V+4]=r.x,y[O+V+5]=r.y,y[O+V+6]=r.z,y[O+V+7]=0),x===!0&&(r.fromBufferAttribute(k,G),y[O+V+8]=r.x,y[O+V+9]=r.y,y[O+V+10]=r.z,y[O+V+11]=k.itemSize===4?r.w:1)}}u={count:f,texture:w,size:new it(v,T)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function P_(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}function $o(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=c0[r];if(s===void 0&&(s=new Float32Array(r),c0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qh(n,e){let t=h0[e];t===void 0&&(t=new Int32Array(e),h0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function U_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;d0.set(i),n.uniformMatrix2fv(this.addr,!1,d0),tn(t,i)}}function N_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;u0.set(i),n.uniformMatrix3fv(this.addr,!1,u0),tn(t,i)}}function F_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;f0.set(i),n.uniformMatrix4fv(this.addr,!1,f0),tn(t,i)}}function O_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function G_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function X_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function $_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(l0.compareFunction=Zu,s=l0):s=A0,t.setTexture2D(e||s,r)}function Y_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||C0,r)}function Z_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||R0,r)}function j_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||E0,r)}function J_(n){switch(n){case 5126:return L_;case 35664:return k_;case 35665:return D_;case 35666:return z_;case 35674:return U_;case 35675:return N_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return H_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return j_}}function K_(n,e){n.uniform1fv(this.addr,e)}function Q_(n,e){let t=$o(e,this.size,2);n.uniform2fv(this.addr,t)}function e3(n,e){let t=$o(e,this.size,3);n.uniform3fv(this.addr,t)}function t3(n,e){let t=$o(e,this.size,4);n.uniform4fv(this.addr,t)}function n3(n,e){let t=$o(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function i3(n,e){let t=$o(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function r3(n,e){let t=$o(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function s3(n,e){n.uniform1iv(this.addr,e)}function o3(n,e){n.uniform2iv(this.addr,e)}function a3(n,e){n.uniform3iv(this.addr,e)}function l3(n,e){n.uniform4iv(this.addr,e)}function c3(n,e){n.uniform1uiv(this.addr,e)}function h3(n,e){n.uniform2uiv(this.addr,e)}function f3(n,e){n.uniform3uiv(this.addr,e)}function u3(n,e){n.uniform4uiv(this.addr,e)}function d3(n,e,t){let i=this.cache,r=e.length,s=Qh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||A0,s[o])}function p3(n,e,t){let i=this.cache,r=e.length,s=Qh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||C0,s[o])}function m3(n,e,t){let i=this.cache,r=e.length,s=Qh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||R0,s[o])}function g3(n,e,t){let i=this.cache,r=e.length,s=Qh(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||E0,s[o])}function x3(n){switch(n){case 5126:return K_;case 35664:return Q_;case 35665:return e3;case 35666:return t3;case 35674:return n3;case 35675:return i3;case 35676:return r3;case 5124:case 35670:return s3;case 35667:case 35671:return o3;case 35668:case 35672:return a3;case 35669:case 35673:return l3;case 5125:return c3;case 36294:return h3;case 36295:return f3;case 36296:return u3;case 35678:case 36198:case 36298:case 36306:case 35682:return d3;case 35679:case 36299:case 36307:return p3;case 35680:case 36300:case 36308:case 36293:return m3;case 36289:case 36303:case 36311:case 36292:return g3}}function p0(n,e){n.seq.push(e),n.map[e.id]=e}function v3(n,e,t){let i=n.name,r=i.length;for(ld.lastIndex=0;;){let s=ld.exec(i),o=ld.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){p0(t,c===void 0?new cd(a,n,e):new hd(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new fd(a),p0(t,f)),t=f}}}function m0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function b3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function M3(n){ct._getMatrix(g0,ct.workingColorSpace,n);let e=`mat3( ${g0.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Ga:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function x0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+b3(n.getShaderSource(e),a)}else return s}function w3(n,e){let t=M3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function S3(n,e){let t;switch(e){case km:t="Linear";break;case Dm:t="Reinhard";break;case zm:t="Cineon";break;case Um:t="ACESFilmic";break;case Fm:t="AgX";break;case Om:t="Neutral";break;case Nm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function T3(){ct.getLuminanceCoefficients(jh);let n=jh.x.toFixed(4),e=jh.y.toFixed(4),t=jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function E3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function C3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function gl(n){return n!==""}function v0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function y0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ud(n){return n.replace(R3,P3)}function P3(n,e){let t=Ke[e];if(t===void 0){let i=I3.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ud(t)}function _0(n){return n.replace(L3,k3)}function k3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function b0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===th?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function z3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case cl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U3(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xs&&(e="ENVMAP_MODE_REFRACTION"),e}function N3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ch:e="ENVMAP_BLENDING_MULTIPLY";break;case Pm:e="ENVMAP_BLENDING_MIX";break;case Lm:e="ENVMAP_BLENDING_ADD";break}return e}function F3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function O3(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D3(t),c=z3(t),h=U3(t),f=N3(t),u=F3(t),d=A3(t),g=E3(s),x=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gl).join(`
`),p.length>0&&(p+=`
`)):(m=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),p=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ar?"#define TONE_MAPPING":"",t.toneMapping!==Ar?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ar?S3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,w3("linearToOutputTexel",t.outputColorSpace),T3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gl).join(`
`)),o=ud(o),o=v0(o,t),o=y0(o,t),a=ud(a),a=v0(a,t),a=y0(a,t),o=_0(o),a=_0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+o,v=_+p+a,T=m0(r,r.VERTEX_SHADER,M),y=m0(r,r.FRAGMENT_SHADER,v);r.attachShader(x,T),r.attachShader(x,y),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(R){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(x)||"",k=r.getShaderInfoLog(T)||"",O=r.getShaderInfoLog(y)||"",G=P.trim(),V=k.trim(),U=O.trim(),z=!0,$=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,y);else{let J=x0(r,T,"vertex"),ie=x0(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+J+`
`+ie)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||U==="")&&($=!1);$&&(R.diagnostics={runnable:z,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:U,prefix:p}})}r.deleteShader(T),r.deleteShader(y),E=new qo(r,x),b=C3(r,x)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,y3)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=y,this}function H3(n,e,t,i,r,s,o){let a=new $a,l=new dd,c=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,R,P,k){let O=P.fog,G=k.geometry,V=b.isMeshStandardMaterial?P.environment:null,U=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),z=U&&U.mapping===cl?U.image.height:null,$=g[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let J=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ie=J!==void 0?J.length:0,xe=0;G.morphAttributes.position!==void 0&&(xe=1),G.morphAttributes.normal!==void 0&&(xe=2),G.morphAttributes.color!==void 0&&(xe=3);let Ie,rt,Qe,Z;if($){let mt=Ki[$];Ie=mt.vertexShader,rt=mt.fragmentShader}else Ie=b.vertexShader,rt=b.fragmentShader,l.update(b),Qe=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);let K=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),ve=k.isInstancedMesh===!0,Te=k.isBatchedMesh===!0,st=!!b.map,yn=!!b.matcap,L=!!U,kt=!!b.aoMap,je=!!b.lightMap,We=!!b.bumpMap,Ee=!!b.normalMap,Dt=!!b.displacementMap,Ce=!!b.emissiveMap,tt=!!b.metalnessMap,sn=!!b.roughnessMap,Ht=b.anisotropy>0,I=b.clearcoat>0,A=b.dispersion>0,H=b.iridescence>0,Y=b.sheen>0,Q=b.transmission>0,q=Ht&&!!b.anisotropyMap,De=I&&!!b.clearcoatMap,le=I&&!!b.clearcoatNormalMap,Re=I&&!!b.clearcoatRoughnessMap,Pe=H&&!!b.iridescenceMap,re=H&&!!b.iridescenceThicknessMap,ge=Y&&!!b.sheenColorMap,Ge=Y&&!!b.sheenRoughnessMap,Le=!!b.specularMap,de=!!b.specularColorMap,et=!!b.specularIntensityMap,D=Q&&!!b.transmissionMap,se=Q&&!!b.thicknessMap,fe=!!b.gradientMap,Me=!!b.alphaMap,te=b.alphaTest>0,j=!!b.alphaHash,Ae=!!b.extensions,Ze=Ar;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ze=n.toneMapping);let At={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Ie,fragmentShader:rt,defines:b.defines,customVertexShaderID:Qe,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Te,batchingColor:Te&&k._colorsTexture!==null,instancing:ve,instancingColor:ve&&k.instanceColor!==null,instancingMorph:ve&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ns,alphaToCoverage:!!b.alphaToCoverage,map:st,matcap:yn,envMap:L,envMapMode:L&&U.mapping,envMapCubeUVHeight:z,aoMap:kt,lightMap:je,bumpMap:We,normalMap:Ee,displacementMap:u&&Dt,emissiveMap:Ce,normalMapObjectSpace:Ee&&b.normalMapType===Gm,normalMapTangentSpace:Ee&&b.normalMapType===Yu,metalnessMap:tt,roughnessMap:sn,anisotropy:Ht,anisotropyMap:q,clearcoat:I,clearcoatMap:De,clearcoatNormalMap:le,clearcoatRoughnessMap:Re,dispersion:A,iridescence:H,iridescenceMap:Pe,iridescenceThicknessMap:re,sheen:Y,sheenColorMap:ge,sheenRoughnessMap:Ge,specularMap:Le,specularColorMap:de,specularIntensityMap:et,transmission:Q,transmissionMap:D,thicknessMap:se,gradientMap:fe,opaque:b.transparent===!1&&b.blending===zs&&b.alphaToCoverage===!1,alphaMap:Me,alphaTest:te,alphaHash:j,combine:b.combine,mapUv:st&&x(b.map.channel),aoMapUv:kt&&x(b.aoMap.channel),lightMapUv:je&&x(b.lightMap.channel),bumpMapUv:We&&x(b.bumpMap.channel),normalMapUv:Ee&&x(b.normalMap.channel),displacementMapUv:Dt&&x(b.displacementMap.channel),emissiveMapUv:Ce&&x(b.emissiveMap.channel),metalnessMapUv:tt&&x(b.metalnessMap.channel),roughnessMapUv:sn&&x(b.roughnessMap.channel),anisotropyMapUv:q&&x(b.anisotropyMap.channel),clearcoatMapUv:De&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(b.sheenRoughnessMap.channel),specularMapUv:Le&&x(b.specularMap.channel),specularColorMapUv:de&&x(b.specularColorMap.channel),specularIntensityMapUv:et&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:se&&x(b.thicknessMap.channel),alphaMapUv:Me&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ee||Ht),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(st||Me),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:st&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:Ce&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zt,flipSided:b.side===kn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ae&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&b.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(S,b),M(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let S=g[b.type],R;if(S){let P=Ki[S];R=e0.clone(P.uniforms)}else R=b.uniforms;return R}function T(b,S){let R;for(let P=0,k=h.length;P<k;P++){let O=h[P];if(O.cacheKey===S){R=O,++R.usedTimes;break}}return R===void 0&&(R=new O3(n,S,b,s),h.push(R)),R}function y(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:w,programs:h,dispose:E}}function V3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function G3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function M0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function w0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,u,d,g,x,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||G3),i.length>1&&i.sort(u||M0),r.length>1&&r.sort(u||M0)}function h(){for(let f=e,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function W3(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new w0,n.set(i,[o])):r>=s.length?(o=new w0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function X3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ue};break;case"SpotLight":t={position:new F,direction:new F,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function q3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Y3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Z3(n){let e=new X3,t=q3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let r=new F,s=new ft,o=new ft;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,M=0,v=0,T=0,y=0,w=0;c.sort(Y3);for(let b=0,S=c.length;b<S;b++){let R=c[b],P=R.color,k=R.intensity,O=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*k,f+=P.g*k,u+=P.b*k;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],k);w++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,z=t.get(R);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=V,d++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(P).multiplyScalar(k),V.distance=O,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[x]=V;let U=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,U.updateMatrices(R),R.castShadow&&y++),i.spotLightMatrix[x]=U.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=G,v++}x++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(P).multiplyScalar(k),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=V,m++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let U=R.shadow,z=t.get(R);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=V,g++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(k),V.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==T||E.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+T-y,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=w,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=T,E.numLightProbes=w,i.version=$3++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let M=c[p];if(M.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(M.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function S0(n){let e=new Z3(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function j3(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new S0(n),e.set(r,[a])):s>=o.length?(a=new S0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Q3(n,e,t){let i=new ns,r=new it,s=new it,o=new Ft,a=new Vc({depthPacking:Vm}),l=new Gc,c={},h=t.maxTextureSize,f={[br]:kn,[kn]:br,[Zt]:Zt},u=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:J3,fragmentShader:K3}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(y,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Tr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let k=p!==ji&&this.type===ji,O=p===ji&&this.type!==ji;for(let G=0,V=y.length;G<V;G++){let U=y[G],z=U.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let $=z.getFrameExtents();if(r.multiply($),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/$.x),r.x=s.x*$.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/$.y),r.y=s.y*$.y,z.mapSize.y=s.y)),z.map===null||k===!0||O===!0){let ie=this.type!==ji?{minFilter:Gn,magFilter:Gn}:{};z.map!==null&&z.map.dispose(),z.map=new Yi(r.x,r.y,ie),z.map.texture.name=U.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let J=z.getViewportCount();for(let ie=0;ie<J;ie++){let xe=z.getViewport(ie);o.set(s.x*xe.x,s.y*xe.y,s.x*xe.z,s.y*xe.w),P.viewport(o),z.updateMatrices(U,ie),i=z.getFrustum(),v(w,E,z.camera,U,this.type)}z.isPointLightShadow!==!0&&this.type===ji&&_(z,E),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,R)};function _(y,w){let E=e.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Yi(r.x,r.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(w,null,E,u,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(w,null,E,d,x,null)}function M(y,w,E,b){let S=null,R=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)S=R;else if(S=E.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=S.uuid,k=w.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let G=O[k];G===void 0&&(G=S.clone(),O[k]=G,w.addEventListener("dispose",T)),S=G}if(S.visible=w.visible,S.wireframe=w.wireframe,b===ji?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=n.properties.get(S);P.light=E}return S}function v(y,w,E,b,S){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===ji)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let k=e.update(y),O=y.material;if(Array.isArray(O)){let G=k.groups;for(let V=0,U=G.length;V<U;V++){let z=G[V],$=O[z.materialIndex];if($&&$.visible){let J=M(y,$,b,S);y.onBeforeShadow(n,y,w,E,k,J,z),n.renderBufferDirect(E,null,k,J,y,z),y.onAfterShadow(n,y,w,E,k,J,z)}}}else if(O.visible){let G=M(y,O,b,S);y.onBeforeShadow(n,y,w,E,k,G,null),n.renderBufferDirect(E,null,k,G,y,null),y.onAfterShadow(n,y,w,E,k,G,null)}}let P=y.children;for(let k=0,O=P.length;k<O;k++)v(P[k],w,E,b,S)}function T(y){y.target.removeEventListener("dispose",T);for(let E in c){let b=c[E],S=y.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}function tb(n,e){function t(){let D=!1,se=new Ft,fe=null,Me=new Ft(0,0,0,0);return{setMask:function(te){fe!==te&&!D&&(n.colorMask(te,te,te,te),fe=te)},setLocked:function(te){D=te},setClear:function(te,j,Ae,Ze,At){At===!0&&(te*=Ze,j*=Ze,Ae*=Ze),se.set(te,j,Ae,Ze),Me.equals(se)===!1&&(n.clearColor(te,j,Ae,Ze),Me.copy(se))},reset:function(){D=!1,fe=null,Me.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,fe=null,Me=null,te=null;return{setReversed:function(j){if(se!==j){let Ae=e.get("EXT_clip_control");j?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=j;let Ze=te;te=null,this.setClear(Ze)}},getReversed:function(){return se},setTest:function(j){j?K(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(j){fe!==j&&!D&&(n.depthMask(j),fe=j)},setFunc:function(j){if(se&&(j=eb[j]),Me!==j){switch(j){case nh:n.depthFunc(n.NEVER);break;case ih:n.depthFunc(n.ALWAYS);break;case rh:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case sh:n.depthFunc(n.EQUAL);break;case oh:n.depthFunc(n.GEQUAL);break;case ah:n.depthFunc(n.GREATER);break;case lh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=j}},setLocked:function(j){D=j},setClear:function(j){te!==j&&(se&&(j=1-j),n.clearDepth(j),te=j)},reset:function(){D=!1,fe=null,Me=null,te=null,se=!1}}}function r(){let D=!1,se=null,fe=null,Me=null,te=null,j=null,Ae=null,Ze=null,At=null;return{setTest:function(mt){D||(mt?K(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(mt){se!==mt&&!D&&(n.stencilMask(mt),se=mt)},setFunc:function(mt,pr,qi){(fe!==mt||Me!==pr||te!==qi)&&(n.stencilFunc(mt,pr,qi),fe=mt,Me=pr,te=qi)},setOp:function(mt,pr,qi){(j!==mt||Ae!==pr||Ze!==qi)&&(n.stencilOp(mt,pr,qi),j=mt,Ae=pr,Ze=qi)},setLocked:function(mt){D=mt},setClear:function(mt){At!==mt&&(n.clearStencil(mt),At=mt)},reset:function(){D=!1,se=null,fe=null,Me=null,te=null,j=null,Ae=null,Ze=null,At=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,M=null,v=null,T=null,y=null,w=new Ue(0,0,0),E=0,b=!1,S=null,R=null,P=null,k=null,O=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,U=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=U>=1):z.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=U>=2);let $=null,J={},ie=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),Ie=new Ft().fromArray(ie),rt=new Ft().fromArray(xe);function Qe(D,se,fe,Me){let te=new Uint8Array(4),j=n.createTexture();n.bindTexture(D,j),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<fe;Ae++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(se+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return j}let Z={};Z[n.TEXTURE_2D]=Qe(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Us),We(!1),Ee(Uu),K(n.CULL_FACE),kt(Tr);function K(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function ae(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function ve(D,se){return f[D]!==se?(n.bindFramebuffer(D,se),f[D]=se,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Te(D,se){let fe=d,Me=!1;if(D){fe=u.get(se),fe===void 0&&(fe=[],u.set(se,fe));let te=D.textures;if(fe.length!==te.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Ae=te.length;j<Ae;j++)fe[j]=n.COLOR_ATTACHMENT0+j;fe.length=te.length,Me=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(fe)}function st(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let yn={[Qr]:n.FUNC_ADD,[pm]:n.FUNC_SUBTRACT,[mm]:n.FUNC_REVERSE_SUBTRACT};yn[gm]=n.MIN,yn[xm]=n.MAX;let L={[vm]:n.ZERO,[ym]:n.ONE,[_m]:n.SRC_COLOR,[Ic]:n.SRC_ALPHA,[Am]:n.SRC_ALPHA_SATURATE,[Sm]:n.DST_COLOR,[Mm]:n.DST_ALPHA,[bm]:n.ONE_MINUS_SRC_COLOR,[Pc]:n.ONE_MINUS_SRC_ALPHA,[Tm]:n.ONE_MINUS_DST_COLOR,[wm]:n.ONE_MINUS_DST_ALPHA,[Em]:n.CONSTANT_COLOR,[Cm]:n.ONE_MINUS_CONSTANT_COLOR,[Rm]:n.CONSTANT_ALPHA,[Im]:n.ONE_MINUS_CONSTANT_ALPHA};function kt(D,se,fe,Me,te,j,Ae,Ze,At,mt){if(D===Tr){x===!0&&(ae(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),D!==dm){if(D!==m||mt!==b){if((p!==Qr||v!==Qr)&&(n.blendEquation(n.FUNC_ADD),p=Qr,v=Qr),mt)switch(D){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,M=null,T=null,y=null,w.set(0,0,0),E=0,m=D,b=mt}return}te=te||se,j=j||fe,Ae=Ae||Me,(se!==p||te!==v)&&(n.blendEquationSeparate(yn[se],yn[te]),p=se,v=te),(fe!==_||Me!==M||j!==T||Ae!==y)&&(n.blendFuncSeparate(L[fe],L[Me],L[j],L[Ae]),_=fe,M=Me,T=j,y=Ae),(Ze.equals(w)===!1||At!==E)&&(n.blendColor(Ze.r,Ze.g,Ze.b,At),w.copy(Ze),E=At),m=D,b=!1}function je(D,se){D.side===Zt?ae(n.CULL_FACE):K(n.CULL_FACE);let fe=D.side===kn;se&&(fe=!fe),We(fe),D.blending===zs&&D.transparent===!1?kt(Tr):kt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let Me=D.stencilWrite;a.setTest(Me),Me&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ce(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function Ee(D){D!==fm?(K(n.CULL_FACE),D!==R&&(D===Uu?n.cullFace(n.BACK):D===um?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),R=D}function Dt(D){D!==P&&(V&&n.lineWidth(D),P=D)}function Ce(D,se,fe){D?(K(n.POLYGON_OFFSET_FILL),(k!==se||O!==fe)&&(n.polygonOffset(se,fe),k=se,O=fe)):ae(n.POLYGON_OFFSET_FILL)}function tt(D){D?K(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function sn(D){D===void 0&&(D=n.TEXTURE0+G-1),$!==D&&(n.activeTexture(D),$=D)}function Ht(D,se,fe){fe===void 0&&($===null?fe=n.TEXTURE0+G-1:fe=$);let Me=J[fe];Me===void 0&&(Me={type:void 0,texture:void 0},J[fe]=Me),(Me.type!==D||Me.texture!==se)&&($!==fe&&(n.activeTexture(fe),$=fe),n.bindTexture(D,se||Z[D]),Me.type=D,Me.texture=se)}function I(){let D=J[$];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(D){Ie.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ie.copy(D))}function Ge(D){rt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),rt.copy(D))}function Le(D,se){let fe=c.get(se);fe===void 0&&(fe=new WeakMap,c.set(se,fe));let Me=fe.get(D);Me===void 0&&(Me=n.getUniformBlockIndex(se,D.name),fe.set(D,Me))}function de(D,se){let Me=c.get(se).get(D);l.get(se)!==Me&&(n.uniformBlockBinding(se,Me,D.__bindingPointIndex),l.set(se,Me))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,J={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,M=null,v=null,T=null,y=null,w=new Ue(0,0,0),E=0,b=!1,S=null,R=null,P=null,k=null,O=null,Ie.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:ae,bindFramebuffer:ve,drawBuffers:Te,useProgram:st,setBlending:kt,setMaterial:je,setFlipSided:We,setCullFace:Ee,setLineWidth:Dt,setPolygonOffset:Ce,setScissorTest:tt,activeTexture:sn,bindTexture:Ht,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:Pe,texImage3D:re,updateUBOMapping:Le,uniformBlockBinding:de,texStorage2D:le,texStorage3D:Re,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:De,scissor:ge,viewport:Ge,reset:et}}function nb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):Xa("canvas")}function x(I,A,H){let Y=1,Q=Ht(I);if((Q.width>H||Q.height>H)&&(Y=H/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(Y*Q.width),De=Math.floor(Y*Q.height);f===void 0&&(f=g(q,De));let le=A?g(q,De):f;return le.width=q,le.height=De,le.getContext("2d").drawImage(I,0,0,q,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+De+")."),le}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,A,H,Y,Q=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=A;if(A===n.RED&&(H===n.FLOAT&&(q=n.R32F),H===n.HALF_FLOAT&&(q=n.R16F),H===n.UNSIGNED_BYTE&&(q=n.R8)),A===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.R8UI),H===n.UNSIGNED_SHORT&&(q=n.R16UI),H===n.UNSIGNED_INT&&(q=n.R32UI),H===n.BYTE&&(q=n.R8I),H===n.SHORT&&(q=n.R16I),H===n.INT&&(q=n.R32I)),A===n.RG&&(H===n.FLOAT&&(q=n.RG32F),H===n.HALF_FLOAT&&(q=n.RG16F),H===n.UNSIGNED_BYTE&&(q=n.RG8)),A===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RG8UI),H===n.UNSIGNED_SHORT&&(q=n.RG16UI),H===n.UNSIGNED_INT&&(q=n.RG32UI),H===n.BYTE&&(q=n.RG8I),H===n.SHORT&&(q=n.RG16I),H===n.INT&&(q=n.RG32I)),A===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(q=n.RGB16UI),H===n.UNSIGNED_INT&&(q=n.RGB32UI),H===n.BYTE&&(q=n.RGB8I),H===n.SHORT&&(q=n.RGB16I),H===n.INT&&(q=n.RGB32I)),A===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),H===n.UNSIGNED_INT&&(q=n.RGBA32UI),H===n.BYTE&&(q=n.RGBA8I),H===n.SHORT&&(q=n.RGBA16I),H===n.INT&&(q=n.RGBA32I)),A===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),A===n.RGBA){let De=Q?Ga:ct.getTransfer(Y);H===n.FLOAT&&(q=n.RGBA32F),H===n.HALF_FLOAT&&(q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(q=De===gt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(I,A){let H;return I?A===null||A===os||A===Vo?H=n.DEPTH24_STENCIL8:A===Ui?H=n.DEPTH32F_STENCIL8:A===Bo&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===os||A===Vo?H=n.DEPTH_COMPONENT24:A===Ui?H=n.DEPTH_COMPONENT32F:A===Bo&&(H=n.DEPTH_COMPONENT16),H}function T(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gn&&I.minFilter!==ki?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function y(I){let A=I.target;A.removeEventListener("dispose",y),E(A),A.isVideoTexture&&h.delete(A)}function w(I){let A=I.target;A.removeEventListener("dispose",w),S(A)}function E(I){let A=i.get(I);if(A.__webglInit===void 0)return;let H=I.source,Y=u.get(H);if(Y){let Q=Y[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(I),Object.keys(Y).length===0&&u.delete(H)}i.remove(I)}function b(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let H=I.source,Y=u.get(H);delete Y[A.__cacheKey],o.memory.textures--}function S(I){let A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(A.__webglFramebuffer[Y]))for(let Q=0;Q<A.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(A.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(A.__webglFramebuffer[Y]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[Y])}else{if(Array.isArray(A.__webglFramebuffer))for(let Y=0;Y<A.__webglFramebuffer.length;Y++)n.deleteFramebuffer(A.__webglFramebuffer[Y]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Y=0;Y<A.__webglColorRenderbuffer.length;Y++)A.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[Y]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=I.textures;for(let Y=0,Q=H.length;Y<Q;Y++){let q=i.get(H[Y]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(H[Y])}i.remove(I)}let R=0;function P(){R=0}function k(){let I=R;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),R+=1,I}function O(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function G(I,A){let H=i.get(I);if(I.isVideoTexture&&tt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,I,A);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+A)}function V(I,A){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Z(H,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+A)}function U(I,A){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Z(H,I,A);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+A)}function z(I,A){let H=i.get(I);if(I.version>0&&H.__version!==I.version){K(H,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+A)}let $={[Lo]:n.REPEAT,[Kr]:n.CLAMP_TO_EDGE,[Lc]:n.MIRRORED_REPEAT},J={[Gn]:n.NEAREST,[Bm]:n.NEAREST_MIPMAP_NEAREST,[hl]:n.NEAREST_MIPMAP_LINEAR,[ki]:n.LINEAR,[uh]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},ie={[Wm]:n.NEVER,[jm]:n.ALWAYS,[Xm]:n.LESS,[Zu]:n.LEQUAL,[qm]:n.EQUAL,[Zm]:n.GEQUAL,[$m]:n.GREATER,[Ym]:n.NOTEQUAL};function xe(I,A){if(A.type===Ui&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ki||A.magFilter===uh||A.magFilter===hl||A.magFilter===ss||A.minFilter===ki||A.minFilter===uh||A.minFilter===hl||A.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,$[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,$[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,$[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,J[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,J[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ie[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Gn||A.minFilter!==hl&&A.minFilter!==ss||A.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ie(I,A){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",y));let Y=A.source,Q=u.get(Y);Q===void 0&&(Q={},u.set(Y,Q));let q=O(A);if(q!==I.__cacheKey){Q[q]===void 0&&(Q[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[q].usedTimes++;let De=Q[I.__cacheKey];De!==void 0&&(Q[I.__cacheKey].usedTimes--,De.usedTimes===0&&b(A)),I.__cacheKey=q,I.__webglTexture=Q[q].texture}return H}function rt(I,A,H){return Math.floor(Math.floor(I/H)/A)}function Qe(I,A,H,Y){let q=I.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,H,Y,A.data);else{q.sort((re,ge)=>re.start-ge.start);let De=0;for(let re=1;re<q.length;re++){let ge=q[De],Ge=q[re],Le=ge.start+ge.count,de=rt(Ge.start,A.width,4),et=rt(ge.start,A.width,4);Ge.start<=Le+1&&de===et&&rt(Ge.start+Ge.count-1,A.width,4)===de?ge.count=Math.max(ge.count,Ge.start+Ge.count-ge.start):(++De,q[De]=Ge)}q.length=De+1;let le=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let re=0,ge=q.length;re<ge;re++){let Ge=q[re],Le=Math.floor(Ge.start/4),de=Math.ceil(Ge.count/4),et=Le%A.width,D=Math.floor(Le/A.width),se=de,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,et,D,se,fe,H,Y,A.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Z(I,A,H){let Y=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Y=n.TEXTURE_3D);let Q=Ie(I,A),q=A.source;t.bindTexture(Y,I.__webglTexture,n.TEXTURE0+H);let De=i.get(q);if(q.version!==De.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);let le=ct.getPrimaries(ct.workingColorSpace),Re=A.colorSpace===Er?null:ct.getPrimaries(A.colorSpace),Pe=A.colorSpace===Er||le===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let re=x(A.image,!1,r.maxTextureSize);re=sn(A,re);let ge=s.convert(A.format,A.colorSpace),Ge=s.convert(A.type),Le=M(A.internalFormat,ge,Ge,A.colorSpace,A.isVideoTexture);xe(Y,A);let de,et=A.mipmaps,D=A.isVideoTexture!==!0,se=De.__version===void 0||Q===!0,fe=q.dataReady,Me=T(A,re);if(A.isDepthTexture)Le=v(A.format===Go,A.type),se&&(D?t.texStorage2D(n.TEXTURE_2D,1,Le,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Le,re.width,re.height,0,ge,Ge,null));else if(A.isDataTexture)if(et.length>0){D&&se&&t.texStorage2D(n.TEXTURE_2D,Me,Le,et[0].width,et[0].height);for(let te=0,j=et.length;te<j;te++)de=et[te],D?fe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,ge,Ge,de.data):t.texImage2D(n.TEXTURE_2D,te,Le,de.width,de.height,0,ge,Ge,de.data);A.generateMipmaps=!1}else D?(se&&t.texStorage2D(n.TEXTURE_2D,Me,Le,re.width,re.height),fe&&Qe(A,re,ge,Ge)):t.texImage2D(n.TEXTURE_2D,0,Le,re.width,re.height,0,ge,Ge,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){D&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Le,et[0].width,et[0].height,re.depth);for(let te=0,j=et.length;te<j;te++)if(de=et[te],A.format!==xi)if(ge!==null)if(D){if(fe)if(A.layerUpdates.size>0){let Ae=td(de.width,de.height,A.format,A.type);for(let Ze of A.layerUpdates){let At=de.data.subarray(Ze*Ae/de.data.BYTES_PER_ELEMENT,(Ze+1)*Ae/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Ze,de.width,de.height,1,ge,At)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,re.depth,ge,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Le,de.width,de.height,re.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,re.depth,ge,Ge,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Le,de.width,de.height,re.depth,0,ge,Ge,de.data)}else{D&&se&&t.texStorage2D(n.TEXTURE_2D,Me,Le,et[0].width,et[0].height);for(let te=0,j=et.length;te<j;te++)de=et[te],A.format!==xi?ge!==null?D?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,ge,de.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Le,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?fe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,de.width,de.height,ge,Ge,de.data):t.texImage2D(n.TEXTURE_2D,te,Le,de.width,de.height,0,ge,Ge,de.data)}else if(A.isDataArrayTexture)if(D){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Le,re.width,re.height,re.depth),fe)if(A.layerUpdates.size>0){let te=td(re.width,re.height,A.format,A.type);for(let j of A.layerUpdates){let Ae=re.data.subarray(j*te/re.data.BYTES_PER_ELEMENT,(j+1)*te/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,re.width,re.height,1,ge,Ge,Ae)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ge,Ge,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,re.width,re.height,re.depth,0,ge,Ge,re.data);else if(A.isData3DTexture)D?(se&&t.texStorage3D(n.TEXTURE_3D,Me,Le,re.width,re.height,re.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ge,Ge,re.data)):t.texImage3D(n.TEXTURE_3D,0,Le,re.width,re.height,re.depth,0,ge,Ge,re.data);else if(A.isFramebufferTexture){if(se)if(D)t.texStorage2D(n.TEXTURE_2D,Me,Le,re.width,re.height);else{let te=re.width,j=re.height;for(let Ae=0;Ae<Me;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Le,te,j,0,ge,Ge,null),te>>=1,j>>=1}}else if(et.length>0){if(D&&se){let te=Ht(et[0]);t.texStorage2D(n.TEXTURE_2D,Me,Le,te.width,te.height)}for(let te=0,j=et.length;te<j;te++)de=et[te],D?fe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ge,Ge,de):t.texImage2D(n.TEXTURE_2D,te,Le,ge,Ge,de);A.generateMipmaps=!1}else if(D){if(se){let te=Ht(re);t.texStorage2D(n.TEXTURE_2D,Me,Le,te.width,te.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ge,re)}else t.texImage2D(n.TEXTURE_2D,0,Le,ge,Ge,re);m(A)&&p(Y),De.__version=q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function K(I,A,H){if(A.image.length!==6)return;let Y=Ie(I,A),Q=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let q=i.get(Q);if(Q.version!==q.__version||Y===!0){t.activeTexture(n.TEXTURE0+H);let De=ct.getPrimaries(ct.workingColorSpace),le=A.colorSpace===Er?null:ct.getPrimaries(A.colorSpace),Re=A.colorSpace===Er||De===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Pe=A.isCompressedTexture||A.image[0].isCompressedTexture,re=A.image[0]&&A.image[0].isDataTexture,ge=[];for(let j=0;j<6;j++)!Pe&&!re?ge[j]=x(A.image[j],!0,r.maxCubemapSize):ge[j]=re?A.image[j].image:A.image[j],ge[j]=sn(A,ge[j]);let Ge=ge[0],Le=s.convert(A.format,A.colorSpace),de=s.convert(A.type),et=M(A.internalFormat,Le,de,A.colorSpace),D=A.isVideoTexture!==!0,se=q.__version===void 0||Y===!0,fe=Q.dataReady,Me=T(A,Ge);xe(n.TEXTURE_CUBE_MAP,A);let te;if(Pe){D&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,et,Ge.width,Ge.height);for(let j=0;j<6;j++){te=ge[j].mipmaps;for(let Ae=0;Ae<te.length;Ae++){let Ze=te[Ae];A.format!==xi?Le!==null?D?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae,0,0,Ze.width,Ze.height,Le,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae,et,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae,0,0,Ze.width,Ze.height,Le,de,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae,et,Ze.width,Ze.height,0,Le,de,Ze.data)}}}else{if(te=A.mipmaps,D&&se){te.length>0&&Me++;let j=Ht(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,et,j.width,j.height)}for(let j=0;j<6;j++)if(re){D?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ge[j].width,ge[j].height,Le,de,ge[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,et,ge[j].width,ge[j].height,0,Le,de,ge[j].data);for(let Ae=0;Ae<te.length;Ae++){let At=te[Ae].image[j].image;D?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae+1,0,0,At.width,At.height,Le,de,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae+1,et,At.width,At.height,0,Le,de,At.data)}}else{D?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Le,de,ge[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,et,Le,de,ge[j]);for(let Ae=0;Ae<te.length;Ae++){let Ze=te[Ae];D?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae+1,0,0,Le,de,Ze.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae+1,et,Le,de,Ze.image[j])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),q.__version=Q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ae(I,A,H,Y,Q,q){let De=s.convert(H.format,H.colorSpace),le=s.convert(H.type),Re=M(H.internalFormat,De,le,H.colorSpace),Pe=i.get(A),re=i.get(H);if(re.__renderTarget=A,!Pe.__hasExternalTextures){let ge=Math.max(1,A.width>>q),Ge=Math.max(1,A.height>>q);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,Re,ge,Ge,A.depth,0,De,le,null):t.texImage2D(Q,q,Re,ge,Ge,0,De,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ce(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,re.__webglTexture,0,Dt(A)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,re.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(I,A,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let Y=A.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,q=v(A.stencilBuffer,Q),De=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=Dt(A);Ce(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,q,A.width,A.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,q,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,q,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,I)}else{let Y=A.textures;for(let Q=0;Q<Y.length;Q++){let q=Y[Q],De=s.convert(q.format,q.colorSpace),le=s.convert(q.type),Re=M(q.internalFormat,De,le,q.colorSpace),Pe=Dt(A);H&&Ce(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Re,A.width,A.height):Ce(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Re,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Re,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(A.depthTexture);Y.__renderTarget=A,(!Y.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),G(A.depthTexture,0);let Q=Y.__webglTexture,q=Dt(A);if(A.depthTexture.format===ko)Ce(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(A.depthTexture.format===Go)Ce(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function st(I){let A=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Y){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=Y}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?Te(A.__webglFramebuffer[0],I):Te(A.__webglFramebuffer,I)}else if(H){A.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Y]),A.__webglDepthbuffer[Y]===void 0)A.__webglDepthbuffer[Y]=n.createRenderbuffer(),ve(A.__webglDepthbuffer[Y],I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ve(A.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yn(I,A,H){let Y=i.get(I);A!==void 0&&ae(Y.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&st(I)}function L(I){let A=I.texture,H=i.get(I),Y=i.get(A);I.addEventListener("dispose",w);let Q=I.textures,q=I.isWebGLCubeRenderTarget===!0,De=Q.length>1;if(De||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=A.version,o.memory.textures++),q){H.__webglFramebuffer=[];for(let le=0;le<6;le++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[le]=[];for(let Re=0;Re<A.mipmaps.length;Re++)H.__webglFramebuffer[le][Re]=n.createFramebuffer()}else H.__webglFramebuffer[le]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let le=0;le<A.mipmaps.length;le++)H.__webglFramebuffer[le]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(De)for(let le=0,Re=Q.length;le<Re;le++){let Pe=i.get(Q[le]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ce(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let Re=Q[le];H.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[le]);let Pe=s.convert(Re.format,Re.colorSpace),re=s.convert(Re.type),ge=M(Re.internalFormat,Pe,re,Re.colorSpace,I.isXRRenderTarget===!0),Ge=Dt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,ge,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,H.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),xe(n.TEXTURE_CUBE_MAP,A);for(let le=0;le<6;le++)if(A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)ae(H.__webglFramebuffer[le][Re],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re);else ae(H.__webglFramebuffer[le],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let le=0,Re=Q.length;le<Re;le++){let Pe=Q[le],re=i.get(Pe),ge=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,re.__webglTexture),xe(ge,Pe),ae(H.__webglFramebuffer,I,Pe,n.COLOR_ATTACHMENT0+le,ge,0),m(Pe)&&p(ge)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,Y.__webglTexture),xe(le,A),A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)ae(H.__webglFramebuffer[Re],I,A,n.COLOR_ATTACHMENT0,le,Re);else ae(H.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,le,0);m(A)&&p(le),t.unbindTexture()}I.depthBuffer&&st(I)}function kt(I){let A=I.textures;for(let H=0,Y=A.length;H<Y;H++){let Q=A[H];if(m(Q)){let q=_(I),De=i.get(Q).__webglTexture;t.bindTexture(q,De),p(q),t.unbindTexture()}}}let je=[],We=[];function Ee(I){if(I.samples>0){if(Ce(I)===!1){let A=I.textures,H=I.width,Y=I.height,Q=n.COLOR_BUFFER_BIT,q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(I),le=A.length>1;if(le)for(let Pe=0;Pe<A.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Re=I.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<A.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let re=i.get(A[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,H,Y,0,0,H,Y,Q,n.NEAREST),l===!0&&(je.length=0,We.length=0,je.push(n.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(je.push(q),We.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,We)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Pe=0;Pe<A.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let re=i.get(A[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Dt(I){return Math.min(r.maxSamples,I.samples)}function Ce(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function tt(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function sn(I,A){let H=I.colorSpace,Y=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ns&&H!==Er&&(ct.getTransfer(H)===gt?(Y!==xi||Q!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function Ht(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=U,this.setTextureCube=z,this.rebindTextures=yn,this.setupRenderTarget=L,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ce}function ib(n,e){function t(i,r=Er){let s,o=ct.getTransfer(r);if(i===zi)return n.UNSIGNED_BYTE;if(i===ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===Bo)return n.UNSIGNED_SHORT;if(i===dh)return n.INT;if(i===os)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Ho)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===xi)return n.RGBA;if(i===ko)return n.DEPTH_COMPONENT;if(i===Go)return n.DEPTH_STENCIL;if(i===gh)return n.RED;if(i===xh)return n.RED_INTEGER;if(i===$u)return n.RG;if(i===vh)return n.RG_INTEGER;if(i===yh)return n.RGBA_INTEGER;if(i===fl||i===ul||i===dl||i===pl)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_h||i===bh||i===Mh||i===wh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_h)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sh||i===Th||i===Ah)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Sh||i===Th)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ah)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eh||i===Ch||i===Rh||i===Ih||i===Ph||i===Lh||i===kh||i===Dh||i===zh||i===Uh||i===Nh||i===Fh||i===Oh||i===Bh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Eh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ch)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ih)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ph)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hh||i===Vh||i===Gh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hh)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wh||i===Xh||i===qh||i===$h)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Wh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$h)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function ab(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ku(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,Ys.copy(v),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),m.envMapRotation.value.setFromMatrix4(ob.makeRotationFromEuler(Ys)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let v=M.program;i.uniformBlockBinding(_,v)}function c(_,M){let v=r[_.id];v===void 0&&(g(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",m));let T=M.program;i.updateUBOMapping(_,T);let y=e.render.frame;s[_.id]!==y&&(u(_),s[_.id]=y)}function h(_){let M=f();_.__bindingPointIndex=M;let v=n.createBuffer(),T=_.__size,y=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let M=r[_.id],v=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,w=v.length;y<w;y++){let E=Array.isArray(v[y])?v[y]:[v[y]];for(let b=0,S=E.length;b<S;b++){let R=E[b];if(d(R,y,b,T)===!0){let P=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],O=0;for(let G=0;G<k.length;G++){let V=k[G],U=x(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,P+O,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,O),O+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,M,v,T){let y=_.value,w=M+"_"+v;if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:T[w]=y.clone(),!0;{let E=T[w];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return T[w]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function g(_){let M=_.uniforms,v=0,T=16;for(let w=0,E=M.length;w<E;w++){let b=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,R=b.length;S<R;S++){let P=b[S],k=Array.isArray(P.value)?P.value:[P.value];for(let O=0,G=k.length;O<G;O++){let V=k[O],U=x(V),z=v%T,$=z%U.boundary,J=z+$;v+=$,J!==0&&T-J<U.storage&&(v+=T-J),P.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=U.storage}}}let y=v%T;return y>0&&(v+=T-y),_.__size=v,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var U2,N2,F2,O2,B2,H2,V2,G2,W2,X2,q2,$2,Y2,Z2,j2,J2,K2,Q2,ev,tv,nv,iv,rv,sv,ov,av,lv,cv,hv,fv,uv,dv,pv,mv,gv,xv,vv,yv,_v,bv,Mv,wv,Sv,Tv,Av,Ev,Cv,Rv,Iv,Pv,Lv,kv,Dv,zv,Uv,Nv,Fv,Ov,Bv,Hv,Vv,Gv,Wv,Xv,qv,$v,Yv,Zv,jv,Jv,Kv,Qv,ey,ty,ny,iy,ry,sy,oy,ay,ly,cy,hy,fy,uy,dy,py,my,gy,xy,vy,yy,_y,by,My,wy,Sy,Ty,Ay,Ey,Cy,Ry,Iy,Py,Ly,ky,Dy,zy,Uy,Ny,Fy,Oy,By,Hy,Vy,Gy,Wy,Xy,qy,$y,Yy,Zy,jy,Jy,Ky,Qy,e_,t_,n_,i_,r_,s_,o_,a_,l_,c_,h_,f_,u_,d_,p_,Ke,ue,Ki,Yh,$s,m_,Xo,n0,js,id,i0,rd,sd,od,ad,Zs,Wo,r0,M_,Jh,A0,l0,E0,C0,R0,c0,h0,f0,u0,d0,cd,hd,fd,ld,qo,y3,_3,g0,jh,R3,I3,L3,B3,dd,pd,$3,J3,K3,eb,rb,sb,md,gd,Ys,ob,Kh,Qi=qe(()=>{nd();nd();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */U2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N2=`#ifdef USE_ALPHAHASH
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
#endif`,F2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V2=`#ifdef USE_AOMAP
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
#endif`,G2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W2=`#ifdef USE_BATCHING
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
#endif`,X2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z2=`#ifdef USE_IRIDESCENCE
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
#endif`,j2=`#ifdef USE_BUMPMAP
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
#endif`,J2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,ov=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,av=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uv="gl_FragColor = linearToOutputTexel( gl_FragColor );",dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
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
}`,Sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ev=`uniform bool receiveShadow;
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
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kv=`PhysicalMaterial material;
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
#endif`,Dv=`struct PhysicalMaterial {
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
}`,zv=`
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xv=`#if defined( USE_POINTS_UV )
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
#endif`,qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,my=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_y=`float getShadowMask() {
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
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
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
}`,Vy=`#if DEPTH_PACKING == 3200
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
}`,Gy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`uniform float scale;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,jy=`uniform vec3 diffuse;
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
}`,Jy=`#define LAMBERT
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
}`,Ky=`#define LAMBERT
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
}`,Qy=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,n_=`#define NORMAL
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
}`,i_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,l_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,p_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:U2,alphahash_pars_fragment:N2,alphamap_fragment:F2,alphamap_pars_fragment:O2,alphatest_fragment:B2,alphatest_pars_fragment:H2,aomap_fragment:V2,aomap_pars_fragment:G2,batching_pars_vertex:W2,batching_vertex:X2,begin_vertex:q2,beginnormal_vertex:$2,bsdfs:Y2,iridescence_fragment:Z2,bumpmap_pars_fragment:j2,clipping_planes_fragment:J2,clipping_planes_pars_fragment:K2,clipping_planes_pars_vertex:Q2,clipping_planes_vertex:ev,color_fragment:tv,color_pars_fragment:nv,color_pars_vertex:iv,color_vertex:rv,common:sv,cube_uv_reflection_fragment:ov,defaultnormal_vertex:av,displacementmap_pars_vertex:lv,displacementmap_vertex:cv,emissivemap_fragment:hv,emissivemap_pars_fragment:fv,colorspace_fragment:uv,colorspace_pars_fragment:dv,envmap_fragment:pv,envmap_common_pars_fragment:mv,envmap_pars_fragment:gv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Cv,envmap_vertex:vv,fog_vertex:yv,fog_pars_vertex:_v,fog_fragment:bv,fog_pars_fragment:Mv,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Sv,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Av,lights_pars_begin:Ev,lights_toon_fragment:Rv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Lv,lights_physical_fragment:kv,lights_physical_pars_fragment:Dv,lights_fragment_begin:zv,lights_fragment_maps:Uv,lights_fragment_end:Nv,logdepthbuf_fragment:Fv,logdepthbuf_pars_fragment:Ov,logdepthbuf_pars_vertex:Bv,logdepthbuf_vertex:Hv,map_fragment:Vv,map_pars_fragment:Gv,map_particle_fragment:Wv,map_particle_pars_fragment:Xv,metalnessmap_fragment:qv,metalnessmap_pars_fragment:$v,morphinstance_vertex:Yv,morphcolor_vertex:Zv,morphnormal_vertex:jv,morphtarget_pars_vertex:Jv,morphtarget_vertex:Kv,normal_fragment_begin:Qv,normal_fragment_maps:ey,normal_pars_fragment:ty,normal_pars_vertex:ny,normal_vertex:iy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:oy,clearcoat_pars_fragment:ay,iridescence_pars_fragment:ly,opaque_fragment:cy,packing:hy,premultiplied_alpha_fragment:fy,project_vertex:uy,dithering_fragment:dy,dithering_pars_fragment:py,roughnessmap_fragment:my,roughnessmap_pars_fragment:gy,shadowmap_pars_fragment:xy,shadowmap_pars_vertex:vy,shadowmap_vertex:yy,shadowmask_pars_fragment:_y,skinbase_vertex:by,skinning_pars_vertex:My,skinning_vertex:wy,skinnormal_vertex:Sy,specularmap_fragment:Ty,specularmap_pars_fragment:Ay,tonemapping_fragment:Ey,tonemapping_pars_fragment:Cy,transmission_fragment:Ry,transmission_pars_fragment:Iy,uv_pars_fragment:Py,uv_pars_vertex:Ly,uv_vertex:ky,worldpos_vertex:Dy,background_vert:zy,background_frag:Uy,backgroundCube_vert:Ny,backgroundCube_frag:Fy,cube_vert:Oy,cube_frag:By,depth_vert:Hy,depth_frag:Vy,distanceRGBA_vert:Gy,distanceRGBA_frag:Wy,equirect_vert:Xy,equirect_frag:qy,linedashed_vert:$y,linedashed_frag:Yy,meshbasic_vert:Zy,meshbasic_frag:jy,meshlambert_vert:Jy,meshlambert_frag:Ky,meshmatcap_vert:Qy,meshmatcap_frag:e_,meshnormal_vert:t_,meshnormal_frag:n_,meshphong_vert:i_,meshphong_frag:r_,meshphysical_vert:s_,meshphysical_frag:o_,meshtoon_vert:a_,meshtoon_frag:l_,points_vert:c_,points_frag:h_,shadow_vert:f_,shadow_frag:u_,sprite_vert:d_,sprite_frag:p_},ue={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ki={basic:{uniforms:Sn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Sn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Sn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Sn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Sn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Sn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Sn([ue.points,ue.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Sn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Sn([ue.common,ue.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Sn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Sn([ue.sprite,ue.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Sn([ue.common,ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Sn([ue.lights,ue.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ki.physical={uniforms:Sn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};Yh={r:0,b:0,g:0},$s=new ni,m_=new ft;Xo=4,n0=[.125,.215,.35,.446,.526,.582],js=20,id=new Vs,i0=new Ue,rd=null,sd=0,od=0,ad=!1,Zs=(1+Math.sqrt(5))/2,Wo=1/Zs,r0=[new F(-Zs,Wo,0),new F(Zs,Wo,0),new F(-Wo,0,Zs),new F(Wo,0,Zs),new F(0,Zs,-Wo),new F(0,Zs,Wo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],M_=new F,Jh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=M_}=s;rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rd,sd,od),this._renderer.xr.enabled=ad,e.scissorTest=!1,Zh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ki,minFilter:ki,generateMipmaps:!1,type:Ho,format:xi,colorSpace:Ns,depthBuffer:!1},r=s0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=s0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w_(s)),this._blurMaterial=S_(s,e,t)}return r}_compileMaterial(e){let t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,id)}_sceneToCubeUV(e,t,i,r,s){let l=new Mn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(i0),f.toneMapping=Ar,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new gi({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),m=new Vt(new ts,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(i0),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let T=this._cubeSize;Zh(r,v*T,M>2?T:0,T,T),f.setRenderTarget(r),p&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ws||e.mapping===Xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Zh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,id)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=r0[(r-s-1)%r0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Vt(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*js-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):js;m>js&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let p=[],_=0;for(let w=0;w<js;++w){let E=w/x,b=Math.exp(-E*E/2);p.push(b),w===0?_+=b:w<m&&(_+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;let v=this._sizeLods[r],T=3*v*(r>M-Xo?r-M+Xo:0),y=4*(this._cubeSize-v);Zh(t,T,y,3*v,2*v),l.setRenderTarget(t),l.render(f,id)}};A0=new Ln,l0=new tl(1,1),E0=new qa,C0=new Nc,R0=new Ja,c0=[],h0=[],f0=new Float32Array(16),u0=new Float32Array(9),d0=new Float32Array(4);cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=J_(t.type)}},hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x3(t.type)}},fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},ld=/(\w+)(\])?(\[|\.)?/g;qo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);v3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};y3=37297,_3=0;g0=new Je;jh=new F;R3=/^[ \t]*#include +<([\w\d./]+)>/gm;I3=new Map;L3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;B3=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pd(e),t.set(e,i)),i}},pd=class{constructor(e){this.id=B3++,this.code=e,this.usedTimes=0}};$3=0;J3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K3=`uniform sampler2D shadow_pass;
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
}`;eb={[nh]:ih,[rh]:ah,[sh]:lh,[Us]:oh,[ih]:nh,[ah]:rh,[lh]:sh,[oh]:Us};rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sb=`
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

}`,md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Di({vertexShader:rb,fragmentShader:sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends Mr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new md,p={},_=t.getContextAttributes(),M=null,v=null,T=[],y=[],w=new it,E=null,b=new Mn;b.viewport=new Ft;let S=new Mn;S.viewport=new Ft;let R=[b,S],P=new Qc,k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=T[Z];return K===void 0&&(K=new Uo,T[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=T[Z];return K===void 0&&(K=new Uo,T[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=T[Z];return K===void 0&&(K=new Uo,T[Z]=K),K.getHandSpace()};function G(Z){let K=y.indexOf(Z.inputSource);if(K===-1)return;let ae=T[K];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,c||o),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",U);for(let Z=0;Z<T.length;Z++){let K=y[Z];K!==null&&(y[Z]=null,T[Z].disconnect(K))}k=null,O=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(M),d=null,u=null,f=null,r=null,v=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",V),r.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ve=null,Te=null;_.depth&&(Te=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=_.stencil?Go:ko,ve=_.stencil?Vo:os);let st={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(st),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Yi(u.textureWidth,u.textureHeight,{format:xi,type:zi,depthTexture:new tl(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Yi(d.framebufferWidth,d.framebufferHeight,{format:xi,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Qe.setContext(r),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(Z){for(let K=0;K<Z.removed.length;K++){let ae=Z.removed[K],ve=y.indexOf(ae);ve>=0&&(y[ve]=null,T[ve].disconnect(ae))}for(let K=0;K<Z.added.length;K++){let ae=Z.added[K],ve=y.indexOf(ae);if(ve===-1){for(let st=0;st<T.length;st++)if(st>=y.length){y.push(ae),ve=st;break}else if(y[st]===null){y[st]=ae,ve=st;break}if(ve===-1)break}let Te=T[ve];Te&&Te.connect(ae)}}let z=new F,$=new F;function J(Z,K,ae){z.setFromMatrixPosition(K.matrixWorld),$.setFromMatrixPosition(ae.matrixWorld);let ve=z.distanceTo($),Te=K.projectionMatrix.elements,st=ae.projectionMatrix.elements,yn=Te[14]/(Te[10]-1),L=Te[14]/(Te[10]+1),kt=(Te[9]+1)/Te[5],je=(Te[9]-1)/Te[5],We=(Te[8]-1)/Te[0],Ee=(st[8]+1)/st[0],Dt=yn*We,Ce=yn*Ee,tt=ve/(-We+Ee),sn=tt*-We;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(sn),Z.translateZ(tt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Te[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ht=yn+tt,I=L+tt,A=Dt-sn,H=Ce+(ve-sn),Y=kt*L/I*Ht,Q=je*L/I*Ht;Z.projectionMatrix.makePerspective(A,H,Y,Q,Ht,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ie(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let K=Z.near,ae=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),P.near=S.near=b.near=K,P.far=S.far=b.far=ae,(k!==P.near||O!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,O=P.far),P.layers.mask=Z.layers.mask|6,b.layers.mask=P.layers.mask&3,S.layers.mask=P.layers.mask&5;let ve=Z.parent,Te=P.cameras;ie(P,ve);for(let st=0;st<Te.length;st++)ie(Te[st],ve);Te.length===2?J(P,b,S):P.projectionMatrix.copy(b.projectionMatrix),xe(Z,P,ve)};function xe(Z,K,ae){ae===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Dc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return p[Z]};let Ie=null;function rt(Z,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ve=!1;ae.length!==P.cameras.length&&(P.cameras.length=0,ve=!0);for(let L=0;L<ae.length;L++){let kt=ae[L],je=null;if(d!==null)je=d.getViewport(kt);else{let Ee=f.getViewSubImage(u,kt);je=Ee.viewport,L===0&&(e.setRenderTargetTextures(v,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(v))}let We=R[L];We===void 0&&(We=new Mn,We.layers.enable(L),We.viewport=new Ft,R[L]=We),We.matrix.fromArray(kt.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(kt.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(je.x,je.y,je.width,je.height),L===0&&(P.matrix.copy(We.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ve===!0&&P.cameras.push(We)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let L=f.getDepthInformation(ae[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let L=0;L<ae.length;L++){let kt=ae[L].camera;if(kt){let je=p[kt];je||(je=new nl,p[kt]=je);let We=f.getCameraImage(kt);je.sourceTexture=We}}}}for(let ae=0;ae<T.length;ae++){let ve=y[ae],Te=T[ae];ve!==null&&Te!==void 0&&Te.update(ve,K,c||o)}Ie&&Ie(Z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Qe=new T0;Qe.setAnimationLoop(rt),this.setAnimationLoop=function(Z){Ie=Z},this.dispose=function(){}}},Ys=new ni,ob=new ft;Kh=class{constructor(e={}){let{canvas:t=Jm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=an;let y=0,w=0,E=null,b=-1,S=null,R=new Ft,P=new Ft,k=null,O=new Ue(0),G=0,V=t.width,U=t.height,z=1,$=null,J=null,ie=new Ft(0,0,V,U),xe=new Ft(0,0,V,U),Ie=!1,rt=new ns,Qe=!1,Z=!1,K=new ft,ae=new F,ve=new Ft,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function yn(){return E===null?z:1}let L=i;function kt(C,N){return t.getContext(C,N)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",te,!1),L===null){let N="webgl2";if(L=kt(N,C),L===null)throw kt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let je,We,Ee,Dt,Ce,tt,sn,Ht,I,A,H,Y,Q,q,De,le,Re,Pe,re,ge,Ge,Le,de,et;function D(){je=new A_(L),je.init(),Le=new ib(L,je),We=new y_(L,je,e,Le),Ee=new tb(L,je),We.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),Dt=new R_(L),Ce=new V3,tt=new nb(L,je,Ee,Ce,We,Le,Dt),sn=new b_(v),Ht=new T_(v),I=new z2(L),de=new x_(L,I),A=new E_(L,I,Dt,de),H=new P_(L,A,I,Dt),re=new I_(L,We,tt),le=new __(Ce),Y=new H3(v,sn,Ht,je,We,de,le),Q=new ab(v,Ce),q=new W3,De=new j3(je),Pe=new g_(v,sn,Ht,Ee,H,d,l),Re=new Q3(v,H,We),et=new lb(L,Dt,We,Ee),ge=new v_(L,je,Dt),Ge=new C_(L,je,Dt),Dt.programs=Y.programs,v.capabilities=We,v.extensions=je,v.properties=Ce,v.renderLists=q,v.shadowMap=Re,v.state=Ee,v.info=Dt}D();let se=new gd(v,L);this.xr=se,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=je.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=je.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(V,U,!1))},this.getSize=function(C){return C.set(V,U)},this.setSize=function(C,N,W=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,U=N,t.width=Math.floor(C*z),t.height=Math.floor(N*z),W===!0&&(t.style.width=C+"px",t.style.height=N+"px"),this.setViewport(0,0,C,N)},this.getDrawingBufferSize=function(C){return C.set(V*z,U*z).floor()},this.setDrawingBufferSize=function(C,N,W){V=C,U=N,z=W,t.width=Math.floor(C*W),t.height=Math.floor(N*W),this.setViewport(0,0,C,N)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,N,W,X){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,N,W,X),Ee.viewport(R.copy(ie).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(xe)},this.setScissor=function(C,N,W,X){C.isVector4?xe.set(C.x,C.y,C.z,C.w):xe.set(C,N,W,X),Ee.scissor(P.copy(xe).multiplyScalar(z).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(C){Ee.setScissorTest(Ie=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(C=!0,N=!0,W=!0){let X=0;if(C){let B=!1;if(E!==null){let ne=E.texture.format;B=ne===yh||ne===vh||ne===xh}if(B){let ne=E.texture.type,pe=ne===zi||ne===os||ne===Bo||ne===Vo||ne===ph||ne===mh,we=Pe.getClearColor(),_e=Pe.getClearAlpha(),He=we.r,Xe=we.g,ze=we.b;pe?(g[0]=He,g[1]=Xe,g[2]=ze,g[3]=_e,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=He,x[1]=Xe,x[2]=ze,x[3]=_e,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}N&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Pe.dispose(),q.dispose(),De.dispose(),Ce.dispose(),sn.dispose(),Ht.dispose(),H.dispose(),de.dispose(),et.dispose(),Y.dispose(),se.dispose(),se.removeEventListener("sessionstart",qi),se.removeEventListener("sessionend",kp),Es.stop()};function fe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Dt.autoReset,N=Re.enabled,W=Re.autoUpdate,X=Re.needsUpdate,B=Re.type;D(),Dt.autoReset=C,Re.enabled=N,Re.autoUpdate=W,Re.needsUpdate=X,Re.type=B}function te(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function j(C){let N=C.target;N.removeEventListener("dispose",j),Ae(N)}function Ae(C){Ze(C),Ce.remove(C)}function Ze(C){let N=Ce.get(C).programs;N!==void 0&&(N.forEach(function(W){Y.releaseProgram(W)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,N,W,X,B,ne){N===null&&(N=Te);let pe=B.isMesh&&B.matrixWorld.determinant()<0,we=Zx(C,N,W,X,B);Ee.setMaterial(X,pe);let _e=W.index,He=1;if(X.wireframe===!0){if(_e=A.getWireframeAttribute(W),_e===void 0)return;He=2}let Xe=W.drawRange,ze=W.attributes.position,ot=Xe.start*He,_t=(Xe.start+Xe.count)*He;ne!==null&&(ot=Math.max(ot,ne.start*He),_t=Math.min(_t,(ne.start+ne.count)*He)),_e!==null?(ot=Math.max(ot,0),_t=Math.min(_t,_e.count)):ze!=null&&(ot=Math.max(ot,0),_t=Math.min(_t,ze.count));let Ot=_t-ot;if(Ot<0||Ot===1/0)return;de.setup(B,X,we,W,_e);let It,St=ge;if(_e!==null&&(It=I.get(_e),St=Ge,St.setIndex(It)),B.isMesh)X.wireframe===!0?(Ee.setLineWidth(X.wireframeLinewidth*yn()),St.setMode(L.LINES)):St.setMode(L.TRIANGLES);else if(B.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),Ee.setLineWidth(Fe*yn()),B.isLineSegments?St.setMode(L.LINES):B.isLineLoop?St.setMode(L.LINE_LOOP):St.setMode(L.LINE_STRIP)}else B.isPoints?St.setMode(L.POINTS):B.isSprite&&St.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Do("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))St.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Fe=B._multiDrawStarts,Ut=B._multiDrawCounts,ht=B._multiDrawCount,Jn=_e?I.get(_e).bytesPerElement:1,mo=Ce.get(X).currentProgram.getUniforms();for(let Kn=0;Kn<ht;Kn++)mo.setValue(L,"_gl_DrawID",Kn),St.render(Fe[Kn]/Jn,Ut[Kn])}else if(B.isInstancedMesh)St.renderInstances(ot,Ot,B.count);else if(W.isInstancedBufferGeometry){let Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ut=Math.min(W.instanceCount,Fe);St.renderInstances(ot,Ot,Ut)}else St.render(ot,Ot)};function At(C,N,W){C.transparent===!0&&C.side===Zt&&C.forceSinglePass===!1?(C.side=kn,C.needsUpdate=!0,oc(C,N,W),C.side=br,C.needsUpdate=!0,oc(C,N,W),C.side=Zt):oc(C,N,W)}this.compile=function(C,N,W=null){W===null&&(W=C),p=De.get(W),p.init(N),M.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),C!==W&&C.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ne=B.material;if(ne)if(Array.isArray(ne))for(let pe=0;pe<ne.length;pe++){let we=ne[pe];At(we,W,B),X.add(we)}else At(ne,W,B),X.add(ne)}),p=M.pop(),X},this.compileAsync=function(C,N,W=null){let X=this.compile(C,N,W);return new Promise(B=>{function ne(){if(X.forEach(function(pe){Ce.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){B(C);return}setTimeout(ne,10)}je.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let mt=null;function pr(C){mt&&mt(C)}function qi(){Es.stop()}function kp(){Es.start()}let Es=new T0;Es.setAnimationLoop(pr),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(C){mt=C,se.setAnimationLoop(C),C===null?Es.stop():Es.start()},se.addEventListener("sessionstart",qi),se.addEventListener("sessionend",kp),this.render=function(C,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,N,E),p=De.get(C,M.length),p.init(N),M.push(p),K.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),rt.setFromProjectionMatrix(K,Li,N.reversedDepth),Z=this.localClippingEnabled,Qe=le.init(this.clippingPlanes,Z),m=q.get(C,_.length),m.init(),_.push(m),se.enabled===!0&&se.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&eu(ne,N,-1/0,v.sortObjects)}eu(C,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,J),st=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,st&&Pe.addToRenderList(m,C),this.info.render.frame++,Qe===!0&&le.beginShadows();let W=p.state.shadowsArray;Re.render(W,C,N),Qe===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ne=N.cameras;if(B.length>0)for(let pe=0,we=ne.length;pe<we;pe++){let _e=ne[pe];zp(X,B,C,_e)}st&&Pe.render(C);for(let pe=0,we=ne.length;pe<we;pe++){let _e=ne[pe];Dp(m,C,_e,_e.viewport)}}else B.length>0&&zp(X,B,C,N),st&&Pe.render(C),Dp(m,C,N);E!==null&&w===0&&(tt.updateMultisampleRenderTarget(E),tt.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,N),de.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Qe===!0&&le.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function eu(C,N,W,X){if(C.visible===!1)return;if(C.layers.test(N.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(N);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||rt.intersectsSprite(C)){X&&ve.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let pe=H.update(C),we=C.material;we.visible&&m.push(C,pe,we,W,ve.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||rt.intersectsObject(C))){let pe=H.update(C),we=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ve.copy(C.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ve.copy(pe.boundingSphere.center)),ve.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(we)){let _e=pe.groups;for(let He=0,Xe=_e.length;He<Xe;He++){let ze=_e[He],ot=we[ze.materialIndex];ot&&ot.visible&&m.push(C,pe,ot,W,ve.z,ze)}}else we.visible&&m.push(C,pe,we,W,ve.z,null)}}let ne=C.children;for(let pe=0,we=ne.length;pe<we;pe++)eu(ne[pe],N,W,X)}function Dp(C,N,W,X){let B=C.opaque,ne=C.transmissive,pe=C.transparent;p.setupLightsView(W),Qe===!0&&le.setGlobalState(v.clippingPlanes,W),X&&Ee.viewport(R.copy(X)),B.length>0&&sc(B,N,W),ne.length>0&&sc(ne,N,W),pe.length>0&&sc(pe,N,W),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function zp(C,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Yi(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?Ho:zi,minFilter:ss,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ne=p.state.transmissionRenderTarget[X.id],pe=X.viewport||R;ne.setSize(pe.z*v.transmissionResolutionScale,pe.w*v.transmissionResolutionScale);let we=v.getRenderTarget(),_e=v.getActiveCubeFace(),He=v.getActiveMipmapLevel();v.setRenderTarget(ne),v.getClearColor(O),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),st&&Pe.render(W);let Xe=v.toneMapping;v.toneMapping=Ar;let ze=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Qe===!0&&le.setGlobalState(v.clippingPlanes,X),sc(C,W,X),tt.updateMultisampleRenderTarget(ne),tt.updateRenderTargetMipmap(ne),je.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let _t=0,Ot=N.length;_t<Ot;_t++){let It=N[_t],St=It.object,Fe=It.geometry,Ut=It.material,ht=It.group;if(Ut.side===Zt&&St.layers.test(X.layers)){let Jn=Ut.side;Ut.side=kn,Ut.needsUpdate=!0,Up(St,W,X,Fe,Ut,ht),Ut.side=Jn,Ut.needsUpdate=!0,ot=!0}}ot===!0&&(tt.updateMultisampleRenderTarget(ne),tt.updateRenderTargetMipmap(ne))}v.setRenderTarget(we,_e,He),v.setClearColor(O,G),ze!==void 0&&(X.viewport=ze),v.toneMapping=Xe}function sc(C,N,W){let X=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ne=C.length;B<ne;B++){let pe=C[B],we=pe.object,_e=pe.geometry,He=pe.group,Xe=pe.material;Xe.allowOverride===!0&&X!==null&&(Xe=X),we.layers.test(W.layers)&&Up(we,N,W,_e,Xe,He)}}function Up(C,N,W,X,B,ne){C.onBeforeRender(v,N,W,X,B,ne),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(v,N,W,X,C,ne),B.transparent===!0&&B.side===Zt&&B.forceSinglePass===!1?(B.side=kn,B.needsUpdate=!0,v.renderBufferDirect(W,N,X,B,C,ne),B.side=br,B.needsUpdate=!0,v.renderBufferDirect(W,N,X,B,C,ne),B.side=Zt):v.renderBufferDirect(W,N,X,B,C,ne),C.onAfterRender(v,N,W,X,B,ne)}function oc(C,N,W){N.isScene!==!0&&(N=Te);let X=Ce.get(C),B=p.state.lights,ne=p.state.shadowsArray,pe=B.state.version,we=Y.getParameters(C,B.state,ne,N,W),_e=Y.getProgramCacheKey(we),He=X.programs;X.environment=C.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(C.isMeshStandardMaterial?Ht:sn).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?N.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",j),He=new Map,X.programs=He);let Xe=He.get(_e);if(Xe!==void 0){if(X.currentProgram===Xe&&X.lightsStateVersion===pe)return Fp(C,we),Xe}else we.uniforms=Y.getUniforms(C),C.onBeforeCompile(we,v),Xe=Y.acquireProgram(we,_e),He.set(_e,Xe),X.uniforms=we.uniforms;let ze=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=le.uniform),Fp(C,we),X.needsLights=Jx(C),X.lightsStateVersion=pe,X.needsLights&&(ze.ambientLightColor.value=B.state.ambient,ze.lightProbe.value=B.state.probe,ze.directionalLights.value=B.state.directional,ze.directionalLightShadows.value=B.state.directionalShadow,ze.spotLights.value=B.state.spot,ze.spotLightShadows.value=B.state.spotShadow,ze.rectAreaLights.value=B.state.rectArea,ze.ltc_1.value=B.state.rectAreaLTC1,ze.ltc_2.value=B.state.rectAreaLTC2,ze.pointLights.value=B.state.point,ze.pointLightShadows.value=B.state.pointShadow,ze.hemisphereLights.value=B.state.hemi,ze.directionalShadowMap.value=B.state.directionalShadowMap,ze.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ze.spotShadowMap.value=B.state.spotShadowMap,ze.spotLightMatrix.value=B.state.spotLightMatrix,ze.spotLightMap.value=B.state.spotLightMap,ze.pointShadowMap.value=B.state.pointShadowMap,ze.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Xe,X.uniformsList=null,Xe}function Np(C){if(C.uniformsList===null){let N=C.currentProgram.getUniforms();C.uniformsList=qo.seqWithValue(N.seq,C.uniforms)}return C.uniformsList}function Fp(C,N){let W=Ce.get(C);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Zx(C,N,W,X,B){N.isScene!==!0&&(N=Te),tt.resetTextureUnits();let ne=N.fog,pe=X.isMeshStandardMaterial?N.environment:null,we=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ns,_e=(X.isMeshStandardMaterial?Ht:sn).get(X.envMap||pe),He=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,_t=!!W.morphAttributes.color,Ot=Ar;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ot=v.toneMapping);let It=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,St=It!==void 0?It.length:0,Fe=Ce.get(X),Ut=p.state.lights;if(Qe===!0&&(Z===!0||C!==S)){let Pn=C===S&&X.id===b;le.setState(X,C,Pn)}let ht=!1;X.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Ut.state.version||Fe.outputColorSpace!==we||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==_e||X.fog===!0&&Fe.fog!==ne||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==le.numPlanes||Fe.numIntersection!==le.numIntersection)||Fe.vertexAlphas!==He||Fe.vertexTangents!==Xe||Fe.morphTargets!==ze||Fe.morphNormals!==ot||Fe.morphColors!==_t||Fe.toneMapping!==Ot||Fe.morphTargetsCount!==St)&&(ht=!0):(ht=!0,Fe.__version=X.version);let Jn=Fe.currentProgram;ht===!0&&(Jn=oc(X,N,B));let mo=!1,Kn=!1,Da=!1,Nt=Jn.getUniforms(),ui=Fe.uniforms;if(Ee.useProgram(Jn.program)&&(mo=!0,Kn=!0,Da=!0),X.id!==b&&(b=X.id,Kn=!0),mo||S!==C){Ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Nt.setValue(L,"projectionMatrix",C.projectionMatrix),Nt.setValue(L,"viewMatrix",C.matrixWorldInverse);let Hn=Nt.map.cameraPosition;Hn!==void 0&&Hn.setValue(L,ae.setFromMatrixPosition(C.matrixWorld)),We.logarithmicDepthBuffer&&Nt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Nt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Kn=!0,Da=!0)}if(B.isSkinnedMesh){Nt.setOptional(L,B,"bindMatrix"),Nt.setOptional(L,B,"bindMatrixInverse");let Pn=B.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Nt.setValue(L,"boneTexture",Pn.boneTexture,tt))}B.isBatchedMesh&&(Nt.setOptional(L,B,"batchingTexture"),Nt.setValue(L,"batchingTexture",B._matricesTexture,tt),Nt.setOptional(L,B,"batchingIdTexture"),Nt.setValue(L,"batchingIdTexture",B._indirectTexture,tt),Nt.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Nt.setValue(L,"batchingColorTexture",B._colorsTexture,tt));let di=W.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&re.update(B,W,Jn),(Kn||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,Nt.setValue(L,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ui.envMap.value=_e,ui.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(ui.envMapIntensity.value=N.environmentIntensity),Kn&&(Nt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&jx(ui,Da),ne&&X.fog===!0&&Q.refreshFogUniforms(ui,ne),Q.refreshMaterialUniforms(ui,X,z,U,p.state.transmissionRenderTarget[C.id]),qo.upload(L,Np(Fe),ui,tt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(qo.upload(L,Np(Fe),ui,tt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Nt.setValue(L,"center",B.center),Nt.setValue(L,"modelViewMatrix",B.modelViewMatrix),Nt.setValue(L,"normalMatrix",B.normalMatrix),Nt.setValue(L,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Pn=X.uniformsGroups;for(let Hn=0,tu=Pn.length;Hn<tu;Hn++){let Cs=Pn[Hn];et.update(Cs,Jn),et.bind(Cs,Jn)}}return Jn}function jx(C,N){C.ambientLightColor.needsUpdate=N,C.lightProbe.needsUpdate=N,C.directionalLights.needsUpdate=N,C.directionalLightShadows.needsUpdate=N,C.pointLights.needsUpdate=N,C.pointLightShadows.needsUpdate=N,C.spotLights.needsUpdate=N,C.spotLightShadows.needsUpdate=N,C.rectAreaLights.needsUpdate=N,C.hemisphereLights.needsUpdate=N}function Jx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,N,W){let X=Ce.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ce.get(C.texture).__webglTexture=N,Ce.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,N){let W=Ce.get(C);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let Kx=L.createFramebuffer();this.setRenderTarget=function(C,N=0,W=0){E=C,y=N,w=W;let X=!0,B=null,ne=!1,pe=!1;if(C){let _e=Ce.get(C);if(_e.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(_e.__webglFramebuffer===void 0)tt.setupRenderTarget(C);else if(_e.__hasExternalTextures)tt.rebindTextures(C,Ce.get(C.texture).__webglTexture,Ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ze=C.depthTexture;if(_e.__boundDepthTexture!==ze){if(ze!==null&&Ce.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(pe=!0);let Xe=Ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[N])?B=Xe[N][W]:B=Xe[N],ne=!0):C.samples>0&&tt.useMultisampledRTT(C)===!1?B=Ce.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?B=Xe[W]:B=Xe,R.copy(C.viewport),P.copy(C.scissor),k=C.scissorTest}else R.copy(ie).multiplyScalar(z).floor(),P.copy(xe).multiplyScalar(z).floor(),k=Ie;if(W!==0&&(B=Kx),Ee.bindFramebuffer(L.FRAMEBUFFER,B)&&X&&Ee.drawBuffers(C,B),Ee.viewport(R),Ee.scissor(P),Ee.setScissorTest(k),ne){let _e=Ce.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,W)}else if(pe){let _e=N;for(let He=0;He<C.textures.length;He++){let Xe=Ce.get(C.textures[He]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+He,Xe.__webglTexture,W,_e)}}else if(C!==null&&W!==0){let _e=Ce.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(C,N,W,X,B,ne,pe,we=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(_e=_e[pe]),_e){Ee.bindFramebuffer(L.FRAMEBUFFER,_e);try{let He=C.textures[we],Xe=He.format,ze=He.type;if(!We.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=C.width-X&&W>=0&&W<=C.height-B&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+we),L.readPixels(N,W,X,B,Le.convert(Xe),Le.convert(ze),ne))}finally{let He=E!==null?Ce.get(E).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,N,W,X,B,ne,pe,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(_e=_e[pe]),_e)if(N>=0&&N<=C.width-X&&W>=0&&W<=C.height-B){Ee.bindFramebuffer(L.FRAMEBUFFER,_e);let He=C.textures[we],Xe=He.format,ze=He.type;if(!We.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.bufferData(L.PIXEL_PACK_BUFFER,ne.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+we),L.readPixels(N,W,X,B,Le.convert(Xe),Le.convert(ze),0);let _t=E!==null?Ce.get(E).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,_t);let Ot=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Km(L,Ot,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ne),L.deleteBuffer(ot),L.deleteSync(Ot),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,N=null,W=0){let X=Math.pow(2,-W),B=Math.floor(C.image.width*X),ne=Math.floor(C.image.height*X),pe=N!==null?N.x:0,we=N!==null?N.y:0;tt.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,pe,we,B,ne),Ee.unbindTexture()};let Qx=L.createFramebuffer(),e2=L.createFramebuffer();this.copyTextureToTexture=function(C,N,W=null,X=null,B=0,ne=null){ne===null&&(B!==0?(Do("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=B,B=0):ne=0);let pe,we,_e,He,Xe,ze,ot,_t,Ot,It=C.isCompressedTexture?C.mipmaps[ne]:C.image;if(W!==null)pe=W.max.x-W.min.x,we=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,He=W.min.x,Xe=W.min.y,ze=W.isBox3?W.min.z:0;else{let di=Math.pow(2,-B);pe=Math.floor(It.width*di),we=Math.floor(It.height*di),C.isDataArrayTexture?_e=It.depth:C.isData3DTexture?_e=Math.floor(It.depth*di):_e=1,He=0,Xe=0,ze=0}X!==null?(ot=X.x,_t=X.y,Ot=X.z):(ot=0,_t=0,Ot=0);let St=Le.convert(N.format),Fe=Le.convert(N.type),Ut;N.isData3DTexture?(tt.setTexture3D(N,0),Ut=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(tt.setTexture2DArray(N,0),Ut=L.TEXTURE_2D_ARRAY):(tt.setTexture2D(N,0),Ut=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let ht=L.getParameter(L.UNPACK_ROW_LENGTH),Jn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),mo=L.getParameter(L.UNPACK_SKIP_PIXELS),Kn=L.getParameter(L.UNPACK_SKIP_ROWS),Da=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,It.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,He),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ze);let Nt=C.isDataArrayTexture||C.isData3DTexture,ui=N.isDataArrayTexture||N.isData3DTexture;if(C.isDepthTexture){let di=Ce.get(C),Pn=Ce.get(N),Hn=Ce.get(di.__renderTarget),tu=Ce.get(Pn.__renderTarget);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,tu.__webglFramebuffer);for(let Cs=0;Cs<_e;Cs++)Nt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(C).__webglTexture,B,ze+Cs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(N).__webglTexture,ne,Ot+Cs)),L.blitFramebuffer(He,Xe,pe,we,ot,_t,pe,we,L.DEPTH_BUFFER_BIT,L.NEAREST);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||C.isRenderTargetTexture||Ce.has(C)){let di=Ce.get(C),Pn=Ce.get(N);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,Qx),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,e2);for(let Hn=0;Hn<_e;Hn++)Nt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,di.__webglTexture,B,ze+Hn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,di.__webglTexture,B),ui?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pn.__webglTexture,ne,Ot+Hn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pn.__webglTexture,ne),B!==0?L.blitFramebuffer(He,Xe,pe,we,ot,_t,pe,we,L.COLOR_BUFFER_BIT,L.NEAREST):ui?L.copyTexSubImage3D(Ut,ne,ot,_t,Ot+Hn,He,Xe,pe,we):L.copyTexSubImage2D(Ut,ne,ot,_t,He,Xe,pe,we);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ui?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Ut,ne,ot,_t,Ot,pe,we,_e,St,Fe,It.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Ut,ne,ot,_t,Ot,pe,we,_e,St,It.data):L.texSubImage3D(Ut,ne,ot,_t,Ot,pe,we,_e,St,Fe,It):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ne,ot,_t,pe,we,St,Fe,It.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ne,ot,_t,It.width,It.height,St,It.data):L.texSubImage2D(L.TEXTURE_2D,ne,ot,_t,pe,we,St,Fe,It);L.pixelStorei(L.UNPACK_ROW_LENGTH,ht),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,mo),L.pixelStorei(L.UNPACK_SKIP_ROWS,Kn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Da),ne===0&&N.generateMipmaps&&L.generateMipmap(Ut),Ee.unbindTexture()},this.initRenderTarget=function(C){Ce.get(C).__webglFramebuffer===void 0&&tt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?tt.setTextureCube(C,0):C.isData3DTexture?tt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?tt.setTexture2DArray(C,0):tt.setTexture2D(C,0),Ee.unbindTexture()},this.resetState=function(){y=0,w=0,E=null,Ee.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}});function ef(n){let e=n.wave;for(;e<xl.length&&(n.front?.best||0)>=xl[e];)e++;return e}function ls(n){if(n>=27)return"Блокпост";if(n>=12)return"Второй эшелон";let e=Gt(n);if(e<=6)return["Высота 17","Разъезд","Чёрный бор","Пепелище","Костяной ров","Устье","Разлом"][e];let t=Math.floor((e-7)/10);return hb[vl(e)]+(t?" · "+(t+1):"")}function si(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function Cr(n){if(n<1)return null;let e=si(8364+n*75437),t=(n%2?-1:1)*(4.9+e()*(n>6?8.91:3.2)),i=-n*40+7+(e()-.5)*2.36,r=n===1?3:n===2?2:n===3?0:n===4||e()<Math.min(.38,.63/(n-2))?1:0;return{x:t,z:i,i:n,count:r,number:cb(n)}}function yl(n,e){var t;return(t=n.front.records)[e]??(t[e]={})}function nf(n){let e=n.player,t=n.front;if(e.z>=14&&t.medWave!==n.wave&&(e.hp<e.maxHp||e.z>26))return{...jt,kind:"medic",label:"Медпункт"};let i=Math.max(1,Gt(e.z)),r=Cr(i);for((r.z>e.z+6||ri(n,i).used)&&(r=Cr(++i));ri(n,i).used&&-r.z<t.best+14;)r=Cr(++i);return{...r,kind:cs(n,i)?"radio":"cache",label:"Пост "+r.number}}function cs(n,e){let t=Cr(e);if(!t)return 0;let i=ri(n,e),r=0;for(let s=0;s<t.count;s++)i[P0(e,s)]!==0&&r++;return r}function An(n){if(Yo.has(n))return Yo.get(n);let e=-n*40,t=si((6675285^Math.imul(n,1274231))>>>0),i=(y,w)=>y+(w-y)*t(),r=[],s=[],o=[],a=[],l=[],c=[],h=[],f=(y,w,E,b=0,S=1,R=1)=>r.push({kind:y,x:w,z:E,yaw:b,r:S,h:R}),u=(y,w,E)=>f("wreck",y,w,E,1.97,1.7),d=(y,w,E)=>f("bunker",y,w,E,2.21,2.53),g=(y,w,E=Math.PI/2)=>f("sacks",y,w,E,1.04,.67),x=(y,w,E=0)=>f("hedgehog",y,w,E,.76,.98),m=(y,w,E)=>f("wall",y,w,E,1.4,2);function p(y,w,E="soldier",b=1.1,S=Math.PI){a.push({x:y,z:w,kind:E,travel:b,dir:S,band:n,key:P0(n,a.length)})}let _=Cr(n),M=vl(n);if(n===-1){for(let y of[-1,1]){f("tower",y*6.6,46.85,-.17*y,1.48,5.7),f("truck",y*12.8,35.5,y*.16+3.14,2.08,2.49),f("tent",y*20.5,41.1,-.2*y,2.64,2.5),d(y*20.45,27.5,-.34*y+Math.PI),g(y*4.2,30.9),g(y*6.7,30.9),g(y*12.5,23.9),g(y*15.2,23.9),x(y*24,38.65,.7),p(y*9.2,28.2,"tank",.32,Math.PI+y*.28),p(y*15.94,40,"tank",.32,Math.PI-y*.28);for(let[w,E]of[[3.7,32.48],[6.55,32.49],[12.4,25.49],[15.13,25.48],[18,31.28],[10,40.8],[4.26,42.7],[2.55,41.1],[23.56,33.32],[6.54,22.43]])p(y*w,E,"soldier",.66);h.push([[y*21.8,22.1],[y*22.4,32],[y*25.9,44.7]]),c.push(["crate",y*5,36.81,.3],["crate",y*5.78,37.36,-.04],["crate",y*5.6,36.4,.42])}f("tent",7.8,38.8,-.14,2.57,2.45),f("truck",-6.75,38.2,Math.PI+.04,2.08,2.48),f("truck",-3.6,25.45,Math.PI-.26,2.06,2.38),p(2.8,23.76,"soldier",.84),p(-.76,35.67,"soldier",.64),p(4.92,38.1,"soldier",.32),o.push([-30,22.42,-23,22.42,-19,27,-14.95,27,-10.43,31],[16,32,19.08,34.13,25,34.13,28,31.61,31,31.61]),s.push([-16,33.6,1.86],[23,23.28,2.11],[-1,22.42,1.48])}else if(n===0){u(6,-4.2,-1.03),u(-12,8.8,1.1),u(23,-9.9,2.75),d(-9.3,-1.8,1.2),d(13.45,6.4,-2.36),d(-26.3,-7,2),d(27.6,2,-1.32),m(-3.9,-12.95,1.48),m(18,-17,-.69),m(27,12,0),m(-21.9,15,.3);for(let y of[[-5.4,2.55,-.2],[8.6,-8.35,1],[-14.6,-6,2],[4.8,14.7,2.2],[21.62,3,.65],[-19,11,2.5],[-5.2,9.8,1.2],[9.8,2,.8],[-27,2,1]])x(...y);for(let y of[[-2.6,4.8,1.58],[-2,-6,1.57],[1.32,-6,1.57],[-11.2,2,1.58],[-13.9,2,1.58],[10.6,9.1,1.65],[14,-7.6,0],[4.6,-15,2.27],[-22.7,-11.7,.29],[-12,14.2,1.29],[19.6,-12.1,2.41],[-6,-17,1.32]])g(...y);s.push([-4.3,-2.1,2.15],[7.4,4,2.35],[11,-5,1.65],[-11,-7,2.8],[0,-16,2.8],[-15,11,1.8],[-4,13,1.9],[8,15,1.3],[19,16,2.85],[-25,16,2.9],[26,-6,3.35],[-28,-11,2.2],[-25,-1,1.85],[14,1.6,1.5]),o.push([-27,-16,-18,-16,-14,-12,-8,-12,-4,-8,3,-8,6,-11,16,-11,20,-15,28,-15],[-28,8,-21,8,-17,4,-9,4,-6,7,2,7,6,11,14,11,18,7,25,7],[16,-11,16,-4,19,-1,19,6],[-18,-16,-18,-10,-21,-7,-21,7]);for(let[y,w]of[[-4,4],[6,-.6],[-6,-5],[1,-10],[9,8],[-12,-10],[-14,4],[3,11],[13,-10],[-4.42,14.9],[-8,10.78],[16.34,13.2],[2.67,16.67],[-12.25,16.5],[-23,5.4],[23,11.9]])p(y,w);p(12.4,-1.21,"tank",1.42,1.57),p(-10.7,-8.91,"tank",1.25,1.57),p(-8.7,15.32,"tank",1.1,Math.PI+.43),p(8.2,16.43,"tank",1.08,Math.PI-.65),l.push([2.93,-2.1,.93],[-5.1,5.26,-1.06],[12.7,-6.6,.61],[-11.5,-11.88,1.7],[2.28,15,-1.36],[24,7.2,2.16],[-19,-9,-.84],[-11,12.5,-1]),h.push([[-18,18],[-12,12],[-3.5,9.16],[3.69,9.26]],[[26,-2],[21,-8],[16,-13],[9,-18]],[[2.5,-12.6],[-5.5,-15.8],[-13.1,-16.7],[-20.6,-14.5]]);for(let y of[[-6.1,.67],[7.1,-1.64],[-.86,4.61],[-4.84,-5.53],[9.67,10.17],[-13,13],[-12,1.6],[1.4,-11.9],[10.1,-13],[17,15],[22,6]])c.push(["crate",...y,i(-.7,.7)]);for(let y of[[-6,-4.8,1.14],[5.4,6.24,.22],[15,15,.176],[-21,14,-1.21],[7.9,-18,.72],[-11,17,.17],[-22,-16,.91],[13,-1.9,.1]])c.push(["engine",...y])}else{let{x:y,z:w,count:E}=_,b=Math.sign(y);g(y-1.21,w-2.19),g(y+1.21,w-2.19),g(y+b*2.57,w-.5,.14),c.push(["radio",y+.86*b,w+.22,-.16*b],["crate",y+b*1.91,w+1.09,.25]);for(let R=0;R<3;R++){let P=y+b*(R-1)*1.14,k=w-(R===1?-.85:.48);R<E?p(P,k,"soldier",.46):l.push([P,k,i(-3,3)])}if(E||l.push([y-b*2.67,w+.55,-b*1.13],[y+b*1.83,w+3.71,2.36]),n===1){p(11.25,-28.3,"tank",.5,Math.PI-.44),p(9.41,-30.25),p(13.65,-27.13),p(-16.71,-24.66),d(-12.6,-28.7,.51),u(-19.6,-37.2,2.6),u(17.4,-43.2,-.85),m(4.92,-23.8,1.8),x(4.82,-32.8,.5);for(let R of[-22.7,-15.22,12.36,20.3])f("wagon",R,Tn(R),1.26,2.59,2.56);f("crossing",-3.2,Tn(-3.2)+2.19,.39,.51,2.45),f("crossing",3.7,Tn(3.7)-2.21,.39,.51,2.45),h.push([[-25,-34],[-17,-32],[-8.86,-31]],[[4.6,-37.2],[12.52,-34.9],[22,-32]]),o.push([-30,-24,-22,-24,-19,-27,-13,-27,-8.5,-24,-2,-24,1,-27,6,-27],[-22,-54,-9,-54,-6,-51,2,-51,6,-54,16,-54,18,-56,27,-56])}else if(n===2)u(7.3,-83.7,2.45),d(16,-67,.24),u(-14.67,-76.37,-1.16),o.push([26,-68,19,-68,15,-72,10,-72],[10,-93,3,-93,-1,-89,-14,-89,-19,-84,-29,-84]),h.push([[9.9,-97.17],[12.25,-83.5],[14.23,-74.6]]);else if(n===3){for(let[R,P,k]of[[-14,-3,.43],[11,-9,.27],[16,9,-.23],[-7,-11,-.78],[-21,14,.33]])f("gable",R,e+P,k,2.01,3.1);f("stove",5.6,e+2,-.48,1.09,3.45),f("stove",-17,e-14,.12,1.09,3.45),u(22,e-3,2.43),m(-3.9,e-1.3,1.37),m(7.63,e-14.2,1.63),o.push([-26,e+3,-18,e+3,-12,e+9,-8,e+9],[7,e+15,17,e+15,23,e+10,28,e+10]),h.push([[8,e+17],[6,e+6],[4,e-4],[-2,e-11]])}else{let R=i(-1.3,1.35);if(M==="bone"){for(let P of[-1,1])for(let k=0;k<4;k++){let O=6.7-k*.69+R,G=e-k*2.86;f("rib",P*O,G,-P*1.58+i(-.215,.19),.85,2.4)}n%2===0&&u(-b*7.86,e+8.2,.96),n===4&&d(b*15.2,e+13,1.3)}else if(M==="hive"){for(let P of[-1,1])f("nest",P*i(4.4,6.9),e-2+P*2,i(0,3),1.59,2.15),f("nest",P*i(9,13.4),e-9.17,i(0,6),1.59,2.15);d(-b*7.1,e+11,-b*1.37),o.push([-27,e-13,-17,e-13,-12,e-10,-5,e-10,0,e-6,8,e-6,12,e-3,26,e-3])}else if(M==="gate"){for(let P of[-1,1])f("spire",P*4.86,e-1.13,-P*1.49,1.26,4.55),f("spire",P*7.41,e-10.2,-P*2.11,1.26,4.55),f("rib",P*i(11,14),e-3.79,-P*1.11,.96,2.51);f("spine",-b*9.8,e+6,.41,1.07,2.38)}else if(M==="iron"){for(let P of[-1,1])u(P*i(4.38,6.9),e-2.88,.48*P+R),u(P*i(11,17),e-9.94,2.71+R);f("wagon",-b*10,e+8,1.5+R*.24,2.59,2.56),m(7.86,e-11.6,2.54),o.push([-27,e-13,-15,e-13,-9,e-16,1,e-16,4,e-13,12,e-13])}else{f("gable",-b*7.94,e+9.7,.31+R,2.13,3.27);for(let P of[-1,1])f("birch",P*5.64,e-5-.87*P,i(0,6.2),.452,4.38);f("spire",-b*9.85,e-12.33,-b*1.47,1.26,4.55),o.push([-27,e-4,-12,e-4,-8,e-8,-2,e-8,3,e-12,21,e-12])}n%3!==0&&o.push([b*28,e+1,b*20,e+1,b*16,e+4,b*14,e+4])}let S=(R,P,k)=>Math.abs(R)>k+1.7&&Math.hypot(R-y,P-w)>k+4.33&&r.every(O=>(R-O.x)**2+(P-O.z)**2>(k+O.r+.92)**2)&&a.every(O=>(R-O.x)**2+(P-O.z)**2>(k+1.83)**2)&&(n!==1||Math.abs(P-Tn(R))>k+2.34);for(let R=0;R<(n===2||M==="grove"?47:n<4?21:29);R++){let P=i(-29,29),k=e+i(-17,17),O=t();S(P,k,1.04)&&(n===2||M==="grove"?f(O<.59?"birch":"pine",P,k,6.28*t(),.38,4.35):M==="gate"&&O<.25&&Math.abs(P)>13?f("spire",P,k,6.28*t(),1.26,4.55):M==="hive"&&O<.28&&S(P,k,1.67)?f("nest",P,k,6.28*t(),1.59,2.15):n>=4&&M!=="iron"&&O<.67?f("spine",P,k,6.28*t(),1.03,2.35):x(P,k,i(0,3)))}for(let R=0;R<16;R++){let P=i(-29,29),k=e+i(-16,16),O=i(1.36,3.35);Math.hypot(P-y,k-w)<5.6||n===1&&Math.abs(k-Tn(P))<4.5||(s.push([P,k,O]),R%3===2&&l.push([P+O*.86,k+.37,i(-3,3)]))}}let v=[];for(let y of o)for(let w=0;w<y.length-2;w+=2){let E=y[w],b=y[w+1],S=y[w+2]-E,R=y[w+3]-b,P=Math.hypot(S,R);v.push({x:E,z:b,dx:S/P,dz:R/P,len:P,yaw:Math.atan2(S,R)})}let T={i:n,z0:e,zone:M,start:e-20,end:e+20,obstacles:r,craters:s,guards:a,fallen:l,lines:h,extras:c,segments:v,post:_};return Yo.size>15&&Yo.delete(Yo.keys().next().value),Yo.set(n,T),T}var Gt,cb,Zo,Rr,vd,Ve,jo,xl,I0,hb,vl,Ir,Tn,jt,tf,P0,ri,Yo,Jt=qe(()=>{Gt=n=>Math.max(-1,Math.floor((20-n)/40)),cb=n=>String(n+6).padStart(2,"0"),Zo=n=>56+n*80,Rr=["queen","herald","boss"],vd=[...Rr,"ark"],Ve=n=>n==="boss"||n==="queen"||n==="herald"||n==="ark",jo=n=>Math.min(1.6,Math.max(-.38,-n/115)),xl=[0,31,67,116,211,391,648];I0=["grove","iron","hive","bone","gate"],hb={grove:"Слепая роща",iron:"Мёртвый полк",hive:"Гнездовье",bone:"Каменный зев",gate:"Чёрные шпили"},vl=n=>n<4?"field":n===4?"bone":n===5?"hive":n===6?"gate":I0[Math.floor((n-7)/2)%I0.length];Ir=n=>Math.sin(n*.071)*1.89+Math.sin(n*.175)*.55,Tn=n=>-45+n*.32,jt={x:2.5,z:38};tf=()=>({rev:2,best:0,cleared:0,gate:0,highWater:0,records:{},posts:0,rescued:0,cache:0,medWave:0,air:null,firstAid:!1}),P0=(n,e)=>"p"+n+"_"+e,ri=(n,e)=>n.front.records[e]||{};Yo=new Map});function k0(n){let e=Gt(n),t=_l.get(e);if(!t){let i=[];for(let r=Math.max(-1,e-1);r<=e+1;r++)i.push(...An(r).obstacles);t={obstacles:i,solid:i.filter(r=>r.h>=1.54)},_l.size>6&&_l.delete(_l.keys().next().value),_l.set(e,t)}return t}function er(n,e,t=An(Gt(e))){let i=9;for(let r of t.segments){let s=n-r.x,o=e-r.z;if(Math.abs(s)>r.len+3||Math.abs(o)>r.len+3)continue;let a=Ne(s*r.dx+o*r.dz,0,r.len);i=Math.min(i,Et(s-r.dx*a,o-r.dz*a))}return Math.sqrt(i)}function ub(n,e,t,i){let r=.13*Math.sin(n*.24+e*.19)+.09*Math.cos(e*.38-n*.13)+.05*Math.sin(n*.73)*Math.cos(e*.75);r+=lt(53,173,-e)*(.23*Math.sin(n*.41+e*.41)+.33*Math.cos(e*.26-n*.23)),r+=-.96*(1-lt(.72,1.39,t))+.21*(1-lt(.03,.67,Math.abs(1.57-t)));for(let[o,a,l]of i.craters){let c=o-n,h=a-e;if(Math.abs(c)>l*1.35||Math.abs(h)>l*1.35)continue;let f=Math.sqrt(c*c+h*h)/l;r+=l*(.09*(1-lt(0,.35,Math.abs(f-.91)))-.26*(1-lt(.15,.88,f)))}let s=Math.abs(e-Tn(n));return i.i===1&&(r=En(.09,r,lt(1.66,3.43,s))),i.i===-1&&(r=En(r,.058,lt(39,45,e))),r}function db(n){if(Jo.has(n))return Jo.get(n);let e={band:An(n),values:new Float32Array((D0+1)*Qo).fill(NaN)};return Jo.size>7&&Jo.delete(Jo.keys().next().value),Jo.set(n,e),e}function bl(n,e){let t=n.values[e];if(t===t)return t;let i=e%Qo*.5-_d,r=n.band.start+Math.floor(e/Qo)*.5,s=An(Gt(r));return n.values[e]=ub(i,r,er(i,r,s),s),n.values[e]}function Se(n,e){let t=db(Gt(e)),i=Ne((n+_d)*2,0,L0-1e-4),r=Ne((e-t.band.start)*2,0,D0-1e-4),s=(r|0)*Qo+(i|0);return i%1===0&&r%1===0?bl(t,s):En(En(bl(t,s),bl(t,s+1),i%1),En(bl(t,s+Qo),bl(t,s+Qo+1),i%1),r%1)}function pn(n,e,t=.4){return!rf(e).some(i=>Et(n-i.x,e-i.z)<(i.r+t)**2)}function ut(n,e=!1){if(!e)for(let t=0;t<2;t++)for(let i of rf(n.z)){let r=n.x-i.x,s=n.z-i.z,o=n.r+i.r;if(Math.abs(r)>o||Math.abs(s)>o||n.h>i.h)continue;let a=r*r+s*s;if(a<o*o){let l=o/Math.sqrt(a||1);n.x=i.x+(a?r*l:o),n.z=i.z+s*l}}n.x=Ne(n.x,-Fi,Fi),n.z=Math.min(n.z,45.4)}function bd(n,e,t,i){let r=Math.sin(e),s=Math.cos(e),o=4,a=null;for(let h of rf(n.z)){let f=h.x-n.x,u=h.z-n.z;if(Math.abs(f)>6||Math.abs(u)>6)continue;let d=h.r+n.r+.09,g=f*r+u*s;g<0||g>o||Math.abs(r*u-s*f)>d||g>Math.hypot(t-n.x,i-n.z)||(a=h,o=g)}if(!a)return n.steering=0,e;let l=Math.sin(e-pt(n,a))>0?1:-1;(!n.steering||n.avoidingX!==a.x||n.avoidingZ!==a.z)&&(n.steering=l,n.avoidingX=a.x,n.avoidingZ=a.z);let c=a.r+n.r+.18;return pt(n,a)+n.steering*Math.asin(Math.min(1,c/Math.sqrt(ee(n,a))))}function wl(n,e,t,i,r,s,o=t){let a=Se(n,e)+t,l=Se(n+i*s,e+r*s)+o,c=s;for(let h of k0(e).solid){let f=h.x-n,u=h.z-e,d=f*i+u*r;if(d<.1||d>c+h.r)continue;let g=h.kind==="wall"?h.r*.78:h.r,x=g*g-(f*r-u*i)**2;if(x<=0)continue;let m=d-Math.sqrt(x);if(m>=c||m<0)continue;let p=En(a,l,Math.min(1,d/Math.max(.01,s)));Se(h.x,h.z)+h.h>p+.01&&(c=m)}return c}function Oi(n,e,t){let i=e.x-n.x,r=e.z-n.z,s=Math.hypot(i,r)||.001;return wl(n.x,n.z,n.h+t,i/s,r/s,s,e.h+e.r)>=s-.11}function pb(n){if(Ko.has(n))return Ko.get(n);let e=new Float32Array(bt*bt).fill(6);for(let t of rf(n)){let i=Pr+t.x/Ni,r=Pr+(t.z-n)/Ni,s=(t.r+2.6)/Ni;for(let o=Math.max(0,Math.ceil(r-s));o<=Math.min(bt-1,r+s);o++)for(let a=Math.max(0,Math.ceil(i-s));a<=Math.min(bt-1,i+s);a++){let l=o*bt+a;e[l]=Math.min(e[l],Math.sqrt(Et(a-i,o-r))*Ni-t.r)}}for(let t=bt-1;t>=0&&n+(t-Pr)*Ni>45.4;t--)e.fill(0,t*bt,(t+1)*bt);return Ko.size>6&&Ko.delete(Ko.keys().next().value),Ko.set(n,e),e}function mb(n,e){let t=Math.min(30,Math.round((n.z+e.z)/20)*10),i=pb(t),r=g=>[(g%bt-Pr)*Ni,t+(Math.floor(g/bt)-Pr)*Ni],s=(g,x)=>Ne(Math.round(g/Ni)+Pr,0,bt-1)+bt*Ne(Math.round((x-t)/Ni)+Pr,0,bt-1),o=s(e.x,e.z),a=s(n.x,n.z),l=a;if(i[l]<n.r+.079){let g=1/0,x=a%bt,m=a/bt|0;for(let p=Math.max(0,m-3);p<=Math.min(bt-1,m+3);p++)for(let _=Math.max(0,x-3);_<=Math.min(bt-1,x+3);_++){let M=_+p*bt;if(i[M]<n.r+.079)continue;let[v,T]=r(M),y=v-n.x,w=T-n.z,E=y*y+w*w;if(E>=g)continue;let b=!0;for(let S=.2;S<1;S+=.2)if(!pn(n.x+y*S,n.z+w*S,n.r-.048)){b=!1;break}b&&(g=E,l=M)}}let c=l,h=1/0,f=0,u=1;for(yd[0]=l,Ml.fill(-1),Ml[l]=l;f<u;){let g=yd[f++],x=g%bt,m=Math.floor(g/bt),p=(x-Pr)*Ni-e.x,_=t+(m-Pr)*Ni-e.z,M=p*p+_*_;if(M<h&&(h=M,c=g),g===o||h<.81)break;for(let v=-1;v<=1;v++)for(let T=-1;T<=1;T++){if(x+v<0||x+v>=bt||m+T<0||m+T>=bt)continue;let y=g+v+bt*T;if(Ml[y]>=0)continue;let w=i[g]<n.r+.079&&i[y]>i[g]+.008;!w&&i[y]<n.r+.079||!w&&g!==l&&v&&T&&Math.min(i[g+v],i[g+bt*T])<n.r-.106||(Ml[y]=g,yd[u++]=y)}}let d=[];for(let g=c;g!==l;g=Ml[g])d.push(r(g));return l!==a&&d.push(r(l)),d.reverse(),d.slice(0,14)}function sf(n,e,t,i){if((!n.checkAt||n.age>=n.checkAt)&&(n.checkAt&&n.movingSince>=.63&&n.lastDistance-i<.29&&i>2.07&&(n.route=mb(n,e)),n.checkAt=n.age+1.18,n.movingSince=0,n.lastDistance=i),n.route?.length){for(;n.route.length&&Et(n.x-n.route[0][0],n.z-n.route[0][1])<.111;)n.route.shift();if(n.route.length)return Cn(n.route[0][0]-n.x,n.route[0][1]-n.z)}return bd(n,t,e.x,e.z)}var me,Ne,En,Et,ee,Cn,pt,Xn,lt,Fi,_d,L0,RT,_l,rf,Jo,Qo,D0,Ni,bt,Pr,Ml,yd,Ko,xt=qe(()=>{Jt();me=Math.PI*2,Ne=(n,e,t)=>Math.min(t,Math.max(e,n)),En=(n,e,t)=>n+(e-n)*t,Et=(n,e)=>n*n+e*e,ee=(n,e)=>Et(n.x-e.x,n.z-e.z),Cn=(n,e)=>Math.atan2(n,e),pt=(n,e)=>Cn(e.x-n.x,e.z-n.z),Xn=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n)),lt=(n,e,t)=>(t=Ne((t-n)/(e-n),0,1),t*t*(3-2*t)),Fi=30.5,_d=52,L0=_d*4,RT=An(0).obstacles,_l=new Map;rf=n=>k0(n).obstacles;Jo=new Map,Qo=L0+1,D0=80;Ni=.75,bt=81,Pr=40,Ml=new Int16Array(bt*bt),yd=new Int16Array(bt*bt),Ko=new Map});function gb(){let n=si(61),e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d",{alpha:!1});t.fillStyle="#fbfbf7",t.fillRect(0,0,512,512);for(let r=0;r<13650;r++){let s=n()*512,o=n()*512,a=1+n()*7,l=.43+n()*1.21;t.fillStyle=r%3===1?"#4b565c":"#746551",t.globalAlpha=.045+n()*.27,t.beginPath(),t.moveTo(s,o),t.lineTo(s+a,o-.48*a),t.lineTo(s+l,o+l),t.fill()}t.strokeStyle="#49463a";for(let r=0;r<86;r++){let s=n()*512,o=n()*512;t.globalAlpha=n()*.23+.09,t.lineWidth=.62+n()*.727,t.beginPath();for(let a=0;a<4;a++){let l=(3+9*n())*(a===3?.6:1);t.moveTo(s-a*.8,o+a*2.5),t.lineTo(s-a*.8+l,o+a*2.5-.54*l)}t.stroke()}let i=new Zi(e);return i.wrapS=i.wrapT=Lo,i.colorSpace=an,i}function ea(n,e,t=!1){let i=n.onBeforeCompile.bind(n),r=t?"actor":"scenery";return n.onBeforeCompile=s=>{i(s),s.uniforms.printStrength=e.strength,s.uniforms.inferno=e.heat,s.fragmentShader=`uniform float printStrength;
uniform float inferno;
`+s.fragmentShader;let o="#include <opaque_fragment>",a=t?`
      float edge=1.-abs(dot(normalize(vViewPosition),normal));
      float shine=smoothstep(.53,.91,edge)*max(0.,normal.y+.39*abs(normal.x));
      outgoingLight+=shine*mix(vec3(.31,.39,.42),vec3(.58,.126,.014),inferno)*.62;
      outgoingLight*=1.-(.48*printStrength)*smoothstep(.82,.997,edge);
    `:"";s.fragmentShader=s.fragmentShader.replace(o,a+`
      float lum=dot(outgoingLight,vec3(.29,.58,.13));
      float stepTone=sqrt(max(.0001,lum));
      float cut=(floor(stepTone*8.0)+.5)/8.0;
      vec3 pigment=outgoingLight*mix(1.,clamp(cut*cut/(.0001+lum),.57,1.5),.54*printStrength);
      float ink=1.-smoothstep(.009,.176,lum);
      vec3 shadowTint=mix(vec3(.005,.014,.024),vec3(.025,.004,.021),inferno);
      pigment=mix(pigment*vec3(1.074,1.019,.987),
        pigment*mix(vec3(.67,.82,1.05),vec3(1.13,.64,.76),inferno)+shadowTint,ink*.82);
      outgoingLight=mix(outgoingLight,pigment,printStrength);
      `+o)},n.customProgramCacheKey=()=>"winter-print-3-"+r,n}function B0(){return{strength:{value:1},heat:{value:0}}}function H0(n){return ea(new Sr({map:gb(),vertexColors:!0}),n)}function W0(n){if(n>=-168)return lt(78,192,-n);let[e,t,i]=G0(n);return lt(78,192,-n)*En(O0[e],O0[t],i)}function Eb(n,e,t,i){let r=-t,s=lt(32,142,r),o=lt(112,212,r),a=Tb(e,t),l=Math.sin(e*.497+t*.3+Math.sin(t*.478)),c=Math.cos(t*.68+e*.363),h=l+.71*c+.54*Math.sin(e*.973+t*2.173)+.21*Math.cos(e*2.6-t*.341)+.49*a,f=lt(.44,1.22,h+.37*s),u=e-Ir(t),d=Math.abs(Math.abs(u)-.985),g=(1-lt(1.42,2.64+.287*h,Math.abs(u)))*(1-lt(55,155,r)),x=1-lt(.174,.482+a*.17,d),m=er(e,t,n);i.copy(vb).lerp(xb,lt(-1.6,.8,h+.38)),i.lerp(z0,lt(-.31,1.48,-h)*.52),i.lerp(_b,.51*f+.143*a),i.lerp(Md,(.29+.38*x+.16*a)*g),of.copy(Mb).lerp(bb,f*.632),i.lerp(of,s*(.52+a*.27)),of.copy(wb).lerp(U0,.52+.42*l),i.lerp(of,o*.862),r>166&&(i.lerp(V0,lt(166,198,r)*(.58+.187*c+.121*a)),i.lerp(U0,(1-f)*.162*lt(166,198,r)));let p=.836+.185*a+.046*c;m<2.45&&(i.lerp(Md,1-lt(1.35,2.45,m)),p*=.38+.62*lt(.26,1.612,m));for(let[_,M,v]of n.craters){let T=_-e,y=M-t;if(Math.abs(T)>v*1.72||Math.abs(y)>v*1.72)continue;let w=Math.sqrt(T*T+y*y)/v+a*.121;i.lerp(o>.45?N0:Sb,1-lt(.79,1.412,w)),p*=.55+.45*lt(.24,1.14,w),w<.52&&r<95&&i.lerp(yb,.625)}n.i===1&&i.lerp(Md,(1-lt(1.1,2.4,Math.abs(t-Tn(e))))*.815);for(let _ of n.obstacles){let M=e-_.x,v=t-_.z,T=_.r;if(Math.abs(M)>T+6||Math.abs(v)>T+5)continue;let y=Math.sqrt(M*M+v*v)/T;y<1.81&&(p*=.36+.64*lt(.66,1.71,y),i.lerp(_.kind==="wreck"||_.kind==="stove"?N0:z0,.83*(1-lt(.8,1.8,y))));let w=Ne((M*.81+v*.58)/1.295,0,_.h),E=Math.sqrt(Et(M-w*1.067,v-w*.766))/(T+.065);E<1.34&&(p*=.582+.418*lt(.55,1.34,E))}return i.multiplyScalar(p)}function X0(n,e){let t=vt*2,i=new Wn(vt,vt,t,t);i.rotateX(-Math.PI/2);let r=n*vt,s=(e+.5)*vt,o=i.attributes.position,a=i.attributes.uv,l=i.attributes.normal,c=new Float32Array(o.count*3),h;for(let f=0;f<o.count;f++){let u=r+o.getX(f),d=s+o.getZ(f),g=Se(u,d);if(o.setY(f,g),a.setXY(f,u*.126-d*.031,d*.126+u*.031),f%(t+1)===0&&(h=An(Gt(d)),d<-166)){let[x,m,p]=G0(d);V0.copy(F0[x]).lerp(F0[m],p)}Eb(h,u,d,Ab).toArray(c,f*3),af.set(Se(u-.5,d)-Se(u+.5,d),1,Se(u,d-.5)-Se(u,d+.5)).normalize(),l.setXYZ(f,af.x,af.y,af.z)}return{position:o.array,uv:a.array,normal:l.array,color:c,index:i.index.array}}function q0(n,e,t,i){let r=new Yt;for(let g of["position","color","uv","normal"])r.setAttribute(g,new Tt(t[g],g==="uv"?2:3));let s=n*vt,o=e*vt,a=vt*2,l=new Uint16Array(t.index.length),c=[],h=0;for(let g=0;g<4;g++)for(let x=0;x<4;x++){let m=s-vt*.5+x*5,p=o+g*5,_=new dn(new wd(m,-2.01,p),new wd(m+5,1.33,p+5)).expandByScalar(1.61);c.push({range:_,offset:h});for(let M=0;M<10;M++){let v=((g*10+M)*a+x*10)*6;l.set(t.index.subarray(v,v+60),h),h+=60}}let f=new Tt(new Uint16Array(l.length),1);f.setUsage(Ji),r.setIndex(f);let u=new Vt(r,i);u.position.set(s,0,o+vt*.5),u.receiveShadow=!0,u.frustumCulled=!1;let d=-1;return u.cover=g=>{let x=0;for(let m=0;m<c.length;m++)g.intersectsBox(c[m].range)&&(x|=1<<m);if(d!==x&&(u.visible=!!x,d=x,x)){let m=0;for(let p=0;p<c.length;p++)if(x&1<<p){let _=c[p].offset;f.array.set(l.subarray(_,_+600),m),m+=600}r.setDrawRange(0,m),f.clearUpdateRanges(),f.addUpdateRange(0,m),f.needsUpdate=!0}},u}var vt,Js,lf,hs,wd,Wt,xb,vb,z0,yb,_b,Md,bb,U0,Mb,wb,N0,Sb,F0,O0,V0,G0,Tb,Ab,of,af,cf=qe(()=>{Qi();xt();Jt();vt=20,Js=[-17,15,-12],lf=[5,6,4],hs=[new Ue(16768427).multiplyScalar(3.67),new Ue(10539762).multiplyScalar(1.58),new Ue(7560307).multiplyScalar(1.5),new Ue(8629468).multiplyScalar(.63)],wd=F,Wt=Ue;xb=new Wt(15134698),vb=new Wt(9415866),z0=new Wt(4744824),yb=new Wt(3556947),_b=new Wt(8549735),Md=new Wt(5262927),bb=new Wt(11236426),U0=new Wt(2499888),Mb=new Wt(5853280),wb=new Wt(5646644),N0=new Wt(2236205),Sb=new Wt(1516334),F0={bone:new Wt(5514292),gate:new Wt(1455174),hive:new Wt(8732722),grove:new Wt(4281690),iron:new Wt(3746101),field:new Wt(6370356)},O0={bone:1,gate:.135,hive:1,grove:.024,iron:.727,field:1},V0=new Wt,G0=n=>{let e=Math.floor(-n/40),t=-n-e*40;return[vl(e),vl(e+1),lt(6,34,t)]};Tb=(n,e)=>{let t=Math.imul(n*2|0,212809493)^Math.imul(e*2|0,702395653);return t=Math.imul(t^t>>>16,2246822507),((t^t>>>13)>>>0)/4294967296},Ab=new Wt,of=new Wt,af=new wd});function Lb(n){let e=n.attributes.normal.array,t=n.attributes.color.array,i=new Uint16Array(t.length),r=new F,s=new Ue;for(let o=0;o<t.length;o+=9){r.fromArray(e,o);let a=Math.max(r.dot(Cb),0),l=Math.max(r.dot(Rb),0);s.copy(Pb).lerp(Ib,r.y*.5+.5),s.r+=Sd.r*a+Td.r*l,s.g+=Sd.g*a+Td.g*l,s.b+=Sd.b*a+Td.b*l;for(let c=o;c<o+9;c+=3)i[c]=Math.min(65535,s.r*t[c]+.5),i[c+1]=Math.min(65535,s.g*t[c+1]+.5),i[c+2]=Math.min(65535,s.b*t[c+2]+.5)}return i}function $0(n){if(!n.size)return null;let e=[...n.values()].filter(f=>f.points.length).map(f=>({shape:f}));if(n.clear(),!e.length)return null;let t=e.reduce((f,u)=>f+u.shape.points.length,0),i=new Float32Array(t),r=new Uint16Array(t),s=new Yt,o=0;for(let f of e){i.set(f.shape.points,o);for(let u=0;u<f.shape.colors.length;u++)r[o+u]=Math.min(65535,f.shape.colors[u]*65535+.5);f.first=o,f.last=o+f.shape.points.length,f.box=new dn().setFromArray(i.subarray(o,f.last)).expandByScalar(1.85),o=f.last,f.shape=null}s.setAttribute("position",new Tt(i,3));let a=new Tt(r,3,!0);s.setAttribute("color",a),s.computeVertexNormals(),s.computeBoundingSphere();let l=s.attributes.normal.array,c=Lb(s),h=new Int8Array(l.length);for(let f=0;f<l.length;f++)h[f]=Math.round(l[f]*127);return{positions:i,rgb:r,low:c,packed:h,chunks:e,bounds:s.boundingSphere}}function Y0(n,e,t,i){if(!e)return[];let{positions:r,packed:s,low:o,rgb:a,chunks:l}=e,c=r.length;for(let m of l)m.box=new dn().copy(m.box);let h=new Yt;h.boundingSphere=new mi().copy(e.bounds),h.setAttribute("position",new Tt(r,3)),h.setAttribute("color",new Tt(a,3,!0)),h.setAttribute("normal",new Tt(s,3,!0));let f=new Tt(c/3>65535?new Uint32Array(c/3):new Uint16Array(c/3),1);f.setUsage(Ji),h.setIndex(f),h.setDrawRange(0,0);let u=new Yt;u.setAttribute("position",h.attributes.position),u.setAttribute("color",new Tt(o,3,!0)),u.setIndex(f),u.boundingSphere=h.boundingSphere;let d=new Vt(h,t);d.frustumCulled=!1,d.castShadow=!0,d.receiveShadow=!0;let g=h.boundingSphere.clone();g.radius+=2,n.add(d);let x=()=>{h.dispose(),u.dispose()};return[{mesh:d,bounds:g,release:x,dispose(){d.removeFromParent(),x()},update(m,p,_){if(!p.intersectsSphere(g)){d.visible=!1;return}let M=_?i:t;d.material!==M&&(d.material=M,d.geometry=_?u:h);let v=0,T=f.array;for(let y of l)if(p.intersectsBox(y.box))for(let w=y.first;w<y.last;w+=9){let E=s[w],b=s[w+1],S=s[w+2];if(b<-92)continue;let R=m.x-r[w],P=m.y-r[w+1],k=m.z-r[w+2];if(E*R+b*P+S*k<-242)continue;let O=w/3;T[v++]=O,T[v++]=O+1,T[v++]=O+2}d.visible=v!==0,v&&(d.geometry.setDrawRange(0,v),f.clearUpdateRanges(),f.addUpdateRange(0,v),f.needsUpdate=!0)}}]}var Cb,Rb,Sd,Ib,Pb,Td,Z0=qe(()=>{Qi();cf();Cb=new F(...Js).normalize(),Rb=new F(...lf).normalize(),[Sd,Ib,Pb,Td]=hs.map(n=>n.clone().multiplyScalar(1/Math.PI))});function be(n=0,e=0,t=0,i=0,r=0,s=0,o=1,a=o,l=o){return new Cd().compose(Ub.set(n,e,t),Nb.setFromEuler(zb.set(r,i,s)),Fb.set(o,a,l))}function Oe(n,...e){return be(...e).premultiply(n)}function Ed(n,e){if(!Ad.has(n)){let t=e();if(t.index){let i=t.toNonIndexed();t.dispose(),t=i}Ad.set(n,t)}return Ad.get(n)}function j0(n,e){return new zt(n,e)}var vi,J0,Cd,kb,NT,Db,zb,Ub,Nb,Fb,fs,Ob,Ad,ce,ke,K0,ta,Dn=qe(()=>{Qi();xt();vi=F,J0=ti,Cd=ft,kb=new Cd,NT=new vi(1,1,1),Db=new vi(0,1,0),zb=new ni(0,0,0,"YXZ"),Ub=new vi,Nb=new J0,Fb=new vi;fs=new Ue,Ob=(n,e)=>{let t=new vi(...n),i=new vi(...e),r=i.clone().sub(t),s=r.length();return new Cd().compose(t,new J0().setFromUnitVectors(Db,r.normalize()),new vi(1,s,1))},Ad=new Map;ce=class{constructor(e=213,t=.06){this.points=[],this.colors=[],this.variation=t,this.random=si(e)}tri(e,t,i,r,s=!1){this.points.push(...e,...t,...i),fs.set(r);let a=1+(this.random()-.5)*this.variation*2;for(let l=0;l<3;l++)this.colors.push(fs.r*a,fs.g*a,fs.b*a);return s&&this.tri(e,i,t,r),this}face(e,t,i,r,s,o=!1){return this.tri(e,t,i,s,o),this.tri(e,i,r,s,o),this}add(e,t=kb,i=null,r=1){let s=e.attributes.position.array,o=e.attributes.color?.array,a=t.elements,l=1;i!==null&&fs.set(i);let c=t.determinant()<0;for(let h=0;h<s.length;h+=3){h%9===0&&(l=r*(1+(this.random()-.5)*2*this.variation));let f=c&&h%9!==0?h%9===3?h+3:h-3:h,u=s[f],d=s[f+1],g=s[f+2];this.points.push(a[0]*u+a[4]*d+a[8]*g+a[12],a[1]*u+a[5]*d+a[9]*g+a[13],a[2]*u+a[6]*d+a[10]*g+a[14]),o&&i===null?this.colors.push(o[f]*l,o[f+1]*l,o[f+2]*l):this.colors.push(fs.r*l,fs.g*l,fs.b*l)}return this}box(e,t,i,r,s,o,a,l=0,c=0,h=0){return this.add(Ed("box",()=>new ts(1,1,1)),be(t,i,r,l,c,h,s,o,a),e)}oval(e,t,i,r,s,o,a,l=0,c=0,h=0,f=1){return this.add(Ed("o"+f,()=>new Os(1,f)),be(t,i,r,l,c,h,s,o,a),e)}rod(e,t,i,r,s=r,o=7,a=!1){let l="r"+[s/r,o,+a].join(),c=Ob(t,i);return c.scale(new vi(r,1,r)),this.add(Ed(l,()=>new wr(s/r,1,1,o,1,a).translate(0,.5,0)),c,e)}horn(e,t,i=6){let r=null,s=new vi,o=new vi(1,0,0);for(let a=0;a<t.length;a++){let l=t[Math.max(0,a-1)],c=t[Math.min(t.length-1,a+1)],h=t[a];s.set(c[0]-l[0],c[1]-l[1],c[2]-l[2]).normalize(),Math.abs(s.dot(o))>.985&&o.set(0,0,1),Math.abs(s.dot(o))>.985&&o.set(0,1,0);let f=new vi().crossVectors(s,o).normalize();o.crossVectors(f,s).normalize();let u=[];for(let d=0;d<i;d++){let g=Math.cos(me*d/i)*h[3],x=Math.sin(me*d/i)*(h[4]??h[3]);u.push([h[0]+o.x*g+f.x*x,h[1]+o.y*g+f.y*x,h[2]+o.z*g+f.z*x])}if(r)for(let d=0;d<i;d++){let g=(d+1)%i;this.tri(r[d],r[g],u[g],e),h[3]&&this.tri(r[d],u[g],u[d],e)}r=u}return this}lathe(e,t,i=10,r=Math.PI/10){let s=(o,a)=>[Math.cos(me*a/i+r)*o[1]+(o[4]||0),o[0],Math.sin(me*a/i+r)*(o[2]??o[1])+(o[3]||0)];for(let o=1;o<t.length;o++)for(let a=0;a<i;a++){let l=t[o-1],c=t[o];l[1]&&this.tri(s(l,a),s(c,a),s(l,a+1),e),c[1]&&this.tri(s(c,a),s(c,a+1),s(l,a+1),e)}return this}star(e,t,i,r,s,o=0,a=0){let l=be(t,i,r,o,a),c=h=>new vi(Math.sin(h*me/10)*s*(h%2?.46:1),Math.cos(h*me/10)*s*(h%2?.46:1),0).applyMatrix4(l).toArray();for(let h=0;h<10;h++)this.tri([t,i,r],c(h+1),c(h),e,!0);return this}build(e=0){let t=new Yt;if(e){let i=1/0,r=-1/0;for(let s=1;s<this.points.length;s+=3)i=Math.min(i,this.points[s]),r=Math.max(r,this.points[s]);for(let s=0;s<this.points.length;s+=3){let o=1-e+e*(this.points[s+1]-i)/(r-i||1);this.colors[s]*=o,this.colors[s+1]*=o,this.colors[s+2]*=o}}return t.setAttribute("position",j0(this.points,3)),t.setAttribute("color",j0(this.colors,3)),t.computeVertexNormals(),t.computeBoundingSphere(),t}},ke=(n,e=2)=>new Ue(n).multiplyScalar(e),K0=(n,e)=>new Ue(n).multiplyScalar(e).getHex(),ta=class{constructor(e,t){this.scene=e,this.mat=t,this.entries=new Map,this.active=[],this.temp=new Ue,this.frame=0}create(e,t,i){let r=new el(e,t,i);return r.frustumCulled=!1,r.count=0,r.instanceMatrix.setUsage(Ji),r.setColorAt(0,this.temp.set(16777215)),r.instanceColor.setUsage(Ji),r.castShadow=r.receiveShadow=t===this.mat||!!t.userData.lead,this.scene.add(r),r}start(){for(let e of this.active)e.mesh.count=0,e.mesh.visible=!1;this.active.length=0}put(e,t,i=16777215,r=this.mat){if(!e)return;let s=this.entries.get(e);s||(s={mesh:this.create(e,r,8)},this.entries.set(e,s));let o=s.mesh;if(o.count===0&&(this.active.push(s),o.visible=!0),o.count>=o.instanceMatrix.count){let a=o;o=s.mesh=this.create(e,r,o.count*2),o.count=a.count,o.instanceMatrix.array.set(a.instanceMatrix.array),o.instanceColor.array.set(a.instanceColor.array),a.removeFromParent(),a.dispose()}o.setMatrixAt(o.count,t),o.setColorAt(o.count++,this.temp.set(i))}end(){for(let{mesh:e}of this.active)e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,e.count*3),e.instanceColor.needsUpdate=!0}}});function ff(n=!1){let e=new ce(65,.095),t=new ce(36,.09),i=n?4667701:Ks,r=n?4470581:8422480,s=n?2564903:4672568;e.box(us,0,.672,0,2.35,.584,3.93);for(let o of Sl){e.box(us,o*.995,.548,0,.53,.862,3.53);for(let a=0;a<6;a++){let l=(a-2.5)*.657,c=a===0||a===5?.635:.468;e.rod(us,[o*.711,c,l],[o*1.274,c,l],.416,.416,9),e.rod(ds,[o*1.287,c,l],[o*1.303,c,l],.333,.333,9),e.rod(s,[o*1.309,c,l],[o*1.333,c,l],.227,.227,8),e.rod(i,[o*1.338,c,l],[o*1.355,c,l],.113,.113,7)}e.box(na,o,1.022,0,.585,.106,3.62);for(let a=0;a<14;a++){let l=(a-6.5)*.272;e.box(na,o,.113,l,.595,.115,.19),n&&o<0&&e.box(ds,o,1.094,l,.591,.052,.19)}for(let a of Sl){e.box(na,o,.56,a*1.928,.568,.171,.93,0,-a*1.063);for(let l=-1;l<=1;l++)e.box(ds,o,.56-l*.214,a*(2.004+l*.131),.602,.081,.212,0,a*1.03)}(!n||o>0)&&e.box(i,o*1.035,1.093,.027,.694,.093,4.279)}e.box(i,0,1.171,-.134,1.733,.622,3.221),e.box(i,0,1.183,1.659,1.807,.201,1.189,0,.563),e.box(i,0,1.176,-1.848,1.741,.209,.925,0,-.742);for(let o of Sl){e.box(i,o*.914,1.252,-.09,.416,.491,3.165,0,0,o*.608),e.box(s,o*.519,1.496,-1.261,.592,.042,1.016);for(let a=0;a<7;a++)e.box(ds,o*.519,1.532,-1.651+a*.13,.537,.033,.057);e.rod(s,[o*1.172,1.299,-1.799],[o*1.172,1.299,-.521],.192,.192,8);for(let a of[-1.646,-.695])e.rod(ds,[o*1.172,1.299,a],[o*1.172,1.299,a+.065],.204,.204,8);e.rod(na,[o*.722,1.347,1.447],[o*.722,1.347,1.625],.105,.105,8),n||e.rod(hf,[o*.722,1.347,1.626],[o*.722,1.347,1.647],.08,.078,8)}if(t.lathe(s,[[-.077,0],[-.067,.772,.774],[.044,.761,.753],[.048,0]],12),t.lathe(i,[[0,0],[.01,.942,1.125,-.09],[.301,.959,1.114,-.074],[.696,.771,.926,-.116],[.699,0]],8),t.box(r,0,.689,-.115,1.176,.035,1.19),t.rod(ds,[0,.322,.757],[0,.322,1.126],.292,.242,8),t.rod(i,[0,.322,1.12],[0,.322,n?2:3.336],.125,.073,8),n?t.rod(us,[0,.322,1.984],[.234,.264,2.873],.092,.071,8):(t.rod(s,[0,.322,3.321],[0,.322,3.411],.1,.101),t.rod(us,[0,.322,3.408],[0,.322,3.415],.073,.073),t.rod(na,[-.649,.409,-.789],[-.714,1.929,-1.095],.019,.008,4)),t.rod(us,[-.243,.712,-.203],[-.243,.782,-.203],.327,.324,10),t.rod(r,[-.243,.782,-.203],[-.243,.848,-.203],.288,.294,10),t.rod(r,[.392,.672,.056],[.392,.782,.056],.14,.141),n){t.rod(us,[-.243,.848,-.203],[-.243,.855,-.203],.28,.293,10),t.box(ds,-.243,1.046,-.486,.416,.548,.052,0,-.386);for(let o=0;o<6;o++)e.oval(2170401,-.745+o*.299,1.447,-1.391,.25,.15,.241,0,0,0,0)}else{for(let o of Sl){t.star(14032406,o*.885,.315,-.061,.236,o*Math.PI/2,-.22);for(let a=0;a<2;a++)t.box(hf,o*.855,.347,-.398-a*.152,.041,.221,.042,0,0,o*.316)}e.star(hf,0,1.277,1.732,.245,0,-1.006)}return{hull:e.build(.37),turret:t.build(.183)}}function Q0(){let n=new ce(912,.06),e=new ce;n.horn(Ks,[[0,0,-2.56,.074],[0,0,-.69,.28],[0,0,.576,.355],[0,0,1.644,.311],[0,0,1.817,.22]],9),n.oval(6001057,0,.24,.121,.223,.287,.642,0,-.18),n.rod(Ks,[0,.486,.017],[0,.211,-.69],.052,.199),n.box(Ks,0,.333,-2.138,.068,.864,.575,0,-.416),n.rod(ds,[0,0,1.411],[0,0,1.542],.338,.328,9),n.rod(14760741,[0,0,1.75],[0,0,2.162],.249,.047,8);for(let t of Sl){let i=[0,0,-.811],r=[t*2.975,.13,.036],s=[t*3.063,.105,.623],o=[t*2.826,.139,.831],a=[0,.016,1.126];n.face(i,r,s,a,7831380,!0),n.tri(s,o,a,Ks,!0),n.face(i,r,[t*2.996,.076,.198],[0,.014,-.556],3753268,!0),n.rod(Ks,[0,0,1.089],[t*2.838,.125,.798],.114,.046),n.box(Ks,t*.593,0,-2.101,1.09,.063,.521,-t*.271),n.rod(na,[t*.897,0,.928],[t*.897,0,1.26],.04,.037),n.star(hf,t*2.18,.174,.397,.424,0,-Math.PI/2),n.star(12920858,t*2.18,.185,.397,.357,0,-Math.PI/2),n.star(12002327,t*.042,.536,-2.233,.183,t*1.57),e.box(us,t*.504,0,0,.96,.095,.047,0,0,-.06),e.box(15907138,t*.931,-t*.056,0,.102,.096,.05)}return{body:n.build(.11),prop:e.build()}}function ia(n,e,t,i,r){if(t.kind==="tank")n(e.tank.hull,r),n(e.tank.turret,Oe(r,0,1.505,.19,t.turret-t.a,.015-t.recoil*.53));else{let s=Oe(r,0,0,0,0,.047*Math.sin(i),.302*Math.sin(i*1.3+t.id),.78);n(e.plane.body,s),n(e.plane.prop,Oe(s,0,0,1.893,0,0,i*46))}}var Sl,us,ds,na,Ks,hf,uf=qe(()=>{Dn();Sl=[-1,1],us=2500138,ds=5459010,na=4540228,Ks=6449476,hf=15784628});function Vb(){let n=new ce(25,.15);for(let e of ra){n.box(5326660,0,.654,0,.235,2.15,.069,0,0,e*.79);for(let t of ra)n.box(3748665,t*.076,.654+e*t*.076,0,.054,2.15,.221,0,0,e*.79);n.box(e1,0,.706,e*.129,.371,.414,.046,0,0,.78);for(let t of ra)n.oval(Lr,t*.151,.661,.177*e,.04,.041,.033,0,0,0,0);n.box(4997954,e*.087,.585,0,.053,.21,2.244,0,.106)}return n.box(e1,0,.59,0,.196,.063,2.25,0,.106),n.build(.48)}function Gb(){let n=new ce(87,.17);for(let e=0;e<3;e++)for(let t=0;t<4-e%2;t++){let i=(t-1.5+e%2*.5)*.62;n.oval(e%2?10585430:10979938,.007*Math.sin(t),e*.209+.121,i,.289,.172,.423,.075*t,.075*Math.sin(t),e*.014,0),n.box(8413758,.215,e*.209+.13,i,.019,.024,.451,.068*t)}return n.build(.44)}function Wb(){let n=new ce(34,.13);n.lathe(Hb,[[-.43,2.45,2.34],[.111,2.573,2.501],[1.31,2.34,2.226],[1.35,0]],8,Math.PI/8),n.lathe(4735812,[[1.175,2.31,2.199],[1.328,2.31,2.199]],8,Math.PI/8),n.lathe(1908259,[[1.32,2.061,1.991],[1.773,2.05,1.954]],8,Math.PI/8);for(let e=0;e<8;e++){let t=e*me/8;n.box(7432546,Math.sin(t)*1.911,1.543,Math.cos(t)*1.872,.398,.509,.44,t),e%2&&n.rod(Lr,[Math.sin(t+.31)*1.672,1.532,Math.cos(t+.31)*1.681],[Math.sin(t+.31)*2.92,1.523,Math.cos(t+.31)*2.92],.073,.073)}n.lathe(9406582,[[1.78,0],[1.782,2.43,2.376],[2.135,2.426,2.33],[2.28,2.27,2.163],[2.281,0]],8,Math.PI/8),n.rod(4473670,[-.62,2.253,-.29],[-.62,2.368,-.29],.74,.74,9),n.rod(5396048,[-.62,2.373,-.29],[-.62,2.418,-.29],.636,.637,9);for(let e=0;e<5;e++)n.box(2960172,-.622,2.433,-.645+e*.179,.903,.054,.073);n.box(Lr,.94,2.343,.34,.834,.151,.81);for(let e=0;e<3;e++)n.box(2500136,.958,2.431,.11+e*.196,.65,.063,.089);for(let e=0;e<19;e++){let t=n.random()*me,i=n.random()*.6+1.32;n.oval(6050374,Math.sin(t)*i,2.28,Math.cos(t)*i,.216,.124,.154,t,0,0,0)}for(let e of ra)n.rod(Lr,[e*1.254,2.144,-1.132],[e*1.254,3.163,-1.131],.038,.034,5);return n.build(.48)}function Xb(){let n=new ce(562,.13);for(let e=0;e<10;e++)for(let t=0;t<8;t++){if(e>6+t*.65||e>8-Math.cos(t*.81)*3.2||e>2&&t>2&&t<5)continue;let i=(t-3.7+e%2*.46)*.421;n.box(e<2?7956570:[9391925,10902333,9193777][(t+e)%3],0,.119+e*.222,i,.404,.21,.409)}n.box(5328203,0,1.97,.911,.536,.189,1.443,0,-.151),n.box(12028e3,.207,.701,1.316,.034,1.364,.668);for(let e=0;e<9;e++)n.box(7293747,0,.012+e*.198,1.522-e*.202,.231,.242,.261,0,-.32);return n.build(.36)}function t1(n,e){let t=new ce(n,.18),i=e?5.36:2.74;t.horn(df,[[0,-.45,0,.303],[.062,.62,.026,.198],[.048,i*.65,.068,.118],[-.112,i*.95,.246,.065],[.034,i,.24,0]],6);for(let r=0;r<5;r++){let s=r%2?1:-1,o=i*(.247+.095*r),a=t.random()-.5,l=(t.random()+.487)*s;t.horn(df,[[.016,o,.051,.125],[l*.64,o+.553,a*.34,.067],[l*.713,o+.996,a*.45,.056],[l,o+1.359,a,0]],5),t.rod(df,[l*.64,o+.553,a*.34],[l*1.294,o+.784,a*.452],.055,0,4)}for(let r of ra)t.rod(df,[0,.38,0],[r*.451,-.033,r*.193],.118,.057,5);return t.build(.49)}function qb(){let n=new ce;n.rod(4732977,[0,-.248,0],[0,3.723,0],.13,.077);for(let e=0;e<2;e++){n.box(Bb,0,3.04+e*.352,0,1.726,.117,.135);for(let t=0;t<4;t++)n.rod(5724501,[(t-1.5)*.43,3.065+e*.352,0],[(t-1.5)*.43,3.209+e*.352,0],.05)}return n.build(.26)}function $b(){let n=new ce;n.box(6769711,0,.357,0,.92,.706,.712);for(let e of ra){n.box(9726787,e*.367,.368,0,.101,.773,.788),n.box(Lr,e*.361,.648,0,.134,.061,.812);for(let t=0;t<3;t++)n.box(8544829,0,.139+t*.193,e*.359,.911,.176,.024)}return n.box(8741689,0,.727,0,.921,.084,.73),n.star(12396312,0,.775,0,.19,0,-Math.PI/2),n.build(.39)}function Yb(){let n=new ce;n.rod(Lr,[-.341,.513,0],[.382,.524,0],.496,.573,10),n.rod(3091502,[-.37,.521,0],[.411,.534,0],.369,.413,9),n.box(4932158,.214,.211,-.883,1.73,.299,.725,.374);for(let e=0;e<4;e++)n.rod(Lr,[-.268+e*.167,.73,0],[-.271+e*.16,1.14,.316],.087,.071);return n.box(Lr,.724,.416,.186,.732,.271,.619,.067,.27),n.rod(Lr,[.437,.39,.184],[1.753,.076,1.112],.118,.084),n.build(.52)}function Zb(){let n=new ce(5);n.rod(7030578,[0,-.222,0],[0,3.37,0],.073,.049,7),n.rod(15185764,[0,3.31,0],[0,3.56,0],.091,0,5);let e=[[0,3.242,.023],[.506,3.268,.182],[1.08,3.178,.074],[1.52,3.397,-.254]],t=[[0,2.231,.014],[.492,2.218,.142],[1.091,2.167,.021],[1.378,2.341,-.211]];for(let i=0;i<3;i++)n.face(e[i],e[i+1],t[i+1],t[i],i%2?13834508:12132878,!0);return n.star(16761164,.264,3.01,.113,.156,-.318),n.build(.26)}function n1(){let n=ff(!0),e=new ce;return e.add(n.hull),e.add(n.turret,be(0,1.38,.237,-.86,-.13,-.21)),{sacks:Gb(),wall:Xb(),bunker:Wb(),hedgehog:Vb(),tree:t1(8,!0),stub:t1(93,!1),pole:qb(),crate:$b(),engine:Yb(),wreck:e.build(),flag:Zb()}}var df,Lr,e1,Bb,Hb,ra,i1=qe(()=>{Dn();uf();xt();df=4010029,Lr=4801866,e1=7753788,Bb=7885882,Hb=8418661,ra=[-1,1]});function l1(n,e,t,i,r,s,o){for(let a=0;a<e.length;a++){let l=Kb[e[a]];if(l)for(let c=0;c<l.length;c++)for(let h=0;h<3;h++)l[c][h]==="1"&&n.box(o,t+(a*4+h+.99-(e.length*4-1)*.5)*s,i+(2-c)*s,r,s*1.02,s*1.03,.024)}}function Qb(){let n=new ce(990,.04);for(let e of zn)n.box(cn,4.73*e,.975,0,.23,1.95,.24),n.box(a1,4.73*e,1.969,0,.252,.066,.27),n.box(4937040,4.73*e,.37,0,.65,.787,.68),n.rod(cn,[4.73*e,1.95,.04],[4.73*e,2.36,.04],.15,.121,6),n.oval(pf,4.73*e,2.39,.04,.129,.183,.125,0,0,0,0);n.box(Tl,0,1.17,0,9.41,.322,.12);for(let e=-6;e<=6;e++)n.box(ps,e*.724,1.172,.004,.36,.332,.153);return n.box(cn,.04,1.281,.088,1.859,.91,.073),n.box(Tl,.04,1.297,.144,1.76,.817,.032),l1(n,"СТОП",-.022,1.3,.169,.101,ps),n.build(.22)}function eM(){let n=new ce(865,.11);for(let e of zn)for(let t of zn)n.rod(yi,[e*1.139,-.273,t*1.13],[e*.899,4.371,t*.895],.108,.093,6),n.rod(sa,[e*.991,3.52,t*.917],[-e*1.062,.23,t*1.12],.072,.078,4),n.rod(yi,[e*.944,3.42,t*.968],[e*1.061,.27,-t*1.073],.072,.067,4),n.box(yi,e*1.092,4.856,t*1.092,.109,2.7,.107);n.box(yi,0,3.65,0,2.42,.26,2.42);for(let e of zn){for(let t=0;t<6;t++){let i=3.8+t*.161,r=t%2?6902594:9334350;n.box(r,0,i,e*1.11,2.343,.148,.072),n.box(r,e*1.11,i,0,.071,.148,2.15)}n.box(ps,0,4.728,e*1.11,2.3,.06,.109),n.box(kr,0,5.769,e*.689,2.85,.144,1.54,0,e*.226),n.box(a1,0,5.86,e*.69,2.88,.098,1.564,0,e*.226)}n.box(cn,0,4.18,1.154,2.182,.71,.076),l1(n,"КПП 07",-.06,4.2,1.216,.082,ps),n.rod(kr,[.11,4.319,0],[.11,5.024,0],.092),n.rod(cn,[.087,5.22,.392],[.3,4.94,1.174],.33,.442,9),n.rod(Al,[.3,4.933,1.178],[.33,4.902,1.263],.38,.38,10),n.box(yi,-.772,1.736,-1.203,.086,3.69,.094,0,.14);for(let e=0;e<10;e++)n.box(sa,-.421,.27+e*.332,-1.462+e*.046,.726,.07,.062);return n.build(.38)}function tM(){let n=new ce(522,.09);n.box(cn,0,.56,0,1.69,.214,4.3),n.box(Qs,0,1.06,1.664,1.61,.813,1.02),n.box(Qs,0,1.17,.693,1.962,1.186,1.144),n.box(8027221,0,1.744,1.641,1.666,.093,1.26),n.box(3229526,0,1.918,.82,1.774,.623,.92),n.box(12371635,0,2.263,.742,2.059,.114,1.27),n.box(Qs,0,1.923,1.303,.077,.739,.089),n.box(cn,0,1.108,2.164,1.413,.698,.122);for(let e=-5;e<=5;e++)n.box(kr,e*.104,1.154,2.23,.052,.567,.04);n.box(kr,0,.658,2.195,2.24,.214,.237),n.box(yi,0,.866,-1.218,2.093,.198,2.693),n.box(5328700,0,1.657,-1.222,1.94,1.52,2.46);for(let e of zn){for(let t of[-1.896,-.826,1.458])n.rod(cn,[e*.72,.54,t],[e*1.111,.54,t],.52,.521,10),n.rod(Qs,[e*1.095,.54,t],[e*1.161,.54,t],.33,.339,9),n.rod(kr,[e*1.161,.54,t],[e*1.209,.54,t],.126,.128,6);for(let t=0;t<4;t++)n.box(t%2?yi:sa,1.01*e,.987+t*.148,-1.229,.099,.137,2.665);for(let t of[.245,1.28])n.box(Qs,.901*e,1.964,t,.141,.657,.108);n.box(Qs,e*.95,1.16,1.518,.45,.114,1.263),n.rod(Al,[.816*e,1.337,2.156],[.816*e,1.336,2.248],.125,.131,7),n.box(6844508,.527*e,2.47,-1.22,1.144,.132,2.65,0,0,-e*.236);for(let t=0;t<4;t++)n.box(3422258,.533*e,2.542,-.21-t*.71,1.124,.052,.046,0,0,-e*.236),n.box(3685688,1.002*e,1.939,-.21-t*.71,.048,.812,.046);n.star(Tl,e*.993,1.406,.74,.227,e*Math.PI/2)}return n.build(.48)}function nM(){let n=new ce(155,.13);n.box(5857363,0,.475,0,3.94,1.095,4.09);for(let e of zn){n.box(8618595,e*.991,1.76,0,2.725,.11,4.273,0,0,-e*.65),n.box(ps,e*.995,1.846,0,1.523,.021,1.499,0,0,-e*.65);for(let t of[0,1])n.box(Tl,e*1.024,1.872,0,t?.321:1.217,.069,t?1.191:.327,0,0,-e*.65);n.tri([-1.966,1.012,2.048*e],[1.966,1.012,2.048*e],[0,2.546,2.048*e],Qs,!0);for(let t=-1;t<=1;t++)n.rod(yi,[e*1.919,1.057,t*1.956],[e*2.791,.026,t*2.041],.027,.023,3),n.box(yi,e*1.952,.527,t*1.928,.103,1.164,.105)}return n.box(eo,0,.897,2.064,1.49,1.832,.109),n.box(Al,.089,.776,2.137,.657,1.529,.052),n.rod(cn,[.721,1.78,-1.191],[.721,3.468,-1.191],.125,.091),n.build(.43)}function iM(){let n=new ce(157,.09);n.box(yi,0,.354,0,.913,.679,.74);for(let e of zn)n.box(sa,e*.359,.37,0,.076,.697,.772);n.box(4675412,0,.924,0,.822,.455,.447),n.box(cn,0,.927,.238,.76,.39,.081);for(let e of zn)n.rod(ps,[e*.252,.906,.26],[e*.252,.906,.309],.071,.071,8),n.rod(kr,[e*.296,1.113,-.085],[e*.296,2.3-e*.412,-.085],.025,.018,5);n.box(Jb,0,1.024,.276,.322,.09,.022),n.box(kr,0,1.23,0,.344,.054,.063);for(let e=0;e<3;e++)n.box(kr,0,.868+e*.042,.282,.209,.022,.02);return n.build(.34)}function rM(){let n=new ce(16,.12);n.box(kr,0,.72,0,2.724,.338,6.959),n.box(eo,0,1.924,0,2.554,2.227,6.717);for(let e of zn){for(let t=0;t<11;t++){let i=[8471603,6566694,6042409][t%3];for(let r of zn)n.box(i,e*1.294,1+t*.184,r*2.136,.09,.176,2.482);n.box(i,0,1+t*.184,e*3.376,2.643,.174,.094)}for(let t of[-1,1]){n.box(cn,e*1.39,1.894,t*2.162,.11,.147,3.134,0,-t*.684);for(let i of[1,2])n.rod(cn,[e*.66,.456,t*(1.61+i*.648)],[e*1.07,.456,t*(1.61+i*.648)],.4,.424,8)}for(let t of[-3.36,-.978,1.017,3.36])n.box(cn,e*1.383,1.927,t,.111,2.264,.102);n.box(3422018,e*.728,3.134,0,1.54,.17,7.181,0,0,-e*.21),n.box(13293521,e*.696,3.24,-.45,1.312,.076,5.792,0,0,-e*.21),n.box(sa,e*1.33,1.937,-.68,.174,2.099,1.026)}return n.build(.44)}function sM(){let n=new ce(639,.12);for(let e=0;e<8;e++)n.box(e%2?ps:eo,0,.207+e*.368,0,.178,.377,.187);for(let e of zn){n.box(ps,0,2.46,.149,2.061,.178,.055,0,0,.538*e);for(let t of zn)n.box(Tl,.712*t,2.46+.423*e*t,.162,.391,.178,.077,0,0,.538*e);n.rod(eo,[e*.262,1.53,0],[e*.262,1.53,.236],.234,.233),n.rod(pf,[e*.262,1.53,.241],[e*.262,1.53,.284],.144,.147)}return n.build(.2)}function s1(n){let e=new ce(n?235:12,.16),t=n?3353902:13092273;e.horn(t,[[0,-.37,0,.348],[0,.76,0,.234],[-.137,2.762,0,.158],[.053,4.354,0,.113],[.134,6.036,.016,0]],6);for(let i=0;i<7;i++){let r=i*2.313,s=1.625+i*.547,o=Math.sin(r),a=Math.cos(r);if(e.horn(cn,[[0,s,0,.113],[.643*o,s+.362,.733*a,.075],[o,s+.45,1.194*a,.053],[o*1.262,s+.894,1.36*a,0]],4),n&&i>1){let l=1.251-i*.114;e.horn(jb,[[o*.479,s+.281,a*.768,l],[.115,s+.966,.076,.134],[.081,s+1.342,0,0]],6),e.horn(8822941,[[o*.416,s+.548,a*.521,l*.703],[.083,s+.961,.081,.05]],5)}}if(!n)for(let i=0;i<10;i++){let r=.349+i*.396;e.box(eo,-.076,r,(i%2?1:-1)*(.237-i*.014),.24,.084,.091,0,0,i%2?.114:-.162)}return e.build(.5)}function oM(){let n=new ce(684,.21);n.box(7420720,0,.89,0,1.611,1.893,1.01),n.box(cn,0,.45,.521,.975,.978,.038),n.box(4272950,0,1.141,0,1.869,.216,1.184);for(let e=0;e<12;e++)n.box(e%4?9978666:6242106,-.07,1.853+e*.207,0,.81,.199,.791),n.box(11558203,e%2?.153:-.284,1.843+e*.207,.396,.422,.172,.061);return n.box(4470842,-.075,4.302,0,.956,.259,.95),n.box(eo,-.075,4.442,0,.659,.035,.659),n.build(.43)}function aM(){let n=new ce(305,.19);for(let e=0;e<13;e++){let t=-1.87+e*.304,i=4.098-Math.abs(t)*.914-.26*n.random(),r=e%2?5325111:6965049;e>3&&e<8?(n.box(r,t,.43,0,.298,.977,.131),n.box(r,t,(i+2.13)*.5,0,.295,i-2.13,.132)):n.box(r,t,i*.5,0,.294,i,.134),e%4&&n.box(cn,t,i-.384,0,.298,.751,.162)}for(let e of zn)n.box(2695978,1.93*e,1.31,-.047,.237,2.874,.268),n.box(yi,.923*e,3.213,.069,.267,3.25,.259,0,0,e*.744),n.box(yi,e*1.49,.51,1.056,.177,2.331,.144,0,1.015);for(let e of[.816,2.246])n.box(11709590,-.195,e,.14,1.671,.149,.133);return n.box(sa,-.19,1.571,.111,.116,1.349,.15),n.box(eo,.096,1.722,.153,3.056,.196,.187,0,0,.454),n.build(.41)}function o1(n){let e=new ce(171,.17);if(n){e.horn(11305576,[[0,-.56,0,.713],[0,.516,.08,.514],[.164,1.812,.26,.374],[.202,2.932,.836,.25],[.136,3.64,1.734,.143],[.083,3.842,2.55,0]],7),e.horn(15975325,[[.03,.51,.34,.194],[.16,1.84,.51,.175],[.16,2.96,1.004,.095],[.12,3.67,1.839,0]],5);for(let t of zn)e.horn(r1,[[.18,.127,.09,.348],[t*.686,.364,-.241,.347],[t*1.524,.118,-.354,0]],6),e.horn(14893346,[[t*.215,.046,.07,.159],[t*.36,.532,.18,.103],[t*.312,1.42,.35,0]],4);e.horn(cn,[[0,2.246,.444,.322],[0,2.713,.122,.136],[.054,3.576,-.169,0]],5)}else{for(let t=0;t<7;t++){let i=me*t/7,r=Math.cos(i),s=Math.sin(i),o=1.52+e.random()*1.41;e.horn(t%2?4202029:2104102,[[r*.3,-.36,s*.3,.652],[r*.56,o*.433,s*.47,.377],[r*.998,o*.9,s*.74,.223],[r*1.24,o,s,0]],6),e.horn(pf,[[r*.84,.05,s*.84,.085],[r*.986,o*.521,s*.748,.066],[r*1.156,o*.936,s*.869,0]],4),e.horn(r1,[[0,-.101,0,.311],[r*1.27,.04,s*1.26,.18],[r*2.254,.018,s*2.348,0]],5)}e.oval(pf,0,1.335,0,.467,.696,.462)}return e.build(.29)}function lM(){let n=new ce(641,.112),e=ke(5831932,2.71),t=2646891;for(let i of zn){let r=i===1?4.68:3.71;n.horn(1449005,[[i*.57,-.54,0,.883,.752],[i*.54,.72,.11,.51,.673],[i*.513,r*.635,.18,.447,.534],[i*.39,r*.881,.24,.19],[i*.688,r,.251,0]],5),n.horn(t,[[i*.782,.082,.149,.151],[i*.802,1.46,.415,.192],[i*.773,2.46,.509,.109],[i*.603,r*.858,.398,0]],5),n.horn(e,[[i*.121,.23,.261,.069],[i*.182,1.622,.56,.062],[i*.182,2.48,.557,.04],[i*.301,r*.89,.335,0]],4);for(let s=0;s<4;s++){let o=.192+.131*s,a=.852+.131*s,l=.61+.491*s;n.horn(2629175,[[i*.67,l,o,.314],[i*a,l+.13,o+.1,.165],[i*(a+.3),l+.69,o+.11,0]],4)}n.rod(3351346,[i*.56,1.016,.35],[i*1.87,-.09,.634],.284,.097,6)}return n.oval(1389116,0,1.892,.447,.611,.998,.344),n.oval(e,0,1.913,.639,.436,.739,.271),n.oval(cn,0,1.913,.865,.153,.592,.084),n.oval(ke(16777215,2),-.158,2.087,.916,.067,.139,.05,0,0,-.19,0),n.horn(ke(9455347,1.7),[[0,.379,.755,.119],[0,.93,.821,.077],[0,1.359,.914,0]],5),n.build(.191)}function cM(){let n=new ce(834,.151),e=15630897,t=2823203;n.oval(5382188,0,.29,0,1.881,.549,1.79);for(let i=0;i<9;i++){let r=i*me/9,s=Math.sin(r),o=Math.cos(r),a=1.11+n.random()*.884;n.horn(t,[[s*.56,.205,o*.56,.476],[s*1.376,.45,o*1.34,.453],[s*1.621,.83,o*1.66,.204],[s*1.33,a,o*1.28,0]],6),n.horn(11088672,[[s*1.86,.241,o*1.85,.174],[s*1.64,.864,o*1.65,.114],[s*1.334,a,o*1.28,0]],5),n.horn(8464432,[[s,.12,o,.27],[s*2.1,.13,o*1.932,.102],[s*2.79,.079,o*3.31,0]],4)}for(let i=0;i<7;i++){let r=i*me/6,s=i?.89:0,o=s*Math.sin(r),a=s*Math.cos(r),l=i?1.031+.202*n.random():1.587;n.oval(11084824,o,l-.382,a,.591,.87,.52,r,.168,.18),n.oval(i%3?e:Al,o,l-.114,a,.524,.754,.464,r,.134),n.oval(Al,o+.046,l+.21,a+.035,.378,.459,.325,r,.221,.287),n.oval(8659235,o,l+.618,a,.083,.079,.191,r,.146,0,0)}return n.build(.274)}function c1(){return{nest:cM(),spire:lM(),tower:eM(),barrier:Qb(),tent:nM(),truck:tM(),radio:iM(),wagon:rM(),crossing:sM(),birch:s1(!1),pine:s1(!0),stove:oM(),gable:aM(),rib:o1(!0),spine:o1(!1)}}var zn,ps,Tl,cn,eo,yi,sa,kr,a1,jb,Qs,Al,Jb,r1,pf,Kb,h1=qe(()=>{Dn();xt();zn=[-1,1],ps=16246467,Tl=13773850,cn=1581357,eo=2630705,yi=7557696,sa=10516310,kr=4279125,a1=15002588,jb=3557964,Qs=6316865,Al=ke(16759363,2.2),Jb=ke(7194836,1.35),r1=7083041,pf=ke(16724749,2.4),Kb={0:["111","101","101","101","111"],7:["111","001","010","010","010"],К:["101","101","110","101","101"],П:["111","101","101","101","101"],С:["111","100","100","100","111"],Т:["111","010","010","010","010"],О:["111","101","101","101","111"],"+":["000","010","111","010","000"]}});function to(n,e){for(let t=e.length-1;t>=0;t--){let i=Rd.get(n+" "+e[t]);if(i)return i}return null}function no(n,e){n.hp=Math.min(n.maxHp,n.hp+e)}function f1(n,e){e.chill>0&&e.burn>0&&(e.fracture||0)<=n.s.time&&(e.fracture=n.s.time+2,n.blast(e.x,e.z,2.17,24*(1+.01*n.s.player.stats.force),!0,"shock",!1))}function u1(n,e){let t=n.s,i=t.player;if(!dt(t,"hive")||i.clocks.nest>t.time)return;let r=n.nearest(e,10,null,!0);if(!r)return;i.clocks.nest=t.time+1;let s=Math.atan2(r.x-e.x,r.z-e.z);for(let o of[-1,1])n.projectile({x:e.x,z:e.z,h:0},s+o*.53,21*(1+.01*i.stats.force),12,13,"hive",r,.95)}var tr,Rd,dt,Id,oa=qe(()=>{tr=[["flame","laser","Лазерный огнемёт","Струя бьёт дальше на 3,7 м. Три луча в пламени пронзают врагов и поджигают их."],["bite","cannon","Лазерная кусака","Челюсти лечат вблизи. Осколки ядра возвращают здоровье и при попадании издалека."],["bite","flame","Огненная пасть","Укус горящей цели даёт ещё 1 ед. здоровья."],["bite","laser","Лазерные челюсти","Свет вытягивает челюсти. Дальность укуса растёт с 3 до 4,5 м."],["bite","saw","Зубчатая пасть","Если пила задела врага, на обратном пути она принесёт 1 ед. здоровья."],["cannon","triple","Тройная пушка","Вслед за тяжёлым ядром вылетают два малых снаряда."],["frost","saw","Ледяная пила","Каждый проход пилы оставляет холод. Три попадания замораживают врага."],["harpoon","saw","Цепная пила","На обратном пути диск подхватывает врагов и тащит за собой."],["arc","harpoon","Электрогарпун","Удар крюка передаёт электрический разряд ещё двум целям."],["bite","harpoon","Удильщик","Зацепив добычу, крюк сразу возвращает 1 ед. здоровья."],["flame","frost","Термошок","Одновременный холод и огонь взрывают цель. Повторный взрыв возможен через 2 с."],["beam","flame","Плазменный луч","Излучатель поджигает весь строй даже за пределами огненного конуса."],["laser","triple","Тройной лазер","Боковые лучи пробивают до трёх врагов каждый."],["arc","triple","Грозовой залп","Боковые выстрелы оглушают врагов при попадании."],["beam","triple","Веер лучей","У излучателя появляются два дополнительных сквозных луча."],["bile","flame","Кислотное пламя","Горящие враги получают двойной урон от луж кислоты."],["hive","rift","Гнездо разлома","При закрытии воронки на добычу вылетают две личинки. Срабатывает раз в секунду."],["frost","mortar","Град","Взрыв каждого костяного шипа замедляет всю группу."],["flame","triple","Огненный веер","Три ствола расширяют сектор огнемёта с 56° до 72°."],["bite","hive","Голодный рой","Личинки восстанавливают вдвое больше здоровья."],["bile","saw","Ядовитая пила","Диск разъедает броню. Задетые враги на секунду получают больше урона."],["beam","watch","Двойной взгляд","Луч летающего глаза проходит сквозь весь строй."],["cannon","saw","Пила-пушка","Пила взрывается в точке разворота и летит обратно."],["arc","cannon","Громовая пушка","Взрыв тяжёлого ядра на мгновение оглушает группу."]].map(([n,e,t,i],r)=>{let s=["bite","frost","harpoon","hive","bile","arc"].includes(n)?e:n;return{a:n,b:e,name:t,info:i,id:r,base:s}}),Rd=new Map;for(let n of tr)Rd.set(n.a+" "+n.b,n),Rd.set(n.b+" "+n.a,n);dt=(n,e)=>n.player.form===e||n.forms.includes(e),Id=n=>dt(n,"laser")?4.5:3});function io(n,e,t){return(Ye[n].range+(n==="flame"&&t.includes("laser")?3.67:0))*(1+e.stats.range*.01)}function ms(n,e=[]){let t=Ye[n.form],i=n.stats,r=io(n.form,n,e),s=r;for(let a of e)a===n.form||a==="watch"||a==="bite"||a==="triple"||(s=Math.max(s,io(a,n,e)));let o=n.form==="mortar"||e.includes("mortar");return{rate:t.rate*(1+i.speed*.01),damage:t.damage*(1+i.force*.01),range:r,aimRange:s,indirect:o,crit:Math.min(.95,.05+i.crit*.01)}}function El(n,e=tr[n.prefer]){return e&&[e.a,e.b].filter(t=>!n.forms.includes(t)).sort((t,i)=>Ye[t].wave-Ye[i].wave)[0]||null}function m1(n,e){return n.range||n.phase==="dead"||n.offering||!Number.isInteger(e)||!El(n,tr[e]||null)?!1:(n.prefer=n.prefer===e?null:e,!0)}function Pd(n,e,t){let i=ef(n),r=n.player,s=Mt.filter(f=>f!==r.form&&!n.forms.includes(f)&&Ye[f].wave<=i),o=Object.keys(oi).filter(f=>(f!=="fusion"||n.forms.length>=2||!s.length)&&(!oi[f].cap||r.levels[f]<oi[f].cap)&&(oi[f].wave||1)<=i),a=f=>f.splice(Math.floor(t()*f.length),1)[0],l=[],c=n.level===1||e>=2&&t()<.5||n.firstOfWave?2:1,h=El(n);for(h&&s.includes(h)&&(s.splice(s.indexOf(h),1),l.push({key:h,grade:e,form:!0,goal:!0}));s.length&&l.length<c;){let f=s.filter(d=>Ye[d].wave===i),u=f.length?a(f):a(s);s=s.filter(d=>d!==u),l.push({key:u,grade:e,form:!0})}for(;l.length<3;){if(!o.length){l.push({key:a(s),grade:e,form:!0});continue}let f=o.indexOf("hp"),u=r.hp<r.maxHp*.38&&f>=0?o.splice(f,1)[0]:a(o),d=oi[u].n/(u==="hp"?1+Math.max(0,r.levels.hp-5)**1.36*.59:1),g=u==="pull"?Math.round(d*(1+.36*e)*10)/10:Math.max(1,Math.round(d*(1+.38*e)));l.push({key:u,grade:e,bonus:g})}return l}function Cl(n){return!!n.offering&&!n.organ&&!n.offering.some(e=>e.form||e.rare)}function g1(n){if(!n.offering?.length)return-1;let e=n.player,t={heal:64,splash:62,shell:55,speed:53,pull:49,crit:52,range:46,rush:45,hp:e.hp<e.maxHp*.34?200:e.levels.hp<6?56:11,force:42,fusion:40},i=s=>s.rare?145:s.form?(s.goal?150:100)+(to(s.key,n.forms)?16:0)+Ye[s.key].wave:(t[s.key]||20)/(s.key==="hp"?1:1+.18*e.levels[s.key]),r=0;for(let s=1;s<n.offering.length;s++)i(n.offering[s])>i(n.offering[r])&&(r=s);return r}var Ye,Mt,nn,oi,d1,p1,ai=qe(()=>{Jt();oa();Ye={rifle:{name:"Живой автомат",short:"Автомат",wave:1,color:"#ffc857",damage:17,rate:7.2,range:15,info:"Точная стрельба без перезарядки. С каждым пятым выстрелом пуля пробивает строй."},triple:{name:"Трезубец",wave:1,color:"#ffbd49",damage:14,rate:5.1,range:13,info:"Три ствола бьют веером. В упор все три пули попадают в одну цель."},bite:{name:"Кусака",wave:1,color:"#e6ff59",damage:24,rate:5.3,range:12.5,info:"Костяные пули. Вблизи челюсти рвут целую группу и лечат бойца."},saw:{name:"Косторез",wave:1,color:"#ffe6a5",damage:47,rate:1.87,range:11,info:"Пила режет строй насквозь и бьёт снова, возвращаясь к тебе."},flame:{name:"Огнемёт",wave:2,color:"#ff682d",damage:14,rate:10,range:7.5,info:"Конус огня поджигает всех перед тобой. Враги продолжают гореть 2,5 с."},laser:{name:"Лазерный автомат",short:"Лазер",wave:2,color:"#53fcf4",damage:17,rate:11,range:17,info:"Быстрые световые импульсы. Каждый прошивает до трёх целей."},frost:{name:"Ледобой",wave:2,color:"#93ddff",damage:29,rate:5.55,range:15,info:"Шипы замедляют врагов. Каждое третье попадание замораживает цель."},beam:{name:"Излучатель",wave:3,color:"#8affda",damage:12,rate:14,range:18,info:"Сплошной луч пронзает строй. До ×2,2 урона, если не отпускать огонь."},cannon:{name:"Лазерная пушка",short:"Лаз. пушка",wave:3,color:"#54aeff",damage:172,rate:1.2,range:18,info:"Тяжёлое ядро взрывается при попадании. Бьёт по всей группе в радиусе 3,8 м."},harpoon:{name:"Гарпун",wave:3,color:"#ffa473",damage:74,rate:2.61,range:14,info:"Пробивает панцирь и притягивает добычу прямо к стволу. Боссов удержать нельзя."},arc:{name:"Громовой угорь",short:"Угорь",wave:4,color:"#bd9bff",damage:75,rate:3,range:14,info:"Разряд перескакивает между пятью противниками. Оглушает на мгновение."},bile:{name:"Желчник",wave:4,color:"#81f45a",damage:48,rate:2.07,range:14,info:"Едкий сгусток оставляет лужу на три секунды. Кислота разъедает броню."},hive:{name:"Матка",wave:5,color:"#e1ff65",damage:48,rate:3.2,range:14,info:"Два роя живых осколков сами ищут добычу. Укусом питают симбионта."},mortar:{name:"Костяной дождь",short:"Миномёт",wave:5,color:"#ff9a53",damage:108,rate:1.77,range:19,info:"Сбрасывает на цель три шипа сверху. Поражает врагов за укрытиями."},watch:{name:"Часовой",wave:6,color:"#f497ff",damage:33,rate:5.72,range:16,info:"Стреляет импульсами. Второй глаз кружит вокруг бойца и сам прикрывает фланг."},rift:{name:"Сингулярность",short:"Разлом",wave:7,color:"#ff68b9",damage:129,rate:1.35,range:18,info:"Разрывы стягивают врагов и наносят повторный урон. Удар действует и в воздухе."}},Mt=Object.keys(Ye),nn={beetle:{name:"Жнец",hp:42,speed:2.9,damage:9,r:.45,reach:.37,cd:1.18,color:13383969},skitter:{name:"Бегун",hp:30,speed:4.75,damage:7,r:.34,reach:.29,cd:.95,color:16028458},wing:{name:"Ночная тень",hp:49,speed:3.65,damage:8,r:.45,reach:6.3,cd:2.8,fly:2.3,color:15159463},demon:{name:"Рогач",hp:128,speed:2.32,damage:16,r:.64,reach:.8,cd:1.65,color:16472609},spitter:{name:"Плевун",hp:94,speed:2.05,damage:13,r:.56,reach:8,cd:2.5,color:10735164},horror:{name:"Ловчий",hp:182,speed:2.64,damage:17,r:.7,reach:3.3,cd:2.3,fly:2.75,color:9591550},titan:{name:"Костолом",hp:351,speed:1.85,damage:23,r:.92,reach:2,cd:2.1,color:16201257},queen:{name:"Царица улья",hp:770,speed:2.08,damage:18,r:1.32,reach:2.87,cd:2.4,color:16745765},herald:{name:"Звонарь",hp:1120,speed:2.72,damage:21,r:1.1,reach:5.8,cd:3.7,fly:2.91,color:6811370},ark:{name:"Ковчег",hp:1950,speed:2.57,damage:26,r:1.46,reach:4.86,fly:2.81,cd:3.52,color:16749648},boss:{name:"Владыка разлома",hp:1450,speed:2.25,damage:28,r:1.36,reach:3.45,cd:2.7,color:16726546}},oi={force:{name:"Костяные шипы",icon:"bolt",n:16,stat:"к урону",unit:"%"},speed:{name:"Второе сердце",icon:"fast",n:12,stat:"к темпу стрельбы",cap:5,unit:"%"},range:{name:"Зрачок",icon:"eye",n:14,stat:"к дальности",unit:"%",cap:4},crit:{name:"Кровавая метка",icon:"cross",n:9,stat:"к шансу двойного урона",unit:"%",cap:5},shell:{name:"Панцирь",icon:"shield",n:5,stat:"к защите от ударов",unit:"%",cap:4},hp:{name:"Живые бинты",icon:"heart",n:19,stat:"к запасу здоровья и лечение",unit:""},fusion:{name:"Нервный узел",icon:"dna",n:26,stat:"к урону дополнительных форм",unit:"%"},pull:{name:"Щупальца",icon:"magnet",n:1.4,stat:"к радиусу сбора останков",unit:" м",cap:4},rush:{name:"Стальные жилы",icon:"step",n:9,stat:"к скорости бега",unit:"%",cap:4},heal:{name:"Голод",icon:"drop",n:1,stat:"здоровья за убийство",unit:"",cap:1,wave:2},splash:{name:"Споровый взрыв",icon:"burst",n:5,stat:"урона вокруг жертвы при убийстве",unit:"%",cap:3,wave:3}},d1=["#f3d8ac","#71e5d9","#ffc54e","#ff8050"],p1=["Обычное","Редкое","Ценное","Легендарное"]});function Ld(){let n=new ce(201,.03);n.rod(_i,[-.048,0,0],[.048,0,0],.321,.321,18);for(let e of Rl)n.rod(Dr,[e*.031,0,0],[e*.059,0,0],.263,.263,12),n.rod(mf,[e*.056,0,0],[e*.072,0,0],.19,.19,9),n.rod(ke(15825177,2),[e*.068,0,0],[e*.077,0,0],.124,.124,8),n.rod(_i,[e*.078,0,0],[e*.093,0,0],.067,.067,7);for(let e=0;e<15;e++){let t=me*e/15,i=e%2?15056263:gs,r=(h,f,u)=>[u,Math.sin(h)*f,Math.cos(h)*f],s=r(t+.136,.403,0),o=r(t,.245,.052),a=r(t+.493,.267,.052),l=r(t,.245,-.052),c=r(t+.493,.267,-.052);n.tri(o,a,s,i,!0),n.tri(c,l,s,i,!0),n.tri(o,l,s,10843988,!0),n.tri(a,c,s,9922633,!0)}return n.build(.13)}function x1(n,e,t){let i=()=>n.rod(_i,[0,0,.631],[0,0,1.203],.141,.112,8);if(e==="saw"){i();for(let r of Rl)n.horn(Dr,[[r*.084,0,.73,.12],[r*.131,-.036,.918,.097],[r*.128,0,1.243,.065]],6),n.rod(_i,[r*.094,0,1.243],[r*.175,0,1.243],.107,.107,7),n.rod(t,[r*.171,0,1.243],[r*.181,0,1.243],.067,.067,7);return{length:1.654,rotor:Ld()}}if(e==="bile"){i();for(let r of Rl){n.oval(4092203,r*.118,.044,.922,.174,.224,.351);for(let s=0;s<3;s++){let o=.774+.172*s;n.oval(ke(10871574,1.424),r*.238,.051,o,.073,.121,.129),n.oval(16318377,r*.29,.101,o,.027,.027,.05,0,0,0,0)}n.horn(gs,[[r*.139,.214,.698,.062],[r*.292,.12,.849,.037],[r*.309,-.051,1.059,.029],[r*.215,-.185,1.17,0]],5)}return n.rod(4993063,[0,0,1.123],[0,0,1.365],.191,.154,9),n.rod(t,[0,0,1.334],[0,0,1.408],.178,.194,9),n.rod(_i,[0,0,1.387],[0,0,1.417],.141,.141,9),n.oval(t,.044,-.174,1.343,.039,.111,.047,0,0,0,0),{length:1.422}}if(e==="watch"){i(),n.oval(mf,0,.012,.988,.305,.301,.32),n.oval(t,0,.018,1.136,.255,.271,.264),n.oval(7021660,0,.018,1.294,.184,.203,.143),n.oval(ke(16772841,2.8),0,.018,1.418,.064,.146,.039);for(let r=0;r<8;r++){let s=me*r/8,o=Math.cos(s),a=Math.sin(s);n.horn(r%2?Dr:gs,[[o*.121,a*.122,.683,.092],[o*.31,a*.308,.932,.066],[o*.352,a*.352,1.139,.038],[o*.211,a*.218,1.408,0]],5)}return{length:1.456}}if(e==="frost"){i(),n.rod(1590366,[0,0,.781],[0,0,1.228],.196,.119,8);let r=ke(5430506,1.41);for(let s=0;s<7;s++){let o=me*s/7,a=Math.cos(o),l=Math.sin(o),c=s%2?1.39:1.502;n.horn(s%2?r:7382738,[[a*.12,l*.14,.741,.098],[a*.223,l*.233,.982,.083],[a*.196,l*.212,1.294,.063],[a*.126,l*.158,c,0]],4),n.horn(16056319,[[a*.27,l*.302,1.002,.045],[a*.232,l*.269,1.26,.041],[a*.127,l*.159,c,0]],4)}return n.horn(t,[[0,0,1,.14],[0,0,1.317,.146],[0,0,1.683,0]],6),{length:1.654}}if(e==="harpoon"){n.rod(_i,[0,0,.732],[0,0,1.397],.07,.054,7);for(let r=0;r<10;r++)n.rod(r%2?mf:Dr,[0,0,.749+r*.041],[0,0,.788+r*.041],.139,.139,9);for(let r of Rl)n.horn(gs,[[0,0,1.574,.057],[0,r*.087,1.374,.052],[0,r*.262,1.244,0]],5),n.horn(t,[[0,0,1.507,.037],[0,r*.123,1.306,.031],[0,r*.143,1.178,0]],5),n.rod(_i,[r*.083,-.138,.835],[r*.18,-.138,.835],.169,.169,9),n.rod(Dr,[r*.181,-.138,.835],[r*.203,-.138,.835],.132,.132,9);return n.rod(15059092,[0,0,1.287],[0,0,1.662],.092,0,5),{length:1.66}}if(e==="mortar"){n.rod(_i,[0,0,.732],[0,0,1.226],.185,.149,7);for(let r=-1;r<=1;r++){let s=r*.151,o=[s*.53,-.115,.687],a=[s*1.36,.197,1.214-r*r*.115],l=[a[0]+r*.056,a[1]+.104,a[2]+.174];n.rod(5518120,o,a,.109,.097,7),n.rod(Dr,[s*1.136,.097,a[2]-.134],a,.117,.12,7),n.rod(t,a,l,.091,.068,7),n.rod(gs,l,[s*1.963,.415,a[2]+.341],.068,0,6)}return n.box(_i,0,-.176,.748,.31,.166,.455,0,.35),{length:1.554}}}function v1(n){let e=new ce(872,.053),t={};for(let o of Mt){let a=e.points.length/3,l=ke(Ye[o].color,2.4);for(let c of Rl){if(o==="rifle")for(let h=0;h<3;h++)e.box(Dr,c*.071,.047,-.308+h*.062,.025,.135,.029,0,-.327);if(o==="triple"&&(e.rod(_i,[c*.133,-.063,.644],[c*.317,-.081,1.27],.086,.079),e.rod(Dr,[c*.275,-.072,1.128],[c*.337,-.081,1.317],.087,.086),e.rod(l,[c*.328,-.082,1.279],[c*.362,-.088,1.379],.069,.054)),o==="flame"&&(e.rod(hM,[c*.165,-.211,.34],[c*.215,-.221,.92],.082,.104,7),e.horn(l,[[c*.221,-.21,.91,.065],[c*.233,-.22,1.128,.031],[c*.186,-.171,1.33,0]],5)),o==="laser"&&(e.rod(_i,[c*.189,.117,.603],[c*.259,.174,1.307],.059,.061,6),e.rod(l,[c*.241,.152,.799],[c*.301,.191,1.415],.043,.037)),o==="saw")for(let h=0;h<4;h++)e.horn(gs,[[c*.148,.097,.137+h*.098,.054],[c*.226,.175,.08+h*.098,0]],4);if(o==="beam"&&e.horn(l,[[c*.073,.215,.884,.057],[c*.118,.301,1.161,.044],[c*.073,.273,1.47,0]],5),o==="harpoon"&&e.horn(gs,[[c*.186,-.213,.625,.082],[c*.368,-.253,.312,.054],[c*.324,-.193,.202,0]],5),o==="arc"&&e.horn(Dr,[[c*.183,.131,.687,.043],[c*.367,.147,.752,.063],[c*.421,.108,1.014,.035],[c*.327,.09,1.174,0]],5),o==="rift"&&e.horn(l,[[c*.083,.016,-.142,.061],[c*.149,.138,-.264,.047],[c*.178,.174,-.421,0]],5),o==="cannon"&&(e.rod(_i,[c*.139,-.144,.726],[c*.293,-.144,.726],.18,.196,8),e.rod(l,[c*.29,-.144,.726],[c*.314,-.144,.726],.122,.124,8)),o==="hive")for(let h=0;h<3;h++)e.oval(l,c*.176,.09,.018+h*.079,.043,.057,.061,0,0,0,0);o==="mortar"&&e.rod(gs,[c*.118,.171,.671],[c*.253,.381,1.129],.089,.009,5),o==="bile"&&e.oval(l,c*.161,-.157,.037,.077,.11,.142,0,0,0,0)}if(o==="watch"&&(e.oval(l,0,.203,-.016,.109,.125,.124),e.oval(mf,0,.197,.07,.044,.108,.068)),o==="frost")for(let c=0;c<3;c++)e.horn(l,[[0,.168,.229+c*.103,.078],[.024,.379+c*.037,.131+c*.104,0]],4);t[o]=[a,e.points.length/3]}let i=e.build(.24),r=new Tt(new Uint16Array(i.attributes.position.count),1);r.setUsage(Ji),i.setIndex(r);let s="";return{geo:i,bite:n.bite,fangs:!1,visible:!1,configure(o,a){let l=o+":"+a.join(",");if(s===l)return;s=l;let c=0;for(let h of a){if(h===o||!t[h])continue;let[f,u]=t[h];for(let d=f;d<u;d++)r.array[c++]=d}i.setDrawRange(0,c),r.needsUpdate=!0,this.visible=c>0,this.fangs=a.includes("bite")&&o!=="bite"}}}var _i,Dr,gs,hM,mf,Rl,gf=qe(()=>{Qi();Dn();xt();ai();_i=2503484,Dr=10773554,gs=16769705,hM=11348252,mf=3282978,Rl=[-1,1]});function kd(n){let e=new ce(983,.058),t=new ce,i=new ce,r=n==="ally",s=ke(Ye[n]?.color||16747832,2.35),o=["beam","laser","cannon","rift","arc"].includes(n),l=n==="cannon"||n==="hive"||n==="rift"||n==="flame"?.17:.121;if(e.box(5451553,0,-.01,-.21,.124,.155,.33,0,-.08),e.box(hn,0,-.03,-.374,.14,.18,.045,0,-.08),e.box(y1,0,-.102,.06,.087,.22,.108,0,-.18),e.box(hn,0,.018,.157,.155,.174,.445),e.box(bi,0,-.14,.265,.118,.258,.151,0,-.19),n==="dp"){e.box(hn,0,.024,.43,.184,.144,.69),e.rod(hn,[0,.032,.57],[0,.032,1.33],.077,.068,9);for(let d=0;d<7;d++)e.rod(bi,[0,.032,.74+d*.078],[0,.032,.78+d*.078],.079,.079,8);e.rod(hn,[0,.032,1.29],[0,.032,1.55],.031,.074),e.rod(bi,[0,.089,.345],[0,.169,.345],.314,.314,14),e.rod(hn,[0,.169,.345],[0,.181,.345],.271,.27,14),e.rod(aa,[0,.181,.345],[0,.194,.345],.077,.068,9);for(let d of nr)e.rod(bi,[d*.069,.014,.995],[d*.115,-.11,.66],.019,.013);return{core:e.build(),length:1.55}}if(r)return e.rod(bi,[0,0,.34],[0,0,.99],.061,.048),e.rod(7684913,[0,0,.25],[0,0,.72],.093,.083),e.rod(hn,[-.062,-.07,.238],[.062,-.07,.238],.17,.17,10),e.box(hn,0,.04,.953,.043,.103,.042),{core:e.build(),length:1};for(let d=0;d<3;d++)e.box(6051410,0,-.083-d*.055,.251+d*.01,.128,.012,.156,0,-.19);e.rod(hn,[0,0,.28],[0,0,1],l*.88,l*.6,9),e.oval(o?3491664:9380895,0,.033,.43,l*1.27,l*1.17,.44);for(let d of nr){e.oval(y1,d*l*1.01,.043,.5,.061,.115,.161),e.oval(o?s:ke(16729609,2.1),d*l*1.29,.043,.5,.047,.088,.123),e.oval(o?ke(13958911,3):ke(16757760,2.5),d*l*1.49,.043,.5,.036,.076,.068),e.oval(bi,d*(l*1.49+.035),.044,.5,.01,.072,.016),e.oval(ke(16777168,3),d*(l*1.49+.04),.076,.466,.013,.014,.018,0,0,0,0);for(let g of nr)e.horn(ro,[[d*l*.81,.036,.264,.04],[d*l*1.25,.04+g*.099,.42,.038],[d*l*1.25,.04+g*.104,.54,.03],[d*l*.56,.06,.784,0]],5)}e.oval(s,0,l+.042,.48,.069,.047,.109),e.oval(bi,0,l+.085,.48,.013,.015,.076);for(let d=0;d<5;d++){let g=.055+d*.088+(d>2?.333:0),x=l*(d>=3?.83:1);for(let m of nr)e.horn(ro,[[0,.048+x,g,.046],[m*x,.02+x*.82,g-.022,.04],[m*(x+.024),.006,g,.031],[m*x*.76,-x*.75,g+.027,.02],[m*.029,-x-.04,g+.094,0]],5);e.horn(ro,[[0,.022+x,g,.055],[0,.067+x,g-.048,.043],[0,.107+x,g-.16,0]],5)}let c=x1(e,n,s);if(c)return{core:e.build(.18),...c};let h=.838,f=1.28,u=n==="bite"?1.58:1;if(o){let d=n==="cannon"?.158:n==="laser"?.065:.11;f=n==="cannon"?1.58:1.38,e.rod(hn,[0,0,.7],[0,0,f-.12],d+.045,d+.045,9),e.rod(s,[0,0,.79],[0,0,f-.07],d+.049,d+.049,10);for(let g=0;g<4;g++){let x=.78+(f-.94)*g/3;e.rod(g%2?hn:aa,[0,0,x],[0,0,x+.069],d+.071,d+.068,10)}if(e.rod(bi,[0,0,f-.073],[0,0,f-.025],d+.062,d+.073,10),e.rod(s,[0,0,f-.029],[0,0,f],d,d,10),n==="rift"){e.oval(s,0,0,1.515,.16,.16,.16),e.oval(ke(16766207,2),0,0,1.551,.112,.114,.154);for(let g of nr)e.horn(11229050,[[0,g*.073,.734,.067],[0,g*.27,1.026,.062],[0,g*.285,1.33,.041],[0,g*.176,1.578,0]],5)}if(n==="beam"){e.rod(hn,[0,0,.731],[0,.135,.837],.134,.096);for(let g of nr)e.horn(2706243,[[0,g*.156,.733,.096],[0,g*.294,.885,.064],[0,g*.336,1.158,.034],[0,g*.193,1.34,0]],6),e.rod(s,[0,g*.242,.883],[0,g*.288,1.123],.045,.034);e.rod(s,[0,0,1.344],[0,0,1.554],.08,.015,7)}if(n==="cannon"){e.rod(hn,[-.204,-.158,.595],[.204,-.158,.595],.199,.199,10);for(let g of nr)e.rod(aa,[g*.2,-.158,.595],[g*.221,-.158,.595],.168,.166,10),e.rod(hn,[g*.222,-.158,.595],[g*.245,-.158,.595],.132,.133,10),e.rod(s,[g*.245,-.158,.595],[g*.248,-.158,.595],.083,.079,10)}for(let g of nr){let x=d+.097;e.horn(ro,[[0,g*.125,.62,.092],[0,g*x,.915,.075],[0,g*x*1.03,f-.105,.046],[0,g*x*.6,f+.126,0]],6),(n==="arc"||n==="rift")&&e.horn(aa,[[g*.149,0,.65,.057],[g*.31,.05,1.05,.065],[g*.29,.06,1.34,.05],[g*.13,.04,1.61,0]],6),n==="cannon"&&e.rod(hn,[g*.193,-.111,.15],[g*.175,-.108,.815],.081,.09,7),n==="laser"&&e.box(bi,g*.12,.148,.213,.05,.19,.27,0,.28)}}else{let d=u*.507;if(n==="triple")for(let g=-1;g<=1;g++)e.rod(hn,[g*.083,0,.654],[g*.165,0,1.27],.075,.071,7),e.rod(g===0?ro:aa,[g*.147,0,1.172],[g*.165,0,1.26],.09,.094,7),e.rod(s,[g*.165,0,1.26],[g*.165,0,1.279],.052,.054,7);if(n==="flame"||n==="hive"){e.rod(hn,[0,0,.75],[0,0,1.25],.115,.17,8);for(let g=0;g<3;g++)e.rod(g===2?s:aa,[0,0,.93+g*.109],[0,0,.97+g*.109],.176,.175,8);for(let g of nr){e.oval(n==="flame"?11939610:4675626,.19*g,-.088,.35,.117,.126,.31);for(let x=0;x<3;x++)e.oval(s,.26*g,-.033,.235+x*.126,.062,.056,.054,0,0,0,0)}}if(n==="hive"){for(let g=0;g<6;g++){let x=Math.PI*g/3,m=Math.cos(x),p=Math.sin(x);e.horn(g%2?7766329:9743669,[[m*.101,p*.101,.633,.069],[m*.238,p*.238,.92,.121],[m*.204,p*.204,1.144,.059],[m*.17,p*.17,1.384,0]],5),e.oval(s,m*.318,p*.318,.966,.042,.047,.076,0,0,0,0),e.rod(bi,[m*.101,p*.101,1.21],[m*.105,p*.105,1.314],.057,.059,6)}e.rod(s,[0,0,1.238],[0,0,1.336],.057,.051,7)}if(n==="flame"){e.rod(9122852,[0,-.183,.417],[0,-.176,1.046],.079,.059,7),e.horn(hn,[[0,-.174,.561,.056],[0,-.262,.876,.034],[0,-.249,1.2,.029],[0,-.173,1.354,.036]],6),e.horn(ke(16740372,2.24),[[0,-.173,1.356,.043],[0,-.088,1.37,.052],[0,.023,1.454,0]],5);for(let g=0;g<3;g++)e.rod(bi,[0,.113,.719+g*.151],[0,.201,.672+g*.151],.054,.053)}if(n==="bite"||n==="rifle"){for(let g of nr){let x=g===1?t:i;x.horn(bi,[[0,0,0,.104*u],[0,.067*u,.13*u,.087*u],[0,.132*u,d*.7,.064*u],[0,.078*u,d*.97,.039*u],[0,0,d*1.03,0]].map(([m,p,_,M])=>[m,g*p,_,M]),7),x.horn(ro,[[0,.046*g,.025,.075],[0,g*.17*u,d*.65,.047*u],[0,g*.105*u,d,0]],6);for(let m=0;m<4;m++){let p=(.138+m*.079)*u;x.rod(ro,[0,g*.122*u,p],[0,g*(m%2?-.012:-.052)*u,p+.034],.038*u,0,5)}}f=h+d}}return{core:e.build(.18),top:t.points.length?t.build():null,bottom:i.points.length?i.build():null,jawZ:h,length:f}}function la(n,e,t,i=0,r=0,s=null){n(e.core,t),s?.visible&&n(s.geo,t),e.rotor&&n(e.rotor,t.clone().multiply(be(0,0,1.243,0,r*11.5+i*5)));let o=s?.fangs,a=o?s.bite:e;if(a.top){let l=(o?.239:.06)+i,c=o?e.length-.279:e.jawZ,h=o?.86:1;n(a.top,t.clone().multiply(be(0,o?.091:0,c,0,-l,0,h))),n(a.bottom,t.clone().multiply(be(0,o?-.091:0,c,0,l,0,h)))}}var ro,y1,hn,bi,aa,nr,_1,ca=qe(()=>{Dn();gf();ai();ro=16176030,y1=8403497,hn=2696499,bi=1841438,aa=11696192,nr=[-1,1];_1=()=>Object.fromEntries([...Mt,"ally","dp"].map(n=>[n,kd(n)]))});function ha(n,e,t){if(e==="skin"&&t==="field")return!0;let i=vf(e,t);return!!i&&n.stats[i.stat]>=i.n}function xs(n={},e={}){let t={},i={};for(let a of[...b1,...M1])t[a]=xf(n?.stats?.[a]);t.best=Math.max(t.best,xf(e?.distance)),t.longest=Math.max(t.longest,xf(e?.wave)-1),t.clears=Math.max(t.clears,t.longest);for(let a in ir)i[a]=Math.min(ir[a].max,xf(n?.ranks?.[a]));let r=ha({stats:t},"skin",n?.skin)?n.skin:"field",s=typeof n?.partner=="string"&&Object.prototype.hasOwnProperty.call(mn,n.partner)?n.partner:"medic",o=Un.filter(a=>Array.isArray(n?.seen)&&n.seen.includes(a.id)).map(a=>a.id);return{stats:t,ranks:i,skin:r,partner:s,seen:o}}function Dd(n){let e=n.stats;return Math.floor(e.kills/25)+e.clears*2+e.posts*2+e.bosses*3+e.missions*6+e.rescues+(e.siege+e.raid)*20+vs(n).length*3}function S1(n,e){return!Object.prototype.hasOwnProperty.call(ir,e)||n.ranks[e]>=ir[e].max||fa(n)<zd(n.ranks[e])?!1:(n.ranks[e]++,!0)}function T1(n,e,t=!1){let i=n.player;n.tour||(n.tour={base:{...e.stats},ranks:t?xs().ranks:{...e.ranks},partner:e.partner,medals:vs(e).map(r=>r.id),news:[],team:0,orders:0,rescues:0,missions:0,arks:0,paid:0,cleared:Math.max(0,n.wave-1),genes:[],pity:0,guarantee:!1,ability:{},nextCheck:0},t||(i.maxHp+=8*e.ranks.body,i.hp=i.maxHp,i.stats.pull+=.4*e.ranks.magnet,i.stats.force+=5*e.ranks.force),i.skin=e.skin)}function Bi(n,e=!1){let t=n.s,i=t.tour,r=n.career;if(!i||t.range)return;let s=r.stats,o=t.front,a={raid:0,siege:0,kills:t.kills,posts:o.rescued,bosses:t.bosses,team:i.team,clears:i.cleared,orders:i.orders,arks:i.arks,missions:i.missions,rescues:i.rescues,runs:t.phase==="dead"?1:0};t.sortie?.win&&(a[t.sortie.id]=1);let l={forms:t.forms.length,best:Math.floor(o.best),seconds:Math.floor(t.time),longest:i.cleared,combo:t.peak};for(let c of b1)s[c]=Math.max(s[c],i.base[c]+a[c]);for(let c of M1)s[c]=Math.max(s[c],l[c],i.base[c]);i.paid=Dd(r)-Dd({stats:i.base});for(let c of Un)s[c.stat]<c.n||i.medals.includes(c.id)||(i.medals.push(c.id),i.news.push(c.id),e||n.event("medal",{id:c.id}));i.nextCheck=t.time+.4}function Ud(n,e=0){return .015+Math.min(3,e)*.009+n*.01}function A1(n,e,t,i){let r=n.s,s=r.tour;if(!s||r.range||r.level<2&&!s.guarantee)return;let o=Un.filter(l=>l.mutation&&s.medals.includes(l.id)&&!s.genes.includes(l.mutation));if(!o.length)return;if(!s.guarantee&&s.pity<19&&n.rng()>=fM(r,t)+(i?.16:0)){s.pity++;return}let a=o[Math.floor(n.rng()*o.length)];e[2]={key:a.mutation,grade:t,rare:!0},s.pity=0,s.guarantee=!1}var mn,qn,Lt,Un,ir,b1,M1,xf,vf,w1,zd,vs,fa,fM,Hi=qe(()=>{mn={medic:{name:"Зоя",job:"Санинструктор",icon:"health",color:"#86f5b4",desc:"Перевязывает раненых рядом. По приказу лечит отряд и поднимает бойцов.",skill:"Перевязка"},gunner:{name:"Грач",job:"Пулемётчик",icon:"gun",color:"#ffcd79",desc:"Бьёт очередями. По приказу 9 с поливает врагов огнём и сковывает их.",skill:"Подавление"},sapper:{name:"Крот",job:"Сапёр",icon:"burst",color:"#85deff",desc:"Оставляет мины. По приказу подрывает заряды под пятью целями.",skill:"Подрыв"}},qn={field:{name:"Громов",icon:"star",palette:[10064708,7824436,5858101,16722967,16755993],story:"Шинель, стальная каска и красный шарф."},snow:{name:"Белая мгла",icon:"ground",palette:[14805982,8952225,13556701,1426418,8519167],story:"Зимний маскхалат разведчика с меховым капюшоном."},signal:{name:"Связист",icon:"tower",palette:[3239543,2376792,2639190,16756268,16760130],story:"Шлемофон, полевая рация и катушка кабеля."},sailor:{name:"Морпех",icon:"shield",palette:[1521747,2044741,1253949,6674943,14085631],story:"Бескозырка, тельняшка и бушлат бойца морской пехоты."},pilot:{name:"Лётчик",icon:"flare",palette:[7950650,5650471,4337448,16769951,16757064],story:"Кожаная куртка с меховым воротником и лётный шлем."},ash:{name:"Уголь",icon:"burst",palette:[3749952,2106163,2632753,16729370,16728595],story:"Тяжёлая кираса из обшивки сгоревшего танка."},medic:{name:"Красный крест",icon:"health",palette:[15121537,7753537,15131342,10289043,9175009],story:"Полевой хирург со скаткой бинтов и санитарной сумкой."},swarm:{name:"Хозяин улья",icon:"bio",palette:[6830413,4404041,6367552,12255016,13041441],story:"Панцирь царицы пророс сквозь китель и каску."},abyss:{name:"Затмение",icon:"eye",palette:[3155031,2169145,3351616,16734646,16025855],story:"За разломом над головой бойца взошло второе солнце."}},Lt={orbit:{name:"Венец пил",icon:"rotate",color:"#ffbc68",info:"Три костяные пилы кружат вокруг тебя. Подводи кольцо к врагам."},echo:{name:"Двойник",icon:"eye",color:"#71f7f7",info:"Живая копия прикрывает спину. При стрельбе пробивает строй с фланга."},maw:{name:"Голодная земля",icon:"kill",color:"#ff7263",info:"Каждая шестая жертва открывает зубастую воронку. Через миг пасть захлопнется."},mirror:{name:"Обратный ток",icon:"shield",color:"#85c9ff",info:"Раз в 4 с отражает в стаю все вражеские снаряды ближе 4 м."},storm:{name:"Нервная сеть",icon:"bolt",color:"#c9abff",info:"Симбионт соединяет отряд молниями. Врагов между бойцами бьёт током."},spring:{name:"Прыжок бездны",icon:"jump",color:"#fb89ff",info:"Прыжок оставляет чёрную дыру. При приземлении из неё вылетают 8 личинок."},time:{name:"Мёртвый час",icon:"fast",color:"#aeefdd",info:"Зажми огонь на 3 с и отпусти. Враги и их снаряды замедлятся на 2 с. Откат 9 с."},ghosts:{name:"Призыв падших",icon:"kill",color:"#9fffd3",info:"Каждая четвёртая жертва возвращается призраком и бросается на врага. При встрече взрывается."},air:{name:"Костяная эскадрилья",icon:"flare",color:"#ffa88c",info:"Выстрел призывает крылатого симбионта. Он сбрасывает семь бомб. Перезарядка 14 с."},sun:{name:"Чёрное солнце",icon:"star",color:"#ffce63",info:"На каждой десятой жертве восходит затмение. Три луча выжигают поле вокруг тебя."}},Un=[["wave","Первый рубеж","Отбей волну","clears",1,"snow"],["hunter","На запах крови","Убей 12 врагов","kills",12,null,"orbit"],["order","Слушаюсь!","Отдай два боевых приказа","orders",2,null,"echo"],["air","На одной волне","Свяжись с двумя живыми постами","posts",2,"signal"],["teeth","Сорвать корону","Уничтожь босса с отрядом или сам","bosses",1,null,"maw"],["field","Без потерь","Выполни полевое задание","missions",1,null,"mirror"],["crew","С плеча товарища","Уничтожь с помощью напарников 35 врагов","team",35,null,"storm"],["triage","Своих не бросаем","Спаси троих раненых","rescues",3,"medic"],["depth","Дальняя разведка","Пройди за один бой 210 м","best",210,null,"spring"],["rush","Без передышки","Собери серию из 25 убийств","combo",25,null,"time"],["breach","Закалка","Отбей 10 волн за бой","longest",10,"ash"],["symbiosis","Семнадцатый глаз","Соедини все 16 форм за бой","forms",16,null,"sun"],["veteran","Укротитель","Уничтожь 12 боссов","bosses",12,"swarm"],["shade","Зов могил","Выполни 12 заданий","missions",12,null,"ghosts"],["fly","Падение Ковчега","Сбей Ковчег","arks",1,null,"air"],["siege","На связи","Победи в операции «Последний эфир»","siege",1,"sailor"],["raid","Путь домой","Победи в операции «По ту сторону»","raid",1,"pilot"],["black","За чертой","Выживи 15 минут в одном бою","seconds",900,"abyss"]].map(([n,e,t,i,r,s,o])=>({id:n,name:e,task:t,stat:i,n:r,skin:s,mutation:o})),ir={body:{name:"Выносливость",icon:"heart",info:"+8 к начальному здоровью",max:5},magnet:{name:"Сбор образцов",icon:"magnet",info:"+0,4 м к сбору биомассы",max:4},force:{name:"Пристрелка",icon:"cross",info:"+5% к базовому урону",max:5},veteran:{name:"Подготовка отряда",icon:"shield",info:"+15% здоровья и +10% урона напарников",max:5},radio:{name:"Радиосвязь",icon:"tower",info:"Приказы готовы на 2 с раньше",max:4},gene:{name:"Генетика",icon:"dna",info:"+1 п. п. к шансу редкой мутации",max:4}},b1=["kills","clears","posts","bosses","team","orders","rescues","missions","arks","siege","raid","runs"],M1=["forms","best","combo","seconds","longest"],xf=n=>Number.isSafeInteger(n)&&n>=0?n:0,vf=(n,e)=>typeof e=="string"?Un.find(t=>t[n]===e):void 0;w1=[5,15,40,90,175],zd=n=>w1[n]||0,vs=n=>Un.filter(e=>n.stats[e.stat]>=e.n);fa=n=>Math.max(0,Dd(n)-Object.values(n.ranks).reduce((e,t)=>e+w1.slice(0,t).reduce((i,r)=>i+r,0),0));fM=(n,e=0)=>Ud(n.tour.ranks.gene,e)});function E1(n,e){return n?(qn[e]||qn.field).palette:{medic:[6654058,4809031,14932919],sapper:[3626349,3687242,2179941],gunner:[10252342,6640439,4867905]}[e]||[6649693,5658688,6055504]}function uM(n){n.box(_s,0,.21,-.369,.49,.38,.156),n.box(11085602,0,.21,-.454,.253,.071,.02),n.box(11085602,0,.21,-.454,.08,.26,.024),n.box(_s,0,.95,.326,.226,.178,.03,0,-.39),n.box(12133146,0,.95,.345,.147,.044,.018,0,-.39),n.box(12133146,0,.95,.347,.047,.162,.021,0,-.39);for(let e of zr)n.rod(_s,[e*.353,.45,.07],[e*.355,.278,.158],.165,.169),n.box(12133146,e*.52,.37,.108,.017,.045,.153,0,.16),n.box(12133146,e*.52,.37,.108,.02,.138,.051,0,.16),n.rod(_s,[e*.267,.06,-.307],[e*.267,.368,-.307],.051,.052,9)}function C1(n,e,t){if(e==="medic"&&uM(n),e==="gunner"||e==="ash"){for(let i of zr)n.box(ua,i*.334,.5,.045,.272,.122,.438,.17*i,.119,-i*.341),n.box(e==="ash"?12530722:ys,i*.391,.543,.039,.062,.081,.462,.17*i,.119,-i*.341),n.box(e==="ash"?3156523:4868409,.275*i,.21,-.24,.192,.386,.286);for(let i=-4;i<=4;i++)n.rod(ys,[.065*i,.246+i*.049,.254],[.065*i-.053,.333+i*.049,.266],.029,.028,5),n.rod(_s,[.065*i-.053,.333+i*.049,.266],[.065*i-.075,.37+i*.049,.27],.026,.008,5);if(e==="ash"){n.lathe(2303537,[[.855,.331,.333,.05],[1.013,.296,.289,.06],[1.135,.165,.196,.071],[1.16,0]],8);for(let i of zr)n.box(4277068,i*.238,.838,.257,.095,.376,.213,i*.31,.06,i*.056),n.box(12075812,i*.236,.838,.358,.064,.264,.04,i*.32,.06,i*.056);n.box(2369844,0,.925,.387,.475,.091,.111,0,-.13);for(let i=-2;i<=2;i++)n.box(ke(15748632,1.8),i*.063,.91,.448,.026,.07,.017);n.box(ua,0,.269,-.322,.546,.492,.17);for(let i=0;i<4;i++)n.box(i===1?13254689:4736849,0,.146+i*.086,-.431,.438,.052,.084,.01,-.123)}}if(e==="sapper"||e==="signal"){for(let i of zr)n.rod(ua,[i*.209,.804,.077],[i*.314,.804,.077],.142,.144,9),n.rod(e==="signal"?ys:6401502,[i*.314,.804,.077],[i*.336,.804,.077],.083,.081,9);if(e==="signal"){n.box(2503740,0,.232,-.339,.62,.62,.279),n.box(5533808,0,.313,-.486,.538,.221,.038);for(let i=0;i<5;i++)n.box(1516334,-.111,.25+.03*i,-.511,.24,.017,.019);n.rod(ua,[.247,.51,-.329],[.36,1.44,-.394],.024,.011),n.oval(15252322,.36,1.44,-.394,.028,.04,.028);for(let i=0;i<3;i++)n.rod(i===1?6634279:ys,[-.33,.105,-.381-i*.047],[-.33,.105,-.428-i*.047],i===1?.129:.171)}else{for(let i=-1;i<=1;i++)n.rod(2372665,[i*.206,.066,-.342],[i*.206,.462,-.342],.094,.099),n.rod(ys,[i*.206,.35,-.342],[i*.206,.415,-.342],.104,.104);n.box(ys,0,.938,.343,.369,.054,.023,0,-.52)}}if(t){if(e==="sailor"){n.lathe(1319735,[[.869,.286,.316,.073],[1.016,.319,.331,.073],[1.053,.345,.351,.073],[1.129,.301,.32,.073],[1.135,0]],14),n.lathe(16771773,[[.99,.328,.341,.072],[1.059,.362,.361,.073],[1.142,.312,.324,.072],[1.152,0]],14);for(let i of zr)n.box(2565943,.101*i,.73,-.245,.092,.611,.026,0,.328,.22*i),n.box(2445449,i*.209,.391,.193,.14,.319,.061,.241*i,.14,i*.46),n.box(16112818,i*.234,.421,.236,.035,.312,.019,.241*i,.14,i*.46);for(let i=0;i<6;i++)n.box(i%2?3168403:_s,0,.214+i*.051,.261,.257,.053,.054,0,.04)}if(e==="pilot"){for(let i=0;i<11;i++){let r=me*i/11;n.oval(14925442,Math.cos(r)*.338,.51,Math.sin(r)*.267+.058,.127,.104,.126,0,0,0,0)}for(let i of zr)n.rod(4532518,[i*.233,.811,.042],[i*.338,.811,.042],.16,.151,9),n.rod(ua,[i*.338,.811,.042],[i*.356,.811,.042],.105,.103,9),n.oval(ys,i*.117,1.005,.269,.144,.113,.069,.294*i,-.239),n.oval(2908534,i*.127,1.011,.304,.112,.091,.061,.294*i,-.253),n.oval(13238260,i*.127,1.049,.36,.059,.021,.011,.294*i,-.23),n.box(12622947,i*.224,.224,.188,.094,.458,.077,.51*i,.177,-i*.18)}if(e==="snow"){n.oval(14541265,0,.827,-.012,.347,.363,.314);for(let i=0;i<13;i++){let r=-2.03+i*.339;n.oval(i%3===0?12106921:_s,.292*Math.sin(r),.842+.289*Math.cos(r),.194,.117,.116,.13,0,0,0,0)}n.rod(6320516,[-.452,.587,-.269],[.452,.587,-.269],.122,.12,9);for(let i of zr)n.face([i*.24,.57,-.112],[i*.52,.354,.127],[i*.477,-.354,-.393],[i*.097,-.447,-.502],i>0?14937055:13226956,!0),n.tri([i*.424,.107,-.21],[i*.468,-.327,-.402],[i*.258,-.218,-.399],9280932,!0),n.box(11058368,.13*i,.191,-.387,.202,.229,.071)}if(e==="swarm")for(let i of zr){n.horn(15194276,[[i*.16,.966,.113,.123],[i*.381,1.117,.09,.087],[i*.487,1.004,.28,.048],[i*.421,.948,.405,0]]);for(let r=0;r<3;r++)n.oval(r%2?4529460:7876675,i*.323,.47-r*.097,-.105*r,.223,.129,.266,0,-.48,-i*.434,0),n.horn(_s,[[i*.348,.492-r*.136,-.249,.083],[i*.53,.68-r*.14,-.495,.043],[i*.61,.722-r*.146,-.74,0]]);n.oval(4661554,.172*i,.254,-.371,.21,.37,.164,0,.381,-i*.218);for(let r=0;r<3;r++)n.oval(ke(12186152,1.3),.18*i,.413-.146*r,-.46-r*.028,.039,.048,.041,0,0,0,0)}if(e==="abyss"){for(let i=0;i<18;i++){let r=i*Math.PI/9,s=.523*Math.cos(r),o=.523*Math.sin(r);n.rod(ke(i%3?16759894:16149177,1.33),[s,.821+o,-.341],[.523*Math.cos(r+.329),.821+.523*Math.sin(r+.329),-.341],.027,.022,5),i%2===0&&n.rod(ys,[s,.821+o,-.341],[s*1.25,.821+o*1.25,-.341],.045,.002,4)}for(let i of zr)for(let r=0;r<3;r++){let s=.43-.087*r;n.horn(r===0?13403720:4534107,[[i*.27,s,-.158,.117],[i*(.608-.05*r),s+.083,-.225,.07],[i*(.764-.06*r),s+.213,-.339,0]],4)}n.oval(ke(15487688,1.42),0,.985,.321,.084,.137,.057,0,-.26),n.oval(ua,0,.983,.371,.026,.093,.031,0,-.26)}}}var zr,ua,ys,_s,R1=qe(()=>{xt();Dn();Hi();zr=[-1,1],ua=3224634,ys=12945993,_s=15129276});function ga(n,e=n?"field":"base"){let[t,i,r,s,o]=E1(n,e),a=n&&e!=="field"?s:14033433,l=new ce(32),c=new ce,h=new ce,f=new ce;l.lathe(t,[[-.2,0],[-.18,.324,.207],[-.03,.275,.171],[.275,.37,.226,.018],[.46,.342,.205,.047],[.55,.21,.17,.049],[.55,0]],10),l.lathe(da,[[-.03,.315,.206],[.062,.318,.206]],10),l.box(pa,0,.016,.205,.121,.084,.022),l.star(16767600,0,.016,.22,.032),l.box(4931880,0,.27,.23,.026,.37,.019,0,.096);for(let u=0;u<3;u++)l.oval(pa,0,.15+.092*u,.248,.018,.018,.012,0,0,0,0);for(let u of ma){l.box(da,u*.22,.326,.186,.076,.53,.041,u*.22,.058,-u*.094),l.box(pa,u*.22,.4,.212,.085,.072,.025),l.box(da,u*.22,.4,.226,.055,.04,.013);for(let x=0;x<2;x++){let m=.148+x*.12,p=.192-x*.072;l.box(5847841,u*m,.023,p,.123,.173,.098,.41*u),l.box(8934706,u*m,.061,p+.022,.135,.086,.108,.41*u,.09),l.oval(pa,u*(m+.029),.042,p+.075,.014,.015,.011,0,0,0,0)}l.oval(t,u*.336,.366,.073,.156,.187,.158,0,0,0,n?1:0);let d=[u*.36,.12,u===1?.32:.136];l.rod(t,[u*.342,.383,.03],d,.15,.129);let g=u===1?[-.137,.289,.86]:[-.24,.295,.42];l.rod(t,d,g,.128,.092),l.oval(10977617,...g,.095,.1,.118,0,0,0,0),l.box(6904626,u*.32,.503,.046,.114,.044,.213,0,0,-u*.225),l.box(a,u*.32,.516,.108,.107,.039,.057,0,0,-u*.225)}l.box(6443318,0,.23,-.229,.485,.442,.237),l.box(8548163,0,.284,-.318,.485,.25,.093,0,.064),l.box(5587237,0,.394,-.22,.498,.086,.201),l.rod(n?13014085:9733724,[-.335,.465,-.212],[.335,.465,-.212],.113,.113,10);for(let u of ma)l.rod(da,[u*.15,.465,-.212],[u*.195,.465,-.212],.12,.12,10),l.rod(8675370,[u*.33,.465,-.212],[u*.342,.465,-.212],.078,.081),l.box(da,u*.167,.236,-.365,.048,.398,.022),l.box(pa,u*.167,.191,-.383,.065,.086,.015);if(l.rod(n?s:5067062,[0,.49,.04],[0,.639,.056],.256,.214,10),l.oval(n?a:5989446,0,.58,.031,.293,.094,.282,0,.075,.076),l.oval(n?3748657:12223315,0,.766,.091,.23,.258,.225,0,0,0,n?1:0),n){l.oval(3157552,0,.722,.253,.194,.18,.126);for(let u of ma){let d=[u*.092,.801,.267],g=[u*.114,.816,.361];l.rod(2104085,d,g,.095,.1,9),l.rod(pa,g,[u*.117,.817,.376],.094,.094,9),l.rod(ke(o,1.55),[u*.116,.817,.376],[u*.12,.818,.392],.073,.074,9),l.oval(16774851,u*.109,.853,.392,.013,.024,.012,0,0,.3,0)}l.rod(I1,[0,.733,.28],[0,.655,.492],.076,.102,10),l.rod(7827817,[0,.667,.467],[0,.657,.486],.112,.112,10),l.rod(Nd,[0,.661,.492],[0,.653,.514],.091,.094,10),l.rod(5523777,[0,.653,.514],[0,.652,.519],.056,.055,10)}else if(l.box(5321766,0,.755,.269,.205,.05,.038),l.oval(13668965,0,.71,.29,.05,.052,.043,0,0,0,0),e==="medic"){for(let u of ma)l.oval(6370597,u*.169,.716,.075,.082,.154,.164,.23*u,0,0,0),l.oval(3680289,u*.075,.767,.301,.021,.026,.013,0,0,0,0);for(let u=0;u<6;u++)l.oval(7092512,.177+.034*(u%2),.774-.058*u,-.092-.052*u,.073,.084,.098,0,.74,.13,0);l.box(11157544,0,.659,.282,.078,.018,.018)}else l.box(da,0,.645,.271,.115,.027,.034);l.lathe(r,[[.828,0],[.832,.283,.303,.076],[.905,.261,.27,.073],[1.037,.211,.214,.067],[1.106,.112,.114,.067],[1.12,0]],n?14:10),l.lathe(3685417,[[.809,.283,.306,.081],[.842,.293,.31,.083],[.854,.265,.283,.079]],12),l.star(15935766,0,.93,.35,.087,0,-.27);for(let u of ma)l.oval(3814947,u*.255,.9,.073,.018,.019,.019,0,0,0,0);return C1(l,e,n),c.rod(i,[0,0,0],[0,-.432,.02],.151,.14,8),c.oval(i,0,-.27,.019,.165,.226,.193,0,0,0,0),c.rod(6246702,[0,-.38,.017],[0,-.456,.027],.141,.119,7),h.rod(Nd,[0,0,0],[0,-.406,-.014],.124,.091),h.rod(4339242,[0,-.058,0],[0,-.125,0],.14,.13),h.box(I1,0,-.382,.062,.22,.143,.34,0,.066),h.box(1512985,0,-.455,.059,.235,.055,.368),h.oval(Nd,0,-.368,.162,.119,.074,.111,0,0,0,0),f.face([-.119,.018,0],[.09,.045,0],[.078,.02,-.294],[-.059,-.028,-.271],s||16722967,!0),f.tri([-.119,.018,0],[-.059,-.028,-.271],[-.154,.043,-.32],a,!0),{body:l.build(.29),thigh:c.build(.18),shin:h.build(.23),scarf:f.build()}}function Vi(n,e,t,i,r,s=!1,o=!1){let a=s?e.hero:e.soldier,l=s?t.skin:t.role;if(l&&l!=="field"){let v=(s?"hero-":"unit-")+l;a=e[v]??(e[v]=ga(s,l))}let c=t.h>.04,h=o?0:t.motion||0,f=t.walk||0,u=Math.sin(f)*h,d=(t.recoil||0)*7,g=o?0:.03*Math.abs(Math.sin(f))*h+Math.sin(4*i+t.id)*.006,x=Oe(r,0,.951+g,0),m=Oe(x,0,0,0,.044*u,.061+.039*h-d*.055+(t.pitch||0)*.76,-.03*u);n(a.body,m);let p=o?0:Xn(t.a,t.dir??t.a),_=1;Math.abs(p)>Math.PI/2&&(p-=Math.PI*Math.sign(p),_=-1);for(let v of ma){let T=_*v*u,y=Oe(x,0,-.039,0,p),w=Oe(y,v*.157,0,0,0,o?v*.13:c?-.58+v*.52:-.17+T*.66,v*.087),E=Oe(w,0,-.43,.02,0,o?.07:c?.86:.19+Math.max(0,Math.cos(f)*v)*h*1.05,-v*.065);n(a.thigh,w),n(a.shin,E)}let M=Oe(m,-.225,.363,.402-d*.06,0,-.039-d*.065+(t.pitch||0)*.24,.02,s?1:.94);if(la(n,e.guns[s?t.form:t.role==="gunner"?"dp":"ally"],M,d*(t.form==="bite"?.41:.126)+.07*Math.sin(i*4)+(t.biting||0)*2.39,i,s?e.grafts:null),s){let v=.118,T=.595,y=-.192;for(let w=0;w<6;w++){let E=i*5.71-w*.992,b=.27+.174*Math.sin(i*1.7)+.245*Math.sin(E*.751)-.13*h,S=(w===0?.246:-.246+.11*h)+.26*Math.cos(E),R=.293*Math.sin(S),P=.269*Math.cos(S),k=Oe(m,v,T,y,b,S,.413+.376*Math.sin(E),1.57-.095*w,1,1.085);n(a.scarf,k),v-=P*Math.sin(b),T+=R,y-=P*Math.cos(b)}}}var ma,da,I1,Nd,pa,xa=qe(()=>{Dn();ca();xt();R1();ma=[-1,1],da=5781797,I1=2828066,Nd=2368297,pa=12682816});function pM(n,e,t,i){let r=si((Math.imul(n,19349663)^Math.imul(e,83492791)^727301)>>>0),s=(n-.5)*vt,o=e*vt,a=s+vt,l=o+vt,c=(v,T)=>v+r()*(T-v),h=new Map,f=[],u=[],d=[],g=(v,T)=>{let y=Math.floor((v-s)*.2)*100+Math.floor((T-o)*.2);return h.has(y)||h.set(y,new ce(22,.064)),h.get(y)},x=(v,T)=>v>=s&&v<a&&T>=o&&T<l,m=(v,T,y,w,E)=>u.push([v,T,y,w,E]),p=(v,T,y=0,w=1,E=0,b=0,S=0)=>be(v,Se(v,T)+S,T,y,E,b,w);function _(v,T,y,...w){let E=p(T,y,...w);return g(T,y).add(t[v],E),E}let M=An(Gt(o+vt/2));for(let v of M.obstacles){let{kind:T,x:y,z:w,yaw:E,r:b}=v;if(x(y,w)){if(T==="wreck")_(T,y,w,E,.99,c(-.086,.087),c(-.136,.124),-.218),f.push({x:y-Math.sin(E),z:w-Math.cos(E),h:1.39,r:1.14}),f.push({x:y+.36,z:w+.125,h:1.9,r:.61});else{if(_(T,y,w,E),T==="bunker"&&y<0&&w>-40&&_("flag",y+.31,w-.85,-.26,.846,0,0,2.24),(T==="stove"||T==="spine")&&f.push({x:y+.33,z:w+.61,h:T==="stove"?.24:.99,r:T==="stove"?.717:.553}),T==="wagon"&&y<0&&y>-18&&f.push({x:y+.723,z:w-.4,h:2.6,r:1.16}),T==="truck")for(let S of[-1,1]){let R=new Il(S*.816,1.35,2.284).applyMatrix4(p(y,w,E));d.push({x:R.x,z:R.z,y:R.y,a:E,r:1.54,beam:!0})}if(T==="nest"||T==="spire"){let S=T==="spire",R=new Il(0,S?1.91:2.02,S?.86:0).applyMatrix4(p(y,w,E));d.push({x:R.x,z:R.z,y:R.y,a:E,r:S?1.87:2.74,kind:T})}T==="tower"&&(_("flag",y+.91,w-.88,-.211,1.13,0,0,5.96),d.push({x:y+.3,z:w-.26,y:5.18,a:Math.PI+(y<0?.281:-.281),r:2.89,beam:!0}))}m(y,w,E,T==="sacks"?.58:b*1.15,b*1.33);for(let S=0;S<(b>1.5?14:3);S++){let R=c(0,me),P=b*c(1,1.61),k=y+Math.sin(R)*P,O=w+Math.cos(R)*P;g(k,O).box(T==="wall"?8803130:S%2?5524296:3882562,k,Se(k,O)+.047,O,c(.08,.42),c(.09,.26),c(.09,.282),R,c(-.42,.33),c(-.21,.56))}}}for(let[v,T,y,w]of M.extras)x(T,y)&&(_(v,T,y,w,v==="engine"?.75:v==="crate"?.858:1),m(T,y,w,.841,.79),v==="engine"&&r()<.38&&f.push({x:T,z:y,h:.42,r:.43}));for(let[v,T,y]of M.fallen){if(!x(v,T))continue;let w=p(v,T,y,1,Math.PI*.508,c(-.29,.25),.198),E=g(v,T);Vi((S,R)=>E.add(S,R,null,.689),i,{kind:"soldier",dir:y,a:y,h:0,motion:0,walk:2,id:1},0,w,!1,!0),E.add(i.guns.ally.core,p(v-.695,T-.281,y+.91,1,0,1.57,.114),null,.86),m(v+.9*Math.sin(y),T+.9*Math.cos(y),y,.679,1.52);let b=5383467;for(let S=0;S<6;S++){let R=v+Math.sin(y)*.915+c(-.47,.47),P=T+Math.cos(y)*.915+c(-.37,.34);E.oval(b,R,Se(R,P)+.019,P,c(.057,.372),.029,c(.049,.372),y,0,0,0)}}for(let{x:v,z:T,dx:y,dz:w,len:E,yaw:b}of M.segments){let S=Math.ceil(E/.684),R=E/S;for(let P=0;P<S;P++){let k=v+y*(P+.5)*R,O=T+w*(P+.5)*R;if(!x(k,O))continue;let G=Se(k,O),V=g(k,O);r()<.93&&V.box(K0(yf,c(.7,1.18)),k,G+.058,O,c(1.12,1.57),.103,R*.951,b+c(-.04,.04),c(-.056,.056));for(let U of[-1,1]){let z=k+U*w*.883,$=O-U*y*.883;if(!(er(z,$)<.673)&&(P%4===1&&V.rod(3419690,[z-U*w*.074,G-.04,$+U*y*.074],[z,G+1.317,$],.096,.076,5),V.box(5258034,z,G+.539,$,.125,1.021,R+.05,b,0,c(-.082,.071)),P%2===0))for(let J=0;J<2;J++){let ie=z+U*w*.143+y*R*.42,xe=$-U*y*.143+w*R*.42;V.box(J?8873036:6901822,ie,G+.668+J*.256,xe,.232,.22,R*1.98,b,c(-.056,.061)),J&&M.i<3&&r()<.57&&V.box(11844272,ie,G+1.056,xe,.253,.079,R*1.418,b)}}}}for(let v of M.lines){let T;for(let[y,w]of v){let E=p(y,w,.312,.955,.059*Math.sin(y),.165*Math.cos(w));if(x(y,w)&&g(y,w).add(t.pole,E),T)for(let b of[-1,1]){let S=new Il(.652*b,3.493,0).applyMatrix4(T),R=new Il(.652*b,3.493,0).applyMatrix4(E),P=S;for(let k=1;k<=7;k++){let O=S.clone().lerp(R,k/7);O.y-=.816*Math.sin(k*Math.PI/7),x(P.x,P.z)&&g(P.x,P.z).rod(Fd,P.toArray(),O.toArray(),.018,.018,3,!0),P=O}}T=E}}if(M.i===1){let v=Math.atan2(1,.32);for(let T=-61;T<=61;T++){let y=T*.689,w=Tn(y);if(!x(y,w))continue;let E=g(y,w);(Math.abs(y)<3.3||r()<.92)&&E.box(yf,y,.127,w,2.48,.111,.277,v+c(-.041,.041));for(let b of[-1,1]){let S=y+b*.247,R=w-b*.769;E.box(Fd,S,.19,R,.136,.116,.748,v),E.box(k1,S,.263,R,.144,.044,.741,v)}Math.abs(y)<2.47&&E.box(9470571,y,.233,w,1.456,.091,.646,v)}}if(M.i===-1){x(0,46.28)&&_("barrier",0,46.28,0);for(let v=-10;v<=10;v++)if(Math.abs(v)>1){let T=v*3,y=46.5;if(!x(T,y))continue;let w=g(T,y);for(let E=0;E<6;E++)w.box(E%2?5066055:5789515,T-1.254+E*.5,1,y,.478,2.12+c(-.046,.17),.136);for(let E of[.427,1.722])w.box(yf,T,E,y-.089,3,.149,.155);w.box(D1,T,2.139,y,3,.113,.245),v%3===0&&_("hedgehog",T,44.58,.27)}for(let v of[-15,-9,1,6,11,23])x(v,53)&&_(v===6?"tent":"truck",v,53,3.079+v%2*.18)}for(let v=0;v<48;v++){let T=o+v*vt/48,y=Ir(T),w=Math.atan((Ir(T+.1)-Ir(T-.1))/.2);if(!(T>46||T<-141))for(let E of[-1,1]){let b=y+E*.97;!x(b,T)||er(b,T)<1.35||r()<(T<0?Math.min(.94,.245-T*.0061):.147)||g(b,T).box(4540753,b,Se(b,T)+.019,T,c(.31,.468),.033,.114,w+c(-.07,.08))}}for(let[v,T,y]of M.craters){if(!x(v,T))continue;let w=g(v,T);for(let b=0;b<18;b++){let S=me*b/18,R=y*c(.791,1.101),P=v+R*Math.sin(S),k=T+R*Math.cos(S);w.oval(b%3===0?4539722:5788242,P,Se(P,k)+.023,k,y*c(.054,.197),y*c(.03,.081),y*c(.064,.141),S,0,0,0)}let E=Se(v,T)+.077;w.rod(M.i>3?3675681:4478051,[v,E-.16,T],[v,E,T],y*.354,y*.43,11),w.rod(M.i>3?dM:7439756,[v+.04,E,T-.081],[v+.04,E+.017,T-.081],y*.317,y*.315,11)}return{groups:h,cell:g,shadows:u,fires:f,beacons:d,rng:r,rnd:c,band:M,place:_,mark:m,here:x,loX:s,loZ:o,hiX:a,hiZ:l}}function mM(n){let{band:e,rng:t,rnd:i,cell:r,loX:s,loZ:o,hiX:a,hiZ:l,place:c,mark:h,here:f}=n,u=Math.abs(s+vt/2)<=35;for(let g of[-1,1]){let x=g*(30.5+.79);if(x>=s&&x<a)for(let m=0;m<8;m++){let p=o+m*vt/8;if(p>45.4+1)continue;let _=Se(x,p),M=r(x,p);M.rod(yf,[x,_-.288,p],[x+.068,_+1.571,p],.106,.077,5),m%2===0&&M.box(12859432,x+.049,_+1.211,p,.148,.177,.393,.182,.136);for(let v of[.539,1.103])M.rod(Fd,[x,_+v,p],[x,Se(x,p+vt/8)+v,p+vt/8],.033,.033,4);for(let v=0;v<3;v++)M.rod(k1,[x,_+.832,p+v*.831],[x,_+1.25,p+v*.831+.222],.039,0,4)}}let d=e.i===2||e.zone==="grove";for(let g=0;g<(d?29:u?14:8);g++){let x=i(s,a),m=i(o,l);if(Math.abs(x)<(d?3.48:12.54)||!pn(x,m,1.2)||er(x,m)<1.67||Math.abs(x)<23&&!d&&t()<.62)continue;let p=e.i<=0?"pine":e.zone==="grove"||e.i<=2&&t()<.32?"birch":e.i>3&&t()<.42?"spine":t()<.5?"stub":"tree",_=d&&Math.abs(x)<25?i(.36,.71):i(.697,1.31);c(p,x,m,i(0,me),_,i(-.168,.177),i(-.16,.17)),h(x,m,0,.522,.918)}for(let g=0;g<(u?138:33);g++){let x=i(s,a),m=i(o,l),p=Se(x,m),_=r(x,m),M=t();if(!(er(x,m)<1.43||g%3!==1&&Math.abs(x-Ir(m))<1.64))if(M<.19){let v=e.i>3?6890291:t()>.5?7168074:9273713;for(let T=0;T<5;T++){let y=x+i(-.218,.248),w=m+i(-.187,.176);_.tri([y-.055,p-.033,w],[y+.041,p-.039,w+.054],[y-i(.042,.233),p+i(.167,.489),w+.078],v,!0)}}else if(M<.84){let v=i(.047,.176),T=i(.76,1.87),y=e.i<=2&&g%3===0?D1:g%3?5065808:7692372,w=[x+v*T,p+.002,m+v*.381],E=[x-v*T*.61,p-.018,m+v],b=[x-v*T,p-.022,m-v*.51],S=[x+v*T*.577,p-.029,m-v],R=[x,p+.84*v,m];_.tri(w,R,E,y),_.tri(E,R,b,y),_.tri(b,R,S,y),_.tri(S,R,w,y)}else M<.97?_.box(g%2?7755065:4471092,x,p+.046,m,i(.082,.238),.096,i(.223,1.114),t()*me,i(-.154,.169),t()*.42):_.oval(5655883,x,p,m,.284,.222,.251,t()*me,0,0,0)}if(e.i>2){let g=e.i>3,x=e.zone==="grove"||e.zone==="gate";for(let m=0;m<(g?8:3);m++){let p=i(s,a),_=i(o,l),M=i(0,me);if(!pn(p,_,1))continue;let v=r(p,_);for(let T=0;T<11;T++){M+=i(-.768,.696);let y=p+Math.sin(M)*.628,w=_+Math.cos(M)*.628;if(!f(y,w))break;let E=(g?.132:.069)*(1-T*.066),b=Se(p,_)+.023,S=Se(y,w)+.024;v.rod(2757664,[p,b,_],[y,S,w],E*1.832,E*1.612,4),v.rod(x?m%3===0?11402239:371651:m%3===0?16756020:16724755,[p,b+E*1.469,_],[y,S+E*1.46,w],E*.73,E*.616,4),p=y,_=w}}}}function Od(){return{...n1(),...c1()}}function Bd(n,e,t,i){let r=X0(n,e),s=pM(n,e,t,i);mM(s);let{fires:o,shadows:a,beacons:l}=s;return{floor:r,fires:o,shadows:a,beacons:l,sector:$0(s.groups)}}function z1(n,e,t){let i=null,r=H0(t),s=ea(new Sr({vertexColors:!0,side:Zt}),t),o=new gi({vertexColors:!0,side:Zt}),a=new Map,l=[],c=[],h=[],f=[],u=new Il(999,999,999),d=new dn,g="",x="",m=0,p=[],_=0,M=0;function v(w,E){let b=Hp(w,E);b?M++:b=Bd(w,E,i??(i=Od()),e);let S=q0(w,E,b.floor,r);n.add(S);let{fires:R,shadows:P,beacons:k}=b,O=Y0(n,b.sector,s,o);a.set(w+"_"+E,{x:w,z:E,floor:S,fires:R,shadows:P,beacons:k,parts:O}),_++}function T(){for(let w of[f,l,c,h])w.length=0;for(let w of a.values())f.push(...w.parts),l.push(...w.fires),c.push(...w.shadows),h.push(...w.beacons)}function y(w){let{cx:E,cz:b,radiusX:S,radiusZ:R,camera:P,frustum:k,level:O}=w,G=P1(E-S*1.35-11),V=P1(E+S*1.35+11),U=L1(b-R*1.45-12),z=Math.min(3,L1(b+R+12)),$=G+"_"+V+"_"+U+"_"+z,J=!1;if(g!==$){g=$,p=[];for(let[xe,Ie]of a)if(Ie.x<G||Ie.x>V||Ie.z<U||Ie.z>z){Ie.floor.geometry.dispose(),n.remove(Ie.floor);for(let rt of Ie.parts)rt.dispose();a.delete(xe),J=!0}for(let xe=G;xe<=V;xe++)for(let Ie=U;Ie<=z;Ie++)a.has(xe+"_"+Ie)||p.push([xe,Ie]);let ie=([xe,Ie])=>Et(xe*vt-E,(Ie+.5)*vt-b);p.sort((xe,Ie)=>ie(xe)-ie(Ie)),nu(p)}if(p.length){let ie=0;for(let xe=0;xe<p.length;){let[Ie,rt]=p[xe];d.min.set((Ie-.5)*vt-3,-1.6,rt*vt-3),d.max.set((Ie+.5)*vt+3,6.72,(rt+1)*vt+3),k.intersectsBox(d)||ie<1&&(!Vp()||Bp(Ie,rt))?(v(Ie,rt),p.splice(xe,1),J=!0,ie++):xe++}}if(J&&T(),!(!J&&u.distanceToSquared(P.position)<1.98&&x===O&&m===P.aspect)){u.copy(P.position),x=O,m=P.aspect;for(let ie of a.values())ie.floor.cover(k);for(let ie of f)ie.update(P.position,k,O==="eco")}}return{update:y,groups3D:{parts:f},fires:l,shadows:c,beacons:h,tiles:a,ground:r,scenery:s,get created(){return _},get async(){return M}}}var yf,k1,Fd,D1,Il,P1,L1,dM,Hd=qe(()=>{Qi();Z0();iu();Dn();i1();h1();xa();xt();Jt();cf();yf=8414032,k1=4277329,Fd=2302769,D1=14344667,Il=F,P1=n=>Math.floor(n/vt+.5),L1=n=>Math.floor(n/vt),dM=ke(16741136,1.54)});function oe(n,e=""){return'<svg class="icon '+e+'" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.95" stroke-linejoin="miter" stroke-linecap="square">'+gM[n]+"</svg>"}function U1(){return`<svg viewBox="-3 -4 491 259" class="wordmark" role="img" aria-label="Это конец?">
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
  </svg>`}function N1(){let n=document.createElement("canvas");n.width=620,n.height=450;let e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,620,450),e.globalCompositeOperation="destination-out";let t=1243,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296;for(let r=0;r<18240;r++){let s=i()*620,o=i()*450,a=i();e.globalAlpha=.14+.78*i(),e.fillRect(s,o,.37+i()*(a>.992?7.6:1.83),.27+i()*(a>.98?3.98:1.72)),a>.99&&(e.beginPath(),e.moveTo(s,o),e.lineTo(s+i()*23,o-i()*7),e.lineWidth=.36+i()*.57,e.stroke())}document.documentElement.style.setProperty("--distress","url("+n.toDataURL()+")")}var gM,so=qe(()=>{gM={lock:'<path d="M5 10h14v11H5zM8 10V7a4 4 0 018 0v3M12 14v3"/>',add:'<path d="M4 12H20M12 4V20"/>',team:'<path d="M10 3h4v3l4 4h-12l4-4ZM8 11q0 6 4 6t4-6M4 22q2-5 8-5t8 5M1 17l3-2-2-6h3M23 17l-3-2 2-6h-3"/>',map:'<path d="M2 5l6-2 8 2 6-2v16l-6 2-8-2-6 2ZM8 3v16m8-14v16M3 15l4-5 5 3 7-5"/>',tower:'<circle cx="12" cy="9" r="2"/><path d="M8 21l4-10 4 10M10 18h4M8 5a6 6 0 000 8m8 0a6 6 0 000-8M5 2a10 10 0 000 14m14 0a10 10 0 000-14"/>',north:'<path stroke-width="2.6" d="M4 15l8-8 8 8M4 21l8-8 8 8"/>',ground:'<path d="M2 19h20L17 8l-4 6L9 4 2 19Zm1-9h2m15-6v2"/>',flare:'<path d="M4 17l5-7L20 2l2 1-5 11-7 5-6-2zM8 19l-4 4M4 15l-2 2m10 3-2 2M9 10l8 4"/>',play:'<path d="M5 2l16 10L5 22z" fill="currentColor" stroke="none"/>',pause:'<path d="M7.5 4v16m9-16v16" stroke-width="5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM15 8a6 6 0 010 8m3-11a10 10 0 010 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6l-6 6"/>',expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',shrink:'<path d="M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5"/>',gear:'<path d="M10 2h4l.8 2.6 1.8.9 2.5-.6 2 3.4-1.6 2V13l1.6 2.2-2 3.5-2.7-.6-1.7 1-.7 2.9h-4l-.9-2.9-1.8-1-2.5.6-2-3.5 1.7-2.2v-2.3L2.8 8.4l2-3.5 2.6.7 1.9-1z"/><circle cx="12" cy="12" r="3.5"/>',book:'<path d="M12 6C9 4 6 4 2 4v14c4 0 7 .1 10 2 3-1.9 6-2 10-2V4c-4 0-7 0-10 2v14M6 9l2 .5M6 13l2 .5M16 9.5l2-.5M16 13.5l2-.5"/>',dossier:'<path d="M4 4h16v17H4zM8 4V2m8 2V2M8 17h8M12 7l1.1 2.3 2.7.4-1.9 1.8.5 2.5-2.4-1.2L9.6 14l.5-2.5-1.9-1.8 2.7-.4z"/>',close:'<path d="M5 5l14 14M5 19L19 5"/>',prev:'<path d="M15 4l-8 8 8 8"/>',next:'<path d="M9 4l8 8-8 8"/>',back:'<path d="M21 12H3m8-8l-8 8 8 8"/>',restart:'<path d="M4 9a9 9 0 1 1 1 9M4 3v6h6"/>',star:'<path fill="currentColor" stroke="none" d="M12 0l3.2 8.2L24 9l-6.7 5.6L19.4 23 12 18.3 4.6 23l2.1-8.4L0 9l8.8-.8Z"/>',medal:'<path d="M4 3h16l-2 6-6 3-6-3zM8 3l1 5m7-5l-1 5"/><circle cx="12" cy="16.5" r="5"/><path d="M12 15v3"/>',cross:'<circle cx="12" cy="12" r="7.5"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/><circle cx="12" cy="12" r="1"/>',kill:'<path d="M7 18l-4-2V8l3-4 6-2 6 2 3 4v8l-4 2v3H7zM10 19v2m4-2v2M7 10l3 1v2H7zM17 10l-3 1v2h3z"/>',jump:'<path d="M4 12l8-8 8 8m-8-7v13M4 21h16" stroke-width="2.7"/>',move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6l3 3-3 3"/>',bolt:'<path d="M14 2L4 14h7l-1 8 10-12h-7z"/>',fast:'<path d="M3 18l6-6-6-6m7 12l6-6-6-6m8 12l5-6-5-6" stroke-width="3"/>',eye:'<path d="M1 12Q12-3 23 12 12 27 1 12Z"/><circle cx="12" cy="12" r="4"/><path d="M12 10v4"/>',shield:'<path d="M4 5l8-3 8 3v6q0 6-8 11-8-5-8-11zM12 6v11"/>',heart:'<path d="M12 21L3 12C-2 5 7-1 12 6c5-7 14-1 9 6z"/><path d="M8 11h8m-4-4v8"/>',magnet:'<path d="M4 14V3h5v11a3 3 0 006 0V3h5v11a8 8 0 01-16 0zM4 8h5m6 0h5"/>',step:'<path d="M7 4l9 2-2 8 7 4v3H3v-3l2-4 2-1 1-5M3 8h3M1 12h4"/>',drop:'<path d="M12 2C9 7 5 11 5 15a7 7 0 0014 0c0-4-4-8-7-13zM9 15l2 3"/>',burst:'<path d="M9 9L12 1l3 8 7-4-4 8 5 3-8 1-3 6-3-6-8-1 5-4-4-7z"/>',health:'<path stroke="none" fill="currentColor" d="M8 2h8v6h6v8h-6v6H8v-6H2V8h6z"/>',bio:'<path d="M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10"/>',dna:'<path d="M6 2c0 11 12 9 12 20M18 2C18 13 6 11 6 22M7 5h10M9 9h6M7 19h10M9 15h6"/>',gun:'<path d="M1 10h3V8h11l1-2h2v2h5v3h-8l2 5-3 1-2-6H9l-1 7H5l1-7-5 3z" fill="currentColor" stroke-width="1.2"/>',rotate:'<path d="M4 11c-5 4 2 8 8 8s13-4 8-8M3 16l1-5 5 1m0-6l3-3 3 3M12 4v10"/>',exit:'<path d="M10 4H4v16h6m-1-8h12m-5-5l5 5-5 5"/>',save:'<path d="M3 3h14l4 4v14H3zM7 3v6h9V3M8 21v-8h8v8"/>',aim:'<circle cx="12" cy="12" r="7"/><path d="M12 0v7m0 10v7M0 12h7m10 0h7"/>'}});function F1(n){let e=n.s,t=e.ops;if(e.range||e.time<(t.nextArk??300)||e.foes.length>=42||e.foes.some(r=>Ve(r.kind)&&!r.dead))return;e.phase==="rest"&&n.nextWave(e.wave+1);let i=n.spawn("ark");e.total++,t.nextArk=(Math.floor(e.time/300)+1)*300,Pl(n,i,Math.min(3,Math.floor(e.time/300)))}function Pl(n,e,t){let i=n.s;e.stage=t,e.phase=0,e.volley=0,e.roar=1.75,e.hp=e.maxHp=Math.ceil(e.maxHp*(i.range?.396:1+.25*(t-1))),O1(n,e)}function O1(n,e){let t=n.s,i=t.player,r={x:i.x,z:i.z,r:.43,h:0};for(let s=0;s<18;s++){let o=pt(i,e)-.86+2.4*s;if(r.x=Ne(i.x+Math.sin(o)*5.72,-Fi+1,Fi-1),r.z=Math.min(45.4-1,i.z+Math.cos(o)*5.72),ee(i,r)>12&&pn(r.x,r.z,1.03)&&!t.allies.some(a=>a.kind==="tank"&&ee(a,r)<9))break}ut(r),e.phase++,e.screen={...r,left:16,charge:0},e.exposed=0,t.range||(t.unit.ready=Math.min(t.time,t.unit.ready)),n.event("pulse",{...r,r:2.7,color:9698559}),n.notice("Ковчег · К голубому маяку","radio")}function _f(n){return n.foes.find(e=>e.kind==="ark"&&!e.dead&&e.screen)?.screen}function Vd(n,e){if(!e.screen)return;let t=n.s,i=t.player;n.event("blast",{x:e.x,z:e.z,r:3.8,style:"air"}),n.notice("Пробоина! Огонь по сердцу","evolve"),e.screen=null,e.exposed=4.1,e.roar=Math.max(e.roar,2),e.stun=1;let r=t.allies.find(s=>s.role&&!s.down&&!s.dead)||i;n.event("ray",{x:r.x,z:r.z,h:1.4,x2:e.x,z2:e.z,h2:e.h,style:"arc",hit:!0}),i.invul=Math.max(.54,i.invul)}function B1(n,e,t){let i=n.s,r=i.player;if(e.screen){let s=e.screen,o=i.allies.some(a=>a.role&&!a.dead&&!a.down&&ee(s,a)<3.23**2);ee(s,r)<2.87**2&&(s.charge+=t*(o?2.36:1)),s.left-=t,(s.charge>=1.82||s.left<=0)&&Vd(n,e)}else e.phase<e.stage&&e.hp/e.maxHp<=1-e.phase/e.stage&&O1(n,e)}function H1(n,e){let t=n.s,i=t.player,r=e.volley++%3,s=e.stage||1,o=pt(e,i);if(e.roar=s===1?4.18:s===2?3.69:3.26,r===0){let a=e.volley%2?2:-2;for(let l=-5;l<=5;l++){if(l===a)continue;let c=1.19+.082*Math.abs(l);t.strikes.push({x:i.x+Math.cos(o)*2.48*l,z:i.z-Math.sin(o)*2.48*l,r:1.72,life:c,span:c,source:-3,owner:e.id,damage:e.damage*.89})}}else if(r===1){let a=9+s*4;for(let l=0;l<a;l++)n.projectile(e,l*me/a+o,e.damage*.53,5.37,17,"venom",i,.14)}else for(let a=0;a<2+s&&t.foes.length<42;a++){let l=n.spawn(a%2?"wing":"skitter");t.total++,l.x=e.x+Math.sin(a*2.4)*2.36,l.z=e.z+Math.cos(a*2.4)*2.36,ut(l,!!l.fly)}if(s>=2&&r!==1)for(let a of[-1,1])n.projectile(e,o+a*.21,e.damage*.53,6.45,20,"acid",i,.29);if(s===3&&r!==0)for(let a=-2;a<=2;a++){let l=1.31+.17*(a+2);t.strikes.push({x:i.x+Math.sin(o)*a*2.71,z:i.z+Math.cos(o)*a*2.71,r:1.75,life:l,span:l,source:-3,owner:e.id,damage:e.damage*.84})}e.screen||(e.exposed=Math.max(e.exposed,1.6))}var va=qe(()=>{xt();Jt()});function Ur(n,e,t){n.event("comms",{role:e,text:t})}function Gd(n,e,t,i){let r=Math.min(t.maxHp-t.hp,Math.ceil(i));r<=0||(t.hp+=r,t===n.s.player&&(n.s.unit.healed+=r),G1(n,e,t,"heal"),n.event("number",{x:t.x,z:t.z,amount:Math.ceil(r),heal:!0}),n.event("pulse",{x:t.x,z:t.z,r:1.38,color:9633726}))}function W1(n,e){let t=n.s,i=t.unit,r=t.player;if(!i||t.range||t.offering||t.phase==="dead")return!1;if(e==="hold")return i.anchor=i.anchor?null:{x:r.x,z:r.z},n.notice(i.anchor?"Отряд держит позицию":"Отряд следует за тобой","radio"),!0;if(Ll(t))return!1;let s=V1(t,e);if(e==="sos"){if(t.allies.some($n))return!1;let a=t.allies.find(l=>l.role&&l.down&&!l.dead);a?Mf(n,a):sr(n,t.tour.partner)}else if(s)if(e==="medic"){Gd(n,s,r,r.maxHp*.42),r.invul=Math.max(2.3,r.invul);for(let a of t.allies)a.role&&!a.dead&&(a.down?Mf(n,a):Gd(n,s,a,a.maxHp*.5));Ur(n,e,"Перевязала. Две секунды прикрываю!")}else if(e==="gunner"){i.barrage=t.time+9,s.cd=0;for(let a of t.foes)Ve(a.kind)||(a.stun=Math.max(.93,a.stun));Ur(n,e,"Ложись! Девять секунд веду огонь.")}else if(e==="sapper"){let a=t.foes.filter(l=>!l.dead).sort((l,c)=>ee(r,l)-ee(r,c));if(!a.length)return!1;for(let l=0;l<5;l++){let c=a[l%a.length],h=.55+l*.14;t.strikes.push({x:c.x,z:c.z,r:3.2,life:h,span:h,source:-2,sapper:!0})}Ur(n,e,"Заряды под ними! Отходим.")}else return!1;else return!1;let o=t.foes.find(a=>a.kind==="ark"&&a.screen&&!a.dead);return o&&Vd(n,o),t.tour.orders++,i.ready=t.time+Wd(t),n.event("radio"),n.event("pulse",{x:r.x,z:r.z,r:3,color:8189166}),!0}function X1(n,e){let t=n.unit.anchor||n.player,i=e.role==="medic"?-1.63:e.role==="gunner"?1.94:-.22,r=n.unit.anchor?.75:1;return{x:t.x+i*r,z:t.z+(e.role==="medic"?1.04:e.role==="gunner"?-.54:2.4)*r}}function sr(n,e=null,t=!1){let i=n.s,r=[e,...bf].find(c=>c&&bf.includes(c)&&!i.allies.some(h=>h.role===c&&!h.dead));if(!r){let c=i.allies.find(h=>h.role&&h.down&&!h.dead);if(c)Mf(n,c);else for(let h of i.allies)$n(h)&&(h.hp=h.maxHp);return null}let{x:s,z:o}=X1(i,{role:r}),a=n.ally("soldier",s,o),l=Math.round((r==="gunner"?134:108)*(1+.15*i.tour.ranks.veteran));return Object.assign(a,{role:r,hp:l,maxHp:l,age:0,down:0,burst:0,help:i.time+5,shield:i.time+2,kills:0,dir:Math.PI}),ut(a),t||(Ur(n,r,"Я в строю. Приказ получен."),n.event("pulse",{x:a.x,z:a.z,r:1.9,color:7926270})),a}function q1(n){let e=n.s;e.unit||(e.unit={ready:0,mines:[],anchor:null,barrage:0,healed:0,aidWave:0,briefed:!1},sr(n,e.tour.partner,!0))}function $1(n,e){e.down=18,e.hp=0,e.motion=0,e.recoil=0,e.route=null,e.burst=0,Ur(n,e.role,"Ранен! Подойди, пока ещё есть время."),n.event("pulse",{x:e.x,z:e.z,r:2,color:16738643})}function Mf(n,e){!e.down||e.dead||(e.down=0,e.hp=Math.ceil(e.maxHp*.68),e.shield=n.s.time+3.8,e.age=0,e.checkAt=0,n.s.tour.rescues++,n.s.score+=280,n.event("pulse",{x:e.x,z:e.z,r:2.34,color:9633708}),Ur(n,e.role,"Спасибо! Снова прикрываю."))}function wf(n,e,t,i){if(e.dead||(n.damage(e,t,!1),!e.dead))return;let r=n.s,s=V1(r,i);s&&s.kills++,r.tour.team++,n.event("assist",{x:e.x,z:e.z,h:e.h,role:i})}function Y1(n,e){let t=n.s,i=t.player,r=t.unit;if(!r.briefed&&t.time>4.6){r.briefed=!0;let s=t.allies.find($n);s&&Ur(n,s.role,{medic:"Ранят — перевяжу. Приказы над огнём.",gunner:"Нужен залп? Жми «Отряд» над огнём.",sapper:"Заминирую дорогу. Жми «Отряд» для подрыва."}[s.role])}r.anchor&&ee(i,r.anchor)>15**2&&(r.anchor=null,n.notice("Отряд догоняет тебя","radio")),i.z>30&&ee(i,jt)<2.34**2&&r.aidWave!==t.wave&&t.allies.filter($n).length<3&&(r.aidWave=t.wave,sr(n));for(let s=r.mines.length-1;s>=0;s--){let o=r.mines[s];if(o.until<t.time||ee(o,i)>36**2){r.mines.splice(s,1);continue}if(t.foes.some(a=>!a.dead&&!a.fly&&ee(o,a)<(1.64+a.r)**2)){r.mines.splice(s,1),n.event("blast",{x:o.x,z:o.z,r:3.5,style:"air"});for(let a of t.foes)!a.dead&&ee(o,a)<(3.5+a.r)**2&&wf(n,a,96*rr(t)*(1+.1*t.tour.ranks.veteran),"sapper")}}}function Z1(n,e,t){let i=n.s,r=i.player,s=i.time,o=i.unit,a=e.role;if(e.down){if(ee(r,e)<1.74**2&&!r.dead){Mf(n,e);return}e.down=Math.max(0,e.down-t),e.down||(e.dead=!0,Ur(n,a,"Связь потеряна. Нужна замена."),i.corpses.push({x:e.x,z:e.z,a:e.a,kind:"soldier",size:1,life:23}));return}let l=a==="gunner",c=l&&o.barrage>s,h=a==="medic",f=X1(i,e),u=Math.sqrt(ee(f,e));if(e.age+=t,e.motion=0,u>17)e.x=f.x,e.z=f.z,e.checkAt=0,e.route=null,ut(e),n.avoidTanks(e);else if(u>.59){let _=sf(e,f,pt(e,f),u),M=t*Math.min(4.2+u*1.39+r.stats.rush*.059,13);e.dir=_,e.walk+=M*2.56,e.motion=.9,e.movingSince=(e.movingSince||0)+t,e.x+=M*Math.sin(_),e.z+=M*Math.cos(_),n.avoidTanks(e),ut(e)}else e.movingSince=0,e.route=null;if(h&&e.help<=s){let _=ee(r,e)<49&&r.hp<r.maxHp-3?r:null;_||(_=i.allies.find(M=>$n(M)&&M.hp<M.maxHp*.7&&ee(e,M)<49)),_&&(Gd(n,e,_,_.maxHp*.106),e.help=s+8,_===r&&s>(e.spoke||0)&&(Ur(n,a,"Держись рядом, я тебя подлатаю."),e.spoke=s+35))}else a==="sapper"&&e.help<=s&&(e.help=s+5.65,o.mines.push({x:e.x,z:e.z,until:s+29}),o.mines.length>5&&o.mines.shift());let d=l?14:10.5,g=i.foes.find(_=>!_.dead&&_.id===r.target&&ee(_,e)<d**2&&Oi(e,_,1.2)),x=g||i.foes.find(_=>_.id===e.target&&!_.dead&&ee(_,e)<d**2);if(!g&&(e.scan||0)<=s&&(x=n.nearest(e,d),e.scan=s+.16,e.target=x?.id??null),e.a=x?pt(e,x):e.motion?e.dir:r.a,e.pitch=n.aimPitch(e,x),!x||e.cd>0||!Oi(e,x,1.2))return;e.recoil=.125;let m=rr(i)*(1+.1*i.tour.ranks.veteran)*(o.anchor?1.36:1),p=(_,M=1)=>{G1(n,e,_,c?"laser":"squad"),l&&!Ve(_.kind)&&(_.stun=Math.max(_.stun,c?.37:.079)),wf(n,_,(l?9:h?8:11)*M*m,a)};if(p(x),c){e.cd=.117;let _=n.nearest(e,d,[x]);_&&p(_,.76)}else l?(e.burst=(e.burst+1)%3,e.cd=e.burst?.13:.91):e.cd=h?.81:.74}var bf,$n,V1,Wd,Ll,rr,G1,Nr=qe(()=>{va();Hi();xt();Jt();bf=Object.keys(mn),$n=n=>!!n.role&&!n.dead&&!n.down,V1=(n,e)=>n.allies.find(t=>t.role===e&&$n(t)),Wd=n=>24-2*n.tour.ranks.radio-(n.player.organs.ark||0),Ll=n=>Math.max(0,Math.ceil(n.unit.ready-n.time)),rr=n=>1+.095*(n.wave-1)+.016*(n.wave-1)**2+Math.min(12,n.front.best/52),G1=(n,e,t,i="watch")=>n.event("ray",{x:e.x,z:e.z,h:1.19,x2:t.x,z2:t.z,h2:(t.h||0)+.96,style:i,hit:!0})});function j1(n,e){let t=n.s,i=t.player;if(t.range||t.time!==0||t.sortie||!Object.prototype.hasOwnProperty.call(or,e))return!1;if(e==="raid"){let r={x:0,z:-233,h:0,r:1.33};for(let s=0;s<12&&!pn(r.x,r.z,1.5);s++)r.z--;ut(r),t.sortie={...r,id:e,goal:4,count:0,until:240}}else{let r=t.sortie={id:e,kind:"relay",x:0,z:30,h:0,r:1,hp:425,maxHp:425,goal:8,repair:0,flash:0};t.foes=[],t.loot=[],t.spawned=0,t.front.wakeZ=0,i.z=r.z-2.61,i.a=i.dir=Math.PI;for(let s of t.allies)s.role&&(s.x=i.x-1.6,s.z=i.z+.2);sr(n,t.tour.partner==="gunner"?"sapper":"gunner",!0);for(let s of t.allies)s.kind==="plane"&&(s.z+=25);for(let[s,o]of[[-2,27.2],[4,29],[2.7,22.1],[-4,32]])n.drop("gun",s,o,1,1,!0);t.total=20,t.spawnCD=.25;for(let s=0;s<5;s++)n.spawn()}return!0}function Sf(n,e){let t=n.s,i=t.sortie;!i||t.phase==="dead"||(i.win=e,t.phase="dead",t.offering=null,e&&(t.score+=15e3),n.event("end"))}function J1(n,e){let t=n.s,i=t.sortie,r=t.player;if(!(!i||t.phase==="dead"||r.dead)){if(Tf(t)){if(i.until<=t.time){Sf(n,!1);return}t.front.cleared>=3&&ee(r,i)<=3.8**2?(i.count+=e,i.count>=i.goal&&Sf(n,!0)):i.count=0;return}if(i.flash=Math.max(0,i.flash-e),i.hp<=0){Sf(n,!1);return}if(ee(r,i)<3.31**2&&i.hp<i.maxHp&&i.flash<=0){let s=Math.min(i.maxHp-i.hp,e*9);i.hp+=s,i.repair+=s,i.repair>=10&&(i.repair-=10,n.event("number",{x:i.x,z:i.z,h:1.65,heal:!0,amount:10}))}t.tour.cleared>=i.goal&&Sf(n,!0)}}function K1(n,e){let t=n.s,i=Yn(t);if(i){t.total+=5+e,t.waveBoss=e===5||e===i.goal,t.rerolls=Math.min(3,t.rerolls+1);for(let r=0;r<2;r++)n.drop("gun",i.x+(r?1:-1)*(2.23+n.rng()*3),i.z-3.64+n.rng()*5,1,n.grade());sr(n,null,!0)}}function Q1(n,e,t){let i=n.s,r=Yn(i);if(r&&(e.raider=t%3!==1||Ve(e.kind),e.hunter=!e.raider,e.raider&&!Ve(e.kind)))for(let s=0;s<18;s++){let o=10.62+n.rng()*4.2,a=(n.rng()-.5)*(i.wave>=4?5.6:3.3);if(e.x=r.x+Math.sin(a)*o,e.z=r.z-Math.cos(a)*o,(e.fly||pn(e.x,e.z,e.r+.1))&&ee(i.player,e)>41)break}}function eg(n){return Yn(n)||Tf(n)&&n.front.cleared>=3?n.sortie:null}function ya(n){let e=n.sortie;if(!e)return"";if(Yn(n))return"Рация "+Math.ceil(e.hp/e.maxHp*100)+"% · "+n.wave+"/8";let t=Math.max(0,Math.ceil(e.until-n.time)),i=Math.floor(t/60)+":"+String(t%60).padStart(2,"0");return(n.front.cleared>=3?"Эвакуация "+Math.min(4,Math.floor(e.count))+"/4":"Стражи "+n.front.cleared+"/3")+" · "+i}var or,Yn,Tf,bs,Ms=qe(()=>{xt();Jt();Nr();or={siege:{name:"Последний эфир",icon:"tower",target:"8 волн",reward:"Морпех",brief:"Защити рацию до конца восьмой волны. Встань у мачты, чтобы чинить её. В финале прилетит Ковчег."},raid:{name:"По ту сторону",icon:"flare",target:"4 минуты",reward:"Лётчик",brief:"Убей трёх стражей передовой. Уходи к зелёной ракете за третьим рубежом и продержись там 4 секунды."}},Yn=n=>n.sortie?.id==="siege"?n.sortie:null,Tf=n=>n.sortie?.id==="raid"?n.sortie:null,bs=n=>Yn(n)?[n.player,n.sortie,...n.allies]:[n.player,...n.allies]});function vM(n){let e=n==="siege"?"#58818c":"#c76136",t="#f3e3bf",i="#122734",r=n==="siege"?`<g fill="${i}">
    ${[0,1,2].map(s=>'<g transform="translate('+(39+s*37)+" "+(24+s%2*16)+") rotate(48) scale("+(1-s*.18)+')">'+xM+"</g>").join("")}
    <path d="M37 102L39 78 31 75 55 62 85 75 82 80 81 102H77V82H43V102Z"/>
    <path d="M111 126L156 8 160 8 202 126 191 126 158 26 121 126Z"/>
    <path fill="none" stroke="${i}" stroke-width="4" d="M134 80L184 80 128 103 190 104 138 79 176 61 142 61 167 44 149 44 175 61M158 10L76 94M159 10L270 93"/>
    <circle cx="158" cy="10" r="5" fill="#c5321d"/>
    <path d="M239 92L242 74H274L283 93H298V103L235 106Z"/>
    <path d="M236 75L211 68 209 70 235 79Z" stroke="${i}" stroke-width="2"/>
    <path d="M0 103L93 91 110 105 157 100 193 111 273 89 308 95V130H0Z"/>
    </g>`:`<g fill="${i}">
    <path d="M0 99L44 90 65 94 67 66 72 89 79 52 82 91 93 96 116 94 135 104 166 107 208 94 242 60 259 79 311 46V130H0Z"/>
    <path d="M188 104L179 72 181 58 204 40 230 38 246 24 239 43 227 52 217 55 206 77 211 104ZM169 109L145 74 148 65 152 73 151 55 158 63 156 38 141 20 138 5 150 18 171 27 179 40 194 19 211 10 201 24 193 50 180 70 176 106Z"/>
    <path fill="${t}" d="M165 41L176 49 173 56 168 52ZM187 49L195 39 192 50 184 58Z"/>
    <path d="M110 104L99 88 101 74 81 57 110 69 130 89 142 107Z"/>
    <path fill="none" stroke="${t}" stroke-width="2" d="M20 108L53 52 44 38M29 118L62 66 58 57"/>
    <path d="M20 109L24 63 28 46 26 36 33 13 39 49 35 60 42 110ZM258 99L268 74 266 61 279 39 274 70 289 101Z"/>
    </g>`;return`<svg viewBox="0 0 300 125" class="drawing" aria-hidden="true"><rect width="300" height="125" fill="${e}"/><circle fill="${t}" cx="177" cy="63" r="54"/>
   <path fill="${t}" opacity=".65" d="M0 39L112 51 0 44ZM260 34L300 22V29ZM0 69L94 75 0 75ZM210 71L300 52V61Z"/>${r}
   <path d="M0 115L77 107 66 110 207 114 147 117 264 114 300 108V125H0Z" fill="${t}"/></svg>`}function tg(){return`<article class="panel missions">
    <header class="head"><div><div class="eyebrow">Особое задание</div><h2>Операции</h2></div>${rn("back","close","Закрыть")}</header>
    <section class="scroll">${Object.entries(or).map(([n,e])=>Be("sortie/"+n,vM(n)+"<div><small>"+oe(e.icon)+e.target+"</small><b>"+e.name+"</b><p>"+e.brief+"</p></div><footer>+20 ★ · Облик «"+e.reward+"» "+oe("next")+"</footer>","mission-file")).join("")}</section>
  </article>`}function ng(n){return`<article class="panel compact"><h2>${or[n].name}</h2><p>Текущий бой завершится. Штаб, звёзды и награды сохранятся.</p>${Nn("deploy/"+n,"Начать операцию")}${Be("sorties","Отмена","minor")}</article>`}function ig(n){return n.sortie?n.sortie.win?n.sortie.id==="siege"?"Эфир спасён":"Отряд эвакуирован":n.sortie.hp===0?"Рация разбита":n.sortie.until<=n.time?"Время вышло":"Рубеж пал":"Рубеж пал"}var xM,Xd=qe(()=>{Ms();so();_a();xM='<path d="M-1 -14L1 -14 3 -6 16 0 16 3 3 1 1 9 6 11 6 13 0 12 -6 13 -6 11 -1 9 -3 1 -16 3 -16 0 -3 -6Z"/>'});var Mi,Fr,ws,rg,yM,ba,_M,bM,Ma,qd=qe(()=>{Mi=(n,e,t,i=360/n)=>Array.from({length:n},(r,s)=>'<g transform="rotate('+s*i+") translate(0 "+-e+')">'+t+"</g>").join(""),Fr=(n,e="none",t="currentColor",i=1)=>'<circle r="'+n+'" stroke="'+t+'" stroke-width="'+i+'" fill="'+e+'"/>',ws=(n,e="currentColor")=>Fr(n,e,"none"),rg=Mi(14,34,'<path d="M-8 1L-5 -5 8 3 0 18Z"/>'),yM=Mi(16,33,'<path d="M-9 2L12 -9 6 5 -6 6Z"/>')+Fr(30,"none","currentColor",4),ba='<path d="M-32 0Q-4 -30 32 0Q-4 31 -32 0Z" fill="currentColor"/>'+ws(13,"#172431")+ws(7)+'<circle cx="3" cy="-4" r="3" fill="#172431"/>',_M=Mi(12,29,'<path d="M-3 3L2 -13 4 -1Z"/>')+Fr(27,"none","currentColor",2),bM={orbit:yM+Mi(3,16,'<path d="M0 0Q-7 -5 0 -11Q7 -5 0 0Z"/>')+ba,echo:'<g transform="rotate(-23) translate(0 -14)">'+ba+'</g><g transform="rotate(-23) translate(0 14)">'+ba+"</g>",maw:rg+Fr(35)+ws(11)+Mi(8,8,'<path fill="#172431" d="M-2 -3L0 1 2 -3Z"/>'),mirror:Mi(3,27,'<path d="M-21 12L-21 -9H21L21 12 9 0H-10Z"/>')+Fr(15,"none","currentColor",3)+ws(7),storm:Mi(3,31,ws(6)+Fr(10)+'<path d="M-6 8L-27 36 -10 28 -24 46 4 18 -13 26Z"/>')+ws(6),spring:Mi(4,16,'<path d="M0 -23L8 -5H3V9H-3V-5H-8Z"/>')+ws(6),time:Mi(12,36,'<path d="M-1 2V-5H2V3Z"/>')+Fr(30)+'<path d="M-17 -22H17V-17L5 0 17 17V22H-17V17L-5 0 -17 -17ZM-11 -16L0 -2 11 -16Z" fill-rule="evenodd"/><circle r="3" fill="#172431"/>',ghosts:rg+'<g transform="scale(.52)">'+ba+"</g>",air:Mi(2,11,'<path d="M-31 -2L-3 -9 7 -24 9 -23 6 -9 30 -2 28 2 0 -1 -29 2Z"/>')+ws(5),sun:_M+Mi(9,22,'<path d="M-6 0L3 -3 2 5Z"/>')+'<g transform="scale(.58)">'+ba+"</g>"},Ma=(n,e="")=>'<svg viewBox="-48 -48 96 96" class="specimen '+e+'" aria-hidden="true" fill="currentColor">'+Fr(46,"#122130")+Fr(43)+Mi(24,41,'<path d="M-.6 -.5H.6V1H-.6Z"/>')+(bM[n]||ba)+"</svg>"});function Af(n,e=35){let t=n.s,i=t.player;return i.ride||i.dead?!1:(i.ride={until:t.time+e,dir:i.dir,gun:0,kick:0,boost:0,ram:0},i.r=1.12,i.h=i.vy=i.jumpCD=0,i.invul=Math.max(1.35,i.invul),t.tour.ability.hole&&delete t.tour.ability.hole,ut(i),t.range||(n.event("radio"),n.event("pulse",{x:i.x,z:i.z,r:3.4,color:16636545}),n.notice("Т-34 · Вместо прыжка — таран","radio")),!0)}function Yd(n,e=!0){let t=n.s,i=t.player,r=i.ride;if(!r||(i.ride=null,i.r=.41,i.jumpCD=0,!e||t.range))return;let s=n.ally("tank",i.x,i.z);s.a=s.baseAngle=r.dir,s.turret=i.a,s.depart=t.time+14,s.hp=s.maxHp=510+40*t.wave,i.invul=Math.max(i.invul,2),n.avoidTanks(i),ut(i),n.notice("Экипаж прикроет отход","radio")}function sg(n,e,t){let i=n.s,r=i.player,s=r.ride;return!i.range&&s.until<=i.time?(Yd(n),1):(s.gun-=t,s.kick=Math.max(0,s.kick-t),s.ram-=t,s.boost<=i.time&&Math.hypot(e.x,e.z)>.07&&(s.dir+=Ne(Xn(s.dir,Cn(e.x,e.z)),-t*6.3,t*6.3)),e.jump&&r.jumpCD<=0&&(s.boost=i.time+.39,r.jumpCD=$d,n.event("pulse",{x:r.x,z:r.z,r:2.78,color:16760674}),n.event("tank",{x:r.x,z:r.z})),s.boost>i.time?2.6:.91)}function og(n,e){let t=n.s,i=t.player,r=i.ride;if(!r)return;let s=rr(t)*(1+.1*t.tour.ranks.veteran),o=r.boost>t.time;if(i.trigger&&r.gun<=0&&(r.gun=1.63,r.kick=.21,n.projectile(i,i.a,194*s,23,18,"shell",e,1.62),t.shots.at(-1).crew=!0,n.event("tank",{x:i.x,z:i.z})),i.motion>.18&&r.ram<=0){r.ram=.14;for(let a of t.foes)a.dead||a.fly||ee(i,a)>(a.r+(o?2.49:1.73))**2||(Ve(a.kind)||(a.stun=Math.max(a.stun,.23)),n.damage(a,(o?108:34)*s,!0))}}var $d,kl=qe(()=>{xt();Jt();Nr();$d=3.6});function Dl(n,e){return e.length===Mt.length?"Полный симбиоз":to(n,e)?.name||Ye[n].name}function Ef(n){var t,i;let e=n.player;return e.clocks??(e.clocks={}),(t=e.stats).fusion??(t.fusion=0),(i=e.levels).fusion??(i.fusion=0),n.forms=[...new Set(["rifle",...n.forms.filter(r=>Mt.includes(r)),e.form])],ms(e,n.forms)}function Cf(n,e){e.dead||(e.chill>0||(e.coldHits=0),e.chill=1.52,e.coldHits=(e.coldHits||0)+1,e.coldHits>=3&&(e.coldHits=0,Ve(e.kind)||(e.stun=Math.max(.638,e.stun)),n.event("spark",{x:e.x,z:e.z,h:e.h+.62,color:9957375})))}function lg(n,e,t,i,r){let s=[];for(;e&&s.length<r;){s.push(e),e.stun=Math.max(e.stun,.25);let o=n.nearest(e,5.5,s,!0);o&&(n.event("ray",{x:e.x,z:e.z,h:e.h+.7,x2:o.x,z2:o.z,h2:o.h+.7,style:"arc",hit:!0}),n.damage(o,t*.84**s.length,!0,i)),e=o}}function hg(n,e,t,i,r,s,o,a){let l=n.s,c=l.player,h=c.h+1.24,f=(u,d,g,x=i,m=e,p=!1)=>n.ray(u,c.x,c.z,r,d,g,x,!0,m,h,s,p);switch(e){case"rifle":f(t,.13,c.shots%5===0?5:1);break;case"triple":for(let u=-1;u<=1;u++)f(t+.2*u,.16,dt(l,"laser")?3:1,i,dt(l,"laser")?"laser":"triple",u!==0);break;case"bite":{let u=!1,d=!1;for(let g of l.foes)!g.dead&&ee(c,g)<(Id(l)+g.r)**2&&(Math.abs(Xn(t,pt(c,g)))<1.24||ee(c,g)<1)&&Oi(c,g,1.24)&&(g.burn>0&&(d=!0),n.damage(g,i*1.52,!0,s),u=!0);u?(no(c,(a?1:1.25)+(d?1:0)),c.biting=.18,n.event("bite",{x:c.x,z:c.z,a:t})):a||f(t,.28,2);break}case"flame":{let u=dt(l,"laser"),d=dt(l,"triple")?.628:.49;for(let g of l.foes)!g.dead&&ee(c,g)<(r+g.r)**2&&(Math.abs(Xn(t,pt(c,g)))<d||ee(c,g)<1)&&Oi(c,g,1.14)&&(n.damage(g,i,!0,s),g.burn=2.5,g.firePower=Math.max(g.firePower||0,i*.78));if(u)for(let g=-1;g<=1;g++){let x=t+g*.257,m=f(x,.168,3,i*.421,"laser");m&&!m.dead&&(m.burn=2.5,m.firePower=Math.max(m.firePower||0,i*.78))}n.event("flame",{x:c.x,z:c.z,h,a:t,range:r,laser:u,arc:d});break}case"laser":if(f(t,.16,3),a&&dt(l,"triple")&&["cannon","rift","saw","bile"].includes(c.form))for(let u of[-1,1])f(t+u*.21,.16,3,i*.32,"laser",!0);break;case"frost":f(t,.266,2);break;case"beam":if(f(t,.29,99,i*(1+Math.min(1.2,c.focus*.6))),a&&dt(l,"triple"))for(let u of[-1,1])f(t+u*.21,.142,99,i*.29,"beam",!0);break;case"cannon":case"rift":case"saw":case"bile":{let u=e==="cannon"?27:e==="saw"?16:e==="bile"?14:18;if(n.projectile(c,t,i,u,r,e,o,h-c.h),a&&e==="cannon"&&dt(l,"triple"))for(let d of[-1,1])n.projectile(c,t+d*.21,i*.33,u,r,e,null,h-c.h,!0);break}case"harpoon":{let u=f(t,.29,1);u&&!u.dead&&!Ve(u.kind)&&(u.pull=.357,u.stun=Math.max(u.stun,.421),u.charge=0,dt(l,"bite")&&no(c,1)),u&&dt(l,"arc")&&lg(n,u,i*.42,!1,2);break}case"arc":{lg(n,f(t,.44,1),i,s,4);break}case"hive":for(let u of[-1,1])n.projectile(c,t+u*.34,i,12,r,"hive",o);break;case"mortar":{let u=o?Math.sqrt(ee(c,o)):Math.min(8,r),d=c.x+Math.sin(t)*u,g=c.z+Math.cos(t)*u;for(let x=-1;x<=1;x++){let m=.423+(x+1)*.107;l.strikes.push({x:d+x*1.59*Math.cos(t),z:g-x*1.59*Math.sin(t),r:1.917,life:m,span:m,source:-4,damage:i*.55})}break}case"watch":f(t,.185,2);break}}function Zd(n){return 1+.01*(n.stats.force+n.stats.fusion)}function fg(n,e){let t=n.s,i=e.form,r=e.a,s=n.rng()<n.stats.crit,{range:o,rate:a}=n.stats,l=n.stats.damage*(s?2:1),c=e.h+1.24,h=t.foes.find(u=>u.id===e.target&&!u.dead);if(e.shots++,e.recoil=.12,e.cd+=1/a,n.event("fire",{kind:i,x:e.x,z:e.z,h:c,a:r}),hg(n,i,r,l,o,s,h,!1),t.forms.length<2)return;let f=Zd(e);if(i!=="rifle"&&t.forms.includes("rifle")&&e.shots%5===0&&n.ray(r,e.x,e.z,Math.max(o,io("rifle",e,t.forms)),.211,5,18*f,!0,"rifle",c),i!=="triple"&&t.forms.includes("triple"))for(let u of[-1,1]){let d=r+u*.21;if(i==="cannon"||i==="rift"||i==="bile"||i==="saw")n.projectile(e,d,l*.341,i==="cannon"?27:17,o,i,null,1.24,!0);else{let g=i==="beam"?"beam":dt(t,"laser")?"laser":i==="frost"?"frost":"triple";n.ray(d,e.x,e.z,o,.157,g==="beam"?99:g==="laser"?3:1,l*.32,!0,g,c,s,!0)}}}function ug(n,e,t,i){let r=n.s,s=r.forms,o=e.clocks;if(e.biting=Math.max(0,(e.biting||0)-t),dt(r,"watch")&&(o.watch||0)<=r.time){let h=jd(e,r.time),f=n.nearest(h,12,i?[i]:null)||n.nearest(h,12);if(f){o.watch=r.time+ag.watch;let u=pt(h,f);n.ray(u,h.x,h.z,12,.217,dt(r,"beam")?99:2,23*Zd(e),!0,"watch",h.h)}}if(s.length<2)return;if(!e.trigger){if(e.volley==null||r.time-e.volley>.119)return;i=r.foes.find(h=>h.id===e.volleyTarget&&!h.dead)}let a=e.trigger?r.time:e.volley,l=e.trigger?e.a:e.volleyYaw,c=0;for(let h of s){if(h===e.form||h==="rifle"||h==="triple"||h==="watch"||o[h]>a||h==="bite"&&!r.foes.some(m=>!m.dead&&ee(m,e)<(Id(r)+m.r)**2))continue;let f=Ye[h],u=Zd(e),d=io(h,e,s),g=i&&!i.dead&&ee(e,i)<d*d?i:null;o[h]=r.time+ag[h]/(1+.003*e.stats.speed);let x=f.damage*u*(h==="flame"?.641:h==="beam"?.527:.58);if(hg(n,h,l,x,d,!1,g,!0),++c>=2)break}c<2?e.volley=null:e.trigger&&(e.volley=r.time,e.volleyYaw=l,e.volleyTarget=i?.id??-1)}function dg(n,e,t){let i=n.s,r=i.player;e.contacts??(e.contacts=[]),e.returning&&(e.a=Cn(r.x-e.x,r.z-e.z),e.dx=Math.sin(e.a),e.dz=Math.cos(e.a),e.h+=(r.h+.82-e.h)*Math.min(1,t*7));let s=e.speed*t*(e.returning?1.29:1);e.x+=e.dx*s,e.z+=e.dz*s,e.life-=t,e.travel+=s;for(let o of i.foes)o.dead||e.contacts.includes(o.id)||ee(o,e)>(o.r+.51)**2||(e.contacts.push(o.id),e.bloody=!0,dt(i,"bile")&&(o.corrosion=1.1),dt(i,"frost")&&Cf(n,o),(e.fork&&dt(i,"arc")||e.returning&&dt(i,"harpoon")&&!Ve(o.kind))&&(o.stun=Math.max(o.stun,.182),e.returning&&dt(i,"harpoon")&&!Ve(o.kind)&&(o.pull=.174)),n.damage(o,e.damage,!0),n.event("spark",{x:e.x,z:e.z,h:e.h,color:16766620}));if(e.returning){let o=ee(e,r)<.18489999999999998;return o&&e.bloody&&dt(i,"bite")&&no(r,1),e.life<=0||o}return(e.travel>=Math.min(e.cap,e.range)||Math.abs(e.x)>33)&&(e.returning=!0,e.contacts=[],e.life=2.41,dt(i,"cannon")&&n.blast(e.x,e.z,2.26,e.damage*.69,!0,"blade")),!1}function pg(n,e,t){let i=n.s.player,r=pt(e,i),s=Math.sqrt(ee(e,i)),o=Ne(s-1.26,0,t*19);e.x+=Math.sin(r)*o,e.z+=Math.cos(r)*o,e.pull-=t,ut(e,!!e.fly)}var cg,jd,ag,zl=qe(()=>{ai();oa();Jt();xt();cg={rifle:"Каждый пятый выстрел пробивает строй",triple:"Два боковых выстрела в каждом залпе",bite:"Челюсти кусают вблизи и лечат",saw:"Возвратная пила режет дважды",flame:"Огненный конус и поджог",laser:"Лучи пробивают три цели",frost:"Холод замедляет и замораживает",beam:"Сквозной луч крепнет от долгого огня",cannon:"Разрывное ядро с большим радиусом",harpoon:"Крюк подтягивает добычу",arc:"Электрическая цепь на пять целей",bile:"Едкие лужи ослабляют броню",hive:"Две личинки преследуют цель",mortar:"Шипы бьют сверху через укрытия",watch:"Второй глаз прикрывает фланг",rift:"Воронка стягивает всю стаю"};jd=(n,e)=>({x:n.x+Math.sin(e*2.354)*1.45,z:n.z+Math.cos(e*2.354)*1.45,h:1.69+.23*Math.sin(e*4.524)+n.h}),ag={bite:.442,saw:1.45,flame:.187,laser:.28,frost:.684,beam:.127,cannon:1.467,harpoon:1.46,arc:1.138,bile:2.34,hive:1.392,mortar:2.45,watch:.411,rift:2.845}});function Ul(n){n.tour.ability={}}function Kd(n,e){if(!n.s.range||!Object.prototype.hasOwnProperty.call(Lt,e))return!1;let t=n.s.tour;return t.genes.includes(e)?t.genes=t.genes.filter(i=>i!==e):t.genes.push(e),Ul(n.s),!0}function Qd(n,e,t){let i=e*3.07+t*me/3;return{x:n.x+Math.sin(i)*2.56,z:n.z+Math.cos(i)*2.56,h:.87+Math.sin(i*2)*.22}}function ep(n,e){return{x:n.x+2.27*Math.cos(e*1.84),z:n.z+2.27*Math.sin(e*1.84),h:1.31+.23*Math.cos(e*4)+n.h*.6}}function mg(n,e){let t=n.s,i=t.tour.ability,r=t.time;Fn(t,"ghosts")&&t.kills%4===0&&(i.ghosts??(i.ghosts=[]),i.ghosts.length<3&&i.ghosts.push({x:e.x,z:e.z,kind:Ve(e.kind)?"demon":e.kind,until:r+3.7,a:e.a,h:0})),Fn(t,"maw")&&t.kills%6===0&&(i.mouths??(i.mouths=[]),i.mouths.length<3&&i.mouths.push({x:e.x,z:e.z,until:r+.89})),Fn(t,"sun")&&t.kills%10===0&&!(i.sun>r)&&(i.sun=r+3.35,n.event("pulse",{x:t.player.x,z:t.player.z,r:5.5,color:16758082}))}function gg(n,e){let t=n.s;Fn(t,"spring")&&(t.tour.ability.hole={x:e.x,z:e.z,h:0},t.zones.push({x:e.x,z:e.z,life:1.85,r:4.35,tick:0,damage:11*Jd(t)}),n.event("pulse",{x:e.x,z:e.z,r:4.3,color:16737736}))}function xg(n){let e=n.s,t=e.tour.ability;if(t.hole){for(let i=0;i<8;i++)n.projectile(t.hole,i*me/8,32*Jd(e),11,16,"hive",null,.68);n.event("burst"),t.hole=null}}function vg(n,e){let t=n.s,i=t.tour.ability;!Fn(t,"time")||e.focus<3||i.recover>t.time||(i.slow=t.time+2,i.recover=t.time+9,n.event("pulse",{x:e.x,z:e.z,r:11,color:9109499}),n.notice("Мёртвый час","radio"))}function tp(n){let e=n.player,t=n.allies.filter($n);n.range&&t.push({x:e.x-4,z:e.z-4,h:0},{x:e.x+4,z:e.z-4,h:0});let i=[],r=e;for(let s of t)ee(r,s)<19**2&&i.push([r,s]),r=s;return t.length>1&&ee(r,e)<19**2&&i.push([r,e]),i}function MM(n,e,t,i){let r=n.s;if(t.mirror>r.time)return;let s=0;for(let o=r.shots.length-1;o>=0;o--){let a=r.shots[o];if(!["acid","venom"].includes(a.kind)||ee(a,e)>16||(r.shots.splice(o,1),s++,s>12))continue;let l=n.nearest(a,19,null,!0);n.projectile({...a,h:0},l?pt(a,l):a.a+Math.PI,48*i,16,20,"hive",l,.9)}s&&(t.mirror=r.time+4,n.event("pulse",{x:e.x,z:e.z,r:4,color:9363455}))}function yg(n,e){let t=e-n.launched;return{x:n.x+Math.sin(n.dir)*(t-1.13)*13,z:n.z+Math.cos(n.dir)*(t-1.13)*13,h:3.24+Math.abs(t-1.1),a:n.dir}}function _g(n){let e=n.s,t=e.time,i=e.player,r=e.tour.ability;if(!e.tour.genes.length)return;let s=Jd(e);if(Fn(e,"air")&&i.trigger&&!(r.flight>e.time)){let o=n.nearest(i,21,null,!0);if(o){let a=pt(i,o);r.flight=t+14,r.plane={dir:a,x:o.x,z:o.z,launched:t};for(let l=-3;l<=3;l++){let c=1.33+l*.167;e.strikes.push({x:o.x+l*Math.sin(a)*2.1,z:o.z+l*Math.cos(a)*2.1,r:2.76,life:c,span:c,source:-4,damage:122*s})}n.event("plane")}}if(r.ghosts)for(let o=r.ghosts.length-1;o>=0;o--){let a=r.ghosts[o],l=n.nearest(a,25,null,!0);l&&(a.a=pt(a,l),a.x+=Math.sin(a.a)*.181,a.z+=Math.cos(a.a)*.181,a.h+=(l.h-a.h)*.09),(a.until<t||l&&ee(a,l)<(l.r+.61)**2)&&(r.ghosts.splice(o,1),n.blast(a.x,a.z,3.04,131*s,!0,"air"))}if(Fn(e,"mirror")&&MM(n,i,r,s),Fn(e,"orbit")&&!(r.orbit>t)){r.orbit=t+.116;for(let o=0;o<3;o++){let a=Qd(i,t,o);for(let l of e.foes)l.dead||ee(a,l)>(.78+l.r)**2||(n.damage(l,25*s,!0),n.event("spark",{...a,color:16764014}))}}if(Fn(e,"echo")&&i.trigger&&!(r.echo>t)){let o=ep(i,t),a=n.nearest(o,16);r.twinAim=a?pt(o,a):i.a,n.ray(r.twinAim,o.x,o.z,16,.22,4,28*s,!0,"laser",o.h),r.echo=t+.287}if(Fn(e,"storm")&&!(r.storm>t)){r.storm=t+.274;for(let[o,a]of tp(e)){let l=a.x-o.x,c=a.z-o.z,h=Et(l,c)||1;for(let f of e.foes){if(f.dead)continue;let u=Ne(((f.x-o.x)*l+(f.z-o.z)*c)/h,0,1);Et(f.x-o.x-u*l,f.z-o.z-u*c)>(f.r+1.26)**2||(Ve(f.kind)||(f.stun=Math.max(.17,f.stun)),n.damage(f,s*39,!0),n.event("ray",{x:o.x,z:o.z,h:1.1,x2:f.x,z2:f.z,h2:f.h+.6,style:"arc",hit:!0}))}}}if(r.mouths)for(let o=r.mouths.length-1;o>=0;o--){let a=r.mouths[o];if(t>=a.until)r.mouths.splice(o,1),n.blast(a.x,a.z,4.48,260*s,!0,"rift");else for(let l of e.foes)!l.dead&&!Ve(l.kind)&&!l.wind&&ee(a,l)<5**2&&(l.x+=(a.x-l.x)*.053,l.z+=(a.z-l.z)*.053)}if(r.sun>t&&!(r.beam>t)){r.beam=t+.101;for(let o of e.foes){let a=ee(o,i);o.dead||a>111||Math.abs(Math.sin((Cn(o.x-i.x,o.z-i.z)-t*2.91)*1.5))*Math.sqrt(a)<o.r+1.75&&n.damage(o,57*s,!0)}}}var Fn,Jd,Nl,wa=qe(()=>{Hi();xt();Jt();Nr();Fn=(n,e)=>n.tour.genes.includes(e),Jd=n=>1+.009*(n.player.stats.force+n.player.stats.fusion)+.087*(n.wave-1);Nl=n=>n.tour.ability.slow>n.time});function ar(n,e,t){let i=n.s;return!i.range||!Array.isArray(e)||!e.every(r=>Mt.includes(r))||!Mt.includes(t)?!1:(i.forms=[...new Set(["rifle",...e])],i.player.form=i.forms.includes(t)?t:"rifle",i.level=i.forms.length,n.stats=Ef(i),Rf(n,i.range.lane),!0)}function bg(n,e=null){return n.s.range={lane:0},e&&Mt.includes(e)?ar(n,[e],e):ar(n,["laser","flame"],"flame")}function np(n,e,t=!1){let i=n.s;if(!i.range||!Mt.includes(e)||t&&e==="rifle")return!1;if(t){let r=i.forms.filter(s=>s!==e);return ar(n,r,i.player.form===e?r.at(-1):i.player.form)}return ar(n,[...i.forms,e],e)}function Rf(n,e){let t=n.s,i=t.player;return t.range?(e=(e+Ss.length)%Ss.length,t.range={lane:e,total:0,history:new Float32Array(120),frame:0,damage:0,last:0,dps:0},t.loot=[],t.shots=[],t.allies=[],t.foes=[],t.corpses=[],t.strikes=[],t.zones=[],t.score=t.kills=t.combo=t.comboTime=t.bosses=t.peak=t.spawned=0,t.total=8,t.spawnCD=0,t.phase="fight",t.offering=null,t.source="",t.organ=null,t.front.air=null,Object.assign(i,{x:0,z:0,a:Math.PI,dir:Math.PI,h:0,vy:0,hp:i.maxHp,invul:0,flash:0,motion:0,dead:!1,cd:0,jumpCD:0,focus:0,trigger:!1,target:-1,clocks:{},shots:0,biting:0,volley:null,recoil:0,pitch:0}),Yd(n,!1),t.practiceTank&&Af(n),Ul(t),Mg(n),n.fx.length=0,!0):!1}function Mg(n){let e=n.s,t=e.range.lane;if(e.spawned=0,t===0)for(let[i,r,s]of wM){let o=n.spawn(i);Object.assign(o,{x:r+e.player.x,z:s+e.player.z,a:0,cd:1e6,age:1,still:!0,speed:0,hp:7e3,maxHp:7e3,chargeCD:1e6})}else if(t===1)for(let i of SM)n.spawn(i);else{let i=n.spawn(vd[t-2]);Object.assign(i,{roar:1.3,hp:i.maxHp*4,maxHp:i.maxHp*4}),!e.player.x&&!e.player.z&&Object.assign(i,{x:0,z:-9.78,a:0}),i.kind==="ark"&&Pl(n,i,3)}e.spawnCD=1.45,e.total=e.foes.length}function wg(n,e){let t=n.s,i=t.range,r=i.frame%i.history.length;i.last+=i.damage-i.history[r],i.history[r]=i.damage,i.damage=0,i.frame++,i.dps=Math.round(i.last*.5),(t.foes.length===0||i.lane>1&&!t.foes.some(s=>vd.includes(s.kind)))&&(t.spawnCD-=e,t.spawnCD<=0&&(t.foes=[],Mg(n))),t.player.hp<t.player.maxHp&&t.player.invul<=0&&(t.player.hp=Math.min(t.player.maxHp,t.player.hp+e*4.7))}var Ss,wM,SM,Fl=qe(()=>{kl();ai();zl();wa();va();Jt();Ss=["Мишени","Стая","Царица","Звонарь","Владыка","Ковчег"];wM=[["beetle",0,-2.4],["demon",-.2,-4.32],["demon",.32,-6.4],["titan",0,-9.21],["wing",-3.33,-4.37],["demon",3.11,-4.61],["beetle",-2.91,2.67],["beetle",3.56,2.9]],SM=["skitter","beetle","wing","demon","horror","beetle","spitter","titan","skitter","demon","beetle","wing"]});function Sg(){return{ark:0,queen:0,herald:0,boss:0,hatch:0}}function Tg(n,e){let t=n.s,i=t.player,r=e.organ,s=i.organs,o=r==="boss"?1:Math.min(3,(s[r]||0)+1),a=s[r]===o;a&&(t.score+=900,t.rerolls=Math.min(3,t.rerolls+1)),s[r]=o,s.hatch=0;let l=lr[r].name+(a?" · +900 очков":o>1?" · Ур. "+o:"");n.open(e.grade,l,r),n.event("pulse",{x:i.x,z:i.z,r:3.84,color:lr[r].color})}function Ag(n,e,t,i){let r=e.organs;if(!r.queen||(r.hatch-=t,r.hatch>0||!e.trigger||!i||i.dead))return;r.hatch=6;let s=pt(e,i),o=38+n.s.wave*4+Math.min(96,n.s.front.best*.09);for(let a=0;a<=r.queen;a++)n.projectile(e,s+(a-r.queen*.5)*.304,o,13,22,"hive",i,1.08);n.event("burst")}function Eg(n,e){let t=e.organs.herald;if(!t)return;let i=3+t;n.s.shots=n.s.shots.filter(r=>r.kind!=="acid"&&r.kind!=="venom"||ee(e,r)>i*i?!0:(n.event("spark",{x:r.x,z:r.z,h:r.h,color:7399918}),!1)),n.event("pulse",{x:e.x,z:e.z,r:i,color:lr.herald.color})}function Cg(n,e){return e.organs.boss?(e.organs.boss=0,e.invul=2,e.hp=Math.ceil(.6*e.maxHp),n.event("number",{x:e.x,z:e.z,amount:e.hp,heal:!0}),n.event("pulse",{x:e.x,z:e.z,r:5,color:lr.boss.color}),n.notice("Второе дыхание · Сердце бьётся","evolve"),!0):!1}var lr,If=qe(()=>{xt();lr={ark:{name:"Шифратор",icon:"tower",color:8251900,info:n=>"Перезарядка приказов быстрее на "+n+" с."},queen:{name:"Выводок",icon:"bio",color:16760369,info:n=>"Раз в 6 с выпускает "+(n+1)+" самонаводящихся личинки."},herald:{name:"Отзвук",icon:"burst",color:5303551,info:n=>"Прыжок гасит вражеские снаряды в радиусе "+(n+3)+" м."},boss:{name:"Второе дыхание",icon:"heart",color:16729908,info:()=>"Один раз спасает от гибели и возвращает 60% здоровья."}}});function Pg(n,e,t,i){let r=i?fa(i):0,s=i&&vs(i).some(a=>!i.seen.includes(a.id)),o=n?.score||0;return`<div id="cover"></div><div id="embers"></div>
  ${Be("hq/drill",oe("medal")+"<b>Штаб</b><span>"+r+oe("star")+"</span>"+(s?"<i></i>":""),"home-hq")}
  <div class="tools">
    ${rn("audio",t.mute?"mute":"sound",t.mute?"Включить звук":"Выключить звук")}
    ${rn("settings","gear","Настройки")}
    ${document.fullscreenEnabled?rn("full","expand","На весь экран"):""}
  </div>
  <div class="home-panel${e?" with-save":""}">
    <h1>${U1()}</h1>
    <nav>
      ${Nn(e?"continue":"start",e?"Продолжить":"В бой")}
      ${e?Be("new",oe("restart")+"Новый бой","nav-link"):""}
      ${Be("sorties",oe("flare")+"Операции","nav-link")}
      ${Be("range",oe("cross")+"Полигон","nav-link")}
      ${Be("archive",oe("dossier")+"Досье","nav-link")}
      ${Be("help",oe("book")+"Как играть","nav-link")}
    </nav>
  </div>
  ${o?`<div class="best">${oe("medal")}<strong>${Rn(o)}</strong><i></i>Волна ${n.wave}${n.distance?" <i></i>"+Rn(n.distance)+" м":""}</div>`:""}`}function Lg(){let n=(e,t)=>`<div id="${e}" class="stick"><div class="axis"></div><div class="knob">${oe(t)}</div></div>`;return`<div class="top-left hud">
    <div class="health">${oe("health")}<strong id="currentHp">110</strong><small id="maxHp"> / 110</small><div class="bar"><i id="hpBar"></i></div></div>
    <div class="dna">${oe("bio")}<div class="bar"><i id="bioBar"></i></div><span id="amount"></span></div>
    <button class="gun-status" data-action="assembly" aria-label="Симбионт. Сменить основной выстрел">${oe("gun")}<b id="gunName"></b><b id="formCount"></b><span class="organs">${Object.keys(lr).map(e=>`<i id="mark-${e}" hidden>${oe(lr[e].icon)}</i>`).join("")}</span><span id="gunLevel"></span>${oe("next","open-gun")}</button>
  </div>
  <div class="top-mid hud">
    <button class="wave-label" data-action="map" aria-label="Карта фронта">${oe("map")}<span><b id="wave">Волна 01</b><span id="waveInfo"></span></span></button>
    <div class="bar"><i id="waveBar"></i></div>
    <div id="position"><b id="distance">0 м</b><span id="location"></span></div>
  </div>
  <div class="top-right"><div class="points hud"><b id="pts">0</b><span>${oe("kill")}<em id="kills">0</em></span></div>${rn("pause","pause","Пауза")}</div>
  <div id="combo"></div><div id="bossBar" hidden><strong id="chiefName"></strong><span id="weak"></span><div class="bar"><i></i></div></div>
  <div id="comms"></div><div id="signal"></div><div id="serviceAward"></div>
  <div id="alert" aria-live="polite"></div><div id="tips"></div>
  <div id="pad"><div class="zone" id="moveZone"></div><div class="zone" id="aimZone"></div>
    ${n("moveStick","move")}${n("aimStick","cross")}
    <button type="button" id="orders" data-action="orders" aria-label="Приказы отряду"><span id="radioIcon">${oe("team")}</span><em id="teamCount"></em><b id="orderLabel">Отряд</b></button>
    <button type="button" id="jump" aria-label="Прыжок">${oe("jump")}<span></span></button>
  </div>`}function ip(n){let e=(i,r,s)=>`<div class="setting"><b>${i}</b><div class="segments">${s.map(([o,a])=>Be("set/"+r+"/"+o,a,n[r]===o?"selected":"")).join("")}</div></div>`,t=(i,r,s=!1)=>`<div class="setting"><b>${i}</b>${Be("toggle/"+r,"<i></i>",!!n[r]!==s?"switch on":"switch",i)}</div>`;return`<article class="panel config">${Ig("Параметры","Настройки")}<div class="scroll">
    ${e("Графика","quality",[["auto","Авто"],["eco","Эко"],["normal","Норма"],["high","Высокая"]])}
    ${e("Рисунок","style",[["print","Плакат"],["light","Мягкий свет"]])}
    ${e("Камера","zoom",[["close","Ближе"],["mid","Средняя"],["far","Дальше"]])}
    ${e("Кнопки","size",[["small","Малые"],["mid","Обычные"],["large","Большие"]])}
    ${t("Автовыбор всех улучшений","autoPick")}${t("Автовыбор только параметров","autoStats")}${t("Звук","mute",!0)}${t("Музыка","music")}${t("Вибрация","vibrate")}${t("Тряска камеры","shake")}${t("Числа урона","numbers")}
    ${document.fullscreenEnabled?Be("full",oe(document.fullscreenElement?"shrink":"expand")+(document.fullscreenElement?"Свернуть":"На весь экран"),"minor"):""}
    <div class="install-row" hidden>${Be("install",oe("save")+"Установить игру","minor")}</div>
    <footer class="version"><span>Зимний фронт · 3.0.0</span><span id="offlineStatus"></span></footer>
  </div></article>`}function kg(){let n=(e,t,i)=>'<div class="hint">'+oe(e)+"<div><b>"+t+"</b><p>"+i+"</p></div></div>";return`<article class="panel help">${Ig("Приказ № 7","Путь к разлому")}
    <div class="scroll hints">
    ${n("map","Линия фронта","Вверх — к разлому. Чем дальше, тем опаснее враги и ценнее оружие. Вниз — к своим. Нажми на номер волны, чтобы открыть карту.")}
    ${n("team","Отряд","Кнопка над стрельбой открывает приказы и ставит бой на паузу. Зоя лечит, Грач ведёт огонь, Крот минирует поле. Если боец ранен, подойди за 18 с. В обороне отряд бьёт на 36% сильнее.")}
    ${n("medal","Штаб","Между боями трать звёзды на обучение. За волну и связь с постом дают по 2 ★, за босса 3 ★, за 25 убийств или спасение бойца 1 ★. Достижения открывают облики и редкие мутации.")}
    ${n("dna","Мутации","Открытые мутации выпадают на третьей карточке. Они сохраняются при обновлении выбора. За первое выполненное полевое задание в бою гарантирована редкая карточка. На полигоне нажми кнопку над стрельбой.")}
    ${n("flare","Операции","Для коротких боёв выбери «Операции» в меню. Удержи рацию восемь волн или свали трёх стражей и дойди до эвакуации за четыре минуты. Победа приносит 20 ★.")}
    ${n("flare","Задания и угрозы","Жёлтая стрелка ведёт к заданию. Оно добровольное. За успех получишь 6 ★, улучшение и готовую рацию. Подробности задания и условия волны есть в приказах.")}
    ${n("fast","Автовыбор","В настройках можно поручить автомату только прокачку параметров. Тогда новые формы, трофеи боссов и редкие мутации ты выбираешь сам. Кнопка «Параметры на авто» включит это прямо в бою.")}
    ${n("tower","Полевые посты","Войди в голубой круг для вызова авиации и лечения. В жёлтом круге забери оружие погибших. Каждый пост срабатывает один раз.")}
    ${n("move","Движение","Веди левый стик. В окопах получаешь на 22% меньше урона.")}
    ${n("cross","Стрельба","Нажми или держи правый стик для автонаводки. Потяни его, чтобы целиться вручную.")}
    ${n("jump","Прыжок","Кнопка над левым стиком. Перепрыгивай мешки, ежи и удары по земле.")}
    ${n("gun","Слияние","Подбирай золотое оружие и встраивай новые формы. Все 16 могут работать вместе. Особые пары указаны во вкладке «Сочетания». Нажми на оружие под здоровьем, чтобы сменить основной выстрел.")}
    ${n("cross","Выбрать цель","Открой оружие и найди нужную пару в «Сочетаниях». Отметь её целью. Как только откроется нужная форма, она появится первой при следующем улучшении.")}
    ${n("bolt","Сочетания","Лазер и огнемёт прошивают стаю горящими лучами. Пушка с «Кусакой» взрывает дальние цели и лечит тебя укусом вблизи.")}
    ${n("cross","Полигон","В главном меню можно собрать любое оружие. Вверху переключай мишени, стаю или босса. После поражения можно взять на полигон все найденные в бою формы. Рекорд не изменится.")}
    ${n("fast","Автовыбор","В настройках можно включить прокачку без пауз. Приоритет у новых форм и лечения при тяжёлом ранении. Выбранный тобой основной выстрел сохраняется.")}
    ${n("bio","Биомасса","Собирай зелёные останки, даже если врага убил союзник. Полная шкала даёт ещё один выбор.")}
    ${n("health","В тылу","У шлагбаума есть медпункт, который полностью лечит раз за волну. За каждым новым постом остаётся всё меньше защитников.")}
    ${n("kill","Боссы","Первый босс ждёт в 56 метрах от старта. Дальше — каждые 80 метров и на каждой пятой волне. Если бежать прямо, босс прыгнет наперерез. После прыжка или залпа он уязвим.")}
    ${n("shield","Контратака","В бесконечном бою после первого Ковчега подойди к Т-34 по жёлтой стрелке. Дави гнёзда гусеницами. Выстрел добавляет снаряд, прыжок заменяет таран. Испытай танк в разделе «Мутации» на полигоне.")}
    ${n("tower","Радиоразведка","В круге передатчика отпусти огонь на 2 секунды. Напарники прикроют, а по сигналу ударит авиация. После третьего Ковчега разведка и танковый прорыв могут идти подряд.")}
    ${n("flare","Ковчег","Каждые пять минут прилетает живой бомбардировщик. Подойди к голубому маяку или отдай боевой приказ. После пробития щита бей по сердцу. Ядро сокращает время между приказами.")}
    ${n("dna","Наследие боссов","Подбери светящееся ядро. Царица даёт рой личинок, Звонарь — защиту от снарядов при прыжке, Владыка — вторую жизнь. Эти способности остаются при смене оружия.")}
    <p class="key-guide">На компьютере — WASD, пробел и мышь. F — автоогонь, M — карта, E — оружие, Q — отряд, Esc — пауза.</p>
    </div>
  </article>`}function Dg(n){let e=ms(n.player,n.forms),t=i=>i.toLocaleString("ru-RU",{maximumFractionDigits:1});return`<article class="panel compact"><div class="eyebrow">${n.range?"ПОЛИГОН":"ВОЛНА "+li(n.wave)} &nbsp; / &nbsp; ${Pf(n.time)}</div><h2>Пауза</h2>
    <button class="pause-stats" data-action="assembly">${oe("gun")}${Dl(n.player.form,n.forms)} · ${n.forms.length}/${Mt.length} ${oe("next")}</button>
    <div class="combat-data"><span>Урон <b>${t(e.damage)}</b></span><span>Темп <b>${t(e.rate)}/с</b></span><span>Радиус <b>${t(e.range)} м</b></span></div>
    ${Nn("resume","Продолжить")}
    <div class="compact-links">${n.range?Be("lane",oe("cross")+Ss[n.range.lane],"minor"):Be("map",oe("map")+"Карта","minor")}${Be("settings",oe("gear")+"Настройки","minor")}${Be("help",oe("book")+"Как играть","minor")}</div>
    ${Be("home",n.range?oe("back")+"Выйти с полигона":oe("save")+"Сохранить и выйти","minor")}
  </article>`}function zg(){return`<article class="panel compact"><h2>Новый бой?</h2><p>Текущая попытка завершится. Штаб, звёзды, рекорд и досье сохранятся.</p>${Nn("start","В бой")}${Be("back","Отмена","minor")}</article>`}function Ug(n,e,t){let i=(r,s)=>"<div><strong>"+s+"</strong><small>"+r+"</small></div>";return`<article class="panel compact over">
    <div class="eyebrow">${t?"Новый рекорд":"Рекорд · "+Rn(e)}</div><h2>${ig(n)}</h2>
    <div class="score-total">${Rn(n.score)} <span>очков</span></div>
    <div class="stats">${i("Волна",n.wave)}${i("Убито",n.kills)}${i("Время",Pf(n.time))}${i("Рубеж",Rn(n.front.best)+" м")}</div>
    <div class="after-action">Постов ${n.front.posts} &nbsp; / &nbsp; Боссов ${n.bosses} &nbsp; / &nbsp; Серия ×${n.peak}</div>
    <div class="debrief">${oe("star")} +${n.tour.paid} &nbsp; · &nbsp; Заданий ${n.tour.missions} &nbsp; · &nbsp; Убито отрядом ${n.tour.team}</div>
    ${n.tour.news.length?'<div class="new-awards">'+n.tour.news.map(r=>Un.find(s=>s.id===r)?.name).join(" · ")+"</div>":""}
    ${Nn(n.sortie?"deploy/"+n.sortie.id:"start",n.sortie?"Повторить":"Ещё бой","restart")}<div class="compact-links">${Be("hq/"+(n.tour.news.length?"honors":"drill"),oe("medal")+"Штаб","minor")}${n.forms.length>1?Be("retryBuild",oe("gun")+"На полигон · "+n.forms.length+"/"+Mt.length,"minor"):""}${Be("home","В меню","minor")}</div>
  </article>`}function TM(n){let e=n%5*360,t=Math.floor(n/5)*160,i=window.LOCAL_ASSETS?.["img/pairs.webp"]||"img/pairs.webp";return'<svg class="hybrid-art" viewBox="0 0 360 160" aria-hidden="true"><svg width="360" height="160" viewBox="'+e+" "+t+' 360 160" overflow="hidden"><image width="1800" height="800" href="'+i+'"/></svg></svg>'}function Lf(n){let e=n.offering.map((r,s)=>{if(r.rare){let g=Lt[r.key],x='<span class="graphic">'+Ma(r.key)+"</span>";return Be("pick/"+s,'<span class="card-label">'+oe("dna")+"Мутация<em>№ "+li(s+1)+"</em></span>"+x+'<span class="card-text"><strong>'+g.name+"</strong><span>"+g.info+'</span></span><span class="card-foot">До конца боя'+oe("next")+"</span>","choice rare").replace("<button",'<button style="--accent:'+g.color+'"')}let o=Ye[r.key],a=oi[r.key],l=r.goal?"Цель":r.form?"Слияние":p1[r.grade],c=r.form?'<img draggable="false" alt="" src="'+(window.LOCAL_ASSETS?.["img/"+r.key+".webp"]||"img/"+r.key+".webp")+'">':oe(a.icon),h=r.form?o.info:"+"+String(r.bonus).replace(".",",")+a.unit+" "+a.stat,f=r.form?"Урон "+o.damage+" · "+o.range.toLocaleString("ru-RU")+" м":"Усиление",u=!1;if(r.form){let g=r.goal&&tr[n.prefer],m=(g&&(n.forms.includes(g.a)||n.forms.includes(g.b))?g:null)||to(r.key,[n.player.form])||to(r.key,n.forms),p=Mt.every(_=>n.forms.includes(_)||_===r.key);(p||m)&&(u=!0,l=p?"Полный симбиоз":m.name,c=TM(p?24:m.id),h=p?"Все 16 форм работают вместе. Основной ствол можно менять прямо в бою.":m.info,f=p?"16 из 16":"+ "+Ye[m.a===r.key?m.b:m.a].name)}let d=`<span class="card-label">${oe(r.goal?"cross":r.form?"dna":"star")}${l}<em>№ ${li(s+1)}</em></span>
    <span class="graphic"><span class="sunburst"></span>${c}</span><span class="card-text"><strong>${r.form?o.name:a.name}</strong><span>${h}</span></span>
    <span class="card-foot">${f}${oe("next")}</span>`;return Be("pick/"+s,d,"choice "+(r.form?"evolution":"modification")+(r.goal?" chosen":"")+(u?" paired":"")).replace("<button",'<button style="--accent:'+(r.form?o.color:d1[r.grade])+'"')}).join(""),t=n.organ&&lr[n.organ],i=t?`<div class="eyebrow">${t.info(n.player.organs[n.organ])}</div><h2>${n.source}</h2>`:`<div class="eyebrow">${n.source} &nbsp; / &nbsp; Ур. ${li(n.level+1)}</div><h2>${n.offering.some(r=>r.rare)?"Редкая мутация":n.offering.some(r=>r.form)?"Что присоединить?":"Что усилить?"}</h2>`;return`<article class="upgrade"><div class="upgrade-head${t?" gifted":""}">${i}</div><div class="choices">${e}</div>
    <div class="options">${n.level>=10&&Cl(n)?Be("quick",oe("fast")+"Параметры на авто","minor quick"):`<span>${oe("gun")}${Ye[n.player.form].short||Ye[n.player.form].name} · ${n.forms.length}/${Mt.length}</span>`}${n.rerolls?Be("roll",oe("restart")+"Обновить · "+n.rerolls,"minor"):"<span>Замена использована</span>"}</div>
  </article>`}function rp(n){return tr.map(t=>({...t,count:Number(n.forms.includes(t.a))+Number(n.forms.includes(t.b))})).sort((t,i)=>i.count-t.count)}function AM(n,e,t){let i=e.id===t.id,r=s=>'<i class="'+(n.forms.includes(s)?"known":"")+'">'+Ye[s].name+"</i>";return Be("links/"+e.id,"<b>"+e.name+(n.prefer===e.id?oe("cross"):e.count===2?oe("star"):"")+"</b><em>"+r(e.a)+" + "+r(e.b)+"</em><small>"+e.info+"</small>","recipe"+(e.count===2?" linked":"")+(i?" fitted":"")).replace("<button",'<button aria-pressed="'+i+'"')}function EM(n,e,t){if(t)return e?"Нажми «Испытать», чтобы стрелять этой парой.":"Нажми на форму для смены ствола. Кнопки + и − меняют состав.";if(e){let i=El(n,e);if(!i)return"Обе формы уже в оружии. Звезда отмечает активные сочетания.";let r=Ye[i].wave,s=n.prefer===e.id,o=r>ef(n)?"Волна "+r+" или "+xl[r-1]+" м":"В следующем выборе";return'<div class="pin-row">'+Be("pin/"+e.id,oe("cross")+(s?"Отменить цель":"Выбрать цель"),s?"pin active":"pin")+"<span><b>"+Ye[i].name+"</b><br>"+o+"</span></div>"}return El(n)?Be("links/"+n.prefer,oe("cross")+"Цель · "+tr[n.prefer].name+oe("next"),"show-goal"):n.forms.length===1?"Собирай оружие. Наметь цель во вкладке «Сочетания».":"Все свойства действуют вместе. Нажми на форму, чтобы сменить основной выстрел."}function Ng(n,e=null){let t=n.player,i=n.forms.length,r=i+"/"+Mt.length,s=!!n.range,o=(s?Mt:n.forms.slice().reverse()).map(u=>{let d="img/"+u+".webp",g=window.LOCAL_ASSETS?.[d]||d,x=n.forms.includes(u),m=Be("core/"+u,`<img src="${g}" alt="" draggable="false"><span><b>${Ye[u].name}</b><small>${cg[u]}</small></span>${oe(u===t.form?"star":"next")}`,"part"+(u===t.form?" fitted":"")).replace("<button",'<button aria-pressed="'+(u===t.form)+'"');if(!s)return m;let p=u==="rifle"?'<span class="fixed-base">'+oe("gun")+"</span>":Be((x?"detach/":"attach/")+u,x?"−":"+","toggle-module",(x?"Снять ":"Добавить ")+Ye[u].name);return'<div class="module-slot'+(x?" fitted-part":"")+'">'+m+p+"</div>"}).join(""),a=ms(t,n.forms),l=rp(n),c=l.filter(u=>u.count===2).length,h=e?l.map(u=>AM(n,u,e)).join(""):o,f=u=>u.toLocaleString("ru-RU",{maximumFractionDigits:1});return`<article class="workshop${s?" practice":""}">
    <div class="bench-head">${Rg()}<b>${e?"Образец":s?"Полигон":"Симбионт"}</b><span>${oe("dna")}${e?c+"/"+l.length:r}</span></div>
    <div class="assembly-preview" id="benchDrag" aria-label="Модель оружия. Проведи пальцем, чтобы повернуть"></div>
    <div class="loadout">
      <h2>${e?e.name:Dl(t.form,n.forms)}</h2>
      <div class="spec">${e?s?"Пробная сборка":e.count===2?"Уже действует":e.count?"Собрана 1 из 2 форм":"Нужно собрать обе формы":"Урон "+f(a.damage)+" · "+f(a.rate)+"/с · "+f(a.range)+"&nbsp;м"}</div>
      ${Nn(s?"testGun":"resume",s?"Испытать":"К бою")}
    </div>
    <section class="build-list">
      <div class="segments tabs">${Be("loadout",s?"Сборка":"Моё оружие",e?"":"selected")}${Be("links","Сочетания",e?"selected":"")}</div>
      ${s&&!e?'<div class="range-tools">'+Be("rangeGenes","Мутации"+(n.tour.genes.length?" ×"+n.tour.genes.length:""))+Be("all","Все 16 форм")+Be("strip","Сбросить")+"</div>":""}
      <div class="assembly-hint">${EM(n,e,s)}</div>
      <div class="scroll" id="components">${h}</div>
    </section>
  </article>`}function Fg(n,e){let t=oo.indexOf(n),i=Ye[n],r=nn[n],s=i?"Арсенал":r?"Бестиарий":"Боец",o=i?i.name:r?r.name:"Стрелок",a=i?"Урон "+i.damage+" · "+i.rate.toLocaleString("ru-RU")+" выстр./с · "+i.range.toLocaleString("ru-RU")+" м":r?"Базовое здоровье "+r.hp+" · Урон "+r.damage:"Красная армия · 1944 год",l=i?i.info:r?CM[n]:"Красноармеец Громов нашёл в окопе автомат. Когда он потянулся к затвору, на ствольной коробке открылся глаз. С тех пор они сражаются вместе.",c=(h,f,u)=>Be("jumpTo/"+h,f,u?"selected":"");return`<div id="dragModel"></div><div class="archive-head">${rn("home","back","В меню")}
    <div class="segments">${c("hero","Боец",n==="hero")}${c("rifle","Арсенал",i)}${c("beetle","Бестиарий",r)}</div></div>
    <div class="archive-info"><div class="eyebrow">${s} &nbsp; / &nbsp; ${li(t+1)} – ${li(oo.length)}</div>
    <h2>${o}</h2><p>${l}</p><div class="data">${a}</div>
    ${i?'<div class="found">'+oe(e.includes(n)?"star":"eye")+(e.includes(n)?"Испытано в бою":"Волна "+i.wave+(i.wave>1?" или рубеж "+xl[i.wave-1]+" м":""))+"</div>":""}
    <div class="pager">${rn("previous","prev","Предыдущая модель")}${i?Be("range/"+n,"Испытать","minor"):""}${rn("next","next","Следующая модель")}</div></div>
    <div class="drag-note${i?" weapon-note":""}">${oe("rotate")}Вращай · Коснись для атаки</div>`}var $e,Rn,li,Pf,Be,rn,Nn,Rg,Ig,oo,CM,_a=qe(()=>{so();Hi();Xd();qd();Fl();Jt();If();oa();zl();ai();$e=n=>document.getElementById(n),Rn=n=>Math.floor(n).toLocaleString("ru-RU"),li=n=>String(n).padStart(2,"0"),Pf=n=>li(Math.floor(n/60))+":"+li(Math.floor(n%60)),Be=(n,e,t="",i="")=>'<button type="button" data-action="'+n+'" class="'+t+'"'+(i?' aria-label="'+i+'" title="'+i+'"':"")+">"+e+"</button>",rn=(n,e,t)=>Be(n,oe(e),"square",t),Nn=(n,e,t="play")=>Be(n,oe(t)+"<span>"+e+"</span>","primary"),Rg=()=>rn("back","close","Закрыть"),Ig=(n,e)=>'<header class="head"><div><div class="eyebrow">'+n+"</div><h2>"+e+"</h2></div>"+Rg()+"</header>";oo=["hero",...Mt,...Object.keys(nn)],CM={beetle:"Идёт по земле и режет жвалами. Двигайся вбок, когда он разводит челюсти.",skitter:"Меньше и быстрее жнеца. Прорывается в тыл и атакует стаей.",wing:"Перелетает через заграждения и атакует даже самолёты. Уклоняйся от фиолетовых сгустков.",demon:"Рывком сокращает дистанцию. Отойди до удара когтями.",spitter:"Извергает едкую кислоту с дальней дистанции. Смотри за зелёными снарядами.",horror:"Парит над землёй. Поднимает щупальца перед ударом по площади.",titan:"Тяжёлый демон. Бьёт по земле обеими лапами. Перепрыгни удар или покинь круг.",ark:"Каждые пять минут над фронтом появляется живой бомбардировщик. Отдай боевой приказ или постой у маяка, чтобы обнажить сердце. С отрядом маяк заряжается быстрее.",queen:"Выпускает бегунов и плюётся веером. Когда раскрывает надкрылья, попадай в светлую кладку — урон выше на 75%.",herald:"Удар звона проходит по линии из пяти кругов. Беги поперёк или прыгай, затем стреляй в открытый глаз.",boss:"Выходит из разлома на каждой пятой волне. Бьёт по площади и выпускает кольцо снарядов."}});function Og(n,e,t,i){e.length||e.push(...t);let r=e.filter(s=>!i.includes(s));return r.length||(e.splice(0,e.length,...t),r=e.filter(s=>!i.includes(s))),e.splice(e.indexOf(r[Math.floor(n.rng()*r.length)]),1)[0]}function op(n){let e=n.s,t=sp(e),i=e.wave,r=t.threats;if(t.threats=[],t.shock=0,t.hazard=6.2,t.larvae=0,i<=1||e.range)return;let s=Object.keys(cr),o=i>=12?2:1;for(let a=0;a<o;a++){let l=t.threats.some(c=>["sky","rush","swarm","irons"].includes(c))?["sky","rush","swarm","irons"]:[];t.threats.push(Og(n,t.mix,s,[...r,...t.threats,...l]))}t.threats.includes("swarm")&&(e.total+=Math.min(74,Math.floor(e.total*.4))),n.event("threat")}function Bg(n,e,t,i){let r=n.s,s=r.ops;return!s||i||Ve(e)||r.range?e:s.threats.includes("rush")&&t%3===1?"skitter":s.threats.includes("sky")&&t%3!==0?t%5===1?"horror":"wing":s.threats.includes("swarm")&&t%4!==1?t%2?"beetle":"skitter":s.threats.includes("irons")&&t%8<2?"titan":s.threats.includes("hatch")&&t%6===0?"demon":e}function Hg(n,e,t,i){let r=n.s,s=r.ops?.threats;!s?.length||i||Ve(e.kind)||r.range||(s.includes("rush")&&t%3===1&&(e.z=Math.min(45.4,r.player.z+9.2),e.x=Ne(r.player.x+Math.sign(-r.player.x||1)*(t%2?5:-5),-Fi,Fi),ee(r.player,e)<56&&(e.z=r.player.z-9),e.hunter=!0),s.includes("swarm")&&(e.maxHp=e.hp=Math.ceil(e.hp*.76)),s.includes("carapace")&&t%3===0&&(e.armor=!0),s.includes("venom")&&t%3===1&&(e.bomb=!0),s.includes("fury")&&(e.fury=!0),s.includes("hatch")&&["titan","demon","horror"].includes(e.kind)&&(e.nest=!0))}function Vg(n,e){let t=n.s,i=t.ops,r=i.job;if(e.kind==="ark"&&!t.sortie){let s=t.tour.arks+1;i.intercept=s>=3&&s%2?"breakthrough":s%2?"armor":"recon",r||(i.next=t.time+4)}r?.id==="prey"&&e.id===r.target&&(r.done=!0),r?.id==="arena"&&ee(t.player,r)<r.r*r.r&&r.n++,e.bomb&&ee(e,t.player)<64&&t.strikes.push({source:-5,x:e.x,z:e.z,r:2.63,life:1.16,span:1.16,damage:9+Math.round(t.wave*1.48)}),e.nest&&i.larvae<Math.min(23,4+t.wave)&&t.foes.length<41&&t.phase==="fight"&&(i.larvae++,(i.queued??(i.queued=[])).push({x:e.x,z:e.z}))}function IM(n,e){let t=n.s,i=t.player,r=t.ops;if(r.queued?.length){for(let s of r.queued){if(t.foes.length>=42)break;let o=n.spawn("skitter");t.total++,Object.assign(o,s),o.hp=Math.ceil(.52*o.hp),ut(o)}r.queued.length=0}if(!(t.phase!=="fight"||!r.threats.length)){if(r.shock>0&&(r.shock=Math.max(0,r.shock-e),!r.shock)){let s=t.allies.some(o=>o.kind!=="plane"&&!o.dead&&!o.down&&ee(i,o)<14.44);s||n.hurt(i,14+Math.round(t.wave*1.41)),n.event("pulse",{x:i.x,z:i.z,r:7,color:s?7536625:16734353})}if(r.hazard-=e,!(r.hazard>0)){if(r.hazard=7.8,r.threats.includes("rain")){let s=(i.dx||0)>0?1:-1;for(let o=-3;o<=3;o++){let a=1.55+o*.176;t.strikes.push({x:i.x+s*o*2.81,z:i.z,r:2.26,span:a,life:a,source:-5,damage:17+t.wave*2})}n.event("warning")}r.threats.includes("pulse")&&(r.shock=3,n.notice("Разряд! К своим или в прыжок","danger"),n.event("warning"))}}}function Sa(n,e,t,i=0,r=.93){let s=n.s;for(let a=0;a<40;a++){let l=i+(a<14?n.rng()-.5:a*2.39996),c=e.x+Math.sin(l)*t,h=e.z-Math.cos(l)*t;if(!(h>45.4-2||Math.abs(c)>Fi-2||!pn(c,h,r))&&!s.allies.some(f=>f.kind==="tank"&&Et(f.x-c,f.z-h)<10))return{x:c,z:h}}let o={x:e.x,z:e.z-t,h:0,r};return ut(o),{x:o.x,z:o.z}}function PM(n,e){let t=n.s,i=t.player,r=sp(t);if(r.job||t.range||t.sortie||t.phase==="dead"||(!e&&r.intercept&&(e=r.intercept,r.intercept=null),e??(e=r.count?Og(n,r.bag,RM,[r.last]):"help"),!Object.prototype.hasOwnProperty.call(gn,e)))return!1;let s=e==="armor"||e==="breakthrough",o=s?54:e==="train"?41:e==="prey"?31:34,a=Sa(n,i,e==="help"?6.2:e==="train"?5:8.4,n.rng()<.5?-.61:.61,e==="train"||s?1.74:.89),l=r.job={id:e,...a,until:t.time+o,r:2,n:0,need:1,hold:0};if(r.last=e,r.count++,e==="help"&&(l.need=2),e==="mast"&&(l.r=3.16,l.need=8),e==="arena"&&(l.r=4.55,l.need=8),e==="flag"&&(l.need=2,l.finish=Sa(n,l,15,Math.PI*.76)),s&&(l.need=e==="armor"?3:5,l.ride=!1,l.r=2.48),e==="recon"&&(l.r=3.28,l.need=2),e==="eggs"||e==="towers"){l.need=e==="eggs"?2:3,l.r=2.1,l.points=[a];for(let c=1;c<l.need;c++){let h=Sa(n,l.points.at(-1),7.8,c===1?-1.28:1.26);l.points.push(h)}}if(e==="train"){l.r=5,l.need=13;let c=n.ally("tank",l.x,l.z);c.convoy=!0,c.travel=0,c.baseAngle=c.a=c.turret=Math.PI,c.hp=c.maxHp=Math.round(490*(1+t.wave*.22)),l.target=c.id}return n.event("dispatch",{id:e}),n.event("radio"),!0}function Gg(n){let e=n.s,t=e.ops?.job;e.range||e.foes.some(i=>i.kind==="ark"&&!i.dead)||t?.id!=="eggs"||ee(e.player,t)>t.r**2||t.n>=t.need||(n.event("blast",{x:t.x,z:t.z,r:2.4,style:"bile"}),t.n++,t.n<t.need&&Object.assign(t,t.points[t.n]))}function kf(n){let e=n.id==="flag"&&n.n?"Доставь пакет":gn[n.id].short;if(n.id==="prey")return"К цели ближе 6 м";if(n.ride)return"Таран гнёзд "+n.n+"/"+n.need;if((n.id==="recon"||n.id==="breakthrough")&&n.inCircle)return"Отпусти огонь · "+Math.floor(n.hold*50)+"%";if(n.id==="breakthrough"||n.id==="armor"||n.id==="flag")return e;let t=["train","mast","help"].includes(n.id);return e+" "+Math.min(n.need,Math.floor(n.n))+"/"+n.need+(t?" с":"")}function Ol(n,e){var s;let t=n.s,i=t.ops,r=i.job;if(r.id==="train"){let o=t.allies.find(a=>a.id===r.target);o&&(o.convoy=!1,o.depart=t.time+9)}if(i.job=null,i.next=t.time+(i.intercept?4:(e?23:15)+n.rng()*9),!e){n.notice("Сигнал потерян","info");return}if(t.tour.missions++,t.score+=1250+t.wave*90,r.id==="help"&&t.tour.rescues++,r.ride||r.id==="help"||r.id==="flag"||r.id==="train")sr(n);else for(let o of t.allies)$n(o)&&(o.hp=Math.min(o.maxHp,o.hp+.3*o.maxHp));t.unit.ready=t.time,t.rerolls=Math.min(3,t.rerolls+1),(s=t.tour).guarantee||(s.guarantee=t.tour.missions%5===1||!!r.ride),Bi(n),n.event("success",{id:r.id}),n.event("radio"),n.open(3,gn[r.id].name+" · +6 ★")}function Wg(n,e){let t=n.s,i=t.player,r=sp(t);if(t.range||i.dead||(IM(n,e),t.offering||i.dead||t.sortie))return;let s=r.job;if(t.foes.some(a=>a.kind==="ark"&&!a.dead)){s&&(s.until+=e,s.ride&&i.ride&&(i.ride.until+=e));return}if(!s){t.time>r.next&&!t.foes.some(a=>Ve(a.kind))&&PM(n);return}if(s.done||s.n>=s.need){Ol(n,!0);return}if(t.time>=s.until||ee(s,i)>65**2&&s.id!=="prey"){Ol(n,!1);return}let o=ee(i,s)<=s.r*s.r;if(s.ride){if(!i.ride){Ol(n,!1);return}o&&(n.blast(s.x,s.z,4.65,230*rr(t),!0,"bile"),++s.n<s.need&&Object.assign(s,Sa(n,i,11.2,s.n%2?.89:-.89,1.44)))}else if(s.id==="armor"||s.id==="breakthrough"||s.id==="recon"){let a=s.id!=="armor";s.inCircle=o,s.hold=o&&!i.trigger?s.hold+e:0,o&&(!a||s.hold>=2)&&(a&&(t.front.air={x:s.x,z:s.z,age:0,pass:0},t.unit.ready=t.time,n.event("radio"),n.notice("Сигнал принят · Авиация в пути","radio")),s.hold=0,s.inCircle=!1,s.id==="recon"?++s.n<s.need&&Object.assign(s,Sa(n,s,12.56,.33)):(Af(n,s.id==="armor"?35:48),s.ride=!0,s.r=2.31,s.until=i.ride.until,Object.assign(s,Sa(n,i,10.4,-.66,1.45))))}else if(s.id==="train"){let a=t.allies.find(l=>l.id===s.target&&!l.dead);if(!a){Ol(n,!1);return}if(o){s.n+=e;let l=a.x,c=a.z;if((s.steer||0)<=t.time){s.steer=t.time+.43;let h=[0,.43,-.43,.89,-.89,1.39,-1.39].find(f=>pn(l+Math.sin(f)*1.86,c-Math.cos(f)*1.86,1.52));a.baseAngle=Math.PI-(h??0)}a.z-=e*1.68*Math.cos(Math.PI-a.baseAngle),a.x+=e*1.68*Math.sin(a.baseAngle),ut(a),a.homeX=s.x=a.x,a.homeZ=s.z=a.z}}else if(s.id==="prey"){if(!s.target&&t.foes.length<42&&t.phase==="fight"){let l=n.spawn("titan");t.total++,l.elite=!0,l.armor=!0,l.marked=!0,l.hunter=!0,l.hp=l.maxHp=Math.ceil(l.maxHp*2.22),s.target=l.id}let a=t.foes.find(l=>l.id===s.target);a&&(s.x=a.x,s.z=a.z,s.r=6)}else s.id==="help"||s.id==="mast"?o&&(s.n+=e):s.id==="flag"&&o?(s.n||(Object.assign(s,s.finish),n.notice("Неси пакет связисту","radio")),s.n++):s.id==="towers"&&(s.hold=o?s.hold+e:0,s.hold>=1&&(n.event("pulse",{x:s.x,z:s.z,r:3,color:16769668}),s.hold=0,s.n++,s.n<s.need&&Object.assign(s,s.points[s.n])));s.n>=s.need&&Ol(n,!0)}var gn,cr,sp,RM,Ta=qe(()=>{xt();Jt();Nr();kl();Hi();gn={help:{name:"Живой голос",icon:"health",brief:"Подойди к раненому и прикрывай его 2 с. Он пополнит отряд.",short:"Спаси бойца"},mast:{name:"Длинная волна",icon:"tower",brief:"Удерживай круг у рации 8 с. Когда выбегаешь, передача прерывается.",short:"Удержи рацию"},eggs:{name:"Разорить гнездо",icon:"bio",brief:"Прыгни на каждую кладку. Уничтожить яйца можно только ударом при приземлении.",short:"Прыгни на кладку"},flag:{name:"Важный груз",icon:"dossier",brief:"Подбери документы на месте крушения и доставь их связисту. С грузом бежишь медленнее.",short:"Забери документы"},prey:{name:"Красная метка",icon:"cross",brief:"Уничтожь меченого Костолома. Дальние попадания гасятся панцирем. Подойди ближе 6 м.",short:"Убей меченого"},train:{name:"Броня на ходу",icon:"shield",brief:"Сопровождай Т-34 в голубом круге 13 с. Он стреляет по врагам и ждёт тебя у края зоны.",short:"Сопровождай Т-34"},towers:{name:"Разомкнуть цепь",icon:"bolt",brief:"Подойди к каждому из трёх детонаторов. Задержись в круге на секунду, чтобы обезвредить заряд.",short:"Обезвредь заряды"},recon:{name:"Радиоразведка",icon:"tower",brief:"Найди два передатчика. В каждом круге отпусти огонь на 2 секунды. Отряд прикрывает, а по сигналу прилетает авиация.",short:"Ищи передатчик"},armor:{name:"Контратака",icon:"shield",brief:"Подойди к Т-34. Раздави танком три гнезда. Левый стик ведёт машину, правый стреляет, кнопка прыжка включает таран.",short:"Садись в Т-34"},breakthrough:{name:"Стальной грозой",icon:"flare",brief:"Перехвати сигнал в круге, отпустив огонь на 2 секунды. Затем веди Т-34 на гнёзда. Вместо прыжка — таран.",short:"Перехвати сигнал"},arena:{name:"Котёл",icon:"burst",brief:"Уничтожь 8 врагов, пока находишься в круге. Убийства напарников тоже в счёт.",short:"Бей из круга"}},cr={rush:{name:"Прорыв",info:"Бегуны атакуют с тыла. Прикрой спину."},sky:{name:"Налёт",info:"В небе тени и ловчие. Уходи от залпов."},carapace:{name:"Броня",info:"Враги со щитом получают полный урон с 6 м."},hatch:{name:"Выводок",info:"Из тяжёлых врагов выходят бегуны."},fury:{name:"Бешенство",info:"Раненые враги ускоряются вдвое."},rain:{name:"Огневой вал",info:"Перепрыгивай цепочки разрывов."},venom:{name:"Мёртвая кровь",info:"Меченые тела взрываются через секунду."},swarm:{name:"Тучи",info:"Больше мелких врагов, меньше брони."},pulse:{name:"Грозовой фронт",info:"Пережди разряд возле своего отряда или в прыжке."},irons:{name:"Тяжёлая рота",info:"Костоломы идут парами. Не стой под ударом."}},sp=n=>n.ops??(n.ops={job:null,last:"",bag:[],next:n.time+14,threats:[],mix:[],count:0}),RM=Object.keys(gn).filter(n=>!["armor","breakthrough"].includes(n))});function qg(n){let e=n.ops.job,t=n.front,i=n.player,r=nf(n),s=n.foes.find(u=>Ve(u.kind)),o=s?s.kind:Rr[t.gate%Rr.length],a=s?Hl(i,s):Math.max(0,Math.ceil(Zo(t.gate)+i.z)),l=(u,d,g,x)=>'<div class="dispatch">'+oe(u)+"<div><b>"+d+"</b><em>"+g+" м</em><small>"+x+"</small></div></div>",c=r.kind==="medic",h=c?"Полное лечение":r.kind==="radio"?"Выживших "+cs(n,r.i)+" · Вызов авиации":"Связи нет · Забрать оружие",f=s?"В бою · Уязвим после залпа":a?"Следующий рубеж":"Ждёт на рубеже";return`<article class="atlas">
    <div class="sheet"><canvas id="chart" role="img" aria-label="Линия фронта. Красная звезда — боец, треугольники — противники, синие точки — союзники"></canvas>
      <div class="map-keys">${rn("chart/-1","prev","К блокпосту")}${rn("chart/0","cross","К бойцу")}${rn("chart/1","next","Вперёд")}</div>
    </div>
    <div class="report"><header><div><div class="eyebrow">Карта фронта</div><h2>${ls(i.z)}</h2></div>${rn("back","close","Закрыть")}</header>
    <section>
      ${l(c?"health":r.kind==="radio"?"tower":"gun",r.label,Hl(i,r),h)}
      ${l("kill",nn[o].name,a,f)}
      ${n.sortie?l(or[n.sortie.id].icon,or[n.sortie.id].name,Hl(i,n.sortie),ya(n)):e?l(gn[e.id].icon,gn[e.id].name,Hl(i,e),kf(e)+" · "+Math.ceil(e.until-n.time)+" с"):c?l("ground","Передовая",Math.max(0,Math.round(i.z)),"Выше по карте · К разлому"):l("health","Медпункт",Hl(i,jt),t.medWave===n.wave?"Закрыт до следующей волны":"Внизу карты · У шлагбаума")}
    </section>
    <div class="logbook"><span>Рубеж <b>${Rn(t.best)} м</b></span><span>Посты <b>${t.posts}</b></span><span>Боссы <b>${n.bosses}</b></span></div>
    ${Nn("resume","К бою")}
    </div></article>`}function Df(n,e=0){let t=document.getElementById("chart");if(!t)return;let i=t.clientWidth,r=t.clientHeight;if(!i||!r)return;let s=Math.min(2,Math.max(1.38,window.devicePixelRatio||1));t.width=Math.floor(i*s),t.height=Math.floor(r*s);let o=t.getContext("2d",{alpha:!1});o.scale(s,s);let a=n.player,l=n.front,c=Math.min(i/98,r/112),h=Ne(Math.min(i/29,r/24),11,20),f=Math.min(45.4+8-r*.5/c,a.z-9),u=Math.min(-l.best-51,-Zo(l.gate)-18),d=f<45.4+8-r*.5/c-1?-Math.ceil((45.4+8-r*.5/c-f)/60):0,g=Math.max(0,Math.ceil((f-u)/60));e=Ne(e,d,g);let x=Math.max(u,Math.min(45.4+8-r*.5/c,f-e*60)),m=i*.5,p=U=>m+c*U,_=U=>r*.5+(U-x)*c,M=x-r*.5/c,v=x+r*.5/c,T=document.querySelectorAll(".map-keys button");T[0].disabled=e<=d,T[1].disabled=e===0,T[2].disabled=e>=g;let y=(U,z,$=1,J=null)=>{o.beginPath();for(let[ie,xe]of U)o.lineTo(ie,xe);J&&(o.closePath(),o.fillStyle=J,o.fill()),z&&(o.strokeStyle=z,o.lineWidth=$,o.stroke())},w=(U,z,$,J,ie=1,xe="left",Ie=!1,rt="Mono")=>{o.font=(rt==="Os"?"700 ":"600 ")+Math.round(h*ie)+"px "+rt+",sans-serif",o.textAlign=xe,o.textBaseline="middle";let Qe=o.measureText(U).width;if(Ie){let Z=xe==="left"?z:xe==="right"?z-Qe:z-Qe*.5;o.fillStyle=Ie===!0?hi:Ie,o.fillRect(Z-4,$-h*.74*ie,Qe+8,h*1.48*ie)}o.fillStyle=J,o.fillText(U,z,$+.4)},E=(U,z,$,J,ie,xe=1)=>{o.beginPath(),o.arc(U,z,$,0,me),J&&(o.fillStyle=J,o.fill()),ie&&(o.lineWidth=xe,o.strokeStyle=ie,o.stroke())},b=si(36151);o.fillStyle=hi,o.fillRect(0,0,i,r),o.fillStyle="#99825420",o.fillRect(0,0,p(-30.5),r),o.fillRect(p(30.5),0,i,r);for(let U of[-1,1])for(let z=0;z<5;z++){let $=[];for(let J=0;J<=r+8;J+=6){let ie=J-x*c,xe=p(U*(34+z*5+Math.sin(.03*ie+U)*3.5+Math.cos(.059*ie)*1.5+Math.sin(.017*ie+z)*1.3));$.push([xe,J])}y($,"#9173463a",.86)}for(let U=-Math.ceil(i/c/20)*10;U<i/c/2;U+=10)y([[p(U),0],[p(U),r]],"#41626b33",.86);for(let U=Math.floor(M/10)*10;U<v+1;U+=10)y([[0,_(U)],[i,_(U)]],"#41626b38",.86),U%20===0&&_(U)>48&&_(U)<r-16&&w(U>0?"−"+U:String(-U),i-9,_(U)-h*.57,"#635641b5",.78,"right");let S=Gt(v),R=Gt(M),P=[];for(let U=M-1;U<=Math.min(45.4,v+2);U+=1.1)P.push([p(Ir(U)),_(U)]);y(P,"#64513192",c*2.61),y(P,"#f6e7c2",c*1.68),_(-45)>-c*11&&_(-45)<r+c*11&&(y([[p(-30.5),_(Tn(-30.5))],[p(30.5),_(Tn(30.5))]],ci,c*1.36),o.setLineDash([c*2,c*2]),y([[p(-30.5),_(Tn(-30.5))],[p(30.5),_(Tn(30.5))]],hi,c*.8),o.setLineDash([]));for(let U=S;U<=R;U++){let z=An(U);for(let[ae,ve,Te]of z.craters)E(p(ae),_(ve),Te*c*.76,"#503a2834","#66402449");for(let ae of z.segments){let ve=p(ae.x),Te=_(ae.z),st=[[ve,Te],[ve+ae.dx*ae.len*c,Te+ae.dz*ae.len*c]];y(st,Bl,c*1.81),y(st,hi,c*.72)}for(let ae of z.obstacles){let ve=ae.r*c;o.save(),o.translate(p(ae.x),_(ae.z)),o.rotate(-ae.yaw),ae.kind==="sacks"?y([[-ve,0],[ve,0]],ci,c*.92):ae.kind==="hedgehog"||ae.kind==="rib"?(y([[-ve,-ve],[ve,ve]],Bl,1.36),y([[ve,-ve],[-ve,ve]],Bl,1.36)):ae.kind==="pine"||ae.kind==="birch"?E(0,0,ve*3,"#67805960","#49645194"):ae.kind==="bunker"?E(0,0,ve,ci,hi,1.2):(o.fillStyle=ae.kind==="wreck"?"#704736":ae.kind==="spine"?"#992b1a":ci,o.fillRect(-ve*.67,-ve,ve*1.34,ve*2)),o.restore()}if(!z.post)continue;let $=z.post,J=p($.x),ie=_($.z),xe=Math.sign($.x),Ie=ri(n,U).used,rt=cs(n,U),Qe=Ie?"#83755f":rt?Xg:Bl;E(J,ie,h*.627,hi,Qe,1.63),o.fillStyle=Qe,o.fillRect(J-h*.31,ie-h*.31,h*.62,h*.62);let Z=p(xe*16);y([[J,ie],[Z-xe*3,ie+h*.28]],Qe,1.52);let K="Пост "+$.number+(Ie?" ✓":rt?"":" ×");ie>0&&ie<r&&w(K,Z,Ne(ie+h*.28,h*1.29,r-h*1.23),Ie?Qe:hi,.99,xe<0?"right":"left",Ie?hi:Qe,"Os")}if(_(45.4)<r+5){let U=_(45.4);y([[p(-30.5),U],[p(30.5),U]],ci,c*1.85),o.setLineDash([c*2,c*2]),y([[p(-30.5),U],[p(30.5),U]],hi,c*1.84),o.setLineDash([]),w("БЛОКПОСТ",p(-7),U-h,ci,.91,"right",!0,"Os");let z=p(jt.x),$=_(jt.z);y([[z-h*.44,$],[z+h*.44,$]],Or,h*.37),y([[z,$-h*.44],[z,$+h*.44]],Or,h*.37)}for(let U=Math.max(0,Math.floor((-v-56)/80));U<=(-M-56)/80;U++){let z=_(-Zo(U));o.setLineDash([6,5]),y([[0,z],[i,z]],U<l.gate?Bl:Or,1.42),o.setLineDash([]),U>=l.gate&&w(nn[Rr[U%Rr.length]].name.toUpperCase(),p(6.4),Ne(z,h*1.36,r-h*1.41),hi,.88,"left",Or,"Os")}for(let U of n.allies)!U.dead&&U.kind!=="plane"&&E(p(U.x),_(U.z),U.kind==="tank"?h*.353:h*.206,Xg,hi,.736);for(let U of n.foes){let z=p(U.x),$=_(U.z),J=h*(Ve(U.kind)?.81:.328);y([[z-J,$-J*.81],[z+J,$-J*.81],[z,$+J]],hi,1,Or)}if(n.ops.job||n.sortie){let U=n.ops.job||n.sortie,z=p(U.x),$=_(U.z);E(z,$,h*.78,n.sortie?"#77efa9":"#ffcf66",ci,1.6),w("!",z,$,ci,.99,"center",!1,"Os")}let k=p(a.x),O=_(a.z),G=h*1.03;E(k,O,G*1.23,hi,Or,1.6);let V=[];for(let U=0;U<10;U++){let z=U*me/10,$=U%2===0?G:G*.442;V.push([k+$*Math.sin(z),O-$*Math.cos(z)])}y(V,Or,.91,Or),o.fillStyle="#5739142a";for(let U=0;U<4903;U++)o.fillRect(i*b(),r*b(),b()*2.1,b());return o.fillStyle="#5c463312",o.fillRect(0,r*.5-2,i,6),o.fillStyle="#fffde02f",o.fillRect(0,r*.5+3,i,2),o.strokeStyle=ci,o.lineWidth=1.5,o.strokeRect(4,4,i-8,r-8),w("С",h*1.89,h*1.63,ci,1,"center"),y([[h*1.89,h*2.18],[h*1.43,h*3.49],[h*1.89,h*3.16],[h*2.35,h*3.49]],ci,1.01,Or),w("10 м",14,r-23,ci,.87,"left",!0),y([[14,r-17],[14,r-13],[14+10*c,r-13],[14+10*c,r-17]],ci,1.7),e}var ci,Xg,Or,Bl,hi,Hl,$g=qe(()=>{so();_a();Jt();ai();xt();Ms();Ta();ci="#182f3c",Xg="#195873",Or="#b62d20",Bl="#755d3a",hi="#efe2c0",Hl=(n,e)=>Math.round(Math.hypot(e.x-n.x,e.z-n.z))});function LM(n){let e=n.tour,t=n.unit,i=n.ops,r=n.player,s=e.ability;if(!hr(qn,r.skin)||!hr(mn,e.partner)||!Zg(s)||!Object.keys(xs().stats).every(a=>Aa(e.base?.[a]))||!Object.keys(ir).every(a=>Aa(e.ranks?.[a])&&e.ranks[a]<=ir[a].max)||!["team","orders","missions","rescues","arks","paid","cleared","pity"].every(a=>Aa(e[a]))||!Gl(e.genes,Lt)||!Yg(e.news)||!Yg(e.medals)||s.ghosts&&(!Vl(s.ghosts)||s.ghosts.some(a=>!hr(nn,a.kind)))||s.mouths&&!Vl(s.mouths)||s.hole&&!fr(s.hole)||s.plane&&!fr(s.plane)||r.ride&&!["dir","gun","kick","boost","ram","until"].every(a=>Xt(r.ride[a]))||!t||!Vl(t.mines)||t.anchor&&!fr(t.anchor)||!["ready","barrage","healed"].every(a=>Xt(t[a]))||!n.allies.every(a=>!a.role||hr(mn,a.role)&&Xt(a.down)&&Xt(a.kills))||!i||!Gl(i.bag,gn)||!Gl(i.mix,cr)||!Gl(i.threats,cr)||i.queued&&!Vl(i.queued)||i.intercept&&!hr(gn,i.intercept))return!1;let o=i.job;return o?!hr(gn,o.id)||!fr(o)||!["n","need","hold","r","until"].every(a=>Xt(o[a]))||(o.id==="towers"||o.id==="eggs")&&(!Vl(o.points)||o.points.length!==o.need)?!1:o.id!=="flag"||fr(o.finish):!0}function jg(n){let e=Array.isArray(n?.forms)?n.forms.filter(t=>Mt.includes(t)):[];return{score:ap(n?.score),wave:ap(n?.wave),distance:ap(n?.distance),forms:[...new Set(["rifle",...e])]}}function Jg(n){let e=n?.player;return!fr(e)||!hr(Ye,e.form)||!(e.hp>0)||!Xt(e.maxHp)||!Gl(n.forms,Ye)||n.range||!["fight","rest"].includes(n.phase)||!["seed","wave","time","serial","level","total","spawned","xp","need"].every(t=>Xt(n[t]))||!Object.keys(oi).every(t=>t==="fusion"||Xt(e.stats?.[t])&&Xt(e.levels?.[t]))||!["foes","allies","shots","loot","corpses","zones","strikes"].every(t=>Array.isArray(n[t])&&n[t].every(fr))||!n.foes.every(t=>hr(nn,t.kind))||!n.allies.every(t=>["soldier","plane","tank"].includes(t.kind))||n.front?.rev===2&&(!Xt(n.front.best)||!Zg(n.front.records)||!["gate","posts","rescued","cleared"].every(t=>Aa(n.front[t])))||!n.loot.every(t=>!t.organ||["boss","queen","herald","ark"].includes(t.organ))||n.organ&&!["boss","queen","herald","ark"].includes(n.organ)||n.foes.some(t=>t.screen&&(!fr(t.screen)||!Xt(t.screen.left)||!Xt(t.screen.charge)))||n.offering&&(!Array.isArray(n.offering)||n.offering.length!==3||!n.offering.every(t=>t&&hr(t.rare?Lt:t.form?Ye:oi,t.key)&&(t.form||t.rare||Xt(t.bonus))))||n.sortie&&(!["siege","raid"].includes(n.sortie.id)||!fr(n.sortie)||!Xt(n.sortie.goal))||n.sortie?.id==="siege"&&!(Xt(n.sortie.hp)&&Xt(n.sortie.maxHp)&&Xt(n.sortie.repair))||n.sortie?.id==="raid"&&!(Xt(n.sortie.until)&&Xt(n.sortie.count))||n.tour&&(!LM(n)||!["kills","bosses","peak"].every(t=>Aa(n[t])))||typeof n.source!="string"||/[<>&]/.test(n.source)?null:n}var Xt,hr,fr,Aa,ap,Zg,Vl,Gl,Yg,Kg=qe(()=>{ai();Hi();Ta();Xt=Number.isFinite,hr=(n,e)=>typeof e=="string"&&Object.prototype.hasOwnProperty.call(n,e),fr=n=>Xt(n?.x)&&Xt(n?.z),Aa=n=>Number.isSafeInteger(n)&&n>=0,ap=n=>Aa(n)?n:0,Zg=n=>!!n&&typeof n=="object"&&!Array.isArray(n),Vl=n=>Array.isArray(n)&&n.every(fr),Gl=(n,e)=>Array.isArray(n)&&n.every(t=>hr(e,t)),Yg=n=>Array.isArray(n)&&n.every(e=>Un.some(t=>t.id===e))});function nx(n,e,t){return e==="kit"?t||n.skin:e==="team"?t||n.partner:e==="genes"?t||DM(Lt):n.skin}function UM(n,e){let t=ir[e],i=n.ranks[e],r=zd(i),s=i>=t.max,o=Array.from({length:t.max},(a,l)=>"<i"+(l<i?' class="filled"':"")+"></i>").join("");return`<div class="drill-row">
    ${oe(t.icon)}<div><b>${t.name}</b><span class="stripes">${o}</span><p>${t.info}</p></div>
    <button type="button" data-action="buy/${e}" ${s||fa(n)<r?"disabled":""} class="buy${s?" done":""}" aria-label="${t.name} · ${s?"Максимум":r+" звёзд"}">${s?"Макс.":Qg(r)}</button>
  </div>`}function NM(n,e){let t=lp(n,e);return`<div data-award="${e.id}" class="award-row${t?" earned":""}">
    <div class="ribbon">${oe(t?"star":e.skin?qn[e.skin].icon:Lt[e.mutation].icon)}</div>
    <div><b>${e.name}</b><span class="counter">${t?"+3 ★":tx(n,e)}</span>
    <p>${e.task}</p>
    ${Be(e.skin?"hq/kit/"+e.skin:"hq/genes/"+e.mutation,zM(e)+oe("next"),"reward")}</div>
  </div>`}function FM(n,e,t,i){let r=n==="team",s=n==="kit",o=(r?mn:s?qn:Lt)[i],a=(s?e.skin:r?e.partner:null)===i,l=r||ha(e,s?"skin":"mutation",i),c=r?null:vf(s?"skin":"mutation",i),h=r?o.job+" · "+o.desc:l?s?o.story:o.info:c.task+" · "+tx(e,c),f=r?oe(o.icon):s?'<span class="fabric">'+[0,1,3].map(u=>'<i style="background:#'+o.palette[u].toString(16).padStart(6,"0")+'"></i>').join("")+"</span>":Ma(i);return Be("hq/"+n+"/"+i,f+"<div><b>"+o.name+"</b><p>"+h+"</p></div>"+oe(a?"star":l?"next":"lock"),"file-row"+(i===t?" looking":"")+(a?" picked":"")+(l?"":" sealed")).replace("<button",'<button aria-pressed="'+(i===t)+'"')}function ix(n,e,t,i){let r=vs(n),s=Object.entries(kM).map(([d,g])=>Be("hq/"+d,g+(d==="honors"&&r.some(x=>!n.seen.includes(x.id))?" •":""),d===e?"current":"")).join(""),o,a,l=e==="team"?mn[t]:e==="genes"?Lt[t]:qn[t],c=e==="team"||ha(n,e==="genes"?"mutation":"skin",t),h=e==="genes",f=Nn(i?"continue":"start",i?"Продолжить":"В бой"),u="Стрелок · "+qn[n.skin].name;if(e==="drill")a="Каждый уровень действует во всех новых боях. Звёзды дают за волны, задания, подвиги и каждые 25 убийств.",o=Object.keys(ir).map(d=>UM(n,d)).join("");else if(e==="honors")a="Получено "+r.length+" из "+Un.length+". Награды зачисляются сразу. Нажми на награду для просмотра.",o=[...Un].sort((d,g)=>Number(lp(n,g))-Number(lp(n,d))).map(d=>NM(n,d)).join("");else{let d=e==="team",g=e==="kit";a=d?"Выбери первого напарника на следующий бой. Остальные присоединятся у живых постов, на заданиях и в тылу.":g?"Выбранный облик меняет внешность бойца. Все облики можно примерить.":"Награда открывает мутацию для боя. Шанс редкой карточки в новом бою "+ex(n.ranks.gene)+" в зависимости от добычи. На полигоне доступны все десять.",o=Object.keys(d?mn:g?qn:Lt).map(m=>FM(e,n,t,m)).join("");let x=(d?n.partner:n.skin)===t;h?(f=Nn("tryGene/"+t,"Испытать","cross"),u=(c?"Доступна в бою":"Только полигон")+" · "+l.name):(u=d?l.job+" · "+l.name:l.name,c?x?u+=" · "+(d?"В отряде":"Надето"):f=Nn("equip/"+e+"/"+t,d?"Взять в отряд":"Надеть",d?"team":"star"):f=Be("hq/honors/"+vf("skin",t).id,oe("lock")+"За достижение","sealed-button"))}return`<div class="hq-frame">
   <div class="hq-portrait">
    <header>${rn("home","back","В меню")}<h2>Штаб</h2><strong class="balance">${Qg(fa(n))}</strong></header>
    <div id="figure"${h?' class="gene-figure"':""}>${h?Ma(t)+"<p>"+l.info+"</p>":""}</div>
    <footer><div>${u}</div>${f}</footer>
   </div>
   <article class="paper">
    <nav>${s}</nav>
    <div id="files" class="scroll">
     <div class="brief">${a}</div>
     ${o}
    </div>
    <div class="milestones">${ao("Волны",Rn(n.stats.clears))}${ao("Задания",Rn(n.stats.missions))}${ao("Боссы",Rn(n.stats.bosses))}${ao("Рубеж",Rn(n.stats.best)+" м")}</div>
   </article>
  </div>`}function rx(n){let e=n.unit,t=n.tour,i=n.ops.job,r=Ll(n),s=n.allies.filter($n),a=Un.filter(h=>h.mutation&&t.medals.includes(h.id)&&!t.genes.includes(h.mutation)).length===0?t.genes.length===10?"Все мутации собраны.":"Новые мутации открываются за достижения в штабе.":t.guarantee||t.pity>=19?"Следующая карточка с мутацией гарантирована.":"Шанс "+ex(t.ranks.gene)+" за выбор. Без редкой карточки подряд — "+t.pity+" из 19. Затем она гарантирована.",l=h=>n.allies.some(f=>f.role===h&&!f.dead),c=bf.slice().sort((h,f)=>Number(l(f))-Number(l(h))).map(h=>{let f=n.allies.find(x=>x.role===h&&!x.dead),u=mn[h],d=f?.down?"Ранен · "+Math.ceil(f.down)+" с":f?Math.ceil(f.hp)+" / "+f.maxHp+" · "+f.kills+" убито":"На посту",g=h==="sapper"&&!n.foes.length?"Нет целей":r?r+" с":u.skill;return`<div class="squad-row${f?"":" absent"}" style="--unit:${u.color}">
       ${oe(u.icon)}<div><b>${u.name} <small>${u.job}</small></b>
       <p>${f?f.down?"Подойди к бойцу, чтобы спасти его.":u.desc:"Ищи на постах и у медпункта."}</p>
       </div>
       <aside><span>${d}</span>${f&&!f.down?'<button data-action="command/'+h+'" '+(r||g==="Нет целей"?"disabled":"")+">"+g+"</button>":""}</aside>
    </div>`}).join("");return`<article class="panel command">
    <header class="head"><div><div class="eyebrow">Отряд · ${s.length} / 3</div><h2>Приказы</h2></div>${rn("back","close","Закрыть")}</header>
    <section class="scroll">
    <div class="comm-facts">${ao("Убито отрядом",t.team)}${ao("Лечение Зои",Math.floor(e.healed))}${ao("Приказы",t.orders)}</div>
    ${s.length?"":Be("command/sos",oe("team")+(r?"Подкрепление · "+r+" с":"Подкрепление"),"minor sos").replace("<button",r?"<button disabled":"<button")}
    <div class="radio-crew">${c}</div>
    <p class="comm-rule">${s.length?"После приказа рация занята "+Wd(n)+" с. За успешное задание связь возвращается сразу. На позиции отряд наносит на 36% больше урона.":"Нет бойцов в строю. Вызови подкрепление."}</p>
    ${n.sortie?'<div class="op-notes"><b>'+oe(or[n.sortie.id].icon)+ya(n)+"</b><p>"+or[n.sortie.id].brief+"</p></div>":""}
    ${i?'<div class="op-notes"><b>'+oe(gn[i.id].icon)+gn[i.id].name+" · "+Math.ceil(i.until-n.time)+" с</b><p>"+gn[i.id].brief+" Награда за успех — 6 ★ и выбор улучшения.</p></div>":""}
    ${n.ops.threats.map(h=>'<div class="op-notes red"><b>'+oe("kill")+cr[h].name+"</b><p>"+cr[h].info+"</p></div>").join("")}
    <div class="op-notes"><b>${oe("dna")}Мутации · ${t.genes.length} / 10</b><p>${a}</p></div>
    ${t.genes.map(h=>'<div class="op-notes"><b>'+oe(Lt[h].icon)+Lt[h].name+"</b><p>"+Lt[h].info+"</p></div>").join("")}
    </section>
    <footer>${s.length?Be("command/hold",oe(e.anchor?"move":"shield")+(e.anchor?"За мной":"Держать позицию"),"minor"):""}${Nn("resume","К бою")}</footer>
    </article>`}function cp(n){let e=Object.entries(Lt).map(([t,i])=>{let r=n.tour.genes.includes(t);return Be("gene/"+t,Ma(t)+"<div><b>"+i.name+"</b><p>"+i.info+"</p></div>"+oe(r?"star":"add"),"rare-row"+(r?" selected":"")).replace("<button",'<button aria-pressed="'+r+'" style="--unit:'+i.color+'"')}).join("");return`<article class="panel command">
   <header class="head"><div><div class="eyebrow">Полигон · ${n.tour.genes.length} / 10</div><h2>Мутации</h2></div>${rn("back","close","Закрыть")}</header>
   <section class="scroll"><p class="comm-rule">Выбери любые мутации. Для «Чёрного солнца» и «Голодной земли» переключись на стаю. Достижения на полигоне не выдаются.</p>${Be("gene/tank",oe("shield")+"<div><b>Т-34 · полигон</b><p>Помимо автомата стреляешь из пушки. Вместо прыжка — таран.</p></div>"+oe(n.practiceTank?"star":"add"),"rare-row"+(n.practiceTank?" selected":"")).replace("<button",'<button aria-pressed="'+!!n.practiceTank+'" style="--unit:#ffcd78"')}${e}</section>
   <footer>${Be("gene/"+(n.tour.genes.length===10?"none":"all"),n.tour.genes.length===10?"Убрать все":"Все десять","minor")}${Nn("resume","К бою")}</footer>
  </article>`}var kM,Qg,ex,lp,tx,DM,ao,zM,sx=qe(()=>{so();_a();Hi();Nr();Ms();Ta();qd();kM={drill:"Школа",team:"Отряд",kit:"Облики",honors:"Награды",genes:"Мутации"},Qg=n=>oe("star")+Rn(n),ex=n=>[0,3].map(e=>(100*Ud(n,e)).toFixed(1).replace(".",",")).join("–")+"%",lp=(n,e)=>n.stats[e.stat]>=e.n,tx=(n,e)=>e.stat==="seconds"?Pf(Math.min(e.n,n.stats.seconds))+" / 15:00":Math.min(e.n,n.stats[e.stat])+" / "+e.n,DM=(n,e)=>Object.keys(n)[e||0];ao=(n,e)=>"<span>"+n+" <b>"+e+"</b></span>",zM=n=>n.skin?"Облик «"+qn[n.skin].name+"»":"Шанс мутации «"+Lt[n.mutation].name+"»"});function zf(n,e,t=!1){let i=n.front,r=n.player,s=Gt(r.z);if(t){for(let a of[-1,0]){let l=ri(n,a);for(let c of Object.keys(l))c.startsWith("p")&&l[c]===0&&delete l[c]}if(r.z>-55){let a=n.allies.filter(l=>l.kind==="plane"&&!l.dead).length;a<1&&e(n,"plane",-26,r.z-5.6),a<2&&r.z>=-15&&e(n,"plane",34,r.z+6.9)}}let o=new Set;for(let a=n.allies.length-1;a>=0;a--){let l=n.allies[a];l.key&&(Math.abs(l.homeZ-r.z)>28||Math.abs(l.homeX-r.x)>33?(yl(n,l.band)[l.key]=Math.max(0,l.hp),n.allies.splice(a,1)):o.add(l.key))}for(let a=Math.max(-1,s-1);a<=s+1;a++){let l=ri(n,a);for(let c of An(a).guards){if(Math.abs(c.z-r.z)>23||Math.abs(c.x-r.x)>28||o.has(c.key)||l[c.key]===0)continue;let h=e(n,c.kind,c.x,c.z);h.key=c.key,h.band=a,h.travel=c.travel,h.baseAngle=h.a=h.turret=c.dir,h.dir=c.dir,l[c.key]>0&&(h.hp=Math.min(l[c.key],h.maxHp))}}i.wakeZ=r.z,i.wakeX=r.x}function ox(n,e){if(n.front?.rev!==2){n.front=tf(),n.front.best=Math.max(0,-n.player.z),n.allies=n.allies.filter(t=>t.kind==="plane");for(let t of n.foes)t.route=null,ut(t,t.fly);for(let t of n.loot)ut(t);ut(n.player),zf(n,e,!0)}}function OM(n,e){let t=n.s,i=t.player,r=t.front,s=yl(t,e.i);if(s.used)return;let o=cs(t,e.i);s.used=!0,r.posts++,t.score+=o?750:525,t.rerolls=Math.min(3,t.rerolls+1);let a="Пост "+e.number;if(o){r.rescued++,sr(n),t.unit.ready=t.time;let l=Math.min(Math.ceil(i.maxHp*.32),i.maxHp-i.hp);i.hp+=l,l>0&&n.event("number",{x:i.x,z:i.z,amount:l,heal:!0}),r.air={x:e.x,z:e.z,age:0,pass:0},n.notice(a+" · Авиация в пути","radio"),n.event("radio"),n.drop("gun",e.x,e.z+2.38,1,Math.min(3,n.grade()+1))}else r.cache++,n.notice(a+" · Связь потеряна","danger"),i.invul=Math.max(1.65,i.invul),n.open(Math.min(3,n.grade()+1),"Пост "+e.number+" · Оружие погибших")}function BM(n,e){let t=n.s,i=t.front,r=i.air,s=t.player;if(!r)return;if(r.age+=e,r.age>6.4){i.air=null;return}if(r.pass>=2||r.age<.25+r.pass*2.9)return;let o=r.pass?-1:1,a=t.foes.filter(l=>!l.dead&&ee(s,l)<26**2).sort((l,c)=>ee(s,l)-ee(s,c));r.from=s.x,r.line=s.z-3.6,r.pass++,n.event("plane",{dir:o});for(let l=0;l<5;l++){let c=a[l],h=c?.x??s.x+o*(l-2)*3.66,f=c?.z??s.z-(r.pass===1?5.2:2.5),u=1.06+.061*o*Ne(h-s.x,-7,7);t.strikes.push({x:h,z:f,r:2.94,life:u,span:u,source:-2})}}function ax(n,e,t){let i=n.s,r=i.player,s=i.front;(Math.abs(s.wakeZ-r.z)>2.75||Math.abs(s.wakeX-r.x)>2.75)&&zf(i,t);let o=-r.z,a=s.best,l=Gt(r.z);if(s.best=Math.max(a,o),o>a&&(i.score+=(Math.floor(o)-Math.floor(a))*12),ls(r.z)!==s.place&&(s.place&&i.time>1&&n.event("sector",{title:ls(r.z),n:l}),s.place=ls(r.z)),l>s.highWater&&(s.highWater=l,i.phase==="fight"&&!i.reinforced&&(i.reinforced=!0,i.total+=Math.min(8,3+l),i.spawnCD=Math.min(.32,i.spawnCD))),r.z>27&&s.medWave!==i.wave&&r.hp<r.maxHp&&ee(r,jt)<2.12**2){s.medWave=i.wave;let c=r.maxHp-r.hp;r.hp=r.maxHp,n.event("pickup",{kind:"aid"}),n.event("number",{x:r.x,z:r.z,amount:c,heal:!0}),n.notice("Медпункт · Здоровье восстановлено","radio")}if(l>0){let c=Cr(l);ee(r,c)<2.05**2&&!ri(i,l).used&&OM(n,c)}if(Yn(i)||F1(n),o>=Zo(s.gate)&&!i.foes.some(c=>Ve(c.kind))&&i.foes.length<42){i.phase==="rest"&&n.nextWave(i.wave+1);let c=s.gate++,h=Math.min(6,2+Math.floor(c*.75));i.total+=1+h,i.spawnCD=Math.min(.72,i.spawnCD);let f=n.spawn(Rr[c%Rr.length]);f.guardian=c,f.roar=1.32,i.artillery=Math.max(5,i.artillery)}BM(n,e)}function lx(n,e,t=e){let i=n.s;for(let r of i.strikes)if(!(r.life>(r.source===-3?t:e))){if(r.source===-5){n.event("blast",{x:r.x,z:r.z,r:r.r,style:"enemy"});for(let s of bs(i))s.kind!=="plane"&&ee(s,r)<r.r**2&&n.hurt(s,r.damage)}if(r.source===-4&&n.blast(r.x,r.z,r.r,r.damage,!0,"mortar"),r.source===-2&&r.sapper){n.event("blast",{x:r.x,z:r.z,r:r.r,style:"air"});for(let s of i.foes)ee(r,s)<(r.r+s.r)**2&&wf(n,s,135*rr(i)*(1+.1*i.tour.ranks.veteran),"sapper")}else r.source===-2&&n.blast(r.x,r.z,r.r,105+i.wave*23+Math.min(160,i.front.best*.82),!1,"air");if(r.source===-3&&i.foes.some(s=>s.id===r.owner&&!s.dead)){n.event("blast",{x:r.x,z:r.z,r:r.r,style:"sonic"});for(let s of bs(i))s.kind!=="plane"&&ee(r,s)<(r.r+s.r*.3)**2&&n.hurt(s,r.damage)}}}function cx(n,e){let t=n.s.player,i=t.z>30?-1:Math.abs(t.dz||0)>.4?Math.sign(t.dz):t.z<e.z?-1:1,r,s;for(let o=0;o<18&&(r=Ne(t.x+(n.rng()-.5)*21,-29,29),s=Math.min(44,t.z+i*(11+n.rng()*4)),!(pn(r,s,e.r)&&ee(t,{x:r,z:s})>84));o++);e.x=r,e.z=s,e.wind=e.charge=0,e.vault=null,e.h=e.fly||0,e.route=null,e.checkAt=null,e.steering=0,e.age=0,e.cd=.65,e.roar=Math.max(1.4,e.roar),e.chargeCD=3.1,e.hunter=!0,ut(e,e.fly),n.s.strikes=n.s.strikes.filter(o=>o.source!==e.id&&o.owner!==e.id),n.event("spawn",{x:r,z:s,giant:!1})}function hx(n,e,t){let i=n.s,r=i.player;if(!e.vault){if(e.wind>0||e.age<1.62||e.leapAfter>i.time||e.charge>0)return!1;let a=ee(r,e);if(a<11.4**2||a<16**2&&(r.dx||0)*(r.x-e.x)+(r.dz||0)*(r.z-e.z)<2)return!1;let l={x:r.x+Ne((r.dx||0)*1.13,-7,7),z:r.z+Ne((r.dz||0)*1.13,-7,7),r:e.r,h:0};ut(l,!!e.fly);let c=e.fly?1.16:e.kind==="queen"?1.28:1.47,h=e.fly?2.47:e.kind==="queen"?2.85:3.57;e.a=Math.atan2(l.x-e.x,l.z-e.z),e.vault={x:e.x,z:e.z,u:l.x,v:l.z,t:0,span:c,r:h},e.route=null,e.motion=0,e.exposed=0,i.strikes.push({x:l.x,z:l.z,source:e.id,owner:e.id,r:h,life:c,span:c}),n.event("warning")}let s=e.vault;s.t+=t;let o=Ne((s.t/s.span-.279)/.721,0,1);if(e.x=s.x+(s.u-s.x)*o,e.z=s.z+(s.v-s.z)*o,e.h=(e.fly||0)+(e.fly?1.41:3.64)*4*o*(1-o),s.t+1e-7>=s.span){e.vault=null,e.x=s.u,e.z=s.v,e.h=e.fly||0,e.leapAfter=i.time+(e.fly?3.7:4.95),e.cd=.99,e.roar=1.27,e.exposed=1.28,e.chargeCD=1.74,e.route=null,e.recoil=.32,n.event("blast",{x:e.x,z:e.z,r:s.r,style:e.fly?"sonic":"enemy"});for(let a of bs(i))a.kind!=="plane"&&ee(a,e)<(s.r+a.r*.26)**2&&n.hurt(a,Math.ceil(e.damage*.91))}return!0}function fx(n,e,t){if(e.wind>0||e.age<1||e.roar>0||e.vault)return;let i=e.hp/e.maxHp,r=n.s.player,s=Math.atan2(r.x-e.x,r.z-e.z);if(n.event("warning"),e.kind==="ark"){H1(n,e);return}if(e.kind==="queen"){if(n.s.foes.length<=38&&e.age<24)for(let o of[-1,1]){let a=n.spawn("skitter");n.s.total++,a.x=e.x+o*1.8,a.z=e.z+.4,ut(a)}for(let o=-3;o<=3;o++)n.projectile(e,s+o*.294,e.damage*.54,5.9,13,"acid",null,.95);e.roar=i>.48?5.46:3.84,e.exposed=1.48}else if(e.kind==="herald"){let o=!e.pattern;e.pattern=o;for(let a=-2;a<=2;a++){let l=1.05+Math.abs(a)*.25,c=o?a*2.47:0,h=o?0:a*2.47;n.s.strikes.push({x:r.x+c+(r.dx||0)*.82,z:r.z+h+(r.dz||0)*.82,r:1.99,life:l,span:l,source:-3,owner:e.id,damage:e.damage})}e.roar=i>.45?5.3:3.98,e.exposed=1.58}else{for(let o=0;o<13;o++)n.projectile(e,o*Math.PI*2/13+e.age,Math.ceil(e.damage*.64),5.22,15,"acid",null,.75);e.roar=4.8,e.exposed=1.43}}var ux=qe(()=>{Jt();xt();Ms();va();Nr()});function Uf(n,e,t,i){let r=e==="tank",s=e==="plane",o=r?315:s?94:85,a={...fp(t,i,r?1.48:s?.85:.38),id:n.serial++,kind:e,hp:o,maxHp:o,cd:.4+n.serial%3*.25,homeX:t,homeZ:i,dir:t<0?1:-1,turret:Math.PI,attack:0,h:s?5:0};return n.allies.push(a),a}var Ff,hp,dx,up,fp,HM,Nf,dp=qe(()=>{xt();ai();zl();Ms();kl();va();Fl();oa();If();Jt();ux();Hi();Nr();Ta();wa();Ff=1/60,hp=Fi,dx=()=>Object.fromEntries(Object.keys(oi).map(n=>[n,0])),up=()=>({x:0,z:0,trigger:!1,manual:!1,yaw:0,jump:!1}),fp=(n,e,t)=>({x:n,z:e,r:t,h:0,vy:0,a:Math.PI,walk:0,motion:0,flash:0,recoil:0,cd:0,dead:!1});HM=[[-2.7,.55],[9.5,-2.6],[-4.6,-12],[-17,7.7],[16.5,12],[-6,21.1],[13,-17],[26,2.9]],Nf=class{constructor(e=null,t=Date.now()>>>0,i=null){var r;if(this.career=i??xs(),this.fx=[],this.s=e||{seed:t,front:tf(),time:0,serial:1,phase:"fight",wave:1,waveTime:0,rest:0,total:0,spawned:0,spawnCD:0,score:0,kills:0,alliedKills:0,bosses:0,level:1,xp:0,need:13,rerolls:1,firstOfWave:!0,combo:0,comboTime:0,peak:0,forms:["rifle"],offering:null,source:"",player:{...fp(0,0,.41),id:0,kind:"player",hp:110,maxHp:110,invul:0,dir:-2.196,a:-2.196,shots:0,form:"rifle",stats:dx(),levels:dx(),focus:0,jumpCD:0,target:-1,trigger:!1},foes:[],loot:[],allies:[],corpses:[],shots:[],zones:[],strikes:[],artillery:8,dropCounter:0},this.rng=()=>(this.s.seed=Math.imul(1664525,this.s.seed)+1013904223>>>0)/4294967296,(r=this.s.player).organs??(r.organs=Sg()),T1(this.s,this.career,!!e),this.stats=Ef(this.s),e&&ox(this.s,Uf),!e){this.nextWave(1);for(let[s,o]of HM)this.drop("gun",s,o,1,0,!0);for(let[s,o]of[[5,2.6],[-9,-9],[0,12.7],[-17,12],[22,-7]])this.drop("aid",s,o,32,0,!0);for(let s=0;s<4;s++)this.spawn()}this.s.ops||op(this),q1(this)}ally(e,t,i){return Uf(this.s,e,t,i)}order(e){return W1(this,e)}event(e,t={}){this.fx.length<420&&this.fx.push({t:e,...t})}notice(e,t="info"){this.event("notice",{text:e,k:t})}nextWave(e){let t=this.s;if(t.wave=e,t.artillery=e===1?6.4:3.8+t.wave%3,t.phase="fight",t.waveTime=0,t.rest=0,t.firstOfWave=!0,t.spawnCD=.45,t.total=Math.round((12+e*4+Math.floor(e**1.3*.7))*(1+.32*jo(t.player.z))),t.spawned=0,t.reinforced=!1,t.rerolls=Math.max(1,t.rerolls),t.waveBoss=e%5===0,zf(t,Uf,!0),op(this),e>1){K1(this,e);for(let i of t.allies)i.down||(i.hp=Math.min(i.hp+i.maxHp*.28,i.maxHp));for(let i of t.loot)i.kind==="gun"&&(i.grade=Math.max(i.grade,Math.min(3,Math.floor(e/4))));e%2===0&&!t.loot.some(i=>i.kind==="gun"&&ee(i,t.player)<202)&&this.dropNearby("gun",6+this.rng()*3,1,this.grade()),this.event("wave",{n:e,boss:e%5===0})}}grade(){return Ne(Math.floor((this.s.wave-1)/3+this.rng()*.91+Math.min(2.23,this.s.front.best/128)),0,3)}drop(e,t,i,r,s=0,o=!1){let a=this.s;if(e==="bio"&&a.loot.length>=115){let c=a.loot.find(h=>h.kind==="bio");if(c){c.value+=r,c.life=40;return}}let l={id:a.serial++,kind:e,x:t,z:i,r:.12,h:0,value:r,grade:s,life:o?-1:e==="gun"?50:36};return ut(l),a.loot.push(l),l}dropNearby(e,t,i,r){let s=this.s.player,o,a;for(let l=0;l<14;l++){let c=this.rng()*me;if(o=s.x+t*Math.sin(c),a=s.z+t*Math.cos(c),Math.abs(o)<hp-.8&&a<45.4-.65&&pn(o,a,.65))break}this.drop(e,o,a,i,r)}open(e,t,i=null){let r=this.s;Bi(this),r.organ=i,r.source=t,r.offering=Pd(r,e,this.rng),A1(this,r.offering,e,i),r.player.trigger=!1,r.player.focus=0,r.player.volley=null,this.event("pickup",{kind:"gun"})}reroll(){let e=this.s;if(!e.offering||e.rerolls<1)return!1;let t=e.offering.map(r=>r.key),i=e.offering.find(r=>r.rare);for(let r=0;r<8;r++){let s=Pd(e,e.offering[0].grade,this.rng);if(e.offering=s,!s.every(o=>t.includes(o.key)))break}return i&&(e.offering[2]=i),e.rerolls--,!0}chooseAuto(){return this.choose(g1(this.s),!0)}choose(e,t=!1){let i=this.s,r=i.offering?.[e],s=i.player;if(!r)return!1;if(r.rare)i.tour.genes.includes(r.key)||i.tour.genes.push(r.key),this.notice(Lt[r.key].name,"rare"),this.event("pulse",{x:s.x,z:s.z,r:4,color:Lt[r.key].color});else if(r.form){t||(s.fixed=null),i.forms.includes(r.key)||i.forms.push(r.key),(!t||!s.fixed||!i.forms.includes(s.fixed))&&(s.form=r.key,s.cd=0,s.focus=0,s.shots=0);let o=tr[i.prefer],a=o&&i.forms.includes(o.a)&&i.forms.includes(o.b);a&&(i.prefer=null,(!s.fixed||!t)&&(s.form=o.base)),this.notice((a?o.name:Dl(r.key,i.forms))+" · ×"+i.forms.length,"evolve")}else s.levels[r.key]++,s.stats[r.key]+=r.bonus,r.key==="hp"&&(s.maxHp+=r.bonus,s.hp=Math.min(s.maxHp,s.hp+r.bonus+25)),this.notice(oi[r.key].name,"evolve");return t&&i.organ&&this.notice(i.source,"evolve"),i.level++,i.offering=null,i.organ=null,i.firstOfWave=!1,s.invul=Math.max(.69,s.invul),Bi(this),this.stats=ms(s,i.forms),this.event("evolve",{x:s.x,z:s.z,form:s.form}),!0}collect(e){let t=this.s,i=t.player;for(let r=t.loot.length-1;r>=0;r--){let s=t.loot[r],o=s.kind==="bio",a=s.kind==="aid";if(s.life>=0&&(s.life-=e)<=0){t.loot.splice(r,1);continue}if(a&&i.hp>=i.maxHp)continue;let l=Math.sqrt(ee(s,i)),c=s.organ?3.5:o?2.9+i.stats.pull:a?1.1:1.08;if(!(l>c)){if(o&&l>.6){let h=Math.min(1,e*(6+9/l));s.x+=(i.x-s.x)*h,s.z+=(i.z-s.z)*h;continue}if(t.loot.splice(r,1),a){let h=Math.min(i.maxHp-i.hp,s.value);i.hp+=h,this.event("pickup",{kind:"aid"}),this.event("number",{x:i.x,z:i.z,amount:Math.ceil(h),heal:!0})}else if(o)t.xp+=s.value,this.event("pickup",{kind:"bio"});else if(s.organ){Tg(this,s);return}else{this.open(s.grade,"Оружие найдено");return}}}t.xp>=t.need&&(t.xp-=t.need,t.need=Math.min(15+Math.floor(t.total*(2+t.wave/6)*.95),Math.ceil(t.need*1.38+5)),this.open(this.grade(),"Биомасса собрана"))}spawn(e=null){let t=this.s,i=t.player,r=t.wave,s=t.spawned,o=this.rng,a="beetle",l=o();e?a=e:(t.waveBoss??(r%5===0&&s===2))&&s>=2&&!t.foes.some(T=>Ve(T.kind))?(a="boss",t.waveBoss=!1):(r>=3||i.z<-87)&&(s===6||l<.058)?a="titan":(r>=3||i.z<-54)&&l<.16?a="horror":(r>=2||i.z<-22)&&l<.28?a="spitter":s===5||s===t.total-1||r>=2&&l<.44?a="demon":s===3||l<.61&&s>4?a="wing":s>2&&l<.77&&(a="skitter"),a==="boss"&&Yn(t)&&r===t.sortie.goal&&(a="ark"),a=Bg(this,a,s,e);let c=nn[a],h=c.fly||0,f=jo(i.z),u=r-1+Math.max(0,(-i.z-19)/73),d=Ve(a),g=!d&&(r>=4||f>.63)&&o()<Math.min(.29,r*.012+Math.max(0,f)*.053),x=g?1.24:.92+o()*.16,m,p;if(!e&&r===1&&s<4&&Math.abs(i.z)<5)[m,p]=[[-2.8,-4.4],[4,2.65],[3.1,-6],[-7.2,-4.8]][s];else{let T=!d&&s%7===6&&t.allies.find(y=>y.kind!=="plane"&&y.z<i.z&&ee(y,i)<164)||i;for(let y=0;y<25;y++){let w=d?.56:i.z>14?1.13:o()<.73?1.42:2.93,E=Math.PI+(o()*2-1)*w,b=(d?9.56:8.74)+o()*5;if(m=Ne(T.x+b*Math.sin(E),-hp,hp),p=Math.min(45.4,T.z+b*Math.cos(E)),Et(m-i.x,p-i.z)>74&&pn(m,p,c.r*x+.12))break}}let _=(1.08+.19*u+.0245*u*u)*(1+f*.19)*(d?1.22:1),M=Math.ceil(c.hp*_*(g?1.85:1)),v={...fp(m,p,c.r*x),kind:a,id:t.serial++,elite:g,size:x,hp:M,maxHp:M,speed:c.speed*(1+Math.min(.84,u*.057+.11*f))*(g?1.13:1),damage:Math.round(c.damage*(1+u*.094+.15*f+Math.max(0,u-6)*.045+Math.max(0,u-18)**2*.00114)*(g?1.35:1)),hunter:!(s===3||s%5===2||s%5===4||s%7===6),fly:h,h,cd:.4+o()*.7,walk:o()*6,wind:0,stun:0,burn:0,ember:0,age:0,a:Cn(i.x-m,i.z-p),victim:0,charge:0,chargeCD:d?4:7+o()*5,roar:0};return Hg(this,v,s,e),Q1(this,v,s),ut(v,!!h),m=v.x,p=v.z,t.foes.push(v),t.spawned++,this.event("spawn",{x:v.x,z:v.z,giant:d}),d&&(this.notice(c.name,"danger"),this.event("chief",{title:c.name,kind:a,x:m,z:p})),a==="ark"&&(v.volley=0,Yn(t)&&Pl(this,v,2)),v}damage(e,t,i=!1,r=!1,s=!0){if(e.dead)return;let o=this.s,a=o.player;if(e.screen&&(t*=.055),e.armor&&ee(a,e)>36&&(t*=e.marked?.035:.21),t=Math.max(1,Math.round(t*(i&&e.exposed>0?1.75:1)*(e.corrosion>0?1.232:1))),e.kind==="ark"&&e.phase<e.stage){let f=Math.floor(e.maxHp*(e.stage-e.phase)/e.stage);if(t=Math.min(t,Math.max(0,e.hp-f)),!t)return}if(o.range&&i){let f=Math.min(t,e.hp);o.range.damage+=f,o.range.total+=f}if(e.hp-=t,e.flash=.105,i&&this.event("number",{id:e.id,x:e.x,z:e.z,h:e.h,amount:t,crit:r}),e.hp>0)return;e.dead=!0;let l=Ve(e.kind),c=e.kind==="titan"||e.kind==="horror",h=l?16:e.elite?6:c?4:e.kind==="demon"?2:1;if(this.event("kill",{x:e.x,z:e.z,h:e.h,kind:e.kind,size:e.r,color:nn[e.kind].color}),i?(o.kills++,mg(this,e),o.combo=o.comboTime>0?o.combo+1:1,o.comboTime=2.6,o.peak=Math.max(o.combo,o.peak),o.score+=h*(100+o.wave*5+Math.min(10,o.combo-1)*10),a.dead||(a.hp=Math.min(a.maxHp,a.hp+a.stats.heal))):(o.alliedKills++,o.score+=h*20),o.corpses.push({x:e.x,z:e.z,a:e.a,kind:e.kind,size:e.size,life:9}),o.corpses.length>18&&o.corpses.shift(),o.range){o.strikes=o.strikes.filter(f=>f.owner!==e.id);return}if(Vg(this,e),l&&(o.bosses++,e.kind==="ark"&&(o.tour.arks++,o.tour.guarantee=!0,o.unit.ready=o.time),e.guardian!=null&&o.front.cleared++,a.dead||(a.hp=Math.min(a.maxHp,a.hp+Math.ceil(a.maxHp*.17))),o.score+=1750,o.rerolls=Math.min(3,o.rerolls+1),this.notice(nn[e.kind].name+" повержен"+(e.kind==="queen"?"а":""),"evolve"),o.strikes=o.strikes.filter(f=>f.owner!==e.id)),this.drop("bio",e.x,e.z,(l?6:h)+Math.floor((o.wave-1)/6),this.grade()),o.dropCounter++,l||o.dropCounter>=o.total+3){let f=this.drop("gun",e.x+.22,e.z-.28,1,l?3:this.grade());l&&(f.organ=e.kind),o.dropCounter=0}else this.rng()<(a.hp<a.maxHp*.4?.085:.03)&&this.drop("aid",e.x-.28,e.z,20+Math.min(20,o.wave*2));i&&s&&a.stats.splash>0&&this.blast(e.x,e.z,2.65,e.maxHp*a.stats.splash*.01,!0,"spore",!1)}hurt(e,t,i=!1){if(e.dead||e.down)return;let r=this.s,s=r.player;if(e.kind==="relay"){e.hp=Math.max(0,e.hp-Math.max(1,Math.round(t))),e.flash=.69,e.hp<=0&&(e.dead=!0);return}if(e.role&&e.shield>r.time)return;if(e===s){if(s.invul>0||s.h>.53&&!i)return;s.invul=.52,s.ride&&(t*=s.ride.boost>r.time?.12:.42),t=Math.max(1,Math.round(t*(1-Math.min(.72,s.stats.shell*.01))*(er(s.x,s.z)<1?.78:1))),this.event("hurt",{amount:t})}if(e.hp-=t,e.flash=.18,e.hp>0)return;if(e===s&&r.range){s.hp=s.maxHp,s.invul=2,this.notice("Полигон · Здоровье восстановлено","radio");return}if(e===s&&Cg(this,s))return;if(e.role){$1(this,e);return}if(e.dead=!0,e.hp=0,e===s){r.phase="dead",this.event("end");return}e.key&&(yl(r,e.band)[e.key]=0);let o=e.kind==="soldier";this.event("kill",{x:e.x,z:e.z,h:e.h,kind:e.kind,size:e.r,color:o?11217698:16751930}),r.corpses.push({x:e.x,z:e.z,a:e.a,kind:e.kind,size:1,key:e.key,life:24}),o&&this.rng()<.074?this.drop("gun",e.x,e.z,1,this.grade()):this.drop("bio",e.x,e.z,2,this.grade())}blast(e,t,i,r,s,o="blast",a=!0){this.event("blast",{x:e,z:t,r:i,style:o});let l=this.s,c=l.player;for(let h of this.s.foes){let f=Math.sqrt(Et(h.x-e,h.z-t));h.dead||f>=i+h.r||(s&&(o==="mortar"&&dt(l,"frost")&&Cf(this,h),o==="cannon"&&(dt(l,"arc")&&(h.stun=Math.max(h.stun,.332)),dt(l,"bite")&&!(c.clocks.fang>l.time)&&(no(c,1),c.clocks.fang=l.time+.69,this.event("spark",{x:h.x,z:h.z,h:h.h+.647,color:13893469})))),this.damage(h,r*(1-.4*Math.min(1,f/i)),s,!1,a))}}nearest(e,t,i=null,r=!1){let s=t*t,o=null;for(let a of this.s.foes){if(a.dead||i?.includes(a))continue;let l=ee(e,a);l<s&&(r||Oi(e,a,e.kind==="tank"?1.69:e.kind==="plane"?1:1.24))&&(s=l,o=a)}return o}ray(e,t,i,r,s,o,a,l,c,h,f=!1,u=!1){let d=Math.sin(e),g=Math.cos(e),x=h,m=r,p=[];for(let y of this.s.foes){if(y.dead)continue;let w=y.x-t,E=y.z-i,b=d*w+g*E;b<-.05||b>r+y.r||Math.abs(g*w-d*E)>y.r+s||p.push({e:y,d:b})}p.sort((y,w)=>y.d-w.d);let _=p[0]?.e,M=_?Math.max(.08,p[0].d):r,v=_?_.h+_.r*1.15:h,T=wl(t,i,h,d,g,M,v);if(T<M-.06)p.length=0,m=T,this.event("spark",{x:t+d*m,z:i+g*m,h,color:16763254});else if(o>1&&M<r){m=wl(t,i,h,d,g,r,Math.max(v,h));for(let y=1;y<p.length;y++)if(p[y].d>m){p.length=y;break}m=Math.max(m,M)}for(let y=0;y<Math.min(p.length,o);y++){let{e:w,d:E}=p[y];x=w.h+w.r*1.15,y===o-1&&(m=E),c==="frost"&&Cf(this,w),u&&dt(this.s,"arc")&&(w.stun=Math.max(w.stun,.148)),(c==="laser"||c==="beam")&&dt(this.s,"flame")&&(w.burn=2.5,w.firePower=Math.max(w.firePower||0,a*.47)),this.damage(w,a,l,f)}return this.event("ray",{x:t,z:i,h,x2:t+d*m,z2:i+g*m,h2:x,style:c,hit:p.length>0,a:e}),p[0]?.e}projectile(e,t,i,r,s,o,a=null,l=1.1,c=!1){let h=Math.sin(t),f=Math.cos(t),u=a?Math.sqrt(ee(e,a)):s,d=wl(e.x,e.z,e.h+l,h,f,s,a?a.h+a.r:1);this.s.shots.push({cap:d,fork:c,x:e.x,z:e.z,h:e.h+l,dx:h,dz:f,a:t,kind:o,endH:a?a.h+a.r:1,startH:e.h+l,target:a?.id??-1,dist:u,travel:0,speed:r,range:s,damage:i,life:s/r+1})}fire(e){fg(this,e)}setBase(e,t=!1){let i=this.s,r=i.player;return i.phase==="dead"||i.offering||!i.forms.includes(e)||!Ye[e]?!1:(t&&(r.fixed=e),r.form!==e&&(r.form=e,r.focus=0,r.volley=null,this.stats=ms(r,i.forms)),!0)}avoidTanks(e){for(let t of this.s.allies){if(t.kind!=="tank"||t.dead||ee(t,e)>18)continue;let i=e.x-t.x,r=e.z-t.z,s=Math.sin(t.a),o=Math.cos(t.a),a=Ne(s*i+o*r,-.88,.88),l=i-s*a,c=r-o*a,h=Math.sqrt(Et(l,c)),f=e.r+1.38;h<f&&(e.x+=l*(f-h)/(h||1),e.z+=(h?c/h:1)*(f-h))}}updatePlayer(e,t){let i=this.s,r=i.player;r.cd=Math.max(-e,r.cd-e),r.recoil=Math.max(0,r.recoil-e),r.flash=Math.max(0,r.flash-e),r.invul=Math.max(0,r.invul-e),r.jumpCD=Math.max(0,r.jumpCD-e);let s=r.ride?sg(this,t,e):1;r.ride?.boost>i.time&&(t={...t,x:Math.sin(r.ride.dir),z:Math.cos(r.ride.dir)}),!r.ride&&t.jump&&r.jumpCD<=0&&r.h<=0&&(r.vy=9.4,r.jumpCD=1.12,Eg(this,r),gg(this,r),this.event("jump",{x:r.x,z:r.z})),(r.vy>0||r.h>0)&&(r.vy-=24*e,r.h+=r.vy*e,r.h<=0&&(r.h=0,r.vy=0,Gg(this),xg(this),this.event("land",{x:r.x,z:r.z})));let o=Math.hypot(t.x,t.z),a=5.25*(1+r.stats.rush*.01)*(r.h>0?1.12:1),l=!i.range&&i.ops.job?.id==="flag"&&i.ops.job.n===1,c=a*e*s*(l?.78:1)/Math.max(1,o);if(r.x+=t.x*c,r.z+=t.z*c,Yn(i)){let f=i.sortie;r.x=Ne(r.x,-17,17),r.z=Math.max(13,r.z);let u=Math.sqrt(ee(r,f));u<1.28&&r.h<1.21&&(r.x=f.x+(u?(r.x-f.x)/u:1)*1.28,r.z=f.z+(u?(r.z-f.z)/u:0)*1.28)}this.avoidTanks(r),ut(r),r.dx=t.x*c/e,r.dz=t.z*c/e,r.motion=Math.min(1,o),o>.04&&(r.dir=Cn(t.x,t.z),r.walk+=Math.min(1,o)*e*a*2.73),r.trigger=t.trigger;let h=null;if(t.trigger){if(t.manual){r.a=t.yaw;let f=this.stats.aimRange**2;for(let u of i.foes){let d=ee(r,u);!u.dead&&d<f&&(this.stats.indirect||Oi(r,u,1.24))&&Math.abs(Xn(r.a,pt(r,u)))<Math.atan2(u.r+.15,Math.sqrt(d))&&(h=u,f=d)}}else h=this.nearest(r,this.stats.aimRange,null,r.form==="mortar"),!h&&this.stats.indirect&&(h=this.nearest(r,this.stats.aimRange,null,!0)),h&&(r.a=pt(r,h));r.target=h?.id??-1,r.focus+=e,r.cd<=0&&this.fire(r)}else r.focus>0&&vg(this,r),r.focus=0,r.target=-1,o>.04&&(r.a+=Xn(r.a,r.dir)*Math.min(1,e*12));r.ride&&og(this,h),Ag(this,r,e,h),ug(this,r,e,h),_g(this),r.pitch=(r.pitch||0)+(this.aimPitch(r,h)-(r.pitch||0))*Math.min(1,e*20)}aimPitch(e,t){if(!t)return 0;let i=Se(t.x,t.z)+t.h+t.r-Se(e.x,e.z)-e.h-1.21;return Ne(-Math.atan2(i,Math.max(1.1,Math.sqrt(ee(e,t)))),-.45,.276)}updateAllies(e){let t=this.s,i=t.player;Y1(this,e);for(let r of t.allies){if(r.dead)continue;if(r.depart&&r.depart<=t.time){r.dead=!0;continue}let s=r.kind==="tank",o=r.kind==="plane";if(r.cd-=e,r.flash=Math.max(0,r.flash-e),r.recoil=Math.max(0,r.recoil-e),r.attack=Math.max(0,r.attack-e),r.role){Z1(this,r,e);continue}let a=null,l=o?12:s?16:9.2;if(r.scan=(r.scan||0)-e,r.target!=null&&(a=t.foes.find(h=>h.id===r.target&&!h.dead&&ee(h,r)<=l*l)),(r.scan<=0||!a&&r.target!=null)&&(a=this.nearest(r,l),r.target=a?.id??null,r.scan=(o?.079:.187)+.013*(r.id%4)),r.motion=0,o){if(r.h=5.9+Math.sin(r.walk)*.65,r.x+=r.dir*e*9.2,r.z+=Math.sin(r.walk*.4)*.6*e,r.a=r.dir*Math.PI/2,r.walk+=e,Math.abs(r.x)>44){if(i.z<-63&&this.rng()<.84){r.dead=!0;continue}r.x=-r.dir*43,r.z=Math.min(45.4,i.z+(this.rng()-.5)*19),r.dir===1&&this.event("plane")}}else if(s){let h=Math.sin(t.time*.29+r.homeX)*(r.travel??.82);r.a=r.baseAngle??1.57,r.x=r.homeX+Math.sin(r.a)*h,r.z=r.homeZ+Math.cos(r.a)*h,r.motion=.12,a&&(r.turret+=Xn(r.turret,pt(r,a))*Math.min(1,e*2.7))}else{let h=r.travel??1.16,f=r.homeX+Math.cos(t.time*.49+r.id)*h,u=r.homeZ+Math.sin(r.id+t.time*.49)*h;if(a&&ee(r,a)<4.9&&Et(r.x-r.homeX,r.z-r.homeZ)<8&&(f=r.x+(r.x-a.x)*2,u=r.z+(r.z-a.z)*2),Et(f-r.x,u-r.z)>.24){let d=bd(r,Cn(f-r.x,u-r.z),f,u),g=e*(a?1.6:2.6);r.x+=Math.sin(d)*g,r.z+=Math.cos(d)*g,this.avoidTanks(r),ut(r),r.walk+=g*3,r.motion=.73,r.dir=d}r.a=a?pt(r,a):r.motion>.05?r.dir:r.baseAngle??Math.PI,r.pitch=this.aimPitch(r,a)}if(!a||r.cd>0||!Oi(r,a,o?1:s?1.68:1.23)||s&&Math.abs(Xn(r.turret,pt(r,a)))>.19)continue;r.recoil=.14,r.attack=.23;let c=1+.062*(t.wave-1);if(s)this.projectile(r,pt(r,a),r.convoy?154*rr(t):60*c,16,16,"shell",a,1.58),r.cd=r.convoy?1.7:4.1,this.event("tank",{x:r.x,z:r.z});else{let h=pt(r,a)+(this.rng()-.5)*(o?.075:.19);this.ray(h,r.x,r.z,o?13:10,.07,1,(o?10:5)*c,!1,o?"strafe":"ally",r.h+1.17),r.cd=o?.36:.79+this.rng()*.68}}}targetFor(e){let t=this.s;if(e.raider&&Yn(t)&&!t.sortie.dead)return t.sortie;if(e.hunter||Ve(e.kind)||ee(t.player,e)>22**2)return t.player;let i=t.player,r=ee(e,i)*1.06;for(let s of t.allies){if(s.dead||s.down||s.kind==="plane"&&!e.fly&&e.kind!=="spitter"||e.kind==="boss")continue;let o=ee(e,s)*(s.kind==="plane"?.32:s.convoy?.19:1);o<r&&(r=o,i=s)}return i}windUp(e,t){let i=Ve(e.kind),r=e.kind==="titan",s=e.kind==="horror";if(e.wind=i?1.12:r?.85:s?.78:e.kind==="demon"?.47:e.kind==="spitter"?.61:.32,e.maxWind=e.wind,e.victim=t.id,e.tx=t.x,e.tz=t.z,e.a=pt(e,t),i||r||s){let o=i?.62:r?.496:.39;e.tx+=Ne((t.dx||0)*o,-3.1,3.1),e.tz+=Ne((t.dz||0)*o,-3.1,3.1);let a=i?4.2:r?2.65:2.16;this.s.strikes.push({x:e.tx,z:e.tz,r:a,life:e.wind,span:e.wind,source:e.id})}}swing(e,t){let i=nn[e.kind],r=Ve(e.kind);if(e.cd=i.cd,e.recoil=.26,e.kind==="wing"||e.kind==="spitter"){if(t&&!t.dead&&!t.down){let s=t.kind==="plane",o=Math.sqrt(ee(e,t))/(s?15:e.fly?6.3:7.5),a=o*(e.kind==="spitter"?.94:.66),l=s?Cn(t.x-e.x+t.dir*9.2*o,t.z-e.z):Cn(t.x-e.x+(t.dx||0)*a,t.z-e.z+(t.dz||0)*a);if(this.projectile(e,l,e.damage,s?15:e.fly?6.3:7.5,14,e.fly?"venom":"acid",t,e.fly?.06:.76),e.elite&&!s)for(let c of[-1,1])this.projectile(e,l+c*.303,e.damage*.73,e.fly?6.1:7.18,13,e.fly?"venom":"acid",t,e.fly?.06:.76)}}else if(r||e.kind==="titan"||e.kind==="horror"){let s=r?4.2:e.kind==="titan"?2.65:2.16;this.event("blast",{x:e.tx,z:e.tz,r:s,style:"enemy"});for(let o of bs(this.s))Et(o.x-e.tx,o.z-e.tz)<(s+o.r*.35)**2&&o.kind!=="plane"&&this.hurt(o,e.damage);if(e.kind==="boss")for(let o=0;o<12;o++)this.projectile(e,me*o/12+e.a,Math.ceil(e.damage*.52),5,13,"acid",null,.6)}else t&&!t.dead&&ee(e,t)<(e.r+t.r+i.reach+(t.kind==="tank"?1.19:.38))**2&&this.hurt(t,e.damage)}updateFoes(e){let t=this.s;for(let i=0;i<t.foes.length;i++){let r=t.foes[i];if(r.dead)continue;let s=nn[r.kind],o=Ve(r.kind);if(r.age+=e,r.cd-=e,!r.vault&&ee(r,t.player)>(o?27:39)**2&&cx(this,r),o&&(r.exposed=Math.max(0,(r.exposed||0)-e)),r.roar-=e,r.chargeCD-=e,r.motion=0,r.stun-=e,r.flash=Math.max(0,r.flash-e),r.recoil=Math.max(0,r.recoil-e),r.fly&&(r.h=r.fly+Math.sin(r.age*3+r.id)*.28),r.burn>0&&(f1(this,r),r.dead||(r.burn-=e,r.ember-=e,r.ember<=0&&(r.ember=.25,this.damage(r,r.firePower,!0),r.dead))))continue;if(r.chill>0&&(r.chill-=e),r.corrosion>0&&(r.corrosion-=e),r.kind==="ark"&&B1(this,r,e),o){if(hx(this,r,e))continue;fx(this,r,e)}if(r.pull>0&&pg(this,r,e),r.still){ut(r,!!r.fly);continue}if(r.wind>0){r.wind-=e,r.wind<=0&&this.swing(r,r.victim===0?t.player:r.victim==="siege"?t.sortie:t.allies.find(f=>f.id===r.victim));continue}if(r.stun>0&&!o||r.age<.25)continue;let a=this.targetFor(r),l=Math.sqrt(ee(r,a)),c=pt(r,a),h=r.r+a.r+s.reach+(a.kind==="tank"?.72:0);if((s.fly||r.kind==="spitter")&&l<h+1&&!Oi(r,a,.83)&&(h=1.62),(r.kind==="demon"||o&&!r.fly)&&r.chargeCD<0&&l>4.8&&l<12&&(r.charge=.62,r.chargeCD=o?6:9,r.chargeA=c),r.charge>0&&(r.charge-=e,c=r.chargeA,l<h&&(r.charge=0)),l<=h&&r.cd<=0)r.route=null,r.movingSince=0,this.windUp(r,a);else if(l>h*.9){let f=r.fly||r.charge>0?c:sf(r,a,c,l);r.movingSince=(r.movingSince||0)+e,r.a+=Xn(r.a,f)*Math.min(1,e*14);let u=r.speed*e*(r.fury&&r.hp<r.maxHp*.55?2:1)*(r.charge>0?3.3:1)*(r.chill>0?o?.818:.52:1);r.x+=Math.sin(f)*u,r.z+=Math.cos(f)*u,r.walk+=u*3/r.size,r.motion=1}else r.a=c;for(let f=0;f<i;f++){let u=t.foes[f];if(u.dead||!!u.fly!=!!r.fly)continue;let d=r.x-u.x,g=r.z-u.z,x=.92*(r.r+u.r);if(Math.abs(d)>x||Math.abs(g)>x)continue;let m=Math.sqrt(d*d+g*g)||.001;if(m<x){let p=(x-m)*.48/m;o||(r.x+=d*p,r.z+=g*p),!Ve(u.kind)&&!u.wind&&(u.x-=d*p,u.z-=g*p)}}r.fly||this.avoidTanks(r),ut(r,!!r.fly)}}updateShots(e){let t=this.s;for(let i=t.shots.length-1;i>=0;i--){let r=t.shots[i],s=r.kind==="venom"||r.kind==="acid",o=r.kind==="hive";if(r.kind==="saw"){dg(this,r,e)&&t.shots.splice(i,1);continue}let a=s&&Nl(t)?e*.19:e,l=a*r.speed;if(o){let f=t.foes.find(u=>!u.dead&&u.id===r.target)||this.nearest(r,6.5);f&&(r.a+=Xn(r.a,pt(r,f))*Math.min(1,e*11),r.dx=Math.sin(r.a),r.dz=Math.cos(r.a),r.endH=f.h+.5)}r.x+=r.dx*l,r.z+=r.dz*l,r.travel+=l,r.life-=a;let c=Math.min(1,r.travel/Math.max(.1,r.dist));r.h=r.startH+(r.endH-r.startH)*c+(r.kind==="shell"||r.kind==="acid"||r.kind==="bile"?1.26*Math.sin(Math.PI*c):0);let h=r.travel>=Math.min(r.range,r.cap??r.range)||r.life<=0||Math.abs(r.x)>40||r.z>45.4+5||Math.abs(r.z-t.player.z)>54;if(s){for(let f of bs(t))if(!(f.dead||f.down||f.kind==="plane"&&f.id!==r.target||ee(f,r)>(f.r+.2)**2)&&!(f===t.player&&f.h>.53||Math.abs(r.h-f.h)>(f.kind==="tank"?2:1.65))){this.hurt(f,r.damage),h=!0,this.event("spark",{x:r.x,z:r.z,h:r.h,color:14526719});break}}else{let f=null;for(let u of t.foes)if(!u.dead&&ee(r,u)<(u.r+.32)**2){h=!0,f=u;break}(r.kind==="shell"||r.kind==="bile")&&r.travel>=r.dist&&(h=!0),h&&(f&&r.fork&&dt(t,"arc")&&(f.stun=Math.max(f.stun,.148)),o?f&&(this.damage(f,r.damage,!0),no(t.player,dt(t,"bite")?.76:.38),this.event("spark",{x:r.x,z:r.z,h:r.h,color:12385357})):r.kind==="bile"?(t.zones.push({x:r.x,z:r.z,life:3,r:3.2,tick:0,damage:r.damage*.167,kind:"bile"}),this.blast(r.x,r.z,2.37,r.damage,!0,"bile")):r.kind==="rift"?(t.zones.push({x:r.x,z:r.z,life:1.76,r:3.68,tick:0,damage:r.damage*.151}),this.blast(r.x,r.z,3.31,r.damage,!0,"rift")):this.blast(r.x,r.z,r.kind==="shell"?2.65:3.8,r.damage,r.kind!=="shell"||r.crew,r.kind))}h&&t.shots.splice(i,1)}for(let i of t.zones){i.life-=e,i.tick-=e;for(let r of t.foes)r.dead||ee(r,i)>i.r**2||(i.kind==="bile"?r.corrosion=1.1:!Ve(r.kind)&&!r.wind&&(r.x+=(i.x-r.x)*e*2,r.z+=(i.z-r.z)*e*2),i.tick<=0&&this.damage(r,i.damage*(i.kind==="bile"&&r.burn>0?2:1),!0));i.tick<=0&&(i.tick=.36),i.life<=0&&i.kind!=="bile"&&u1(this,i)}t.zones=t.zones.filter(i=>i.life>0)}shelling(e){let t=this.s,i=t.wave;if(!(t.phase!=="fight"||t.waveTime<1)){if(t.artillery-=e,t.artillery<=0&&t.spawned<t.total){let r=Math.min(3.16,1.75+i*.144),s=Math.max(1.1,1.81-i*.047),o=this.rng()*me,a=i>3?3:i>1?2:1;for(let l=0;l<a;l++){let c=l===0?0:r*1.731,h=o+Math.PI*l,f=t.player.x+Math.sin(h)*c,u=t.player.z+Math.cos(h)*c;t.strikes.push({x:f,z:u,r,life:s+l*.17,span:s+l*.17,source:-1})}t.artillery=Math.max(5.61,10.84-i*.49)+this.rng()*2,(i===1||t.waveTime<9)&&this.notice("Обстрел! Выйди из круга","danger"),this.event("warning",{incoming:s})}for(let r of t.strikes)if(!(r.source!==-1||r.life>e)){this.event("blast",{x:r.x,z:r.z,r:r.r,style:"enemy"});for(let s of bs(t))s.kind!=="plane"&&ee(r,s)<r.r**2&&this.hurt(s,15+Math.round(i*1.6));for(let s of t.foes)!s.fly&&!s.dead&&ee(r,s)<r.r**2&&this.damage(s,40+i*6)}}}updateWave(e){let t=this.s,i=t.wave;if(t.phase==="rest"){t.rest-=e,t.rest<=0&&this.nextWave(i+1);return}if(t.spawnCD-=e,t.spawned<t.total&&t.spawnCD<=0&&t.foes.length<Math.min(42,10+i*2+Math.floor(jo(t.player.z)*10))){let r=t.spawned===4||t.spawned%9===0?2+Math.floor(i/4):0,s=Math.min(42-t.foes.length,t.total-t.spawned,1+Math.min(5,Math.floor(i*.193))+(this.rng()<.34?1:0)+r);for(let o=0;o<s;o++)this.spawn();t.spawnCD=Math.max(.411,1.26-.046*i)*(.83+this.rng()*.36)/(1+jo(t.player.z)*.34)}if(t.spawned>=t.total&&!t.foes.length){if(t.waveBoss){t.waveBoss=!1,t.total++,this.spawn("boss");return}t.strikes=t.strikes.filter(r=>r.source===-2),t.phase="rest",t.rest=t.restSpan=5/(1+Math.max(0,jo(t.player.z))*.56),t.score+=400*i,t.player.hp=Math.min(t.player.maxHp,t.player.hp+Math.ceil(.16*t.player.maxHp)),t.tour.cleared=i,Bi(this),this.event("clear",{n:i})}}step(e,t){let i=this.s;if(i.offering||i.phase==="dead")return;i.time+=e,i.waveTime+=e,i.comboTime-=e,i.comboTime<=0&&(i.combo=0),this.updatePlayer(e,t),i.range||(ax(this,e,Uf),this.updateAllies(e),Wg(this,e));let r=Nl(i)?e*.19:e;if(this.updateFoes(r),this.updateShots(e),i.range||this.shelling(e),lx(this,e,r),i.foes=i.foes.filter(s=>!s.dead),i.allies=i.allies.filter(s=>!s.dead),i.corpses=i.corpses.filter(s=>(s.life-=e)>0),i.strikes=i.strikes.filter(s=>(s.life-=s.source>=0||s.source===-3?r:e)>0&&(s.source<0||i.foes.some(o=>o.id===s.source))),i.range){wg(this,e);return}i.player.dead||(this.updateWave(e),J1(this,e),i.phase!=="dead"&&!i.offering&&this.collect(e)),i.player.dead&&(i.player.hp=0),(i.phase==="dead"||i.time>=i.tour.nextCheck)&&Bi(this)}}});function px(){let n=new ce(74,.148),e=new ce(812,.124),t=new ce(51,.155),i=new ce(121,.084);n.oval(Of,0,.02,-.15,1.027,.735,1.471),n.oval(Wl,0,.36,-.63,.896,.857,1.08),n.oval(Bf,0,.116,.95,.748,.545,.653);for(let r=0;r<9;r++){let s=me*r/9;n.oval(r%2?Xl:Hf,Math.cos(s)*.46,.991,-.609+Math.sin(s)*.638,.26,.22,.259,0,0,0,0)}n.oval(Hf,0,1.13,-.569,.37,.31,.48),n.horn(fn,[[0,.34,1.182,.223],[0,.681,1.459,.165],[0,1.064,1.535,.087],[0,1.52,1.231,0]],7);for(let r of lo){n.horn(fn,[[r*.227,.35,1.172,.215],[r*.681,.483,1.264,.184],[r*.973,.756,1.23,.094],[r*1.19,1.182,.927,0]],7),n.horn(ql,[[r*.164,.447,1.482,.063],[r*.374,.587,1.281,.135],[r*.583,.61,.997,.093],[r*.749,.442,.56,0]],6);for(let s=0;s<3;s++)n.oval(Hf,r*(.219+.146*s),.264-.071*s,1.541-.09*s,.114,.079,.082,0,0,r*.22,0);for(let s=0;s<5;s++){let o=.328-.077*s;n.rod(fn,[r*o,-.038,1.595],[r*(o-.014),-.344+.032*s,1.671],.071,0,5)}n.rod(4989744,[r*.254,-.116,-1.3],[r*.229,.284,-1.857],.249,.14)}e.oval(8263457,.772,.418,-.779,.718,.617,1.266,.023,.097,.22),e.oval(Wl,.79,.707,-.64,.614,.452,1.006,0,.222,.54),e.horn(fn,[[.242,.757,.377,.161],[.642,1.231,-.381,.193],[1.064,1.261,-1.12,.149],[1.312,.868,-2.376,0]],7);for(let r=0;r<4;r++){let s=.083-r*.456,o=1.13+.167*Math.sin(r*1.18);e.horn(r%2?ql:fn,[[.43,.826,s,.134],[o*.817,1.159,s-.137,.137],[o,.954,s-.25,.109],[o+.384,.22,s-.618,0]],6),e.horn(Of,[[o*.89,.647,s,.173],[o*1.11,1.289,s-.243,.139],[o*1.29,1.458,s-.822,0]],5),e.oval(Xl,o*.915,1.257,s-.1,.09,.115,.104,0,0,0,0)}t.horn(fn,[[0,0,0,.266],[.604,-.045,.47,.207],[.743,-.117,1.207,.16],[.563,-.131,1.786,.091],[-.095,.032,2.123,0]],7),t.horn(Wl,[[.018,.008,.019,.278],[.65,.016,.492,.175],[.837,-.058,1.361,0]],6);for(let r=0;r<3;r++)t.rod(fn,[.689,-.061,.674+.299*r],[.339,.032,1.029+.292*r],.143,0,5);return i.horn(Of,[[0,0,0,.249],[.481,.471,.018,.262],[1.18,.588,.12,.158],[1.665,-.231,.188,.139],[1.693,-.941,.286,0]],6),i.horn(Wl,[[.262,.341,.09,.174],[.926,.748,.162,.212],[1.37,.369,.202,.134],[1.573,-.127,.281,0]],5),i.horn(fn,[[.795,.62,.091,.157],[1.066,.891,.035,.139],[1.317,1.19,-.133,0]],6),{body:n.build(.28),carapace:e.build(.29),pincer:t.build(.34),leg:i.build(.38)}}function mx(n,e,t,i,r,s,o){let a=t.walk||0,l=t.motion||0,c=Oe(r,0,.986+.039*Math.sin(a*2)*l+.071*Math.sin(i*3),0,0,-s*.22+o*.095,.03*Math.sin(a)*l);n(e.body,c);let h=Math.min(1,s+.086+.067*Math.sin(3*i)+(t.exposed>0?.85:0));for(let f of lo){let u=Oe(c,1.344*f,.298,-.08,-.147*f*h,-.085,-f*h*.955);n(e.carapace,Oe(u,-1.344*f,-.123,.01,0,0,0,f,1,1)),n(e.pincer,Oe(c,.397*f,-.037,.942,f*(.312*s-.089-o*.234+.096*Math.sin(5*i)),0,.11*f,f,1,1));for(let d=-1;d<=1;d++){let g=a*1.94+Math.PI*(d+f*.5);n(e.leg,Oe(c,f*.639,0,d*.534,-f*(d*.86+.24*l*Math.sin(g)),0,f*(.238*Math.max(0,Math.cos(g))*l),f,1,1))}}}function gx(){let n=new ce(261,.08),e=new ce(877),t=new ce(188,.087),i=new ce(371,.163);n.lathe(1319990,[[-.947,0],[-.524,.443,.413],[-.08,.711,.647],[.455,.717,.42],[.911,.316,.256],[1.119,0]],9),n.oval(2638154,0,.01,.329,.719,.778,.426),n.oval(pp,0,.115,.654,.42,.465,.196),n.oval(16643261,0,.155,.819,.304,.29,.08),n.oval(861745,0,.171,.913,.082,.273,.031);for(let r of lo){n.horn(fn,[[r*.14,-.146,.639,.154],[r*.404,.076,.677,.189],[r*.381,.53,.457,.178],[r*.276,.953,.205,.131],[r*.66,1.545,-.194,0]],7),n.horn(15571817,[[r*.338,.035,.617,.177],[r*.26,-.281,.668,.136],[r*.104,-.645,.713,.084],[0,-1.068,.627,0]],6);for(let s=0;s<3;s++){let o=.128+s*.273;n.horn(fn,[[r*.137,o,.663,.078],[r*.66,o+.193,.382,.134],[r*.883,o+.371,-.154,.112],[r*1.147,o+.603,-.574,0]],5)}}for(let r=0;r<24;r++){let s=r*me/24,o=s+me/24,a=(l,c,h)=>[Math.cos(l)*c,Math.sin(l)*c,h];e.rod(r%3?1851981:ql,a(s,1.45,0),a(o,1.45,0),.093,.106,5),e.rod(pp,a(s,1.323,.09),a(o,1.31,.09),.041,.035,4),r%2===0&&e.horn(fn,[[...a(s,1.384,.06),.126],[...a(s+.092,1.683,0),.073],[...a(s+.09,r%4?1.913:2.104,-.105),0]],5)}t.horn(2246484,[[0,0,0,.273],[.661,.247,-.345,.32],[1.384,.438,-.477,.277],[2.219,.647,-.69,.129],[2.869,.8,-.88,0]],6),t.horn(fn,[[.022,.024,.126,.176],[.697,.428,-.098,.145],[1.427,.621,-.322,.106],[2.346,.766,-.56,0]],6);for(let r=0;r<4;r++){let s=.442+r*.466;t.horn(pp,[[s,.193+s*.26,.037-.272*s,.064],[s+.197,-.049+.262*s,-.245*s,.046],[s+.661,-.252+.222*s,-.21*s,0]],4)}return i.horn(1456707,[[0,0,0,.141],[.094,-.146,0,.129],[.116,-.456,.018,.103]],5),i.rod(4369583,[.081,-.201,.018],[.095,-.275,.01],.137,.125,5),{body:n.build(.244),halo:e.build(),feather:t.build(.183),feel:i.build()}}function xx(n,e,t,i,r,s,o,a){let l=Oe(r,0,Math.sin(i*4)*.155,0,0,.19-s*.33+o*.236,.081*Math.sin(i*2));n(e.body,l),n(e.halo,Oe(l,0,.188,-.692,0,-.437,i*.28+s*.41,1+.11*Math.sin(i*3)));for(let h of lo)for(let f=0;f<3;f++)n(e.feather,Oe(l,h*.49,.44-.27*f,-.026,-h*(.08+.22*f),0,h*(.24+Math.sin(i*4-f*.66)*.214-.357*f+s*.55),h*(1-f*.187),1,1));let c=a?4:7;for(let h=0;h<c;h++){let f=me*h/c,u=Oe(l,Math.cos(f)*.347,-.521,Math.sin(f)*.246,-f,.151+.097*Math.cos(f+i),.182+.33*s);for(let d=0;d<6;d++)n(e.feel,u),u=Oe(u,.114,-.401,.019,0,-.148*Math.sin(i*4-d+f)-o*.173,.442*Math.sin(i*3-d*.914+h),.91)}}function vx(){let n=new ce(107,.115),e=new ce(192,.088),t=new ce,i=new ce,r=new ce,s=new ce,o=2378836,a=6628151,l=10705453;n.horn(Bf,[[0,.34,-2.69,.07],[0,.44,-1.67,.55],[0,.27,-.57,.947],[0,.19,.76,.92],[0,.14,1.3,.52],[0,.08,1.56,.12]],10),n.oval(a,0,-.17,.22,1.12,.78,1.32),n.oval(o,0,.585,-.6,.726,.766,1.48,0,-.125);for(let c=0;c<5;c++){let h=-1.79+c*.49;n.oval(3227206,0,.907+.057*c,h,.698,.294,.469,0,.174,0,0),n.horn(fn,[[0,1,h,.177],[0,1.43,h-.16,.095],[0,1.58,h-.38,0]]);for(let f of lo)n.oval(Xl,f*.473,1.146,h,.109,.054,.224,0,.21,-f*.42,0)}for(let c of lo){n.horn(fn,[[c*.51,.36,.919,.258],[c*.87,.023,1.471,.196],[c*.714,-.358,1.965,.136],[c*.292,-.473,2.087,0]]),n.horn(3226433,[[c*.17,.4,-1.736,.226],[c*.702,.72,-2.331,.318],[c*1.274,1.35,-2.808,0]]),n.horn(12207409,[[c*.118,.514,-2.02,.149],[c*.68,.83,-2.422,.15],[c*1.117,1.46,-2.779,0]]);for(let h=0;h<4;h++){let f=.43+h*.076;n.rod(fn,[c*f,.222-h*.18,1.22],[c*(f-.07),-.061-h*.156,1.636],.092,0,6)}}s.oval(Xl,0,0,0,.602,.683,.59),s.oval(Hf,0,.193,.338,.436,.457,.351),s.oval(Bf,0,.251,.62,.11,.344,.094,0,-.23),s.oval(16773073,-.086,.404,.688,.097,.084,.048),i.horn(o,[[0,0,0,.182],[.201,.169,.308,.182],[.346,.103,.709,.167],[.377,-.083,1.147,.102],[.131,-.321,1.378,0]],6),i.horn(l,[[0,.153,0,.073],[.201,.338,.308,.067],[.346,.239,.709,.059],[.373,.011,1.146,0]],5),e.face([0,.061,1],[3.67,.513,.17],[3.268,.429,-.626],[0,0,-1.35],o,!0),e.box(o,1.484,.17,-.15,2.844,.245,1.568,.034,0,.124);for(let c=0;c<7;c++){let h=.36+.416*c,f=.09+h*.132;e.horn(c%2?4016458:2241084,[[h,f,.555,.25],[h+.146,f-.174,-.682,.261],[h+.331,f-.483,-1.55+.094*c,0]]),e.horn(fn,[[h,f+.21,.49,.094],[h+.15,f+.104,-.29,.075],[h+.304,f-.195,-.98,0]])}for(let c=0;c<2;c++){let h=.986+c*1.496,f=h*.143;e.rod(Bf,[h,f,-.643],[h,f,.827],.335,.373,10),e.rod(ql,[h,f,.647],[h,f,.882],.392,.402,10),e.rod(Of,[h,f,.884],[h,f,.966],.352,.328,10),e.rod(Xl,[h,f,.958],[h,f,.992],.19,.212,9),e.box(Wl,h,f+.31,.127,.13,.034,.891)}e.horn(fn,[[2.89,.342,-.061,.201],[3.391,.533,-.1,.147],[3.759,1.024,.047,0]]);for(let c=0;c<3;c++){let h=Math.cos(c*me/3),f=Math.sin(c*me/3);t.horn(2504254,[[0,0,0,.121],[h*.57,f*.57,-.032,.116],[h*.708,f*.708,-.058,.045]]),t.rod(15373882,[h*.56,f*.56,-.021],[h*.691,f*.691,-.057],.119,.069,5)}return t.oval(fn,0,0,.07,.113,.112,.135),r.rod(7219777,[0,0,0],[0,-.341,.041],.116,.082),r.rod(ql,[0,-.06,.009],[0,-.143,.019],.135,.12),{body:n.build(.22),wing:e.build(.191),rotor:t.build(),heart:s.build(),rib:i.build(),link:r.build()}}function yx(n,e,t,i,r,s,o,a){let l=Oe(r,0,.095*Math.sin(i*3.3),0,0,.115+s*.118-o*.17,.081*Math.sin(i*1.78)),c=t.exposed>0?.89:t.screen?-.264:.16+.195*Math.sin(i*3.4);n(e.body,l),n(e.heart,Oe(l,0,.133,1.149+c*.273,0,0,0,.91+.083*Math.sin(i*8)+c*.143));for(let h of lo){let f=Oe(l,h*.686,.185,-.108,-h*.065,0,h*(.087*Math.sin(i*3.7)-.271*s),h,1,1);n(e.wing,f);for(let u=0;u<2;u++){let d=.986+u*1.496;n(e.rotor,Oe(f,d,d*.143,1.06,0,0,i*(12+2*u)))}for(let u=0;u<4;u++)n(e.rib,Oe(l,h*(.391+.144*u),.774-.252*u,.574,h*(c-.594+u*.122),.147,.036,h,1,1));for(let u=0;u<(a?1:3);u++){let d=Oe(l,h*(.61+.758*u),-.339+.044*u,-.33,.12,0,h*.128);for(let g=0;g<6;g++)n(e.link,d),d=Oe(d,0,-.337,.041,0,.26*Math.sin(i*3-u-g*.82),h*(.223*Math.cos(i*4+u-g*.778)+s*.31),.92)}}}var Of,Bf,fn,ql,Wl,Xl,Hf,pp,lo,_x=qe(()=>{Dn();xt();Of=2297633,Bf=1643557,fn=16242337,ql=12218935,Wl=12131091,Xl=ke(16734220,2.78),Hf=ke(16764217,2.41),pp=ke(4252905,2.36),lo=[-1,1]});function gp(n){let e=n==="spitter",t=n==="skitter",i=e?7436332:t?16745247:12919322,r=new ce(73,.14),s=new ce,o=new ce,a=e?ke(13303577,1.6):Vf;r.oval(bx,0,0,-.089,.47,.375,.665),r.oval(mp,0,0,.364,.341,.31,.339),r.oval(3547952,0,-.025,.583,.243,.192,.211,0,-.25),r.rod(bx,[0,.135,.325],[0,.06,.806],.201,0,5);for(let l of Ts){if(r.oval(i,l*.219,.178,-.165,.293,.323,.62,-l*.09,.146,-l*.095),r.oval(i,l*.211,.184,.252,.233,.229,.31,l*.05,.3,l*.14,0),r.horn(i,[[l*.286,.27,.262,.16],[l*.186,.26,.567,.1],[l*.084,.097,.823,0]],5),e)for(let c=0;c<3;c++){let h=-.59+c*.267;r.oval(c===1?ke(13819665,1.45):12834067,l*.253,.31,h,.243,.292,.225),r.oval(a,l*.318,.546,h,.062,.052,.089,0,0,0,0)}for(let c=0;c<3;c++){let h=l*(.122+c*.099),f=.44-c*.054,u=.035-c*.206;r.horn(e?10849603:mp,[[h,f,u,.116],[h*1.27,f+.189,u-.189,.077],[h*1.65,f+.274,u-.49,0]],5)}for(let c=0;c<2;c++)r.oval(a,l*(.079+.092*c),.097-.076*c,.747-c*.053,.055,.039,.036,0,0,-.28*l,0);r.rod(7617574,[l*.1,.158,.58],[l*.51,.397,.697],.048,0,4)}return e&&r.oval(a,0,-.13,.738,.089,.101,.105,0,0,0,0),s.horn(mp,[[0,0,0,.102],[.348,.192,0,.093],[.539,.065,0,.085],[.677,-.206,.01,.057],[.72,-.482,.072,0]],5),s.horn(i,[[.234,.124,0,.067],[.386,.187,0,.118],[.55,.019,0,.107],[.633,-.188,.032,0]],5),o.horn(Ea,[[0,0,0,.101],[.065,-.072,.106,.077],[.022,-.159,.247,.046],[-.151,-.209,.397,0]],6),o.rod(Ea,[.065,-.072,.106],[-.062,-.08,.171],.052,0,4),{body:r.build(.32),leg:s.build(.32),jaw:o.build()}}function Mx(n=!1){let e=new ce(634,.115),t=new ce(145,.14),i=new ce(46,.1),r=3286582,s=4731968,o=2366763;e.lathe(o,[[-.51,0],[-.45,.361,.268],[.019,.34,.236],[.44,.61,.329,.04],[.65,.783,.353,.06],[.804,.496,.285,.073],[.895,0]],8),e.oval(9314838,0,.272,.189,.395,.579,.194),e.oval(o,0,.288,-.168,.493,.578,.22);for(let a of Ts){e.oval(s,a*.325,.546,.245,.382,.272,.281,0,0,a*.232),e.oval(r,a*.262,.558,-.177,.392,.364,.29);for(let l=0;l<3;l++)e.oval(r,a*(.169+.036*l),-.185+.192*l,.243,.242,.169,.169,0,.18,.48*a,0),e.rod($l,[a*.016,-.24+.188*l,.33],[a*.326,-.107+.197*l,.334],.026,.012,4);e.horn($l,[[a*.046,.465,.45,.047],[a*.28,.643,.507,.031],[a*.343,.568,.494,.018],[a*.644,.719,.321,0]],4),e.oval(r,a*.316,-.218,.016,.221,.298,.264,0,0,0,0),e.horn(s,[[a*.45,.589,-.01,.227],[a*.663,.76,.04,.196],[a*1.05,.966,-.058,0]],6);for(let l=0;l<3;l++){let c=a*(.322+l*.145);e.horn(r,[[c,.748,-.086,.161],[c*1.23,.968,-.17,.084],[c*1.45,1.073,-.428,0]],5)}}e.oval(o,0,.937,.297,.33,.347,.326,0,.16),e.oval($l,0,.866,.536,.21,.225,.086,0,0,0,0),e.horn(r,[[0,.991,.536,.165],[0,1.17,.392,.141],[0,1.48,.288,0]],6);for(let a of Ts){e.horn(s,[[a*.037,.952,.626,.061],[a*.194,1.083,.536,.104],[a*.34,1.133,.25,.04]],6),e.oval(Vf,a*.137,.984,.616,.102,.029,.039,0,0,a*.352,0),e.horn(r,[[a*.216,.96,.489,.128],[a*.18,.786,.497,.105],[a*.029,.584,.532,0]],5);for(let l=0;l<3;l++){let c=a*(.035+l*.048),h=.925-l*.023;e.rod(o,[c,h,.624],[c*.88,h-.078,.63],.025,0,5),e.rod(Vf,[c*.81,.719,.577],[c,.835,.621],.025,0,5)}if(e.horn(Ea,[[a*.18,1.026,.262,.169],[a*.396,1.066,.283,.155],[a*.586,1.184,.247,.116],[a*.62,1.382,.234,.083],[a*.535,1.563,.287,.049],[a*.326,1.703,.486,0]],7),e.rod(11765076,[a*.319,1.055,.272],[a*.369,1.065,.27],.172,.171),n){e.horn(Ea,[[a*.287,1.093,.226,.115],[a*.664,1.224,.351,.096],[a*.947,1.212,.682,.068],[a*1.092,1.103,1.108,0]],6);for(let l=0;l<5;l++){let c=a*(.089+l*.147),h=1.74-l*.13;e.horn(12523826,[[c,.664,-.134,.132],[c*1.19,h-.33,-.315,.126],[c*1.41,h,-.277,0]],5)}}}if(n){e.rod(4001302,[0,.391,.399],[0,.391,.54],.355,.326,12);for(let a=0;a<14;a++){let l=a*me/14,c=l+me/14;e.rod(a%2?Ea:14062152,[Math.sin(l)*.329,.39+Math.cos(l)*.329,.561],[Math.sin(c)*.329,.39+Math.cos(c)*.329,.562],.052,.058,5),e.oval($l,Math.sin(l)*.241,.39+Math.cos(l)*.241,.566,.076,.078,.093,0,0,0,0)}e.oval(Vf,0,.39,.602,.093,.145,.058)}t.oval(11938066,.045,-.29,0,.212,.401,.223),t.oval(s,.026,-.194,-.022,.261,.349,.284),t.oval(r,.08,.036,0,.361,.295,.382);for(let a=0;a<3;a++)t.horn(a%2?s:r,[[.16,.098-a*.103,.115,.19],[.362,.169-a*.12,.119,.104],[.612,.322-a*.121,-.074,0]],5);t.horn(o,[[.076,-.463,0,.202],[.189,-.65,.067,.269],[.239,-.952,.152,.292],[.201,-1.151,.248,.189]],7),t.oval(r,.157,-1.136,.271,.297,.252,.271),t.horn($l,[[.202,-.493,.176,.039],[.262,-.709,.294,.033],[.371,-.845,.295,.023],[.328,-1.087,.403,0]],5),t.horn(s,[[.332,-.938,.066,.115],[.429,-.736,-.034,.109],[.497,-.446,-.223,0]],6);for(let a=0;a<3;a++){let l=.011+a*.161;t.horn(Ea,[[l,-1.233,.358,.094],[l+.035,-1.401,.449,.067],[l-.026,-1.575,.516,.049],[l-.146,-1.669,.554,0]],6)}i.oval(r,0,-.156,.081,.202,.35,.228,0,-.4),i.rod(11217691,[0,-.246,.092],[0,-.426,.144],.17,.161),i.horn(o,[[0,-.336,.135,.221],[0,-.524,.072,.164],[0,-.681,-.006,.157],[0,-.937,.054,.194]],6),i.horn(s,[[0,-.632,.074,.116],[0,-.401,.217,.149],[0,-.207,.33,0]],5),i.oval(o,0,-.891,.086,.21,.138,.253);for(let a of Ts)i.rod(12686694,[a*.079,-.947,.171],[a*.102,-1.014,.377],.111,.058,5);return{body:e.build(.25),arm:t.build(.16),leg:i.build(.27)}}function wx(n){let e=new ce(168,.135),t=new ce,i=new ce,r=n?6367383:9970280,s=n?9777088:13119616,o=3545156;e.lathe(r,[[-.136,0],[-.135,.582,.436,.042],[.121,.474,.369,.028],[.286,.336,.247],[.437,0]],8),e.oval(3019582,0,-.099,.098,.387,.318,.351),e.oval(ke(16001712,2.75),0,-.047,.389,.184,.192,.102),e.oval(ke(16758762,1.6),0,-.028,.481,.097,.141,.038),e.oval(5572160,0,-.021,.526,.031,.125,.011),e.oval(ke(16474350,2.7),0,.282,.244,.075,.128,.034,0,-.68,0,0);for(let c of Ts)e.horn(6627692,[[0,.217,.278,.139],[c*.238,.093,.411,.091],[c*.64,-.162,.391,0]],6),e.horn(o,[[c*.234,.09,0,.146],[c*.34,.312,-.104,.074],[c*.378,.611,-.258,0]],6),e.oval(ke(16738021,2),c*.21,-.205,.327,.073,.029,.076,0,0,.3*c,0);let a=[[0,0,0],[.304,.334,-.168],[.686,.515,-.251],[.96,.255,-.35],[1.12,-.277,-.371],[.764,-.108,-.223],[.659,-.259,-.141],[.34,-.187,-.105],[.254,-.307,-.054]];for(let c=1;c<a.length-1;c++)t.tri(a[0],a[c],a[c+1],c%2?r:s,!0);t.horn(o,[[0,0,0,.082],[.304,.334,-.168,.069],[.686,.515,-.251,.066],[.96,.255,-.35,.04],[1.12,-.277,-.371,0]],5),t.rod(o,a[2],[.744,.73,-.29],.064,0,5),t.rod(o,a[2],a[6],.04,.017,5),t.rod(o,a[1],a[8],.031,.016,5),i.horn(s,[[0,0,0,.078],[.052,-.183,.008,.069],[0,-.33,.025,.058]],5);let l=new ce;return l.horn(s,[[0,0,0,.064],[-.079,-.214,.033,.046],[-.036,-.324,.052,.025],[.047,-.452,.056,0]],5),{body:e.build(.19),wing:t.build(),arm:i.build(),tip:l.build()}}function Sx(){let n=Mx();return{beetle:gp("beetle"),skitter:gp("skitter"),spitter:gp("spitter"),demon:n,titan:n,boss:Mx(!0),queen:px(),herald:gx(),ark:vx(),wing:wx(!1),horror:wx(!0)}}function Ca(n,e,t,i,r,s=!1,o=!1){let a=t.kind,l=e.foes[a],c=t.walk||0,h=t.motion||0,f=t.wind>0?1-t.wind/t.maxWind:0,u=(t.recoil||0)*4,d=s?1:0;if(a==="ark")return yx(n,l,t,i,r,f,u,o);if(a==="queen")return mx(n,l,t,i,r,f,u);if(a==="herald")return xx(n,l,t,i,r,f,u,o);if(l.jaw){let g=a==="spitter"?1.15:a==="skitter"?.77:1,x=Oe(r,0,(.474+.038*Math.sin(c*2)*h)*g,0,0,-f*.25+u*.18,.065*h*Math.sin(c),g);n(l.body,x);for(let m of Ts){n(l.jaw,Oe(x,.194*m,-.012,.625,m*(f*.77+.073*Math.sin(i*7)-u*.28),0,0,m,1,1));for(let p=-1;p<=1;p++){let _=c*2.3+Math.PI*(p+m*.5);n(l.leg,Oe(x,m*.287,-.023,.287*p,-m*(p*.69+.298*h*Math.sin(_)),0,m*(.365*Math.max(0,Math.cos(_))*h+d*.92),m,1,1))}}}else if(l.wing){let g=Oe(r,0,.064*Math.sin(i*5),0,0,f*-.28+u*.16,Math.cos(i*4)*.088,a==="horror"?1.47:1);n(l.body,g);for(let m of Ts)n(l.wing,Oe(g,m*.338,.017,-.02,-m*.189,0,m*(Math.sin(i*9+t.id)*.49+.12),m,1,1));let x=o?3:6;for(let m=0;m<x;m++){let p=me*m/x,_=Math.sin(i*3.2+m),M=o?2:3,v=Oe(g,Math.cos(p)*.191,-.231,Math.sin(p)*.184,0,.25+.23*Math.sin(p)-u*.84,Math.cos(p)*.511+.24*_);for(let T=0;T<M;T++)n(l.arm,v),v=Oe(v,0,-.308,.019,0,Math.sin(i*3-T+m)*.335,Math.cos(i*4-T+m)*.471,.948);n(l.tip,v)}}else{let g=a==="boss"?1.86:a==="titan"?1.226:.877,x=Oe(r,0,(1.292+.027*Math.sin(i*3+t.id)+.073*Math.abs(Math.sin(c))*h-f*.151)*g,0,0,0,0,g),m=Oe(x,0,0,0,.11*Math.sin(c)*h,.171+Math.cos(i*3+t.id)*.027+u*.322-f*.29,.035*Math.sin(c));n(l.body,m);for(let p of Ts)n(l.arm,Oe(m,.674*p,.548,0,-p*.145,p*Math.sin(c)*h*.492-f*1.93-u*.689,p*(.102+.023*Math.sin(i*3+t.id)+f*.53),p,1,1)),n(l.leg,Oe(x,.266*p,-.273,0,p*.119,-p*Math.sin(c)*h*.464,p*.146))}}var Ts,Ea,mp,bx,$l,Vf,Gf=qe(()=>{Dn();_x();xt();Ts=[-1,1],Ea=15912096,mp=2498606,bx=1446175,$l=ke(16728593,2.6),Vf=ke(16760085,3)});function GM(){let n=document.createElement("canvas");n.width=n.height=640;let e=si(75),t=n.getContext("2d",{alpha:!1}),i=t.createRadialGradient(320,320,39,320,320,432);i.addColorStop(0,"#3a5b65"),i.addColorStop(.59,"#1b3445"),i.addColorStop(1,"#101e2b"),t.fillStyle=i,t.fillRect(0,0,640,640);for(let o=0;o<=32;o++)t.fillStyle=o%4?"#9ccbd811":"#b0ddd625",t.fillRect(20*o,0,1,640),t.fillRect(0,20*o,640,1);t.translate(320,320);for(let o=-3;o<4;o++)for(let a=-3;a<4;a++)t.fillStyle="#cef7ee39",t.fillRect(a*80-4,o*80,9,1),t.fillRect(a*80,o*80-4,1,9);t.strokeStyle="#9acdd333",t.lineWidth=1.2;for(let o of[177,232,239])t.beginPath(),t.arc(0,0,o,0,me),t.stroke();for(let o=0;o<108;o++)t.fillStyle=o%9?"#c7e7d433":"#f5d7a488",t.fillRect(-.5,238,1,o%9?4:13),t.rotate(me/108);for(let o=0;o<26087;o++)t.fillStyle=o%3?"#13172225":"#c3cbb81c",t.fillRect(e()*640-320,e()*640-320,1+e(),1);let r=t.createRadialGradient(0,0,248,0,0,318);r.addColorStop(0,"#0e1c2800"),r.addColorStop(1,"#0e1c28"),t.fillStyle=r,t.fillRect(-320,-320,640,640);let s=new Zi(n);return s.colorSpace=an,s}function WM(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256),e.fillStyle="#0f1f28",e.beginPath(),e.arc(0,0,254,0,me),e.fill();let t=e.createRadialGradient(0,0,29,0,0,239);t.addColorStop(0,"#060d14"),t.addColorStop(1,"#2c424b"),e.fillStyle=t,e.beginPath(),e.arc(0,0,247,0,me),e.fill();for(let s of[208,245])e.strokeStyle="#d5ba7b",e.lineWidth=2,e.beginPath(),e.arc(0,0,s,0,me),e.stroke();for(let s=0;s<96;s++)e.fillStyle=s%4?"#97a7a7":"#f5d29a",e.fillRect(-1,215,2,s%4?12:20),s%24===0&&(e.fillStyle="#eb5229",e.fillRect(-7,203,14,36)),e.rotate(me/96);let i=new Zi(n);i.colorSpace=an,i.anisotropy=4;let r=new Vt(new Wn(2,2),new gi({map:i,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}function Tx(n,e,t){let i=n.demo=new Fs;i.background=GM(),n.demoBatch=new ta(i,e()),n.demoCamera=new Vs(-1,1,1,-1,.1,85);let r=t(i,!1);r.key.position.set(-5,7,5),r.key.intensity=1.15,r.fill.position.set(1,3,-5),r.fill.color.set(11397887),r.fill.intensity=2.14,i.add(new ll(16772314,.35)),n.pedestal=WM(),i.add(n.pedestal),n.flash=new Vt(new Bs(1),new gi({color:16741414})),i.add(n.flash)}function Ax(n,e,t,i,r){let s=n.demo,o=n.demoBatch,a=n.libs,l=a.guns[e],c=a.foes[e],h=($,J)=>o.put($,J),f=n.demoCamera,u=n.w,d=n.h,g=u<=d,x=n.galleryRect||{top:d*.12,bottom:d*.576},m=r?.rect,p=m?.width??u*(g?.936:.519),_=Math.max(30,m?.height??(g?x.bottom-x.top:d*.802)),M=m?m.left+p*.5:u*(g?.5:.706),v=m?m.top+_*.5:g?x.top+_*.5:d*.494;a.grafts.configure(e,r?.forms||[]);let T=a.grafts.fangs,[y,w,E,b]=l?[l.length+(T?1.29:.789),r?1.292:1.19,0,0]:VM[e],S=Math.max(y/p,w/_);Object.assign(f,{left:-M*S,right:(u-M)*S,top:v*S,bottom:(v-d)*S}),f.position.set(0,E+(l?2.43:6.23),25),f.lookAt(0,E,0),f.updateProjectionMatrix();let R=r?Math.min(_*2.32,p*1.37):Math.min(_*1.12,p*.806),P=s.background;P.repeat.set(u/R,d/R),P.offset.set(.5-M/R,.5-(d-v)/R),n.pedestal.visible=!!b,n.pedestal.scale.setScalar(b),n.flash.visible=!1;let k=t-(n.actedAt??-1e3),O=i-(c?.halo?.37:e==="hero"?.958:.684),G=Math.max(0,1-k/.304),V=k<.41?.41-k:0,U=k>.41&&k<.91?Math.sin((k-.41)*Math.PI*2):0,z=be(0,nn[e]?.fly||0,0,O);if(o.start(),l){let $=Oe(be(0,Math.sin(t*2.7)*.024,0,i+Math.PI/2-(e==="triple"?.59:.317),-.071-G*.128,.202),0,0,-(l.length-.36)*.5-G*.087-(T?.196:0));la(h,l,$,.154*Math.sin(t*3)+.211+G*.511,t,r?a.grafts:null),G>.25&&(n.flash.position.set(0,0,l.length+.085).applyMatrix4($),n.flash.visible=!0,n.flash.material.color.set(Ye[e].color),n.flash.quaternion.setFromRotationMatrix($),n.flash.scale.set(.157*G,.117*G,.33*G))}else c?Ca(h,a,{kind:e,walk:t*4,id:1,motion:.07,wind:V,maxWind:.41,recoil:U*.194,exposed:k<1.41||t%4.4>2.9?1:0},t,z):Vi(h,a,{form:"rifle",skin:r?.skin||n.outfit,role:r?.role,h:0,walk:0,id:1,a:O,dir:O,recoil:.138*G},t,z,!r?.role);o.end(),n.renderer.render(s,f)}var VM,Ex=qe(()=>{Qi();Dn();ca();Gf();xa();ai();xt();VM={ark:[10.84,8.82,2.32,3.14],hero:[3.87,3.25,1.012,1.38],beetle:[2.98,1.99,.54,1.28],skitter:[2.38,1.64,.46,1.01],spitter:[3.31,2.21,.57,1.52],wing:[3.73,4.3,1.654,1.52],demon:[3.24,3.38,1.16,1.23],titan:[4.42,4.72,1.661,1.71],horror:[5.25,5.34,2.096,2.03],queen:[7.6,4.97,1.423,3.18],herald:[8.21,7.39,2.808,2.73],boss:[6.87,7.61,2.713,2.62]}});function XM(){let n={},e=new ce,t=16375476,i=15051873,r=4298156,s=2434608;e.box(3622978,0,.49,0,1.07,.92,.64),e.box(2700087,0,.534,.331,.963,.652,.042);for(let f of[-1,1])e.box(10048825,f*.487,.47,.216,.112,1,.325),e.rod(s,[f*.323,.426,.31],[f*.323,.426,.418],.121,.127,9),e.rod(i,[f*.323,.426,.417],[f*.323,.426,.437],.094,.082,9);e.box(15975280,0,.694,.364,.55,.154,.021);for(let f=0;f<6;f++)e.box(s,-.21+.085*f,.728,.379,.017,.074,.022);e.rod(s,[-.421,.92,-.178],[-.493,2.366,-.157],.035,.017),e.oval(ke(9366271),-.493,2.366,-.157,.067,.063,.057),e.box(r,.294,1.02,.032,.135,.208,.152),n.radio=e.build();let o=new ce;o.box(10313781,0,.296,0,.903,.484,.676);for(let f of[-1,1])o.box(i,.343*f,.291,0,.07,.529,.708),o.box(s,.343*f,.341,.368,.112,.174,.049);o.box(t,0,.566,0,.483,.038,.37,.21),o.star(13840675,0,.591,0,.135,.21,-Math.PI/2),n.case=o.build();let a=new ce;a.rod(s,[0,.012,0],[0,.173,0],.415,.377,10),a.rod(r,[0,.163,0],[0,.211,0],.334,.267,10),a.rod(s,[0,.215,0],[0,.239,0],.172,.166,9);for(let f=0;f<8;f++){let u=f*me/8;a.box(t,Math.sin(u)*.33,.185,Math.cos(u)*.33,.05,.043,.095,u)}n.mine=a.build();let l=new ce;for(let f=0;f<8;f++){let u=f*me/8,d=Math.sin(u),g=Math.cos(u);l.oval(5642555,d*.78,.35,g*.78,.362,.371,.468,u,-.27,.21,0),l.horn(16439694,[[d,.26,g,.114],[d*1.1,.62,g*1.1,.087],[d*.93,.85,g*.93,0]])}for(let f=0;f<6;f++){let u=.46*Math.cos(f*1.256),d=.46*Math.sin(f*1.256);l.oval(ke(13561443,1.13),f===5?0:u,.482,f===5?0:d,.289,f===5?.66:.44,.263)}n.eggs=l.build(.24);let c=new ce;c.oval(7476273,0,.12,0,.41,.26,.36,0,0,0,0),c.horn(16769698,[[0,.07,0,.227],[0,.731,-.09,.139],[0,1.139,-.51,0]]),n.tooth=c.build(.11);let h=new ce;h.oval(1524063,0,0,0,.255,.259,.425);for(let f=0;f<3;f++)for(let u of[-1,1]){let d=u*(.59+f*.083);h.horn(f===1?12441049:2523060,[[u*.173,.04,.29-f*.164,.114],[d,.22,.15-f*.217,.083],[d*1.26,.071,-.27-f*.217,0]],4)}return h.oval(ke(7471103),0,0,.344,.17,.137,.157),n.twin=h.build(),n}function qM(n,e,t){let i=e.time,r=e.unit,s=n.fx,o=e.ops.job;if(r.anchor&&s.ground("hoop",r.anchor.x,r.anchor.z,2.51,10022143,.17),e.sortie){let d=e.sortie;if(d.id==="siege"){t("radio",d,-.29,.11,1.51);let g=d.flash>0?16738376:7602109;s.ground("hoop",d.x,d.z,3.31,g,.126);let x=un(d,3.54);x.x-=.623,s.glow(x,1.45,g),d.hp<d.maxHp/2&&s.fire(d.x+.42,d.z,.62,1,i,!0)}else if(e.front.cleared>=3&&n.near(d.x,d.z,6)){s.ground("hoop",d.x,d.z,3.8,6487976,.132),s.ground("hoop",d.x,d.z,3.8*d.count/d.goal,14876603,.17),s.put("pillar",be(d.x,Se(d.x,d.z)+2.51,d.z,0,0,0,3.6,5,3.6),4915097),s.glow(un(d,.6),3.83,4915076);for(let g=0;g<3;g++)s.glow(un(d,(e.time*2+g)%3+.32),.81,5635976)}}for(let d of r.mines)n.near(d.x,d.z)&&(t("mine",d,0,.02,.82),s.ground("hoop",d.x,d.z,.49,6680575,.11),s.glow(un(d,.25),.495,6675711));for(let d of e.allies)d.dead||!n.near(d.x,d.z,4)||(e.ops.shock>0&&!d.down&&d.kind!=="plane"&&s.ground("hoop",d.x,d.z,3.8,6553343,.117),d.role&&(d.down?(s.ground("hoop",d.x,d.z,1.65,16674883,.126),s.put("kit",be(d.x,Se(d.x,d.z)+1.12+.1*Math.sin(i*6),d.z,i*.85))):s.ground("hoop",d.x,d.z,.606,d.role==="medic"?9043900:d.role==="gunner"?16431187:7921151,.113)));for(let d of e.foes)n.near(d.x,d.z)&&(d.armor&&ee(d,e.player)>36&&s.ground("hoop",d.x,d.z,d.r+.23,8226303,.14),d.bomb&&s.put("shard",be(d.x,Se(d.x,d.z)+d.h+d.r*1.67+.19,d.z,i,0,.6,.181,.243,.181),16720708),d.fury&&d.hp<d.maxHp*.55&&s.glow(un(d,d.h+.64),1.32,15870745));if(!o||e.foes.some(d=>d.kind==="ark")||!n.near(o.x,o.z,o.r+2))return;let{x:a,z:l,id:c}=o,h=ee(e.player,o)<o.r*o.r,f=h?11927436:16767846,u=Se(a,l);if(s.ground("hoop",a,l,o.r,f,.14),h||s.ground("hoop",a,l,o.r*(.68+.309*(i*.813%1)),f,.16),!(c==="train"||c==="prey")){if(o.ride){t("eggs",o,.36,.12,1.43);for(let d=0;d<4;d++){let g=d*1.57+.57;t("tooth",{x:o.x+Math.sin(g)*1.49,z:o.z+Math.cos(g)*1.49},g,.04,1.33)}}else if(c==="armor")ia((d,g)=>n.batch.put(d,g),n.libs,{kind:"tank",a:Math.PI,turret:Math.PI,recoil:0},i,be(a,u+.062,l,Math.PI,0,0,.829)),s.shadow(a,l,1.64,2.15,Math.PI);else if(c==="recon"||c==="breakthrough")t("radio",o,.26,.12,1.41),s.ground("hoop",a,l,o.r*(.23+.769*o.hold/2),e.player.trigger?16738634:8847325,.175),s.glow(un(o,3.35),1.82,7728127);else if(["mast","flag","towers"].includes(c))t(c==="mast"||c==="flag"&&o.n?"radio":c==="towers"?"mine":"case",o,.32,.1,1.16);else if(c==="eggs")t("eggs",o);else if(c==="help"){let d=be(a,u+.207,l,.307,1.45,.15);Vi((g,x)=>n.batch.put(g,x),n.libs,{h:0,a:0,id:12},i,d,!1,!0),s.put("kit",be(a,u+.98+Math.sin(i*4)*.09,l,-.24,.34,.14,1.23))}h||(s.put("pillar",be(a,u+1.36,l,0,0,0,1.55,2.58,1.55),f),s.glow(un(o,.79),1.672,16759864))}}function Cx(n,e){let t=n.fx,i=e.time,r=e.player,s=e.tour.ability,o=(c,h,f=0,u=.1,d=1)=>{n.props??(n.props=XM()),n.batch.put(n.props[c],be(h.x,Se(h.x,h.z)+u,h.z,f,0,0,d))},a=e.foes.find(c=>c.kind==="ark"&&c.screen&&!c.dead);if(a){let c=a.screen;o("radio",c),t.ground("hoop",c.x,c.z,2.87,4325375,.16),t.ground("disk",c.x,c.z,2.87,1415576,.15),t.ground("hoop",c.x,c.z,.46+2.41*(c.charge/1.82),11534327,.176),t.line(un(c,2.26),un(a,a.h),.054,10936319),t.glow(un(c,2.26),1.8,6613503);for(let h=0;h<8;h++){let f=i*1.9+h*me/8,u=un(a,a.h+.35);t.put("shard",be(u.x+Math.sin(f)*2.13,u.y,u.z+Math.cos(f)*2.13,f,.34,0,.374,.761,.086),5627353)}}if(e.range||qM(n,e,o),!e.tour.genes.length)return;let l=(c,h,f)=>{if(!n.near(h.x,h.z,4))return;let u=be(h.x,Se(h.x,h.z)+h.h+.1,h.z,h.a,0,0,f);Ca((d,g)=>n.batch.put(d,g,ke(2949113,2.61)),n.libs,{kind:c,motion:1,walk:i*18,a:h.a,id:13},i,u,!1,!0),t.glow(un(h,h.h+.46),1.56,1878702)};s.plane&&i<s.plane.launched+2.42&&l("horror",yg(s.plane,i),1.53);for(let c of s.ghosts||[])l(c.kind,c,.75),t.ground("hoop",c.x,c.z,.695,9175039);if(Fn(e,"orbit"))for(let c=0;c<3;c++){let h=Qd(r,i,c),f=un(h,h.h);t.put("sawBlade",be(f.x,f.y,f.z,i*16,.23,1.57,1.42)),t.glow(f,1.09,14907435),t.shadow(h.x,h.z,.471,.46,0)}if(Fn(e,"echo")){let c=ep(r,i),h=un(c,c.h),f=s.twinAim??r.a;o("twin",c,f,c.h);let u=be(h.x,h.y,h.z,f,0,0,.49);la((d,g)=>n.batch.put(d,g,ke(6810111,2)),n.libs.guns[r.form],Oe(u,0,-.329,-.19),.15,i),t.glow(h,.99,1739725)}if(Fn(e,"mirror")&&!(s.mirror>i))for(let c=0;c<3;c++){let h=i*1.6+c*me/3;t.put("shard",be(r.x+Math.sin(h)*1.19,Se(r.x,r.z)+1.17,r.z+Math.cos(h)*1.19,h,.39,.3,.144,.37,.082),8185599)}if(Fn(e,"storm"))for(let[c,h]of tp(e)){let f=un(c,1.31),u=un(h,1.31),d=f.clone().lerp(u,.5);d.y+=Math.sin(i*42)*.146,t.line(f,d,.059,11888895),t.line(d,u,.047,14394879),e.range&&t.glow(u,.824,13475583)}for(let c of s.mouths||[]){if(!n.near(c.x,c.z,5))continue;let h=1-(c.until-i)/.89,f=3.26*(1-h**4);t.ground("disk",c.x,c.z,f,6358071,.15),t.ground("hoop",c.x,c.z,f,16734344,.142);for(let u=0;u<14;u++){let d=u*me/14;o("tooth",{x:c.x+f*Math.sin(d),z:c.z+f*Math.cos(d)},d,.139,1.21+h*.58)}}if(s.sun>i){let c=un(r,3.26),h=i*2.91;t.put("shell",be(c.x,c.y,c.z,h,0,0,.638),2165800),t.glow(c,2.83,16281114);for(let f=0;f<3;f++){let u=h+f*me/3,d=un({x:r.x+Math.sin(u)*10.5,z:r.z+Math.cos(u)*10.5},.48);t.line(c,d,.173,16742457),t.line(c,d,.081,16777163),t.glow(d,1.44,16742681)}}}var un,Rx=qe(()=>{Qi();Dn();xt();wa();uf();xa();ca();Gf();un=(n,e)=>new F(n.x,Se(n.x,n.z)+e,n.z)});function xp(n){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d"),i=t.createRadialGradient(48,48,0,48,48,48);for(let[r,s]of n)i.addColorStop(r,"rgba(255,255,255,"+s+")");return t.fillStyle=i,t.fillRect(0,0,96,96),new Zi(e)}function ZM(){let n={transparent:!0,depthWrite:!1},e=wi({fog:!1}),t=wi({...n,blending:Gs,map:xp([[0,.89],[.15,.61],[.53,.143],[1,0]])}),i=wi({...n,map:xp([[0,.76],[.47,.558],[.76,.29],[1,0]]),opacity:.87}),r=wi({...n,map:xp([[0,.68],[.45,.44],[.76,.23],[1,0]]),opacity:.69}),s=wi({...n,opacity:.25,blending:Gs}),o=wi({...n,opacity:.89,side:Zt,depthTest:!0}),a=wi({...n,opacity:.24,side:Zt}),l=new ce;l.box(14603962,0,0,0,.577,.355,.458),l.box(11808033,0,.186,0,.137,.017,.401),l.box(11808033,0,.186,0,.402,.018,.134),l.box(11808033,0,0,.234,.091,.271,.021),l.box(11808033,0,0,.234,.278,.092,.021);let c=new ce;return c.box(16769431,0,.032,0,.669,.156,.128),c.box(16760649,-.315,0,0,.354,.227,.119,0,0,.119),c.box(16758847,-.089,-.126,0,.111,.251,.116,0,0,-.342),c.box(16772508,.125,-.112,0,.168,.244,.117,0,0,.242),c.box(16773826,.43,.042,0,.23,.069,.081),{sawBlade:[Ld(),wi({vertexColors:!0,side:Zt})],cone:[new wr(.04,.49,1,8,1,!0),wi({...n,opacity:.123,blending:Gs,side:Zt})],boot:[new Wn(1,1),wi({...n,opacity:.586})],glow:[new Wn(1,1),t],shadow:[new Wn(1,1),i],smoke:[new Wn(1,1),r],beam:[new wr(.5,.5,1,5,1,!0),e],shard:[new Bs(1),e],pillar:[new wr(.071,.21,1,7,1,!0),s],hoop:[new rl(.94,1,40),o],disk:[new il(1,32),a],kit:[l.build(),wi({vertexColors:!0})],gun:[c.build(),wi({vertexColors:!0})],speck:[new sl(1),e],shell:[new Os(1,1),e]}}function Ra(n,e,t,i,r,s){for(let o=0;o<t;o++){let a=Math.random()*me,l=r*(Math.random()+.25),c=.19+Math.random()*.34;n.push({type:"bit",p:e.clone(),v:new qt(Math.sin(a)*l,Math.random()*r*1.5,Math.cos(a)*l),size:s*(.45+Math.random()),color:Array.isArray(i)?i[o%i.length]:i,life:c,duration:c})}}var qt,Ix,wi,$M,Px,YM,f6,Kt,u6,Lx,kx,Wf,Dx=qe(()=>{Qi();Dn();ai();If();zl();oa();gf();Jt();xt();qt=F,Ix=new qt(0,1,0),wi=(n={})=>new gi(n),$M=[16711663,9763583,4442367,1535723],Px=[16775053,16749859,16735763,13381655],YM={heal:"#85ff9a",squad:"#96eeff",ally:"#ffe191",strafe:"#8dfef2",...Object.fromEntries(Object.entries(Ye).map(([n,e])=>[n,e.color]))};f6=new Ue,Kt=(n,e,t=0)=>new qt(n,Se(n,e)+t,e),u6=ke(16732195,1.6),Lx=new ti,kx=new qt;Wf=class{constructor(e){this.v=e,this.library=ZM(),this.reset()}reset(){this.steps=[],this.foot=-1,this.parts=[],this.shake=0}tune(e){this.crowded=e.forms.length>7||e.foes.length>18||e.shots.length>23,this.cap=this.v.detail?this.crowded?284:415:this.crowded?158:229}put(e,t,i=16777215){let[r,s]=this.library[e];this.v.batch.put(r,t,i,s)}line(e,t,i,r){let s=kx.subVectors(t,e),o=s.length();if(o<.01)return;let a=new ft().compose(new qt().lerpVectors(e,t,.5),Lx.setFromUnitVectors(Ix,s.normalize()),new qt(i,o,i));this.put("beam",a,r)}ground(e,t,i,r,s,o=.074,a=r,l=0){this.put(e,be(t,Se(t,i)+o,i,l,-Math.PI/2,0,r,a,1),s)}glow(e,t,i,r=!1){let s=new ft().compose(e,this.v.camera.quaternion,kx.setScalar(t));this.put(r?"smoke":"glow",s,i)}shadow(e,t,i,r,s,o=2168608){let a=be(e,Se(e,t)+.055,t,s,-Math.PI/2,0,i*2.22,r*2.22,1);this.put("shadow",a,o)}event(e){let t=this.parts,i=this.crowded,r=this.v.detail&&!i;switch(e.t){case"ray":{let s=e.style==="ally"||e.style==="strafe"||e.style==="squad",o=["laser","beam","arc","watch","frost"].includes(e.style),a=Kt(e.x,e.z,e.h),l=Kt(e.x2,e.z2,e.h2),c=e.a===void 0||e.style==="watch"?0:s?.86:1.31,h=e.style==="heal"?.43:e.style==="squad"?.128:s?.074:e.style==="harpoon"?.211:o?i?.073:.111:.069,f=l.clone().sub(a);f.length()>c&&a.addScaledVector(f.normalize(),c);let u=YM[e.style];if(e.style==="arc"){let d=a,g=r?8:4;for(let x=1;x<=g;x++){let m=a.clone().lerp(l,x/g);x!==g&&(m.y+=Math.random()*.52-.22,m.x+=Math.random()*.49-.21,m.z+=Math.random()*.47-.23),t.push({type:"line",a:d,b:m,color:u,life:.134,duration:.134,width:i?.046:.075,energy:!0}),d=m}}else t.push({type:"line",a,b:l,color:u,life:h,duration:h,width:e.style==="heal"?.126:e.style==="squad"?.055:s?.026:o?e.style==="beam"?i?.071:.136:i?.052:.077:e.style==="harpoon"?.094:.047,energy:o});e.hit&&!s&&!i&&Ra(t,l,r?3:2,[u,16775111,14110240],2.4,.062);break}case"fire":{let s=Kt(e.x+Math.sin(e.a)*1.47,e.z+Math.cos(e.a)*1.47,e.h+.094),o=Ye[e.kind].color;t.push({type:"flare",p:s,color:o,life:.081,duration:.081,size:e.kind==="cannon"?1.94:1.09}),this.shake=Math.max(this.shake,e.kind==="cannon"?.119:e.kind==="triple"?.046:.021),(e.kind==="rifle"||e.kind==="triple")&&Ra(t,s,2,16764509,1.83,.041);break}case"flame":{let s=r?10:i?3:5;for(let o=0;o<s;o++){let a=e.a+(Math.random()-.5)*(e.arc||.49)*2,l=.36+Math.random()*.12,c=Kt(e.x+Math.sin(a)*1.31,e.z+Math.cos(a)*1.31,e.h),h=new qt(Math.sin(a),Math.random()*.139-.026,Math.cos(a));h.multiplyScalar((e.range-1)*(.64+Math.random()*.49)/l),t.push({type:"flame",p:c,v:h,laser:e.laser&&o%4!==0,life:l,duration:l,size:.217+Math.random()*.254})}break}case"kill":{let s=Kt(e.x,e.z,e.h+.531),o=[e.color,e.color,3087915,5382186,12795930];Ra(t,s,r?16:i?4:7,o,4,.121*e.size+.044),(Ve(e.kind)||e.kind==="tank"||e.kind==="plane")&&this.event({t:"blast",x:e.x,z:e.z,r:4,style:"blast"});break}case"spark":Ra(t,Kt(e.x,e.z,e.h),i?2:6,e.color,2,.069);break;case"blast":case"evolve":case"land":case"bite":{let s=e.t==="land",o=e.t==="bite",a=e.style==="shock"||e.style==="blade"||e.style==="spore",l=e.style==="shock"?13040127:e.style==="blade"?5544927:s?13430783:e.style==="bile"?10148675:e.style==="mortar"?16768912:e.style==="air"?10418943:e.style==="sonic"?11744499:o?13893469:e.t==="evolve"?Ye[e.form].color:e.style==="rift"?15092220:e.style==="spore"?14806859:e.style==="cannon"?5231871:16741925,c=Kt(e.x,e.z,.37),h=o?.154:s||i?.247:.469;if((!i||!a)&&t.push({type:"wave",p:c,color:l,life:h,duration:h,size:e.r||(o?2.4:s?1.081:3.4)}),!s&&!o&&!a&&t.push({type:"flare",p:c,color:l,life:.351,duration:.351,size:i?3.47:6.21}),Ra(t,c,i?3:s||o||a?6:r?29:13,[l,l,16114088],s?1.7:5.42,s?.052:.106),e.t==="blast"&&!a){this.shake=Math.max(this.shake,e.style==="enemy"?.157:i?.032:e.style==="mortar"?.061:.084);let f=e.style==="bile"?[12316503,7324201]:e.style==="mortar"?[14988136,14933713]:e.style==="sonic"?[16478463,5405893]:e.style==="air"?[14020607,16747582]:e.style==="cannon"?[8583935,4754431]:e.style==="rift"?[16736938,14120702]:[16759361,16741148];for(let u=0;u<(r?11:i?3:6);u++){let d=u*2.399,g=.194+Math.random()*.357,x=new qt(Math.sin(d),.7+.74*Math.random(),Math.cos(d));t.push({type:"blast",p:c.clone(),v:x.multiplyScalar(1.98+Math.random()*1.37),size:(e.r||3)*(i?.14:.238),color:f[u%2],life:g,duration:g})}}break}case"pulse":{let s=Kt(e.x,e.z,.42);for(let o of[.36,.52])t.push({type:"wave",p:s,color:e.color,life:o,duration:o,size:e.r});Ra(t,s,r?14:5,[e.color,16769734],3.6,.092);break}case"hurt":this.shake=.17;break}t.length>this.cap&&t.splice(0,t.length-this.cap)}dynamic(e){let t=this.parts;for(let i=t.length-1;i>=0;i--){let r=t[i];if(r.drawn?r.life-=e:r.drawn=!0,r.life<=0){t[i]=t[t.length-1],t.pop();continue}let s=r.life/r.duration,o=1-s;switch(r.type){case"bit":{r.v.y-=e*12.7,r.p.addScaledVector(r.v,e);let a=r.size*(.211+s*.812);this.put("speck",be(r.p.x,r.p.y,r.p.z,s*6,s,0,a,a*1.7,a),r.color);break}case"line":{if(r.energy)this.line(r.a,r.b,r.width*2.1*s,r.color),this.line(r.a,r.b,r.width*1.28*s,16777215),this.glow(r.b,.62*s,r.color);else{let a=r.a.clone().lerp(r.b,o*.96);this.line(a,r.b,r.width*(.4+s),r.color)}break}case"blast":{r.p.addScaledVector(r.v,e);let a=r.size*(.46+o);s>.27&&this.put("shard",be(...r.p.toArray(),s,o,0,a*s,a*s*1.29,a*s),r.color),this.v.detail&&!this.crowded&&s<.77&&this.glow(r.p,a*2.86*Math.sin(s*3.14),5456961,!0);break}case"wave":this.ground("hoop",r.p.x,r.p.z,.061+r.size*(1-s*s),r.color,.113+o*.14);break;case"flare":this.glow(r.p,r.size*s,r.color);break;case"flame":{r.p.addScaledVector(r.v,e);let a=r.size*(.52+Math.sin(o*Math.PI)),l=(r.laser?$M:Px)[Math.min(3,Math.floor(o*4))];this.put("shard",be(...r.p.toArray(),o,o*1.4,0,a*.675,a,a*.71),l),this.glow(r.p,a*3.7,l);break}}}}fire(e,t,i,r,s,o=!0){let a=Se(e,t)+i,l=this.v.detail&&(o||!this.crowded)?6:this.crowded&&!o?2:3;for(let c=0;c<l;c++){let h=(s*1.57+c/l)%1,f=c*2.34,u=.29*r*(1-h*.583);this.put("shard",be(e+Math.sin(f)*.32*r-h*r*.22,a+h*r*1.17,t+Math.cos(f)*.25*r,0,.08,.174,u,u*(1.94+h*1.3),u),Px[Math.floor(h*4)])}if(this.glow(new qt(e,a+.46*r,t),2.92*r,16740892),o)for(let c=0;c<l;c++){let h=(.29*s+c/l)%1,f=new qt(e-r*(1.93*h+.23)+Math.sin(c*5.4)*r*.46,a+r*(1.1+3.32*h),t+Math.cos(c*.7)*r*.41);this.glow(f,(1.4+3*Math.sin(Math.PI*h))*r,3222058,!0)}}beacons(e){for(let t of this.v.terrain.beacons){if(!this.v.near(t.x,t.z,6))continue;if(t.kind){let h=t.kind==="spire",f=h?4449279:16744490,u=.8+.26*Math.cos(e*3.171+t.x);if(this.glow(new qt(t.x,t.y,t.z),u*t.r,f),!this.v.detail)continue;for(let d=0;d<5;d++){let g=e*1.341+d*2.61,x=(e*.47+d*.2)%1,m=.116*(1-x);this.put("shard",be(t.x+.78*Math.sin(g),t.y+1.89*x,t.z+.72*Math.cos(g),g,0,.225,m,m*(h?2.32:1.13),m),f)}continue}let i=t.y>3,r=t.a+(i?.393*Math.sin(e*.69+t.x*.08):0),s=i?7.81:3.34,o=Kt(t.x+Math.sin(r)*s,t.z+Math.cos(r)*s,.107);if(this.glow(new qt(t.x,t.y,t.z),i?2.47:.926,16766340),!this.v.detail)continue;let a=new qt(t.x,t.y,t.z),l=o.clone().sub(a),c=new ft().compose(a.lerp(o,.5),Lx.setFromUnitVectors(Ix,l.negate().normalize()),new qt(t.r,i?9.574:3.59,t.r));this.put("cone",c,16772516),this.glow(o,t.r*1.41,16362065)}}stations(e,t){let i=Gt(e.player.z);for(let o=Math.max(1,i-1);o<=i+1;o++){let a=Cr(o);if(!this.v.near(a.x,a.z,3.5)||ri(e,o).used)continue;let l=cs(e,o),c=l?6094844:16761394,h=.5+.5*Math.cos(t*3.85),f=Kt(a.x+Math.sign(a.x)*.86-.283,a.z+.13,2.73);this.glow(f,.85+h*.85,c),this.put("shard",be(f.x,f.y,f.z,0,0,0,.085),c),this.ground("hoop",a.x,a.z,1.87,c,.126),l?this.ground("hoop",a.x,a.z,.22+1.64*(t*.73%1),13564923,.136):this.put("gun",be(a.x,Se(a.x,a.z)+.63+.12*h,a.z,-.37,-.81,.32,1.25))}let r=e.front;e.wave!==r.medWave&&this.v.near(jt.x,jt.z)&&(this.ground("hoop",jt.x,jt.z,1.53,7536609,.155),this.put("kit",be(jt.x,Se(jt.x,jt.z)+.64+.1*Math.sin(t*3),jt.z,.262,0,0,1.48)),this.glow(Kt(jt.x,jt.z,.58),1.94,5763016));let s=r.air;if(s&&this.v.near(s.x,s.z,5)){for(let o=0;o<7;o++){let a=(s.age*.571+o/7)%1,l=Kt(s.x-a*1.53+Math.sin(o*3.64)*.29,s.z+Math.cos(o*2.78)*.23,.277+3.332*a);this.glow(l,1.13+1.5*Math.sin(a*3.14),13712422,!0)}this.glow(Kt(s.x,s.z,.36),1.834,16659736)}}weather(e,t){let i=e.player,r=this.v,s=1-r.look.heat.value,o=r.detail,a=o?133:57,l=32,c=27,h=(d,g)=>d-g*Math.floor(d/g);for(let d=0;d<a;d++){let g=d/a<s,x=g?1:-1,m=.71+.59*(d%6)/5,p=t*m,_=i.x+h(d*17.891-p*1.35+.28*Math.sin(d+p*2)-i.x+16,l)-16,M=i.z+h(d*7.79+t*.37+.25*Math.cos(p+d)-i.z+13,c)-13;if(!r.near(_,M,2))continue;let v=h(d*1.339-p*x*1.524,6.5)-.51,T=g?d%4?15922668:11851751:d%4?15366711:16757540,y=.012+.009*m;this.put("speck",be(_,v,M,0,.023,-x*.86,y,(g?.073:.053)*m,y),T)}if(!o)return;let f=this.steps,u=f.at(-1);if(i.motion>.2&&i.h===0&&(!u||(u.x-i.x)**2+(u.z-i.z)**2>.59))if(i.ride){let d=i.ride.dir;f.push({x:i.x,z:i.z,a:d,t,tracks:!0})}else{let d=this.foot*-.128;this.foot=-this.foot,f.push({x:i.x+Math.cos(i.dir)*d,z:i.z-Math.sin(i.dir)*d,a:i.dir,t})}for(;f.length&&(f.length>24||f[0].t<t-5);)f.shift();for(let d of f){if(!r.near(d.x,d.z))continue;let g=s>.5?2700357:9386795;if(d.tracks)for(let x of[-.97,.97])this.ground("boot",d.x+Math.cos(d.a)*x,d.z-Math.sin(d.a)*x,.36,g,.049,.458,d.a);else this.ground("boot",d.x,d.z,.167,g,.046,.31,d.a)}}world(e,t){let i=e.time,r=e.player;if(dt(e,"watch")){let s=jd(r,i),o=Se(r.x,r.z)+s.h,a=Math.atan2(s.x-r.x,s.z-r.z);this.put("shell",be(s.x,o,s.z,a,0,.12,.245,.266,.247),2561080),this.put("shell",be(s.x,o+.125,s.z+.103,a,0,0,.186,.199,.191),15296767),this.put("shard",be(s.x,o+.263,s.z+.184,a,.651,.28,.071,.112,.065),3544904),this.glow(new qt(s.x,o,s.z),.916,9515710);for(let l=0;l<5;l++){let c=l*me/5+i*3;this.put("shard",be(s.x+.267*Math.cos(c),o+.026,s.z+.267*Math.sin(c),-c,.86,.11,.069,.283,.061),16772015)}this.shadow(s.x,s.z,.294,.356,a)}e.range||this.stations(e,i),this.beacons(i);for(let[s,o,a,l,c]of this.v.terrain.shadows)this.v.near(s,o,4)&&this.shadow(s,o,l,c,a);for(let s of this.v.terrain.fires)this.v.near(s.x,s.z,4)&&this.fire(s.x,s.z,s.h,s.r,i+((s.x*.95+s.z)%7+7));for(let s of e.loot){if(!this.v.near(s.x,s.z,2)||s.life>0&&s.life<3&&Math.sin(i*11)<-.46)continue;let o=s.x,a=s.z,l=s.kind==="gun",c=s.kind==="aid",h=l?16758573:c?16734790:10025564,f=Se(o,a)+.34+.076*Math.sin(s.id+i*3.54);if(s.organ){h=lr[s.organ].color;let u=.299+.047*Math.sin(i*5);this.put("shell",be(o,f+.44,a,i,0,0,u,u*1.37,u),h);for(let d=0;d<5;d++){let g=d*me/5+i*2.3,x=o+Math.cos(g)*.51,m=a+Math.sin(g)*.51;this.put("shard",be(x,f+.412,m,g,.431,.1,.086,.264,.095),16771778)}this.glow(new qt(o,f+.644,a),1.791,h),this.ground("hoop",o,a,1.01,h,.17),this.put("pillar",be(o,f+1.18,a,0,0,0,1.92,2.89,1.92),h)}else if(l||c)this.ground("hoop",o,a,l?.637:.504,h,.137),this.put(l?"gun":"kit",be(o,f+.219,a,.302*Math.sin(i*1.71+s.id),l?-.8:0,l?.27:0,1.08)),l&&this.put("pillar",be(o,f+.467,a,0,0,0,1.14,1.874,1),h);else{let u=.129+.023*Math.min(s.value,6);this.put("shard",be(o,f,a,i*3,.22,.13,u,u*1.44,u),13959042)}this.glow(new qt(o,f,a),l?1.76:c?1.04:.724,h)}for(let s of e.shots){if(!this.v.near(s.x,s.z,4))continue;let o=s.kind==="venom"?16724924:s.kind==="acid"?13500188:s.kind==="shell"?16759088:Ye[s.kind].color,a=Kt(s.x,s.z,s.h),l=s.kind==="hive"?.117:s.kind==="rift"?.37:.219;if(s.kind==="saw"){this.put("sawBlade",be(...a.toArray(),i*28,.14,1.57,1.07),16777215),this.shadow(s.x,s.z,.47,.48,s.a),this.glow(a,1.081,16748595);continue}this.put("shell",be(...a.toArray(),0,0,0,l),o),this.glow(a,l*(this.crowded?3.561:5.42),o),this.line(new qt(a.x-s.dx*.85,a.y,a.z-s.dz*.85),a,.08,o),(s.kind==="venom"||s.kind==="acid")&&this.ground("hoop",s.x,s.z,.382,16730905)}for(let s of e.strikes){if(!this.v.near(s.x,s.z,6))continue;if(s.source===-4){let c=s.life*23,h=Kt(s.x-c*.122,s.z,c+.45);this.put("shard",be(...h.toArray(),.46,.021,.126,.186,.867,.164),16769201),this.line(h,h.clone().add(new qt(-.249,1.947,0)),.08,16756044),this.crowded||this.ground("hoop",s.x,s.z,s.r*.682,16764011,.131);continue}let o=s.source===-2,a=s.source===-3,l=o?2809071:a?16598984:16725025;if(this.ground("hoop",s.x,s.z,s.r,l,.143),this.ground("disk",s.x,s.z,s.r,l,.139),o&&s.life<.46){let c=s.life*15,h=Kt(s.x-c*.34,s.z,c);this.put("shard",be(...h.toArray(),0,.04,.34,.17,.416,.163),1516334),this.line(h,h.clone().add(new qt(-.54,1.59,0)),.087,13762559)}if(s.source===-1&&s.life<.472){let c=s.life*28,h=Kt(s.x+.264*c,s.z+.128*c,c);this.put("shard",be(...h.toArray(),0,.136,-.252,.137,.342,.134),16763750),this.line(h,h.clone().add(new qt(.419,1.64,.211)),.08,16770195),this.glow(h,.986,16749084)}this.ground("hoop",s.x,s.z,s.r*(1-.986*s.life/s.span),o?13893631:a?16483805:16757810,.168)}for(let s of e.zones)if(this.v.near(s.x,s.z,s.r)){if(s.kind==="bile"){this.ground("disk",s.x,s.z,s.r,6862884);for(let o=0;o<(this.crowded?2:6);o++){let a=o*2.399,l=s.x+s.r*.64*Math.sin(a),c=s.z+s.r*.64*Math.cos(a);this.ground("hoop",l,c,.16+.38*((s.life*2+o*.21)%1),12842042,.141)}this.glow(Kt(s.x,s.z,.26),1.89,4757284);continue}if(this.ground("disk",s.x,s.z,s.r,4849756),this.crowded)this.ground("hoop",s.x,s.z,s.r*(s.life*.732%1),13394617,.14),this.glow(Kt(s.x,s.z,.46),s.r*.72,9974690);else{for(let o=0;o<3;o++)this.ground("hoop",s.x,s.z,s.r*((s.life*.83+o/3)%1),16737757,.192);this.glow(Kt(s.x,s.z,.56),s.r*1.4,15546085)}}this.weather(e,i),this.dynamic(t)}}});function vp(){let n=new Sr({vertexColors:!0,side:Zt});return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Ke.normal_fragment_begin.replace("normal *= faceDirection;",""))},n.customProgramCacheKey=()=>"limbs-1",n}function jM(n){let e=ea(vp(),n,!0),t=e.onBeforeCompile;return e.onBeforeCompile=i=>{t(i);let r="#include <project_vertex>";i.vertexShader=i.vertexShader.replace(r,r+`
 gl_Position.z+=projectionMatrix[3][2]*3.74/max(.1,gl_Position.w-3.74);
`)},e.customProgramCacheKey=()=>"winter-lead-1",e.userData.lead=!0,e}function JM(){return{material:vp(),hero:ga(!0),soldier:ga(!1),guns:_1(),foes:Sx(),tank:ff(),plane:Q0()}}function zx(n,e){let t=new al(hs[1],hs[2],1),i=new Oo(hs[0],1);i.position.set(...Js),i.castShadow=e,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-18,right:18,bottom:-18,top:18,near:1,far:82}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-42e-5,i.shadow.normalBias=.034,i.shadow.radius=1.56;let r=new Oo(hs[3],1);return r.position.set(...lf),n.add(t,i,i.target,r),{key:i,sky:t,fill:r}}var Yl,Xf,KM,qf,Ux=qe(()=>{Qi();Dn();xa();Ex();ca();gf();Gf();uf();Hd();Rx();Dx();xt();cf();Jt();Yl=[12505807,9017774,14256743,12797490,5216684].map(n=>new Ue(n)),Xf=F;KM={eco:{ratio:1,area:52e4},normal:{ratio:1.53,area:1024e3},high:{ratio:2.16,area:205e4}},qf=class{constructor(e,t){this.canvas=e,this.settings=t,this.renderer=new Kh({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,stencil:!1}),this.renderer.setClearColor(9267287),this.renderer.shadowMap.type=eh,this.frustum=new ns,this.boundsSphere=new mi,this.clipMat=new ft,this.iter=0,this.libs=JM(),this.libs.grafts=v1(this.libs.guns),this.look=B0(),ea(this.libs.material,this.look,!0),this.lead=jM(this.look),this.scene=new Fs,this.scene.fog=new Ka(12948850,20,50),this.camera=new Mn(43,1,.3,96),this.batch=new ta(this.scene,this.libs.material),this.fx=new Wf(this),this.lights=zx(this.scene,!0),this.cx=this.cz=this.cy=0,this.autoLevel="normal",this.scale=1,this.avg=0,this.frames=0,this.resetQuality(),this.terrain=null,this.gameCreated=!1}releaseBuffers(){for(let e of this.terrain?.groups3D.parts||[])e.release();for(let e of[this.scene,this.demo])e?.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()})}buildWorld(){this.terrain||(this.terrain=z1(this.scene,this.libs,this.look))}resize(){let e=this.w=window.innerWidth,t=this.h=window.innerHeight,i=KM[this.level],r=Math.min(i.ratio,Math.max(1.17,window.devicePixelRatio||1),Math.sqrt(i.area/(e*t)))*this.scale,s=Math.floor(e*r),o=Math.floor(t*r);(this.canvas.width!==s||this.canvas.height!==o)&&this.renderer.setSize(s,o,!1),this.camera.aspect=e/t,this.baseDistance=17.7*(this.settings.zoom==="close"?.823:this.settings.zoom==="far"?1.214:1)*Math.max(1,Math.min(1.74,.79/this.camera.aspect)),this.camera.fov=43,this.camera.updateProjectionMatrix(),this.frameDistance(this.baseDistance)}frameDistance(e){this.distance=e,this.radiusX=this.distance*this.camera.aspect*.48,this.radiusZ=this.distance*.69,this.scene.fog.near=this.distance+.4,this.scene.fog.far=this.distance+16.73}resetQuality(){this.level=this.settings.quality==="auto"?this.autoLevel:this.settings.quality,this.scale=1,this.frames=0,this.avg=0,this.setDetails(),this.resize()}setDetails(){this.detail=this.level!=="eco",this.lights.key.castShadow=this.detail,this.renderer.shadowMap.enabled=this.detail,this.renderer.shadowMap.type=this.level==="high"?th:eh,this.renderer.shadowMap.autoUpdate=this.level==="high",this.renderer.shadowMap.needsUpdate=!0}measure(e){if(this.settings.quality!=="auto"||e>2||e<=0||(this.frames++,this.avg+=e,this.avg<2.4&&(this.avg<1.05||this.frames>15)))return;let t=this.frames/this.avg;if(this.frames=0,this.avg=0,this.fps=t,t<34)if(this.scale>.81&&t>=17)this.scale=.8;else if(this.level!=="eco")this.level=this.autoLevel="eco",this.setDetails(),this.scale=t<14?.83:1;else if(this.scale>.74)this.scale=.72;else return;else if(t>56&&this.scale<1)this.scale=Math.min(1,this.scale+.08);else return;this.resize()}near(e,t,i=1){return Math.abs(e-this.cx)<this.radiusX+i&&Math.abs(t-this.cz)<this.radiusZ+i}focus(e,t,i=!1){let r=e.player,s=i?1:1-Math.exp(-t*8.4),o=r.trigger?.58:.31,a=e.foes.find(b=>Ve(b.kind)&&!b.dead),l=this.camera.aspect,c=this.baseDistance*(r.ride?1.18:1),h=a?a.x-r.x:0,f=a?a.z-r.z:0,u=a?1-lt(15.5,25.5,Math.hypot(h,f)):0,d=Math.max(Math.abs(h)*2.18/l,f*1.64+5,-f*1.29+5),g=Ne(d,c*(l<.84?1.13:1.192),Math.min(44,c*1.44)),x=En(c,g,u);(Math.abs(x-this.distance)>.022||i)&&this.frameDistance(En(this.distance,x,i?1:1-Math.exp(-t*2.96)));let m=Math.min(4.94,x*l*.178),p=Ne(h*.431,-m,m),_=Ne(f*(f>0?.562:.416)-.241-(a?.fly||0)*.315,-x*.169,x*.248),M=En(Math.sin(r.a)*o,p,u),v=En(Math.cos(r.a)*o-1.19,_,u);this.cx=En(this.cx,r.x+M,s),this.cz=En(this.cz,r.z+v,s),this.cy=En(this.cy,Se(r.x,r.z)*.47+.47+r.h*.16+.65*u,s);let T=this.fx.shake;this.fx.shake=Math.max(0,T-t*.85),this.settings.shake===!1&&(T=0);let y=this.cx+(Math.random()-.5)*T*2,w=this.cz+(Math.random()-.5)*T*2;this.camera.position.set(y,this.cy+this.distance*.751,w+this.distance*.66),this.camera.lookAt(y,this.cy,w),this.camera.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.clipMat.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));let E=this.lights.key;E.position.set(Math.round(y*3)/3+Js[0],Js[1],Math.round(w*3)/3+Js[2]),E.target.position.set(Math.round(y*3)/3,0,Math.round(w*3)/3)}start(e){this.buildWorld(),this.fx.reset(),this.fx.tune(e),this.focus(e,0,!0),this.gameCreated=!0}project(e,t,i){let r=new Xf(e,t,i).project(this.camera);return[(r.x+1)*this.w*.5,(1-r.y)*this.h*.5]}showActor(e,t,i=!1,r=!1){let s=this.batch,o=this.libs,a=this.fx;if(this.boundsSphere.center.set(e.x,(e.h||0)+.91,e.z),this.boundsSphere.radius=e.kind==="tank"||e.kind==="plane"?3.6:Ve(e.kind)?4.7:2.56,!this.frustum.intersectsSphere(this.boundsSphere))return;let l=Se(e.x,e.z),c=r?1.119:e.size||1,h=be(e.x,l+(e.h||0),e.z,e.a,0,0,c),f=e.flash>.038?ke(16764858,2.04):e.chill>0?ke(9426431,2.54):e.corrosion>0?ke(9961330,1.64):e.elite?ke(16758408,1.56):r?ke(16772547,1.65):16777215,u=(d,g)=>s.put(d,g,f,r?this.lead:this.libs.material);if(r&&e.ride){let d=e.ride;a.shadow(e.x,e.z,1.64,2.15,d.dir),ia(u,o,{kind:"tank",a:d.dir,turret:e.a,recoil:d.kick},t,be(e.x,l+.092,e.z,d.dir,0,0,.829));let g=be(e.x,l+.906,e.z,e.a,0,0,.994);if(Vi(u,o,{...e,motion:0},t,g,!0),d.boost>t)for(let x of[-.94,.94]){let m=e.x-1.68*Math.sin(d.dir)+x*Math.cos(d.dir),p=e.z-1.68*Math.cos(d.dir)-x*Math.sin(d.dir);a.fire(m,p,.19,.71,t,!0)}}else r||e.kind==="soldier"?(a.shadow(e.x,e.z,.646,.693,e.a),Vi(u,o,e,t,e.down?Oe(h,0,.19,0,0,1.456,.37):h,r,!!e.down)):i?(e.kind==="tank"?a.shadow(e.x,e.z,1.889,2.78,e.a):a.shadow(e.x-1.2,e.z+1.24,2.671,1.2,e.a),ia(u,o,e,t,h)):(a.shadow(e.x,e.z,e.r*1.61,e.r*1.8,e.a),Ca(u,o,e,t,h,!1,!this.detail||Et(e.x-this.cx,e.z-this.cz)>182),e.burn>0&&a.fire(e.x,e.z,e.h+.521,e.r*1.61,t+e.id,!1))}airCover(e,t){if(!e?.pass)return;let i=e.pass===1?1:-1,r=e.age-.25-(e.pass-1)*2.9,s=e.from+i*(r-.94)*17.45,o=e.line+.9*r;if(r>2.7||!this.near(s,o,5))return;let a=4.22+Math.max(0,r-1)*1.22,l=be(s,a,o,i*1.519,0,-i*.19,1.114);if(this.fx.shadow(s+1.74,o+1.29,2.86,1.92,i*1.519,1119267),ia((c,h)=>this.batch.put(c,h),this.libs,{kind:"plane",id:76},t,l),this.fx.glow(new Xf(s-i*1.86,a,o),.73,16741910),this.detail)for(let c of[-1,1]){let h=new Xf(2.28*c,0,.184).applyMatrix4(Oe(l,0,0,0,0,0,.302*Math.sin(t*1.3+76)));this.fx.line(h,h.clone().add(new Xf(-i*3,-.067,-.13)),.026,12116712)}}fallen(e,t){let i=Gt(e.player.z);for(let r=Math.max(1,i-1);r<=i+1;r++){let s=ri(e,r);if(e.front.records[r])for(let o of An(r).guards){if(s[o.key]!==0||!this.near(o.x,o.z,2)||o.kind!=="soldier"||e.corpses.some(l=>l.key===o.key))continue;let a=be(o.x,Se(o.x,o.z)+.173,o.z,o.x*1.777,1.526,.24);Vi((l,c)=>this.batch.put(l,c,10066329),this.libs,{...o,h:0,a:o.dir,id:1},t,a,!1,!0),this.fx.shadow(o.x,o.z,.76,1.07,0,6363925)}}}render(e,t){this.focus(e,t);let i=e.player,r=e.time,s=this.fx;s.tune(e),this.look.strength.value=this.settings.print??(this.settings.style==="light"?0:1.13);let o=-this.cz,a=this.look.heat.value=W0(this.cz);this.scene.fog.color.copy(Yl[0]).lerp(Yl[1],lt(32,74,o)).lerp(Yl[2],lt(75,120,o)).lerp(Yl[3],lt(116,195,o)).lerp(Yl[4],lt(188,224,o)*(1-a)),this.lights.key.color.copy(hs[0]),this.lights.key.color.g*=1-.46*a,this.lights.key.color.b*=1-.43*a,this.terrain.update(this),this.level==="normal"&&(this.iter++%2===0||t===0)&&(this.renderer.shadowMap.needsUpdate=!0),this.batch.start(),this.fallen(e,r);for(let l of e.corpses){if(!this.near(l.x,l.z))continue;let c=be(l.x,Se(l.x,l.z)+.103,l.z,l.a,.09,0,l.size);l.kind==="soldier"?Vi((h,f)=>this.batch.put(h,f,10066329),this.libs,{...l,h:0,id:1},r,Oe(c,0,.031,0,0,1.56,0),!1,!0):this.libs.foes[l.kind]&&this.batch.put(this.libs.foes[l.kind].body,Oe(c,0,.056,0,0,Math.PI,.12,.774,.476,.782),12030599),s.shadow(l.x,l.z,.66,.92,0,6626837)}for(let l of e.allies)this.near(l.x,l.z,5)&&this.showActor(l,r,!0);for(let l of e.foes)this.near(l.x,l.z,3.54)&&this.showActor(l,r);this.libs.grafts.configure(i.form,e.forms),this.showActor(i,r,!0,!0),this.airCover(e.front.air,r),s.ground("hoop",i.x,i.z,i.ride?2.46:.809,16771234,.169),i.invul>.02&&s.ground("hoop",i.x,i.z,i.ride?2.58:.948,8582911,.251),Cx(this,e),s.world(e,t),this.batch.end(),this.renderer.render(this.scene,this.camera)}showcase(e,t,i=0,r=null){this.demo||Tx(this,vp,zx),Ax(this,e,t,i,r)}}});var Zl,$f,Nx=qe(()=>{xt();dp();Zl=n=>document.getElementById(n),$f=class{constructor(e,t,i){this.active=e,this.view=t,this.engage=i,this.sticks=new Map,this.keys=new Set,this.jump=!1,this.tap=null,this.i=up();let r=Zl("pad");this.pad=r;for(let s of["move","aim"]){let o=Zl(s+"Zone");o.addEventListener("pointerdown",a=>this.down(a,s)),o.addEventListener("pointermove",a=>this.move(a)),o.addEventListener("pointerup",a=>this.up(a,!0)),o.addEventListener("lostpointercapture",a=>this.up(a,!1)),o.addEventListener("pointercancel",a=>this.up(a,!1))}Zl("jump").addEventListener("pointerdown",s=>{this.active()&&(s.preventDefault(),this.engage(),this.jump=!0)}),r.addEventListener("contextmenu",s=>s.preventDefault()),window.addEventListener("keydown",s=>{this.active()&&(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft","KeyW","KeyS","KeyA","KeyD","KeyF"].includes(s.code)&&s.preventDefault(),s.code==="Space"&&!s.repeat&&(this.jump=!0),this.keys.add(s.code))}),window.addEventListener("keyup",s=>this.keys.delete(s.code)),window.addEventListener("resize",()=>this.clear())}down(e,t){if(!this.active())return;e.preventDefault(),this.engage();let i=e.pointerType==="mouse",r=i&&e.button===0;if(i&&e.button!==0&&e.button!==2)return;let s=Zl(t+"Stick"),o=s.getBoundingClientRect(),a=o.left+o.width*.5,l=o.top+o.height*.5,c=Math.hypot(e.clientX-a,e.clientY-l),h=c<=o.width*.61;i&&!h&&(t="aim",s=Zl("aimStick"));for(let u of this.sticks.values())if(u.key===t)return;e.currentTarget.setPointerCapture(e.pointerId),(t==="aim"||!h)&&(a=e.clientX,l=e.clientY);let f={key:t,el:s,x:a,y:l,r:o.width*.33,abs:r&&!h,auto:i&&e.button===2,dx:0,dz:0,yaw:0,manual:!1,sampled:!1,start:performance.now()};s.classList.add("engaged"),this.sticks.set(e.pointerId,f),this.move(e)}move(e){let t=this.sticks.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,r=e.clientY-t.y;if(t.abs){let a=this.view();i=e.clientX-a[0],r=e.clientY-a[1]}let s=Math.hypot(i,r),o=t.abs?1:Ne((s/t.r-.12)/.88,0,1);t.key==="aim"&&(t.manual=!t.auto&&(s>t.r*.24||t.abs),t.manual?t.yaw=Cn(i,r/.751):o=0),t.dx=o*i/(s||1),t.dz=o*r/(s||1),t.el.firstElementChild.nextElementSibling.style.transform="translate("+t.dx*t.r+"px,"+t.dz*t.r+"px)"}up(e,t){let i=this.sticks.get(e.pointerId);i&&(t&&this.active()&&i.key==="aim"&&!i.sampled&&(this.tap={manual:i.manual,yaw:i.yaw}),this.sticks.delete(e.pointerId),i.el.classList.remove("engaged"),i.el.lastElementChild.style.transform="")}sample(){let e=this.keys,t=+(e.has("KeyD")||e.has("ArrowRight"))-+(e.has("KeyA")||e.has("ArrowLeft")),i=+(e.has("KeyS")||e.has("ArrowDown"))-+(e.has("KeyW")||e.has("ArrowUp")),r=e.has("KeyF"),s=!1,o=0;for(let l of this.sticks.values())l.key==="move"?(t=l.dx,i=l.dz):(l.manual||performance.now()-l.start>42)&&(r=!0,s=l.manual,o=l.yaw,l.sampled=!0);this.tap&&(r=!0,s=this.tap.manual,o=this.tap.yaw,this.tap=null);let a=this.jump;return this.jump=!1,this.i={x:t,z:i,trigger:r,manual:s,yaw:o,jump:a},this.i}clear(e=!1){if(!e){for(let t of this.sticks.keys())this.up({pointerId:t},!1);this.keys.clear()}this.jump=!1,this.tap=null,this.i=up()}}});var QM,Yf,Fx=qe(()=>{QM={breech:[.08,.31],bolt:[1.58,.291],tank:[3.58,1.871],flyover:[6.948,2.421],clicks:[10.661,.481],insect:[10.666,1.574],howl:[13.822,1.868],jaws:[17.538,.312],molt:[17.535,1.619],incoming:[20.373,.933],boom:[21.392,1.964]},Yf=class{constructor(e){this.settings=e,this.buffer=null,this.ctx=null,this.live=!1,this.last={},this.musicLoading=!1}unlock(){if(!this.settings.mute){if(!this.ctx)try{let e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=this.bus=e.createGain(),i=e.createDynamicsCompressor();t.gain.value=.55,t.connect(i),i.connect(e.destination),i.threshold.value=-17,i.ratio.value=6,i.attack.value=.003,i.release.value=.175,this.bg=e.createGain(),this.bg.connect(e.destination),this.bg.gain.value=.001,this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let r=this.noise.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1}catch{this.ctx=null;return}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.sync()}}sync(){let e=this.ctx;if(!e)return;let{mute:t,music:i}=this.settings,r=e.currentTime;this.bus.gain.setTargetAtTime(t||document.hidden?0:.63,r,.019),this.live&&!t&&!this.loadingFX&&!this.foley&&(this.loadingFX=!0,fetch(window.LOCAL_ASSETS?.["audio/front.ogg"]||"audio/front.ogg").then(o=>o.arrayBuffer()).then(o=>e.decodeAudioData(o)).then(o=>{this.foley=o}).catch(()=>{this.loadingFX=!1}));let s=i&&!t&&this.live&&!document.hidden;this.bg.gain.setTargetAtTime(s?.316:0,r,s?.354:.076),s&&!this.musicLoading&&!this.track&&(this.musicLoading=!0,fetch(window.LOCAL_ASSETS?.["audio/line.ogg"]||"audio/line.ogg").then(o=>o.arrayBuffer()).then(o=>e.decodeAudioData(o)).then(o=>{let a=this.track=e.createBufferSource();a.buffer=o,a.loop=!0,a.connect(this.bg),a.start()}).catch(()=>{this.musicLoading=!1}))}sample(e,t,i=1,r=0,s=r){if(!this.foley)return!1;let o=this.ctx,[a,l]=QM[e],c=l/i,h=o.currentTime,f=o.createBufferSource(),u=o.createGain();if(f.buffer=this.foley,f.playbackRate.value=i,u.gain.setValueAtTime(t,h),u.gain.setValueAtTime(t,h+c*.718),u.gain.exponentialRampToValueAtTime(1e-4,h+c),f.connect(u),(r||s)&&o.createStereoPanner){let d=o.createStereoPanner();d.pan.setValueAtTime(r,h),d.pan.linearRampToValueAtTime(s,h+c*.91),u.connect(d),d.connect(this.bus)}else u.connect(this.bus);return f.start(h,a),f.stop(h+c),!0}play(e){this.live=e,this.sync()}limit(e,t){let i=this.ctx.currentTime;return i-(this.last[e]??-10)<t?!1:(this.last[e]=i,!0)}noiseFX(e,t,i,r=0,s="lowpass"){let o=this.ctx,a=o.createBufferSource(),l=o.createBiquadFilter(),c=o.createGain(),h=o.currentTime+r;a.buffer=this.noise,a.loop=!0,a.playbackRate.value=.85+Math.random()*.24,l.type=s,l.frequency.setValueAtTime(e,h),l.frequency.exponentialRampToValueAtTime(Math.max(120,e*.22),h+i),c.gain.setValueAtTime(t,h),c.gain.exponentialRampToValueAtTime(1e-4,h+i),a.connect(l),l.connect(c),c.connect(this.bus),a.start(h,Math.random()*.18),a.stop(h+i)}tone(e,t,i,r,s="sine",o=0){let a=this.ctx,l=a.createOscillator(),c=a.createGain(),h=a.currentTime+o;l.type=s,l.frequency.setValueAtTime(e,h),l.frequency.exponentialRampToValueAtTime(t,h+i),c.gain.setValueAtTime(1e-4,h),c.gain.exponentialRampToValueAtTime(r,h+.004),c.gain.exponentialRampToValueAtTime(1e-4,h+i),l.connect(c),c.connect(this.bus),l.start(h),l.stop(h+i+.01)}click(){this.unlock(),!(!this.ctx||this.settings.mute)&&(this.noiseFX(3200,.28,.111),this.tone(417,198,.096,.112,"triangle"))}vibrate(e){this.settings.vibrate&&navigator.vibrate&&navigator.userActivation?.hasBeenActive&&navigator.vibrate(e)}event(e,t){if(e.t==="hurt"&&this.vibrate(46),e.t==="evolve"&&this.vibrate([16,31,22]),!this.ctx||this.settings.mute)return;let i=e.kind,r=t&&e.x!=null?Math.max(-.72,Math.min(.72,(e.x-t.x)*.079)):0;switch(e.t){case"fire":{if(!this.limit("fire",.047))break;(i==="rifle"||i==="triple")&&this.limit("reload",.116)&&this.sample(Math.random()<.5?"bolt":"breech",.636,.92+Math.random()*.21),i==="cannon"&&this.sample("tank",.538,1.28),i==="bile"&&this.sample("jaws",.548,.879),i==="laser"||i==="beam"||i==="arc"?(this.tone(i==="beam"?465:1130,i==="arc"?69:145,i==="beam"?.134:.17,.136,i==="arc"?"sawtooth":"triangle"),this.noiseFX(3940,.115,.133,0,"bandpass")):i==="saw"||i==="harpoon"?(this.noiseFX(1212,.48,.271),this.tone(i==="saw"?262:183,58,i==="saw"?.603:.294,.132,"sawtooth"),this.noiseFX(3320,.173,.252,.11,"bandpass")):i==="frost"||i==="watch"?(this.tone(i==="frost"?1743:813,329,.182,.121,"triangle"),this.noiseFX(i==="frost"?6220:2456,.177,.201,.013,"bandpass")):i==="bile"||i==="mortar"?(this.noiseFX(467,.994,.419),this.tone(222,37,.314,.314),this.tone(i==="bile"?648:157,105,.3,.107,"triangle",.034)):i==="flame"?(this.noiseFX(1025,.623,.441),this.noiseFX(220,.985,.5)):i==="cannon"||i==="rift"?(this.tone(645,42,.337,.297,"triangle"),this.noiseFX(2207,.887,.59),this.tone(154,24,.55,.679)):i==="hive"||i==="bite"?(this.noiseFX(896,.537,.249),this.tone(198,51,.284,.292,"sawtooth")):(this.noiseFX(5760,.62,.093),this.tone(177+Math.random()*26,42,.164,.61),this.noiseFX(1278,i==="triple"?1.58:.95,.292),this.noiseFX(3723,.168,.086,.064,"bandpass"),i==="triple"&&this.noiseFX(1710,.872,.225,.041));break}case"ray":(e.style==="ally"||e.style==="strafe")&&this.limit("soldier",.12)&&(this.noiseFX(1637,.193,.243),this.tone(106,59,.148,.079));break;case"bite":this.limit("bite",.227)&&this.sample("jaws",.744,.81+Math.random()*.293);break;case"blast":case"tank":if(e.style==="spore"||e.style==="shock"||e.style==="blade"||!this.limit("blast",.186))break;e.t==="tank"&&this.sample("tank",.968,.884+Math.random()*.181,r),(e.style==="air"||e.style==="enemy")&&this.sample("boom",.631,1+Math.random()*.178,r),this.tone(121,25,.66,.86),this.noiseFX(1664,1.33,.64),this.noiseFX(463,.98,.857,.107);break;case"kill":this.limit("kill",.119)&&(this.noiseFX(1911,.389,.245),this.tone(198,31,.351,.124,"triangle"));break;case"spawn":(e.giant||this.limit("creature",6))&&this.live&&(e.giant||this.sample(this.limit("swarm",16)?"insect":"clicks",.229,.873+Math.random()*.171,r),this.tone(e.giant?87:149,47,.75,e.giant?.22:.054,"sawtooth"),this.noiseFX(570,.3,.638));break;case"jump":this.noiseFX(861,.57,.37),this.tone(92,262,.234,.118);break;case"land":this.noiseFX(934,.37,.197),this.tone(109,43,.176,.28);break;case"warning":if(e.incoming&&this.sample("incoming",.241,.918/e.incoming,r))break;this.tone(1580,282,.981,.13,"triangle"),this.noiseFX(2688,.137,.828);break;case"chief":this.vibrate([54,71,54]),this.sample("howl",.75,e.kind==="herald"?1.37:e.kind==="queen"?1.08:.817,r),this.noiseFX(258,1.17,1.98),this.tone(84,27,1.94,.57,"triangle"),this.tone(73,31,1.36,.16,"sawtooth",.16);break;case"pulse":this.tone(927,211,.52,.152,"triangle"),this.noiseFX(2555,.307,.38);break;case"burst":this.tone(343,81,.246,.12,"sawtooth");break;case"medal":this.tone(838,1507,.25,.11,"triangle"),this.noiseFX(1710,.21,.28);break;case"comms":this.limit("receive",2.2)&&(this.noiseFX(2850,.117,.31,0,"bandpass"),this.tone(835,762,.11,.07,"square"));break;case"radio":this.noiseFX(3820,.25,.52,0,"bandpass"),this.tone(1245,1190,.097,.121,"square",.048),this.tone(1245,1180,.184,.106,"square",.19),this.noiseFX(2270,.317,.48,.347,"bandpass");break;case"plane":if(this.limit("flyover",1.3)){let s=(e.dir||1)*.846;this.sample("flyover",1.64,.895,-s,s)}this.noiseFX(683,.342,.821),this.tone(194,81,1.6,.035,"sawtooth"),this.tone(139,67,1.45,.068,"sawtooth",.66),this.noiseFX(942,.38,1.42,.675);break;case"hurt":this.noiseFX(787,.98,.392),this.tone(197,41,.378,.33,"triangle");break;case"clear":case"evolve":e.t==="evolve"&&this.sample("molt",.942,1.183),this.tone(226,996,.475,.13,"triangle"),this.noiseFX(2892,.246,.619);break;case"pickup":this.limit("pickup",.084)&&(this.tone(i==="bio"?882:482,i==="aid"?1343:1642,i==="bio"?.117:.261,i==="bio"?.068:.136),i==="gun"&&this.noiseFX(2277,.42,.122,.074));break;case"end":this.tone(106,28,1.553,.45),this.noiseFX(1907,.669,.753);break}}}});function Zf(n,e){$e(n).style.transform="scaleX("+Ne(e,0,1).toFixed(3)+")"}var Ct,jf,Ox=qe(()=>{xt();ai();Fl();Jt();_a();Hi();Nr();Ta();wa();Ms();kl();va();so();Ct=(n,e)=>{let t=$e(n);e=String(e),t.textContent!==e&&(t.textContent=e)};jf=class{constructor(e,t){this.v=e,this.settings=t,this.ctx=$e("markers").getContext("2d"),this.resize(),this.reset()}reset(){this.mail=[],this.readTime=0,this.dialogue=0,this.lastHud=null,this.points=[],this.damaged=0,this.hintTime=0,this.fired=!1,this.stepped=!1,this.guided=!1;for(let e of["comms","signal","serviceAward"])Ct(e,"");$e("alert").className="",$e("wound").style.opacity=0}size(){return this.v.w>this.v.h?Ne(this.v.h*.021,11,20):Ne(this.v.w*.031,11,20)}resize(){let e=this.ctx.canvas,t=this.v.w,i=this.v.h,r=Math.min(1.6,window.devicePixelRatio||1,Math.sqrt(17e5/(t*i)));e.width=Math.ceil(t*r),e.height=Math.ceil(i*r),this.ctx.setTransform(r,0,0,r,0,0)}event(e){if(e.t==="number"&&(this.settings.numbers||e.heal)){let t=this.points,i=this.v.fx.crowded,r=t.find(s=>s.life>(i?.273:.399)&&s.heal===e.heal&&(e.id!==void 0?s.id===e.id:Et(s.x-e.x,s.z-e.z)<.58));if(r){r.amount+=e.amount,r.crit||(r.crit=e.crit),r.x=e.x,r.z=e.z;return}t.length>=(i?11:19)&&t.shift(),t.push({...e,dx:Math.random()*15-7.5,life:.623})}if(e.t==="assist"&&!this.v.fx.crowded&&this.points.length<11&&this.points.push({...e,dx:0,life:.62,amount:0}),e.t==="comms"){let t=mn[e.role];this.dialogue=3.31;let i=$e("comms");i.style.setProperty("--voice",t.color),i.innerHTML=oe(t.icon)+"<div><b>"+t.name+"</b> "+e.text+"</div>"}if(e.t==="dispatch"&&this.say(gn[e.id].name,"mission"),e.t==="medal"){let t=Un.find(i=>i.id===e.id);this.mail.push(t.name+" · "+(t.skin?"Облик «"+qn[t.skin].name+"»":"Мутация «"+Lt[t.mutation].name+"»"))}e.t==="success"&&this.say("Задание выполнено  +6 ★","mission"),e.t==="hurt"&&(this.damaged=.367),e.t==="notice"&&this.say(e.text,e.k),e.t==="sector"&&this.say(e.title,"sector"),e.t==="clear"&&this.say("Волна "+li(e.n)+" отбита","evolve"),e.t==="wave"&&!e.boss&&this.say("Волна "+li(e.n)),e.t==="fire"&&(this.fired=!0)}say(e,t=""){let i=$e("alert");i.className="",i.textContent=e,i.offsetWidth,i.className=t+" visible"}sync(e,t){let i=e.player,r=$e("orders"),s=e.unit,o=e.ops,a=Ll(e),l=o.job,c=e.allies.filter($n).length,h=e.allies.find(M=>M.role&&M.down),f=e.range?"Мутации":a?a+" с":c?s.barrage>e.time?"Огонь":s.anchor?"На месте":"Отряд":"Вызов";this.lastHud!==f&&(this.lastHud=f,Ct("orderLabel",f),r.ariaLabel=e.range?"Мутации на полигоне":"Приказы отряду",r.classList.toggle("busy",!e.range&&a>0),$e("radioIcon").innerHTML=oe(e.range?"dna":c?"team":"tower")),r.classList.toggle("distress",!!h),Ct("teamCount",e.range?e.tour.genes.length:h?"!":c);let u=Nl(e),d=e.tour.genes.includes("time")&&i.focus>=3&&!(e.tour.ability.recover>e.time);$e("game").classList.toggle("slowed",u);let g="",x=_f(e);if(x?g=(e.range?"К маяку":"Приказ или маяк")+" · "+Math.min(100,Math.floor(x.charge/1.82*100))+"%":e.range?g=d?"Отпусти огонь":u?"Мёртвый час":"":o.shock>0?g="Разряд · "+o.shock.toFixed(1)+" с":h?g=mn[h.role].name+" · Помоги · "+Math.ceil(h.down)+" с":e.sortie?g=ya(e):!e.range&&e.foes.some(M=>M.kind==="ark")?g="Ковчег · Бей по сердцу":l?g=kf(l)+" · "+Math.ceil(l.until-e.time)+" с":e.phase==="fight"&&o.threats.length&&(g=o.threats.map(M=>cr[M].name).join(" + ")),d&&!e.range&&!h&&!l&&!o.shock&&!e.sortie&&!x&&(g="Отпусти огонь"),Ct("signal",g),$e("signal").className=x?"beacon":o.shock||h?"red":l?"mission":"",this.dialogue-=t,this.dialogue<=0&&Ct("comms",""),this.readTime-=t,this.readTime<=0){let M=this.mail.shift();Ct("serviceAward",M?"★  "+M:""),M&&(this.readTime=3)}Ct("currentHp",Math.ceil(i.hp)),Ct("maxHp","/ "+i.maxHp),Ct("amount",e.range?e.forms.length+"/"+Mt.length:e.xp+"/"+e.need),Zf("hpBar",i.hp/i.maxHp),Zf("bioBar",e.range?e.forms.length/Mt.length:e.xp/e.need),Ct("gunName",Ye[i.form].short||Ye[i.form].name),Ct("gunLevel",e.range?"Сборка":"Ур. "+li(e.level)),Ct("formCount",e.forms.length>1?"×"+e.forms.length:""),e.range?(Ct("wave","ПОЛИГОН"),Ct("waveInfo",Ss[e.range.lane]+" ›"),Zf("waveBar",e.foes.length/e.total),Ct("location","урона/с"),Ct("distance",Rn(e.range.dps))):(Ct("wave","ВОЛНА "+li(e.wave)),Ct("waveInfo",e.phase==="rest"?"Отдых · "+Math.ceil(e.rest)+" с":"Врагов "+(Math.max(0,e.total-e.spawned)+e.foes.length)),Zf("waveBar",e.phase==="rest"?e.rest/(e.restSpan||5):(e.spawned-e.foes.length)/e.total),Ct("location",ls(i.z)),Ct("distance",i.z>1?"−"+Math.floor(i.z)+" м":Math.max(0,Math.floor(-i.z))+" м"));for(let M of["queen","herald","boss","ark"])$e("mark-"+M).hidden=!i.organs[M];Ct("pts",Rn(e.range?e.range.total:e.score)),Ct("kills",e.kills),Ct("combo",e.combo>=3?"×"+e.combo:"");let m=e.foes.find(M=>Ve(M.kind));$e("bossBar").hidden=!m,m&&(Ct("chiefName",nn[m.kind].name),Ct("weak",m.screen?"Щит · "+Math.ceil(m.screen.left)+" с":m.exposed>0?"+75% урона":""),$e("bossBar").classList.toggle("weak",!m.screen&&m.exposed>0),$e("bossBar").querySelector("i").style.transform="scaleX("+m.hp/m.maxHp+")");let p=$e("jump");p.classList.contains("dash")!==!!i.ride&&(p.classList.toggle("dash",!!i.ride),p.setAttribute("aria-label",i.ride?"Таран":"Прыжок"),p.querySelector(".icon").outerHTML=oe(i.ride?"fast":"jump")),p.style.setProperty("--cd",Math.ceil(100*i.jumpCD/(i.ride?$d:1.12))+"%"),this.damaged=Math.max(0,this.damaged-t),$e("wound").style.opacity=String(Math.max(this.damaged*2.46,i.hp/i.maxHp<.25?.23+.16*Math.sin(e.time*5):0)),i.motion>.1&&(this.stepped=!0),this.hintTime+=t;let _="";if(e.range&&this.hintTime<7)_=this.hintTime<3.5?"Смена мишени — кнопка «Полигон»":"Сборка — оружие под здоровьем";else if(!e.range&&e.wave===1&&!this.guided){let M=matchMedia("(pointer:coarse)").matches;!this.fired&&this.hintTime<5.4?_=M?"Зажми правый стик для автоогня":"Удерживай F или стреляй мышью":this.hintTime<10&&e.level===1?_=M?"Левым стиком иди к золотому оружию":"Подойди к золотому оружию · WASD":e.level>1&&this.hintTime<11?_="Собирай зелёные останки":this.hintTime<17&&i.z>-20?_="Вверх к постам · Вниз к медпункту":this.hintTime<24&&e.front.posts===0&&i.z<-20&&(_="Голубой круг вызывает авиацию")}Yn(e)&&e.wave===1&&this.hintTime<16&&(_="Защити рацию · В круге идёт ремонт"),Tf(e)&&this.hintTime<12&&(_="Вверх к стражам · Успей к ракете"),!e.range&&e.waveTime<5&&o.threats.length&&(_=cr[o.threats[e.waveTime<2.5?0:o.threats.length-1]].info),i.ride&&(_="Т-34"+(e.range?"":" · "+Math.max(0,Math.ceil(i.ride.until-e.time))+" с")+" · Таран вместо прыжка"),o.shock>0&&(_=i.ride?"К отряду или включи таран!":"К своим или в прыжок!"),d&&(_="Отпусти огонь, чтобы замедлить время"),Ct("tips",m||this.dialogue>0?"":_)}waypoint(e,t,i){let r=this.v,s=r.w,o=r.h,a=e.player,l=_f(e),c=!l&&e.allies.find(V=>V.role&&V.down),h=l||!c&&(eg(e)||!e.foes.some(V=>V.kind==="ark")&&e.ops.job),f=c||h||nf(e),u=f.x-a.x,d=f.z-a.z,g=Math.hypot(u,d),x=f.kind==="medic",m=f.kind==="cache";if(!c&&!h&&(g>48||!x&&a.z>3||e.foes.some(V=>Ve(V.kind))&&g>17)||c&&g<5||h&&g<(l?2.8:e.sortie?5.2:h.r+.33))return;let p=i*.798,_=i*1.5,M=h&&e.sortie&&!l?"#93ffb0":l?"#82ffff":c?"#ff9274":h?"#ffdc66":m?"#ffd167":"#98f2f1",v="#0d2430",[T,y]=r.project(f.x,Se(f.x,f.z)+2.54,f.z),w=T<_||T>s-_||y<.11*o||y>o-_||d>r.distance*.52,E=Math.atan2(d*.751,u),b=s<o,S=T,R=y;if(!b&&R>o*.81&&S>s*.28&&S<s*.72&&(R=o*.783),w){let V=Math.cos(E),U=Math.sin(E),z=Math.min((s*.5-_)/(Math.abs(V)||.001),(o*.5-_)/(Math.abs(U)||.001));if(S=s*.5+z*V,R=o*.5+z*U,R<o*.3){let $=b?o*.139:Math.max(i*6.9,o*.148);R=Math.max(R,$),!b&&S>s*.39&&S<s*.61&&(S=s*(u<0?.346:.654))}else b&&R>o*.75?R=o*.73:R>o*.6&&Math.abs(S/s-.5)>.257?R=o*.512:R>o*.79&&(R=o*.774)}S=Ne(S,(c||h?5.4:2.2)*i,s-(c||h?5.4:2.2)*i),R=Ne(R,i*1.42,o-i*1.42);let P=!c&&!h&&g<10?x?"Медпункт":m?"Оружие":"Связь":Math.round(g)+" м";t.save(),t.translate(Math.round(S),Math.round(R)),t.textAlign="center",t.textBaseline="middle",t.font="700 "+Math.round(i*1.02)+"px Os,sans-serif";let k=t.measureText(P).width,G=(S>s*.5?1:-1)<0?-p*1.28-k-i*.55:p*1.1;t.fillStyle="#0d232de2",t.fillRect(G,-p,k+i*.69,2*p),t.fillStyle=M,t.fillText(P,G+k*.5+i*.345,-.2),t.fillStyle=v,t.lineWidth=1.26,t.strokeStyle=M,t.beginPath(),t.moveTo(0,-p*1.31),t.lineTo(p*1.31,0),t.lineTo(0,p*1.31),t.lineTo(-p*1.31,0),t.closePath(),t.fill(),t.stroke(),t.fillStyle=M,h?(t.beginPath(),t.arc(0,0,p*.49,0,me),t.fill()):x||c?(t.fillRect(-p*.161,-p*.611,p*.322,p*1.222),t.fillRect(-p*.611,-p*.161,p*1.222,p*.322)):m?(t.fillRect(-p*.53,-p*.31,p*1.06,p*.34),t.fillRect(-p*.32,0,p*.23,p*.44)):(t.fillRect(-p*.36,-p*.61,p*.16,p*1.202),t.beginPath(),t.moveTo(-p*.286,-p*.61),t.lineTo(p*.663,-p*.311),t.lineTo(-p*.286,0),t.closePath(),t.fill()),w&&(t.rotate(E),t.beginPath(),t.moveTo(p*2.21,0),t.lineTo(p*1.38,-p*.56),t.lineTo(p*1.38,p*.56),t.closePath(),t.strokeStyle=v,t.lineWidth=2.1,t.stroke(),t.fill()),t.restore()}draw(e,t,i){let r=this.ctx,s=this.v,o=s.w,a=s.h,l=e.player,c=this.size();r.clearRect(0,0,o,a);let[h,f]=s.project(l.x,Se(l.x,l.z)+l.h+(l.ride?1.96:1.154),l.z),u=Math.max(c*1.44,a*1.33/s.distance),d=(m,p,_=!1)=>{let[M,v]=s.project(m.x,Se(m.x,m.z)+p,m.z);Math.abs(M-h)<u&&Math.abs(v-f)<u&&(v=f-u);let T=l.target===m.id,y=Ne(m.r*1.72,.91,2.37)*c;if(m.role){let w=mn[m.role],E=m.down?"✚ "+Math.ceil(m.down):w.name;r.font="700 "+Math.round(c*.95)+"px Os,sans-serif";let b=r.measureText(E).width+c*.75;r.fillStyle=m.down?"#8a211af4":"#10222cdf",r.fillRect(M-b/2,v-c*1.55,b,c*1.52),r.textAlign="center",r.fillStyle=m.down?"#fff5d0":w.color,r.fillText(E,M,v-c*.374),m.down||r.fillRect(M-b/2,v,b*Ne(m.hp/m.maxHp,0,1),c*.168);return}if(m.armor&&Et(m.x-l.x,m.z-l.z)>36&&(r.lineWidth=1.6,r.strokeStyle="#99bcff",r.beginPath(),r.moveTo(M-5,v-12),r.lineTo(M+5,v-12),r.lineTo(M+4,v-6),r.lineTo(M,v-2),r.lineTo(M-4,v-6),r.closePath(),r.fillStyle="#162750",r.fill(),r.stroke()),_&&(r.beginPath(),r.moveTo(M-c*.326,v-c*.27),r.lineTo(M,v),r.lineTo(M+c*.326,v-c*.27),r.lineWidth=c*.295,r.strokeStyle="#22201faf",r.stroke(),r.lineWidth=c*.146,r.strokeStyle="#9dedff",r.stroke()),m.hp<m.maxHp&&!Ve(m.kind)&&(!_||m.hp/m.maxHp<.75)){let w=M-y,E=Math.max(2,c*.17);r.fillStyle="#1d1b19dc",r.fillRect(w-1,v+2,y*2+2,E+2),r.fillStyle=_?"#84dbea":m.elite?"#ffad2b":"#ff4624",r.fillRect(w,v+3,y*2*(m.hp/m.maxHp),E)}if(T){let[w,E]=s.project(m.x,Se(m.x,m.z)+m.h+m.r,m.z),b=c*(m.r*1.74+.67);for(let S=0;S<4;S++){let R=S*Math.PI/2+Math.PI/4;r.beginPath(),r.arc(w,E,b,R-.29,R+.29),r.lineWidth=3.6,r.strokeStyle="#301c11af",r.stroke(),r.lineWidth=1.82,r.strokeStyle="#ffefb7",r.stroke()}}};if(i?.manual&&l.trigger){let m=Math.sin(l.a),p=Math.cos(l.a),_=io(l.form,l,e.forms),[M,v]=s.project(l.x,Se(l.x,l.z)+l.h+(l.ride?1.86:.98),l.z),[T,y]=s.project(l.x+_*m,Se(l.x,l.z)+l.h+(l.ride?1.86:.98),l.z+_*p);r.beginPath(),r.moveTo(M+.07*(T-M),v+.07*(y-v)),r.lineTo(T,y),r.setLineDash([4,6]),r.strokeStyle="#ffefb69a",r.lineWidth=1.72,r.stroke(),r.setLineDash([])}for(let m of e.allies)s.near(m.x,m.z)&&d(m,m.down?1.72:m.h+(m.kind==="tank"?2.953:m.kind==="plane"?1.064:2.488),!0);for(let m of e.foes){let p=m.fly?m.h+1.072:m.r*(m.kind==="demon"||m.kind==="titan"||m.kind==="boss"?4.884:2.59);if(s.near(m.x,m.z)&&m.age>.08&&d(m,p),e.range||e.total-e.spawned+e.foes.length<=3||Ve(m.kind)){let[_,M]=s.project(m.x,Se(m.x,m.z)+m.h+.8,m.z),v=Ve(m.kind),T=o>a,y=T?a*.182:a*.13,w=v?T?a*.826:a*.779:a*.909;if(_>0&&_<o&&M>y&&M<w&&m.z<s.camera.position.z)continue;let E=Math.atan2((m.z-l.z)*.751,m.x-l.x),b=Math.sin(E)<0?a/2-y:w-a/2,S=Math.min((o/2-19)/(Math.abs(Math.cos(E))||.001),b/(Math.abs(Math.sin(E))||.001));r.save(),r.translate(o/2+S*Math.cos(E),a/2+S*Math.sin(E)),r.rotate(E),v&&(r.beginPath(),r.arc(0,0,c*1.173,0,me),r.fillStyle="#20141ce8",r.fill(),r.strokeStyle="#ffcc8c",r.lineWidth=1.29,r.stroke()),r.beginPath(),r.moveTo(9,0),r.lineTo(-6,-7),r.lineTo(-6,7),r.closePath(),r.fillStyle="#ff5527",r.fill(),r.strokeStyle="#421209",r.lineWidth=1.33,r.stroke(),r.restore()}}for(let m of e.strikes){if(m.source===-4||!s.near(m.x,m.z,m.r+2)||m.z>s.camera.position.z)continue;let[p,_]=s.project(m.x,Se(m.x,m.z)+.1,m.z),M=Math.max(1,s.project(m.x+m.r,Se(m.x,m.z)+.1,m.z)[0]-p),v=m.source===-2,T=m.source===-3;v&&r.setLineDash([8,6]),r.beginPath(),r.ellipse(p,_,M,M*.79,0,0,me),r.lineWidth=v?1.65:2.08,r.strokeStyle=v?"#9efbff":T?"#ff48b9":"#f43a25",r.stroke(),v?r.setLineDash([]):(r.fillStyle=T?"#fa128120":"#fc42172b",r.fill(),m.life<.32&&(r.fillStyle="#ffebca",r.fillRect(p-1,_-c*.65,2,c*.87),r.fillRect(p-1,_+c*.46,2,2)))}(!e.range||_f(e))&&this.waypoint(e,r,c),r.textAlign="center";let g=s.fx.crowded,x=[];for(let m=this.points.length-1;m>=0;m--){let p=this.points[m],_=p.life/.623;if((p.life-=t)<=0){this.points.splice(m,1);continue}let[M,v]=s.project(p.x,Se(p.x,p.z)+(p.h||0)+1.73,p.z);if(M+=p.dx,v-=(1-_)*c*2.64,Math.abs(M-h)<u&&Math.abs(v-f)<u&&(v=f-u-.54*c),v<0||M<0||M>o||v>a)continue;if(g&&!p.heal){if(x.some(y=>Math.abs(y.x-M)<c*2.7&&Math.abs(y.y-v)<c*1.318))continue;x.push({x:M,y:v})}r.font="700 "+Math.round(c*(p.crit?g?1.163:1.396:g?1.026:1.135))+"px Os,sans-serif",r.globalAlpha=Math.min(1,3*_),r.fillStyle=p.role?mn[p.role].color:p.heal?"#b1ff5d":p.crit?"#ffd442":"#fff2db",r.strokeStyle="#251716cd",r.lineWidth=2.97;let T=p.role?mn[p.role].name+" +1":(p.heal?"+":"")+p.amount;r.strokeText(T,M,v),r.fillText(T,M,v)}r.globalAlpha=1}}});var ow={};function ec(n,e){try{return JSON.parse(localStorage.getItem(_p+n))??e}catch{return e}}function Wi(n,e){try{return e===null?localStorage.removeItem(_p+n):localStorage.setItem(_p+n,JSON.stringify(e)),!0}catch{return!1}}function nc(){let n=document.querySelector(".install-row");n&&(n.hidden=!La);let e=$e("offlineStatus");if(!e)return;if(window.LOCAL_ASSETS){e.textContent="Автономный файл";return}if(!navigator.serviceWorker)return;e.textContent="Подготовка к игре без сети";let t=navigator.serviceWorker.controller;if(t)try{let i=new MessageChannel,r=setTimeout(()=>i.port1.close(),3500);i.port1.onmessage=s=>{clearTimeout(r),i.port1.close(),s.data==="3.0.0"&&e.isConnected&&t===navigator.serviceWorker.controller&&(e.textContent="Доступно без сети")},t.postMessage("offline-ready",[i.port2])}catch{e.textContent=""}}function uo(){if(Ia?.destroy(),Ia=null,!(!window.CloseWatcher||!matchMedia("(pointer:coarse)").matches||nt==="home"&&!ye))try{Ia=new CloseWatcher,Ia.onclose=()=>{Ia=null,nt==="hq"||nt==="archive"||ye==="pause"||ye==="dead"||ye==="upgrade"?(vn(),ic()):ye?Jl():nt==="battle"&&Gr()}}catch{}}function Cp(){document.body.dataset.size=Rt.size;for(let e of document.querySelectorAll('[data-action="full"]')){let t=!!document.fullscreenElement,i=t?"Свернуть":"На весь экран";e.innerHTML=oe(t?"shrink":"expand")+(e.classList.contains("minor")?i:""),e.title=e.ariaLabel=i}let n=document.querySelector('[data-action="audio"]');n&&(n.innerHTML=oe(Rt.mute?"mute":"sound"),n.title=n.ariaLabel=Rt.mute?"Включить звук":"Выключить звук"),In.sync()}function ew(){Gi.innerHTML='<div class="panel compact"><h2>Нет WebGL 2</h2><p>Открой игру в свежем Chrome с аппаратным ускорением.</p><button class="minor" data-action="reload">Повторить</button><button class="minor" data-action="home">В меню</button></div>',yt(Gi,!0)}function Rp(){if(wt)return!0;try{return wt=new qf(po,Rt),jn=new jf(wt,Rt),!0}catch(n){return console.error(n),ew(),!1}}function vn(){if(!he||nt!=="battle"||he.s.range||he.s.phase==="dead")return;let n=he.s;Bi(he,!0);let e=Wi("career",Qt);(!Wi("run",n)||!e)&&!Bx&&(Bx=!0,jn.say("Сохранение недоступно","danger")),dr=n,Ep=n.time}function Kf(){if(!he||he.s.range)return;let n=xn.forms.length;xn.forms=[...new Set([...xn.forms,...he.s.forms])],xn.forms.length>n&&Wi("best",xn)}function ic(){if(bp++,Xi.clear(),fi=null,Ai=null,ka=!1,On=null,document.body.classList.remove("inspecting"),jl="idle",nt="home",ye="",Ql=!1,yt(Ei,!0),yt(ho,!1),yt(Bn,!1),yt(Gi,!1),yt(po,!1),yt($e("markers"),!1),$e("wound").style.opacity=0,In.play(!1),Ei.className="",uo(),Ei.innerHTML=Pg(xn,dr,Rt,Qt),!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let n=0;n<38;n++){let e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;top:"+(-10+Math.random()*89)+"%;--s:"+(1+Math.random()*1.95)+"px;--d:-"+Math.random()*7+"s;--t:"+(3+Math.random()*4)+"s",$e("embers").append(e)}Cp()}function Zn(n,e){ye==="assembly"&&n!=="assembly"&&Xx(),Xi.clear(n==="upgrade"||n==="orders"),ye=n,Bn.innerHTML=e,yt(Bn,!0),In.play(!1),document.activeElement?.blur(),nc(),uo()}function Jl(){if(ye==="genes"||ye==="orders"){Ip();return}if(nt==="battle"){if(he.s.phase==="dead")return;if(he.s.range&&!he.s.practiced&&ye==="assembly"){ic();return}if(he.s.offering){Zn("upgrade",Lf(he.s));return}ye==="pause"||(ye==="map"||ye==="assembly")&&tc?fo():Gr()}else ye="",yt(Bn,!1),uo()}function Vx(){if(!(!he||nt!=="battle"||he.s.phase==="dead"||he.s.offering)){if(ye==="orders"||ye==="genes"){Ip();return}ye&&ye!=="assembly"||(ka=ye==="assembly",Hx=tc,he.s.range?Zn("genes",cp(he.s)):(vn(),Zn("orders",rx(he.s))))}}function Ip(){if(ka){ka=!1,Br(),tc=Hx;return}fo()}function tw(n){if(ye!=="genes"||!he.s.range)return;let e=he.s;n==="tank"?e.practiceTank=!e.practiceTank:n==="all"||n==="none"?(e.tour.genes=n==="all"?Object.keys(Lt):[],Ul(e)):Kd(he,n);let t=Bn.querySelector(".scroll").scrollTop;Rf(he,e.range.lane),Bn.innerHTML=cp(e),Bn.querySelector(".scroll").scrollTop=t,e.practiced&&Gx(e),wt.start(e),jn.reset(),rc(0,0)}function Gx(n){Wi("range",{forms:n.forms,base:n.player.form,genes:n.tour.genes,tank:!!n.practiceTank})}function yp(n="drill",e){if(Hr||!Rp())return;let t=Ai,i=t?.tab===n?$e("files").scrollTop:0,r=nx(Qt,n,e);if(n==="honors"&&(Qt.seen=vs(Qt).map(l=>l.id),Wi("career",Qt)),Xi.clear(),In.play(!1),On=null,nt="hq",ye="",yt(Ei,!0),yt(po,n!=="genes"),yt(Bn,!1),yt(ho,!1),yt($e("markers"),!1),$e("wound").style.opacity=0,Ei.className="hq",Ei.innerHTML=ix(Qt,n,r,dr),Ai={tab:n,k:r,skin:n==="kit"?r:Qt.skin,role:n==="team"?r:null},n!=="genes"){let l=t?.tab===n?ur:0;Lp($e("figure"),"hero"),ur=l}let s=$e("files");s.scrollTop=i;let o=n==="honors"&&e?s.querySelectorAll(".award-row")[0]:s.querySelector(".looking"),a=()=>{if(!(nt!=="hq"||!s.isConnected)&&(Ai.rect=$e("figure").getBoundingClientRect(),!t||t.tab!==n)){let l=n==="honors"&&e?s.querySelector('[data-award="'+e+'"]'):o;l&&l.scrollIntoView({block:"nearest"})}};a(),document.fonts.ready.then(a),Vr=Ti(),uo(),Si()}function Gr(){nt!=="battle"||he.s.phase==="dead"||he.s.offering||(vn(),Zn("pause",Dg(he.s)))}function Wx(){if(!(!he||he.s.phase==="dead"||he.s.offering||nt!=="battle")){if(he.s.range){qx();return}tc=!ye,vn(),Zn("map",qg(he.s)),Kl=Df(he.s,0)??0}}function Xx(){document.body.classList.remove("inspecting"),fi=null,On=null,he&&rc(0,0)}function Br(n,e=null){if(!he||nt!=="battle"||he.s.phase==="dead"||he.s.offering)return;let t=ye!=="assembly";if(!t&&n){if(he.s.range){if(!np(he,n))return}else if(!he.setBase(n,!0))return}t&&(tc=!ye);let i=e==null?null:rp(he.s).find(l=>e===""||l.id===+e),r=t||!!i!=!!fi?.sample,s=r?0:$e("components").scrollTop;if(vn(),Zn("assembly",Ng(he.s,i)),document.body.classList.add("inspecting"),$e("components").scrollTop=s,r){let l=$e("components"),c=l.querySelector(".fitted");c&&c.offsetTop+c.offsetHeight>l.clientHeight&&(l.scrollTop=Math.max(0,c.offsetTop-1))}let o=$e("benchDrag"),a=i?.base??he.s.player.form;Lp(o,a),fi={rect:o.getBoundingClientRect(),base:a,sample:i,forms:i?["rifle",i.a,i.b]:he.s.forms},document.fonts.ready.then(()=>{fi&&(fi.rect=$e("benchDrag").getBoundingClientRect())}),Si()}function qx(){if(!he?.s.range)return;let n=he.s;Rf(he,n.range.lane+1),wt.start(n),jn.reset(),jn.say(Ss[n.range.lane],"sector"),ye==="pause"&&(rc(0,0),Gr())}function nw(n,e){if(!he?.s.range||ye!=="assembly")return;let t=he.s;if(n==="testGun"){if(fi.sample){let{a:i,b:r,base:s}=fi.sample;ar(he,[i,r],s)}t.practiced=!0,Gx(t),wt.start(t),jn.reset(),fo();return}n==="strip"&&ar(he,["rifle"],"rifle"),n==="all"&&ar(he,Mt,t.player.form),n==="attach"&&ar(he,[...t.forms,e],t.player.form),n==="detach"&&np(he,e,!0),Br(),n==="strip"&&($e("components").scrollTop=0)}function fo(){if(ye==="genes"&&ka){Ip();return}Hr||!he||he.s.phase==="dead"||he.s.offering||(ye==="assembly"&&Xx(),Xi.clear(ye==="upgrade"||ye==="orders"),yt(Bn,!1),ye="",In.play(!0),Vr=Ti(),Pa=0,uo(),Si())}async function As(n=!1,e=!1,t=null){if(jl==="loading"||Hr)return;jl="loading";let i=++bp;if(yt(Gi,!0),Gi.innerHTML='<div class="loading-mark">★</div><span>'+(e?"НА ПОЛИГОН":"НА ПЕРЕДОВУЮ")+"</span>",await iw(),i!==bp)return;if(!Rp()){jl="idle";return}Ai=null,ka=!1;let r=new Nf(n?dr:null,Date.now()>>>0,e?xs():Qt);if(t&&j1(r,t),wt.outfit=Qt.skin,r.s.player.skin=Qt.skin,e){let o=e===!0?ec("range",null):typeof e=="object"?e:null;if(bg(r,typeof e=="string"?e:null),o&&(r.s.practiceTank=o.tank===!0,ar(r,o.forms,o.base),Array.isArray(o.genes)))for(let a of new Set(o.genes))Kd(r,a)}he=r,ho.classList.toggle("practicing",!!e);let s=ho.querySelector(".wave-label");s.ariaLabel=e?"Сменить мишень":"Карта фронта",s.querySelector(".icon").outerHTML=oe(e?"cross":"map"),nt="battle",ye="",yt(Bn,!1),yt(Ei,!1),yt(ho,!0),yt(po,!0),yt($e("markers"),!0),Xi.clear(),jn.reset(),wt.resize(),jn.resize(),wt.start(r.s),In.play(!0),Vr=Ti(),Pa=0,Ep=r.s.time,jl="ready",vn(),rc(0,0),e?Br():r.s.offering||uo(),yt(Gi,!1),Vr=Ti(),document.hidden&&Gr(),Si()}function Pp(){for(let n of he.fx)wt.fx.event(n),In.event(n,he.s.player),jn.event(n);he.fx.length=0}function rw(){let n=he.s;Kf();let e=n.score>xn.score;xn.distance=Math.max(xn.distance||0,Math.floor(n.front.best)),xn.score=Math.max(xn.score,n.score),xn.wave=Math.max(xn.wave,n.wave),Bi(he,!0),Wi("career",Qt),Wi("best",xn),Wi("run",null),dr=null,Zn("dead",Ug(n,xn.score,e))}function rc(n,e){let t=he.s;for(Pa+=n;Pa>=Ff;)if(he.step(Ff,Xi.sample()),Pa-=Ff,t.offering&&(Rt.autoPick||Rt.autoStats&&Cl(t))&&t.phase!=="dead"&&he.chooseAuto()&&(Kf(),vn()),t.offering||t.phase==="dead"){Pa=0;break}Pp(),wt.render(t,n),jn.sync(t,n),jn.draw(t,n,Xi.i),t.phase==="dead"?rw():t.offering?(vn(),Zn("upgrade",Lf(t)),Ql=!0,setTimeout(()=>{Ql=!1},165)):t.time-Ep>3.8&&vn(),ye||wt.measure(e)}function Si(){Mp===null&&!document.hidden&&(Mp=requestAnimationFrame(sw))}function sw(n){Mp=null;let e=Math.max(0,(n-Vr)*.001),t=Math.min(.117,e);if(document.hidden||Hr)return;let i=ye==="assembly"||nt==="archive"||nt==="hq";if(((Rt.quality==="eco"||i&&On==null&&n-co>1200)&&e<.03||Rt.quality==="auto"&&e<.0103)&&(i||nt==="battle"&&!ye)){Si();return}Vr=n,ye==="assembly"&&fi?(wt.showcase(fi.base,n*.001,ur,fi),Si()):nt==="hq"&&Ai&&Ai.tab!=="genes"?(!On&&n-co>1530&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(ur+=t*.257),wt.showcase("hero",n*.001,ur,Ai),Si()):nt==="archive"?(!On&&n-co>1700&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(ur+=t*.199),wt.showcase(Ap,n*.001,ur),Si()):nt==="battle"&&!ye&&(rc(t,e),ye||Si())}function wp(){if(nt!=="archive")return;let n=Ei.querySelector(".archive-head"),e=Ei.querySelector(".archive-info");wt.galleryRect={top:n.getBoundingClientRect().bottom+9,bottom:e.getBoundingClientRect().top-6}}function Sp(n="hero"){Hr||!Rp()||(wt.outfit=Qt.skin,Ap=n,co=Ti(),ur=0,On=null,nt="archive",ye="",yt(Ei,!0),yt(po,!0),yt(Bn,!1),yt(ho,!1),yt($e("markers"),!1),Ei.className="archive",Ei.innerHTML=Fg(n,xn.forms),Lp($e("dragModel"),n),wp(),document.fonts.ready.then(wp),Vr=Ti(),uo(),Si())}function Lp(n,e){let t=0;On=null,ur=0,co=Ti(),wt.actedAt=null,n.addEventListener("pointerdown",r=>{n.setPointerCapture(r.pointerId),On=r.clientX,t=0}),n.addEventListener("pointermove",r=>{On!=null&&(t+=Math.abs(r.clientX-On),ur+=(r.clientX-On)*.014,On=r.clientX,co=Ti())});let i=r=>{On!=null&&t<7&&r.type==="pointerup"&&(In.unlock(),wt.actedAt=Ti()*.001,Ye[e]||e==="hero"?In.event({t:"fire",kind:e==="hero"?"rifle":e}):In.event({t:"kill"})),On=null,co=Ti()};n.addEventListener("pointerup",i),n.addEventListener("lostpointercapture",i)}function Tp(n){Sp(oo[(oo.indexOf(Ap)+n+oo.length)%oo.length])}function Qf(){!wt||Hr||(wt.resize(),jn.resize(),wp(),nt==="hq"&&Ai&&(Ai.rect=$e("figure").getBoundingClientRect()),ye==="map"&&(Kl=Df(he.s,Kl)??0),ye==="assembly"&&fi?fi.rect=$e("benchDrag").getBoundingClientRect():nt==="battle"&&ye&&(wt.render(he.s,0),jn.draw(he.s,0,null)),Cp())}function Jf(n,e=!1){Wi("settings",Rt),wt&&e&&wt.resetQuality(),ye==="settings"&&(Zn("settings",ip(Rt)),Bn.querySelector(".scroll").scrollTop=n),Cp(),e&&Qf()}function $x(n){ye!=="upgrade"||Ql||he.choose(+n)&&(Kf(),vn(),Pp(),fo())}var _p,Rt,xn,dr,Qt,Ai,ka,Hx,In,wt,he,jn,nt,ye,jl,bp,Ap,ur,On,co,Kl,tc,fi,La,Ia,Hr,Vr,Pa,Ep,Ql,Mp,Bx,Ei,ho,Bn,Gi,po,Ti,yt,Xi,iw,Yx=qe(()=>{$g();Kg();Fl();Hi();sx();Xd();Ms();wa();dp();Ux();Nx();Fx();Ox();so();xt();ai();_a();_p="eto-konec-v1-";Rt={style:"print",autoPick:!1,autoStats:!1,quality:"auto",zoom:"mid",size:"mid",mute:!1,music:!0,shake:!0,vibrate:!0,numbers:!0,...ec("settings",{})};["eco","normal","high","auto"].includes(Rt.quality)||(Rt.quality="auto");xn=jg(ec("best",null)),dr=Jg(ec("run",null)),Qt=xs(ec("career",null),xn),Ai=null,ka=!1,Hx=!1;dr?.tour&&dr.front?.rev===2&&Bi({s:dr,career:Qt},!0);In=new Yf(Rt),wt=null,he=null,jn=null,nt="home",ye="",jl="idle",bp=0,Ap="hero",ur=0,On=null,co=0,Kl=0,tc=!1,fi=null,La=null,Ia=null,Hr=!1;window.addEventListener("beforeinstallprompt",n=>{La=n,nc()});window.addEventListener("appinstalled",()=>{La=null,nc()});Vr=0,Pa=0,Ep=0,Ql=!1,Mp=null,Bx=!1,Ei=$e("front"),ho=$e("game"),Bn=$e("modal"),Gi=$e("loading"),po=$e("world"),Ti=()=>performance.now(),yt=(n,e)=>n.hidden=!e;N1();ho.innerHTML=Lg();Xi=new $f(()=>nt==="battle"&&!ye,()=>{let n=he.s.player;return wt.project(n.x,Se(n.x,n.z)+(n.ride?1.86:.98)+n.h,n.z)},()=>In.unlock());iw=()=>new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));document.addEventListener("click",n=>{let e=n.target.closest("button[data-action]");if(!e||e.closest("[hidden]"))return;let[t,i,r]=e.dataset.action.split("/");switch(t!=="pick"&&t!=="audio"&&In.click(),t){case"sorties":Zn("sorties",tg());break;case"sortie":dr?Zn("replace",ng(i)):As(!1,!1,i);break;case"deploy":As(!1,!1,i);break;case"hq":yp(i,r);break;case"buy":nt==="hq"&&S1(Qt,i)&&(Wi("career",Qt),yp("drill"),document.querySelector('[data-action="buy/'+i+'"]').closest(".drill-row").classList.add("purchased"));break;case"equip":if(nt!=="hq"||Ai.k!==r||Ai.tab!==i)break;i==="team"&&(Qt.partner=r),i==="kit"&&ha(Qt,"skin",r)&&(Qt.skin=r),Wi("career",Qt),yp(i,r);break;case"rangeGenes":case"orders":Vx();break;case"tryGene":As(!1,{forms:["rifle","laser"],base:"laser",genes:[i]});break;case"gene":tw(i);break;case"command":ye==="orders"&&he.order(i)&&(vn(),fo());break;case"start":As();break;case"range":As(!1,i||!0);break;case"retryBuild":ye==="dead"&&As(!1,{forms:he.s.forms,base:he.s.player.form,genes:he.s.tour.genes});break;case"lane":qx();break;case"testGun":case"strip":case"all":case"attach":case"detach":nw(t,i);break;case"continue":As(!0);break;case"new":Zn("new",zg());break;case"settings":Zn(t,ip(Rt));break;case"help":Zn(t,kg());break;case"back":Jl();break;case"home":vn(),ic();break;case"pause":Gr();break;case"map":Wx();break;case"assembly":Br();break;case"core":Br(i);break;case"links":Br(null,i??"");break;case"loadout":Br();break;case"pin":ye==="assembly"&&m1(he.s,Number(i))&&Br(null,i);break;case"chart":Kl=Df(he.s,+i?Kl+Number(i):0)??0;break;case"resume":fo();break;case"archive":Sp();break;case"jumpTo":Sp(i);break;case"next":Tp(1);break;case"previous":Tp(-1);break;case"install":if(La){let s=La;La=null,nc(),s.prompt().catch(()=>{})}break;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{e.title="Открой в отдельной вкладке"});break;case"audio":Rt.mute=!Rt.mute,In.click(),Jf();break;case"set":Rt[i]=r,Jf(Bn.querySelector(".scroll")?.scrollTop||0,i==="zoom"||i==="quality");break;case"toggle":Rt[i]=!Rt[i],i==="autoStats"&&Rt[i]&&(Rt.autoPick=!1),i==="autoPick"&&Rt[i]&&(Rt.autoStats=!1),In.unlock(),Jf(Bn.querySelector(".scroll")?.scrollTop||0);break;case"quick":ye==="upgrade"&&!Ql&&Cl(he.s)&&he.chooseAuto()&&(Rt.autoStats=!0,Jf(),Kf(),vn(),Pp(),fo(),jn.say("Параметры на авто · Отключить в настройках","radio"));break;case"roll":he.reroll()&&(Bn.innerHTML=Lf(he.s),vn());break;case"pick":$x(i);break;case"reload":location.reload();break}});document.addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="KeyQ"&&nt==="battle"){Vx();return}if(n.code==="KeyE"&&nt==="battle")ye==="assembly"?Jl():(!ye||ye==="pause")&&Br();else if(n.code==="KeyM"&&nt==="battle")ye==="map"?Jl():(!ye||ye==="pause")&&Wx();else if(n.code==="Escape"||n.code==="KeyP"){if(n.code==="Escape"&&Ia&&n.preventDefault(),ye==="upgrade")return;ye==="dead"||nt==="archive"||nt==="hq"?ic():ye?Jl():Gr()}else ye==="upgrade"&&/^Digit[123]$/.test(n.code)?$x(Number(n.key)-1):nt==="archive"&&["ArrowRight","ArrowLeft"].includes(n.code)?Tp(n.code==="ArrowLeft"?-1:1):n.code==="Enter"&&nt==="home"&&!ye&&n.target===document.body&&(In.click(),As(!!dr))}});window.addEventListener("resize",Qf);document.addEventListener("fullscreenchange",Qf);window.addEventListener("pagehide",()=>{Xi.clear(),vn()});window.addEventListener("blur",()=>{Xi.clear(),!ye&&nt==="battle"&&Gr()});document.addEventListener("visibilitychange",()=>{document.hidden?(Xi.clear(),vn(),ye||Gr(),In.sync()):(Vr=Ti(),(nt==="archive"||nt==="hq"||nt==="battle"&&(!ye||ye==="assembly"))&&Si())});po.addEventListener("webglcontextlost",n=>{n.preventDefault(),Hr=!0,Xi.clear(),vn(),ye||Gr(),wt?.releaseBuffers(),nt!=="home"&&(Gi.innerHTML='<div class="loading-mark">★</div><span>ВОССТАНОВЛЕНИЕ ГРАФИКИ</span>',yt(Gi,!0)),setTimeout(()=>{Hr&&!Gi.hidden&&(Gi.innerHTML='<span>Графика недоступна</span><button class="minor" data-action="reload">Перезагрузить</button>')},7e3)});po.addEventListener("webglcontextrestored",()=>requestAnimationFrame(()=>{Hr=!1,wt&&(wt.renderer.shadowMap.needsUpdate=!0,Qf()),yt(Gi,!1),Vr=Ti(),Si()}));if("serviceWorker"in navigator&&location.protocol!=="file:"&&!window.LOCAL_ASSETS){navigator.serviceWorker.addEventListener("controllerchange",nc);let n=()=>navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});document.readyState==="complete"?n():window.addEventListener("load",n)}ic()});iu();Hd();xa();ca();if(typeof document>"u"){let n={soldier:ga(!1),guns:{ally:kd("ally")}},e=Od();self.onmessage=({data:[t,i]})=>{let r=Bd(t,i,e,n),s=[];for(let o of[r.floor,r.sector])if(o)for(let a of Object.values(o))ArrayBuffer.isView(a)&&s.push(a.buffer);self.postMessage(r,s)}}else Gp(document.currentScript),Promise.resolve().then(()=>Yx());})();
