// Adegan jurus: makhluk roh, cahaya, air, dan kamera yang disutradarai seperti film. Aturannya ada di jurus.js.
// Satu adegan = beberapa bidikan kamera. Waktu t dihitung dari saat tombol ditekan; lepas = saat tenaganya meledak.
// Tempat ditulis menurut perahu: x ke kanan, y ke atas dari muka air, z ke belakang (haluan di -9,6).
import * as THREE from 'three';
import {SKY,U} from './cahaya.js';
import {place,heading,halfW,wy,rate,BR,clamp,mix,sst,damp,sin,cos,abs,PI,max,min} from './river.js';
import {JURUS,TINGGI} from './jurus.js';
import {Naga,Harimau,Buaya,Elang,GLSLN} from './makhluk.js';
import {Ombak} from './roh.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),HL=9.6,rnd=(a=1,b=0)=>b+Math.random()*(a-b),TAU=PI*2;
const premul={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor};
// warna tiap rupa jurus, urutannya sama dengan nama rupa di jurus.js. w: badan, tenaga, sorot. nada: warna dunia saat meredup.
// lampu: cahaya yang jatuh ke perahu. bara: warna percikan. judul: warna tulisan namanya
export const RUPA={
  lampion:[{w:['#ff4c0c','#ff9a2e','#fff0c0'],nada:[.27,.24,.52],lampu:[1,.60,.20],bara:'emas',judul:'#ffc66b'},
    {w:['#0c9a62','#4df0b0','#eafff0'],nada:[.16,.36,.44],lampu:[.35,1,.62],bara:'giok',judul:'#8dffce'},
    {w:['#ff2f6e','#ff86b4','#fff0f4'],nada:[.42,.24,.50],lampu:[1,.42,.62],bara:'bara',judul:'#ffb0cd'}],
  harimau:[{w:['#3a1604','#ff7a16','#fff0d2'],nada:[.62,.30,.15],lampu:[1,.42,.10],bara:'bara',judul:'#ffa040'},
    {w:['#7d93a8','#cfeaff','#ffffff'],nada:[.36,.48,.62],lampu:[.7,.9,1],bara:'putih',judul:'#e2f4ff'},
    {w:['#120820','#a24dff','#f4e2ff'],nada:[.30,.16,.50],lampu:[.72,.35,1],bara:'ungu',judul:'#cf9cff'}],
  buayo:[{w:['#6f8794','#a8e4ff','#ffffff'],nada:[.34,.52,.62],lampu:[.6,.9,1],bara:'putih',judul:'#dff6ff'},
    {w:['#6a3a06','#ffb52a','#fff3c4'],nada:[.60,.44,.22],lampu:[1,.72,.25],bara:'emas',judul:'#ffd257'},
    {w:['#0c1c08','#7dff3a','#f2ffd0'],nada:[.24,.42,.18],lampu:[.5,1,.3],bara:'giok',judul:'#b4ff86'}],
  elang:[{w:['#5a2a06','#ffa928','#fff2c0'],nada:[.92,.66,.36],lampu:[1,.72,.25],bara:'emas',judul:'#ffd257'},
    {w:['#5f7f9c','#bfe6ff','#ffffff'],nada:[.52,.66,.80],lampu:[.7,.92,1],bara:'putih',judul:'#e2f4ff'},
    {w:['#4a0a04','#ff4a16','#ffe2a0'],nada:[.72,.26,.16],lampu:[1,.35,.10],bara:'bara',judul:'#ff8a5a'}],
  petir:[{w:['#141040','#7f7bff','#f2f0ff'],nada:[.20,.23,.56],lampu:[.60,.62,1],bara:'ungu',judul:'#b9b4ff'},
    {w:['#3a0608','#ff3a3a','#ffeae0'],nada:[.48,.14,.18],lampu:[1,.30,.26],bara:'bara',judul:'#ff9a8a'},
    {w:['#4a2c04','#ffc12e','#fffbe0'],nada:[.46,.34,.16],lampu:[1,.78,.30],bara:'emas',judul:'#ffdc78'}],
  naga:[{w:['#06303c','#1fd2e2','#ffeeb0'],nada:[.20,.50,.62],lampu:[.25,.95,1],bara:'air',judul:'#7ff0ff'},
    {w:['#6a3604','#ffb21e','#fff6cc'],nada:[.62,.42,.18],lampu:[1,.74,.25],bara:'emas',judul:'#ffd257'},
    {w:['#3a0606','#ff3c12','#ffe08a'],nada:[.60,.18,.12],lampu:[1,.30,.08],bara:'bara',judul:'#ff8a5a'}]};
export const rupaJurus=(id,r=0)=>RUPA[id][r]||RUPA[id][0];
// lintasan halus lewat titik-titik [t,x,y,z]
const lintas=K=>(t,o=[0,0,0])=>{const n=K.length;t=clamp(t,K[0][0],K[n-1][0]);let i=0;while(i<n-2&&t>=K[i+1][0])i++;const a=K[max(0,i-1)],b=K[i],c=K[i+1],d=K[min(n-1,i+2)],h=c[0]-b[0],x=(t-b[0])/h,x2=x*x,x3=x2*x;for(let q=1;q<4;q++){const m0=(c[q]-a[q])/max(.001,c[0]-a[0])*h,m1=(d[q]-b[q])/max(.001,d[0]-b[0])*h;o[q-1]=b[q]*(2*x3-3*x2+1)+m0*(x3-2*x2+x)+c[q]*(3*x2-2*x3)+m1*(x3-x2)}return o};
const GN=lintas([[0,-4,-9,17],[.28,-4,0,15],[.50,-3.4,6.0,13],[.72,.2,7.6,10],[.86,4.0,3.8,6],[1.0,1.6,-1.1,2.5],[1.12,-3.7,1.0,-1],[1.25,-2.7,5.6,-5],[1.38,1.6,5.6,-9],[1.52,2.2,4.0,-12],[1.8,0,3.8,-14.5],[2.3,2.1,4.4,-16.5],[2.8,-2.5,4.6,-18],[3.3,1.0,6.4,-21],[3.6,.4,7.2,-26],[3.9,0,1.8,-33],[4.15,0,-6,-41],[4.6,0,-14,-46]]);
const GH=lintas([[.55,.3,.2,12],[.82,.4,3.4,4],[1.05,0,3.7,-5],[1.22,-.4,2.3,-12],[1.36,-.7,0,-18]]);
const GB=lintas([[.62,10,-11,-16],[.85,7,-3.5,-16],[1.08,2.2,4.6,-16.5],[1.30,-2.6,6.0,-17],[1.52,-7.2,1.2,-18],[1.75,-10.5,-7,-19],[2.0,-12,-13,-20]]);
const GE=lintas([[0,-30,34,-66],[.55,4,35,-46],[.85,7,22,-25],[1.1,2.4,9.6,-8],[1.28,.2,4.2,-.8],[1.5,0,3.0,-.4]]);

// ---------- selubung tenaga di sekitar perahu, seperti ekor komet
class Aura{constructor(scene,time){const p=[],n=[],uv=[],ix=[],N=30,R=26;for(let i=0;i<=N;i++){const t=i/N,r=.35+2.35*Math.pow(t,.55),z=-HL-2.4+t*27;for(let j=0;j<=R;j++){const a=j/R*TAU;p.push(cos(a)*r,.55+sin(a)*r*.86,z);n.push(cos(a),sin(a),-.35);uv.push(j/R,t);if(i&&j){const k=i*(R+1)+j;ix.push(k-R-2,k-R-1,k,k-R-2,k,k-1)}}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);
    this.u={...U,T:time,k:{value:0},C2:{value:new THREE.Color()},C3:{value:new THREE.Color()}};this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...premul,side:THREE.DoubleSide,uniforms:this.u,vertexShader:`varying vec2 q;varying vec3 W,N;void main(){q=uv;vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;N=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:SKY+GLSLN+`varying vec2 q;varying vec3 W,N;uniform float T,k;uniform vec3 C2,C3;void main(){float an=q.x*6.2831853;vec3 V=normalize(W-cameraPosition);vec2 c=vec2(cos(an),sin(an));float a=n3(vec3(c*1.7,q.y*5.5-T*6.5)),b=n3(vec3(c*4.3,q.y*9.-T*13.)),f=smoothstep(.50,.86,a*.62+b*.44),rim=pow(max(0.,1.-abs(dot(normalize(N),V))),1.6);
        float e=(f*1.35+rim*.13)*smoothstep(0.,.05,q.y)*pow(max(0.,1.-q.y),1.5)*k;if(e<.004)discard;gl_FragColor=vec4(mix(C2,C3,f*f*.8)*e*2.6,e*.10);}`}));this.m.frustumCulled=false;this.m.renderOrder=57;this.m.visible=false;scene.add(this.m)}
  ikut(g,k){this.m.visible=k>.01;this.u.k.value=k;this.m.position.copy(g.position);this.m.quaternion.copy(g.quaternion)}
}
// ---------- segel songket di muka air (pucuk rebung, itik pulang petang, bungo) dan gelombang kejut
class Segel{constructor(scene,time,jenis){const g=new THREE.CircleGeometry(1,72);g.rotateX(-PI/2);this.u={...U,T:time,k:{value:0},isi:{value:1},putar:{value:0},C2:{value:new THREE.Color()},C3:{value:new THREE.Color()}};
    this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...premul,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-12,uniforms:this.u,vertexShader:`varying vec2 q;varying vec3 W;void main(){q=position.xz;vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:SKY+GLSLN+`varying vec2 q;varying vec3 W;uniform float T,k,isi,putar;uniform vec3 C2,C3;float px;float gr(float d,float w){return smoothstep(w+px,w,abs(d));}void main(){float r=length(q);if(r>1.)discard;px=fwidth(r)*1.2;float a=0.,t=atan(q.y,q.x)/6.2831853;
        ${jenis?`float an=t*6.2831853,s=n3(vec3(cos(an)*9.,sin(an)*9.,r*3.-T*2.)),d1=(r-.90)*15.,d2=(r-.72)*22.;a=exp(-d1*d1)*1.15+exp(-d2*d2)*.35+smoothstep(.55,.8,s)*smoothstep(.3,.9,r)*smoothstep(1.,.92,r)*.45;`:`
        a+=gr(r-.975,.007)*1.2+gr(r-.945,.002)+gr(r-.715,.004)+gr(r-.69,.002)+gr(r-.36,.005)+gr(r-.335,.002);
        {float f=abs(fract((t+putar)*30.)-.5)*2.,h=(r-.72)/.215,d=1.-h-f;if(h>0.&&h<1.)a+=smoothstep(.09,.02,abs(d))+.7*smoothstep(.08,.02,abs(d-.34))*step(h,.66)+.55*smoothstep(.56,.62,d);}
        {float w=(t-putar*.6)*20.,c=.525+.062*sin(w*6.2831853);a+=gr(r-c,.008)+.6*gr(r-c-.035,.003)+.6*gr(r-c+.035,.003);vec2 o=vec2((fract(w)-.5)*.16,r-.525);a+=.9*smoothstep(.016,.008,length(o-vec2(-.04,-.075)))+.9*smoothstep(.016,.008,length(o-vec2(.04,.075)));}
        {float e=(t+putar*1.4)*6.2831853,b=.19+.10*cos(e*8.),b2=.11+.05*cos(e*8.+3.14159);a+=gr(r-b,.007)+gr(r-b2,.004)+smoothstep(.045,.03,r);}
        a*=smoothstep(isi+.02,isi-.04,r)+3.*smoothstep(.05,.0,abs(r-isi))*step(isi,.99);`}
        a*=k;if(a<.004)discard;float f=1.-fogAmt(W-cameraPosition);gl_FragColor=vec4(mix(C2,C3,clamp(a*.35,0.,1.))*a*2.2*f,clamp(a*.22,0.,.6));}`}));this.m.frustumCulled=false;this.m.renderOrder=53;this.m.visible=false;scene.add(this.m)}
  taruh(p,r,k,y=.45){this.m.visible=k>.01;this.u.k.value=k;this.m.position.set(p.x,p.y+y,p.z);this.m.scale.set(r,1,r)}
}
// ---------- tirai air di kiri kanan perahu: sungai yang terbelah
class Tirai{constructor(scene,time){const p=[],ix=[],N=64,M=12;for(const s of[-1,1])for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){p.push(s,i/N,j/M);if(i&&j){const k=p.length/3-1;ix.push(k-M-2,k-M-1,k,k-M-2,k,k-1)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);this.u={...U,T:time,k:{value:0},C2:{value:new THREE.Color()}};
    this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...premul,depthWrite:true,side:THREE.DoubleSide,uniforms:this.u,vertexShader:GLSLN+`uniform float T,k;varying vec3 W,P;varying float H;void main(){float s=position.x,i=position.y,j=position.z,n=n3(vec3(i*13.-T*3.4,s*3.,T*.7)),h=k*smoothstep(.0,.20,i)*pow(1.-i,1.15)*(3.4+2.6*n);P=vec3(i*52.,j,s);H=h;
        vec4 w=modelMatrix*vec4(s*(1.0+5.6*smoothstep(0.,.42,i)*(.55+.45*k)+1.9*j*j*min(1.,h*.4)),h*j-.25,mix(-10.6,41.,i),1.);W=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:SKY+GLSLN+`uniform float T,k;uniform vec3 C2;varying vec3 W,P;varying float H;void main(){if(H<.12)discard;float a=n3(vec3(P.x*.55-T*9.,P.y*3.-T*1.6,P.z*4.)),b=n3(vec3(P.x*1.7-T*17.,P.y*8.-T*3.,P.z*9.)),d=a*.6+b*.4;float al=smoothstep(1.06,.55,P.y+(.5-d)*1.15);if(al<.05)discard;
        vec3 v=W-cameraPosition,V=normalize(v);vec2 sv=svis(W);vec3 am=SK[10].rgb*1.5*sv.y+SK[9].rgb*.14*sv.x;float bu=clamp(smoothstep(.45,.75,d+P.y*.32)+smoothstep(.75,1.,P.y)*.5,0.,1.);vec3 c=mix(vec3(.03,.24,.25),vec3(.84,.92,.94),bu)*am*1.1+C2*(.10+.55*pow(max(0.,1.-abs(a-.5)*6.),2.)*(1.-bu)+.16*bu)+vec3(.05,.25,.24)*SK[9].rgb*.25*pow(max(dot(V,SUN),0.),2.)*sv.x;
        al*=mix(.55,.9,bu);c=mix(c,fogCol(V),fogAmt(v));gl_FragColor=vec4(c*al,al);}`}));this.m.frustumCulled=false;this.m.renderOrder=54;this.m.visible=false;scene.add(this.m)}
  ikut(b,k){this.m.visible=k>.02;this.u.k.value=k;this.m.position.set(b.g.position.x,b.wl,b.g.position.z);this.m.quaternion.copy(b.g.quaternion)}
}
// ---------- tiang cahaya
class Tiang{constructor(scene,time){const g=new THREE.CylinderGeometry(1,1,1,36,1,true).translate(0,.5,0);this.u={...U,T:time,k:{value:0},C2:{value:new THREE.Color()},C3:{value:new THREE.Color()}};this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...premul,side:THREE.DoubleSide,uniforms:this.u,vertexShader:`varying vec2 q;varying vec3 W,N;void main(){q=uv;vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;N=normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:GLSLN+`varying vec2 q;varying vec3 W,N;uniform float T,k;uniform vec3 C2,C3;void main(){float an=q.x*6.2831853;vec3 V=normalize(W-cameraPosition);V.y=0.;float f=abs(dot(normalize(N),normalize(V))),s=n3(vec3(cos(an)*2.2,sin(an)*2.2,q.y*3.-T*2.6)),a=k*pow(max(0.,1.-q.y),1.5)*f*f*f*(.18+1.0*smoothstep(.42,.9,s))*.55;gl_FragColor=vec4(mix(C2,C3,s*s*.6)*a*1.5,a*.04);}`}));this.m.frustumCulled=false;this.m.renderOrder=57;this.m.visible=false;scene.add(this.m)}
  taruh(p,r,h,k){this.m.visible=k>.01;this.u.k.value=k;this.m.position.copy(p);this.m.scale.set(r,h,r)}
}
// ---------- petir: garis patah dari a ke b dengan beberapa cabang, padam sendiri
const PT=12,PS=32,PC=8;
class Petir{constructor(scene,time){const n=PT*(PS+PC*3)*4,g=this.g=new THREE.BufferGeometry(),A=(k,s)=>{const a=new THREE.BufferAttribute(new Float32Array(n*s),s).setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,a);return a};this.p=A('position',3);this.d=A('d',3);this.k=A('k',4);const ix=[];for(let i=0;i<n/4;i++){const q=i*4;ix.push(q,q+1,q+2,q+1,q+3,q+2)}g.setIndex(ix);this.k.array.fill(-99);this.i=0;this.time=time;
    this.u={T:time,C2:{value:new THREE.Color()},C3:{value:new THREE.Color()}};this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...premul,uniforms:this.u,side:THREE.DoubleSide,vertexShader:`attribute vec3 d;attribute vec4 k;uniform float T;varying float x,a;void main(){float f=(T-k.z)/max(k.w,.01);x=sign(k.x);a=f<0.||f>1.?0.:(1.-f)*(1.-f)*(f<.12?1.:.62+.38*sin(T*71.));vec3 s=normalize(cross(d,cameraPosition-position)+vec3(1e-5));float far=max(1.,length(cameraPosition-position)*.022);gl_Position=a<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(position+s*x*k.y*3.2*far,1.);}`,
      fragmentShader:`varying float x,a;uniform vec3 C2,C3;void main(){float r=abs(x);float l=max(0.,1.-r);vec3 c=C3*smoothstep(.70,.90,l)*9.+C2*l*l*2.6;gl_FragColor=vec4(c*a,0.);}`}));this.m.frustumCulled=false;this.m.renderOrder=59;this.m.visible=false;scene.add(this.m)}
  garis(j,n,a,b,w,am,hidup){const P=[];P[0]=a.clone();P[n]=b.clone();const belah=(i,j,e)=>{if(j-i<2)return;const m=(i+j)>>1;P[m]=P[i].clone().lerp(P[j],(m-i)/(j-i)).add(V(rnd(1,-1)*e,rnd(1,-1)*e*.35,rnd(1,-1)*e));belah(i,m,e*.56);belah(m,j,e*.56)};belah(0,n,am);const lahir=this.time.value;for(let i=0;i<n;i++){const A=P[i],B=P[i+1],d=B.clone().sub(A).normalize(),q=(j+i)*4,W=w*(1-.5*i/n);[[A,-1],[A,1],[B,-1],[B,1]].forEach(([v,s],m)=>{this.p.setXYZ(q+m,v.x,v.y,v.z);this.d.setXYZ(q+m,d.x,d.y,d.z);this.k.setXYZW(q+m,s,W,lahir,hidup)})}return P}
  sambar(a,b,w=.12,hidup=.34,cabang=3){const j=this.i*(PS+PC*3);this.i=(this.i+1)%PT;const l=a.distanceTo(b),P=this.garis(j,PS,a,b,w,l*.085,hidup);for(let c=0;c<3;c++){const o=P[4+rnd(PS-9)|0],e=c<cabang?o.clone().add(V(rnd(1,-1),-rnd(1),rnd(1,-1)).multiplyScalar(l*.20)):o;this.garis(j+PS+c*PC,PC,o,e,w*.5,l*.035,c<cabang?hidup*.8:0)}this.p.needsUpdate=this.d.needsUpdate=this.k.needsUpdate=true;this.m.visible=true}
}
// ---------- lampion kertas: ratusan sekaligus, semuanya digambar dalam sekali jalan
class Lampion{constructor(scene,time,n){this.n=n;const pr=[[.02,0],[.30,.03],[.34,.10],[.40,.45],[.41,.70],[.36,.93],[.24,1.02],[.02,1.05]],S=8,p=[],no=[],ix=[],uv=[];pr.forEach(([r,y],i)=>{for(let j=0;j<=S;j++){const a=j/S*TAU,sq=1/max(abs(cos(a)),abs(sin(a)))*.55+.45;p.push(cos(a)*r*sq,y,sin(a)*r*sq);no.push(cos(a),.1,sin(a));uv.push(j/S,y/1.05);if(i&&j){const k=i*(S+1)+j;ix.push(k-S-2,k-S-1,k,k-S-2,k,k-1)}}});
    const g=this.g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);this.p=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(THREE.DynamicDrawUsage);this.q=new THREE.InstancedBufferAttribute(new Float32Array(n*4).map(()=>Math.random()),4);g.setAttribute('p',this.p);g.setAttribute('r',this.q);g.instanceCount=n;
    this.u={...U,T:time,t:{value:0},k:{value:0},C1:{value:new THREE.Color('#ff4c0c')},C2:{value:new THREE.Color('#ff9a2e')},pusat:{value:V(0,0,0)},pilin:{value:0}};this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...premul,depthWrite:true,side:THREE.DoubleSide,uniforms:this.u,vertexShader:`attribute vec4 p,r;uniform float T,t,k,pilin;uniform vec3 pusat;varying vec2 q;varying vec3 W,N;varying float a,h;void main(){q=uv;h=r.x;float e=max(0.,t-p.w),y=e*(1.5+2.6*r.x)+e*e*.10;a=smoothstep(0.,.35,e)*k;
        vec3 o=p.xyz+vec3(sin(T*.6+r.y*30.)*(.35+.25*e),y,cos(T*.5+r.z*30.)*(.35+.25*e));vec2 c=o.xz-pusat.xz;float d=length(c),g=pilin*exp(-d*.05)*2.4;c=mat2(cos(g),sin(g),-sin(g),cos(g))*c;o.xz=pusat.xz+c;float s=(.55+.55*r.w)*1.15*smoothstep(0.,.4,e),w=sin(T*1.1+r.y*20.)*.12,A=r.z*6.28+T*.2;vec3 l=position*s;l.x+=l.y*w;l.xz=mat2(cos(A),sin(A),-sin(A),cos(A))*l.xz;
        W=o+l;N=normal;gl_Position=a<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(W,1.);}`,
      fragmentShader:SKY+`varying vec2 q;varying vec3 W,N;varying float a,h;uniform float T;uniform vec3 C1,C2;void main(){float api=exp(-q.y*2.4)*(1.05+.16*sin(T*9.+h*60.)),rusuk=smoothstep(.0,.10,abs(fract(q.x*4.)-.5)),pola=smoothstep(.42,.5,abs(fract(q.x*8.)-.5)+abs(q.y-.62)*2.2);vec3 c=mix(C1,C2,min(1.,api))*(.55+2.7*api)*(.55+.45*rusuk)*(.72+.28*pola);c*=mix(vec3(1.),vec3(1.05,.75,.70),step(.82,h));
        vec3 v=W-cameraPosition;c=mix(c,fogCol(normalize(v)),fogAmt(v)*.55);float al=a*.96;gl_FragColor=vec4(c*al,al);}`}));this.m.frustumCulled=false;this.m.renderOrder=55;this.m.visible=false;scene.add(this.m)}
  // sebar di sepanjang sungai di sekitar perahu; yang dekat perahu naik lebih dulu
  tebar(s,u,ch){const o=V(0,0,0),rs=rate(s,ch);for(let i=0;i<this.n;i++){const dekat=i<14,ds=dekat?rnd(9,-13):Math.pow(Math.random(),.8)*215-32,q=min(s+ds*rs,ch?BR[ch].b-2:1e9),w=halfW(q,ch)+(ch?1:7),x=dekat?u+(i&1?1:-1)*rnd(4.4,1.9):rnd(w,-w);place(q,x,wy(q,ch)+.05,o,ch);const j=abs(ds)<16&&abs(x-u)<1.8;this.p.setXYZW(i,o.x+(j?3:0),o.y,o.z,dekat?.12+i*.045:.62+abs(ds)*.0065+rnd(.55))}this.p.needsUpdate=true;this.m.visible=true}
}
// ---------- tebasan cakar: tiga sabit cahaya
class Cakar{constructor(scene,time){const p=[],ix=[],N=24;for(let c=0;c<3;c++)for(let i=0;i<=N;i++){for(const s of[-1,1])p.push(c,i/N,s);if(i){const k=p.length/3;ix.push(k-4,k-3,k-1,k-4,k-1,k-2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);this.u={T:time,f:{value:0},C2:{value:new THREE.Color()},C3:{value:new THREE.Color()}};
    this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({...premul,side:THREE.DoubleSide,uniforms:this.u,vertexShader:`uniform float f;varying vec2 q;varying float c;void main(){c=position.x;float t=position.y,a=mix(2.35,-.55,t),r=1.-c*.17+position.z*.052*sin(t*3.14159)*(1.+f);q=vec2(t,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(cos(a)*r*1.05,sin(a)*r+(c-1.)*.05,-sin(t*3.14159)*.25,1.);}`,
      fragmentShader:`uniform float f;uniform vec3 C2,C3;varying vec2 q;varying float c;void main(){float p=f*2.6-c*.12,a=smoothstep(p-1.15,p-.05,q.x)*step(q.x,p)*smoothstep(1.,.45,f);float r=abs(q.y);gl_FragColor=vec4((C3*smoothstep(.6,.1,r)*7.+C2*(1.-r)*4.)*a,0.);}`}));this.m.frustumCulled=false;this.m.renderOrder=59;this.m.visible=false;scene.add(this.m)}
  tebas(p,q,s,f){this.m.visible=f>0&&f<1;this.u.f.value=f;this.m.position.copy(p);this.m.quaternion.copy(q);this.m.scale.set(s,s,s)}
}

// ---------- bidikan kamera tiap jurus: [mulai detik ke-, (adegan, e 0..1, detik, W, tempat kamera, titik yang dilihat) => [sudut lensa, miring, fokus, kelengketan]]
// sd: sisi yang lapang ke tengah sungai. Bidikan terakhir selalu berakhir di belakang perahu, supaya menyambung ke kamera balapan
const kejar=(A,e,W,p,q,x,y,z,f)=>{const k=e*e*(3-2*e);W(mix(x,0,k),mix(y,4.5,k),mix(z,10.6,k),p);A.D(0,1.6,-23,q);return[mix(f,66,k),0,[0,10,1],mix(60,12,k)]};
const BIDIK={
  naga:[[0,(A,e,t,W,p,q)=>{W(mix(-1.75,-1.2,e),mix(1.2,1.42,e),mix(-12.9,-11.9,e),p);W(.2,mix(2.1,2.7,e),-7,q);return[40,-.05,[.007,4.2,1.1]]}],
    [.74,(A,e,t,W,p,q)=>{A.D(A.sd*mix(10,8.6,e),mix(.9,1.4,e),mix(-4,-13,e),p);W(0,mix(3.8,3.0,e),mix(4,-8,e),q);return[62,A.sd*.07]}],
    [1.40,(A,e,t,W,p,q)=>{A.D(A.sd*mix(10.5,8.6,e),mix(1.4,1.1,e),mix(-31,-24.5,e),p);W(0,mix(3.7,4.2,e),mix(-7,-10,e),q);return[50,-A.sd*.06]}],
    [2.25,(A,e,t,W,p,q)=>kejar(A,e,W,p,q,-A.sd*4,7,17,76)]],
  harimau:[[0,(A,e,t,W,p,q)=>{W(mix(1.35,1.0,e),mix(.95,1.05,e),mix(-13.0,-12.2,e),p);W(0,mix(2.4,2.7,e),-6,q);return[46,.05,[.004,4.6,1]]}],
    [.63,(A,e,t,W,p,q)=>{A.D(A.sd*3.8,.85,mix(-21.5,-20,e),p);W(0,mix(2.4,4.4,e),mix(5,-9,e),q);return[60,-A.sd*.05]}],
    [1.36,(A,e,t,W,p,q)=>{A.D(A.sd*mix(9,7.6,e),mix(1.2,1.7,e),mix(-23,-29,e),p);A.D(-.4,2.3,mix(-18.5,-21,e),q);return[50,A.sd*.05]}],
    [2.55,(A,e,t,W,p,q)=>kejar(A,e,W,p,q,A.sd*3,2.8,12,78)]],
  buayo:[[0,(A,e,t,W,p,q)=>{W(A.sd*3,mix(31,25,e),mix(7,3,e),p);W(0,0,mix(-1,-4,e),q);return[54,mix(.16,.05,e),[0,10,1]]}],
    [.63,(A,e,t,W,p,q)=>{W(mix(-1.5,-1.1,e),mix(2.7,2.45,e),mix(-3.4,-4.6,e),p);A.D(0,mix(3.4,4.4,sst(0,.5,e)),-17,q);return[64,mix(-.03,.06,e)]}],
    [1.52,(A,e,t,W,p,q)=>{A.D(A.sd*mix(5.2,3.6,e),mix(1.7,2.4,e),mix(-21,-16,e),p);W(0,mix(2.4,2.8,e),6,q);return[54,-A.sd*.05]}],
    [2.50,(A,e,t,W,p,q)=>{const k=e*e*(3-2*e);W(A.sd*mix(10,0,k),mix(3.4,4.5,k),mix(-6,10.6,k),p);A.D(0,1.6,mix(-3,-23,k),q);return[mix(62,66,k),0,[0,10,1],mix(60,12,k)]}]],
  elang:[[0,(A,e,t,W,p,q)=>{W(.95,1.35,mix(-4.4,-4.9,e),p);A.D(mix(-7,1,e),mix(12.5,14.5,e),-34,q);return[60,.04]}],
    [.55,(A,e,t,W,p,q)=>{const k=GE(A.t);A.D(k[0]*.8+1.6,k[1]+mix(4.6,3.4,e),k[2]-mix(11,13,e),p);W(0,1.4,mix(-3,-1,e),q);return[62,-.08]}],
    [1.24,(A,e,t,W,p,q)=>{A.D(A.sd*mix(8.4,9.6,e),mix(.75,1.0,e),mix(-9,-15,e),p);W(0,mix(2.2,1.6,e),-1,q);return[62,A.sd*.05]}],
    [2.10,(A,e,t,W,p,q)=>{W(A.sd*mix(13,8,e),mix(8.5,6.6,e),mix(9,15.5,e),p);W(0,1.2,mix(-6,-15,e),q);return[64,A.sd*mix(.13,.04,e)]}],
    [3.30,(A,e,t,W,p,q)=>kejar(A,e,W,p,q,A.sd*8,6.6,15.5,66)]],
  petir:[[0,(A,e,t,W,p,q)=>{W(mix(1.6,1.15,e),.95,mix(-12.0,-11.3,e),p);W(0,2.7,-8.2,q);return[50,.07,[.006,3.6,1]]}],
    [.54,(A,e,t,W,p,q)=>{A.D(A.sd*mix(11,10,e),1.3,mix(-25,-22,e),p);W(0,mix(8.5,6,e),0,q);return[64,-A.sd*.03]}],
    [1.24,(A,e,t,W,p,q)=>{if(!A.kunci){A.kunci=A.D(A.sd*5.2,1.25,-35,V(0,0,0))}p.copy(A.kunci);W(0,1.5,-3,q);return[52,A.sd*.06,[0,10,1],240]}],
    [2.42,(A,e,t,W,p,q)=>kejar(A,e,W,p,q,-A.sd*2.5,6.4,16,80)]],
  lampion:[[0,(A,e,t,W,p,q)=>{W(mix(-2.9,-2.3,e),mix(1.6,1.9,e),mix(-11.0,-10.6,e),p);W(.1,mix(1.95,2.2,e),-8.1,q);return[42,0,[.012,3.6,1.2]]}],
    [.72,(A,e,t,W,p,q)=>{const k=e*e*(3-2*e);A.D(A.sd*mix(4.5,8,k),mix(1.5,11.5,k),mix(-19,-26,k),p);W(0,mix(3,2,k),mix(-4,9,k),q);return[62,0]}],
    [1.62,(A,e,t,W,p,q)=>{W(A.sd*mix(7.5,-5,e),mix(2.2,3.2,e),mix(-15,-17.5,e),p);W(0,2.4,-3,q);return[54,A.sd*mix(.04,-.04,e)]}],
    [2.50,(A,e,t,W,p,q)=>kejar(A,e,W,p,q,-A.sd*3,3,15,74)]]};

export class Adegan{
  constructor(scene,fx,snd,time,LOW){Object.assign(this,{scene,fx,snd,time,LOW,a:null,t:0,lalu:0,singkat:false,tamu:false,tp:V(0,0,0),tt:V(0,0,0),w:V(0,0,0),w2:V(0,0,0),el:V(0,0,0),terang:[0,V(0,0,0),[1,1,1]]})}
  async siap(tick){const s=this.scene,t=this.time;this.mNaga=new Naga(RUPA.naga[0].w).pasang(s);this.mHarimau=new Harimau(RUPA.harimau[0].w).pasang(s);this.mHarimau.m.uniforms.nyala.value=.75;this.mBuaya=new Buaya(RUPA.buayo[0].w).pasang(s);this.mElang=new Elang(RUPA.elang[0].w).pasang(s);await tick();this.aura=new Aura(s,t);this.segel=new Segel(s,t,0);this.kejut=new Segel(s,t,1);this.tirai=new Tirai(s,t);this.tiang=new Tiang(s,t);this.kilat=new Petir(s,t);this.lentera=new Lampion(s,t,this.LOW?230:620);this.cakar=new Cakar(s,t);this.gelombang=new Ombak(s,t);await tick();this.bersih()}
  get jala(){return[this.aura.m,this.segel.m,this.kejut.m,this.tirai.m,this.tiang.m,this.kilat.m,this.lentera.m,this.cakar.m,this.gelombang.m]}
  bersih(){for(const m of[this.mNaga,this.mHarimau,this.mBuaya,this.mElang])m.ada=0;this.mNaga.badan.visible=false;for(const m of this.jala)m.visible=false;if(this.b){this.b.angkat=0;this.b.seru=0}this.a=this.b=this.pj=null;this.terang[0]=0;this.tamu=false}
  // tidak ikut dipantulkan air
  tanda(){return[this.segel.m,this.kejut.m]}
  // b: perahu yang melepas jurus. tamu: jurus perahu lain, tanpa kamera dan layar meredup
  mulai(j,b,tamu=false,rupa=0){const J=JURUS[j];if(!J||tamu&&this.a&&!this.tamu)return false;this.bersih();this.a=J;this.b=b;this.tamu=tamu;this.t=this.lalu=0;this.shot=-1;this.kaki=-1;this.f=0;this.lama=J.T+2.6;this.usai=false;this.warnai(J.id,rupa);
    this.gelombang.m.material.uniforms.pecah.value=0;this.s0=b.s;this.kunci=null;this.salah=0;this.tabur=true;this.pk=null;this.sd=b.u>0?-1:1;this.snd.jurus?.(J.id,J.lepas,tamu?.35:1);return true}
  warnai(id,rupa){const R=this.R=rupaJurus(id,rupa),[c1,c2,c3]=R.w.map(c=>new THREE.Color(c));({naga:this.mNaga,harimau:this.mHarimau,buayo:this.mBuaya,elang:this.mElang})[id]?.warna(R.w);this.lentera.u.C1.value.copy(c1);this.lentera.u.C2.value.copy(c2);for(const o of[this.aura,this.segel,this.kejut,this.tirai,this.tiang,this.kilat,this.cakar]){o.u.C2.value.copy(c2);o.u.C3?.value.copy(c3)}}
  // ---------- etalase toko: makhluknya menemani perahu yang diam di menu. Dipanggil tiap gambar, berhenti dengan bersih()
  pajang(j,b,rupa,dt,T){const id=JURUS[j].id,q=id+rupa;if(this.pj!==q){this.bersih();this.pj=q;this.b=b;this.pt=0;this.tabur=true;this.warnai(id,rupa)}const t=this.pt+=dt,m=sst(0,.7,t),LOW=this.LOW,h=heading(b.s,b.ch),p=this.w;this.dt=dt;let L=60;
    this.segel.u.isi.value=clamp(t/.8);this.segel.u.putar.value=t*.02;this.segel.taruh(this.D(0,0,-2,p),11.5,.42*m);this.aura.ikut(b.g,(id==='petir'?.7:.22)*m);this.terang[1].copy(b.world(1,4,-7));
    if(id==='naga'){const N=this.mNaga;N.besar=1.45;N.ada=m;N.ikut(T,(k,o)=>{const a=1.1+k*8.2-T*.35,r=3.1*sst(.02,.24,k),e=sst(.02,.24,k);return this.D(mix(1.5+.35*sin(T*.5),cos(a)*r,e),mix(3.4+.3*sin(T*.8),1.2+sin(a)*r*.95,e),mix(-10.6,10,k),o)},.22+.18*sin(T*.9),.52,0);this.terang[1].copy(N.P[1]);L=110}
    else if(id==='harimau'){const H=this.mHarimau,S=2.05,g=H.g;H.ada=m;H.m.uniforms.nyala.value=.6;g.scale.setScalar(S);H.lari(T,.04+.012*sin(T*1.3),.16,.12+.22*max(0,sin(T*.45)),-.35+.25*sin(T*.4),{leher:-.30,kepala:.18});this.D(3.7,.05,-8.2,g.position);g.rotation.set(0,-h-.22,0,'YXZ');this.terang[1].copy(g.position);this.terang[1].y+=2.6;L=80;if(Math.random()<.5)this.fx.bara(H.titik(rnd(2)|0,rnd(.4,-.4),1.4,rnd(.8,-.6),this.w2),this.R.bara,1,.5,.4)}
    else if(id==='buayo'){const B=this.mBuaya,S=1.5,g=B.g;B.ada=m;B.m.uniforms.tembus.value=.85;B.m.uniforms.nyala.value=.8;g.scale.set(S,S,S);B.gerak(T,.22+.25*max(0,sin(T*.6)),.32,T*.32);this.D(3.5,-.34+.10*sin(T*1.1),-7.6,g.position);g.rotation.set(-.06,-h-.30+.05*sin(T*.4),.03*sin(T*.9),'YXZ');this.terang[1].copy(g.position);this.terang[1].y+=2.4;L=80;if(Math.random()<(LOW?.2:.6)){const w=B.titik([1,0,3,5][rnd(4)|0],rnd(.7,-.7),.4,rnd(2,-3),this.w2);w.y=b.wl+.05;this.fx.splash(w,{x:0,z:0},2,.35)}}
    else if(id==='elang'){const E=this.mElang,g=E.g;E.ada=m;E.m.uniforms.nyala.value=.72;g.scale.setScalar(1.75);E.terbang(T,T*.62,.85,0,.05);g.position.copy(b.world(.4,4.5,-6.4));g.position.y+=E.angkat*.8;g.rotation.set(.08,-h-.12+.05*sin(T*.5),.04*sin(T*.7),'YXZ');this.terang[1].copy(g.position);this.terang[1].y-=1.2;if(Math.random()<.35)this.fx.bara(E.titik([2,5][rnd(2)|0]+(rnd(3)|0),rnd(3,-3),0,1,this.w2),this.R.bara,1,.4,.4,null,1.6,.06)}
    else if(id==='petir'){const P=this.kilat;P.m.visible=true;if((this.sp=(this.sp||0)+dt)>1.25){this.sp=0;this.salah^=1;const j=rnd(13,5),k=this.salah?rnd(6.5,3):rnd(1,-3),x=.6-.67*j-.74*k,z=-7.4+.74*j-.67*k,o=this.D(x,.1,z,V(0,0,0));P.sambar(this.D(x+rnd(5,-5),46,z+4,V(0,0,0)),o,.15,.55,3);this.fx.slam(o,{x:0,z:0},.5);this.fx.bara(o,this.R.bara,LOW?8:26,5,.4,null,.9,.06);this.kedip?.(.05);this.kil=1}if((this.sq=(this.sq||0)+dt)>.10){this.sq=0;const s=rnd(1)<.5?-1:1,z=rnd(5,-9);P.sambar(b.world(s*rnd(1.1,.4),rnd(1.7,.3),z),b.world(-s*rnd(1.5,.2),rnd(2.4,.2),z-rnd(4,1.2)),.024,.18,1)}this.kil=damp(this.kil||0,0,5,dt);L=50+140*this.kil}
    else{const l=this.lentera,q=t%17;if(q<this.ql||this.tabur){this.tabur=false;l.tebar(b.s,b.u,b.ch)}this.ql=q;l.m.visible=true;l.u.t.value=.4+q*.62;l.u.k.value=sst(0,1.2,q)*(1-sst(15.2,16.8,q));l.u.pusat.value.copy(this.D(0,0,0,this.w2));l.u.pilin.value=0;L=70}
    this.terang[0]=L*m}
  // bidikan tunggal: selama ini perahu lain disembunyikan supaya tidak menghalangi kamera
  get sorot(){return this.jalan&&!this.singkat&&this.shot<BIDIK[this.a.id].length-1}
  get jalan(){return!!this.a&&!this.tamu&&!this.usai&&this.t<this.a.T}
  lewat(t){return this.lalu<t&&this.t>=t}
  // tempat menurut perahu, mengikuti lengkung sungai
  D(x,y,z,o){const b=this.b,ch=b.ch,s=min(b.s-z*rate(b.s,ch),ch?BR[ch].b-2:1e9),d=sst(12,34,-z),w=max(1,halfW(s,ch)-2);return place(s,clamp(mix(b.u,b.u*.35,d)+x,-w-9*(y>3?1:0),w+9*(y>3?1:0)),mix(b.wl??wy(s,ch),wy(s,ch),sst(6,16,abs(z)))+y,o,ch)}
  sembur(x,z,pw,n=1){const p=this.D(x,.1,z,this.w2);for(let i=0;i<n;i++)this.fx.slam(p,{x:0,z:0},pw*(this.LOW?.55:1));return p}
  // arahkan makhluk (menghadap -z) ke arah f
  hadap(g,f,up=V(0,1,0),m=this.mm||(this.mm=new THREE.Matrix4())){const F=f.clone().normalize(),s=F.clone().cross(up).normalize(),u=s.clone().cross(F);g.quaternion.setFromRotationMatrix(m.makeBasis(s,u,F.negate()))}
  // dipanggil tiap gambar. jam: waktu adegan dari aturan main (null kalau sudah lewat atau ini jurus perahu lain)
  update(dt,T,wt,jam=null){const a=this.a;if(!a)return;this.lalu=this.t;this.t=jam===null?this.t+dt:max(this.t,jam);const t=this.t,b=this.b,R=this.R,L=a.lepas;if(t>=this.lama||!b.g.visible){this.bersih();return}
    this.T=T;this.dt=dt;b.angkat=a.id==='elang'?TINGGI*sst(L-.1,L+.8,t)*(1-sst(a.T-.75,a.T-.08,t)):0;b.seru=(1-sst(a.T-.9,a.T-.2,t))*(t>L-.45&&t<L+1.3?1:.35);
    // yang sama untuk semua: segel di air, selubung tenaga, gelombang kejut, dan bara yang naik dari perahu
    const p=this.D(0,0,0,this.w),k=sst(L-.15,L+.25,t)*(1-sst(a.T-.5,a.T+.5,t)),terbang=b.angkat>1;this.aura.ikut(b.g,k*(a.id==='lampion'?.55:.85));this.segel.u.isi.value=clamp(t/(L*.72));this.segel.u.putar.value=t*.045;this.segel.taruh(p,mix(9,12.5,sst(0,L,t))*(1+.35*sst(L,L+.5,t)),(1-sst(L+.05,L+.6,t))*.75);
    {const f=clamp((t-L)/.95);if(f>0&&f<1){if(!this.pk)this.pk=p.clone();this.kejut.taruh(this.pk,3+30*Math.pow(f,.6),(1-f)*(1-f)*1.3,.5)}else{this.kejut.m.visible=false;this.pk=null}}
    this.em=(this.em||0)+dt*(t<L?60:t<a.T?110:0)*(this.LOW?.35:1);for(;this.em>1;this.em--){const w=b.world(rnd(1.5,-1.5),rnd(1.2),rnd(HL,-HL));this.fx.bara(w,R.bara,1,t<L?1.6:.8,.2,t<L?{x:0,y:2.5,z:0}:null,1.2,.055)}
    if(this.lewat(L)&&!terbang)for(const z of[-7,0,7])for(const x of[-2.2,2.2])this.sembur(x,z,1.15);
    this.terang[0]=0;this[a.id](t,dt,T,wt);
    if(t<a.T+.2&&!this.terang[0]){this.terang[0]=70*(t<L?.6*sst(0,.4,t):1-sst(a.T-.6,a.T+.2,t));this.terang[1].copy(b.world(0,4.2,-6))}}
  // ---------- naga: muncul di belakang, melilit perahu, lalu terbang di depan sambil membelah sungai
  naga(t,dt,T){const N=this.mNaga,P=N.P,LOW=this.LOW;N.besar=1.6+.7*sst(1.5,2.3,t);N.ada=sst(.08,.34,t)*(1-sst(3.95,4.4,t));const tarik=mix(2,15,sst(1.35,2.1,t)),buka=t<.75?sst(.36,.5,t)*(1-sst(.68,.78,t)):t<2.4?sst(1.32,1.45,t)*(1-sst(1.9,2.3,t)):.25+.2*sin(T*3);
    N.ikut(T,(k,o)=>{const q=GN(t-k*.92);return this.D(q[0]+sin(T*4.4-k*8)*k*1.0,q[1]+k*sin(T*3.1-k*6)*.45,q[2]+k*tarik,o)},buka,.52,t<.75?-.12:0);if(N.ada<.02)N.badan.visible=false;
    if(this.lewat(.12)){this.sembur(-4,15,1.6,3);this.snd.auman('naga',.9)}if(this.lewat(1.42))this.snd.auman('naga',1.1);
    for(const[q,x,z]of[[.97,1.6,3],[1.08,-3.4,0]])if(this.lewat(q)){this.sembur(x,z,1.3,2);this.snd.slam?.(.5)}
    if(t<4){this.fx.bara(P[2],this.R.bara,LOW?1:4,1.4,.6);const w=P[3+rnd(22)|0];if(w.y>this.b.wl+.4)this.fx.splash(w,{x:0,z:0},LOW?2:6,.6)}
    this.tirai.ikut(this.b,sst(1.4,1.85,t)*(1-sst(3.5,4.4,t)));if(t>1.5&&t<3.8&&(this.sp=(this.sp||0)+dt)>.07){this.sp=0;const w=this.D(rnd(3.5,-3.5),.1,-15-rnd(9),this.w2);this.fx.slam(w,{x:0,z:0},LOW?.4:.8)}
    if(this.lewat(4.02)){this.sembur(0,-39,2,4);this.snd.slam?.(.8)}
    this.terang[0]=150*N.ada;this.terang[1].copy(P[1]);this.tiang.taruh(this.D(0,0,2,this.w2),5.5*(1-.4*sst(.9,1.6,t)),34,sst(.6,1.0,t)*(1-sst(1.36,1.42,t))*.9)}
  // ---------- harimau: bayangan raksasa di belakang penari, melompati perahu, lalu berlari membuka jalan
  harimau(t,dt,T){const H=this.mHarimau,LOW=this.LOW,b=this.b,L=this.a.lepas,Tz=this.a.T;let y=0,k=1,mulut=.35,toleh=0;const g=H.g;
    if(t<.62){H.ada=sst(.0,.30,t)*(1-sst(.52,.64,t));H.m.uniforms.nyala.value=.5;g.scale.setScalar(9);this.D(this.tegak?.9:2.6,-11.0+1.9*sst(0,.5,t),20,g.position);H.lari(T,.1,.10,sst(.18,.36,t),0,{leher:-.30,kepala:-.16});g.rotation.set(0,-heading(b.s,b.ch)-b.psi,0);if(this.lewat(.16))this.snd.auman('harimau',1.1);this.terang[0]=90*H.ada;this.terang[1].copy(b.world(0,5,-1));return}
    H.m.uniforms.nyala.value=.7;const S=2.9+.45*sst(L+.7,L+1.4,t);g.scale.setScalar(S);const v=max(14,b.gs||b.v);
    if(t<L){H.ada=sst(.60,.74,t);const q=GH(t),q2=GH(t+.03);this.D(...q,g.position);this.D(...q2,this.w);const f=this.w.sub(g.position);f.x+=sin(heading(b.s,b.ch))*2;f.z-=cos(heading(b.s,b.ch))*2;H.lari(T,.62+.25*sst(.6,1.3,t),.9,.9,0,{leher:-.34,kepala:.26});this.hadap(g,f);if((this.sp=(this.sp||0)+dt)>.02){this.sp=0;this.fx.bara(H.titik(0,rnd(.4,-.4),1.1,rnd(1,-1),this.w),this.R.bara,LOW?2:7,1.6,.9)}}
    else{const e=t-L,z=-18-1.5*sst(0,1.6,e)-12*sst(Tz-.7,Tz+.1,t),x=mix(-.7,0,sst(0,1,e))+1.6*sin(e*2.1)*sst(.4,1.2,e);H.ada=1-sst(Tz-.55,Tz+.05,t);this.f+=dt*v*.112;mulut=.35+.35*sin(T*3)+(e<.75?.5:0);toleh=e<.95?-.75*sst(.1,.3,e)*(1-sst(.7,.95,e)):0;H.lari(T,this.f,1,clamp(mulut),toleh,{leher:-.42,kepala:.32});const p=this.D(x,.05,z,g.position);p.y+=H.naik*S;const s=min(b.s-z*rate(b.s,b.ch),b.ch?BR[b.ch].b-2:1e9);g.rotation.set(0,-heading(s,b.ch)-1.6*2.1*cos(e*2.1)*.035*sst(.4,1.2,e),-.12*cos(e*2.1),'YXZ');
      if(this.lewat(L+.02)){this.sembur(-.7,-18,1.9,3);this.snd.auman('harimau',1.2)}const kaki=Math.floor(this.f*4);if(kaki!==this.kaki&&H.ada>.3){this.kaki=kaki;const w=H.titik([7,16,10,13][kaki&3],[.3,.32,-.3,-.32][kaki&3],.1,[-.8,.8,-.8,.8][kaki&3],this.w2);w.y=this.D(x,.1,z,this.w).y;const h=heading(b.s);this.fx.splash(w,{x:sin(h)*v*.7,z:-cos(h)*v*.7},LOW?8:22,1.6);this.fx.bara(w,this.R.bara,LOW?4:12,1.8,.3)}
      if(t<Tz-.2)this.fx.bara(H.titik(rnd(2)|0,rnd(.4,-.4),1.5,rnd(.8,-.6),this.w),this.R.bara,LOW?1:4,.8,.4);if(this.lewat(Tz-.5))this.fx.bara(H.titik(1,0,1.2,0,this.w),this.R.bara,LOW?40:140,5,1.4,{x:sin(heading(b.s))*v,y:1,z:-cos(heading(b.s))*v},1.6,.08)}
    // tebasan cakar: sekali saat mendarat, dua kali saat berlari
    for(const[q,a]of[[L+.12,.5],[2.65,-.6],[3.05,.4]]){const f=(t-q)/.42;if(f>0&&f<1){this.cakar.tebas(H.titik(1,0,1.35,-3.0,this.w),g.quaternion.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),a)),S*2.6,f)}if(this.lewat(q)){this.snd.whoosh?.(1);this.fx.bara(H.titik(1,0,1.3,-2.4,this.w2),this.R.bara,LOW?14:50,7,1.4)}}
    this.terang[0]=130*H.ada;this.terang[1].copy(g.position);this.terang[1].y+=3}
  // ---------- buayo putih: bayangan raksasa lewat di bawah, melompat di depan haluan, lalu ombaknya mendorong perahu
  buayo(t,dt,T,wt){const B=this.mBuaya,b=this.b,g=B.g,LOW=this.LOW,L=this.a.lepas,Tz=this.a.T;
    if(t<.62){B.ada=.85*sst(.02,.22,t)*(1-sst(.52,.62,t));B.m.uniforms.tembus.value=.30;B.m.uniforms.nyala.value=.16;g.scale.set(7.2,.22,7.2);const z=mix(26,-13,t/.62);this.D(0,.14,z,g.position);B.gerak(T,.10,.5,T*.9);g.rotation.set(0,-heading(b.s-z,b.ch)-b.psi,0,'YXZ');this.terang[0]=40;this.terang[1].copy(b.world(0,3,0));return}
    if(t<2.02){B.ada=sst(.62,.72,t)*(1-sst(1.85,2,t));B.m.uniforms.tembus.value=.85;B.m.uniforms.nyala.value=1;const S=2.5;g.scale.set(S,S,S);const q=GB(t),q2=GB(t+.04);this.D(...q,g.position);const f=this.D(...q2,this.w).sub(g.position);B.gerak(T,t<1.28?1.1*sst(.8,1.05,t):1.1*(1-sst(1.28,1.38,t)),.5,t*1.6);const up=V(sin(t*1.4-1.2)*.5,1,.25);this.hadap(g,f,up);
      if(this.lewat(1.36))this.snd.katup();if(this.lewat(.80)){this.sembur(6.5,-16,2.2,4);this.snd.auman('buaya',1.1);this.snd.slam?.(.8)}if(this.lewat(1.60)){this.sembur(-8.5,-18,2.4,4);this.snd.slam?.(1.1)}
      for(let i=0;i<(LOW?2:7);i++){const w=B.titik([0,1,3,4,5][rnd(5)|0],rnd(.5,-.5),.3,rnd(3,-1.5),this.w2);if(w.y>b.wl+.5)this.fx.splash(w,{x:0,z:0},LOW?2:5,.9)}this.fx.bara(B.titik(1,0,.6,-2.2,this.w2),this.R.bara,LOW?1:3,1.2,.7);this.terang[0]=130*B.ada;this.terang[1].copy(g.position)}else{const e=t-2.02,S=2.3;B.ada=sst(.25,.7,e)*(1-sst(Tz-.5,Tz+.1,t));B.m.uniforms.nyala.value=.8;g.scale.set(S,S,S);const x=-this.sd*(5.6+.7*sin(t*1.7)),z=-13-3*sst(.3,1.6,e);this.D(x,-1.15+.18*sin(t*5),z,g.position);B.gerak(T,.10+.10*sin(t*4),.55,t*1.9);const s=min(b.s-z*rate(b.s,b.ch),b.ch?BR[b.ch].b-2:1e9);g.rotation.set(.05,-heading(s,b.ch)-.12*this.sd*cos(t*1.7),.05*sin(t*1.7),'YXZ');if(B.ada>.4)for(let i=0;i<(LOW?2:6);i++){const w=B.titik([1,0,3,5][rnd(4)|0],rnd(.7,-.7),.5,rnd(2,-3),this.w2);w.y=this.D(x,.1,z,this.w).y;this.fx.splash(w,{x:sin(heading(s))*b.gs*.8,z:-cos(heading(s))*b.gs*.8},LOW?2:4,.9)}}
    // ombak besar dari belakang
    const O=this.gelombang,k=sst(L-.05,L+.55,t)*(1-sst(Tz-1.3,Tz-.5,t));if(k>.02&&!b.ch){O.susun(b.s-(13.5+2*(1-k))*rate(b.s,0),999,k*1.12,T,wt,-1);if(this.lewat(L)){for(let x=-9;x<10;x+=4.5)this.sembur(x,14,1.7);this.snd.slam?.(1.3)}for(let i=0;i<(LOW?1:5);i++){const p=this.D(rnd(9,-9),4.2*k,12.5,this.w2),h=heading(b.s);this.fx.add(p.x,p.y,p.z,sin(h)*(b.gs+4),1+rnd(2),-cos(h)*(b.gs+4),1,.02+rnd(.03),0);if(i<2)this.fx.add(p.x,p.y,p.z,sin(h)*b.gs,1.2,-cos(h)*b.gs,1,.4+rnd(.6),1)}}else O.m.visible=false;
    this.tirai.ikut(b,.55*sst(L+.1,L+.5,t)*(1-sst(Tz-.8,Tz,t)))}
  // ---------- elang: menukik dari matahari, mencengkeram perahu, lalu terbang
  elang(t,dt,T){const E=this.mElang,b=this.b,g=E.g,LOW=this.LOW,L=this.a.lepas,Tz=this.a.T,S=3.0;g.scale.setScalar(S);E.ada=sst(0,.12,t)*(1-sst(Tz-.1,Tz+.75,t));E.m.uniforms.nyala.value=.72;
    if(t<1.5){const q=GE(t),q2=GE(t+.03);this.D(...q,g.position);const f=this.D(...q2,this.w).sub(g.position);f.y=mix(f.y,-.02,sst(1.12,1.34,t));const h=heading(b.s,b.ch)+b.psi,n=sst(1.0,1.34,t);f.normalize().multiplyScalar(1-n).add(V(sin(h)*n,0,-cos(h)*n));this.hadap(g,f);const lipat=sst(.45,.75,t)*(1-sst(1.02,1.22,t));E.terbang(T,t<.5?t*1.3:.2+max(0,t-1.02)*1.9,t<.45?.6:1,lipat,lipat*.1);if(this.lewat(.06)||this.lewat(1.02))this.snd.auman('elang',1);if(this.lewat(.62))this.snd.whoosh?.(1.2)}
    else{const lp=sst(Tz-.85,Tz+.7,t);this.f=max(this.f,.2+(1.5-1.02)*1.9)+dt*mix(1.35,1.0,sst(1.6,2.4,t));b.g.updateMatrixWorld();g.position.copy(b.world(0,3.05+lp*15,-.4-lp*26));const h=heading(b.s,b.ch)+b.psi;g.rotation.set(-.05-.30*lp,-h,-(b.roll||0)*1.4,'YXZ');E.terbang(T,this.f,.95,0,-.05);g.position.y+=E.angkat*S*.25}
    if(this.lewat(L)){for(const z of[-8,-4,0,4,8])this.sembur(rnd(2,-2),z,1.5);this.fx.bara(b.world(0,2,0),this.R.bara,LOW?50:200,7,3,null,2,.09);this.snd.slam?.(.9)}
    // air yang jatuh dari lambung, dan bulu emas dari sayap
    if(b.angkat>.4&&t<Tz-.2)for(let i=0;i<(LOW?2:8)*(1.35-sst(L,L+1.8,t));i++){const w=b.world(rnd(.5,-.5),-.1,rnd(HL,-HL)),h=heading(b.s,b.ch);this.fx.add(w.x,w.y,w.z,sin(h)*b.gs*.7,-1,-cos(h)*b.gs*.7,.95,.014+rnd(.02),0)}
    if(t>.2&&t<Tz)for(const s of[2,5])if(Math.random()<.7)this.fx.bara(E.titik(s+rnd(3)|0,(s===2?1:-1)*rnd(3.4,1),0,1.2,this.w2),this.R.bara,LOW?1:3,.6,.5,null,1.6,.07);
    this.terang[0]=70*E.ada;this.terang[1].copy(g.position);this.terang[1].y-=1;this.tiang.taruh(this.D(0,0,0,this.w2),4.5,42,sst(1.0,1.26,t)*(1-sst(1.28,1.3,t))*.9)}
  // ---------- halilintar: langit gelap, petir menyambar perahu, lalu melesat dengan listrik di sekujur lambung
  petir(t){const b=this.b,P=this.kilat,LOW=this.LOW,L=this.a.lepas,Tz=this.a.T,langit=(x,z)=>this.D(x,95,z,V(0,0,0));
    const kena=(q,w,cb=3)=>{if(!this.lewat(q))return false;const o=b.world(0,1.2,rnd(4,-7));P.sambar(langit(rnd(22,-22),rnd(10,-25)),o,w,.42,cb);this.fx.bara(o,this.R.bara,LOW?20:70,8,.5,null,.9,.07);this.kedip?.(w>.2?.42:.2);this.snd.sambar?.(w>.2?1:.55);return true};
    kena(.10,.10);kena(.62,.24);kena(.98,.16);if(kena(L,.34)){P.sambar(langit(9,-6),b.world(0,1,-6),.26,.5,3);P.sambar(langit(-9,4),b.world(0,1,5),.26,.5,3)}
    // sambaran ke air di kiri kanan sesudahnya
    if(t>L+.4&&t<Tz-.4&&(this.sp=(this.sp||0)+this.dt)>.42){this.sp=0;this.salah^=1;const x=(this.salah?1:-1)*rnd(9,5),z=-rnd(38,8),o=this.D(x,.1,z,V(0,0,0));P.sambar(langit(x*1.6,z-8),o,.15,.34,3);this.fx.slam(o,{x:0,z:0},LOW?.7:1.3);this.fx.bara(o,this.R.bara,LOW?10:36,6,.4,null,.9,.06);this.snd.sambar?.(.4)}
    // listrik merambat di lambung
    if(t>.35&&t<Tz&&(this.sq=(this.sq||0)+this.dt)>(LOW?.10:.05)){this.sq=0;const s=rnd(1)<.5?-1:1,z=rnd(8,-9);P.sambar(b.world(s*rnd(1.2,.5),rnd(1.9,.3),z),b.world(-s*rnd(1.6,.2),rnd(2.6,.2),z-rnd(5,1.5)),.028,.16,1)}
    P.m.visible=t<Tz+.6;this.tirai.ikut(b,.8*sst(L,L+.35,t)*(1-sst(Tz-.7,Tz,t)));this.tiang.taruh(this.D(0,0,0,this.w2),3.0,80,sst(.6,.66,t)*(1-sst(.7,1.05,t))*.8);
    this.terang[0]=(t<L?70:110)*(1-sst(Tz-.6,Tz,t))*(.7+.3*sin(this.T*47));this.terang[1].copy(b.world(0,4,-3))}
  // ---------- seribu lampion: malam turun, lampion naik dari sungai, cahayanya jadi perisai
  lampion(t){const b=this.b,l=this.lentera,L=this.a.lepas,Tz=this.a.T;if(this.tabur){this.tabur=false;l.tebar(b.s,b.u,b.ch)}l.m.visible=true;l.u.t.value=t;l.u.k.value=1-sst(Tz+.6,Tz+2.4,t);l.u.pusat.value.copy(this.D(0,0,0,this.w2));l.u.pilin.value=.55*sst(L-.6,L+.1,t)*(1-sst(L+.1,L+1.6,t));
    if(this.lewat(L)){this.fx.bara(b.world(0,2,0),this.R.bara,this.LOW?60:240,8,2.4,null,2,.08)}if(t>L-.7&&t<L&&!this.LOW)for(let i=0;i<5;i++){const a=rnd(TAU),r=rnd(9,5),w=b.world(cos(a)*r*.6,rnd(6,1),sin(a)*r);this.fx.add(w.x,w.y,w.z,(b.g.position.x-w.x)*1.7+sin(heading(b.s))*b.gs*1.3,(b.g.position.y+1.5-w.y)*1.7,(b.g.position.z-w.z)*1.7-cos(heading(b.s))*b.gs*1.3,.7,.07,5)}
    this.tiang.taruh(this.D(0,0,0,this.w2),4.2,46,sst(L-.35,L-.05,t)*(1-sst(L+.4,L+1.1,t))*.9*(t>L&&t<L+.09?0:1));this.terang[0]=95*sst(.05,.5,t)*(1-sst(Tz-.2,Tz+.8,t));this.terang[1].copy(b.world(0,4,-5))}
  // ---------- cahaya makhluknya jatuh ke perahu dan penari: meminjam lampu obor terdekat
  terangi(lamps){if(!(this.a||this.pj)||!(this.terang[0]>1)||!lamps.length)return;const[i,p,]=this.terang,l=lamps[0];l.position.copy(p);l.color.setRGB(...this.R.lampu);l.distance=44;l.intensity=i}
  // ---------- layar: warna dunia, garis kecepatan, dan kedipan. F: uniform dari post.js
  layar(F){const a=this.a;F.garis.value.x=0;F.hentak.value=0;F.flashC.value.set(1,.9,.7);if(!a||this.tamu||this.usai){F.nada.value.w=0;return}const t=this.t,L=a.lepas,n=this.R.nada,k=sst(0,.16,t)*mix(.94,.50,sst(L-.02,L+.35,t))*(1-sst(a.T-.55,a.T+.15,t));F.nada.value.set(...n,k);const c=this.kilat.u.C3.value;F.garisC.value.set(c.r,c.g,c.b);F.garis.value.set((this.tenang?0:this.singkat?.35:.62)*sst(L,L+.12,t)*mix(1,.32,sst(L+.35,L+1.1,t))*(1-sst(a.T-1.1,a.T-.3,t)),.5,.54);
    // satu kedipan saja, supaya aman untuk mata
    if(!this.tenang&&t>=L&&t<L+.075)F.hentak.value=1;F.flashC.value.set(c.r,c.g,c.b);if(t>L&&!this.tenang)F.zoom.value=max(F.zoom.value,1.5*(1-sst(L+.4,a.T,t)));F.sat.value*=1.06}
  // ---------- kamera. W(x,y,z,o,diri): tempat di perahu -> dunia. Mengembalikan {f,k,cut,roll,focus} atau null
  kamera(W,tall,tp,tt){this.tegak=tall;if(!this.jalan||this.singkat)return null;const t=this.t,B=BIDIK[this.a.id];let i=B.length-1;while(i&&t<B[i][0])i--;const t0=B[i][0],t1=B[i+1]?.[0]??this.a.T,e=clamp((t-t0)/(t1-t0)),r=B[i][1](this,e,t-t0,W,tp,tt)||[],cut=i!==this.shot;this.shot=i;const f=r[0]||55;return{f:tall?min(92,f*1.30):f,k:r[3]||60,cut,roll:r[1]||0,focus:r[2]||[0,10,1]}}
}
// ---------- potret jurus untuk tombol dan kartu toko: makhluknya difoto sekali, lalu disimpan
const FOTO=new Map(),FS=256;
const petirDatar=(g,R,seed)=>{let q=seed;const r=()=>(q=(q*16807)%2147483647)/2147483647,garis=(x0,y0,x1,y1,w,n)=>{const P=[[x0,y0]];for(let i=1;i<n;i++){const t=i/n;P.push([mix(x0,x1,t)+(r()-.5)*46*(n/9),mix(y0,y1,t)+(r()-.5)*12])}P.push([x1,y1]);for(const[c,l,b]of[[R.w[1],w*3.2,26],[R.w[1],w*1.6,10],[R.w[2],w,4]]){g.strokeStyle=c;g.lineWidth=l;g.shadowColor=R.w[1];g.shadowBlur=b;g.globalAlpha=l>w*2?.35:1;g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}g.globalAlpha=1;return P};
  g.lineJoin='miter';g.lineCap='round';const P=garis(150,14,112,240,9,9);garis(...P[3],212,150,5,5);garis(...P[5],38,206,5,5);garis(...P[2],62,96,4,4)};
const lampionDatar=(g,R)=>{for(const[x,y,s,m]of[[186,66,.40,.18],[62,82,.34,-.2],[128,136,1,.03]]){g.save();g.translate(x,y);g.rotate(m);g.scale(s,s);const h=g.createRadialGradient(0,0,20,0,0,120);h.addColorStop(0,R.w[1]+'88');h.addColorStop(1,R.w[1]+'00');g.fillStyle=h;g.fillRect(-130,-130,260,260);
    const b=new Path2D();b.moveTo(-34,72);b.bezierCurveTo(-62,40,-66,-30,-44,-74);b.quadraticCurveTo(0,-92,44,-74);b.bezierCurveTo(66,-30,62,40,34,72);b.closePath();const v=g.createLinearGradient(0,76,0,-84);v.addColorStop(0,R.w[2]);v.addColorStop(.35,R.w[1]);v.addColorStop(1,R.w[0]);g.fillStyle=v;g.shadowColor=R.w[1];g.shadowBlur=24;g.fill(b);g.shadowBlur=0;g.save();g.clip(b);g.strokeStyle=R.w[0]+'aa';g.lineWidth=4;for(const k of[-.62,0,.62]){g.beginPath();g.moveTo(k*42,-90);g.quadraticCurveTo(k*88,-10,k*50,76);g.stroke()}g.fillStyle=R.w[2]+'cc';for(let i=-3;i<4;i++){g.beginPath();g.moveTo(i*20-10,-34);g.lineTo(i*20,-56);g.lineTo(i*20+10,-34);g.fill()}g.restore();
    g.fillStyle='#5a2a10';g.fillRect(-36,70,72,9);g.restore()}};
export function potret(R,A,j,rupa=0){const k=j+'.'+rupa;if(FOTO.has(k))return FOTO.get(k);const J=JURUS[j],W=rupaJurus(J.id,rupa),c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=FS;FOTO.set(k,c);if(J.id==='petir'){petirDatar(g,W,77);return c}if(J.id==='lampion'){lampionDatar(g,W);return c}
  const m={naga:A.mNaga,harimau:A.mHarimau,buayo:A.mBuaya,elang:A.mElang}[J.id],sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,90),u=m.m.uniforms,lama={C1:u.C1.value.clone(),C2:u.C2.value.clone(),C3:u.C3.value.clone(),ada:m.ada,tembus:u.tembus.value,nyala:u.nyala.value,badan:m.badan?.visible,p:m.g.position.clone(),q:m.g.quaternion.clone(),s:m.g.scale.clone(),besar:m.besar},o=V(0,60,0);
  m.warna(W.w);m.ada=1;u.tembus.value=.95;u.nyala.value=.55;m.g.position.copy(o);m.g.rotation.set(0,0,0);m.g.scale.setScalar(1);let a,b;
  if(J.id==='naga'){m.besar=1;m.ikut(1.3,(t,P)=>{const s=t*17;P.set(o.x+sin(s*.55)*1.7+s*.75,o.y+2.6+cos(s*.6)*1.4,o.z-2+s*.45)},.8);a=[-5.6,4.5,-6.4];b=[-.3,3.95,-1.7]}else if(J.id==='harimau'){m.lari(1,.62,1,1);a=[-1.75,2.1,-3.75];b=[.0,1.66,-1.08]}else if(J.id==='buayo'){m.gerak(1,1,.3,.2);a=[-3.5,2.2,-6.3];b=[.15,.62,-2.2]}else{m.terbang(1,.12,1,0);a=[-1.6,.75,-3.5];b=[-.12,.30,-.5];cam.fov=46}
  sc.add(m.g);if(m.badan)sc.add(m.badan);cam.position.set(o.x+a[0],o.y+a[1],o.z+a[2]);cam.lookAt(o.x+b[0],o.y+b[1],o.z+b[2]);cam.updateProjectionMatrix();const rt=new THREE.WebGLRenderTarget(FS*2,FS*2,{type:THREE.HalfFloatType}),N=FS*2,px=new Uint16Array(N*N*4),t0=R.getRenderTarget(),cc=R.getClearColor(new THREE.Color()),ca=R.getClearAlpha();R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(sc,cam);R.readRenderTargetPixels(rt,0,0,N,N,px);R.setRenderTarget(t0);R.setClearColor(cc,ca);rt.dispose();
  // dua kali lebih besar lalu diperkecil, supaya tepinya halus
  const d=g.createImageData(FS,FS),H=THREE.DataUtils.fromHalfFloat,f=x=>{x=1-Math.exp(-x*1.25);return x<=.0031308?x*12.92:1.055*Math.pow(x,1/2.4)-.055};for(let y=0;y<FS;y++)for(let x=0;x<FS;x++){const q=[0,0,0,0];for(let i=0;i<4;i++){const e=((N-1-(y*2+(i>>1)))*N+x*2+(i&1))*4;for(let n=0;n<4;n++)q[n]+=min(40,H(px[e+n])||0)/4}const r=f(q[0]),gg=f(q[1]),bb=f(q[2]),al=min(1,max(q[3],r,gg,bb)),e=(y*FS+x)*4;d.data[e]=r/max(al,.001)*255;d.data[e+1]=gg/max(al,.001)*255;d.data[e+2]=bb/max(al,.001)*255;d.data[e+3]=al*255}g.putImageData(d,0,0);
  A.scene.add(m.g);if(m.badan){A.scene.add(m.badan);m.badan.visible=lama.badan;m.besar=lama.besar}u.C1.value.copy(lama.C1);u.C2.value.copy(lama.C2);u.C3.value.copy(lama.C3);m.ada=lama.ada;u.tembus.value=lama.tembus;u.nyala.value=lama.nyala;m.g.position.copy(lama.p);m.g.quaternion.copy(lama.q);m.g.scale.copy(lama.s);return c}
