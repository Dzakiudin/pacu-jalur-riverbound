// Orang: badan dari MakeHuman (CC0) dengan kain hasil simulasi (lihat folder build). Satu model dipakai banyak orang;
// tiap orang punya tulang, warna, dan ukuran sendiri yang disimpan di satu tekstur kecil.
import * as THREE from 'three';
import {clamp,mix,sst,sin,cos,PI,max,min,abs} from './river.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Qt=()=>new THREE.Quaternion();
const NB=22,NP=9,F0=NB*3+NP,NM=12,W=F0+NM/4,PARTS=['skin','shirt','pants','hair','band','eye','glass','kain','teeth'],M={};
// urutan morf wajah: enam ekspresi, lalu enam ciri bawaan orang (rahang, hidung, panjang, pipi, bibir, mata)
export const EXP=['shout','grin','effort','brow','blink','frown'];
let Q={};
export async function loadPeople(low,q){Q=q;const tl=new THREE.TextureLoader(),x=low?'1':'';
  await Promise.all(['rower','dancer'].map(async w=>{const[m,c,n]=await Promise.all([fetch(`people/${w}.json`).then(r=>r.json()),tl.loadAsync(`people/${w}-c${x}.jpg`),tl.loadAsync(`people/${w}-n${x}.jpg`)]);
    c.colorSpace=THREE.SRGBColorSpace;c.anisotropy=n.anisotropy=low?2:8;const b=atob(m.data),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
    m.lods=m.lod.map(L=>{let o=L.off;const n=L.v,f=(T,c)=>{const a=new T(u.buffer,o,c);o+=a.byteLength;o+=-o&3;return a},g={pos:f(Float32Array,n*3),uv:f(Float32Array,n*2),nor:f(Int8Array,n*4),joint:f(Uint8Array,n*4),weight:f(Uint8Array,n*4),index:f(Uint16Array,L.i)},h=L.fv;g.face=new Float32Array(n*2).fill(-1);for(let i=0;i<n;i++)g.face[i*2+1]=0;
      if(h){const at=f(Uint16Array,h),D=f(Int16Array,h*NM*3),N=f(Int8Array,h*NM*3),I=f(Uint8Array,h),t=new Float32Array(h*NM*2*4);at.forEach((v,i)=>{g.face[v*2]=i;g.face[v*2+1]=I[i]/255;for(let k=0;k<NM;k++)for(let c=0;c<3;c++){t[(k*2*h+i)*4+c]=D[(i*NM+k)*3+c]*1e-5;t[((k*2+1)*h+i)*4+c]=N[(i*NM+k)*3+c]/64}});for(let i=0;i<n;i++)if(g.nor[i*4+3]===8){const q=g.face[i*2];if(q<0||abs(t[q*4+1])+abs(t[q*4+2])<1e-4)g.pos[i*3+1]-=.0052} // gigi atas turun sedikit supaya terlihat saat berteriak
        g.morph=new THREE.DataTexture(t,h,NM*2,THREE.RGBAFormat,THREE.FloatType);g.morph.needsUpdate=true}
      g.part=new Uint8Array(n);for(let i=0;i<n;i++)g.part[i]=g.nor[i*4+3];
      // kain menggantung dari pinggang: tidak ikut terbelah penuh saat kaki melebar
      for(let i=0;i<n;i++)if(g.part[i]===7){let h=-1,s=0;for(let j=0;j<4;j++){const k=i*4+j;if(g.joint[k]===0)h=k;else if(g.joint[k]>15){const c=Math.round(g.weight[k]*.4);g.weight[k]-=c;s+=c}}if(h<0){h=i*4+3;s+=g.weight[h];g.joint[h]=0;g.weight[h]=0}g.weight[h]+=s}
      return g});
    m.rest=m.bones.map(k=>V(...m.rest[k]));m.id=Object.fromEntries(m.bones.map((k,i)=>[k,i]));m.map=c;m.nmap=n;delete m.data;setup(m);M[w]=m}))}
// kerangka acuan tiap ruas dalam pose diam
const frame=(y,n)=>{const Y=y.clone().normalize(),X=V().crossVectors(Y,n).normalize(),Z=V().crossVectors(X,Y);return Qt().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z))};
function setup(m){const r=m.rest,id=m.id;m.limb={};
  for(const s of['L','R']){const A=r[id['uarm'+s]],E=r[id['farm'+s]],H=r[id['hand'+s]],T=r[id['thigh'+s]],K=r[id['shin'+s]],F=r[id['foot'+s]];
    const d=V().subVectors(H,A).normalize(),n=V().subVectors(E,A);n.addScaledVector(d,-n.dot(d)).normalize();
    const[hd,pn,ac]=m.hand[s].map(a=>V(...a));m.limb[s]={l1:A.distanceTo(E),l2:E.distanceTo(H),k1:T.distanceTo(K),k2:K.distanceTo(F),
      ua:frame(V().subVectors(E,A),n).invert(),fa:frame(V().subVectors(H,E),n).invert(),th:frame(V().subVectors(K,T),V(0,0,-1)).invert(),sh:frame(V().subVectors(F,K),V(0,0,-1)).invert(),
      hf:frame(hd,ac).invert(),fd:V().subVectors(H,E).normalize(),ac:ac.clone(),grip:hd.clone().multiplyScalar(.072).addScaledVector(pn,.030)}}}

// ---------- gambar
// tekstur rincian yang berulang: R lipatan kain, G anyaman benang, B pori kulit, A bercak
let DET;
function detail(){if(DET)return DET;const N=512,d=new Uint8Array(N*N*4),P2=PI*2;let sd=7;const R=()=>{sd=sd*16807%2147483647;return sd/2147483647};
  const wv=(n,f)=>Array.from({length:n},()=>[Math.round((R()-.5)*2*f),Math.round((R()-.5)*2*f),R()*P2]).map(([a,b,c])=>[a||1,b,c]),sum=(w,x,y)=>{let s=0;for(const[a,b,c]of w)s+=sin(P2*(a*x+b*y)+c);return s/w.length};
  const wa=wv(5,3),wb=wv(5,3),ms=[wv(4,2),wv(4,2),wv(4,3),wv(4,4)],bl=wv(9,5),bf=wv(12,16),dir=[[3,1],[-2,3],[5,-2],[4,6]];
  const G=40,pt=Array.from({length:G*G},()=>[R(),R(),.5+.5*R()]);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N,y=j/N,o=(j*N+i)*4,u=x+.10*sum(wa,x,y),v=y+.10*sum(wb,x,y);let f=0,t=0;
    dir.forEach(([a,b],k)=>{const m=sst(-.25,.45,sum(ms[k],x,y)),q=1-abs(sin(PI*(a*u+b*v)+k)),w=[1,.8,.55,.35][k];f+=w*m*q*q*q;t+=w});
    const th=x*64*P2,tv=y*64*P2,ov=sin(th/2)*sin(tv/2)>0,g=ov?abs(cos(th/2)):abs(cos(tv/2));
    let a=9,b2=9;const cx=x*G,cy=y*G,ix=cx|0,iy=cy|0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const c=pt[((iy+q+G)%G)*G+(ix+p+G)%G],e=Math.hypot(ix+p+c[0]-cx,iy+q+c[1]-cy);if(e<a){b2=a;a=e}else if(e<b2)b2=e}
    d[o]=255*clamp(f/t*1.9);d[o+1]=255*(.25+.75*g);d[o+2]=255*clamp((b2-a)*1.5);d[o+3]=255*clamp(.5+.75*sum(bl,x,y)+.35*sum(bf,x,y))}
  DET=new THREE.DataTexture(d,N,N);DET.wrapS=DET.wrapT=THREE.RepeatWrapping;DET.magFilter=THREE.LinearFilter;DET.minFilter=THREE.LinearMipmapLinearFilter;DET.generateMipmaps=true;DET.anisotropy=4;DET.needsUpdate=true;return DET}
const HEAD=`uniform highp sampler2D tB;attribute vec4 aJ,aW;attribute float aP,aId;
mat3x4 bn(float b){int x=int(b+.5)*3,y=int(aId+.5);return mat3x4(texelFetch(tB,ivec2(x,y),0),texelFetch(tB,ivec2(x+1,y),0),texelFetch(tB,ivec2(x+2,y),0));}
mat3x4 sk(){return bn(aJ.x)*aW.x+bn(aJ.y)*aW.y+bn(aJ.z)*aW.z+bn(aJ.w)*aW.w;}
vec4 look(){return texelFetch(tB,ivec2(${NB*3}+int(aP+.5),int(aId+.5)),0);}
`,MOVE='vec3 transformed=vec4(position,1.)*sk();if(look().a<.5)transformed=vec3(0.);\n#ifdef USE_ALPHAHASH\nvPosition=position;\n#endif\n';
// kulit, kain, rambut, mata: kilap berbeda, dan cahaya senja sedikit menembus kulit
function shade(f){return f.replace('#include <common>',`#include <common>
varying vec3 vTint,vH;varying float vP,vIn,vStyle,vBare,vWho;uniform sampler2D tD;float wetC,foldC,poreC,blotC;
vec2 dh(vec2 u,vec4 m,float h){float c=dot(texture2D(tD,u),m);return vec2(dot(texture2D(tD,u+dFdx(u)),m)-c,dot(texture2D(tD,u+dFdy(u)),m)-c)*h;}
vec3 bumpy(vec3 n,vec2 d,float f){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),a=cross(sy,n),b=cross(n,sx);float t=dot(sx,a)*f;return normalize(abs(t)*n-sign(t)*(d.x*a+d.y*b));}`)
  .replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=vTint;int part=int(vP+.5);\n'+BEARD)}
const FACE=`uniform highp sampler2D tM;uniform vec4 eyeC;attribute vec2 aM;varying vec3 vTint,vH;varying float vP,vIn,vStyle,vBare,vWho;
void face(inout vec3 p,inout vec3 n){if(aM.x<-.5)return;int y=int(aId+.5),x=int(aM.x+.5);for(int i=0;i<${NM};i++){float w=texelFetch(tB,ivec2(${F0}+i/4,y),0)[i%4];if(abs(w)<.004)continue;p+=w*texelFetch(tM,ivec2(x,i*2),0).xyz;n+=w*texelFetch(tM,ivec2(x,i*2+1),0).xyz;}}
`;
// kumis dan jenggot digambar menurut letak di wajah (mm dari mata), jadi tepinya tetap tajam dan ikut bergerak
const BEARD=`vec2 who=fract(vec2(vWho*.377,vWho*.619)); // letak lipatan, noda, dan keringat berbeda tiap orang
  vec4 dA=texture2D(tD,vMapUv*2.3+who),dB=texture2D(tD,vMapUv*21.);foldC=dA.r;poreC=dB.b;blotC=dA.a;wetC=0.;
  if(part==1||part==2||part==7){float L=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(L),diffuseColor.rgb,.90)*mix(.66,.80,foldC)+.006; // kain asli tidak menyala, lipatannya ikut terbaca
    float ax=abs(vH.x);if(part==1){wetC=smoothstep(.42,.86,blotC*.50+.42*exp(-pow(ax/75.,2.)-pow((vH.y+300.)/120.,2.))+.34*exp(-pow((ax-165.)/60.,2.)-pow((vH.y+290.)/90.,2.))+.36*smoothstep(-500.,-640.,vH.y));}
    else wetC=smoothstep(.5,.75,blotC)*.6;
    diffuseColor.rgb*=(1.-.36*wetC)*(.86+.22*dB.g);}
  if(part==3)diffuseColor.rgb*=.55+.8*dB.b;
  if(part==0&&vIn<.3){float ax=abs(vH.x),face=smoothstep(-135.,-110.,vH.y)*smoothstep(75.,45.,vH.z);
    float red=face*(exp(-pow((ax-40.)/20.,2.)-pow((vH.y+40.)/20.,2.))*.8+exp(-pow(ax/13.,2.)-pow((vH.y+38.)/13.,2.))*.6);
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.10,.86,.82),clamp(red+.55*(blotC-.5),0.,1.));diffuseColor.rgb*=.90+.20*blotC;diffuseColor.rgb*=.93+.10*poreC;
    diffuseColor.rgb*=1.-.22*face*exp(-pow((ax-32.)/15.,2.)-pow((vH.y+15.)/7.,2.)); // bawah mata sedikit gelap
    float hs2=texture2D(tD,vMapUv*34.).b,cut=max(smoothstep(-2.,34.,vH.y)*smoothstep(30.,66.,vH.z),smoothstep(53.,72.,vH.y+2.6*sin(vH.x*.17+vWho*2.)+2.*sin(vH.x*.41)-.0022*vH.x*vH.x+4.)); // potongan rambut tipis di pelipis, membaur ke rambut
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.010,.009),smoothstep(.0,.55,cut-.35*(1.-hs2))*.95);}
  if(part==0){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.016,.014),smoothstep(.3,.8,vIn));
  if(vStyle>.5&&vH.z<48.){float ax=abs(vH.x),y=vH.y;float hs=fract(sin(dot(floor(vec2(vH.x*1.5+y*.25*sign(vH.x),y*.42)),vec2(12.9,78.2)))*43758.5);
    float mu=smoothstep(1.,.45,abs(y+58.5+.011*ax*ax)/(5.4*(1.-ax/44.)))*smoothstep(27.,19.,ax)*step(vH.z,4.);
    float go=smoothstep(1.,.6,length(vec2(ax/17.,(y+104.)/15.)))*step(vH.z,14.);
    float th=-80.+max(ax-30.,0.)*1.9,fu=smoothstep(th+3.,th-12.,y)*smoothstep(-142.,-122.,y)*smoothstep(.95,1.25,length(vec2(ax/27.,(y+76.)/12.)))*(1.-smoothstep(30.,48.,vH.z));
    float q=vStyle<1.5?mu:vStyle<2.5?max(mu,go):vStyle<3.5?max(mu,fu)*.42:max(mu,max(go,fu));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022,.016,.013),q*(.62+.36*hs));}}
  if(part==1&&vH.z<112.){float e=-652.+10.*sin(vH.x*.045);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.036,.036,.046)*(.6+.5*texture2D(map,vMapUv).g),smoothstep(e+2.,e-2.,vH.y));} // ujung depan baju yang terlipat saat duduk ikut warna celana
  if(part==8){float deep=smoothstep(38.,-10.,vH.z);if(diffuseColor.g>.4){float a=fract(atan(vH.x,36.-vH.z)/.165);diffuseColor.rgb*=.86-.38*smoothstep(.38,.5,abs(a-.5));}diffuseColor.rgb*=.18+.82*deep*deep;}`;
function standard(m,tex,morph){const mt=new THREE.MeshStandardMaterial({map:m.map,normalMap:m.nmap,roughness:1,envMapIntensity:.8,side:THREE.DoubleSide});mt.shadowSide=THREE.FrontSide;
  mt.onBeforeCompile=s=>{s.uniforms.tB={value:tex};s.uniforms.tM={value:morph};s.uniforms.tD={value:detail()};s.uniforms.eyeC={value:new THREE.Vector4(...m.eye,1000*1.68/m.height)};
    s.vertexShader=HEAD+FACE+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 fp=position,fn=normal;face(fp,fn);vec3 objectNormal=normalize(vec4(fn,0.)*sk());vTint=look().rgb;vWho=aId+.5*step(17.5,aId);vP=aP;vH=(position-eyeC.xyz)*eyeC.w;vIn=max(0.,aM.y);vStyle=look().a-1.;vBare=1.-step(.5,texelFetch(tB,ivec2('+(NB*3+4)+',int(aId+.5)),0).a);').replace('#include <begin_vertex>',MOVE.replace('vec4(position','vec4(fp')).replace('#include <project_vertex>','#include <project_vertex>\nif(aP>7.5){vec4 q=projectionMatrix*vec4(mvPosition.xyz*(1.-((position.y-eyeC.y)*eyeC.w>-84.?.0072:.0012)/length(mvPosition.xyz)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}');
    s.fragmentShader=shade(s.fragmentShader)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=part==0?mix(.58,.40,smoothstep(.35,.75,blotC))+.10*(1.-poreC):part==1||part==2?mix(.92,.55,wetC):part==3?.62:part==5?.12:part==8?.30:part==6?.10:part==7?.48:part==4?.70:.88;')
      .replace('#include <normal_fragment_maps>','vec3 nt=texture2D(normalMap,vNormalMapUv).xyz;vec3 mapN;mapN.xy=(nt.xy*2.-1.)*(part==1||part==2?1.35:1.);mapN.z=sqrt(max(.04,1.-dot(mapN.xy,mapN.xy)));normal=normalize(tbn*mapN);float pAO=part==8?.45:nt.z;\n        if(part==0)pAO=mix(pAO,max(pAO,.95),vBare*smoothstep(22.,36.,vH.y));\n        if(part==1||part==2||part==7){float am=part==2?1.35:.55+.5*smoothstep(-330.,-600.,vH.y);normal=bumpy(normal,dh(vMapUv*2.3+who,vec4(1.,0.,0.,0.),.016*am)+dh(vMapUv*21.,vec4(0.,1.,0.,0.),.0005),faceDirection);pAO*=mix(.74,1.,smoothstep(0.,.35,foldC));}\n        else if(part==0&&vIn<.3)normal=bumpy(normal,dh(vMapUv*21.,vec4(0.,0.,1.,0.),.00030),faceDirection);\n        else if(part==3)normal=bumpy(normal,dh(vMapUv*21.,vec4(0.,0.,1.,0.),.0016),faceDirection);')
      .replace('#include <aomap_fragment>',`reflectedLight.indirectDiffuse*=pAO;reflectedLight.indirectSpecular*=pAO*pAO;reflectedLight.directDiffuse*=mix(.55,1.,pAO);
        if(part==1||part==2||part==7){reflectedLight.directSpecular*=.30+.5*wetC;reflectedLight.indirectSpecular*=.45+.4*wetC;}
        #if NUM_DIR_LIGHTS>0
        {float nl=dot(normal,directionalLights[0].direction);if(part==0){vec3 hv=normalize(directionalLights[0].direction+normalize(vViewPosition));float lit=clamp(dot(reflectedLight.directDiffuse,vec3(1.))/max(.001,dot(diffuseColor.rgb*directionalLights[0].color,vec3(.318))),0.,1.);reflectedLight.directSpecular+=directionalLights[0].color*lit*pow(max(dot(normal,hv),0.),110.)*.13*smoothstep(.45,.85,blotC)*(.4+.6*poreC);}if(part==0)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.60,.17,.07)*directionalLights[0].color*.07*smoothstep(-.45,.05,nl)*(1.-smoothstep(.05,.55,nl))*pAO;
        else if(part==1||part==2||part==7)reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*(part==2?.025:.10)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*pAO;}
        #endif`)};return mt}
function depth(tex){const mt=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.FrontSide});mt.onBeforeCompile=s=>{s.uniforms.tB={value:tex};s.vertexShader=HEAD+s.vertexShader.replace('#include <begin_vertex>',MOVE)};return mt}
class Group{ // sekumpulan orang dengan model yang sama
  constructor(m,n,parent){this.m=m;this.n=n;this.data=new Float32Array(W*n*4);this.tex=new THREE.DataTexture(this.data,W,n,THREE.RGBAFormat,THREE.FloatType);this.tex.needsUpdate=true;this.at=Array.from({length:n},()=>V());
    const dm=depth(this.tex),mts=m.lods.map(L=>L.morph&&standard(m,this.tex,L.morph));this.mesh=m.lods.map((L,li)=>{const mt=mts[li]||mts[1];const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(L.pos,3));g.setAttribute('uv',new THREE.BufferAttribute(L.uv,2));g.setAttribute('normal',new THREE.BufferAttribute(L.nor,4,true));g.setAttribute('aJ',new THREE.BufferAttribute(L.joint,4));g.setAttribute('aW',new THREE.BufferAttribute(L.weight,4,true));g.setAttribute('aP',new THREE.BufferAttribute(L.part,1));g.setAttribute('aM',new THREE.BufferAttribute(L.face,2));g.setIndex(new THREE.BufferAttribute(L.index,1));
      const id=new THREE.InstancedBufferAttribute(new Float32Array(n),1);id.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aId',id);g.instanceCount=0;const q=new THREE.Mesh(g,mt);q.customDepthMaterial=dm;q.castShadow=q.receiveShadow=true;q.frustumCulled=false;parent.add(q);return q})}
  lod(p,a,b){const c=[0,0,0];for(let i=0;i<this.n;i++){const d=this.at[i].distanceTo(p),l=d<a?0:d<b?1:2;this.mesh[l].geometry.attributes.aId.setX(c[l]++,i)}this.mesh.forEach((q,l)=>{q.geometry.instanceCount=c[l];q.visible=c[l]>0;q.geometry.attributes.aId.needsUpdate=true})}
}
const _p=V(),_a=V(),_b=V(),_c=V(),_q=Qt(),_r=Qt(),_e=new THREE.Euler(),eul=(x,y,z)=>Qt().setFromEuler(_e.set(x,y,z,'YXZ'));
// posisi dan putaran semua tulang satu orang. Dipakai pendayung, penari, dan (sekali saja) penonton
export function solve(m,o,k,out){const id=m.id,r=m.rest,q=out.q,p=out.p,par=m.parent,yaw=o.yaw||0,side=o.side||0,le=-o.lean;
  const kid=b=>{const i=id[b],j=par[i];p[i].subVectors(r[i],r[j]).multiplyScalar(k).applyQuaternion(q[j]).add(p[j]);return i};
  const set=(b,x,y,z)=>{const i=b==='hips'?0:kid(b);if(!i)p[0].copy(o.hip);q[i].setFromEuler(_e.set(x,y,z,'YXZ'));return i};
  set('hips',le*(o.sit?.30:.35),yaw*.45,side*.4);set('sp1',le*.62+(o.sit?-.05:0),yaw*.6,side*.65);set('sp2',le*.95+(o.sit?-.05:0),yaw*.85,side*.9);set('chest',le*1.18,yaw,side);
  const hx=(o.nod||0)*-1+le*.45,hy=yaw+(o.look||0),hz=side*.4+(o.tilt||0);set('neck',(le*1.18+hx)/2,(yaw+hy)/2,(side+hz)/2);set('head',hx,hy,hz);
  const C=q[id.chest];
  for(const[s,x,T0,ax,fl]of[['L',-1,o.L,o.gL,o.fL],['R',1,o.R,o.gR,o.fR]]){const L=m.limb[s],l1=L.l1*k,l2=L.l2*k,cl=kid('clav'+s);
    // bahu ikut menjangkau
    q[cl].copy(C);let ua=kid('uarm'+s);_a.subVectors(T0,p[ua]);const far=clamp((_a.length()-(l1+l2)*.85)/(.2*k),0,1),up=clamp(_a.y/(l1+l2),0,1);_b.subVectors(p[ua],p[cl]).normalize();_c.copy(_b).addScaledVector(_a.normalize(),.10+.30*far+.22*up).normalize();q[cl].premultiply(_q.setFromUnitVectors(_b,_c));kid('uarm'+s);
    const S=p[ua],hand=q[id['hand'+s]],T=_p.copy(T0);
    if(ax){ // telapak menggenggam batang dayung
      _a.subVectors(T0,S).normalize();_b.copy(L.ac).applyQuaternion(C);const A=_c.copy(ax);if(A.dot(_b)<0)A.negate();const f=_a.addScaledVector(A,-_a.dot(A)).normalize();hand.copy(frame(f,A)).multiply(L.hf);T.sub(V().copy(L.grip).multiplyScalar(k).applyQuaternion(hand))}
    const d=V().subVectors(T,S),D=clamp(d.length(),.12,(l1+l2)*.996);d.normalize();const c=(l1*l1+D*D-l2*l2)/(2*D),h=Math.sqrt(max(0,l1*l1-c*c)),n=V(x*(o.elbow??1.25),-.9,.35).applyQuaternion(C);n.addScaledVector(d,-n.dot(d)).normalize();
    const up1=d.clone().multiplyScalar(c).addScaledVector(n,h),lo=d.clone().multiplyScalar(D).sub(up1);
    q[ua].copy(frame(up1,n)).multiply(L.ua);const fa=kid('farm'+s);q[fa].copy(frame(lo,n)).multiply(L.fa);
    if(!ax)hand.copy(q[fa]).multiply(_q.setFromAxisAngle(L.ac,fl||0));
    // puntiran pergelangan dibagi di sepanjang lengan bawah
    const tw=kid('fatw'+s);_q.copy(hand).multiply(_r.copy(q[fa]).invert());_a.copy(lo).normalize();const w=_b.set(_q.x,_q.y,_q.z).dot(_a);_r.set(_a.x*w,_a.y*w,_a.z*w,_q.w);if(_r.lengthSq()<1e-6)_r.identity();else _r.normalize();if(_r.w<0)_r.set(-_r.x,-_r.y,-_r.z,-_r.w);q[tw].identity().slerp(_r,.55).multiply(q[fa]);kid('hand'+s)}
  for(const[s,x,F]of[['L',-1,o.FL],['R',1,o.FR]]){const L=m.limb[s],l1=L.k1*k,l2=L.k2*k,th=kid('thigh'+s),d=V(F.x,F.y+.055*k,F.z).sub(p[th]),D=clamp(d.length(),.12,(l1+l2)*.998);d.normalize();const c=(l1*l1+D*D-l2*l2)/(2*D),h=Math.sqrt(max(0,l1*l1-c*c)),n=V(x*(o.sit?.28:.22),o.sit?1:.1,-1).applyQuaternion(eul(0,yaw*.45,0));n.addScaledVector(d,-n.dot(d)).normalize();
    const a=d.clone().multiplyScalar(c).addScaledVector(n,h),b=d.clone().multiplyScalar(D).sub(a);q[th].copy(frame(a,n)).multiply(L.th);const sh=kid('shin'+s);q[sh].copy(frame(b,n)).multiply(L.sh);const ft=kid('foot'+s);q[ft].copy(eul(o.point||0,yaw*.45-x*.12,0))}
  return out}
const slot=()=>({p:Array.from({length:NB},()=>V()),q:Array.from({length:NB},Qt)});
const S1=slot(),_m=new THREE.Matrix4(),_x=V(),_y=V(),_z=V(),_n=V();
export class Crew{ // delapan belas pendayung, penari (18), tukang timbo (19)
  static pool=[];
  static get(i,parent,oar){const c=this.pool[i]||(this.pool[i]=new Crew(oar));parent.add(c.g);return c}
  constructor(oar){this.g=new THREE.Group();this.a=new Group(M.rower,18,this.g);this.b=new Group(M.dancer,2,this.g);this.size=Array(20).fill(1);this.wide=Array(20).fill(1);this.ex=Array.from({length:20},()=>new Float32Array(6));
    const im=this.oars=new THREE.InstancedMesh(oar,new THREE.MeshStandardMaterial({roughness:.45,envMapIntensity:.85}),18);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;this.g.add(im)}
  detach(){this.g.removeFromParent()}
  bahan(){return[...new Set([...this.a.mesh,...this.b.mesh,this.oars].map(m=>m.material))]}
  bayangan(on){for(const m of[...this.a.mesh,...this.b.mesh,this.oars])m.castShadow=on}
  of(i){return i<18?[this.a,i]:[this.b,i-18]}
  look(i,o){const[G,j]=this.of(i);PARTS.forEach((k,n)=>{const c=o[k],a=(j*W+NB*3+n)*4;let v=[1,1,1];if(Array.isArray(c))v=c;else if(c){const q=c.isColor?c:new THREE.Color(c);v=[q.r,q.g,q.b].map(x=>min(1.15,x/.80))}G.data.set([...v,c===null?0:n?1:1+(o.beard||0)],a)});if(o.face)G.data.set(o.face,(j*W+F0)*4+6);this.size[i]=o.size||1;this.wide[i]=o.wide||1;if(o.paddle)this.oars.setColorAt(i,new THREE.Color(o.paddle)),this.oars.instanceColor.needsUpdate=true}
  // ekspresi menuju sasaran: shout, grin, effort, brow, blink, frown
  mood(i,e,dt,rate=11){const[G,j]=this.of(i),x=this.ex[i],a=(j*W+F0)*4,q=1-Math.exp(-rate*dt);EXP.forEach((k,n)=>{const t=e[k]||0;if(k==='blink')return;x[n]+=(t-x[n])*q;G.data[a+n]=x[n]})}
  blink(i){const[G,j]=this.of(i);G.data[(j*W+F0)*4+4]=this.ex[i][4]*(1-.5*this.ex[i][2])}
  oar(i,top,ax){_y.copy(ax);_x.crossVectors(_y,_z.set(0,0,1)).normalize();_z.crossVectors(_x,_y).normalize();_m.makeBasis(_x,_y,_z).setPosition(top);this.oars.setMatrixAt(i,_m)}
  pose(i,o){const[G,j]=this.of(i),k=this.size[i],m=G.m,s=solve(m,o,k,S1),D=G.data,w=this.wide[i];let a=j*W*4;G.at[j].copy(s.p[m.id.chest]);
    for(let b=0;b<NB;b++,a+=12){const e=_m.makeRotationFromQuaternion(s.q[b]).elements,r=m.rest[b],p=s.p[b],n=m.bones[b],sx=k*(/hips|sp|chest/.test(n)?w:1),sz=sx; // badan boleh lebih lebar, tulang tetap
      for(let c=0;c<3;c++){const x=e[c]*sx,y=e[c+4]*k,z=e[c+8]*sz;D[a+c*4]=x;D[a+c*4+1]=y;D[a+c*4+2]=z;D[a+c*4+3]=p.getComponent(c)-(x*r.x+y*r.y+z*r.z)}}}
  flush(){this.a.tex.needsUpdate=this.b.tex.needsUpdate=this.oars.instanceMatrix.needsUpdate=true}
  lod(c){const p=this.g.worldToLocal(_n.copy(c)),l=!Q.leafShadow;this.a.lod(p,l?4.5:9,l?20:42);this.b.lod(p,l?9:16,l?28:55)}
}

// ---------- penonton: beberapa pose jadi, warna kulit dan baju berbeda tiap orang
export function crowdKinds(){const kinds=[],add=(m,o,hide,size)=>{const L=m.lods[2],s=solve(m,{hip:V(0,m.rest[0].y*size-.01,0),FL:V(-.14,0,.02),FR:V(.15,0,-.05),lean:.03,...o},size,slot()),n=L.pos.length/3,P=new Float32Array(n*3),N=new Float32Array(n*3),A=new Float32Array(n*2),id=m.id,arm=new Set(['farmL','fatwL','handL','farmR','fatwR','handR'].map(k=>id[k])),v=V(),t=V(),nn=V(),u=V(),at=V();
    for(let i=0;i<n;i++){v.set(0,0,0);nn.set(0,0,0);let w=0;at.fromArray(L.pos,i*3);
      if(m===M.rower&&L.part[i]===1&&at.y<1.06){const e=Math.hypot(at.x/.198,(at.z-.02)/.150);if(e>1){const f=mix(1,(1+(e-1)*.08)/e,sst(1.06,.96,at.y));at.x*=f;at.z=.02+(at.z-.02)*f}} // baju duduk dirapikan untuk yang berdiri
      for(let j=0;j<4;j++){const b=L.joint[i*4+j],q=L.weight[i*4+j]/255;if(!q)continue;t.copy(at).sub(m.rest[b]).multiplyScalar(size).applyQuaternion(s.q[b]).add(s.p[b]);v.addScaledVector(t,q);nn.addScaledVector(u.set(L.nor[i*4],L.nor[i*4+1],L.nor[i*4+2]).applyQuaternion(s.q[b]),q);if(arm.has(b))w+=q}if(hide.includes(PARTS[L.part[i]]))v.set(0,.8,0);v.toArray(P,i*3);nn.normalize().toArray(N,i*3);A[i*2]=L.part[i];A[i*2+1]=w}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(L.uv,2));g.setAttribute('aA',new THREE.BufferAttribute(A,2));g.setIndex(new THREE.BufferAttribute(L.index,1));
    kinds.push({g,mat(T){const mt=new THREE.MeshLambertMaterial({map:m.map});mt.onBeforeCompile=s=>{s.uniforms.T=T;
      s.vertexShader='uniform float T;attribute vec2 aA;varying vec3 vTint;float hs(float k){return fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2))+k)*43758.5);}\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        {float ph=hs(0.),a=hs(1.),b=hs(2.);transformed.y+=abs(sin(T*(5.+ph*2.)+ph*6.))*.16*step(.35,ph);transformed.x+=sin(T*2.6+ph*6.)*.035*position.y+sin(T*(6.+2.*a)+ph*9.)*.13*aA.y*smoothstep(1.2,1.9,position.y);
        vTint=aA.x<.5?mix(vec3(.48,.36,.28),vec3(.88,.76,.66),a):aA.x<1.5?vec3(1.):aA.x<2.5?mix(vec3(.05,.055,.08),vec3(.30,.24,.18),a*a):aA.x<6.5&&aA.x>3.5?vec3(.75,.62,.35)*(.3+b):aA.x>6.5?.5+.5*cos(6.28*(b+vec3(0.,.33,.67))):vec3(1.);}`).replace('#include <color_vertex>','')
        .replace('#include <project_vertex>','if(aA.x>.5&&aA.x<1.5)vTint=instanceColor;\n#include <project_vertex>');
      s.fragmentShader='varying vec3 vTint;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=vTint;')};return mt}})};
  const r=M.rower,d=M.dancer,up=(l,h,z)=>V(l,h,z);
  add(r,{L:up(-.36,1.88,-.10),R:up(.33,1.92,-.12)},['band'],1);
  add(r,{L:up(-.30,1.08,-.22),R:up(.34,1.94,-.05),look:.3,yaw:.2},[],1.02);
  add(r,{L:up(-.05,1.36,-.36),R:up(.05,1.36,-.36),lean:.10,look:-.3,yaw:-.15},['band'],.97);
  add(d,{L:up(-.30,1.72,-.10),R:up(.34,1.60,-.18),look:-.2},['glass','band'],1.06);
  add(d,{L:up(-.24,.92,-.20),R:up(.30,1.74,-.08),look:.25,yaw:.2},['glass'],1.10);
  return kinds}
