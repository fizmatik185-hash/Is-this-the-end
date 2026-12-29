import * as T from 'three';
import {skins} from './wardrobe.js';

// One indexed strip with shared seams. The warp is parameterised by distance
// along the cloth, so gusts travel from the knot towards both torn ends.
const strips=24,cross=4;
export function makeScarf(){
  const geo=new T.BufferGeometry(),triangles=[],xyz=new Float32Array((strips+1)*(cross+1)*3);
  const positions=new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage);
  const colors=new T.BufferAttribute(new Float32Array(xyz.length),3);
  geo.setAttribute('position',positions);
  geo.setAttribute('color',colors);
  for(let i=0;i<strips;i++)for(let j=0;j<cross;j++){
    const a=i*(cross+1)+j,b=a+cross+1;
    triangles.push(a,b,b+1,b+1,a+1,a);
  }
  geo.setIndex(triangles);
  geo.boundingSphere=new T.Sphere(new T.Vector3(0,.5,-.61),2);
  let current='';
  const cloth=new T.Color();
  return function fly(style,t,rest,stance){
    const costume=skins[style]||skins.field;
    const redress=style!==current;
    if(redress)cloth.set(costume.palette[3]);
    const yaw=(rest?.548:.214)+.162*Math.sin(t*1.77)-.089*stance;
    const x=Math.sin(yaw),z=Math.cos(yaw);
    for(let i=0;i<=strips;i++){
      const u=i/strips,m=u*u,phase=4.37*t-6.995*u;
      const gust=Math.sin(phase)*u;
      const swell=(.132+.059*stance)*gust+.091*u*Math.sin(phase*1.53);
      const sag=.173*Math.sin(u*3.11)-m*(.17-.176*stance);
      const twist=(rest?.911:.653)+.343*Math.sin(phase*.847)+u*.22;
      const w=(.83+.46*Math.sin(u*3.1))*(1-.22*u);
      const xx=Math.cos(twist)*w,yy=Math.sin(twist)*w;
      for(let j=0;j<=cross;j++){
        const k=i*(cross+1)+j,edge=(j-2)*.055,split=Math.max(0,u-.718)*(j===2?.514:j===1||j===3?.17:0);
        const d=(rest?1.392:1.623)*u-split;
        const dx=.124*gust+edge*xx;
        positions.setXYZ(k,.151-d*x+dx*z,.562+swell+sag+edge*yy+(j%2?.023:0),-.167-d*z-dx*x);
        if(redress){
          const v=j===3?1.42:j===1?.61:.94;
          colors.setXYZ(k,cloth.r*v,cloth.g*v,cloth.b*v);
        }
      }
    }
    positions.needsUpdate=true;geo.computeVertexNormals();
    if(redress){current=style;colors.needsUpdate=true}
    return geo;
  };
}
