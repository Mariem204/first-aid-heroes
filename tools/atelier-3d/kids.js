import {THREE,Model,shoot,clamp,sph,ell,cap,box,cyl,tor,U,inter,sub,mv,rot,mir,infl,shell} from './lib.js'
const HB=[-1.35,1.25,-1.2,1.35,3.75,1.35], FB=[-.6,1.7,.3,.6,2.9,1.15]
const H=2.32 // centre de la tête
const headCore=U(.22,ell(0,H,0,.8,.74,.71),ell(0,H-.24,.1,.66,.48,.6))
const frontZ=(x,y)=>{let z=1.1;for(let i=0;i<40;i++){const d=headCore([x,y,z]);if(d<.001)break;z-=d*.8}return z}

const HAIR={
  short:()=>U(.1,sub(.08,ell(0,H+.13,-.08,.88,.79,.8),ell(0,H-.22,.62,.74,.62,.62)),...[[-.5,.62,.42,.2],[-.22,.7,.5,.23],[.12,.74,.5,.24],[.42,.64,.42,.21],[0,.86,.12,.3],[.34,.8,0,.27],[-.36,.8,0,.27]].map(([x,y,z,r])=>ell(x,H+y-.06,z,r*1.15,r*.8,r))),
  curly:()=>{const L=[];for(let i=0;i<90;i++){const t=(i+.5)/90,ph=Math.acos(1-1.75*t),th=i*2.39996,x=Math.sin(ph)*Math.cos(th),y=Math.cos(ph),z=Math.sin(ph)*Math.sin(th);if(z>.42&&y<.5)continue;L.push(sph(x*.8,H+.12+y*.74,-.08+z*.74,.19+.03*Math.sin(i*7)))}return U(.05,ell(0,H+.14,-.12,.82,.76,.72),...L)},
  long:()=>U(.12,sub(.1,ell(0,H+.12,-.08,.89,.8,.8),ell(0,H-.24,.64,.7,.68,.62)),cap([-.74,H+.05,-.12],[-.84,H-.86,-.08],.26,.17),cap([.74,H+.05,-.12],[.84,H-.86,-.08],.26,.17),ell(0,H-.35,-.5,.72,.72,.34),ell(-.36,H+.56,.46,.4,.2,.24),ell(.34,H+.6,.42,.42,.2,.26)),
  tails:()=>U(.1,sub(.08,ell(0,H+.12,-.08,.88,.79,.79),ell(0,H-.22,.62,.73,.64,.62)),ell(-.3,H+.58,.47,.38,.17,.22),ell(.36,H+.56,.45,.34,.17,.22),cap([-.88,H+.1,-.1],[-1.08,H-.5,0],.25,.12),cap([.88,H+.1,-.1],[1.08,H-.5,0],.25,.12)),
  bun:()=>U(.1,sub(.08,ell(0,H+.12,-.08,.88,.79,.79),ell(0,H-.22,.62,.73,.64,.62)),ell(-.34,H+.57,.46,.4,.17,.22),ell(.36,H+.57,.44,.36,.17,.22),sph(0,H+.98,-.2,.33)),
  undertails:()=>U(.06,HAIR.under(),mir(U(.08,sph(.95,H-.12,-.05,.2),cap([.98,H-.2,-.02],[1.08,H-.72,.06],.2,.1)))),
  underlong:()=>U(.1,HAIR.under(),mir(cap([.72,H-.05,-.14],[.82,H-.88,-.1],.24,.17)),ell(0,H-.35,-.5,.72,.72,.34)),
  undercurly:()=>{const L=[];for(let i=0;i<90;i++){const t=(i+.5)/90,ph=Math.acos(1-1.75*t),th=i*2.39996,x=Math.sin(ph)*Math.cos(th),y=Math.cos(ph),z=Math.sin(ph)*Math.sin(th);if(y>.3||z>.42)continue;L.push(sph(x*.8,H+.12+y*.74,-.08+z*.74,.19+.03*Math.sin(i*7)))}return U(.05,HAIR.under(),...L)},
  under:()=>sub(.08,ell(0,H+.06,-.08,.86,.74,.78),ell(0,H-.18,.62,.73,.66,.62)),
}
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}

export function kid(o){
  const m=new Model(),skin=o.skin||'#f0b48c',blush=o.blush||'#ec7f6c',hair=o.hairColor||'#3b2218'
  // peau
  const lid=mir(inter(.01,ell(.285,H+.02,.575,.215,.25,.17),p=>-(p[1]-(H+(o.girl?.4:o.closed?-9:o.calm?-.12:.17))+.1*(p[0]-.285))))
  const ears=mir(ell(.8,H-.05,-.02,.12,.18,.1))
  m.add(U(.05,U(.09,headCore,ears,ell(0,H-.1,.73,.095,.08,.09)),lid),p=>{const x=Math.abs(p[0]),d=Math.hypot(x-.47,p[1]-(H-.22),(p[2]-.55)*.6);const n=Math.hypot(p[0],p[1]-(H-.1),(p[2]-.8)*.8);return[skin,blush,p[2]>.2?max(.55*(1-smooth(.05,.27,d)),.28*(1-smooth(.03,.15,n))):(x>.78?.3:0)]},'skin',HB,.02)
  function max(a,b){return a>b?a:b}
  m.add(cap([0,1.4,0],[0,1.75,0],.2),skin,'skin',[-.4,1.2,-.4,.4,1.9,.4],.024)
  // yeux
  const ex=.268,ey=H+.012
  const e=(f,c,h=.011,mat='eye')=>m.add(mir(f),c,mat,FB,h,{noOcc:true})
  if(o.closed)m.add(mir(U(.02,...[-3,-2,-1,0,1,2].map(i=>{const q=t=>[.285+t*.055,H-.09+.012*t*t,.585+.17*Math.sqrt(1-(t*.055/.26)**2)-.012*0];return cap(q(i),q(i+1),.018,.018)}))),'#3a2018','hair',FB,.009,{noOcc:true})
  else{
  e(ell(.285,H+.02,.57,.19,.225,.155),'#ffffff')
  e(ell(ex,ey,.66,.125,.15,.082),p=>[o.iris||'#6b3d1e',o.iris2||'#c98444',smooth(.05,-.12,p[1]-ey)])
  e(ell(ex,ey+.005,.685,.075,.095,.072),'#120a08')
  m.add(U(0,sph(ex+.045,ey+.065,.738,.032),sph(-ex+.045,ey+.065,.738,.032),sph(ex-.04,ey-.055,.735,.016),sph(-ex-.04,ey-.055,.735,.016)),'#ffffff','eye',FB,.008,{noOcc:true,m:{emissive:'#ffffff',emissiveIntensity:.6}})}
  // sourcils
  const W1=o.mouth==='sad'||o.mouth==='oh'?.05:0,by=H+.335,bz=(x,y)=>frontZ(x,y)-.005
  if(!o.noBrow)m.add(mir(U(.04,cap([.15,by+.005+W1,bz(.15,by+.005+W1)],[.3,by+.035,bz(.3,by+.035)],.034,.04),cap([.3,by+.035,bz(.3,by+.035)],[.44,by-.03-W1,bz(.44,by-.03-W1)],.04,.024))),hair,'hair',FB,.012,{noOcc:true})
  if(o.girl){const a=[160,140,118,95,72,50,30,14].map(d=>{const t=d*Math.PI/180,x=.285+.178*Math.cos(t),y=H+.02+.212*Math.sin(t);return[x,y,Math.max(.57+.06,frontZ(x,y)+.004)]});const e1=a[6],e2=a[5];m.add(mir(U(.02,...a.slice(1).map((b,i)=>cap(a[i],b,.011+i*.0016,.0126+i*.0016)),cap(e1,[e1[0]+.08,e1[1]+.05,e1[2]-.02],.021,.007),cap(e2,[e2[0]+.07,e2[1]+.075,e2[2]],.019,.006))),'#1d110d','hair',FB,.009,{noOcc:true})}
  // bouche
  const my=H-.3,smile=p=>p[1]-(my+.03+.55*p[0]*p[0]),face=infl(headCore,.012)
  const mouth=inter(.02,inter(.02,ell(0,my+.02,.6,.23,.18,.4),smile),face)
  const arc=(k,y0)=>U(.01,...[-3,-2,-1,0,1,2].map(i=>{const q=t=>{const x=t*.055,y=y0+k*x*x;return[x,y,frontZ(x,y)+.004]};return cap(q(i),q(i+1),.021,.021)}))
  if(o.mouth==='smile')m.add(arc(3,my-.06),'#8a2a2c','soft',FB,.009,{noOcc:true})
  else if(o.mouth==='sad')m.add(arc(-3,my+.02),'#8a2a2c','soft',FB,.009,{noOcc:true})
  else if(o.mouth==='oh')m.add(inter(.02,ell(0,my-.02,.6,.095,.11,.4),face),p=>p[1]<my-.07?'#e8646a':'#7a1f28','soft',FB,.009,{noOcc:true})
  else{m.add(mouth,p=>p[1]<my-.075?['#e8646a','#e8646a',1]:'#7a1f28','soft',FB,.011,{noOcc:true})
  m.add(inter(.012,inter(.01,inter(.01,ell(0,my+.02,.6,.2,.17,.4),smile),infl(headCore,.02)),p=>(my-.035+.4*p[0]*p[0])-p[1]),'#ffffff','eye',FB,.01,{noOcc:true})}
  // cheveux
  if(o.hair)m.add(HAIR[o.hair](),p=>[hair,o.hair2||hair,smooth(H-.2,H+.9,p[1])*.8],'hair',HB,.024)
  if(o.hair==='tails')m.add(mir(tor(.9,H+.12,-.09,.13,.06,'x')),'#ffd02e','gloss',HB,.02)
  // corps
  const top=o.top||'#e5322d',pants=o.pants||'#27457f',shoe=o.shoe||'#fff'
  const torso=inter(.05,U(.12,cap([0,.82,0],[0,1.32,0],.41,.31),ell(0,.86,.05,.42,.3,.38)),p=>.7-p[1])
  const TB=[-.75,.35,-.6,.75,1.8,.75]
  m.add(torso,o.topFn||top,'cloth',TB,.02)
  // bras : gauche sur la hanche ou objet, droite levée
  const A=o.pose||'wave',sl=o.sleeve||top
  const R0=[-.33,1.33,0],L0=[.33,1.33,0]
  const J={wave:[[-.72,1.14,.12],[-1.0,1.58,.26]],thumb:[[-.62,1.0,.16],[-.66,1.22,.56]],salute:[[-.8,1.3,.16],[-.93,1.9,.34]],salute2:[[-.7,1.12,.14],[-.98,1.42,.36]],hip:[[-.76,1.05,-.02],[-.46,.82,.24]]}
  Object.assign(J,{phone:[[-.88,1.2,.2],[-.93,1.93,.42]],nose:[[-.82,1.25,.55],[-.2,2.0,1.02]],nose2:[[-.8,1.3,.6],[-.1,2.14,1.0]],reach:[[-.8,1.05,.35],[-1.2,1.0,.72]],stop:[[-.68,1.12,.35],[-.8,1.5,.95]],hold:[[-.66,.98,.2],[-.34,1.0,.78]],press:[[-.66,1.0,.3],[.12,1.08,.72]],down:[[-.6,.95,.02],[-.62,.6,.12]]});
  const [rE,rH]=J[A],[lE,lH]=(o.poseL?J[o.poseL]:J.hip).map(v=>[-v[0],v[1],v[2]])
  const AB=[-1.4,.5,-.5,1.4,2.3,1]
  const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  m.add(U(.05,cap(R0,rE,.15,.135),cap(rE,lerp(rE,rH,.62),.135,.14),cap(L0,lE,.15,.135),cap(lE,lerp(lE,lH,.62),.135,.14)),sl,'cloth',AB,.022)
  const hand=(E,h,s,open)=>{const d=[h[0]-E[0],h[1]-E[1],h[2]-E[2]],l=Math.hypot(...d),u=d.map(v=>v/l);const f=[cap(lerp(E,h,.5),h,.085,.09),ell(...h,.135,.135,.11)]
    if(open){const G=[cap(lerp(E,h,.5),h,.085,.09),ell(h[0],h[1],h[2],.135,.14,.09)];for(const a of [-.62,-.22,.18,.56])G.push(cap([h[0]+Math.sin(a)*.09,h[1]+.05,h[2]],[h[0]+Math.sin(a)*.31,h[1]+Math.cos(a)*(a<-.5?.27:.31),h[2]+.02],.05,.044));G.push(cap([h[0]+s*.05,h[1]-.02,h[2]],[h[0]+s*.24,h[1]+.07,h[2]+.05],.055,.045));return U(.025,...G)}
    else if(A==='thumb'&&s>0){f.push(ell(h[0],h[1],h[2]+.02,.145,.13,.14),cap([h[0],h[1]+.05,h[2]],[h[0]+.0,h[1]+.27,h[2]-.02],.06,.055))}
    else f.push(cap(h,[h[0]+s*.1,h[1]+.12,h[2]+.03],.06,.05));return U(.045,...f)}
  m.add(U(.02,hand(rE,rH,1,A==='wave'||A==='stop'),hand(lE,lH,-1,false)),o.glove||skin,o.glove?'soft':'skin',AB,.018)
  // jambes
  const LB=[-.75,-.05,-.55,.75,1.0,.75]
  m.add(U(.07,mir(cap([.2,.72,0],[.215,.28,.02],.2,.175)),ell(0,.74,.02,.41,.2,.36)),pants,'cloth',LB,.022)
  m.add(mir(U(.06,ell(.225,.13,.12,.19,.15,.3),cap([.22,.16,0],[.22,.3,0],.17,.18))),shoe,'soft',LB,.02)
  m.add(mir(inter(.02,ell(.225,.1,.12,.215,.15,.325),p=>p[1]-.075)),o.sole||'#e5322d','soft',LB,.02)
  if(o.belt!==0)m.add(inter(.02,infl(torso,.03),p=>Math.abs(p[1]-.8)-.06),o.belt||'#3a2a22','soft',TB,.018)
  // cape
  if(o.cape!==0){const cc=o.cape||'#c81e28',n=60,k=40,P=[],Ix=[];for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){const v=j/k,u=i/n*2-1,w=.36+.78*Math.pow(v,.8),a=u*(1.5-.45*v);P.push(Math.sin(a)*w,1.55-v*1.28+.05*Math.cos(u*9)*v,-Math.cos(a)*(.3+.42*v)-.05+Math.sin(u*11+1)*.075*v)}
    for(let j=0;j<k;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;Ix.push(a,c,b,b,c,d)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(Ix);g.computeVertexNormals();const q=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({color:cc,side:2,roughness:.6,sheen:.6,sheenRoughness:.4,sheenColor:'#ff8a8a'}));q.castShadow=q.receiveShadow=true;m.extra.push(q)
    m.add(U(.06,tor(0,1.56,.02,.3,.085,'y',.95),mir(ell(.25,1.5,-.02,.2,.1,.24)),ell(0,1.5,.34,.1,.085,.08),cap([0,1.5,.36],[-.11,1.26,.42],.055,.075),cap([0,1.5,.36],[.12,1.29,.41],.055,.07)),cc,'cloth',[-.7,1,-.6,.7,1.85,.75],.018)}
  if(o.kit)o.kit(m,{H,headCore,torso,infl,rH,lH,TB,HB})
  return m.build()
}
const heart=(x,y,z,s)=>p=>{let X=Math.abs((p[0]-x)/s),Y=(p[1]-y)/s+.0,Z=(p[2]-z)/s;const d=X+Y>1?Math.hypot(X-.25,Y-.75)-Math.SQRT2/4:Math.min(Math.hypot(X,Y-1),Math.hypot(X-.5*Math.max(X+Y,0),Y-.5*Math.max(X+Y,0)))*Math.sign(X-Y);return Math.max(d,Math.abs(Z)-.35)*s*.8}
const decal=(m,torso,f,c,t=.035)=>m.add(inter(.012,infl(torso,t),f),c,'gloss',[-.6,.6,0,.6,1.6,.7],.011)

const star=(x,y,z,R,t=.4,k=.45)=>p=>{const X=p[0]-x,Y=p[1]-y;let a=Math.atan2(X,Y);const s=Math.PI/5;a=Math.abs(((a+s)%(2*s)+2*s)%(2*s)-s);const r=Math.hypot(X,Y),px=r*Math.sin(a),py=r*Math.cos(a);const ax=0,ay=R,bx=Math.sin(s)*R*k,by=Math.cos(s)*R*k;const n=[by-ay,ax-bx],l=Math.hypot(...n);const d=-((px-ax)*n[0]+(py-ay)*n[1])/l;return Math.max(d,Math.abs(p[2]-z)-R*t)*.9}
const BODY=[-.75,.3,-.7,.75,1.9,.8]
const upper=(f,y,k=.02)=>inter(k,f,p=>y-p[1])
const tilt=(f,a=-.12)=>rot(f,'x',a,[0,H,0])
const vest=(m,c,col)=>m.add(sub(.03,infl(U(.1,c.torso,cap([0,.72,0],[0,1.25,0],.4,.33)),.05),box(0,1,.6,.05,1,.6,.01)),col,'cloth',BODY,.018)
const band=(y,w,a,b)=>p=>Math.abs(p[1]-y)<w?a:b
const bands=(m,f,c,ys,w=.05,B=BODY)=>m.add(inter(.012,infl(f,.012),p=>Math.min(...ys.map(y=>Math.abs(p[1]-y)))-w),c,'cloth',B,.014)
const FACES={
 'face-boy':{hair:'short',hairColor:'#2b1810',hair2:'#5b3420',skin:'#d99466',top:'#1f8fe0',cape:0},
 'face-girl':{girl:1,hair:'tails',hairColor:'#4a2413',hair2:'#8a4a26',skin:'#e8a273',top:'#ff4f9a',cape:0},
 'face-calm':{hair:'curly',hairColor:'#3a1d10',hair2:'#7a4026',skin:'#c98456',top:'#19b5a5',cape:0},
 'face-mom':{girl:1,hair:'long',hairColor:'#3a1d10',hair2:'#7a4026',skin:'#e8a273',top:'#8a56e8',cape:0},
 'face-man':{hair:'curly',hairColor:'#2b1810',hair2:'#4a2a1a',skin:'#d99466',top:'#2f9e54',cape:0,kit:m=>m.add(mir(cap([.05,H-.2,.80],[.3,H-.25,.68],.065,.03)),'#2b1810','hair',FB,.012)},
 'face-teacher':{girl:1,hair:'bun',hairColor:'#5a2f16',hair2:'#8a4a26',skin:'#f0b184',top:'#ff7a1a',cape:0,kit:m=>m.add(U(.02,mir(tor(.285,H+.02,.76,.235,.026,'z')),cap([-.06,H+.06,.8],[.06,H+.06,.8],.024),mir(cap([.52,H+.05,.75],[.8,H+.05,.1],.022))),'#8a2f5a','gloss',HB,.014)},
}
const reflect=base=>p=>(Math.abs(p[1]-.95)<.05||Math.abs(p[1]-1.2)<.05)?'#fff3a0':base
const dome=(m,c,{y=.42,brim=1.1,brimZ=1.12,r=.95,back=0}={})=>{m.add(tilt(upper(ell(0,H+.2,-.06,r,.85,r*.97),H+y,.03)),c,'gloss',HB,.02);if(brim)m.add(tilt(U(.03,ell(0,H+y,back,brim,.1,brimZ))),c,'gloss',HB.map((v,i)=>v*(i===1||i===4?1:1.1)),.02)}
const heldRing=(x,y,z)=>p=>Math.floor((Math.atan2(p[1]-y,p[0]-x)/Math.PI*4+8.5))%2?'#ffffff':'#ee3b33'
const goggles=(m,y,z,rim,glass)=>{m.add(tilt(U(.04,mir(tor(.3,H+y,z,.2,.055,'z')),cap([-.08,H+y,z],[.08,H+y,z],.05))),rim,'gloss',HB,.016);m.add(tilt(mir(ell(.3,H+y,z-.01,.18,.18,.05))),glass,'eye',HB,.016)}
const strap=(m,y,c,r=.9)=>m.add(tilt(inter(.02,infl(ell(0,H+.12,-.08,r,.8,r*.93),0),p=>Math.abs(p[1]-H-y)-.055)),c,'soft',HB,.018)
export const P={
 'hero-girl':{girl:1,hair:'curly',hairColor:'#4a2413',hair2:'#8a4a26',skin:'#e8a273',top:'#ee352e',sleeve:'#ffffff',pants:'#2b4f9c',shoe:'#ffffff',pose:'wave',cape:'#f0303a',kit:(m,c)=>decal(m,c.torso,heart(0,.9,.4,.22),'#ffffff')},
 'hero-boy':{hair:'short',hairColor:'#2b1810',hair2:'#5b3420',skin:'#d99466',top:'#1f8fe0',sleeve:'#1f8fe0',pants:'#27365f',shoe:'#ee352e',sole:'#ffffff',pose:'salute',cape:'#f0303a',kit:(m,c)=>decal(m,c.torso,star(0,1.02,.4,.2),'#ffd02e')},
 'doctor':{girl:1,hair:'bun',hairColor:'#24140e',hair2:'#56301d',skin:'#f0b184',top:'#19b5a5',sleeve:'#ffffff',pants:'#19b5a5',shoe:'#ffffff',sole:'#19b5a5',belt:0,cape:0,pose:'wave',iris:'#3a6b2a',iris2:'#8fc251',kit:(m,c)=>{vest(m,c,'#ffffff');m.add(U(.04,cap([-.27,1.5,.16],[-.17,1.15,.44],.032),cap([.27,1.5,.16],[.17,1.15,.44],.032),cap([-.17,1.15,.44],[0,1.02,.5],.032),cap([.17,1.15,.44],[0,1.02,.5],.032),tor(0,1.52,.0,.29,.035)),'#26324d','gloss',BODY,.013);m.add(cyl(0,.93,.52,.1,.035,.02,'z'),'#d5dde6','metal',BODY,.012)}},
 'firefighter':{hair:'under',hairColor:'#2b1810',skin:'#c98456',top:'#2c3345',sleeve:'#2c3345',pants:'#2c3345',shoe:'#f2b01e',sole:'#22262f',pose:'salute',cape:'#e02b2b',glove:'#f2b01e',kit:(m,c)=>{bands(m,c.torso,'#ffe14a',[.95,1.2]);dome(m,'#e8262b',{brim:1.08,brimZ:1.2,back:-.06});m.add(tilt(inter(.03,ell(0,H+.2,-.06,.99,.93,.99),p=>Math.max(Math.abs(p[0])-.07,H+.45-p[1]))),'#e8262b','gloss',HB,.02);m.add(tilt(rot(star(0,H+.68,.84,.24,.3,.6),'x',-.35,[0,H+.68,.84])),'#ffcf33','gloss',HB,.014)}},
 'paramedic':{girl:1,hair:'undertails',hairColor:'#7a3a17',hair2:'#b9652c',skin:'#f3bb93',top:'#ff7a1a',sleeve:'#ff7a1a',pants:'#23345e',shoe:'#23345e',sole:'#ffffff',cape:'#1f56b8',pose:'wave',poseL:'hip',iris:'#1f5fa8',iris2:'#69b7f0',kit:(m,c)=>{bands(m,c.torso,'#fff3a0',[.95,1.2]);m.add(tilt(upper(ell(0,H+.18,-.07,.93,.84,.87),H+.5,.05)),'#1f56b8','cloth',HB,.02);m.add(tilt(ell(0,H+.5,.62,.5,.05,.42)),'#173f8a','gloss',HB,.018);m.add(tilt(rot(heart(0,H+.6,.76,.17),'x',-.35,[0,H+.7,.76])),'#ffffff','gloss',HB,.012);kitbox(m,.78,.52,.32)}},
 'explorer':{hair:'under',hairColor:'#5a2f16',skin:'#e6a273',top:'#b7a262',sleeve:'#b7a262',pants:'#6d5a35',shoe:'#7a4522',sole:'#3a2415',belt:'#5b3418',cape:'#2f9e54',pose:'wave',iris:'#2f7a3c',iris2:'#8fd06a',kit:m=>{dome(m,'#d9bd7c',{brim:1.24,brimZ:1.24,r:.9});m.add(tilt(inter(.02,ell(0,H+.2,-.06,.925,.86,.9),p=>Math.abs(p[1]-H-.52)-.06)),'#7a4522','soft',HB,.018)}},
 'cyclist':{girl:1,hair:'underlong',hairColor:'#1d1210',hair2:'#4a2a20',skin:'#c47f52',top:'#ff4f9a',sleeve:'#ff4f9a',pants:'#3b3f6b',shoe:'#ffffff',sole:'#ff4f9a',cape:'#7b3ff2',pose:'wave',kit:(m,c)=>{bands(m,c.torso,'#ffffff',[1.03],.07);const d=ell(0,H+.22,-.1,.96,.86,1.02);let f=upper(d,H+.44,.05);for(const x of [-.5,0,.5])f=sub(.03,f,rot(box(x,H+1.0,.35,.075,.2,.5,.06),'x',.45,[0,H+.7,.3]));m.add(tilt(f),'#7b3ff2','gloss',HB,.02);m.add(mir(ell(.215,.5,.17,.13,.14,.08)),'#7b3ff2','gloss',[-.75,0,-.55,.75,1,.75],.018)}},
 'builder':{hair:'under',hairColor:'#8a4a1e',skin:'#f3bb93',top:'#2f7fd6',sleeve:'#2f7fd6',pants:'#2b4470',shoe:'#b9772f',sole:'#4a2d15',cape:'#e02b2b',pose:'wave',iris:'#1f5fa8',iris2:'#69b7f0',kit:(m,c)=>{dome(m,'#ffc61a',{brim:0});m.add(tilt(ell(0,H+.43,.2,.98,.065,1.12)),'#ffc61a','gloss',HB,.02);m.add(tilt(inter(.03,ell(0,H+.2,-.06,.99,.92,.99),p=>Math.max(Math.min(Math.abs(p[0])-.06,Math.abs(Math.abs(p[0])-.3)-.045),H+.47-p[1]))),'#ffc61a','gloss',HB,.02);vest(m,c,'#ff7a1a');bands(m,sub(.03,infl(U(.1,c.torso,cap([0,.72,0],[0,1.25,0],.4,.33)),.05),box(0,1,.6,.05,1,.6,.01)),'#fff3a0',[.92,1.17])}},
 'scientist':{hair:'curly',hairColor:'#a9481c',hair2:'#e58a3c',skin:'#f5c3a0',top:'#8a56e8',sleeve:'#ffffff',pants:'#3a4668',shoe:'#8a56e8',sole:'#ffffff',belt:0,cape:0,pose:'salute2',iris:'#2f7a3c',iris2:'#8fd06a',kit:(m,c)=>{vest(m,c,'#ffffff');m.add(U(.02,mir(tor(.285,H+.02,.76,.235,.028,'z')),cap([-.06,H+.06,.8],[.06,H+.06,.8],.026),mir(cap([.52,H+.05,.75],[.8,H+.05,.1],.024))),'#26324d','gloss',HB,.014);const [x,y,z]=c.rH;const fl=U(.05,cap([x,y+.62,z+.1],[x,y+.32,z+.1],.075),ell(x,y+.24,z+.1,.21,.17,.2));m.add(inter(.02,infl(fl,-.03),p=>p[1]-y-.32),'#39d67a','gloss',[x-.3,y-.1,z-.3,x+.3,y+.9,z+.5],.014);m.add(fl,'#dff4ff','glass',[x-.3,y-.1,z-.3,x+.3,y+.9,z+.5],.014);m.add(tor(x,y+.68,z+.1,.08,.025),'#ffffff','gloss',[x-.3,y+.5,z-.3,x+.3,y+.9,z+.5],.012)}},
 'lifeguard':{hair:'short',hairColor:'#c98a2e',hair2:'#f3cf6e',skin:'#dc9a6a',top:'#ffd02e',sleeve:'#ffd02e',pants:'#ee352e',shoe:'#19a9c9',sole:'#ffffff',belt:0,cape:0,pose:'wave',iris:'#12808f',iris2:'#5fe0e0',kit:(m,c)=>{const [x,y,z]=[.88,.62,.3];const RB=[.3,.05,-.1,1.4,1.2,.7],rg=tor(x,y,z,.34,.125,'z');m.add(rg,'#ffffff','gloss',RB,.018);m.add(inter(.01,infl(rg,.012),p=>Math.min(Math.abs(p[0]-x),Math.abs(p[1]-y))-.1),'#ee352e','gloss',RB,.016);strap(m,.5,'#16384f',.95);goggles(m,.52,.86,'#ee352e','#7fe3ff')}},
 'pilot':{girl:1,hair:'under',hairColor:'#2b1810',skin:'#e8a273',top:'#8a5a34',sleeve:'#8a5a34',pants:'#3c4a63',shoe:'#5b3418',sole:'#2b1810',cape:'#ffffff',pose:'salute',kit:m=>{m.add(U(.06,sub(.06,ell(0,H+.1,-.08,.92,.84,.84),ell(0,H-.24,.66,.66,.72,.66)),mir(ell(.85,H-.1,.02,.12,.2,.2)),mir(cap([.8,H-.3,.06],[.6,H-.62,.2],.08,.06))),'#7a4522','cloth',HB,.02);strap(m,.5,'#3a2415',.935);goggles(m,.54,.77,'#ffc61a','#9adfff')}},
 'astronaut':{hair:'under',hairColor:'#2b1810',skin:'#8d5535',blush:'#c4513f',top:'#f4f7fb',sleeve:'#f4f7fb',pants:'#f4f7fb',shoe:'#c9d3e2',sole:'#ff7a1a',belt:'#ff7a1a',cape:0,glove:'#ff7a1a',pose:'wave',noHat:1,kit:(m,c)=>{const B=[-1.3,1.2,-1.35,1.3,3.6,1.35];const hole=ell(0,H-.0,.95,.82,.72,.8);m.add(sub(.05,shell(ell(0,H+.04,-.02,1.08,1.03,1.05),.05),hole),'#ffffff','gloss',B,.024);m.add(inter(.02,infl(hole,.05),inter(.02,p=>-hole(p),shell(ell(0,H+.04,-.02,1.09,1.04,1.06),.07))),'#ff7a1a','gloss',B,.018);m.add(tor(0,1.5,0,.42,.09),'#c9d3e2','gloss',B,.02);m.add(mir(cyl(1.08,H,-.02,.2,.09,.04,'x')),'#ff7a1a','gloss',B,.02);m.add(box(0,1.05,-.42,.42,.42,.2,.12),'#c9d3e2','gloss',BODY,.022);const cb=[-.35,.85,.2,.35,1.35,.7];m.add(box(0,1.1,.4,.2,.12,.06,.03),'#2f7fd6','gloss',cb,.012);m.add(U(0,sph(-.1,1.12,.47,.035),sph(.1,1.12,.47,.035)),'#ffd02e','eye',cb,.009);m.add(sph(0,1.12,.47,.035),'#ee352e','eye',cb,.009)}},
 'champion':{girl:1,hair:'long',hairColor:'#5a1f14',hair2:'#c4532a',skin:'#e8a273',top:'#ffc21f',sleeve:'#ee352e',pants:'#ee352e',shoe:'#ffc21f',sole:'#c98a00',belt:'#ffffff',cape:'#ffc21f',glove:'#ffc21f',pose:'salute',iris:'#6b2fa8',iris2:'#c98af5',noBrow:1,kit:(m,c)=>{m.add(sub(.012,inter(.03,infl(c.headCore,.03),p=>Math.abs(p[1]-H-.05-.05*Math.abs(p[0]))-.27+.1*Math.max(0,.2-Math.abs(p[0]))),mir(ell(.285,H+.02,.6,.235,.26,.5))),'#ee352e','gloss',[-1,1.8,-.1,1,2.9,1.1],.013);decal(m,c.torso,star(0,1.0,.4,.23),'#ee352e');const cr=p=>{const a=Math.atan2(p[0],p[2]+.05),h=.17+.15*Math.abs(((a/Math.PI*4)%1+1)%1-.5)*2;return Math.max(Math.abs(Math.hypot(p[0],p[2]+.05)-.5-.12*(p[1]-H-.75))-.035,Math.abs(p[1]-H-.8)-h)*.6};m.add(tilt(infl(cr,.012),-.06),'#ffcf33','metal',[-.8,H+.4,-.8,.8,3.75,.8],.014,{m:{metalness:.55,roughness:.22}})}},
}
function kitbox(m,x,y,z){const B=[x-.45,y-.4,z-.35,x+.45,y+.5,z+.35];m.add(box(x,y,z,.33,.23,.15,.07),'#ffffff','gloss',B,.016);m.add(inter(.01,box(x,y,z,.34,.24,.16,.075),p=>Math.abs(p[1]-y-.05)-.02),'#ee352e','gloss',B,.013);m.add(U(.03,cap([x-.12,y+.2,z],[x-.12,y+.3,z],.03),cap([x+.12,y+.2,z],[x+.12,y+.3,z],.03),cap([x-.12,y+.3,z],[x+.12,y+.3,z],.03)),'#ee352e','gloss',B,.012);m.add(heart(x,y-.16,z+.15,.12),'#ee352e','gloss',B,.01)}
export {star,heart}
export {FACES}
// Variantes pour les accessoires : « hat » = sans chapeau et cheveux aplatis, « eyes » = sans les lunettes du personnage.
const FLAT={short:'under',curly:'undercurly',long:'underlong',tails:'undertails',bun:'under'}
export const variant=(id,{hat,eyes}={})=>{const o=P[id];return{...o,hair:hat?FLAT[o.hair]||o.hair:o.hair,kit:o.kit&&((m,c)=>{
  const onHead=B=>B&&B[4]>=3.4,skip=B=>onHead(B)&&(id==='scientist'?eyes:hat)
  o.kit({add:(f,col,mat,B,...r)=>skip(B)?m:m.add(f,col,mat,B,...r),extra:m.extra},c)})}}
export {headCore,tilt,upper,H,HB}
export const shootKid=(id,o={})=>shoot(kid(o.hat||o.eyes?variant(id,o):P[id]),o)
export const shootFace=(id,o={})=>shoot(kid(FACES[id]||P[id]),{w:256,h:256,look:[0,2.32,0],dist:7.6,yaw:-.12,...o})
