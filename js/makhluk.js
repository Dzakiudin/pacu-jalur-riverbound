// Makhluk roh: naga bermahkota, harimau, buaya, dan elang. Semuanya dibentuk di sini dari kapsul yang dilebur jadi satu kulit,
// lalu diberi tulang supaya bisa bergerak. Tidak ada berkas model yang diunduh. Semua menghadap -z, sama seperti perahu.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {SKY,U} from './cahaya.js';
import {clamp,mix,sst,sin,cos,PI,max,min,abs} from './river.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),MAXB=24;
// ---------- kulit dari kapsul: B = [tulang, titik a, titik b, jari-jari a, jari-jari b, [skala x, y, z]?]
export function kulit(B,h,k){const P=B.map(([t,a,b,ra,rb,g=[1,1,1]])=>{const d=[0,1,2].map(i=>(b[i]-a[i])*g[i]);return{t,a,d,g,ra,rb,l:max(1e-6,d[0]**2+d[1]**2+d[2]**2),q:1/max(...g)}}),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
  B.forEach(([,a,b,ra,rb,g=[1,1,1]])=>{for(let i=0;i<3;i++){lo[i]=min(lo[i],a[i]-ra/g[i],b[i]-rb/g[i]);hi[i]=max(hi[i],a[i]+ra/g[i],b[i]+rb/g[i])}});
  const one=(c,x,y,z)=>{const px=(x-c.a[0])*c.g[0],py=(y-c.a[1])*c.g[1],pz=(z-c.a[2])*c.g[2],t=clamp((px*c.d[0]+py*c.d[1]+pz*c.d[2])/c.l),a=px-c.d[0]*t,b=py-c.d[1]*t,e=pz-c.d[2]*t;return(Math.sqrt(a*a+b*b+e*e)-c.ra-(c.rb-c.ra)*t)*c.q};
  const D=(x,y,z)=>{let r=9;for(const c of P){const q=one(c,x,y,z),e=max(k-abs(r-q),0)/k;r=min(r,q)-e*e*k*.25}return r};
  const o=lo.map(v=>v-h*3),N=hi.map((v,i)=>((Math.ceil((v+h*3-o[i])/h)>>2)+1)*4+1),[X,Y,Z]=N,F=new Float32Array(X*Y*Z).fill(9),at=(i,j,l)=>i+X*(j+Y*l);
  // hanya hitung di sekitar kulitnya
  for(let l=0;l<Z-1;l+=4)for(let j=0;j<Y-1;j+=4)for(let i=0;i<X-1;i+=4){if(abs(D(o[0]+(i+2)*h,o[1]+(j+2)*h,o[2]+(l+2)*h))>h*4.2)continue;for(let c=0;c<5;c++)for(let b=0;b<5;b++)for(let a=0;a<5;a++){const q=at(i+a,j+b,l+c);if(F[q]===9)F[q]=D(o[0]+(i+a)*h,o[1]+(j+b)*h,o[2]+(l+c)*h)}}
  const I=new Int32Array(X*Y*Z).fill(-1),pos=[],ix=[],C=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let l=0;l<Z-1;l++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){const v=[];let m=0;for(let q=0;q<8;q++){v[q]=F[at(i+(q&1),j+(q>>1&1),l+(q>>2))];if(v[q]<0)m|=1<<q}if(!m||m===255)continue;let x=0,y=0,z=0,n=0;for(const[a,b]of C){if((v[a]<0)===(v[b]<0))continue;const t=v[a]/(v[a]-v[b]);x+=mix(a&1,b&1,t);y+=mix(a>>1&1,b>>1&1,t);z+=mix(a>>2,b>>2,t);n++}I[at(i,j,l)]=pos.length/3;pos.push(o[0]+(i+x/n)*h,o[1]+(j+y/n)*h,o[2]+(l+z/n)*h)}
  const quad=(a,b,c,d,f)=>{if(min(a,b,c,d)<0)return;f?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c)};
  for(let l=1;l<Z-1;l++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const s=F[at(i,j,l)]<0;if(s!==F[at(i+1,j,l)]<0)quad(I[at(i,j-1,l-1)],I[at(i,j,l-1)],I[at(i,j,l)],I[at(i,j-1,l)],s);if(s!==F[at(i,j+1,l)]<0)quad(I[at(i-1,j,l-1)],I[at(i-1,j,l)],I[at(i,j,l)],I[at(i,j,l-1)],s);if(s!==F[at(i,j,l+1)]<0)quad(I[at(i-1,j-1,l)],I[at(i,j-1,l)],I[at(i,j,l)],I[at(i-1,j,l)],s)}
  const n=pos.length/3,nor=[],si=[],sw=[],e=h*.5,T=[...new Set(P.map(c=>c.t))];
  for(let i=0;i<n;i++){let[x,y,z]=pos.slice(i*3,i*3+3),g;for(let q=0;q<2;q++){const d=D(x,y,z);g=[D(x+e,y,z)-D(x-e,y,z),D(x,y+e,z)-D(x,y-e,z),D(x,y,z+e)-D(x,y,z-e)];const m=Math.hypot(...g)||1;g=g.map(v=>v/m);x-=g[0]*d;y-=g[1]*d;z-=g[2]*d}pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;nor.push(...g);
    const w=T.map(t=>[t,min(...P.filter(c=>c.t===t).map(c=>one(c,x,y,z)))]).sort((a,b)=>a[1]-b[1]).slice(0,4),d0=w[0][1];while(w.length<4)w.push([0,9]);const q=w.map(([,d])=>Math.exp(-(d-d0)/(k*.55))),sm=q.reduce((a,b)=>a+b);si.push(...w.map(a=>a[0]));sw.push(...q.map(v=>v/sm))}
  return geo(pos,nor,ix,si,sw,Array(n).fill(0),Array(n*2).fill(0))}
// rahang bawah (tulang t) dibuat terpisah, supaya mulutnya terbuka dan kulitnya tidak melar
const berahang=(K,t,h,k)=>[kulit(K.filter(c=>c[0]!==t),h,k),kulit(K.filter(c=>c[0]===t),h*.8,k*.7)];
function geo(p,n,ix,si,sw,jn,uv){const g=new THREE.BufferGeometry(),A=(k,a,s)=>g.setAttribute(k,new THREE.Float32BufferAttribute(a,s));A('position',p,3);A('normal',n,3);A('si',si,4);A('sw',sw,4);A('jn',jn,1);A('uv',uv,2);g.setIndex(ix);return g}
// bagian keras (gigi, tanduk, mata, bulu) menempel pada satu tulang. jenis: 1 emas atau tulang, 2 mata, 3 sirip, 4 kumis, 5 bulu
export function tempel(g,t,jenis,M){g=g.index?g:mergeIdx(g);if(M)g.applyMatrix4(M);const n=g.attributes.position.count,o=geo(g.attributes.position.array,g.attributes.normal.array,[...g.index.array],Array.from({length:n*4},(_,i)=>i%4?0:t),Array.from({length:n*4},(_,i)=>i%4?0:1),Array(n).fill(jenis),g.attributes.uv?g.attributes.uv.array:Array(n*2).fill(0));return o}
const mergeIdx=g=>{g.setIndex([...Array(g.attributes.position.count).keys()]);return g};
// kerucut dari pangkal ke ujung, melengkung sedikit
const taring=(a,b,r,bend=[0,0,0],n=7)=>{const N=5,p=[],no=[],ix=[],uv=[],A=V(...a),D=V(...b).sub(A),x=V(abs(D.y)>abs(D.x)?1:0,abs(D.y)>abs(D.x)?0:1,0).cross(D).normalize(),y=D.clone().cross(x).normalize();for(let i=0;i<=N;i++){const t=i/N,c=A.clone().addScaledVector(D,t).addScaledVector(V(...bend),t*t),q=r*(1-t*.96);for(let j=0;j<n;j++){const f=j/n*2*PI,d=x.clone().multiplyScalar(cos(f)).addScaledVector(y,sin(f));p.push(c.x+d.x*q,c.y+d.y*q,c.z+d.z*q);no.push(d.x,d.y,d.z);uv.push(j/n,t);if(i){const k=i*n+j,l=i*n+(j+1)%n;ix.push(k-n,l-n,k,l-n,l,k)}}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);return g};
const bola=(c,r)=>new THREE.SphereGeometry(r,14,10).translate(...c);
// mata berbentuk buah badam yang miring, dan pupilnya
const mata=(c,r,s,miring=.32,y=.70)=>new THREE.SphereGeometry(r,18,12).scale(1,y,1).rotateZ(s*miring).translate(...c),pupil=(c,rx,ry,s,miring=.1)=>new THREE.SphereGeometry(1,10,8).scale(rx,ry,rx).rotateZ(s*miring).translate(...c);
// daun pipih runcing: bulu sayap, sirip, dan daun mahkota. arah: ke ujung, sisi: ke samping
function daun(c,arah,sisi,l,w,lengkung=0,tajam=.55,n=6){const p=[],no=[],uv=[],ix=[],A=V(...arah).normalize(),S=V(...sisi).normalize(),N=S.clone().cross(A).normalize();for(let i=0;i<=n;i++){const t=i/n,b=w*Math.pow(sin(PI*Math.pow(clamp(t*.94+.06),tajam)),.8)*(t>.999?.02:1);for(const s of[-1,0,1]){const q=V(...c).addScaledVector(A,l*t).addScaledVector(S,s*b).addScaledVector(N,lengkung*t*t*l-abs(s)*b*.10);p.push(q.x,q.y,q.z);no.push(N.x+S.x*s*.25,N.y+S.y*s*.25,N.z+S.z*s*.25);uv.push(s*.5+.5,t)}if(i){const k=i*3;ix.push(k-3,k-2,k,k-2,k+1,k,k-2,k-1,k+1,k-1,k+2,k+1)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);return g}
const kiriKanan=f=>[-1,1].flatMap(f);

// ---------- bahan roh: badan gelap tembus cahaya, tepi menyala, dan tenaga yang mengalir di kulitnya
const NOISE=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export const GLSLN=NOISE;
const FS=SKY+NOISE+`varying vec3 W,N,P;varying vec2 q;varying float K;uniform vec3 C1,C2,C3;uniform float T,ada,pola,nyala,tembus,lubang;
  // sisik: barisan setengah lingkaran yang saling menindih
  float sisik(vec2 p){p.x+=.5*mod(floor(p.y),2.);vec2 f=fract(p)-vec2(.5,.0);float d=length(f*vec2(1.,.92));return smoothstep(.62,.46,d)*(.45+.55*smoothstep(.0,.55,d));}
  void main(){vec3 v=W-cameraPosition,Vd=normalize(v);vec3 n=normalize(N);if(dot(n,Vd)>0.)n=-n;float nv=max(-dot(n,Vd),0.),fr=pow(1.-nv,2.6);
    float ns=n3(P*2.6+vec3(0.,-T*.35,T*.6)),nb=n3(P*6.5+vec3(T*.4,0.,T*1.1)),ds=ns*.65+nb*.35;if(ds>ada*1.25-.02)discard;float tepi=smoothstep(.16,0.,ada*1.25-ds)*step(ada,.98);
    vec2 sv=svis(W);vec3 am=SK[10].rgb*1.15*sv.y+SK[9].rgb*max(dot(n,SUN),0.)*.34*sv.x;
    float alir=pow(max(0.,1.-abs(n3(P*1.7+vec3(0.,T*.25,T*.9))-.5)*7.),2.),mk=0.;vec3 b=C1,e=vec3(0.);float a=tembus;
    if(K<.5){if(pola<.5){float s=sisik(vec2(q.x*26.,q.y));mk=s*(.45+.9*fr);b*=.55+.7*s;}
      else if(pola<1.5){float x=abs(P.x),kp=smoothstep(-1.06,-1.16,P.z)*step(1.42,P.y),w=P.z*27.+P.y*(P.y<.86?24.:2.)+4.6*n3(P*vec3(3.,1.5,3.6))+1.6*n3(P*8.),lo=(1.-smoothstep(.98,1.10,P.y+.10*n3(P*9.)))*smoothstep(.30,.12,x)*step(-.9,P.z)+(1.-smoothstep(.10,.20,P.y));lo=clamp(lo,0.,1.);
        float g=smoothstep(.30,.52,sin(w)+.5*(n3(P*5.)-.5)-.55*lo-.25*smoothstep(1.25,1.0,P.y)*step(.86,P.y));
        // muka: moncong, pipi, dan atas mata putih; kening bergaris melengkung; pipi bergaris miring
        float pm=smoothstep(.185,.150,length(vec3(x-.055,(P.y-1.745)*1.15,(P.z+1.70)*.8))),al=smoothstep(1.,.72,length(vec2((x-.150)/.078,(P.y-2.066-.25*(x-.15))/.036)))*step(P.z,-1.38),pp=smoothstep(.17,.23,x)*smoothstep(1.90,1.80,P.y),lm=clamp(max(max(pm,al),max(pp,smoothstep(1.70,1.66,P.y))),0.,1.);
        float gk=smoothstep(.10,.38,sin((P.y+P.z*.55)*82.-x*x*120.+1.4*n3(P*9.)))*smoothstep(2.015,2.05,P.y-.12*x)*smoothstep(.25,.18,x)*step(.012,x+.4*max(0.,2.1-P.y)),gp=smoothstep(.25,.5,sin(P.y*52.+x*46.+2.*n3(P*7.)))*smoothstep(.185,.235,x)*smoothstep(2.04,1.98,P.y),gh=smoothstep(.11,.09,abs(x-.02))*0.;
        lo=mix(lo,lm,kp);g=mix(g,clamp(gk+gp+gh,0.,1.)*(1.-pm)*(1.-al*.8),kp);b=mix(mix(C2*.62,C3*.72,lo),vec3(.035,.012,.004),g);e+=C2*.07*(1.-g)*(1.-lo)+C3*.03*lo+C2*g*alir*1.2;mk=0.;a=.97;{float m=max(smoothstep(.092,.074,length(vec3((x-.140-.10*(P.y-1.965))*.86,(P.y-1.965)*1.35,P.z+1.60))),smoothstep(.062,.050,length(vec3(x*.72,(P.y-1.868)*1.1,(P.z+1.83)*.7))));m=max(m,smoothstep(.013,.006,x)*smoothstep(1.86,1.84,P.y)*step(1.69,P.y)*step(P.z,-1.72));b=mix(b,vec3(.02,.006,.003),m);e*=1.-m;fr*=1.-m;}e+=C2*fr*.4-C2*(fr*2.1+alir*.85)*.45*(1.-g);}
      else if(pola<2.5){float s=max(sisik(vec2(atan(P.x,P.y-.4)*5.,P.z*4.5)),0.);mk=s*(.3+.7*fr);b*=.6+.6*s;fr*=.62;if(lubang>0.){float m=smoothstep(.075,.045,length(vec3(abs(P.x)-.245,P.y-.285,(P.z+2.17)*.8)));b*=1.-m;fr*=1.-m;mk*=1.-m;}}
      else{float s=sisik(vec2(atan(P.x,P.y-.05)*4.,P.z*7.));mk=s*(.35+.6*fr);b*=.6+.7*s;float kp=smoothstep(-.80,-.98,P.z);b=mix(b,C3*(.45+.25*s),kp);mk*=1.-.7*kp;e+=C3*.10*kp;}
      e+=C2*(fr*2.1+alir*.85+mk*.9)+C3*fr*fr*1.6;a=pola>.5&&pola<1.5?.985:mix(tembus,1.,max(fr,mk*.5));}
    else if(K<1.5){b=C3*.55;e+=C3*(.55+1.4*fr+.5*alir);a=.97;}
    else if(K<2.5){b=vec3(0.);e+=mix(C2*2.6,C3*5.5,smoothstep(.35,.85,nv));a=1.;}
    else if(K<3.5){float g=.5+.5*sin(q.y*26.-T*5.);b=C1;e+=C2*(.7+1.6*q.y*g+1.5*smoothstep(.75,1.,abs(q.x*2.-1.)));a=mix(.85,.12,q.y);}
    else if(K<4.5){b=C2*.4;e+=C2*2.2+C3*q.y*2.;a=.9*(1.-q.y*.7);}
    else if(K>7.5){b=C2*.75;e+=C2*(.18+.9*fr);a=1.;}
    else if(K>6.5){b=vec3(.012,.006,.004);a=1.;}
    else if(K>5.5){b=mix(C2*.62,C3*.78,smoothstep(.10,.60,q.y));e+=C2*.35*fr+C3*.05;a=.985;}
    else{float s=abs(q.x*2.-1.),br=.5+.5*sin((q.y*30.-s*9.));b=C1*(.7+.5*br);e+=C2*(.35*br+1.5*smoothstep(.12,.0,s)+1.1*smoothstep(.72,1.,s)+fr*.7+.7*alir)+C3*smoothstep(.72,1.,q.y)*1.6;a=mix(tembus,1.,.35);}
    vec3 c=b*am*(1.+.5*fr)+e*nyala;c+=C3*tepi*6.;a=max(a,tepi);float f=fogAmt(v);c=mix(c,fogCol(Vd)*a,f*.75);gl_FragColor=vec4(c*mix(1.,a,.35),a);}`;
const kepala=`uniform float T,ayun;varying vec3 W,N,P;varying vec2 q;varying float K;`;
const VS=kepala+`uniform mat4 B[${MAXB}];attribute vec4 si,sw;attribute float jn;void main(){mat4 m=B[int(si.x+.5)]*sw.x+B[int(si.y+.5)]*sw.y+B[int(si.z+.5)]*sw.z+B[int(si.w+.5)]*sw.w;q=uv;K=jn;vec3 p=position;
  if(jn>2.5&&jn<4.5){float k=uv.y*uv.y;p+=vec3(sin(T*4.+uv.y*5.+position.x*2.),cos(T*3.1+uv.y*4.),0.)*k*ayun;}
  P=position;vec4 w=modelMatrix*(m*vec4(p,1.));W=w.xyz;N=mat3(modelMatrix)*(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
// badan naga: tabung yang mengikuti titik-titik lintasannya
const NT=28,VT=kepala+`uniform vec4 J[${NT}];uniform vec3 JN[${NT}];attribute float jn;vec4 cr(float t){float x=clamp(t,0.,.9999)*float(${NT-1}),f=fract(x);int i=int(x);vec4 a=J[max(i-1,0)],b=J[i],c=J[min(i+1,${NT-1})],d=J[min(i+2,${NT-1})];return .5*((2.*b)+(-a+c)*f+(2.*a-5.*b+4.*c-d)*f*f+(-a+3.*b-3.*c+d)*f*f*f);}
  void main(){float t=position.z,x=t*float(${NT-1});int i=int(min(x,${NT-1}.-.001));vec4 c=cr(t);vec3 tg=normalize(cr(min(t+.012,1.)).xyz-cr(max(t-.012,0.)).xyz);vec3 u=normalize(mix(JN[i],JN[min(i+1,${NT-1})],fract(x)));u=normalize(u-tg*dot(u,tg));vec3 s=cross(tg,u);
    vec3 d=s*position.x+u*position.y;float r=c.w;W=c.xyz+d*r;if(jn>2.5)W+=s*sin(T*5.-t*40.)*r*.35*uv.y*uv.y;N=jn>2.5?s:normalize(d);q=jn>2.5?uv:vec2(uv.x,t*150.);K=jn;P=vec3(position.xy*r,t*26.);gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`;
export const WARNA={ // badan, tenaga, sorot
  air:['#0a3f4a','#2fd6e6','#d8fff6'],giok:['#0b3d26','#35e08a','#f6ffc8'],belang:['#3a1604','#ff7a16','#fff0d2'],emas:['#5a2a06','#ffa928','#fff2c0'],bara:['#3d0d08','#ff5a1e','#ffe0a0'],putih:['#4a5a66','#bfe6ff','#ffffff'],ungu:['#2a1048','#b06cff','#ffe6ff'],rawa:['#0d2a2e','#48e0c4','#eafff0'],malam:['#0a1030','#5c86ff','#eaf2ff']};
export const warna3=n=>(Array.isArray(n)?n:WARNA[n]||WARNA.air).map(c=>new THREE.Color(c));
const bahan=(vs,pola,w,o={})=>{const[C1,C2,C3]=warna3(w);return new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:FS,side:THREE.DoubleSide,transparent:true,depthWrite:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{...U,T:{value:0},ada:{value:0},pola:{value:pola},nyala:{value:1},tembus:{value:.82},ayun:{value:.12},lubang:{value:0},C1:{value:C1},C2:{value:C2},C3:{value:C3},...o}})};

export class Makhluk{
  // tulang: [induk, titik putar]. pola: 0 sisik tabung, 1 belang, 2 sisik badan, 3 bulu
  constructor(g,tulang,pola,w){this.tulang=tulang.map(([p,a])=>({p,a:V(...a)}));this.r=tulang.map(()=>[0,0,0]);this.M=Array.from({length:MAXB},()=>new THREE.Matrix4());this.g=new THREE.Group();this.m=bahan(VS,pola,w,{B:{value:this.M}});const q=this.kulit=new THREE.Mesh(g,this.m);q.frustumCulled=false;q.renderOrder=56;this.g.add(q);this.g.visible=false;this.e=new THREE.Euler();this.a=new THREE.Matrix4()}
  warna(w){const[a,b,c]=warna3(w),u=this.m.uniforms;u.C1.value.copy(a);u.C2.value.copy(b);u.C3.value.copy(c);return this}
  set ada(v){this.m.uniforms.ada.value=v;this.g.visible=v>.01}get ada(){return this.m.uniforms.ada.value}
  // hitung tulang dari putaran di this.r
  kirim(T){this.m.uniforms.T.value=T;const{M,a,e}=this;this.tulang.forEach((b,i)=>{const r=this.r[i],m=M[i];m.makeTranslation(b.a.x,b.a.y,b.a.z).multiply(a.makeRotationFromEuler(e.set(r[0],r[1],r[2],'YXZ'))).multiply(a.makeTranslation(-b.a.x,-b.a.y,-b.a.z));if(b.p>=0)m.premultiply(M[b.p])})}
  titik(i,x,y,z,o=V(0,0,0)){return this.g.localToWorld(o.set(x,y,z).applyMatrix4(this.M[i]))}
}
// ---------- naga bermahkota, seperti naga di ukiran Melayu dan Jawa: ular besar tanpa kaki, bermahkota emas
let gNaga=null,gTubuh=null;
export class Naga extends Makhluk{
  static bangun(){const K=[[0,[0,.2,.1],[0,.25,-.9],.60,.50],[0,[0,.20,-.9],[0,.10,-2.08],.44,.27,[.94,1.14,1]],[0,[0,.44,-1.0],[0,.33,-1.98],.15,.085],[0,[0,0,.1],[0,-.05,.9],.62,.66]];
    kiriKanan(s=>[K.push([0,[s*.34,.60,-.70],[s*.26,.46,-1.45],.14,.08],[0,[s*.44,.02,-.30],[s*.40,-.02,-.62],.30,.22],[0,[s*.13,.27,-1.94],[s*.21,.28,-2.10],.095,.080],[0,[s*.12,.06,-2.08],[s*.20,.05,-1.70],.13,.12])]);K.push([1,[0,-.30,-.25],[0,-.34,-1.95],.30,.19],[1,[0,-.40,-1.9],[0,-.44,-2.0],.17,.14]);
    const L=berahang(K,1,.055,.16),T=(...a)=>tempel(taring(...a.slice(1)),a[0],1);
    kiriKanan(s=>{L.push(T(0,[s*.20,.0,-2.1],[s*.21,-.46,-2.16],.075,[0,0,.08]),T(1,[s*.14,-.26,-1.95],[s*.15,.10,-2.02],.06,[0,0,.05]));for(let i=0;i<6;i++){const z=-1.85+i*.20;L.push(T(0,[s*(.24+.022*i),.0,z],[s*(.25+.022*i),-.20,z-.02],.045),T(1,[s*(.15+.02*i),-.20,z+.06],[s*(.16+.02*i),-.04,z+.05],.036))}
      L.push(tempel(mata([s*.405,.40,-1.13],.150,s,.30,.74),0,2),tempel(pupil([s*.470,.405,-1.235],.030,.090,s,.12),0,7),tempel(taring([s*.36,.62,-.35],[s*.62,1.25,.75],.13,[s*-.10,.25,.2],9),0,1));
      // sirip telinga dan surai menyala
      for(let i=0;i<5;i++)L.push(tempel(daun([s*.52,.28-.12*i,-.15+.05*i],[s*(.85-.06*i),.75-.38*i,1.0],[0,1,-.4],1.35-.12*i,.20,.05),0,3));
      const w=[];for(let i=0;i<=9;i++){const t=i/9;w.push(V(s*(.18+1.05*t),.18+.55*sin(t*2.6),-2.15-.5*sin(t*2)+1.6*t*t))}const tb=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(w),22,.032,5),u=tb.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i),u.getX(i));L.push(tempel(tb,0,4));return[]});
    // mahkota: tiga susun daun emas dan satu permata
    const mh=(n,r,y,z,l,w,c)=>{for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*PI*1.25;L.push(tempel(daun([sin(a)*r,y,z+cos(a)*r*.55],[sin(a)*c,1,cos(a)*c*.8],[cos(a),0,-sin(a)],l*(1-.35*abs(a)/2),w,-.12,.45),0,1))}};mh(9,.44,.66,-.42,.62,.13,.55);mh(7,.32,.76,-.36,.95,.13,.32);L.push(tempel(taring([0,.34,-2.0],[0,.80,-2.36],.085,[0,.22,.30],8),0,1),tempel(taring([0,.80,-.40],[0,2.05,-.22],.17,[0,.0,.22],9),0,1),tempel(bola([0,.86,-.72],.11),0,2));
    return mergeGeometries(L)}
  static tubuh(){const p=[],n=[],ix=[],uv=[],jn=[],S=132,R=14;for(let i=0;i<=S;i++)for(let j=0;j<=R;j++){const a=j/R*2*PI;p.push(sin(a)*.92,cos(a),i/S);n.push(0,0,1);uv.push(j/R*.5,0);jn.push(0);if(i&&j){const k=i*(R+1)+j;ix.push(k-R-2,k-R-1,k,k-R-2,k,k-1)}}
    // sirip punggung seperti lidah api
    const b=p.length/3,F=S*2;for(let i=0;i<=F;i++){const t=i/F,c=(t*38)%1,h=.95+1.5*Math.pow(1-abs(c-.35)/.65,1.6)*(1-.5*t);for(let j=0;j<3;j++){p.push(0,mix(.9,h+.35,j/2),max(0,t-.006*j));n.push(0,0,1);uv.push(.5+.4*(c-.5),j/2);jn.push(3)}if(i)for(let j=0;j<2;j++){const k=b+i*3+j;ix.push(k-3,k-2,k,k-2,k+1,k)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('jn',new THREE.Float32BufferAttribute(jn,1));g.setIndex(ix);return g}
  constructor(w='air'){super(gNaga||(gNaga=Naga.bangun()),[[-1,[0,0,0]],[0,[0,-.12,-.15]]],2,w);this.m.uniforms.lubang.value=1;this.J=Array.from({length:NT},()=>new THREE.Vector4());this.JN=Array.from({length:NT},()=>V(0,1,0));const m=this.mt=bahan(VT,0,w,{J:{value:this.J},JN:{value:this.JN}});for(const k of['C1','C2','C3','T','ada','nyala','tembus'])m.uniforms[k]=this.m.uniforms[k];this.badan=new THREE.Mesh(gTubuh||(gTubuh=Naga.tubuh()),m);this.badan.frustumCulled=false;this.badan.renderOrder=55;this.badan.visible=false;this.besar=1;this.arah=V(0,0,-1);this.P=Array.from({length:NT},()=>V(0,0,0));this.b=new THREE.Matrix4();this.x=V(0,0,0);this.y=V(0,1,0);this.z=V(0,0,0)}
  pasang(scene){scene.add(this.g,this.badan);return this}
  // jalan(k,o): tempat titik badan ke-k (0 = kepala, 1 = ujung ekor) di dunia. buka: mulut 0..1, putar: miring kepala
  ikut(T,jalan,buka=0,r=.62,condong=0){const{P,J,JN}=this,B=this.besar;for(let i=0;i<NT;i++){jalan(i/(NT-1),P[i]);const t=i/(NT-1);J[i].set(P[i].x,P[i].y,P[i].z,B*r*sst(-.02,.05,t+.03)*(1-Math.pow(t,2.2)*.93)*(1+.12*sin(PI*min(1,t*2.2))))}
    // rangka badan: arah atas dibawa sepanjang lintasan supaya tidak terpelintir
    const u=this.y.set(0,1,0),d=this.x;for(let i=0;i<NT;i++){d.subVectors(P[max(0,i-1)],P[min(NT-1,i+1)]).normalize();u.addScaledVector(d,-u.dot(d));if(u.lengthSq()<1e-4)u.set(1,0,0);u.normalize();u.y+=.06;JN[i].copy(u)}
    // kepala menghadap arah geraknya, sedikit ke bawah
    const f=this.z.subVectors(P[0],P[2]).normalize();this.arah.copy(f);const up=JN[1].clone().addScaledVector(f,-JN[1].dot(f)).normalize(),s=f.clone().cross(up),m=this.b.makeBasis(s,up,f.clone().negate());this.g.quaternion.setFromRotationMatrix(m);this.g.position.copy(P[0]).addScaledVector(f,-.25*B);this.g.scale.setScalar(B);this.r[0][0]=condong;this.r[1][0]=buka*.62;this.r[0][0]+=buka*-.18;this.kirim(T);this.badan.visible=this.g.visible}
}
// ---------- harimau
let gHarimau=null;const HB=[[-1,[0,1.25,.8]],[0,[0,1.3,.05]],[1,[0,1.5,-.70]],[2,[0,1.80,-1.14]],[3,[0,1.74,-1.30]]];
for(const s of[1,-1])HB.push([1,[s*.27,1.25,-.62]],[HB.length,[s*.30,.72,-.55]],[HB.length+1,[s*.30,.22,-.68]]);
for(const s of[1,-1])HB.push([0,[s*.26,1.18,.80]],[HB.length,[s*.32,.72,.62]],[HB.length+1,[s*.32,.36,1.0]]);
HB.push([0,[0,1.36,1.10]],[17,[0,1.05,1.58]],[18,[0,.86,2.08]],[19,[0,.98,2.56]]);
export class Harimau extends Makhluk{
  static bangun(){const K=[[0,[0,1.24,.95],[0,1.20,.55],.33,.36],[1,[0,1.19,.35],[0,1.24,-.55],.36,.43],[2,[0,1.42,-.62],[0,1.74,-1.08],.36,.30],[3,[0,1.92,-1.22],[0,1.90,-1.36],.30,.27],[3,[0,1.81,-1.42],[0,1.80,-1.62],.18,.14],[3,[0,2.01,-1.46],[0,1.90,-1.77],.095,.062],[3,[-.03,1.872,-1.79],[.03,1.872,-1.79],.048,.048],[4,[0,1.645,-1.34],[0,1.615,-1.66],.13,.085]];
    [1,-1].forEach((s,i)=>{const a=5+i*3,b=11+i*3;K.push([1,[s*.20,1.36,-.52],[s*.22,1.2,-.58],.27,.24],[3,[s*.20,1.80,-1.26],[s*.19,1.77,-1.40],.175,.12],[3,[s*.055,2.028,-1.545],[s*.205,2.078,-1.45],.030,.036],[3,[s*.075,1.765,-1.68],[s*.070,1.750,-1.74],.098,.088],[3,[s*.21,2.13,-1.16],[s*.245,2.235,-1.13],.095,.075],[a,[s*.27,1.18,-.6],[s*.30,.72,-.55],.21,.135],[a+1,[s*.30,.72,-.55],[s*.30,.22,-.68],.135,.09],[a+2,[s*.30,.12,-.70],[s*.30,.09,-.86],.115,.105],[b,[s*.24,1.14,.80],[s*.32,.72,.62],.29,.16],[b+1,[s*.32,.72,.62],[s*.32,.36,1.0],.135,.08],[b+2,[s*.32,.36,1.0],[s*.32,.10,.86],.075,.08],[b+2,[s*.32,.09,.82],[s*.32,.08,.70],.10,.095])});
    [[17,[0,1.36,1.10],[0,1.05,1.58],.085,.075],[18,[0,1.05,1.58],[0,.86,2.08],.075,.068],[19,[0,.86,2.08],[0,.98,2.56],.068,.062],[20,[0,.98,2.56],[0,1.26,2.88],.062,.07]].forEach(k=>K.push(k));
    const L=berahang(K,4,.036,.10),T=(...a)=>tempel(taring(...a.slice(1)),a[0],1);kiriKanan(s=>{L.push(tempel(mata([s*.142,1.960,-1.572],.060,s,.42,.60),3,2),tempel(pupil([s*.153,1.960,-1.614],.019,.026,s),3,7),T(3,[s*.082,1.70,-1.77],[s*.084,1.535,-1.79],.029,[0,0,.04]),T(4,[s*.058,1.66,-1.70],[s*.060,1.79,-1.725],.025));for(let i=0;i<3;i++)L.push(T(3,[s*(.10+.012*i),1.70,-1.68+i*.07],[s*(.10+.012*i),1.635,-1.68+i*.07],.018));
      // cakar, surai pipi, dan kumis
      for(const[t,z]of[[s>0?7:10,-.93],[s>0?13:16,.61]])for(let i=-1;i<2;i++)L.push(T(t,[s*.31+i*.055,.10,z],[s*.31+i*.06,.03,z-.11],.020));for(let k=0;k<2;k++)for(let i=0;i<8;i++){const t=i/7,a=mix(.42,-1.15,t);L.push(tempel(daun([s*(mix(.27,.20,t)-.02*k),1.93-.30*t,-1.27+.09*k],[s*cos(a)*.62,sin(a)*.72,.62+.3*k],[-sin(a)*s,cos(a),0],mix(.20,.34,sin(PI*min(1,t*.8+.2)))*(1+.25*k),.052,.10,.5),3,6))}
      for(let i=0;i<3;i++){const y=1.77-.03*i,c=new THREE.CatmullRomCurve3([V(s*.15,y,-1.72),V(s*.36,y+.05-.05*i,-1.68),V(s*.58,y-.03-.08*i,-1.52)]),tb=new THREE.TubeGeometry(c,8,.006,4),u=tb.attributes.uv;for(let j=0;j<u.count;j++)u.setXY(j,u.getY(j),u.getX(j));L.push(tempel(tb,3,4))}return[]});return mergeGeometries(L)}
  constructor(w='belang'){super(gHarimau||(gHarimau=Harimau.bangun()),HB,1,w);this.m.uniforms.ayun.value=.03}
  pasang(scene){scene.add(this.g);return this}
  // lari: f = langkah (1 = satu putaran), k = seberapa kencang 0..1, mulut 0..1, toleh kiri kanan
  lari(T,f,k=1,mulut=0,toleh=0,o={}){const r=this.r,a=f*2*PI,s=sin(a),c=cos(a),K=(i,x,y=0,z=0)=>{r[i][0]=x;r[i][1]=y;r[i][2]=z};this.naik=k*(.14*sin(a+.6)+.10);
    K(0,k*.22*s,0,0);K(1,k*-.34*sin(a+.35),toleh*.12,0);K(2,k*.10*c-.05+(o.leher||0),toleh*.35,0);K(3,k*-.06*s+.05+(o.kepala||0),toleh*.45,0);K(4,mulut*.75);
    // depan lalu belakang, kiri dan kanan sedikit bergantian
    [[5,0],[8,.10]].forEach(([i,p])=>{const b=a-p*2*PI;K(i,k*.95*sin(b)-.05*k);K(i+1,k*(-.55-.65*cos(b+.5))*.9);K(i+2,k*(.55+.55*cos(b+1.1)))});
    [[11,.52],[14,.62]].forEach(([i,p])=>{const b=a-p*2*PI;K(i,k*.90*sin(b)+.05*k);K(i+1,k*(.35+.55*cos(b+.6)));K(i+2,k*(-.30-.55*cos(b+1.1)))});
    for(let i=0;i<4;i++)K(17+i,.10+k*.16*sin(a-.7*i),.22*sin(T*2.2-i*.8)*(1-.5*k),0);this.kirim(T)}
}
// ---------- buaya
let gBuaya=null;const BB=[[-1,[0,.5,.6]],[0,[0,.55,-1.15]],[1,[0,.42,-1.25]],[0,[0,.5,1.7]],[3,[0,.48,2.5]],[4,[0,.45,3.3]],[5,[0,.42,4.1]]];for(const[z,q]of[[-.55,0],[1.35,1]])for(const s of[1,-1])BB.push([0,[s*.5,.42,z]],[BB.length,[s*.98,.30,z+.12]]);
export class Buaya extends Makhluk{
  static bangun(){const e=[.86,1.22,1],K=[[0,[0,.5,-.55],[0,.5,1.55],.60,.52,e],[1,[0,.52,-1.0],[0,.54,-1.75],.50,.40,e],[1,[0,.50,-1.75],[0,.46,-3.35],.34,.19,[.82,1.25,1]],[1,[0,.56,-3.30],[0,.55,-3.42],.18,.15],[2,[0,.24,-1.15],[0,.22,-3.30],.34,.15,[.80,1.5,1]],[3,[0,.5,1.6],[0,.48,2.5],.48,.36,[1.1,1,1]],[4,[0,.48,2.5],[0,.45,3.3],.36,.26,[1.25,.95,1]],[5,[0,.45,3.3],[0,.42,4.1],.26,.17,[1.5,.85,1]],[6,[0,.42,4.1],[0,.42,5.1],.17,.05,[1.7,.7,1]]];
    kiriKanan(s=>{K.push([1,[s*.21,.84,-1.52],[s*.20,.82,-1.72],.14,.11],[1,[s*.12,.66,-3.28],[s*.12,.65,-3.32],.08,.07]);return[]});[[7,1,-.55],[9,-1,-.55],[11,1,1.35],[13,-1,1.35]].forEach(([i,s,z])=>K.push([i,[s*.45,.42,z],[s*.98,.32,z+.12],.21,.15],[i+1,[s*.98,.32,z+.12],[s*1.12,-.10,z-.12],.14,.11],[i+1,[s*1.12,-.12,z-.14],[s*1.18,-.14,z-.38],.11,.09]));
    const L=berahang(K,2,.055,.13),T=(...a)=>tempel(taring(...a.slice(1)),a[0],1);
    kiriKanan(s=>{L.push(tempel(mata([s*.300,.925,-1.70],.092,s,.25,.80),1,2),tempel(pupil([s*.352,.930,-1.765],.018,.058,s,.1),1,7));for(let i=0;i<13;i++){const t=i/12,z=-3.32+t*1.75,w=mix(.17,.38,Math.pow(t,1.3))+.03*sin(t*9),l=(i%3===1?.27:.17)*(1-.3*t);L.push(T(1,[s*w,.40,z],[s*(w+.03),.40-l,z],.042),T(2,[s*(w-.045),.27,z+.07],[s*(w-.02),.27+l*.9,z+.07],.036))}
      for(const[t,z]of[[s>0?8:10,-.55],[s>0?12:14,1.35]])for(let i=0;i<4;i++){const k=i-1.5;L.push(tempel(taring([s*1.17+k*.060,-.13,z-.40],[s*1.19+k*.13,-.21,z-.68],.038,[0,-.02,0],6),t,1))}
      // punggung berduri dua baris, menyatu di ekor
      for(let i=0;i<17;i++){const z=-.85+i*.33,t=i<8?0:(i-8)/9,b=z<1.65?0:z<2.5?3:z<3.3?4:z<4.1?5:6,y=z<1.65?1.0:mix(.98,.50,(z-1.65)/2.9),h=mix(.24,.30,sin(t*PI));L.push(tempel(taring([s*.16*(1-t),y-.05,z],[s*.17*(1-t),y+h,z+.13],.10,[0,0,.05],6),b,1))}return[]});return mergeGeometries(L)}
  constructor(w='rawa'){super(gBuaya||(gBuaya=Buaya.bangun()),BB,2,w)}
  pasang(scene){scene.add(this.g);return this}
  // mulut 0..1, kibas: ayunan ekor, renang: kayuhan kaki
  gerak(T,mulut=0,kibas=.2,f=0){const r=this.r;r[1][0]=mulut*.72;r[2][0]=-mulut*.30-mulut*.72*.35;r[1][1]=.10*sin(f*6.283)*kibas;for(let i=3;i<7;i++)r[i][1]=kibas*sin(f*6.283-(i-2)*.75)*(.55+.12*i);r[0][1]=-.12*kibas*sin(f*6.283);[7,9,11,13].forEach((i,k)=>{const a=f*6.283+(k===0||k===3?0:PI);r[i][0]=.35*sin(a)*min(1,kibas*2);r[i+1][0]=.3*cos(a)*min(1,kibas*2)});this.kirim(T)}
}
// ---------- elang besar
let gElang=null;const EB=[[-1,[0,0,0]],[0,[0,.12,-.70]]];for(const s of[1,-1]){const a=EB.length;EB.push([0,[s*.26,.14,-.25]],[a,[s*1.45,.20,-.50]],[a+1,[s*3.0,.20,-.12]])}EB.push([0,[0,.02,.85]],[0,[.18,-.28,.35]],[0,[-.18,-.28,.35]]);
export class Elang extends Makhluk{
  static bangun(){const K=[[0,[0,0,-.45],[0,.02,.60],.40,.27],[0,[0,.06,-.55],[0,.16,-.80],.30,.24],[1,[0,.20,-.95],[0,.23,-1.12],.245,.205],[1,[-.045,.385,-1.235],[-.205,.400,-1.02],.045,.040],[1,[.045,.385,-1.235],[.205,.400,-1.02],.045,.040],[8,[0,.02,.70],[0,.03,.98],.19,.11]];[1,-1].forEach((s,i)=>{const a=2+i*3;K.push([a,[s*.26,.14,-.25],[s*1.45,.20,-.50],.19,.125],[a+1,[s*1.45,.20,-.50],[s*3.0,.20,-.12],.125,.085],[a+2,[s*3.0,.20,-.12],[s*3.85,.20,.10],.085,.04],[9+i,[s*.18,-.24,.32],[s*.20,-.52,.55],.12,.07])});
    const L=[kulit(K,.042,.10)];L.push(tempel(taring([0,.26,-1.22],[0,.25,-1.60],.125,[0,-.26,.06],10),1,8),tempel(taring([0,.155,-1.20],[0,.11,-1.42],.075,[0,-.03,0],8),1,8));kiriKanan(s=>{const a=s>0?2:5,at=(t)=>t<1?[a,s*mix(.35,1.45,t),.18,mix(-.30,-.50,t)]:t<2?[a+1,s*mix(1.45,3.0,t-1),.20,mix(-.50,-.12,t-1)]:[a+2,s*mix(3.0,3.85,t-2),.20,mix(-.12,.10,t-2)];
      L.push(tempel(mata([s*.150,.300,-1.205],.058,s,.40,.72),1,2),tempel(pupil([s*.172,.300,-1.243],.022,.026,s),1,7));
      // tiga lapis bulu: panjang di belakang, pendek di depan
      for(let i=0;i<30;i++){const t=.12+i/29*2.86,[b,x,y,z]=at(t),sw=sst(1.1,3.0,t),q=[s*mix(.05,1.25,sw*sw),-.02,1],l=mix(1.35,2.35,sst(.6,2.7,t))*(1-.12*sst(2.8,3,t));L.push(tempel(daun([x,y-.03,z],q,[s,.0,-.25*sw],l,.165,-.05,.62),b,5))}
      for(let i=0;i<26;i++){const t=.10+i/25*2.7,[b,x,y,z]=at(t),sw=sst(1.1,3.0,t);L.push(tempel(daun([x,y+.035,z-.02],[s*mix(.04,.95,sw*sw),.02,1],[s,0,-.2*sw],mix(.72,1.05,sst(.6,2.4,t)),.135,-.06,.6),b,5))}
      for(let i=0;i<22;i++){const t=.08+i/21*2.4,[b,x,y,z]=at(t);L.push(tempel(daun([x,y+.085,z-.05],[s*.25*t/2.4,.03,1],[s,0,0],.40,.105,-.08,.55),b,5))}
      for(let i=0;i<3;i++)L.push(tempel(taring([s*.20+(i-1)*.05,-.52,.55],[s*.21+(i-1)*.10,-.74,.42],.034,[0,0,.08]),s>0?9:10,1));return[]});
    for(let i=0;i<9;i++){const a=(i-4)*.13;L.push(tempel(daun([sin(a)*.12,.03+.01*abs(i-4),.85],[sin(a),-.02,cos(a)],[cos(a),0,-sin(a)],1.55-.06*abs(i-4),.15,.03,.72),8,5))}
    for(let i=0;i<9;i++){const a=(i/8-.5)*2.2;L.push(tempel(daun([sin(a)*.17,.36+.02*cos(a),-.86],[sin(a)*.5,.42,1],[cos(a),0,0],.42,.07,.05),1,3))}return mergeGeometries(L)}
  constructor(w='emas'){super(gElang||(gElang=Elang.bangun()),EB,3,w);this.m.uniforms.ayun.value=.05}
  pasang(scene){scene.add(this.g);return this}
  // kepak: f = kepakan (1 = satu putaran), k = kuatnya, lipat 0..1 = sayap dilipat ke belakang
  terbang(T,f,k=1,lipat=0,ekor=0){const a=f*2*PI,r=this.r,u=.10+k*.62*sin(a),v=k*.50*sin(a-1.0),w=k*.42*sin(a-1.7);[[2,1],[5,-1]].forEach(([i,s])=>{r[i][2]=s*(u-lipat*.15);r[i][1]=s*-lipat*.95;r[i+1][2]=s*(v+.05);r[i+1][1]=s*-lipat*1.0;r[i+2][2]=s*(w+.06);r[i+2][1]=s*-lipat*.35;r[i][0]=-.10*cos(a)*k});r[8][0]=-.10+ekor-.08*k*cos(a);r[1][0]=.08*k*cos(a);r[9][0]=r[10][0]=.5;this.angkat=-.32*k*sin(a);this.kirim(T)}
}
