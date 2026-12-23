// Peti Roh yang terlihat: peti ukir songket yang mengapung di depan haluan, dan adegan membukanya. Isinya dihitung di peti.js.
// Cahaya, gelombang, dan petirnya meminjam perkakas adegan.js, jadi tidak boleh tampil bersamaan dengan adegan jurus.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {A} from './alam.js';import {gambar} from './ukiran.js';
import {place,wy,wave,rough,heading,clamp,mix,sst,damp,sin,cos,abs,PI} from './river.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),rnd=(a=1,b=0)=>b+Math.random()*(a-b),TAU=PI*2;
// warna tiap kelas: Biasa, Langka, Sakti
export const WARNAK=['#e9f1f4','#57cdfc','#ffb52a'];const BARAK=['putih','air','emas'];
export const LEDAK=1.25,KARTU=1.95; // detik: tutupnya terlempar, dan kartunya mulai muncul
const W=2.1,H=.92,D=1.24,LP=.62; // ukuran peti dan tinggi lengkung tutupnya

// satu ukiran digambar tiga kali: warna, kekasaran+logam, dan tinggi relief
function ukir(w,h,lukis){const L=[{base:'#5c0c12',dark:'#38070b',gold:'#e2a02a',light:'#ffd36a'},{base:'#006800',dark:'#007a00',gold:'#0052ff',light:'#003cff'},{base:'#303030',dark:'#101010',gold:'#c0c0c0',light:'#ffffff'}];
  return L.map((c,i)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle=c.base;g.fillRect(0,0,w,h);lukis(g,c,w,h);const t=new THREE.CanvasTexture(cv);if(!i)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t})}
const bahan=T=>new THREE.MeshStandardMaterial({map:T[0],roughnessMap:T[1],metalnessMap:T[1],bumpMap:T[2],bumpScale:2.2,roughness:1,metalness:1,envMapIntensity:1.5});
const pita=(g,c,x,y,w,h,m)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y-7*h/77);g.scale(h/77,h/77);gambar(g,w*77/h,{...c,dark:c.base},m,'');g.restore()};
const bingkai=(g,c,x,y,w,h,t)=>{g.strokeStyle=c.gold;g.lineWidth=t;g.strokeRect(x,y,w,h);g.strokeStyle=c.light;g.lineWidth=t*.3;g.strokeRect(x,y,w,h)};
// kembang tampuk manggis, tempat kuncinya
const tampuk=(g,c,x,y,r)=>{for(const[n,a,b,q,col]of[[12,.98,.17,.62,c.gold],[8,.70,.20,.42,c.light],[8,.44,.15,.25,c.gold]])for(let k=0;k<n;k++){const t=k/n*TAU;g.save();g.translate(x,y);g.rotate(t);g.fillStyle=col;g.beginPath();g.ellipse(r*q,0,r*(a-q),r*b,0,0,TAU);g.fill();g.fillStyle=c.base;g.beginPath();g.ellipse(r*(q+.08),0,r*(a-q)*.45,r*b*.38,0,0,TAU);g.fill();g.restore()}g.fillStyle=c.base;g.beginPath();g.arc(x,y,r*.2,0,TAU);g.fill()};

export class PetiRoh{
  constructor(scene,adegan,fx,snd,LOW){Object.assign(this,{adegan,fx,snd,LOW,o:null,ada:false,buka_:0,vb:0,naik:0,w:V(0,0,0),w2:V(0,0,0),C:new THREE.Color(),C0:new THREE.Color(WARNAK[0])});const G=this.g=new THREE.Group(),K=this.k=new THREE.Group();G.add(K);
    const depan=bahan(ukir(1024,448,(g,c,w,h)=>{pita(g,c,0,h-96,w,96,'rebung');g.save();g.translate(0,96);g.scale(1,-1);pita(g,c,0,0,w,96,'rebung');g.restore();pita(g,c,30,150,300,148,'awan');g.save();g.translate(w,0);g.scale(-1,1);pita(g,c,30,150,300,148,'awan');g.restore();g.fillStyle=c.base;g.beginPath();g.arc(w/2,h/2,206,0,TAU);g.fill();tampuk(g,c,w/2,h/2,190);bingkai(g,c,12,12,w-24,h-24,14)})),
      sisi=bahan(ukir(512,384,(g,c,w,h)=>{pita(g,c,0,h-80,w,80,'rebung');pita(g,c,0,0,w,60,'siku');tampuk(g,c,w/2,h/2-6,104);bingkai(g,c,12,12,w-24,h-24,12)})),
      atas=bahan(ukir(1024,768,(g,c,w,h)=>{for(let i=0;i<4;i++)pita(g,c,0,28+i*182,w,166,i%2?'awan':'manggis');for(let i=0;i<5;i++){g.fillStyle=c.gold;g.fillRect(0,14+i*182,w,9)}})),
      emas=new THREE.MeshStandardMaterial({color:'#e8a63a',metalness:1,roughness:.27,envMapIntensity:1.6}),kayu=new THREE.MeshStandardMaterial({map:A.papanC,normalMap:A.papanN,color:'#7a4526',roughness:.6});
    const taruh=(geo,m,x=0,y=0,z=0,ke=K)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;ke.add(o);return o};
    // badan peti menghadap -z; dalamnya kosong
    const dinding=(w,h,m,x,y,z,ry)=>{const o=taruh(new THREE.PlaneGeometry(w,h),m,x,y,z);o.rotation.y=ry;return o};dinding(W,H,depan,0,H/2,-D/2,PI);dinding(W,H,depan,0,H/2,D/2,0);dinding(D,H,sisi,W/2,H/2,0,PI/2);dinding(D,H,sisi,-W/2,H/2,0,-PI/2);
    for(const[w,d,x,z]of[[W,.07,0,-D/2+.035],[W,.07,0,D/2-.035],[.07,D,W/2-.035,0],[.07,D,-W/2+.035,0]])taruh(new THREE.BoxGeometry(w-.01,H,d-.01),kayu,x,H/2,z);taruh(new THREE.BoxGeometry(W,.06,D),kayu,0,.03,0);
    for(const y of[.03,H-.03])for(const[w,d,x,z]of[[W+.09,.07,0,-D/2],[W+.09,.07,0,D/2],[.07,D+.09,W/2,0],[.07,D+.09,-W/2,0]])taruh(new RoundedBoxGeometry(w,.10,d,2,.025),emas,x,y,z);
    for(const x of[-W/2,W/2])for(const z of[-D/2,D/2]){taruh(new RoundedBoxGeometry(.13,H,.13,2,.04),emas,x,H/2,z);taruh(new THREE.SphereGeometry(.085,14,10),emas,x,-.02,z)}
    for(const s of[-1,1]){const r=taruh(new THREE.TorusGeometry(.17,.032,8,22),emas,s*(W/2+.05),H*.52,0);r.rotation.y=PI/2;taruh(new THREE.SphereGeometry(.06,10,8),emas,s*(W/2+.03),H*.52+.17,0)}
    // tutup melengkung, engselnya di belakang
    const P=this.tutup=new THREE.Group();P.position.set(0,H,D/2);K.add(P);const n=28,p=[],uv=[],ix=[],R=(a,k=1)=>[-D/2-cos(a)*D/2*k,sin(a)*LP*k];for(let i=0;i<=n;i++)for(const s of[-1,1]){const[z,y]=R(PI*i/n);p.push(s*W/2,y,z);uv.push(s>0?0:1,i/n);if(i&&s>0){const q=p.length/3;ix.push(q-4,q-3,q-1,q-4,q-1,q-2)}}
    const lk=new THREE.BufferGeometry();lk.setAttribute('position',new THREE.Float32BufferAttribute(p,3));lk.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));lk.setIndex(ix);lk.computeVertexNormals();atas.side=THREE.DoubleSide;taruh(lk,atas,0,0,0,P);
    const tp=new THREE.Shape();tp.moveTo(-D/2,0);for(let i=0;i<=n;i++){const a=PI*i/n;tp.lineTo(-cos(a)*D/2,sin(a)*LP)}const tg=new THREE.ShapeGeometry(tp),tu=tg.attributes.uv;for(let i=0;i<tu.count;i++)tu.setXY(i,tu.getX(i)/D+.5,tu.getY(i)/LP*.5+.3);const ts=sisi.clone();ts.side=THREE.DoubleSide;for(const s of[-1,1]){const o=taruh(tg,ts,s*W/2,0,-D/2,P);o.rotation.y=s*PI/2}
    // simpai emas melingkari tutup
    const simpai=(x,w,k)=>{const q=[],qi=[];for(let i=0;i<=n;i++){const a=PI*i/n;for(const[s,e]of[[-1,1],[-1,k],[1,k],[1,1]]){const[z,y]=R(a,e);q.push(x+s*w/2,y,z)}if(i){const b=(i-1)*4,c=i*4;for(let j=0;j<3;j++)qi.push(b+j,c+j,c+j+1,b+j,c+j+1,b+j+1)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(q,3));g.setIndex(qi);const h=g.toNonIndexed();h.computeVertexNormals();const o=taruh(h,emas2,0,0,0,P);return o},emas2=emas.clone();emas2.side=THREE.DoubleSide;for(const x of[-W/2+.03,-W*.24,W*.24,W/2-.03])simpai(x,abs(x)>W*.4?.13:.10,1.055);
    for(const x of[-W*.24,W*.24])for(const s of[-1,1])taruh(new RoundedBoxGeometry(.10,H,.045,2,.015),emas,x,H/2,s*(D/2+.012));
    for(const[w,d,x,z]of[[W+.10,.08,0,-D],[W+.10,.08,0,0],[.08,D+.10,W/2,-D/2],[.08,D+.10,-W/2,-D/2]])taruh(new RoundedBoxGeometry(w,.09,d,2,.025),emas,x,.045,z,P);
    // kunci dengan batu yang menyala
    taruh(new THREE.CylinderGeometry(.20,.22,.07,28).rotateX(PI/2),emas,0,-.02,-D-.05,P);this.batu=new THREE.MeshStandardMaterial({color:'#8fdcf2',roughness:.04,metalness:.15,envMapIntensity:2.2,emissive:'#000'});const bt=taruh(new THREE.SphereGeometry(.115,20,14),this.batu,0,-.02,-D-.085,P);bt.scale.z=.55;bt.castShadow=false;
    // cahaya dari dalam
    this.isi=new THREE.MeshBasicMaterial({color:'#000',side:THREE.DoubleSide});const is=taruh(new THREE.PlaneGeometry(W-.12,D-.12).rotateX(-PI/2),this.isi,0,H-.16,0);is.castShadow=false;this.celah=taruh(new THREE.BoxGeometry(W-.06,.05,D-.06),this.isi,0,H+.02,0);this.celah.castShadow=false;
    K.scale.setScalar(1.12);G.visible=false;scene.add(G)}
  tampil(on){if(this.ada===on)return;this.ada=on;if(on)this.adegan.bersih();this.g.visible=on;this.o=null;this.buka_=this.vb=0;this.naik=0;if(!on){this.adegan.bersih();this.adegan.terang[0]=0}}
  // kelas: yang paling tinggi di dalamnya. siap: dipanggil saat kartunya boleh muncul
  buka(kelas,siap){this.o={t:0,l:0,kelas,siap,sudah:false};this.C.set(WARNAK[kelas]);this.snd.peti?.(kelas)}
  cepat(){const o=this.o;if(o&&!o.sudah){if(o.t<LEDAK){this.ledak(o);this.buka_=2.05}o.t=Math.max(o.t,KARTU);o.l=o.t;o.sudah=true;o.siap()}}
  tutupLagi(){this.o=null}
  ledak(o){const p=this.w2.copy(this.g.position),k=o.kelas,L=this.LOW?.35:1;p.y+=1.3;this.fx.bara(p,BARAK[k],[90,150,260][k]*L|0,[4,5.5,7.5][k],.5,{x:0,y:3+k,z:0},1.9,.085);if(k===2)this.fx.boom(p,this.LOW?50:130,.7);const q=this.g.position.clone();for(let i=0;i<3+k;i++){const a=i/(3+k)*TAU;this.fx.slam(q.clone().add(V(cos(a)*1.7,0,sin(a)*1.7)),{x:0,z:0},(.7+.3*k)*(this.LOW?.6:1))}}
  // b: perahu di menu. Petinya di depan haluan, sedikit ke tengah sungai
  update(dt,T,wt,b){if(!this.ada)return;const A=this.adegan,o=this.o,g=this.g,s=b.s+15.2,u=b.u+1.0,rg=rough(s);let goyang=0,sinar=.10+.05*sin(T*2.1),angkat=0,gencet=0;place(s,u,wy(s)+wave(s,u,wt,rg),g.position);this.naik=damp(this.naik,1,3,dt);
    let tuju=0;if(o){o.l=o.t;o.t+=dt;const t=o.t,lw=x=>o.l<x&&t>=x,k=o.kelas;gencet=.10*sst(0,.12,t)*(1-sst(.18,.32,t));goyang=sst(.30,LEDAK,t)*(t<LEDAK?1:0);sinar=mix(.2,3.2,sst(.25,LEDAK,t));angkat=.34*sst(.35,LEDAK,t)*(t<LEDAK?1:Math.exp(-(t-LEDAK)*2.6));
      this.batu.emissive.copy(this.C0).lerp(this.C,sst(.62,.8,t)).multiplyScalar(.2+7*sst(.2,LEDAK,t));
      if(k&&lw(.72)){A.pk0=g.position.clone();this.fx.bara(this.w2.copy(g.position).setY(g.position.y+1),BARAK[k],this.LOW?14:46,3,.6,null,1,.06)}
      if(k===2)for(const x of[.80,1.0,1.18])if(lw(x)){const c=V(g.position.x+rnd(16,-16),g.position.y+80,g.position.z+rnd(16,-16));A.kilat.u.C2.value.set('#ff9a2e');A.kilat.u.C3.value.set('#fff3d0');A.kilat.sambar(c,this.w2.copy(g.position).setY(g.position.y+1.2),.20,.40,3);this.snd.sambar?.(.45);this.kedip?.(.16)}
      // tenaga tersedot ke dalam peti
      if(t>.2&&t<LEDAK-.1)for(let i=0;i<(this.LOW?1:4);i++){const a=rnd(TAU),r=rnd(4.2,2.4),h=rnd(2.6,.2),p=g.position;this.fx.add(p.x+cos(a)*r,p.y+h,p.z+sin(a)*r,-cos(a)*r*2.2,(1.1-h)*2.2,-sin(a)*r*2.2,.44,.055,{putih:9,air:6,emas:5}[BARAK[t>.7?k:0]])}
      if(lw(LEDAK)){this.ledak(o);this.vb=15;this.kedip?.(.5,this.C);this.hentak?.(.8)}
      if(t>=LEDAK){tuju=2.02;const e=t-LEDAK;sinar=mix(9,3.4,sst(0,.7,e))*(1+.05*sin(T*13));if(Math.random()<(this.LOW?.3:.9))this.fx.bara(this.w2.copy(g.position).setY(g.position.y+1.3),BARAK[k],1+k,1.1,.6,{x:0,y:2.2,z:0},1.7,.055)}
      const e=t-LEDAK,p=this.w.copy(g.position);A.tiang.u.C2.value.copy(this.C);A.tiang.u.C3.value.set('#fffaf0');p.y+=.7;A.tiang.taruh(p,[1.15,1.35,1.9][k],[16,26,44][k],e>0?mix(2.6,1.2,sst(0,.8,e)):0);p.y-=.7;
      A.kejut.u.C2.value.copy(this.C);A.kejut.u.C3.value.set('#ffffff');const f=clamp(e/1.0);A.kejut.taruh(p,2+(12+7*k)*Math.pow(f,.6),e>0&&f<1?(1-f)*(1-f)*1.2:0,.35);
      if(!o.sudah&&t>=KARTU){o.sudah=true;o.siap()}}
    else{this.batu.emissive.setRGB(.05,.22,.30).multiplyScalar(1+.6*sin(T*2.1));A.tiang.m.visible=A.kejut.m.visible=false}
    // segel songket berputar di bawahnya
    A.segel.u.C2.value.set(o&&o.t>.7?WARNAK[o.kelas]:'#ffb52a');A.segel.u.C3.value.set('#fff3c4');A.segel.u.isi.value=1;A.segel.u.putar.value=T*(o?.10:.02);A.segel.taruh(this.w.copy(g.position),3.9*mix(.6,1,this.naik)*(1+(o?.25*sst(.3,LEDAK,o.t):0)),(.34+(o?.5*sst(.2,LEDAK,o.t):0))*this.naik,.16);A.kilat.m.visible=!!o;
    this.vb+=((tuju-this.buka_)*(tuju?170:60)-this.vb*(tuju?11:13))*dt;this.buka_=Math.max(0,Math.min(2.5,this.buka_+this.vb*dt));if(goyang>.02)this.buka_=.05*goyang*(1+sin(T*47));this.tutup.rotation.x=-this.buka_*-1;
    const h=heading(s);g.position.y+=-.20+angkat-(1-this.naik)*1.6;g.rotation.set(.045*sin(T*1.1)+goyang*.05*sin(T*52),-h+.10*sin(T*.5)+(this.toleh||0),.05*sin(T*1.4+1)+goyang*.075*sin(T*43));this.k.scale.set(1.12*(1+gencet*.5),1.12*(1-gencet),1.12*(1+gencet*.5));
    const c=o&&o.t>.7?this.C:this.C0;this.isi.color.copy(c).multiplyScalar(sinar);A.terang[0]=o?mix(10,150,sst(.3,LEDAK+.05,o.t)):8;A.terang[1].copy(g.position);A.terang[1].y+=1.9;A.R={lampu:[c.r,c.g,c.b]};A.pj='peti'}
}
