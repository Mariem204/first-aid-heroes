import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
export { THREE }
const {sqrt,min,max,abs,hypot,sin,cos}=Math
export const clamp=(x,a=0,b=1)=>min(b,max(a,x))
// --- primitives SDF
export const sph=(x,y,z,r)=>(p)=>hypot(p[0]-x,p[1]-y,p[2]-z)-r
export const ell=(x,y,z,a,b,c)=>(p)=>{const X=p[0]-x,Y=p[1]-y,Z=p[2]-z,k0=hypot(X/a,Y/b,Z/c),k1=hypot(X/(a*a),Y/(b*b),Z/(c*c));return k1<1e-6?-min(a,b,c):k0*(k0-1)/k1}
export const cap=(a,b,r1,r2=r1)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];return p=>{const q=[p[0]-a[0],p[1]-a[1],p[2]-a[2]],t=clamp((q[0]*d[0]+q[1]*d[1]+q[2]*d[2])/l);return hypot(q[0]-d[0]*t,q[1]-d[1]*t,q[2]-d[2]*t)-(r1+(r2-r1)*t)}}
export const box=(x,y,z,a,b,c,r=.03)=>p=>{const X=abs(p[0]-x)-a+r,Y=abs(p[1]-y)-b+r,Z=abs(p[2]-z)-c+r;return hypot(max(X,0),max(Y,0),max(Z,0))+min(max(X,Y,Z),0)-r}
export const cyl=(x,y,z,R,h,r=.03,ax='y')=>p=>{const X=p[0]-x,Y=p[1]-y,Z=p[2]-z;const [u,v,w]=ax==='y'?[X,Z,Y]:ax==='z'?[X,Y,Z]:[Y,Z,X];const a=hypot(u,v)-R+r,b=abs(w)-h+r;return min(max(a,b),0)+hypot(max(a,0),max(b,0))-r}
export const tor=(x,y,z,R,r,ax='y',sq=1)=>p=>{const X=p[0]-x,Y=p[1]-y,Z=p[2]-z;const [u,v,w]=ax==='y'?[X,Z*sq,Y]:ax==='z'?[X,Y*sq,Z]:[Y,Z*sq,X];return hypot(hypot(u,v)-R,w)-r}
export const U=(k,...f)=>p=>{let d=f[0](p);for(let i=1;i<f.length;i++){const b=f[i](p);if(k<=0){d=min(d,b)}else{const h=max(k-abs(d-b),0)/k;d=min(d,b)-h*h*k*.25}}return d}
export const inter=(k,a,b)=>p=>{const x=a(p),y=b(p);if(k<=0)return max(x,y);const h=max(k-abs(x-y),0)/k;return max(x,y)+h*h*k*.25}
export const sub=(k,a,b)=>inter(k,a,p=>-b(p))
export const mv=(f,x,y,z)=>p=>f([p[0]-x,p[1]-y,p[2]-z])
export const rot=(f,ax,ang,c=[0,0,0])=>{const s=sin(-ang),k=cos(-ang);return p=>{const q=[p[0]-c[0],p[1]-c[1],p[2]-c[2]];const [i,j]=ax==='x'?[1,2]:ax==='y'?[2,0]:[0,1];const a=q[i]*k-q[j]*s,b=q[i]*s+q[j]*k;q[i]=a;q[j]=b;return f([q[0]+c[0],q[1]+c[1],q[2]+c[2]])}}
export const mir=f=>p=>f([abs(p[0]),p[1],p[2]])
export const shell=(f,t)=>p=>abs(f(p))-t
export const infl=(f,t)=>p=>f(p)-t
// --- maillage « surface nets »
export function mesh(f,B,h){
  const [x0,y0,z0,x1,y1,z1]=B,nx=Math.ceil((x1-x0)/h)+1,ny=Math.ceil((y1-y0)/h)+1,nz=Math.ceil((z1-z0)/h)+1
  const V=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);const p=[0,0,0]
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){p[0]=x0+i*h;p[1]=y0+j*h;p[2]=z0+k*h;V[id(i,j,k)]=f(p)}
  const idx=new Int32Array(nx*ny*nz).fill(-1),pos=[],F=[]
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    let m=0;const c=[];for(let a=0;a<8;a++){const v=V[id(i+(a&1),j+(a>>1&1),k+(a>>2&1))];c.push(v);if(v<0)m|=1<<a}
    if(m===0||m===255)continue;let X=0,Y=0,Z=0,n=0
    for(let a=0;a<8;a++)for(const b of [1,2,4]){if(a&b)continue;const e=a|b;if((m>>a&1)===(m>>e&1))continue;const t=c[a]/(c[a]-c[e]);X+=(a&1)+(b===1?t:0);Y+=(a>>1&1)+(b===2?t:0);Z+=(a>>2&1)+(b===4?t:0);n++}
    idx[id(i,j,k)]=pos.length/3;pos.push(x0+(i+X/n)*h,y0+(j+Y/n)*h,z0+(k+Z/n)*h)}
  const quad=(a,b,c,d,s)=>{if(a<0||b<0||c<0||d<0)return;s?F.push(a,b,c,a,c,d):F.push(a,c,b,a,d,c)}
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v=V[id(i,j,k)]<0
    if(v!==(V[id(i+1,j,k)]<0))quad(idx[id(i,j-1,k-1)],idx[id(i,j,k-1)],idx[id(i,j,k)],idx[id(i,j-1,k)],v)
    if(v!==(V[id(i,j+1,k)]<0))quad(idx[id(i-1,j,k-1)],idx[id(i-1,j,k)],idx[id(i,j,k)],idx[id(i,j,k-1)],v)
    if(v!==(V[id(i,j,k+1)]<0))quad(idx[id(i-1,j-1,k)],idx[id(i,j-1,k)],idx[id(i,j,k)],idx[id(i-1,j,k)],v)}
  const N=new Float32Array(pos.length),e=h*.5
  for(let q=0;q<pos.length;q+=3){const x=pos[q],y=pos[q+1],z=pos[q+2];let a=f([x+e,y,z])-f([x-e,y,z]),b=f([x,y+e,z])-f([x,y-e,z]),c=f([x,y,z+e])-f([x,y,z-e]);const l=hypot(a,b,c)||1;N[q]=a/l;N[q+1]=b/l;N[q+2]=c/l}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setIndex(F);return g
}
export const PRESET={skin:{roughness:.5,sheen:.35,sheenRoughness:.5,sheenColor:'#ff9a7a',clearcoat:.08},cloth:{roughness:.78,sheen:.5,sheenRoughness:.6},gloss:{roughness:.25,clearcoat:.9,clearcoatRoughness:.12},hair:{roughness:.42,sheen:.4,clearcoat:.15,clearcoatRoughness:.4},metal:{roughness:.25,metalness:.9},eye:{roughness:.08,clearcoat:1,clearcoatRoughness:.03},soft:{roughness:.55,clearcoat:.25,clearcoatRoughness:.4},glass:{roughness:.05,clearcoat:1,transparent:true,opacity:.35}}
// Un modèle = liste de pièces [sdf, couleur | (p)=>couleur, matière, boîte, finesse]
export const MODE={lines:false}
export class Model{
  constructor(){this.parts=[];this.extra=[]}
  add(f,color,mat='soft',B=[-1.6,-.1,-1.4,1.6,3.6,1.6],h=.024,o={}){this.parts.push({f,color,mat,B,h,o});return this}
  build(){const g=new THREE.Group();const occ=this.parts.filter(p=>p.mat!=='glass'&&!p.o.noOcc);
    const all=p=>{let d=9;for(const q of occ){const b=q.B;if(p[0]<b[0]-.3||p[1]<b[1]-.3||p[2]<b[2]-.3||p[0]>b[3]+.3||p[1]>b[4]+.3||p[2]>b[5]+.3)continue;const v=q.f(p);if(v<d)d=v}return d}
    for(const {f,color,mat,B,h,o} of this.parts){const geo=mesh(f,B,h),P=geo.attributes.position.array,N=geo.attributes.normal.array,C=new Float32Array(P.length),c=new THREE.Color()
      const fixed=typeof color==='string'?new THREE.Color(color):null
      if(!MODE.lines)for(let i=0;i<P.length;i+=3){let ao=1;if(mat!=='glass'&&mat!=='eye'){let s=0,w=1;for(const d of [.04,.1,.2,.34]){const v=all([P[i]+N[i]*d,P[i+1]+N[i+1]*d,P[i+2]+N[i+2]*d]);s+=max(0,d-v)*w;w*=.62}ao=clamp(1-s*2.1,.28,1)}
        if(fixed)c.copy(fixed);else{const q=color([P[i],P[i+1],P[i+2]]);Array.isArray(q)?c.set(q[0]).lerp(new THREE.Color(q[1]),clamp(q[2])):c.set(q)}
        C[i]=c.r*ao;C[i+1]=c.g*(ao*.94+.06*ao*ao);C[i+2]=c.b*(ao*.9+.1*ao*ao)}
      geo.setAttribute('color',new THREE.BufferAttribute(C,3))
      const m=new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({vertexColors:true,...PRESET[mat],...(o.m||{})}));m.castShadow=mat!=='glass';m.receiveShadow=mat!=='glass';g.add(m)}
    for(const m of this.extra)g.add(m);return g}
}
let R,env
export async function shoot(group,{w=640,h=800,look=[0,1.62,0],dist=11.4,fov=20,yaw=0,pitch=.05,name,view=true}={}){
  if(!R){R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=THREE.VSMShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=.92;const g=new THREE.PMREMGenerator(R);env=g.fromScene(new RoomEnvironment(),.04).texture}
  const S=2;R.setPixelRatio(1);R.setSize(w*S,h*S,false);const s=new THREE.Scene();s.environment=env;s.environmentIntensity=.55
  const L=(c,i,x,y,z,sh)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z).multiplyScalar(1.6);l.target.position.set(...look);if(sh){l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:20});l.shadow.radius=7;l.shadow.blurSamples=20;l.shadow.bias=-.0008;l.shadow.normalBias=.02}s.add(l,l.target)}
  L('#fff1dc',2.7,-2.6,5,5,true);L('#bcd6ff',.8,4,2,4);L('#ffd0e0',2.2,3,4,-5);L('#cfe4ff',1.6,-4,3,-4)
  s.add(new THREE.HemisphereLight('#ffffff','#e8c9b8',.7));s.add(group);group.rotation.y=yaw
  const c=new THREE.PerspectiveCamera(fov,w/h,.1,60);c.position.set(look[0],look[1]+Math.sin(pitch)*dist,look[2]+Math.cos(pitch)*dist);c.lookAt(...look);R.render(s,c)
  const o=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(R.domElement,0,0,w,h)
  if(view)document.body.append(o);if(name){const b=await new Promise(r=>o.toBlob(r,'image/webp',.9));await fetch('/save?n='+name+'.webp',{method:'POST',body:b})}
  group.traverse(m=>m.geometry?.dispose());return o
}
