// Jalur: lambung berukir, delapan belas pendayung, tukang timbo, dan penari di haluan.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Crew} from './people.js';
import {A} from './alam.js';
import {lukis,hias} from './ukiran.js';
import {place,heading,wy,wave,rough,rate,clamp,mix,sst,damp,sin,cos,abs,PI,max,min,rng} from './river.js';
import {HL} from './game.js';
export {HL};export const PROW=-8.35; // tempat penari
const V=(x,y,z)=>new THREE.Vector3(x,y,z),lathe=(pts,n=12)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),n);
const beam=t=>.02+.78*(1-Math.pow(abs(t),3.4)),rim=t=>.44+(t<0?.62*Math.pow(-t,5):1.15*Math.pow(t,6)),keel=t=>-.30+.72*Math.pow(abs(t),6);
function hull(){const N=48,out=[],uv=[],ix=[],iuv=[],inn=[],iix=[];
  for(const sd of[-1,1]){const b0=out.length/3;for(let i=0;i<=N;i++){const t=i/N*2-1,z=t*HL,b=beam(t),r=rim(t),k=keel(t);for(let j=0;j<=6;j++){const a=j/6,x=b*Math.pow(sin(a*PI/2),.62),y=mix(k,r,1-Math.pow(1-a,1.0)*1)*1;out.push(sd*x,mix(k,r,Math.pow(a,1.35)),z);uv.push(sd>0?1-i/N:i/N,Math.pow(a,1.35));if(i&&j){const q=b0+i*7+j,p=q-7;sd>0?ix.push(p-1,p,q,p-1,q,q-1):ix.push(p-1,q,p,p-1,q-1,q)}}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(out,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  for(let i=0;i<=N;i++){const t=i/N*2-1,b=max(.004,beam(t)-.06),r=rim(t),f=max(.11,keel(t)+.12);[[-b,r],[-b*.8,f],[b*.8,f],[b,r]].forEach(([x,y],q)=>{inn.push(x,y,t*HL);iuv.push([0,.32,.95,1.27][q],t*HL*.42)});if(i)for(let j=1;j<4;j++){const q=i*4+j,p=q-4;iix.push(p-1,p,q,p-1,q,q-1)}}
  const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(inn,3));h.setAttribute('uv',new THREE.Float32BufferAttribute(iuv,2));h.setIndex(iix);h.computeVertexNormals();
  const rail=[-1,1].map(sd=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({length:25},(_,i)=>{const t=i/24*2-1;return V(sd*(beam(t)-.03),rim(t)+.01,t*HL)})),60,.045,6));
  return{g,h,rail:mergeGeometries(rail)}}
// tanduk ukir di buritan dan haluan
function horn(sc,flip){const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(.5,.1,.9,.6,.8,1.25);s.bezierCurveTo(.75,1.65,.35,1.75,.25,1.42);s.bezierCurveTo(.2,1.2,.45,1.12,.5,1.3);s.bezierCurveTo(.58,.9,.3,.5,-.25,.35);s.lineTo(0,0);const g=new THREE.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:28});g.translate(0,0,-.035);g.rotateY(flip?PI/2:-PI/2);g.scale(1,sc,sc);return g}

const PADDLE=mergeGeometries([new THREE.CylinderGeometry(.0155,.0155,1.25,10).translate(0,.625,0),new THREE.CylinderGeometry(.021,.021,.15,8).rotateZ(PI/2).translate(0,0,0),lathe([[.0155,1.15],[.085,1.30],[.100,1.52],[.070,1.74],[.001,1.82]],12).scale(1,1,.22)]);
const SKIN=[[.74,.60,.50],[.58,.45,.36],[.86,.74,.64],[.66,.53,.43],[.50,.38,.30]];
export class Boat{
  constructor(scene,i,team,low=false){this.i=i;this.low=low;const G=this.g=new THREE.Group();scene.add(G);const S=this.shell=new THREE.Group(),P=this.pod=new THREE.Group();G.add(S,P); // pod: orangnya, supaya bisa terpisah dari lambung saat terbalik
    const h=hull(),std=(o)=>new THREE.MeshStandardMaterial(o);
    const add=(g,m)=>{const q=new THREE.Mesh(g,m);q.castShadow=q.receiveShadow=true;S.add(q);return q};
    this.hullMat=std({roughness:.34,metalness:0,side:THREE.DoubleSide});add(h.g,this.hullMat);add(h.h,std({map:A.papanC,normalMap:A.papanN,color:0xd8a878,roughness:.72,side:THREE.DoubleSide}));
    const gold=this.gold=std({roughness:.35,metalness:.35});add(h.rail,gold);
    const a=add(horn(.62),gold);a.position.set(0,1.50,HL-.32);const b=this.tanduk=add(horn(.55,true),gold);b.position.set(0,1.0,-HL+.2);
    const deck=add((()=>{const g=new THREE.BoxGeometry(1,.06,1.5),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)*(p.getZ(i)<0?.26:.80));return g})(),std({map:A.dekC,color:0xe0b080,roughness:.6}));deck.position.set(0,.66,PROW+.10);
    const bench=new THREE.BoxGeometry(1.3,.05,.22),bm=std({map:A.dekC,color:0xe6bc90,roughness:.65});for(let r=0;r<9;r++){const m=add(bench,bm);m.position.set(0,.33,this.z(r)+.02);m.scale.x=min(1,(beam(this.z(r)/HL)-.07)*1.92/1.3)}
    this.crew=Crew.get(i,P,PADDLE);
    this.sash=new THREE.Mesh(new THREE.PlaneGeometry(1,1,1,9),std({roughness:.6,side:THREE.DoubleSide}));this.sash.castShadow=true;P.add(this.sash);this.sash.frustumCulled=false;
    this.dandan(team);
    this.reset(0,0)}
  z(r){return -5.9+r*1.42+(r>4?.75:0)}
  // warna, ukiran, kostum, dan hiasan. Boleh dipanggil lagi kapan saja; orangnya tetap orang yang sama
  dandan(team){this.team=team;const c=team.c,crew=this.crew,i=this.i,r=rng(9+i*7),mul=(c,q)=>new THREE.Color(c).multiplyScalar(q),ikat=c.ikat||c.gold,ikat2=c.ikat2||c.light,kain=c.kain||c.gold;
    this.map?.dispose();this.map=this.hullMat.map=lukis(c,team.ukir,team.name,this.low?1:2);this.hullMat.needsUpdate=true;this.gold.color.set(c.gold);this.sash.material.color.set(kain);
    if(this.hias){this.hias.g.removeFromParent();this.hias.g.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})}this.hias=team.hias?hias(team.hias,c,HL,this.low):null;if(this.hias){this.shell.add(this.hias.g);this.hias.gerak?.(0,0)}this.tanduk.visible=!this.hias?.tanpa;
    this.seed=[];
    for(let k=0;k<18;k++){this.seed.push(r());const q=r(),h=r(),w=r();crew.look(k,{skin:SKIN[r()*5|0],shirt:mul(k%4===0?c.shirt2:c.shirt,.85+.3*q),pants:q<.7?[.035,.035,.045]:[.10,.09,.09],hair:h<.12?[3.2,3,2.9]:[1,1,1],band:q>.86?null:q>.7?ikat2:ikat,size:.95+.10*h,wide:.94+.16*w,beard:[0,1,0,3,2,0,1,3,4,0][(r()*10)|0],face:Array.from({length:6},()=>clamp((r()+r()-1)*2.4,-1.8,1.8)),paddle:k%2?'#c98f42':c.light})}
    crew.look(18,{skin:SKIN[2],shirt:c.dance,pants:c.dance,band:c.tan,kain,glass:c.glass===null?null:[1,1,1],size:1,wide:1,face:[.2,-.4,-.5,.5,.2,.2]});
    crew.look(19,{skin:SKIN[1],shirt:mul(ikat2,.9),pants:[.05,.045,.05],band:ikat,kain:c.shirt,glass:null,size:1.12,wide:1.08,beard:2,face:[.8,.7,.4,.3,0,-.4]})}
  // perahu bayangan: tembus pandang kebiruan, tanpa bayangan dan tanpa jejak air. k: seberapa kelihatan, 0..1
  hantu(on){if(on===!!this.gaib)return;this.gaib=on;const L=new Set(this.crew.bahan());this.crew.bayangan(!on);for(const g of[this.shell,this.pod])g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!this.crew.g.children.includes(o)){o.castShadow=!on;L.add(o.material)}});this.mh=[...L].filter(m=>m.isMeshStandardMaterial);for(const m of this.mh){m.alphaHash=on;m.opacity=1;m.emissive.set(on?0x4fb8ff:0);m.emissiveIntensity=on?.9:1;m.needsUpdate=true}}
  pudar(k){if(this.gaib)for(const m of this.mh)m.opacity=k}
  // air yang menggenang di dalam lambung, 0..1, dan timbo yang membuangnya. Dibuat saat pertama dipakai
  genangan(k){if(!this.genang){if(!(k>0))return;const p=[],ix=[],N=54,K=6;for(let i=0;i<=N;i++){const t=(i/N*2-1)*.93,b=(beam(t)-.05)*.93;for(let j=0;j<=K;j++){p.push(b*(j/K*2-1),0,t*HL);if(i&&j){const q=i*(K+1)+j;ix.push(q-K-2,q-1,q,q-K-2,q,q-K-1)}}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();this.genang=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x3f5a48,roughness:.09,transparent:true,opacity:.80,side:THREE.DoubleSide}));this.genang.receiveShadow=true;this.shell.add(this.genang);
      this.ember=new THREE.Mesh(new THREE.CylinderGeometry(.17,.12,.22,14,1,true),new THREE.MeshStandardMaterial({color:0x8a5a2c,roughness:.7,side:THREE.DoubleSide}));this.ember.castShadow=true;this.ember.visible=false;this.pod.add(this.ember)}this.isi=k}
  menimba(){this.sisi=-(this.sisi||1);this.timba=.44;this.pegangEmber=1.4}
  detach(){if(this.gaib)this.hantu(false);this.crew.detach()}
  reset(s,u){Object.assign(this,{s,u,v:0,gs:0,psi:0,ch:0,phi:0,flipT:0,flipD:1,boost:0,y:null,vy:0,pitch:0,pv:0,air:0,land:0,sw:0,sink:0,roll:0,rv:0,stroke:9,power:0,dance:0,wob:0,fall:0,bob:0,hitT:0,mood:'',shock:0,rest:1,yay:0,sad:0,prevBow:s+HL,timba:0,pegangEmber:0,isi:0,angkat:0,seru:0})}
  paddleAt(k){ // ujung dayung di dunia, untuk percikan
    const r=k>>1,x=k&1?1:-1;return this.shell.localToWorld(V(x*1.22,-.1,this.z(r)-.75))}
  world(x,y,z){return this.g.localToWorld(V(x,y,z))}
  // tinggi air di sekitar perahu, dan gaya apungnya
  float(wt,dt){const{s,u,ch}=this,k=rate(s,ch),a=rough(s,ch)*.85,H=o=>wy(s+o*k,ch)+wave(s+o*k,u,wt,a),f=H(6.6),m=H(0),b=H(-6.6),ty=(f+1.5*m+b)/3.5,tp=Math.atan2(f-b,13.2);this.wl=m;
    if(this.y===null||abs(ty-this.y)>9){this.y=ty;this.vy=this.pv=0;this.pitch=tp;this.pt=ty;this.air=0;return}
    const tv=clamp((ty-this.pt)/max(dt,.001),-14,14);this.pt=ty;for(let i=0;i<3;i++){const h=dt/3,over=this.y-ty,fly=sst(.16,.42,over);this.vy+=((-over*95-(this.vy-tv)*13)*(1-fly)-12.5*fly)*h;this.y+=this.vy*h;const pt=mix(tp,clamp(this.vy*.035,-.26,.16),fly);this.pv+=((pt-this.pitch)*mix(60,16,fly)-this.pv*mix(11,5,fly))*h;this.pitch+=this.pv*h}
    const over=this.y-ty;if(over>.42)this.air+=dt;else if(over<.10){if(this.air>.10)this.land=clamp(.35+this.air*1.6+max(0,tv-this.vy)*.05,.35,1.5);this.air=0}this.vt=tv}
  // beat: hitungan irama berjalan, wt: waktu gelombang. dipanggil tiap gambar
  update(T,dt,beat,wt=T){const{g,crew}=this;this.hias?.gerak?.(T,this.v);this.float(wt,dt);place(this.s,this.u,this.y+this.angkat,g.position,this.ch);g.rotation.set(0,-(heading(this.s,this.ch)+this.psi),0);
    const sp=min(1.4,this.v/20),st=this.stroke,pull=sst(0,.24,st),rec=sst(.22,.50,st),ph=st>1.2?1:pull-rec; // 0 meraih ke depan, 1 selesai menarik
    this.bob=.035*sin(T*1.7+this.i)+.02*sin(T*2.9);
    // terbalik: lambung berguling, semua tercebur dan berenang di sampingnya, lalu perahu ditegakkan lagi
    const ft=this.flipT>0?3.4-this.flipT:0,D=this.flipD||1,fr=ft?D*(mix(min(1,abs(this.phi)+.55),PI,sst(0,.75,ft))+PI*sst(2.15,3.0,ft)):0,sw=this.sw=ft?sst(.26,.62,ft)*(1-sst(2.75,3.35,ft)):0;
    this.sink=damp(this.sink,ft?-.17*sst(.2,.8,ft)*(1-sst(2.3,3,ft)):0,14,dt);const rl=ft?fr:this.roll+this.phi;
    this.shell.position.y=this.pod.position.y=.02+this.bob+sp*.05-this.sink;this.shell.rotation.set(this.pitch+.012*sin(T*1.3)+.010*sp+.016*(pull-rec)*(this.boost>0?1.8:1),0,rl,'YXZ');
    this.pod.position.y+=this.sink*sw;this.pod.rotation.set(this.shell.rotation.x*(1-sw),0,ft?ft<1.5?mix(fr,0,sst(.22,.58,ft)):mix(0,fr-D*2*PI,sst(2.6,3.2,ft)):rl,'YXZ');
    if(this.genang){const G=this.genang,k=this.isiK=damp(this.isiK||0,this.isi,5,dt);G.visible=k>.03&&!ft;G.position.y=.13+.30*k+.012*sin(T*5.1);G.rotation.set(-this.shell.rotation.x*.8,0,-this.shell.rotation.z*.75+.02*sin(T*3.3),'YXZ');if(G.visible&&this.i===0){const P=G.geometry.attributes.position,g=.010+.022*min(1,this.v/20);for(let q=0;q<P.count;q++){const x=P.getX(q),z=P.getZ(q);P.setY(q,g*(sin(z*3.1+T*6.3+x*2)+.7*sin(z*5.3-T*8.1-x*5)+.5*sin(x*9+T*5+z)))}P.needsUpdate=true;G.geometry.computeVertexNormals()}}this.timba=max(0,this.timba-dt);this.pegangEmber=max(0,this.pegangEmber-dt);
    const idle=st>1.2,win=this.mood==='win',lose=this.mood==='lose',sh=this.shock=max(0,this.shock-dt),go=q=>1-Math.exp(-q*dt),rest=this.rest+=((idle?1:0)-this.rest)*go(7),yay=this.yay+=((win?1:0)-this.yay)*go(4),sad=this.sad+=((lose?1:0)-this.sad)*go(3),blink=q=>{const t=(T*(.21+.12*q)+q*7)%1;return max(0,1-abs(t-.02)/.02)};
    for(let k=0;k<18;k++){const x=k&1?1:-1,r=k>>1,sd=this.seed[k],dl=clamp((st-sd*.05)/1),pu=sst(0,.24,dl),rc=sst(.22,.50,dl),f=idle?.35+.05*sin(T*1.4+sd*6):pu*(1-rc),z=this.z(r),lift=idle?.36:sst(.20,.32,dl)*(1-sst(.62,.80,dl))*.42+(st>.5?.25*sst(.5,.62,dl):0);
      const lean=mix(mix(mix(.62,-.06,f)+.05,.16,rest),mix(-.04+.05*sin(T*6+sd*9),.55,sad),max(yay,sad)),hip=V(x*.33,.455,z);
      const blade=V(x*(1.20+lift*.25),-.38+lift*1.25,z+mix(-1.02,.42,f)),top=V(x*.52,1.02+.05*sin(f*3),z+mix(-.66,-.12,f)).lerp(V(x*.58,.80,z-.50),rest).lerp(V(x*.60,.98+.13*abs(sin(T*5.2+sd*2.2)),z-.34),yay),ax=blade.clone().sub(top).normalize().lerp(V(x*(.10+.12*sin(T*5.2+sd*5)),1,-.10),sst(.25,.75,yay)).normalize();
      if(sw>0){top.lerp(V(x*(1.9+.9*sd),.06,z-.7+sin(sd*30)),sw);ax.lerp(V(.35*sin(sd*50),.02,1),sw).normalize()}
      crew.oar(k,top,ax);
      const low=top.clone().addScaledVector(ax,.62);
      // wajah: ngotot saat menarik, sebagian berteriak, lalu bereaksi pada kejadian di air
      {const p=idle?0:pu*(1-rc),loud=sd>.5,s0=max(min(1,sh*1.6),this.seru),roar=win?.35+.45*max(0,sin(T*5+sd*9)):0;crew.mood(k,s0>.05?{brow:s0,shout:s0*(.35+.4*sd)}:win?{grin:1,shout:roar,brow:.4}:lose?{frown:1,brow:.25*sd}:idle?{grin:sd>.35?.35+.5*sd:0,frown:sd<.15?.4:0}:{effort:(loud?.35:.45)+.55*p,shout:loud?p*(.55+.45*sd):.1*p,grin:this.dance*.45*(1-p)},dt);
        this.crew.ex[k][4]=blink(sd);crew.blink(k)}
      if(sw>.02){this.swim(k,sw,hip,x*(1.05+.75*sd),z+.5*sin(sd*31),T,sd);continue}
      crew.pose(k,{sit:1,hip,lean,yaw:x*-.10+x*.22*(f-.4),side:-x*.06,nod:mix(mix(.12,-.06,rest),mix(-.12,.35,sad),max(yay,sad)),look:.12*sin(T*.7+sd*9),L:x>0?top:low,R:x>0?low:top,gL:x>0?V(1,0,0):ax,gR:x>0?ax:V(1,0,0),FL:V(x*.33-.14,.10,z-.52),FR:V(x*.33+.14,.10,z-.52)})}
    // tukang timbo: berdiri di tengah, memukul irama
    {const z=this.z(4)+1.05,b=beat*PI*2,c=.5+.5*cos(b),h=V(0,.17+.86-.04*c,z);crew.mood(19,win?{grin:1,shout:.6*c}:lose?{frown:1}:sh>.1?{brow:1,shout:.5}:{shout:idle?.15*c:.75*c*c,brow:.3,grin:.25},dt,16);crew.ex[19][4]=blink(.37);crew.blink(19);if(sw>.02)this.swim(19,sw,h,-D*2.2,z,T,.4);else if(this.pegangEmber>0){ // menciduk dari dasar perahu, lalu melempar ke samping
        const q=1-this.timba/.44,a=q<1?sst(0,.42,q)*(1-sst(.42,.78,q)):0,b2=q<1?sst(.42,.80,q)*(1-sst(.86,1,q)):0,sd=this.sisi,mx=mix(.10*sd,.86*sd,b2),my=mix(mix(1.02,.44,a),1.22,b2),mz=z-.42+.10*b2;h.y-=.30*a+.05;crew.pose(19,{hip:h,lean:.30+.85*a,yaw:sd*(.65*b2-.12),side:-sd*.12*b2,L:V(mx-.17,my,mz),R:V(mx+.17,my,mz),FL:V(-.24,.18,z-.08),FR:V(.24,.18,z+.14)});this.ember.position.set(mx,my-.05,mz-.02);this.ember.rotation.set(-.5*a,0,-sd*1.5*b2)}
      else crew.pose(19,{hip:h,lean:.10+.08*c,yaw:.1*sin(b/4),side:.05*sin(b/2),L:V(-.12-.22*(1-c),1.72+.10*c,z-.34),R:V(.12+.22*(1-c),1.72+.10*c,z-.34),FL:V(-.20,.18,z-.05),FR:V(.20,.18,z+.12)})}
    if(this.ember)this.ember.visible=this.pegangEmber>0&&!(sw>.02);
    {const D=this.dance,W=this.wob;crew.mood(18,this.fall>0?{shout:1,brow:1}:lose?{frown:1}:W>.55?{shout:.7,brow:1}:{grin:.45+.55*max(D,win?1:0),shout:D*.35*max(0,sin(beat*PI)),brow:.3*D},dt)}if(sw>.02){this.sash.visible=false;this.swim(18,sw,V(0,1.43,PROW),D*1.7,PROW+.6,T,.7)}else this.dancer(T,beat);crew.flush()}
  // berenang tegak: kepala dan bahu di atas air, tangan mengayuh
  swim(k,q,from,x,z,T,sd){const a=T*(5+2*sd)+sd*9,h=V(from.x,from.y,from.z).lerp(V(x,-.50+.07*sin(T*2.4+sd*8),z),q),s=sin(a),c=cos(a);this.crew.mood(k,{shout:.35+.5*sd,brow:.8},.1);this.crew.pose(k,{hip:h,lean:.12+.12*s*.3,yaw:.25*s,side:.05*c,nod:-.1,L:V(h.x-.42,h.y+.52+.16*s,h.z-.34+.14*c),R:V(h.x+.42,h.y+.52-.16*s,h.z-.34-.14*c),FL:V(h.x-.15,h.y-.72,h.z+.12*s),FR:V(h.x+.15,h.y-.72,h.z-.12*s)})}
  dancer(T,beat){const D=this.dance,b=beat*PI,y0=.70,z=PROW,W=this.wob,crew=this.crew;
    const fl=this.fall;if(fl>0){ // tercebur, lalu naik lagi
      const t=2.4-fl,a=sst(0,.65,t),up=sst(1.7,2.4,t),y=mix(1.55+1.1*t*1.6-6*t*t*.9,.7,up),x=mix(1.5*a,0,up);
      const hip=V(x,t<.75?max(-1.2,y):mix(-1.2,1.43,up),z),q=0;crew.pose(18,{hip,lean:.5+a*1.6*(1-up),side:-a*1.9*(1-up),yaw:0,L:hip.clone().add(V(-.55,.6,-.2)),R:hip.clone().add(V(.6,.7,.1)),FL:hip.clone().add(V(-.25,-.7,.2)),FR:hip.clone().add(V(.3,-.65,-.2))});this.sash.visible=false;return}
    this.sash.visible=true;
    const bar=((Math.floor(beat/4)%4)+4)%4,m=mv=>D*sst(0,.12,(beat/4)%1<0?0:(beat/4)%1)*(bar===mv?1:0);
    const dip=.055*D*abs(sin(b))+.02,sway=D*.11*sin(b)+W*.16*sin(T*7.3),hip=V(sway,y0+.735-dip-.03*W,z);
    const idleL=V(-.30,1.28,z-.18),idleR=V(.30,1.28,z-.18),sh=1.86,L=idleL.clone(),R=idleR.clone(),s1=sin(b),c1=cos(b),s2=sin(b*2),c2=cos(b*2);let yaw=.22*sway*4,look=0;
    const w=[m(0),m(1),m(2),m(3)],rest=D-w.reduce((a,x)=>a+x,0);
    const put=(q,l,r)=>{L.lerp(l,q);R.lerp(r,q)};
    // 1 menggulung tangan di depan dada  2 merentang bergelombang  3 menyapu ke satu sisi  4 tangan ke langit
    if(rest>0)put(rest,V(-.55,1.62+.1*s1,z-.2),V(.55,1.62-.1*s1,z-.2));
    put(w[0],V(-.13+.03*s1,1.60+.13*s2,z-.36+.13*c2),V(.13+.03*s1,1.60-.13*s2,z-.36-.13*c2));
    put(w[1],V(-.66,1.72+.20*sin(b*1.0),z+.05*c1),V(.66,1.72+.20*sin(b*1.0+PI),z-.05*c1));
    const sd=Math.floor(beat/2)%2?1:-1;put(w[2],V(sd*.52-.12,1.62+.12*s2,z-.18+.1*c2),V(sd*.62+.10,1.76+.12*s2,z-.12+.1*c2));
    put(w[3],V(-.26-.16*s1,2.30+.06*s2,z-.05),V(.26-.16*s1,2.30-.06*s2,z-.05));
    if(W>.35){const q=(W-.35)*1.1;put(clamp(q),V(-.68,1.72+.35*sin(T*9),z),V(.68,1.72-.35*sin(T*9),z))}
    yaw+=w[2]*sd*-.45+w[0]*.35*sin(b/2)+w[1]*.5*sin(b/4);look=w[2]*sd*-.4;
    crew.pose(18,{hip,lean:.05+.06*D*c2-.04*w[3],yaw,look,side:-sway*.9+W*.22*sin(T*7.3+1),tilt:.12*D*s1,nod:.05*D*c2,L,R,FL:V(-.13-.05*D,y0+.03,z+.10),FR:V(.13+.05*D,y0+.03+max(0,s1)*.10*w[3],z-.14)});
    // selendang berkibar dari pinggang
    const p=this.sash.geometry.attributes.position;for(let j=0;j<=9;j++)for(let q=0;q<2;q++){const t=j/9,fl=.3+this.v*.035;p.setXYZ(j*2+q,hip.x+.17+(q?.05:-.07)+.10*t*sin(T*8-t*5),hip.y+.02-t*.62*(1-min(.75,fl*.7)),hip.z+.06+t*fl*.95+.05*sin(T*10-t*6))}p.needsUpdate=true;this.sash.geometry.computeVertexNormals()}
}
