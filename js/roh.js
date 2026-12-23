// Gambar kemampuan bos: ombak naga, harimau yang menghadang, dan rahang buaya. Aturannya ada di bos.js.
import * as THREE from 'three';
import {SKY,U} from './cahaya.js';
import {place,heading,halfW,wy,wave,rough,rate,clamp,mix,sst,damp,sin,cos,abs,PI,max,min} from './river.js';
import {CELAH,GIGIT,KATUP} from './bos.js';
import {Naga,Harimau,Buaya,Elang,GLSLN} from './makhluk.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),HL=9.6,premul={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor};
// ---------- dinding ombak: penampangnya ombak pecah, dengan satu celah tenang
const PR=[[-3.2,0],[-2.3,.16],[-1.5,.42],[-.85,.72],[-.30,.94],[.22,1.05],[.70,1.03],[1.05,.88],[1.10,.70],[.82,.62],[.52,.48],[.46,.30],[.62,.13],[1.15,0]],NC=84,NR=PR.length;
export class Ombak{
  constructor(scene,time){const g=this.g=new THREE.BufferGeometry(),ix=[],uv=[];this.p=new Float32Array(NC*NR*3);for(let i=0;i<NC;i++)for(let j=0;j<NR;j++){uv.push(i/(NC-1),j/(NR-1));if(i&&j){const k=i*NR+j;ix.push(k-NR-1,k-NR,k,k-NR-1,k,k-1)}}
    g.setAttribute('position',new THREE.BufferAttribute(this.p,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(NC*NR*3),3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));this.h=new THREE.BufferAttribute(new Float32Array(NC*NR),1).setUsage(THREE.DynamicDrawUsage);g.setAttribute('h',this.h);g.setIndex(ix);
    this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.DoubleSide,...premul,depthWrite:true,uniforms:{...U,T:time,lebar:{value:30},pecah:{value:0}},vertexShader:`attribute float h;varying vec3 W,N;varying vec2 q;varying float H;void main(){q=uv;H=h;W=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader:SKY+GLSLN+`varying vec3 W,N;varying vec2 q;varying float H;uniform float T,lebar,pecah;void main(){if(H<.04)discard;vec3 v=W-cameraPosition,V=normalize(v),n=normalize(N);if(dot(n,V)>0.)n=-n;float u=q.x*lebar,j=q.y,fr=pow(1.-max(-dot(n,V),0.),3.);
        float a=n3(vec3(u*.9,j*7.-T*2.6,T*.4)),b=n3(vec3(u*2.7,j*17.-T*4.4,T*.8)),c=n3(vec3(u*.32,j*2.-T*.8,2.)),ds=a*.6+b*.4;if(ds<pecah*1.1)discard;
        float puncak=smoothstep(.30,.42,j)*smoothstep(.72,.55,j),buih=smoothstep(.46,.72,a*.55+b*.45+puncak*.42)+smoothstep(.10,.0,1.-j)*.8+smoothstep(.35,.1,H)*.7;buih=clamp(buih,0.,1.);
        vec2 sv=svis(W);vec3 am=SK[10].rgb*1.5*sv.y+SK[9].rgb*.12*sv.x,badan=mix(vec3(.010,.085,.095),vec3(.05,.34,.31),smoothstep(.15,.55,j)*(.5+.7*c))*am*1.5;
        badan+=vec3(.02,.30,.27)*SK[9].rgb*.30*smoothstep(.2,.5,j)*pow(max(dot(V,SUN),0.),2.)*sv.x+vec3(.08,.60,.70)*(.05+.34*pow(max(0.,1.-abs(a-.5)*6.),2.)*(1.-buih))*(.5+puncak);
        vec3 r=reflect(V,n);r.y=abs(r.y);vec3 k=mix(badan,skyBase(normalize(r))*mix(.3,1.,sv.y),.05+.55*fr);k=mix(k,vec3(.86,.93,.94)*am*1.1+vec3(.05,.10,.11),buih);float al=mix(.93,1.,buih)*smoothstep(.04,.2,H);k=mix(k,fogCol(V),fogAmt(v));gl_FragColor=vec4(k*al,al);}`}));
    this.m.frustumCulled=false;this.m.renderOrder=54;this.m.visible=false;scene.add(this.m);this.w=V(0,0,0)}
  // s: tempatnya di sungai, celah: tengah celahnya, k: tinggi 0..1, arah: 1 pecah ke arah pemain, -1 searah laju perahu
  susun(s,celah,k,T,wt,arah=1){const W=halfW(s)+1.5,h=heading(s),fx=sin(h),fz=-cos(h),y0=wy(s),P=this.p,H=this.h.array,rg=rough(s);this.m.visible=true;this.m.material.uniforms.lebar.value=W*2;for(let i=0;i<NC;i++){const u=mix(-W,W,i/(NC-1)),c=place(s,u,0,this.w),g=sst(CELAH-.9,CELAH+2.6,abs(u-celah)),q=k*g*(1+.10*sin(u*.7+T*2.1)+.06*sin(u*1.9-T*3.3)),b=y0+wave(s,u,wt,rg)-.12;for(let j=0;j<NR;j++){const o=(i*NR+j)*3,x=PR[j][0]*(.55+.45*q)*2.0*max(.25,q),z=x*arah;P[o]=c.x-fx*z;P[o+1]=b+PR[j][1]*4.2*q;P[o+2]=c.z-fz*z;H[i*NR+j]=q}}
    this.g.attributes.position.needsUpdate=true;this.h.needsUpdate=true;this.g.computeVertexNormals()}
}
// ---------- tanda di permukaan air: jalur panah atau lingkaran bahaya
class Tanda{
  constructor(scene,time,jenis){this.n=jenis?28:44;const g=this.g=new THREE.BufferGeometry(),ix=[],uv=[],M=this.M=jenis?14:4;for(let i=0;i<=this.n;i++)for(let j=0;j<=M;j++){uv.push(j/M,i/this.n);if(i&&j){const k=i*(M+1)+j;ix.push(k-M-2,k-M-1,k,k-M-2,k,k-1)}}this.p=new Float32Array((this.n+1)*(M+1)*3);g.setAttribute('position',new THREE.BufferAttribute(this.p,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);
    this.u={...U,T:time,k:{value:1},isi:{value:0},panjang:{value:40},warna:{value:new THREE.Color('#ffc21a')}};this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...premul,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6,uniforms:this.u,vertexShader:`varying vec2 q;varying vec3 W;void main(){q=uv;W=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader:SKY+`varying vec2 q;varying vec3 W;uniform float T,k,isi,panjang;uniform vec3 warna;void main(){float a,b;${jenis?`vec2 p=q*2.-1.;float r=length(p);if(r>1.)discard;float an=atan(p.y,p.x);a=smoothstep(.90,.94,r)*smoothstep(1.,.97,r)*1.4+smoothstep(isi+.02,isi-.02,r)*.10+smoothstep(.05,.0,abs(r-isi))*.9;a+=smoothstep(.60,.70,abs(sin(an*9.+T*1.4)))*smoothstep(.76,.79,r)*smoothstep(.88,.85,r)*.8;b=.10+.30*smoothstep(.55,1.,r);`:`float x=abs(q.x*2.-1.),z=q.y*panjang/3.4-T*2.4-x*.55*-1.;float f=fract(z);a=smoothstep(.0,.10,f)*smoothstep(.52,.42,f)*smoothstep(1.,.86,x)*.9;a+=smoothstep(.90,.96,x)*.8;a*=smoothstep(0.,.10,q.y)*smoothstep(1.,.75,q.y);b=a*.35;`}
        vec3 v=W-cameraPosition;float f1=1.-fogAmt(v);gl_FragColor=vec4(warna*a*2.6*k*f1,clamp(b*k,0.,.85));}`}));this.m.frustumCulled=false;this.m.renderOrder=53;this.m.visible=false;scene.add(this.m);this.w=V(0,0,0)}
  // f(x -1..1, z 0..1) memberi [s,u]
  susun(f,ch,wt){const{n,M,p}=this;this.m.visible=true;for(let i=0;i<=n;i++)for(let j=0;j<=M;j++){const[s,u]=f(j/M*2-1,i/n),c=place(s,u,0,this.w,ch),o=(i*(M+1)+j)*3;p[o]=c.x;p[o+1]=wy(s,ch)+wave(s,u,wt,rough(s,ch))+.24;p[o+2]=c.z}this.g.attributes.position.needsUpdate=true}
}
export class Roh{
  constructor(scene,fx,snd,time,LOW){Object.assign(this,{scene,fx,snd,time,LOW,a:null})}
  // makhluknya dibentuk satu per satu supaya halaman tidak macet
  async siap(tick){const s=this.scene;this.naga=new Naga('air').pasang(s);await tick();this.harimau=new Harimau().pasang(s);this.harimau.m.uniforms.nyala.value=.6;await tick();this.buaya=[new Buaya().pasang(s)];await tick();this.elang=new Elang().pasang(s);await tick();this.gelombang=new Ombak(s,this.time);this.jalur=new Tanda(s,this.time,0);this.cincin=[new Tanda(s,this.time,1)];this.w=V(0,0,0);this.bersih()}
  bersih(){this.a=null;for(const m of[this.naga,this.harimau,this.elang,...this.buaya])m.ada=0;this.naga.badan.visible=false;this.gelombang.m.visible=this.jalur.m.visible=false;for(const c of this.cincin)c.m.visible=false}
  *semua(){yield*[this.naga.g,this.naga.badan,this.harimau.g,this.elang.g,...this.buaya.map(b=>b.g),this.gelombang.m,this.jalur.m,...this.cincin.map(c=>c.m)]}
  // tanda di air tidak ikut dipantulkan
  tanda(){return[this.jalur.m,...this.cincin.map(c=>c.m)]}
  // semburan air di (s,u)
  sembur(s,u,ch,pw,n=1){const p=place(s,u,wy(s,ch)+.1,V(0,0,0),ch);for(let i=0;i<n;i++)this.fx.slam(p,{x:0,z:0},pw*(this.LOW?.6:1));return p}
  // dipanggil tiap gambar. kapal(b): perahu yang menggambarkan b
  bos(race,dt,T,wt,kapal){const K=race.kuasa,a=K?.a||null;if(a!==this.a){this.bersih();this.a=a;this.lalu=0}if(!a||a.t<0)return;this[K.j](a,race,dt,T,wt,kapal);this.lalu=a.t}
  lewat(t){return this.lalu<t&&this.a.t>=t}
  // naga melompat menyeberangi sungai, dan ombaknya datang dari tempat ia menyelam
  ombak(a,r,dt,T,wt){const N=this.naga,t=a.t,W=halfW(a.s),sd=a.u>0?1:-1,s0=a.s+3,y0=wy(a.s);
  // kepala mengikuti lengkung di udara; badan menyusul di lintasan yang sama
  const jalan=(k,P)=>{const x=t*.62-.12-k*.62,e=x;place(s0+4*sin(x*3),sd*mix(-W*.95,W*.95,clamp(e,-.6,1.6)),0,P);P.y=y0+(x<0?x*22:x>1?-(x-1)*22:0)+12*sin(PI*clamp(x));return P};
  N.besar=2.5;N.ada=sst(.05,.35,t)*(1-sst(2.6,3.2,t));N.ikut(T,jalan,.55+.45*sin(t*3),.60);if(N.ada<.02)N.badan.visible=false;
  if(this.lewat(.12)){this.snd.auman('naga');this.sembur(s0,-sd*W*.8,0,1.6,2)}for(const[q,x]of[[1.80,.85]])if(this.lewat(q)){this.sembur(s0,sd*W*x,0,1.9,3);this.snd.slam(.9)}
  if(t>.2&&t<2.4){this.fx.bara(N.P[2],'air',this.LOW?1:3,1.2,.9);const w=N.P[4+(Math.random()*18|0)];if(w.y>y0+.5)this.fx.splash(w,{x:0,z:0},this.LOW?2:5,.5)}
  // ombaknya sendiri
  const O=this.gelombang,k=sst(.5,1.5,t)*(1-sst(a.T-1,a.T,t));O.m.material.uniforms.pecah.value=a.pecah?sst(0,.9,t-a.pecah):0;if(k>.01&&!(a.pecah&&t-a.pecah>1))O.susun(a.w,a.u,k*(1+.3*(a.pecah?sst(0,.3,t-a.pecah):0)),T,wt);else O.m.visible=false;
  if(k>.3&&!a.pecah)for(let i=0;i<(this.LOW?1:4);i++){const u=(Math.random()*2-1)*W;if(abs(u-a.u)<CELAH+1)continue;const p=place(a.w-1.4,u,y0+4.0*k,this.w),h=heading(a.w);this.fx.add(p.x,p.y,p.z,-sin(h)*3+(Math.random()-.5),1.2+1.8*Math.random(),cos(h)*3+(Math.random()-.5),.9,.02+.02*Math.random(),0);if(Math.random()<.5)this.fx.add(p.x,p.y,p.z,-sin(h)*2,.8,cos(h)*2,1.1,.4+.5*Math.random(),1)}
  if(a.pecah&&!a.gp){a.gp=1;this.snd.slam(1.2);for(let u=-W;u<W;u+=4.5)if(abs(u-a.u)>CELAH)this.sembur(a.w-1,u,0,1.5)}
  // jalan terang menuju celah
  const J=this.jalur,d=a.w-r.me.s;if(!a.sudah&&!a.pecah&&d>-6&&t>.35){const p0=max(r.me.s+HL,a.w-46),p1=a.w+3;J.u.panjang.value=p1-p0;J.u.k.value=sst(.35,.8,t)*.8;J.susun((x,z)=>[mix(p0,p1,z),a.u+x*(CELAH-1.5)],0,wt)}else J.m.visible=false}
  terkam(a,r,dt,T,wt,kapal){this.lalu||(this.hu=undefined);const H=this.harimau,b=r.perahu(a.tg);if(!b)return;const bs=kapal(r.op),ch=b.ch,t=a.t,B=2.15;let s=a.hs,u=a.hu,y=wy(s,ch)+wave(s,u,wt,rough(s,ch))*.8,lompat=0;
    if(t<1.1){const k=t/1.1,e=k*k*(3-2*k);s=mix(r.op.s+4,a.hs,e);u=mix(r.op.u,a.hu,e);y=mix(bs?.wl??y,y,e)+5.2*sin(PI*k);lompat=1-k}
    const akhir=a.kecoh?t-a.kecoh:t>a.T-.7?t-(a.T-.7):0;if(a.kecoh){s+=akhir*6;u+=akhir*(b.u>a.hu?-1:1)*9;y+=2.4*sin(PI*min(1,akhir/.9))-1.6*akhir}
    H.ada=min(1,t*2.2)*(1-sst(.35,1.1,akhir));H.g.scale.setScalar(B);const v=max(8,b.gs||b.v);this.f=(this.f||0)+dt*v*.115;const du=this.hu===undefined?0:(u-this.hu)/max(dt,.001);this.hu=u;this.miring=damp(this.miring||0,clamp(du*.07,-.6,.6),8,dt);
    const p=place(s,u,y,H.g.position,ch);H.lari(T,this.f,lompat>0?.6:1,.35+.35*sin(T*2.3)*(t<1.8?1:.3)+(t>1&&t<1.7?.5:0),clamp((b.u-u)*.12,-.6,.6));p.y+=H.naik*B-.05;H.g.rotation.set(lompat>0?mix(-.5,.45,1-lompat):0,-(heading(s,ch)+this.miring*.8),-this.miring*.5,'YXZ');
    if(this.lewat(1.1)){this.sembur(s,u,ch,1.3);this.snd.slam(.7)}if(this.lewat(.12))this.snd.auman('harimau');
    if(t>1.1&&H.ada>.4){const kaki=Math.floor(this.f*4);if(kaki!==this.kaki){this.kaki=kaki;const q=H.titik([7,16,10,13][kaki&3],[.3,.32,-.3,-.32][kaki&3],.1,[-.8,.8,-.8,.8][kaki&3],this.w);q.y=wy(s,ch)+.1;this.fx.splash(q,{x:sin(heading(s))*v*.7,z:-cos(heading(s))*v*.7},this.LOW?6:14,1.25);this.fx.bara(q,'emas',this.LOW?2:5,1.2,.2)}}
    if(a.kecoh&&!a.gk){a.gk=1;this.fx.bara(H.titik(1,0,1.3,0,this.w),'emas',this.LOW?30:90,5,.8);this.sembur(s,u,ch,1.2);this.snd.auman('harimau',.5)}}
  rahang(a,r,dt,T,wt,kapal){const L=a.L;while(this.buaya.length<L.length){this.buaya.push(new Buaya().pasang(this.scene));this.cincin.push(new Tanda(this.scene,this.time,1))}
    if(this.lewat(.1))this.snd.auman('buaya',.8);L.forEach((q,i)=>{const c=this.cincin[i],B=this.buaya[i],bt=kapal(q.b);if(!bt){B.ada=0;c.m.visible=false;return}const ch=q.b.ch,t=a.t,aku=q.b===r.me,gig=aku?r.kuasa.gigit:q.b.gigit||0,s=q.sudah&&!(q.kena&&gig>0)?(q.sl??=q.s):q.b.s;q.uk=damp(q.uk??q.u,q.kena&&gig>0?q.b.u:q.u,12,dt);
      const u=q.uk,k=1-sst(KATUP,KATUP+.35,t);c.u.k.value=k*sst(0,.3,t);c.u.isi.value=clamp(t/KATUP);c.u.warna.value.setRGB(1,mix(.62,.10,t/KATUP),mix(.10,.05,t/KATUP));if(k>.01)c.susun((x,z)=>{const zz=z*2-1;return[s+zz*5.2,u+x*(GIGIT+.5)]},ch,wt);else c.m.visible=false;
      // kepalanya tegak lurus dari dasar sungai, rahangnya di kiri dan kanan perahu
      const naik=sst(.7,KATUP-.12,t),tutup=t<KATUP-.14?1:1-sst(KATUP-.14,KATUP+.04,t),tahan=q.kena&&gig>0,turun=tahan?0:q.kena?sst(0,.8,(q.lp=(q.lp||0)+dt)):sst(KATUP+.35,KATUP+1.2,t);B.ada=sst(.5,.95,t)*(1-turun*.98);B.g.scale.set(4.3,3.5,3.35);
      const y0=wy(s,ch),sr=tahan?sin(T*21)*.05:0,p=place(s,u,y0,B.g.position,ch);p.y=y0-12.5+7.6*naik-(1-tutup)*1.1-6.5*turun;B.gerak(T,tutup*1.05*sst(.6,1.2,t)+(tahan?.12:0),.35,T*1.1);B.g.rotation.set(PI/2+sr,-heading(s,ch)+PI/2,sr*1.4,'YXZ');
      if(naik>.05&&t<KATUP&&(q.sp=(q.sp||0)+dt)>.09){q.sp=0;const w=place(s+(Math.random()-.5)*4,u+(Math.random()<.5?-1:1)*GIGIT*(.7+.5*Math.random()),y0+.1,this.w,ch);this.fx.splash(w,{x:0,z:0},this.LOW?4:10,1.3)}
      if(this.lewat(KATUP)){for(const x of[-1.6,1.6])this.sembur(s,u+x,ch,1.5);this.fx.bara(place(s,u,y0+1.5,this.w,ch),'giok',this.LOW?20:60,5,1.4);if(abs(q.b.s-r.me.s)<120)this.snd.katup()}
      if(tahan&&(q.sp=(q.sp||0)+dt)>.12){q.sp=0;this.fx.splash(place(s+(Math.random()-.5)*5,u+(Math.random()-.5)*5,y0+.1,this.w,ch),{x:0,z:0},6,1.1)}})}
}
