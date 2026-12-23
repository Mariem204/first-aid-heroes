// Personnages et décors des histoires animées (dossier frontend/src/assets/story).
import {THREE,Model,shoot,box,cap,sph,ell,U,cyl,tor,inter,sub,mir} from './lib.js'
import {kid,P,FACES} from './kids.js'
import {I} from './icons.js'
const CAST={
 lina:P['hero-girl'],
 youssef:FACES['face-boy'],
 mom:FACES['face-mom'],
 granny:{girl:1,hair:'bun',hairColor:'#b9b4b0',hair2:'#efece8',skin:'#e8b08a',top:'#7f9d6a',pants:'#6b5a4a',cape:0},
}
// nom : [personnage, bras droit, bras gauche, bouche fermée, bouche ouverte]
const happy=['smile',undefined],sad=['sad','oh']
const POSES={
 'lina-wave':['lina','wave','hip',happy],'lina-hold':['lina','hold','hold',happy],'lina-phone':['lina','phone','hip',happy],'lina-stop':['lina','stop','hip',happy],
 'lina-press':['lina','press','hold',happy],'lina-nose':['lina','nose2','hip',happy],'lina-reach':['lina','hip','reach',happy],'lina-point':['lina','salute2','hold',happy],
 'youssef-idle':['youssef','down','down',happy],'youssef-wave':['youssef','wave','down',happy],'youssef-hurt':['youssef','press','hold',sad],'youssef-worry':['youssef','hold','hold',sad],'youssef-nose':['youssef','nose2','down',sad],'youssef-cough':['youssef','nose','press',sad],
 'mom-phone':['mom','phone','hip',happy],'mom-hurt':['mom','press','hold',sad],'mom-idle':['mom','down','hip',happy],
 'granny-worry':['granny','press','down',sad],'granny-idle':['granny','down','down',happy],
}
const save=async(o,n,q=.86)=>{const b=await new Promise(r=>o.toBlob(r,'image/webp',q));await fetch('/save?n='+n+'.webp',{method:'POST',body:b})}
export const pose=async(id)=>{const [who,a,b,mouths]=POSES[id]
 for(const [k,mouth] of mouths.entries())await save(await shoot(kid({...CAST[who],pose:a,poseL:b,mouth}),{w:480,h:600,view:false}),'story-'+id+(k?'-talk':''))}
export const asleep=async()=>save(await shoot(kid({...CAST.granny,pose:'down',poseL:'down',mouth:'oh',closed:1,girl:0}),{w:480,h:600,view:false}),'story-granny-asleep')
const B=(a,b,c,d,e,f)=>[a,b,c,d,e,f]
const bx=(m,c,x,y,z,a,b,d,r=.05,mat='soft')=>m.add(box(x,y,z,a,b,d,r),c,mat,B(x-a-.05,y-b-.05,z-d-.05,x+a+.05,y+b+.05,z+d+.05),Math.max(.015,Math.min(.045,Math.min(a,b,d)/2)))
const icon=(g,id,x,y,z,k,ry=0)=>{const m=new Model();I[id](m);const q=m.build();q.position.set(x,y,z);q.scale.setScalar(k);q.rotation.y=ry;g.add(q)}
const room=(m,wall,floor)=>{bx(m,wall,0,.6,-1.6,4,2,.08);bx(m,floor,0,-1.62,0,4,.12,1.7);bx(m,'#ffffff',0,-1.42,-1.48,4,.09,.05)}
const win=(m,x,y,sky='#a9dffb')=>{bx(m,'#ffffff',x,y,-1.5,.62,.55,.06);bx(m,sky,x,y,-1.46,.53,.46,.05);bx(m,'#ffffff',x,y,-1.41,.03,.5,.03);bx(m,'#ffffff',x,y,-1.41,.56,.03,.03)}
const PLACES={
 home:()=>{const m=new Model();room(m,'#ffdca8','#c98d5a');win(m,-1.9,.75);
  m.add(cyl(0,-1.48,.1,1.5,.03,.02),'#f7a58d','cloth',B(-1.6,-1.55,-1.5,1.6,-1.4,1.7),.03)
  bx(m,'#4fb3a5',1.75,-1.0,-1.0,.95,.3,.42,.14,'cloth');bx(m,'#5cc2b3',1.75,-.55,-1.32,.95,.5,.16,.13,'cloth');bx(m,'#3f9d90',.82,-.85,-.95,.15,.35,.42,.1,'cloth');bx(m,'#3f9d90',2.68,-.85,-.95,.15,.35,.42,.1,'cloth');bx(m,'#ffd35c',1.3,-.55,-1.0,.22,.2,.1,.09,'cloth')
  bx(m,'#a9683c',1.75,.95,-1.48,.42,.32,.04,.03);bx(m,'#d8f0ff',1.75,.95,-1.44,.35,.25,.03,.02)
  const g=m.build();icon(g,'heart',1.75,.95,-1.36,.16);return g},
 kitchen:()=>{const m=new Model();room(m,'#ffe9c2','#dba774');win(m,-.1,.85)
  bx(m,'#f07a5a',-1.75,-.95,-1.1,1.0,.48,.42);bx(m,'#f07a5a',1.95,-.95,-1.1,.95,.48,.42);bx(m,'#ffffff',.1,-.95,-1.1,.8,.48,.42);bx(m,'#fff7ea',0,-.42,-1.08,2.95,.06,.48)
  bx(m,'#3a4050',.1,-1.0,-.68,.5,.27,.03,.05,'gloss');bx(m,'#c9d3e2',.1,-.62,-.65,.45,.025,.03,.02,'metal')
  for(const x of [-2.2,-1.35,1.55,2.4])bx(m,'#ffd35c',x,-.75,-.66,.13,.03,.03,.02,'gloss')
  m.add(cyl(.1,-.2,-1.05,.33,.16,.05),'#e5322d','gloss',B(-.4,-.45,-1.5,.6,.1,-.6),.02);m.add(mir(cap([.33,-.12,-1.05],[.47,-.12,-1.05],.045)),'#22262f','gloss',B(-.6,-.25,-1.2,.7,.05,-.9),.02)
  m.add(U(.05,cap([-1.7,-.36,-1.3],[-1.7,.12,-1.3],.05),cap([-1.7,.12,-1.3],[-1.7,.12,-.95],.05),cap([-1.7,.12,-.95],[-1.7,0,-.95],.05)),'#c9d3e2','metal',B(-1.9,-.45,-1.5,-1.5,.3,-.8),.02)
  bx(m,'#ffb199',-2.2,1.15,-1.35,.62,.38,.2);bx(m,'#ffb199',2.1,1.15,-1.35,.62,.38,.2);return m.build()},
 school:()=>{const m=new Model();room(m,'#fff0c9','#cf9f6d');bx(m,'#a9683c',0,.75,-1.48,1.35,.72,.05);bx(m,'#2f7d5b',0,.75,-1.43,1.25,.62,.04);win(m,-2.35,.8);
  for(const x of [-2.0,2.0]){bx(m,'#f3c27e',x,-.72,-.75,.62,.06,.35);for(const s of [-.5,.5])bx(m,'#6d7a92',x+s,-1.1,-.5,.05,.36,.05,.02)}
  const g=m.build();icon(g,'star',-.65,.8,-1.36,.24);icon(g,'heart',.65,.75,-1.36,.24);icon(g,'book',-2.0,-.4,-.7,.26,.3);icon(g,'clock',2.3,.95,-1.4,.32);return g},
 park:()=>{const m=new Model();bx(m,'#7cc85f',0,-1.62,0,4,.14,1.8);m.add(ell(-2,-1.7,-1.9,2.4,1.25,.9),'#93d673','soft',B(-4.4,-1.7,-2.8,.5,-.4,-1),.05);m.add(ell(2,-1.7,-2.0,2.6,.95,.9),'#6dbb55','soft',B(-.7,-1.7,-2.9,4.4,-.7,-1),.05);m.add(ell(.2,-1.5,.5,1.8,.05,.75),'#f4dca6','soft',B(-1.7,-1.6,-.3,2.1,-1.4,1.3),.03)
  const g=m.build();icon(g,'tree',-2.3,-.25,-1.2,1.1);icon(g,'tree',2.45,-.5,-1.3,.9);icon(g,'cloud',-.9,1.3,-2,.5);icon(g,'cloud',1.4,1.45,-2,.42);for(const [x,z] of [[-2.7,.6],[2.6,.5],[1.75,-.5],[-1.6,-.4]])icon(g,'flower',x,-1.28,z,.2);return g},
 street:()=>{const m=new Model();bx(m,'#5d6679',0,-1.62,.3,4,.12,1.2);for(const x of [-2.4,-.8,.8,2.4])bx(m,'#ffffff',x,-1.5,.35,.4,.02,.06,.01);bx(m,'#d9dde6',0,-1.5,-1.1,4,.14,.45)
  for(const [x,h,c] of [[-2.5,1.35,'#ffb199'],[-1.0,1.0,'#ffe08a'],[.55,1.55,'#a8dcc9']]){bx(m,c,x,-1.35+h,-1.9,.7,h,.35);for(let y=-.7;y<h*2-1.7;y+=.62)for(const s of [-.32,.32])bx(m,'#eaf7ff',x+s,y,-1.54,.17,.2,.03,.02,'gloss')}
  const g=m.build();icon(g,'station',2.2,-.45,-1.4,1.05,-.2);icon(g,'cloud',-.4,1.55,-2.3,.4);return g},
}
export const place=async id=>save(await shoot(PLACES[id](),{w:1280,h:720,look:[0,0,-.6],dist:9.3,fov:20,pitch:.05,view:false}),'story-place-'+id,.84)
export const jobs=()=>[...Object.keys(PLACES).map(id=>()=>place(id)),...Object.keys(POSES).map(id=>()=>pose(id)),asleep]
