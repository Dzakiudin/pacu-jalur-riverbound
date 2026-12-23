// Bentuk rintangan: kayu, batu, longsoran, pohon tumbang, papan jembatan, eceng gondok, dan pusaran.
import * as THREE from 'three';
import {A} from './alam.js';
import {place,heading,halfW,wy,wave,rough,ground,clamp,mix,sst,sin,cos,abs,PI,max,min,rng} from './river.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),Q=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z,'YXZ')),M4=(p,q,s)=>new THREE.Matrix4().compose(p,q,s);
export class Halang{
  constructor(scene,tanah){this.scene=scene;this.T=tanah.T;this.L=[];const b=new THREE.CylinderGeometry(.07,.08,2.4,8);b.rotateZ(PI/2);this.bambu=b;this.bambuM=new THREE.MeshLambertMaterial({map:A.papanC,color:0xf0dca0});
    this.plank=new THREE.BoxGeometry(2.2,.09,.42);this.plankM=new THREE.MeshLambertMaterial({map:A.papanC,normalMap:A.papanN,color:0xe0c090})}
  clear(){for(const o of this.L){this.scene.remove(o.g);o.g.traverse(m=>m.isInstancedMesh&&m.dispose())}this.L=[]}
  one(g,m,s,cast=true){const q=new THREE.Mesh(g,m);q.scale.copy(s);q.castShadow=cast;q.receiveShadow=true;return q}
  inst(g,m,L,cast=true){const q=new THREE.InstancedMesh(g,m,L.length);L.forEach((x,i)=>q.setMatrixAt(i,x));q.castShadow=cast;q.receiveShadow=true;q.frustumCulled=false;return q}
  set(race){this.clear();const r=rng(5);race.obs.forEach((o,n)=>{const g=new THREE.Group();g.visible=false;let e={o,g};
      if(o.k===0||o.k===2){const m=this.one(A.kayu[0],A.kayuM,V(1,1,1).multiplyScalar(o.k?1.12:1.3*(o.r/2.4)));m.position.set(-.13,-.18,0);g.add(m)}
      else if(o.k===1||o.k===4){const i=n%A.batu.length,q=o.r*(i===2?.98:.80);const m=this.one(A.batu[i],A.batuM,V(q*1.05,q*1.3,q*1.05));m.position.y=.10;g.add(m);e.ry=o.rot*3}
      else if(o.k===5){ // pohon di tebing: berdiri miring, lalu rebah melintang
        const T=this.T[n%2?'tall':'lush'],h=n%2?21:11.5,k=(o.len+3.4)/h,t=e.tree=new THREE.Group();t.add(this.inst(T.g,T.m,[M4(V(0,0,0),Q(0,o.rot,0),V(k*.98,k,k*.98))]),this.inst(T.t,T.tm,[M4(V(0,0,0),Q(0,o.rot,0),V(k*2,k,k*2))]));g.add(t)}
      else if(o.k===6){const T=this.T.apung,L=[];for(let i=0;i<9*o.r;i++){const a=r()*6.28,d=Math.sqrt(r())*o.r;const q=.5+.5*r();L.push(M4(V(cos(a)*d,-.05,sin(a)*d),Q(0,r()*6,0),V(q,q*.8,q)))}g.add(this.inst(T.g,T.m,L,false))}
      else if(o.k===7){g.add(this.one(this.plank,this.plankM,V(1,1,1)));const b=this.one(this.bambu,this.bambuM,V(1,1,1));b.position.set(.1,.05,.3);b.rotation.y=.25;g.add(b)}
      this.scene.add(g);this.L.push(e)})}
  update(race,s,ch,T,wt){for(const e of this.L){const{o,g}=e,on=o.s>s-60&&o.s<s+(o.k===6?130:330)&&(!e.sink||e.sink>0)&&!o.hancur;g.visible=on;if(!on)continue;const u=race.at(o),y0=wy(o.s,o.ch),fy=y0+wave(o.s,u,wt,rough(o.s,o.ch))*.75,h=-heading(o.s,o.ch);
      if(e.sink===undefined&&!o.on)e.sink=1.2;if(e.sink>0){e.sink-=1/60;g.position.y-=.03;g.rotation.x+=.03;if(e.sink<=0)g.visible=false;continue}
      if(o.k===0||o.k===2){place(o.s,u,fy+.03+.04*sin(T*1.3+o.s),g.position,o.ch);g.rotation.set(0,h+o.rot*.6+(o.k?.35*cos(o.w*race.rt+o.ph):0),.05*sin(T*1.1+o.s))}
      else if(o.k===1){place(o.s,u,y0-.12,g.position,o.ch);g.rotation.y=h+e.ry}
      else if(o.k===4){const a=clamp((o.t??-1)/1.05);if(o.t<0){g.visible=false;continue}const w=halfW(o.s),x=mix(o.sd*(w+7),o.u,a),y=mix(y0+25,y0-.12,a*a);place(o.s,x,y,g.position);g.rotation.set((1-a)*7,h+e.ry,(1-a)*5*o.sd);if(a>=1)g.rotation.set(0,h+e.ry,0)}
      else if(o.k===5){const w=halfW(o.s),bu=o.sd*(w+2.6),a=clamp((o.t??-1)/1.35),f=o.t<0?0:a*a*(1.7-.7*a);place(o.s,bu,max(y0+.2,ground(o.s,bu)-.25)*(1-f)+(y0+.5)*f,g.position);const j=o.t>=1.35&&o.t<2?.05*sin((o.t-1.35)*22)*(2-o.t):0;g.rotation.set(0,h,0);e.tree.rotation.z=o.sd*(mix(.10+.02*sin(T*1.4),PI/2-.03,f)+j)}
      else if(o.k===6){place(o.s,u,fy,g.position,o.ch);g.rotation.y=o.rot}
      else if(o.k===7){const t=o.t??-1,a=clamp(t/1.05),y=mix(y0+5.6,fy+.05,t<0?0:a*a);place(o.s,u,y,g.position);g.rotation.set(t<0?0:3*a*(1-a)*2,h+o.rot*(t<0?0:a),t<0?0:2.4*a*(1-a)*2+.06*sin(T*2+o.s))}}}
  // tempat rintangan di dunia, untuk percikan dan debu
  at(o){return this.L.find(e=>e.o===o)?.g.position}
}
