// Accessoires de la boutique. Chaque image a le même cadrage que les avatars : il suffit de la poser par-dessus.
import {THREE,Model,shoot,sph,ell,cap,box,cyl,tor,U,inter,sub,rot,mir,infl,shell} from './lib.js'
import {kid,star,heart,headCore,tilt,upper,H,HB} from './kids.js'
const {abs,max,min}=Math
const WB=[-1.4,2,-1.4,1.4,3.75,1.45]
const dome=(m,c,y=.44,r=.97)=>m.add(tilt(upper(ell(0,H+.2,-.06,r,.88,r),H+y,.03)),c,'gloss',WB,.02)
const torso=U(.12,cap([0,.82,0],[0,1.32,0],.41,.31),ell(0,.86,.05,.42,.3,.38))
const bag=(m,c,dark,strapC,deco)=>{
  const x=.52,y=.6,z=.42,B=[.05,.1,0,1,1.1,.85],T=[-.7,.4,-.6,.8,1.8,.8]
  // la bandoulière passe devant, de l'épaule droite à la hanche gauche
  const n=[.8,.6],band=p=>abs((p[0]+.3)*n[0]+(p[1]-1.42)*n[1])-.055
  m.add(inter(.015,inter(.015,infl(torso,.105),p=>-(torso(p)-.05)),band),strapC,'soft',T,.016)
  m.add(U(.06,box(x,y,z,.33,.25,.15,.09),box(x,y-.06,z+.13,.24,.14,.06,.05)),c,'soft',B,.014)
  m.add(inter(.02,box(x,y+.11,z+.01,.345,.16,.17,.09),p=>y+.02-p[1]),dark,'soft',B,.014)
  m.add(deco==='star'?star(x,y-.07,z+.2,.11,.3):heart(x,y-.14,z+.2,.11),'#ffffff','gloss',[x-.2,y-.25,z+.05,x+.2,y+.12,z+.35],.009)
}
const glasses=(m,rim,lens,shape)=>{
  if(shape==='star'){const f=k=>star(0,0,0,.31*k,.13,.55),at=g=>mir(p=>g([p[0]-.3,p[1]-H-.03,p[2]-.79]))
    m.add(at(sub(.01,f(1),p=>star(0,0,0,.2,.6,.55)(p))),rim,'gloss',HB,.012);m.add(at(star(0,0,0,.23,.06,.55)),lens,'glass',HB,.012,{m:{opacity:.5}})}
  else{const f=t=>tor(.29,H+.02,.77,.225,t,'z');m.add(mir(f(.036)),rim,'gloss',HB,.013);m.add(mir(ell(.29,H+.02,.77,.215,.215,.03)),lens,shape==='dark'?'eye':'glass',HB,.013,shape==='dark'?{}:{m:{opacity:.28}})}
  m.add(U(.02,cap([-.08,H+.07,.8],[.08,H+.07,.8],.03),mir(cap([.52,H+.05,.76],[.82,H+.05,.12],.026))),rim,'gloss',HB,.014)
}
const pet=(m,c)=>{ // petit animal assis, à côté du héros
  const X=1.03,Z=.5,B=[.55,-.05,-.2,1.7,1.35,1.1],h=.014,at=f=>p=>f([p[0]-X,p[1],p[2]-Z]),hy=.72
  const side=f=>at(mir(f))
  m.add(at(U(.08,ell(0,.3,-.02,.24,.3,.23),mir(ell(.17,.1,.14,.11,.1,.16)),mir(cap([.1,.4,.14],[.1,.08,.22],.075)))),c.fur,'cloth',B,h)
  m.add(at(ell(0,.32,.12,.14,.19,.12)),c.light,'cloth',B,h)
  m.add(at(U(.06,ell(0,hy,.04,.33,.29,.28))),c.fur,'cloth',B,h)
  m.add(at(U(.05,ell(0,hy-.1,.25,.15,.1,.11))),c.light,'cloth',B,h)
  if(c.cat){m.add(side(U(.04,cap([.19,hy+.2,.02],[.25,hy+.38,.02],.1,.025))),c.fur,'cloth',B,h);m.add(side(cap([.19,hy+.2,.07],[.235,hy+.32,.07],.055,.015)),'#ffb3c4','cloth',B,h);m.add(at(U(.05,cap([.2,.12,-.12],[.38,.25,-.1],.06),cap([.38,.25,-.1],[.36,.5,-.08],.06,.05))),c.fur,'cloth',B,h)}
  else{m.add(side(U(.05,cap([.26,hy+.16,.02],[.37,hy-.16,.06],.1,.09))),c.ear,'cloth',B,h);m.add(at(cap([.2,.2,-.14],[.36,.42,-.12],.055,.04)),c.fur,'cloth',B,h);m.add(at(ell(.13,hy+.06,.2,.12,.14,.12)),c.ear,'cloth',B,h)}
  m.add(side(ell(.125,hy+.03,.285,.05,.062,.04)),'#1c1210','eye',B,.009);m.add(at(U(0,sph(.145,hy+.055,.325,.016),sph(-.105,hy+.055,.325,.016))),'#ffffff','eye',B,.006,{m:{emissive:'#ffffff',emissiveIntensity:.6}})
  m.add(at(ell(0,hy-.045,.355,.045,.033,.03)),c.cat?'#f0708a':'#2a1a16','eye',B,.008)
  m.add(at(U(.01,mir(cap([0,hy-.125,.36],[.06,hy-.098,.34],.013)))),'#6a2a26','soft',B,.007)
  m.add(at(U(.03,tor(0,.5,.05,.2,.05),ell(0,.42,.27,.1,.09,.04))),c.scarf,'cloth',B,h);m.add(at(heart(0,.385,.31,.055)),'#ffffff','gloss',B,.007)
}
export const A={
 // tête
 'cap':m=>{m.add(tilt(upper(ell(0,H+.18,-.07,.95,.88,.92),H+.46,.05)),'#1f8fe0','cloth',WB,.02);m.add(tilt(ell(0,H+.47,.66,.56,.055,.5)),'#ee352e','gloss',WB,.018);m.add(tilt(sph(0,H+1.06,-.07,.075)),'#ee352e','gloss',WB,.016);m.add(tilt(rot(star(0,H+.74,.76,.2,.3,.5),'x',-.4,[0,H+.74,.76])),'#ffd02e','gloss',WB,.012)},
 'bike-helmet':m=>{let f=upper(ell(0,H+.22,-.1,.99,.9,1.05),H+.46,.05);for(const x of [-.5,0,.5])f=sub(.03,f,rot(box(x,H+1.03,.35,.075,.2,.5,.06),'x',.45,[0,H+.7,.3]));m.add(tilt(f),'#21b36b','gloss',WB,.02);m.add(tilt(inter(.02,ell(0,H+.22,-.1,1.01,.92,1.07),p=>abs(p[1]-H-.53)-.045)),'#ffffff','gloss',WB,.016)},
 'rescue-helmet':m=>{dome(m,'#ee2f2a');m.add(tilt(ell(0,H+.44,.03,1.12,.085,1.2)),'#c81e24','gloss',WB,.02);m.add(tilt(inter(.03,ell(0,H+.2,-.06,1.02,.98,1.02),p=>max(abs(p[0])-.1,H+.46-p[1]))),'#ee2f2a','gloss',WB,.02);m.add(tilt(inter(.012,ell(0,H+.2,-.06,.985,.895,.985),p=>abs(p[1]-H-.57)-.05)),'#ffffff','gloss',WB,.016);const L=r=>rot(r,'x',-.3,[0,H+.72,.86]);m.add(tilt(L(cyl(0,H+.74,.9,.19,.1,.04,'z'))),'#2a3550','gloss',WB,.013);m.add(tilt(L(cyl(0,H+.74,.99,.14,.06,.04,'z'))),'#ffe36b','eye',WB,.011,{m:{emissive:'#ffd23a',emissiveIntensity:.45}})},
 'crown':m=>{const cr=p=>{const a=Math.atan2(p[0],p[2]+.05),h=.15+.16*abs(((a/Math.PI*4)%1+1)%1-.5)*2;return max(abs(Math.hypot(p[0],p[2]+.05)-.62-.14*(p[1]-H-.75))-.04,abs(p[1]-H-.72)-h)*.6};m.add(tilt(infl(cr,.014),-.04),'#ffcf33','metal',WB,.014,{m:{metalness:.55,roughness:.22}});m.add(tilt(U(0,sph(0,H+.68,.6,.075),mir(sph(.42,H+.68,.4,.06))),-.04),p=>abs(p[0])<.2?'#ee352e':'#1f8fe0','eye',WB,.012)},
 // yeux
 'round-glasses':m=>glasses(m,'#ee352e','#dff4ff'),
 'sunglasses':m=>glasses(m,'#1d2438','#25304f','dark'),
 'star-glasses':m=>glasses(m,'#ffc61a','#ff7ab8','star'),
 // sacs
 'rescue-bag':m=>bag(m,'#ee352e','#c81e24','#7a1a1d','heart'),
 'explorer-bag':m=>bag(m,'#2f9e54','#1f7a3e','#6b4423','star'),
 'space-bag':m=>bag(m,'#8a56e8','#6a38c8','#3b2a78','star'),
 // copains
 'puppy':m=>pet(m,{fur:'#f0c48a',light:'#fff4e2',ear:'#a8662f',scarf:'#ee352e'}),
 'kitten':m=>pet(m,{cat:1,fur:'#f2963c',light:'#fff1dd',scarf:'#1f8fe0'}),
}
const ONLY={'puppy':1,'kitten':1}
const VIEW={head:{look:[0,H+.72,0],dist:6.9},eyes:{look:[0,H+.03,.7],dist:5.9},bag:{look:[.12,.95,.3],dist:5.6},pet:{look:[1.05,.58,.5],dist:4.4}}
const kindOf=id=>/glasses/.test(id)?'eyes':/bag/.test(id)?'bag':ONLY[id]?'pet':'head'
/** Image à poser sur l'avatar : le corps cache l'accessoire mais n'est pas dessiné. */
export async function shootWorn(id,o={}){
  const m=new Model();A[id](m);const g=m.build()
  if(!ONLY[id]){const body=kid({hair:'under',cape:0});body.traverse(q=>{if(q.isMesh){q.material=new THREE.MeshBasicMaterial({colorWrite:false});q.renderOrder=-1;q.castShadow=false}});g.add(body)}
  return shoot(g,{name:'worn-'+id,view:false,...o})
}
/** Petite image de l'accessoire seul, pour la boutique. */
export async function shootItem(id,o={}){const m=new Model();A[id](m);return shoot(m.build(),{w:256,h:256,name:'item-'+id,view:false,yaw:0,...VIEW[kindOf(id)],...o})}
export async function shootCoin(){
  const m=new Model(),B=[-1.2,-1.2,-.4,1.2,1.2,.4];m.add(cyl(0,0,0,1,.13,.06,'z'),'#ffb91a','gloss',B,.018);m.add(tor(0,0,.12,.86,.07,'z'),'#ffd75a','gloss',B,.014);m.add(star(0,0,.13,.58,.16,.5),'#fff0a8','gloss',B,.012)
  return shoot(m.build(),{w:256,h:256,look:[0,0,0],dist:6.9,yaw:-.35,pitch:.1,name:'icon-coin',view:false})
}
