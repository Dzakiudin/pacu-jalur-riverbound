// Tumbuhan: bentuk pohon, semak, bunga, dan bahan daunnya. Penempatannya diatur di tanah.js.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {A} from './alam.js';
import {SKY,U} from './cahaya.js';
import {rng,clamp,mix,sst,sin,cos,PI,max,min,abs,hypot} from './river.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),TAU=2*PI;
class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
  quad(a,b,c,d,uv,n,s=[1,1,1,1]){const k=this.p.length/3;[a,b,c,d].forEach((v,j)=>{this.p.push(v.x,v.y,v.z);const m=n[j]||n;this.n.push(m.x,m.y,m.z);this.c.push(s[j],s[j],s[j])});const[x,y,w,h]=uv;this.u.push(x,y,x+w,y,x+w,y+h,x,y+h);this.i.push(k,k+1,k+2,k,k+2,k+3)}
  done(){const g=new THREE.BufferGeometry();for(const[k,a,n]of[['position',this.p,3],['normal',this.n,3],['uv',this.u,2],['color',this.c,3]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,n));g.setIndex(this.i);return g}}
const card=(G,c,ax,ay,uv,n,s)=>G.quad(c.clone().sub(ax).sub(ay),c.clone().add(ax).sub(ay),c.clone().add(ax).add(ay),c.clone().sub(ax).add(ay),uv,n,s);
// tajuk: rumpun ranting hasil scan, berdiri tegak dan menghadap ke luar. blobs: [x,y,z,jari-jari]
function crown(seed,blobs,n,size,kinds){const r=rng(seed),G=new Geo,cy=blobs.reduce((a,b)=>a+b[1],0)/blobs.length,H=max(...blobs.map(b=>b[1]+b[3])),L=min(...blobs.map(b=>b[1]-b[3]));for(let i=0;i<n;i++){const b=blobs[i%blobs.length],a=r()*TAU,z=r()*1.75-.75,q=Math.sqrt(max(0,1-z*z)),d=V(q*cos(a),z,q*sin(a)),k=.40+.72*r(),c=V(b[0]+d.x*b[3]*k*1.12,b[1]+d.y*b[3]*.62*k,b[2]+d.z*b[3]*k);
    const f=V(d.x+(r()-.5)*.9,d.y*.45+(r()-.5)*.5,d.z+(r()-.5)*.9).normalize(),sd=V(0,1,0).cross(f).normalize(),up=f.clone().cross(sd),t=(r()-.5)*.9,ax=sd.clone().multiplyScalar(cos(t)).addScaledVector(up,sin(t)),ay=up.clone().multiplyScalar(cos(t)).addScaledVector(sd,-sin(t)),uv=A.uv[kinds[r()*kinds.length|0]],s=size*(.55+.62*r()),m=r()<.5;
    const o=V(c.x,(c.y-cy)*1.2,c.z).normalize().lerp(d,.5).add(V(0,.25,0)).normalize(),hh=(c.y-L)/(H-L),lo=(.40+.60*sst(.45,1,k))*(.62+.38*hh);card(G,c,ax.multiplyScalar(m?-s:s),ay.multiplyScalar(s*uv[3]/uv[2]),uv,o,[lo*.82,lo*.82,lo,lo])}return G}
const limb=(list,a,b,r0,r1)=>{const d=b.clone().sub(a),L=d.length(),g=new THREE.CylinderGeometry(r1,r0,L,6,1,true);g.translate(0,L/2,0);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,u.getY(i)*L*.5);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));g.translate(a.x,a.y,a.z);list.push(g)};
const trunk=(h,r0,r1,bend=0,rep=.5)=>{const g=new THREE.CylinderGeometry(r1,r0,h,9,7,true);g.translate(0,h/2,0);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const y=p.getY(i)/h,fl=1+.9*Math.exp(-y*h*1.6)*(1+.35*cos(Math.atan2(p.getZ(i),p.getX(i))*4));p.setXYZ(i,p.getX(i)*fl+bend*Math.pow(1-y,2),p.getY(i),p.getZ(i)*fl);u.setXY(i,u.getX(i)*2,y*h*rep)}g.computeVertexNormals();return g};
// pohon lengkap: batang, dahan ke tiap gumpal, lalu daun
function tree(seed,h,r0,r1,bend,blobs,n,size,kinds){const L=[trunk(h,r0,r1,bend)];for(const b of blobs){const y=min(h*.98,max(h*.55,b[1]-b[3]*.9));limb(L,V(bend*Math.pow(1-y/h,2),y,0),V(b[0]*.92,b[1]+b[3]*.1,b[2]*.92),r1*.62,r1*.18)}return{g:crown(seed,blobs,n,size,kinds).done(),t:mergeGeometries(L)}}
function palm(seed,base=9,n=26,up=1.12,wd=1){const r=rng(seed),G=new Geo,[u0,v0,uw,vh]=A.uv.palm;for(let i=0;i<n;i++){const a=i*2.4+r()*.4,el=up-i/n*(up+.73)*wd+(r()-.5)*.2,L=4.3+r()*.9,o=V(cos(a),0,sin(a)),sd=V(-sin(a),0,cos(a));let p=V(0,base,0),e=el;const N=6;for(let k=0;k<N;k++){const q=p.clone().add(o.clone().multiplyScalar(cos(e)*L/N)).add(V(0,sin(e)*L/N,0)),w=1.35,n=o.clone().multiplyScalar(-sin(e)).add(V(0,cos(e),0)),dr=.40+.12*(i/26);
      const l=(v,s)=>v.clone().add(sd.clone().multiplyScalar(s*w*.92)).addScaledVector(n,-w*dr*abs(s));
      for(const s of[-1,1])G.quad(l(p,0),l(q,0),l(q,s),l(p,s),[u0+k/N*uw,v0+vh/2,uw/N,s*vh/2],n.clone().add(sd.clone().multiplyScalar(s*.5)).normalize(),Array(4).fill(i>19?.5:.78));p=q;e-=.26+.055*k}}return G.done()}
function banana(seed){const r=rng(seed),G=new Geo,[u0,v0,uw,vh]=A.uv.ban;for(let i=0;i<10;i++){const a=i*2.4,o=V(cos(a),0,sin(a)),sd=V(-sin(a),0,cos(a));let p=V(0,1.6+r()*.4,0),e=1.30-r()*.75;const N=5,L=2.5+.5*r();for(let k=0;k<N;k++){const q=p.clone().add(o.clone().multiplyScalar(cos(e)*L/N)).add(V(0,sin(e)*L/N,0)),n=o.clone().multiplyScalar(-sin(e)).add(V(0,cos(e),0)),w=L*.5;for(const s of[-1,1]){const l=(v,z)=>v.clone().addScaledVector(sd,z*s*w).addScaledVector(n,-z*w*.22);G.quad(l(p,0),l(q,0),l(q,1),l(p,1),[u0+k/N*uw,v0+vh/2,uw/N,s*vh/2],n.clone().addScaledVector(sd,s*.35).normalize(),[.6,.7,.8,.7])}p=q;e-=.30+.09*k}}return G.done()}
// tanaman rendah: beberapa lembar bersilang, pangkalnya gelap. h: tinggi dalam meter
function low(seed,kinds,n,h,spread,lean=.18){const r=rng(seed),G=new Geo;for(let i=0;i<n;i++){const uv=A.uv[kinds[i%kinds.length]],a=i*PI/n+r()*.5,hh=h*(.8+.4*r()),w=hh*uv[2]/uv[3]/2,x=V(cos(a)*w,0,sin(a)*w),y=V(-sin(a)*lean*hh*(r()-.5)*2,hh/2,cos(a)*lean*hh*(r()-.5)*2),c=V((r()-.5)*spread,hh/2-.05*hh,(r()-.5)*spread);card(G,c,x,y,uv,V(0,1,0),[.42,.42,1,1])}return G.done()}


// batang dan daun menghilang di jarak jauh, digantikan gambar pohon yang datar
const gone=(s,far)=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`#ifdef USE_INSTANCING
      if(distance((modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xz,cameraPosition.xz)>${far.toFixed(1)})transformed*=0.;
      #endif
      #include <project_vertex>`)};
// daun: cahaya matahari menembus dari belakang, angin menggoyang pucuk
export function leafMat(map,time,far=1e5,wind=1,test=.36){const m=new THREE.MeshLambertMaterial({map,vertexColors:true,side:THREE.DoubleSide,alphaTest:test,alphaToCoverage:true});
  m.onBeforeCompile=s=>{s.uniforms.T=time;gone(s,far);s.vertexShader='uniform float T;varying float vThin;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vThin=color.r;
      #ifdef USE_INSTANCING
      {vec3 io=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz;float w=SK[6].w,g=.5+.5*sin(dot(io.xz,SK[13].xy)*.05-T*(1.+w*.5)),wq=position.y*.013*${wind.toFixed(2)}*(.35+w*(.5+.7*g));vec2 sw=vec2(sin(T*1.3+io.x*.3+position.y*.4)+.5*sin(T*3.1+io.z+position.x)+w*g*1.6,.7*sin(T*1.7+io.z*.4+position.x*.5)+w*g);
      transformed.xz+=wq*sw;transformed.xz+=w*w*.03*vec2(sin(T*9.+position.x*7.+io.z),cos(T*8.+position.z*6.+io.x))*min(position.y,1.);}
      #endif`);
    s.fragmentShader='varying float vThin;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      {vec2 dd=fwidth(vMapUv)*float(textureSize(map,0).x);diffuseColor.a*=1.+.14*max(0.,log2(max(dd.x,dd.y)));}`).replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);').replace('#include <opaque_fragment>',`
      {vec3 q=normalize(vFogV);float b=pow(max(dot(q,SUN),0.),3.);outgoingLight+=diffuseColor.rgb*SK[9].rgb*vec3(.29,.42,.30)*(.05+1.6*b)*vThin*vThin*vSV.x;outgoingLight*=1.-.25*SK[7].w;}
      #include <opaque_fragment>`)};return m}
export const woodMat=(c,n,k,far)=>{const m=new THREE.MeshLambertMaterial({map:c,normalMap:n,color:k});m.onBeforeCompile=s=>gone(s,far);m.customProgramCacheKey=()=>'wood'+far;return m};

// lembar bunga digambar dari kode: empat jenis, tiap jenis serumpun dengan tangkainya
function flowerTex(){const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),r=rng(31);const C=[['#ff5fa8','#ffd0e6','#ffcf3a'],['#ffc81e','#fff0a0','#7a3a08'],['#e8281e','#ff8a5a','#ffd23a'],['#b98bff','#f3eaff','#ffd84a']];
  for(let k=0;k<4;k++){const X=k*256;g.save();g.beginPath();g.rect(X,0,256,512);g.clip();for(let i=0;i<34;i++){const x=X+30+r()*196,h=120+r()*300;g.strokeStyle=`rgb(${50+r()*40},${100+r()*50},${24+r()*20})`;g.lineWidth=3+r()*4;g.beginPath();g.moveTo(X+128+(x-X-128)*.5,512);g.quadraticCurveTo(x,512-h*.6,x+(r()-.5)*30,512-h);g.stroke();
      for(let j=0;j<2;j++){const y=512-h*(.2+.5*r());g.fillStyle=g.strokeStyle;g.beginPath();g.ellipse(x+(r()-.5)*30,y,20+r()*14,4+r()*3,(r()-.5)*2,0,7);g.fill()}}
    for(let i=0;i<30;i++){const x=X+30+r()*196,y=26+r()*250,R=12+r()*14,sq=.55+.45*r(),a0=r()*6,n=k===1?11:k===3?6:5,tl=(r()-.5)*.8;g.save();g.translate(x,y);g.rotate(tl);g.scale(1,sq);for(let p=0;p<n;p++){g.save();g.rotate(a0+p*TAU/n);const gr=g.createLinearGradient(0,0,R,0);gr.addColorStop(0,C[k][1]);gr.addColorStop(.5,C[k][0]);gr.addColorStop(1,C[k][0]);g.fillStyle=gr;g.beginPath();g.ellipse(R*.58,0,R*.55,R*(k===1?.16:.34),0,0,7);g.fill();g.restore()}g.fillStyle=C[k][2];g.beginPath();g.arc(0,0,R*.22,0,7);g.fill();g.restore()}g.restore()}
  const d=g.getImageData(0,0,1024,512),p=d.data;for(let i=0;i<p.length;i+=4)if(p[i+3]<8){p[i]=90;p[i+1]=120;p[i+2]=50}g.putImageData(d,0,0);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.premultiplyAlpha=false;return t}
function flower(k){const r=rng(k+3),G=new Geo;for(let i=0;i<3;i++){const a=i*PI/3+r()*.4,h=.8,w=.42;card(G,V((r()-.5)*.3,h/2-.03,(r()-.5)*.3),V(cos(a)*w,0,sin(a)*w),V(0,h/2,0),[k*.25,0,.25,1],V(0,1,0),[.45,.45,1,1])}return G.done()}
// teratai: daun bundar mengapung dan bunga berkelopak
function lotus(){const P=[],N=[],C=[],I=[],r=rng(12),tri=(a,b,c,k)=>{const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize(),f=n.y<0;if(f)n.negate();for(const v of f?[a,c,b]:[a,b,c]){I.push(P.length/3);P.push(v.x,v.y,v.z);N.push(n.x,n.y,n.z);C.push(...k)}};
  for(let i=0;i<9;i++){const a=i*2.4,q=.35+i*.20,R=.30+.22*r(),x=cos(a)*q*1.3,z=sin(a)*q*1.3,g=.7+.5*r(),n=11,s=r()*6,y=.02+i*.003;for(let j=0;j<n;j++){const b=s+j/n*5.9,c=s+(j+1)/n*5.9,e=j%2?.018:-.004;tri(V(x,y+.005,z),V(x+cos(b)*R,y+(j%2?.02:0),z+sin(b)*R),V(x+cos(c)*R,y+(j%2?0:.02),z+sin(c)*R),[.05*g,.13*g,.035*g])}}
  for(const[x,z,s]of[[.1,.05,1],[1.15,-.6,.75]])for(let ly=0;ly<3;ly++)for(let j=0;j<8;j++){const a=j/8*TAU+ly*.4,t=[.35,.8,1.15][ly],R=.20*s*(1-.12*ly),c=V(x+cos(a)*R*cos(t),.10*s+R*sin(t),z+sin(a)*R*cos(t)),o=V(x,.05*s,z),w=V(-sin(a),0,cos(a)).multiplyScalar(.055*s),m=o.clone().lerp(c,.55).add(V(0,-.02*s,0));const k=[.9,.28+.12*ly,.45+.1*ly];tri(o,m.clone().add(w),c,k);tri(o,c,m.clone().sub(w),k)}
  const g=new THREE.BufferGeometry();for(const[k,a]of[['position',P],['normal',N],['color',C]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,3));g.setIndex(I);return g}

export const TREES=['rain','lush','tall','gold','palm'];
// semua jenis. n: banyaknya daun menurut mutu gambar
export function species(q,time){const far=q.treeFar,mat=leafMat(A.daun,time,far),low_=leafMat(A.daun,time,q.lowFar),bark=woodMat(A.kulitC,A.kulitN,0xd6c3ac,far),pale=woodMat(A.kulitC,A.kulitN,0xfff0dc,far),pb=woodMat(A.kelapaC,A.kelapaN,0xd8c4a6,far),fm=leafMat(flowerTex(),time,q.lowFar,1,.3);
  const S=['s0','s1','s2'],I=['i0','i1'],P=['p0','p1'],n=k=>q.leaf*k|0,sz=1/Math.sqrt(q.leaf),lm=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  const T={
    rain:{...tree(1,8.6,.46,.24,.5,[[0,9.6,0,3.0],[3.6,8.1,1,2.7],[-3.6,8.4,.6,2.8],[.6,8.0,-3.6,2.7],[-.4,7.8,3.6,2.6],[2.4,10.2,-1.8,2.4],[-2.2,10.6,1.6,2.4]],n(120),1.75*sz,[...S,'i0']),tm:bark,h:14},
    lush:{...tree(7,6.4,.34,.18,-.4,[[0,7.6,0,2.6],[2.4,6.0,.8,2.2],[-2.3,6.3,-.5,2.3],[.2,5.6,2.4,2.1],[-.2,5.8,-2.5,2.1],[.3,9.3,.2,2.0]],n(96),1.5*sz,P),tm:bark,h:12},
    tall:{...tree(2,16.5,.44,.22,-.7,[[0,18.4,0,2.8],[3.2,16.8,1,2.5],[-3.1,17.0,-.8,2.6],[.6,16.4,-3.0,2.4],[-.4,16.6,3.0,2.4],[1.2,13.2,.8,1.6]],n(100),1.7*sz,[...S,...I]),tm:pale,h:22},
    gold:{...tree(5,9.4,.36,.18,.8,[[0,10.6,0,2.5],[2.5,9.0,.8,2.2],[-2.6,9.4,-.4,2.3],[.4,8.8,-2.5,2.1],[-.2,8.4,2.4,2.1]],n(84),1.6*sz,I),tm:pale,h:14},
    palm:{g:palm(3),t:trunk(9.1,.20,.13,1.5,.8),tm:pb,h:13},
    bush:{g:crown(4,[[0,1.0,0,1.4],[1.3,.7,.4,1.0],[-1.2,.8,-.3,1.1],[.2,1.9,-.4,.9]],n(34),1.05*sz,[...P,'s0','s2']).done()},
    ban:{g:banana(5),t:trunk(1.9,.14,.09,0,1),tm:pb},
    nipah:{g:palm(11,.15,15,1.42,.62),scale:1},
    fern:{g:low(6,['fern','anth','fern'],4,.85,.7,.35),low:1},weed:{g:low(8,['weed','cala','weed'],4,.95,.8),low:1},reed:{g:low(9,['gras0'],4,1.35,.7),low:1},grass:{g:low(10,['gras1','gras1','gras0'],3,.62,.6),low:1},
    apung:{g:low(16,['anth','cala','anth'],5,.5,1.1,.5),low:1},
    f0:{g:flower(0),low:1,m:fm},f1:{g:flower(1),low:1,m:fm},f2:{g:flower(2),low:1,m:fm},f3:{g:flower(3),low:1,m:fm},lotus:{g:lotus(),low:1,m:lm,plain:1}};
  for(const k in T){const t=T[k];t.m||(t.m=t.low?low_:mat);t.g.computeBoundingSphere()}return T}
// gambar pohon dari samping, dua sudut, untuk hutan yang jauh
export function portraits(R,T){const n=256,rt=new THREE.WebGLRenderTarget(n*TREES.length,n*2,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,anisotropy:4}),sc=new THREE.Scene(),cc=new THREE.Color,ca=R.getClearAlpha();R.getClearColor(cc);
  const lf=new THREE.MeshBasicMaterial({map:A.daun,vertexColors:true,side:THREE.DoubleSide,alphaTest:.36}),tk=new THREE.MeshBasicMaterial({map:A.kulitC,color:0x9a8a78});R.setClearColor(0x2c3a16,0);R.setRenderTarget(rt);R.clear();R.autoClear=false;rt.scissorTest=true;
  TREES.forEach((k,i)=>{const t=T[k],h=t.h,m=[new THREE.Mesh(t.g,lf),new THREE.Mesh(t.t,tk)];sc.add(...m);for(let j=0;j<2;j++){const c=new THREE.OrthographicCamera(-h/2,h/2,h,0,.1,80),a=j*1.4+.3;c.position.set(sin(a)*30,0,cos(a)*30);c.rotation.y=a;c.updateMatrixWorld();rt.viewport.set(i*n,j*n,n,n);rt.scissor.set(i*n,j*n,n,n);R.setRenderTarget(rt);R.render(sc,c)}sc.remove(...m)});
  rt.scissorTest=false;rt.viewport.set(0,0,n*TREES.length,n*2);R.setRenderTarget(null);R.autoClear=true;R.setClearColor(cc,ca);return rt.texture}
export const treeCards=(tex,near)=>new THREE.ShaderMaterial({uniforms:{...U,t:{value:tex}},side:THREE.DoubleSide,alphaToCoverage:true,
  vertexShader:SKY+`attribute vec4 p;attribute vec4 k;varying vec2 q,u;varying vec3 v,Rt,Fw;varying vec2 sv;varying float c;
    void main(){vec2 d=cameraPosition.xz-p.xy;float l=length(d);d/=max(l,.01);vec3 w=vec3(p.x,p.z,p.y),r=vec3(d.y,0.,-d.x);if(l<${near.toFixed(1)}){gl_Position=vec4(2.,2.,2.,1.);return;}
      float h=p.w;w+=r*position.x*h+vec3(0.,(position.y)*h,0.);q=position.xy;u=vec2((k.x+.5+position.x*(k.z>.5?.98:-.98))/${TREES.length}.,(k.y+clamp(position.y,.004,.996))*.5);v=w-cameraPosition;Rt=r;Fw=vec3(d.x,0.,d.y);c=k.w;sv=svis(w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
  fragmentShader:SKY+`varying vec2 q,u;varying vec3 v,Rt,Fw;varying vec2 sv;varying float c;uniform sampler2D t;
    void main(){vec4 a=texture2D(t,u);vec2 dd=fwidth(u)*vec2(textureSize(t,0));a.a*=1.+.25*max(0.,log2(max(dd.x,dd.y)));if(a.a<.42)discard;
      vec3 n=normalize(Rt*q.x*2.+vec3(0.,(q.y-.5)*1.7,0.)+Fw*.55),al=a.rgb*mix(vec3(.82,.98,.75),vec3(1.12,1.08,.95),c),V=normalize(v);
      float b=pow(max(dot(V,SUN),0.),3.);vec3 o=al*(SK[9].rgb*(max(dot(n,SUN),0.)*.318+.07+.30*b*smoothstep(.1,.9,q.y))*sv.x+SK[10].rgb*(.36*(.62+.38*n.y))*sv.y*(1.+2.*SK[8].w));
      gl_FragColor=vec4(mix(o,fogCol(V),fogAmt(v)),1.);}`});
