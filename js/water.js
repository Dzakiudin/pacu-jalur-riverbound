// Air sungai: pantulan cermin yang diganggu riak, gelombang jeram, terjunan, pusaran, arus cepat, dan jejak perahu.
import * as THREE from 'three';
import {SKY,U} from './cahaya.js';
import {S0,S1,LEN,CH,BR,MK,ZONE,WAVE_GLSL,sOf,iOf,shift,isle,place,rng,clamp,mix,sst,cos,sin,PI,max,min,abs,floor} from './river.js';
const NT=1024,NW=3;
// warna air tiap wilayah: keruh, hijau tua, zamrud, sampai hitam teh di rawa
const WC={tepian:[.050,.047,.025],rimba:[.030,.043,.022],jeram:[.036,.058,.038],naga:[.016,.074,.056],danau:[.010,.058,.066],ngarai:[.026,.092,.084],terjun:[.030,.068,.058],rawa:[.030,.025,.014],sawah:[.062,.047,.025],raya:[.040,.036,.026]};
const tint=s=>{let i=0;while(i<ZONE.length-1&&s>=ZONE[i+1].s)i++;const a=WC[ZONE[i].id],p=i?WC[ZONE[i-1].id]:a,n=i<ZONE.length-1?WC[ZONE[i+1].id]:a,k0=i?.5+.5*sst(0,70,s-ZONE[i].s):1,k1=i<ZONE.length-1?.5*sst(-70,0,s-ZONE[i+1].s):0;return a.map((c,j)=>mix(mix(p[j],c,k0),n[j],k1))};
function ripples(){ // permukaan air yang bisa diulang tanpa sambungan: kemiringan di rg, tinggi di b
  const n=512,r=rng(5),W=[];for(let i=0;i<110;i++){const k=1+Math.floor(r()*r()*46),a=r()*2*PI,kx=Math.round(k*cos(a)),ky=Math.round(k*sin(a)*1.4),ph=r()*6.28,am=1/Math.pow(Math.hypot(kx,ky)||1,1.18),tb=(q,p)=>[sin,cos].map(f=>Float32Array.from({length:n},(_,x)=>f(q*x/n*2*PI+p)));if(kx||ky)W.push([tb(kx,ph),tb(ky,0),am])}
  const H=new Float32Array(n*n);let m=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++){let h=0;for(const w of W)h+=w[2]*(w[0][0][x]*w[1][1][y]+w[0][1][x]*w[1][0][y]);H[y*n+x]=h;m=max(m,Math.abs(h))}
  const D=new Uint8Array(n*n*4),g=(x,y)=>H[((y+n)%n)*n+(x+n)%n]/m;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const o=(y*n+x)*4,c=v=>Math.max(0,Math.min(255,(v*.5+.5)*255));D[o]=c((g(x+1,y)-g(x-1,y))*6);D[o+1]=c((g(x,y+1)-g(x,y-1))*6);D[o+2]=c(g(x,y));D[o+3]=255}
  const t=new THREE.DataTexture(D,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;
}
// renda buih: garis-garis tipis di antara gelembung
function lace(){const n=256,r=rng(8),lay=[7,17].map(m=>{const P=Array.from({length:m*m},()=>[r(),r()]);return(x,y)=>{const u=x/n*m,v=y/n*m,i=Math.floor(u),j=Math.floor(v);let a=9,b=9;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const c=P[((j+q+m)%m)*m+(i+p+m)%m],d=Math.hypot(i+p+c[0]-u,j+q+c[1]-v);if(d<a){b=a;a=d}else if(d<b)b=d}return Math.max(0,1-(b-a)*1.9)}}),D=new Uint8Array(n*n*4);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const o=(y*n+x)*4,a=lay[0](x,y),b=lay[1](x,y);D[o]=255*(a*.6+b*.4);D[o+1]=255*b;D[o+3]=255}
  const t=new THREE.DataTexture(D,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
export class Water{
  constructor(scene,q){
    this.trail=new Float32Array(NT*4*5).fill(-999);this.tt=new THREE.DataTexture(this.trail,NT,5,THREE.RGBAFormat,THREE.FloatType);this.tt.needsUpdate=true;
    this.rt=new THREE.WebGLRenderTarget(q.refl,q.refl,{type:THREE.HalfFloatType,generateMipmaps:false});
    this.vc=new THREE.PerspectiveCamera();this.tm=new THREE.Matrix4();
    const v4=n=>Array.from({length:n},()=>new THREE.Vector4(0,0,0,0));
    this.u={...U,N:{value:ripples()},L:{value:lace()},R:{value:this.rt.texture},TM:{value:this.tm},T:{value:0},TR:{value:this.tt},cur:{value:v4(8)},obs:{value:v4(12)},wp:{value:v4(NW)},nb:{value:2},py:{value:0}};
    const mat=this.mat=new THREE.ShaderMaterial({uniforms:this.u,side:THREE.DoubleSide,
      vertexShader:SKY+WAVE_GLSL.replace('float wv','uniform float T;float wv')+`attribute vec4 su;attribute vec4 rt;attribute vec4 wc;attribute vec3 pq;varying vec3 PQ;uniform vec4 wp[${NW}];varying vec3 W;varying vec4 U,C;varying vec2 G,S,sv;varying vec3 E;
      void main(){vec2 p=pq.xy;PQ=pq;float a=rt.z*mix(.25,1.,smoothstep(0.,3.5,rt.w)),h=wv(p,a);S=vec2(wv(p+vec2(.6,0.),a)-wv(p-vec2(.6,0.),a),wv(p+vec2(0.,.6),a)-wv(p-vec2(0.,.6),a))/1.2;
        for(int i=0;i<${NW};i++)if(wp[i].z>0.&&su.w<.5){float l=distance(vec2(su.y,su.x),wp[i].yx)/wp[i].z;h-=1.15*exp(-l*l*6.);}
        W=position+vec3(0.,h,0.);U=su;G=rt.xy;C=wc;E=vec3(rt.z,rt.w,h);sv=svis(W+vec3(0.,.6,0.));gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`,
      fragmentShader:SKY+`varying vec3 W;varying vec3 PQ;varying vec4 U,C;varying vec2 G,S,sv;varying vec3 E;uniform sampler2D N,R,TR,L;uniform mat4 TM;uniform float T,py;uniform vec4 cur[8],obs[12],wp[${NW}];uniform int nb;
      vec3 rip(vec2 p){vec3 t=texture2D(N,p).xyz;return t*2.-1.;}
      float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
      void main(){
        if(PQ.z>0.)discard;
        vec3 V=cameraPosition-W;float ds=length(V);V/=ds;float s=U.x,u=U.y,edge=E.y,sk=s+U.w*1e4;
        float fast=0.,foam=0.,rap=smoothstep(.28,.85,E.x),fall=clamp(C.w,0.,1.);
        if(U.w<.5)for(int i=0;i<8;i++){vec4 c=cur[i];if(c.y>c.x){float k=smoothstep(c.x,c.x+14.,s)*smoothstep(c.y,c.y-14.,s)*smoothstep(c.w,c.w*.45,abs(u-c.z));fast=max(fast,k);}}
        vec2 p=PQ.xy;float fl=T*(1.+2.2*rap+3.*fall);
        vec3 a=rip(p/vec2(11.,15.)-vec2(-.010*T,.070*T)),b=rip(p.yx/vec2(5.3,4.1)+vec2(-.21*T,.035*T)),c=rip(p/vec2(47.,71.)+vec2(.004*T,-.021*T)),e=rip(p/vec2(1.7,2.3)-vec2(.05*T,.33*T));
        float near=smoothstep(60.,4.,ds);
        vec2 sl=a.xy*.075+b.yx*.055+c.xy*.05+e.xy*.085*near;sl*=mix(.72,1.35,clamp(SK[6].w*.6,0.,1.));
        sl*=mix(1.,.55,smoothstep(20.,260.,ds));sl+=rap*(b.xy*.16+e.yx*.18*near);
        // jejak semua perahu: garis V di kedua sisi, air teraduk di tengah
        for(int i=0;i<5;i++){if(i>=nb)break;float x=(s+2048.)*.5,f=fract(x);int k=int(x);
          vec4 t0=texelFetch(TR,ivec2(k&1023,i),0),t1=texelFetch(TR,ivec2((k+1)&1023,i),0);if(t1.y<-900.||abs(t1.y-t0.y)>4.||abs(t1.w-t0.w)>.5||abs(t1.x-t0.x)>3.)t1=t0;
          vec4 t=mix(t0,t1,f);float ag=T-t.y;
          if(t0.y>-900.&&ag>=0.&&ag<16.&&abs(t0.w-U.w)<.5){float d=u-t.x,l=abs(d),w=.62+ag*1.25,z=(l-w)/(.16+ag*.17);
            float arm=exp(-z*z)*exp(-ag*.36)*t.z,mid=smoothstep(w,w*.1,l)*exp(-ag*.42)*t.z;
            float n=.5+.5*rip(vec2(u/2.6,s/4.7)).z;float n2=.5+.5*rip(vec2(s/1.3,u/1.1)).z;
            foam+=arm*(.35+.75*smoothstep(.30,.75,n))+mid*(.30+.55*n2)*smoothstep(.15,1.3,ag)+exp(-pow((l-w)/.20,2.))*smoothstep(0.,.22,ag)*(1.-smoothstep(.3,1.4,ag))*t.z*.7;
            sl.x+=sign(d)*(-z)*exp(-z*z)*exp(-ag*.20)*.34*t.z;sl+=e.yx*mid*.16;}
        }
        for(int i=0;i<12;i++){vec4 o=obs[i];if(o.z>0.){vec2 q=vec2(u-o.y,sk-o.x);q.y*=o.w;float l=length(q)-o.z,dn=smoothstep(-1.,2.,q.y);foam+=exp(-abs(l)*mix(2.6,1.1,dn*max(rap,.25)))*smoothstep(.35,.75,.5+.5*rip(p/3.1-vec2(0.,.3*T)).z)*(.9+.9*rap*dn);}}
        float st=.5+.5*rip(vec2(u/4.6,s/34.-T*.62)).z,st2=.5+.5*rip(vec2(u/1.9+.3,s/19.-T*.95)).z;
        foam+=fast*(smoothstep(.50,.72,st)*.75+smoothstep(.54,.76,st2)*.55);sl+=fast*vec2(e.x*.10,b.x*.05);
        // jeram: buih di puncak gelombang dan alur memanjang searah arus
        {float w1=.5+.5*rip(vec2(u/17.+.12*c.x,s/31.-T*.17)).z,w2=.5+.5*rip(vec2(u/5.3+a.x*.10,s/13.-T*.50+a.y*.05)).z,w3=.5+.5*rip(vec2(u/1.9+b.x*.09,s/4.4-T*1.05)).z,tb=w1*.36+w2*.40+w3*.24,cr=smoothstep(.05,.85,E.z/max(E.x,.05)+(tb-.5)*2.2);
          foam+=rap*(cr*smoothstep(.40,.60,tb)*1.05+.42*smoothstep(.53,.66,tb)+.22*cr);foam+=smoothstep(.05,.28,E.x)*.42*smoothstep(.58,.72,tb);
          foam+=fall*(.55+.9*smoothstep(.38,.62,.5+.5*rip(vec2(u/1.3,s/11.-T*1.25)).z));}
        // pusaran: lengan buih melingkar ke tengah yang gelap
        float pit=0.;if(U.w<.5)for(int i=0;i<${NW};i++){vec4 o=wp[i];if(o.z>0.){vec2 q=p-o.yx;float l=length(q),x=l/o.z;if(x<1.35){float an=atan(q.y,q.x),sw=sin(an*3.+log(max(l,.2))*5.2+T*o.w*3.4),k=smoothstep(1.35,.85,x);foam+=k*(smoothstep(.15,.95,sw+.5*(e.z+b.z))*smoothstep(.10,.45,x)*.85+exp(-pow((x-.95)/.16,2.))*.35);vec2 t=vec2(-q.y,q.x)/max(l,.1);sl+=k*(t*cos(an*3.+log(max(l,.2))*5.2+T*o.w*3.4)*.16-q/max(l,.1)*.55*exp(-x*x*5.)*x*4.);pit+=exp(-x*x*22.);}}}
        foam+=smoothstep(2.0,.2,edge+a.z*.9)*(.10+.22*smoothstep(.3,.8,.5+.5*b.z)+.35*rap);
        // hujan: lingkaran kecil di mana-mana
        float rn=SK[5].w;if(rn>.02&&ds<70.){for(int k=0;k<2;k++){vec2 g=(p+float(k)*3.7)*(k==0?1.1:1.9),i=floor(g),f=fract(g)-.5;float h=hh(i+float(k)*9.),t=fract(T*1.5+h*7.),l=length(f-(vec2(hh(i+3.),hh(i+5.))-.5)*.5),z=(l-t*.42)*26.;if(hh(i+floor(T*1.5+h*7.)*1.7)<rn*.85)sl+=normalize(f+.001)*exp(-z*z)*(1.-t)*.55*smoothstep(70.,10.,ds)*sin(z*2.);}sl+=(hh(floor(p*7.)+floor(T*18.))-.5)*.05*rn*near;}
        vec2 ws=sl+S;vec3 n=normalize(vec3(-ws.x*G.x-ws.y*G.y,1.,-ws.x*G.y+ws.y*G.x));
        vec3 r=reflect(-V,n);r.y=max(r.y,.015);r=normalize(r);
        vec4 q=TM*vec4(W+r*38.,1.);vec2 uv=clamp(q.xy/q.w,.002,.998);
        vec3 ref=min(texture2D(R,uv).rgb,vec3(9.));
        // makin jauh dari bidang cermin, makin banyak pantulan langit
        ref=mix(ref,skyBase(r)*mix(.25,.9,sv.y),smoothstep(1.2,5.,abs(W.y-py)+abs(E.z)*.6)*.8);
        float nv=max(dot(n,V),0.),F=.02+.90*pow(1.-nv,4.6);F*=mix(1.,.72,rn*.6);
        float m=max(dot(-V,SUN),0.);
        vec3 am=SK[10].rgb*1.9*sv.y*(1.+SK[8].w*1.5)+SK[9].rgb*.16*max(SUN.y,.05)*sv.x;
        vec3 body=C.rgb*mix(.78,1.22,.5+.5*c.z)*am+SK[9].rgb*vec3(.026,.036,.040)*(C.rgb/.05)*pow(m,5.)*sv.x*.8;
        body=mix(body,vec3(.115,.090,.050)*am*(.6+6.*C.g),smoothstep(6.,0.,edge)*.6);body*=1.-.75*min(pit,1.);
        // punggung gelombang tembus cahaya
        body+=C.rgb*SK[9].rgb*.55*max(E.z,0.)*rap*(.3+pow(m,2.))*sv.x;
        vec3 col=mix(body,ref,F);
        vec3 H=normalize(V+SUN);float nh=max(dot(n,H),0.);
        col+=SK[9].rgb*(pow(nh,1400.)*6.+pow(nh,240.)*mix(.44,.16,smoothstep(.15,.6,SUN.y)))*smoothstep(-1.,2.,edge)*sv.x;
        foam=clamp(foam,0.,1.);
        {vec2 fp=p+ws*1.6;fp.y-=fl*.9*min(1.,rap+fall+fast);float l1=texture2D(L,fp/3.4+a.xy*.05).r,l2=texture2D(L,fp.yx/1.27+b.xy*.06).r,l3=texture2D(L,fp/.71+e.xy*.05).r,la=l1*.5+l2*.34+l3*.16,far=smoothstep(18.,90.,ds);la=mix(la,.62,far*.8);float cut=1.-foam;
          float k=smoothstep(cut-.10,cut+.36,la)*smoothstep(.02,.30,foam);k=max(k*mix(.62,1.,foam),foam*foam*.62);
          vec3 li=SK[10].rgb*.78*sv.y*(1.+SK[8].w*2.)+SK[9].rgb*(.030+.11*max(dot(normalize(n+vec3(e.x,0.,e.y)*.5*near),SUN),0.)+.21*pow(m,4.))*sv.x;
          // air beraerasi: hijau susu di sekitar buih
          col=mix(col,li*(C.rgb*3.2+.10)*1.25,min(1.,foam*1.3)*.62*(.6+.4*la));
          col=mix(col,li*mix(.52,1.18,mix(l3*.6+l2*.4,.7,far)),k*.92);}
        vec3 fd=normalize(-V);col=mix(col,fogCol(vec3(fd.x,.02,fd.z))*mix(.12,1.,smoothstep(0.,.35,sv.y)),fogAmt(-V*ds));
        gl_FragColor=vec4(col,1.);}`});
    this.parts=[];for(let k=0;k<CH.length;k++)this.strip(scene,mat,k)}
  strip(scene,mat,k){const c=CH[k],b=c.b,L=[],step=2,span=96;let P=null;const p=new THREE.Vector3(),out=[];
    const row=i=>{const s=b?sOf(b,i):i+S0,w=c.HW[i],t=c.TH[i],n=w>30?22:14,am=c.AM[i],dy=max(0,c.WY[max(0,i-2)]-c.WY[min(c.N-1,i+2)])/4,wc=tint(s);for(let j=0;j<=14;j++){const u=(j/14*2-1)*(w+5);place(s,u,0,p,k);let e=w-abs(u),cl=-9,pu=u,ps=s;if(!k){const g=isle(s,u);if(g>-30)e=min(e,-g);for(let m=1;m<BR.length;m++){const q=BR[m];if(u*q.u0>0&&(s>q.a&&s<q.a+46||s<q.b&&s>q.b-46))e=max(e,2.4)}}else{const near=i<64||i>c.N-65;if(near){const m=shift(s,u,k,0);let x=1e9;{const M=CH[0],f=clamp(m.s-S0,0,M.N-1)|0;x=M.HW[f]+4.6-abs(m.u)}cl=clamp(x,-9,9);if(x>-6)e=max(e,1.5);const q=sst(64,34,min(i,c.N-1-i));pu=mix(u,m.u,q);ps=mix(s,m.s,q)}}
        P.pos.push(p.x,c.WY[i],p.z);P.su.push(s,u,w,k);P.rt.push(cos(t),sin(t),am,e);P.pq.push(pu,ps,cl);P.wc.push(...wc,sst(.10,.42,dy))}
      const r=P.n++;if(r)for(let j=1;j<=14;j++){const a=r*15+j;P.idx.push(a-1,a,a-15,a-1,a-15,a-16)}};
    for(let i0=0;i0<c.N-1;i0+=span){P={pos:[],su:[],rt:[],wc:[],pq:[],idx:[],n:0};for(let i=i0;i<=min(i0+span,c.N-1);i+=step)row(i);if(P.n<2)continue;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P.pos,3));g.setAttribute('su',new THREE.Float32BufferAttribute(P.su,4));g.setAttribute('rt',new THREE.Float32BufferAttribute(P.rt,4));g.setAttribute('wc',new THREE.Float32BufferAttribute(P.wc,4));g.setAttribute('pq',new THREE.Float32BufferAttribute(P.pq,3));g.setIndex(P.idx);g.computeBoundingSphere();g.boundingSphere.radius+=2;const m=new THREE.Mesh(g,mat);m.matrixAutoUpdate=false;scene.add(m);this.parts.push(m)}}
  clear(){this.trail.fill(-999);this.tt.needsUpdate=true}
  // haluan perahu i baru lewat di s, geser u, saat T, di saluran k
  stamp(i,from,to,u,T,pw,k=0){for(let c=Math.ceil((from+2048)/2);c<=(to+2048)/2;c++){const o=(i*NT+(c&1023))*4;this.trail[o]=u;this.trail[o+1]=T;this.trail[o+2]=pw;this.trail[o+3]=k}this.tt.needsUpdate=true}
  // gambar dunia sekali lagi dari bawah permukaan setinggi y
  reflect(renderer,scene,cam,hide,y){const v=this.vc,f=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),up=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion);this.u.py.value=y;
    v.position.set(cam.position.x,2*y-cam.position.y,cam.position.z);v.up.set(-up.x,up.y,-up.z);v.lookAt(cam.position.x+f.x,2*y-cam.position.y-f.y,cam.position.z+f.z);
    v.projectionMatrix.copy(cam.projectionMatrix);v.updateMatrixWorld();v.matrixWorldInverse.copy(v.matrixWorld).invert();
    this.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    // bidang dekat dimiringkan supaya yang di bawah air tidak ikut
    const pl=new THREE.Plane(new THREE.Vector3(0,1,0),.02-y).applyMatrix4(v.matrixWorldInverse),c=new THREE.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),e=v.projectionMatrix.elements;
    v.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
    const Q=new THREE.Vector4((Math.sign(c.x)+e[8])/e[0],(Math.sign(c.y)+e[9])/e[5],-1,(1+e[10])/e[14]);c.multiplyScalar(2/c.dot(Q));e[2]=c.x;e[6]=c.y;e[10]=c.z+1;e[14]=c.w;
    const was=hide.map(o=>o.visible);hide.forEach(o=>o.visible=false);for(const m of this.parts)m.visible=false;const sh=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;
    renderer.setRenderTarget(this.rt);renderer.clear();renderer.render(scene,v);renderer.setRenderTarget(null);
    renderer.shadowMap.autoUpdate=sh;for(const m of this.parts)m.visible=true;hide.forEach((o,i)=>o.visible=was[i]);
  }
}
