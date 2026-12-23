// Icônes ajoutées pour les missions : casque de secours (logo), note de musique, table.
import {Model,shoot,ell,cap,box,cyl,U,inter,sub,rot,infl} from './lib.js'
const B=[-1.45,-1.3,-1.4,1.45,1.3,1.6],{abs,max,min}=Math
export const I2={
 rescue:m=>{const t=f=>rot(f,'x',.1),base=-.3
  const dome=inter(.04,ell(0,base,-.05,1.02,1.12,1.08),p=>base-p[1])
  m.add(t(dome),'#ee2f2a','gloss',B,.022)
  m.add(t(inter(.04,ell(0,base,-.05,1.09,1.24,1.16),p=>max(base-p[1],abs(p[0])-.13))),'#ee2f2a','gloss',B,.02)
  m.add(t(inter(.012,infl(dome,.02),p=>max(abs(p[1]+.12)-.085,base-p[1]))),'#ffffff','gloss',B,.016)
  m.add(t(U(.05,ell(0,base-.02,.12,1.2,.1,1.28),ell(0,base-.05,.62,.86,.09,.86))),'#c81e24','gloss',B,.02)
  m.add(t(rot(cyl(0,.3,1.04,.25,.12,.05,'z'),'x',-.2,[0,.3,1.04])),'#2a3550','gloss',B,.014)
  m.add(t(rot(cyl(0,.31,1.15,.185,.07,.05,'z'),'x',-.2,[0,.31,1.15])),'#ffe36b','eye',B,.012,{m:{emissive:'#ffd23a',emissiveIntensity:.45}})
 },
 music:m=>{const c='#8a56e8';m.add(U(.05,rot(ell(-.55,-.72,0,.36,.27,.24),'z',.35,[-.55,-.72,0]),rot(ell(.6,-.52,0,.36,.27,.24),'z',.35,[.6,-.52,0]),cap([-.25,-.65,0],[-.25,.72,0],.085),cap([.9,-.45,0],[.9,.92,0],.085),box(.325,.78,0,.6,.16,.11,.06)),c,'gloss',B,.02)},
 table:m=>{m.add(box(0,.45,0,1.25,.1,.75,.07),'#e0a05c','gloss',B,.022);m.add(U(0,...[[-1,-.5],[1,-.5],[-1,.5],[1,.5]].map(([x,z])=>box(x,-.3,z,.1,.72,.1,.05))),'#b9743a','gloss',B,.02)},
}
export const shootIcon2=(id,o={})=>{const m=new Model();I2[id](m);return shoot(m.build(),{w:256,h:256,look:[0,0,0],dist:8.1,...(id==='rescue'&&{look:[0,.08,.1],dist:7.4}),yaw:id==='rescue'?-.38:-.28,pitch:.16,view:false,...o})}
