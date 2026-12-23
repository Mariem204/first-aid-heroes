import {MODE,THREE,Model,box,cap,sph,ell,U,cyl,tor,inter,mir,sub,rot} from './lib.js'
import {kid,P,FACES} from './kids.js'
import {I} from './icons.js'
// Transforme les modèles 3D en dessin au trait : contours = changements de pièce, de profondeur ou de pli.
let R
const mat=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,side:2,uniforms:{id:{value:0}},
 vertexShader:'out vec3 n;out float d;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;d=-p.z;gl_Position=projectionMatrix*p;}',
 fragmentShader:'precision highp float;in vec3 n;in float d;uniform float id;layout(location=0) out vec4 a;layout(location=1) out vec4 b;void main(){vec3 m=normalize(n);if(!gl_FrontFacing)m=-m;a=vec4(m,1.);b=vec4(d,id,0.,1.);}'})
const quad=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,uniforms:{A:{value:null},B:{value:null},px:{value:new THREE.Vector2()},w:{value:3}},
 vertexShader:'out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`precision highp float;in vec2 u;uniform sampler2D A,B;uniform vec2 px;uniform float w;out vec4 o;
 void main(){vec3 n=texture(A,u).xyz;vec2 b=texture(B,u).xy;float e=0.;for(int i=0;i<16;i++){float t=float(i)*.3926991;for(int k=1;k<=2;k++){vec2 v=u+vec2(cos(t),sin(t))*px*w*float(k)*.5;vec3 m=texture(A,v).xyz;vec2 c=texture(B,v).xy;
 if(abs(c.y-b.y)>.5)e=1.;else if(abs(c.x-b.x)>.1/max(abs(n.z),.12))e=1.;else if(b.y>.5&&dot(m,n)<.7)e=1.;}}o=vec4(vec3(1.-e),1.);}`})
export function draw(items,{w=1240,h=1500,S=2,width=3,fov=16,dist=22,look=[0,0,0],pitch=.06}={}){
  if(!R){R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.outputColorSpace=THREE.LinearSRGBColorSpace}
  const s=new THREE.Scene();let id=1
  for(const {g,at=[0,0,0],k=1,ry=0,rz=0} of items){const G=g.isGroup?g:g.build();G.position.set(...at);G.scale.setScalar(k);G.rotation.set(0,ry,rz);s.add(G);G.traverse(m=>{if(m.isMesh){const glass=m.material.transparent;m.userData.id=id++;m.material=mat;if(glass)m.visible=false;m.onBeforeRender=()=>{mat.uniforms.id.value=m.userData.id;mat.uniformsNeedUpdate=true}}})}
  const c=new THREE.PerspectiveCamera(fov,w/h,.1,80);c.position.set(look[0],look[1]+Math.sin(pitch)*dist,look[2]+Math.cos(pitch)*dist);c.lookAt(...look)
  const t=new THREE.WebGLRenderTarget(w*S,h*S,{count:2,type:THREE.FloatType,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter})
  R.setSize(w*S,h*S,false);R.setClearColor(0,0);R.setRenderTarget(t);R.clear();R.render(s,c);R.setRenderTarget(null)
  quad.uniforms.A.value=t.textures[0];quad.uniforms.B.value=t.textures[1];quad.uniforms.px.value.set(1/(w*S),1/(h*S));quad.uniforms.w.value=width*S/2
  const q=new THREE.Scene();q.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),quad));R.render(q,new THREE.Camera())
  const o=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(R.domElement,0,0,w,h);t.dispose();return o
}
const cache={}
const memo=(k,f)=>{if(!cache[k]){MODE.lines=true;cache[k]=f();MODE.lines=false}return cache[k].clone(true)}
export const K=(id,o={},key='')=>memo('k'+id+JSON.stringify(o)+key,()=>kid({...(P[id]||FACES[id]),...o}))
export const ic=id=>memo('i'+id,()=>{const m=new Model();I[id](m);return m.build()})
const mk=(k,f)=>memo('m'+k,()=>{const m=new Model();f(m);return m.build()})
const W='#fff'
const hill=(k,a,b)=>mk('hill'+k,m=>m.add(ell(0,0,0,a,b,1),W,'soft',[-a-.1,-b-.1,-1.1,a+.1,b+.1,1.1],.08))
const sun=()=>mk('sun',m=>{m.add(sph(0,0,0,.5),W,'soft',[-1.2,-1.2,-.6,1.2,1.2,.6],.03);for(let i=0;i<10;i++){const a=i*Math.PI/5;m.add(cap([Math.cos(a)*.7,Math.sin(a)*.7,0],[Math.cos(a)*1.0,Math.sin(a)*1.0,0],.07),W,'soft',[-1.2,-1.2,-.6,1.2,1.2,.6],.03)}})
const tap=()=>mk('tap',m=>{const B=[-1.5,-1.6,-.6,1.1,1.1,.6];m.add(U(.1,cap([-1.3,.3,0],[.3,.3,0],.22),cap([.3,.3,0],[.6,0,0],.22),cap([.6,0,0],[.6,-.2,0],.2)),W,'soft',B,.025);m.add(U(.04,cap([-.4,.5,0],[-.4,.78,0],.08),cap([-.75,.82,0],[-.05,.82,0],.1)),W,'soft',B,.02);for(const x of [-.12,0,.12])m.add(cap([.6+x,-.42,0],[.6+x,-1.4,0],.03),W,'soft',B,.018)})
const table=(w=2.1)=>mk('table'+w,m=>{const B=[-w-.2,-1.6,-1,w+.2,.3,1];m.add(box(0,0,0,w,.12,.8,.08),W,'soft',B,.035);for(const s of [-1,1])m.add(box(s*(w-.25),-.75,.45,.12,.7,.12,.05),W,'soft',B,.035)})
const bowl=()=>mk('bowl',m=>m.add(sub(.03,inter(.03,sph(0,.3,0,.75),p=>p[1]-.2),sph(0,.35,0,.62)),W,'soft',[-.9,-.6,-.9,.9,.4,.9],.03))
const bottle=()=>mk('bottle',m=>{const B=[-.5,-1.1,-.5,.5,1.1,.5];m.add(U(.12,cyl(0,-.25,0,.36,.7,.1),cyl(0,.6,0,.16,.2,.05)),W,'soft',B,.02);m.add(cyl(0,.86,0,.2,.12,.03),W,'soft',B,.02);m.add(cyl(0,-.25,0,.375,.24,.03),W,'soft',B,.02)})
const torch=()=>mk('torch',m=>{const B=[-1.1,-.6,-.6,1.1,.6,.6];m.add(cyl(-.3,0,0,.2,.6,.06,'x'),W,'soft',B,.02);m.add(cyl(.5,0,0,.36,.26,.08,'x'),W,'soft',B,.02);m.add(box(-.2,.2,0,.16,.06,.08,.03),W,'soft',B,.015);for(const a of [-.35,0,.35])m.add(cap([.88,a*.7,0],[1.06,a,0],.035),W,'soft',B,.015)})
const wave=()=>mk('wave',m=>{const L=[];for(let i=0;i<9;i++)L.push(sph(-3.2+i*.8,0,0,.46));m.add(U(.1,...L,box(0,-.7,0,3.6,.7,.4,.1)),W,'soft',[-3.7,-1.5,-.6,3.7,.6,.6],.05)})
const bub=(x,cx,cy,w,h,tx,ty,text,size)=>{x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=4;x.lineJoin='round';x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,40);x.fill();x.stroke();x.beginPath();x.moveTo(cx-20,cy+h/2-3);x.lineTo(tx,ty);x.lineTo(cx+40,cy+h/2-3);x.fill();x.beginPath();x.moveTo(cx-20,cy+h/2-1);x.lineTo(tx,ty);x.lineTo(cx+40,cy+h/2-1);x.stroke();x.font='900 '+size+'px Arial';x.textAlign='center';x.textBaseline='middle';x.lineWidth=5;x.strokeText(text,cx,cy+6)}
const sling={pose:'wave',poseL:'press',kit:m=>{}}
const land=(sunX=1.9)=>[{g:hill('a',3.6,1.3),at:[-1.6,-3.1,-4]},{g:hill('b',3.4,1.0),at:[2.2,-3.1,-3.6]},{g:ic('cloud'),at:[-1.7,2.4,-3],k:.62},{g:sun(),at:[sunX,2.4,-3],k:.62}]
const kidAt=(id,x,o={},k=1.12,y=-2.75,z=0,key)=>({g:K(id,o,key),at:[x,y,z],k})
const i3=(id,x,y,k=.6,z=.5,ry=-.3,rz=0)=>({g:ic(id),at:[x,y,z],k,ry,rz})
export const SC={
 'saves-the-day':()=>[...land(),kidAt('hero-girl',0,{},1.25),i3('star',-1.95,.9,.42),i3('heart',1.95,.7,.42),i3('flower',-1.9,-2.2,.42),i3('kit',1.85,-2.25,.55)],
 'rescue-station':()=>[...land(),{g:ic('station'),at:[.2,.35,-2.4],k:1.95,ry:-.3},kidAt('hero-boy',-1.3,{},.88),kidAt('paramedic',1.15,{},.88)],
 'helping-friend':()=>[...land(),kidAt('hero-girl',-1.25,{poseL:'down'},.98),kidAt('face-boy',1.3,{pose:'press',poseL:'hold',kit:m=>m.add(ell(.215,.5,.19,.16,.11,.06),W,'soft',[-.1,.2,-.1,.6,.8,.5],.015)},.98,-2.75,0,'genou'),i3('kit',0,-2.3,.5,1.2),i3('bandage',0,1.5,.55)],
 'kit-adventure':()=>[{g:ic('kit'),at:[0,-1.35,-1],k:2.0,ry:-.15},kidAt('doctor',0,{},.72,.0,-1),i3('stethoscope',-1.9,1.5,.7),i3('bandage',1.85,1.6,.65),i3('heart',-1.9,2.6,.32),i3('star',1.8,2.65,.34)],
 'ambulance-rescue':()=>[...land(),{g:ic('ambulance'),at:[.35,-.75,-1.4],k:1.95,ry:-.35},kidAt('paramedic',-1.45,{},.82,-2.85,.8),i3('tree',2.05,1.0,.8,-3.4),i3('siren',-1.6,1.1,.5)],
 'hero-team':()=>[...land(),kidAt('firefighter',-1.6,{},.82,-1.75,-1.2),kidAt('doctor',1.55,{},.82,-1.75,-1.2),kidAt('hero-girl',0,{},.95,-2.8,.6),i3('star',0,2.45,.45,-2)],
 call:()=>[kidAt('hero-girl',-.7,{pose:'phone',poseL:'hip'},1.2),{g:ic('phone'),at:[-1.72,-.48,.62],k:.36,ry:.2,rz:.75},{g:ic('ambulance'),at:[1.65,-1.9,-1],k:.88,ry:-.4},i3('heart',2.1,-.55,.28)],
 protect:()=>[...land(-.1),kidAt('hero-boy',-1.0,{pose:'wave'},1.12),i3('warning',1.45,-1.0,.98,0,-.15),{g:mk('post',m=>m.add(cyl(0,0,0,.09,.6,.03),W,'soft',[-.2,-.7,-.2,.2,.7,.2],.02)),at:[1.45,-2.35,-.1]}],
 wound:()=>[kidAt('hero-girl',-1.05,{pose:'wave',poseL:'hold'},1.08),{g:tap(),at:[1.35,1.35,0],k:1.0,ry:Math.PI},{g:ic('bandage'),at:[1.45,-1.9,.3],k:.85},...[[.2,2.4,.16],[-.4,2.0,.1],[1.9,.2,.13],[.4,.6,.1]].map(([x,y,r])=>({g:mk('b'+r,m=>m.add(sph(0,0,0,r),W,'soft',[-.3,-.3,-.3,.3,.3,.3],.012)),at:[x,y,0]}))],
 nose:()=>[kidAt('hero-boy',-.65,{pose:'nose2',cape:0},1.25),{g:ic('clock'),at:[1.75,1.3,0],k:.82,ry:-.15},i3('drop',1.75,-.9,.4),i3('heart',1.8,-2.2,.4)],
 burn:()=>[kidAt('hero-girl',-1.05,{pose:'hip',poseL:'reach'},1.12),{g:tap(),at:[.87,-.12,.8],k:.95,ry:Math.PI},i3('drop',1.95,-1.4,.42),i3('drop',1.35,-2.3,.3),i3('flame',-1.9,2.5,.42),i3('drop',2.1,-2.5,.24)],
 choking:()=>[kidAt('face-girl',0,{pose:'wave'},1.15,-2.0,-1),{g:table(),at:[0,-1.45,.6],k:1.1},{g:bowl(),at:[-.9,-.98,.7],k:.75},{g:ic('grapes'),at:[-.9,-.55,.7],k:.48},{g:bottle(),at:[1.2,-.65,.7],k:.62},i3('heart',1.9,2.2,.4)],
 sting:()=>[...land(),kidAt('explorer',-.9,{},1.05),i3('bee',1.45,.45,.85,0,-.15),i3('flower',1.2,-1.6,.62),i3('flower',2.15,-2.3,.48),i3('flower',-2.25,-2.4,.4)],
 fall:()=>[...land(-.2),kidAt('cyclist',-.45,{poseL:'press',kit:undefined},1.15),i3('bandage',1.85,-.6,.55),i3('bone',1.8,.8,.5),i3('kit',1.8,-2.2,.6)],
 bleeding:()=>[kidAt('hero-boy',-.55,{pose:'press',poseL:'hold',kit:m=>m.add(box(.3,1.07,.72,.24,.13,.2,.08),W,'soft',[0,.7,.3,.8,1.4,1.2],.018)},1.22,-2.75,0,'tissu'),i3('siren',1.8,1.4,.65),i3('phone',1.8,-.5,.55),i3('kit',1.75,-2.2,.6)],
 unwell:()=>[kidAt('face-boy',-1.25,{pose:'press',poseL:'down'},1.02),kidAt('doctor',1.2,{pose:'wave'},1.02),i3('stethoscope',0,1.75,.55),i3('heart',0,.75,.3)],
 asleep:()=>[...land(),kidAt('hero-girl',1.25,{pose:'phone'},.9,-1.35,-1.2),{g:ic('phone'),at:[.48,.37,-.7],k:.27,ry:.2,rz:.75},{g:K('face-boy',{pose:'down',poseL:'down',calm:1}),at:[1.75,-2.0,1.0],k:.88,rz:Math.PI/2},i3('heart',-1.75,.5,.4)],
 quake:()=>[{g:K('face-girl',{pose:'hold',poseL:'hold'}),at:[0,-2.75,-.9],k:.84},{g:table(),at:[0,.45,0],k:1.25},{g:mk('l1',m=>{for(const s of [-1,1])m.add(box(s*2.3,0,0,.15,1.35,.15,.05),W,'soft',[-2.6,-1.5,-.3,2.6,1.5,.3],.035)}),at:[0,-1.35,.55]},{g:ic('book'),at:[-1.3,1.55,0],k:.5,rz:.5},{g:ic('book'),at:[1.5,2.2,0],k:.45,rz:-.6},{g:ic('clock'),at:[.2,2.3,0],k:.45,rz:.3}],
 flood:()=>[{g:ic('cloud'),at:[-1.5,2.4,-2],k:.8},{g:ic('cloud'),at:[1.6,2.5,-2],k:.7},...[-2.2,-1.7,-1.95,1.5,2.0,2.35].map((x,i)=>({g:ic('drop'),at:[x,1.35-(i%2)*.4,-1],k:.15})),{g:hill('c',2.6,1.9),at:[0,-2.6,-2]},kidAt('hero-boy',-.75,{},.68,-1.15,-.6),{g:ic('station'),at:[1.0,-.1,-1.2],k:.8,ry:-.3},{g:wave(),at:[0,-2.1,.6]},{g:wave(),at:[.4,-2.75,1.3]}],
 fire:()=>[kidAt('firefighter',-.9,{},1.15),i3('flame',1.55,-1.45,1.0,0,-.1),i3('siren',1.65,1.0,.6),{g:ic('cloud'),at:[1.4,2.5,-2],k:.6},i3('drop',-2.0,2.3,.32),i3('drop',-1.45,1.75,.22)],
 comfort:()=>[...land(),kidAt('hero-girl',-1.1,{poseL:'down'},1.05),kidAt('face-calm',1.1,{pose:'down',poseL:'wave'},1.05),i3('heart',0,1.35,.48),i3('heart',-.6,1.95,.22),i3('heart',.55,2.1,.26)],
 bag:()=>[{g:ic('backpack'),at:[-.95,.75,0],k:1.45,ry:-.25},{g:ic('kit'),at:[1.35,-1.5,.4],k:.95,ry:-.3},{g:torch(),at:[-1.35,-1.85,.4],k:.85,rz:.2},{g:bottle(),at:[1.65,1.1,0],k:1.0},i3('bandage',.05,-2.45,.3,.5),i3('star',1.65,2.6,.3)],
}
const POST={call:x=>bub(x,930,330,480,230,620,520,'190',150),quake:x=>{x.lineWidth=5;x.lineCap='round';for(const [a,b] of [[330,60],[930,60],[330,1330],[900,1330]]){x.beginPath();x.moveTo(a-90,b);for(let k=1;k<7;k++)x.lineTo(a-90+k*30,b+(k%2?-28:0));x.stroke()}}}
export const sheet=async(id,{save=true}={})=>{if(!cache.pose){cache.pose=1}const o=draw(SC[id](),{w:1240,h:1400,S:2,width:4.2});POST[id]?.(o.getContext('2d'));if(save){const b=await new Promise(r=>o.toBlob(r,'image/webp',.82));await fetch('/save?n=sheet-'+id+'.webp',{method:'POST',body:b})}return o}
