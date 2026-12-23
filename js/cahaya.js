// Cahaya dan cuaca: matahari, langit, awan, kabut, hujan, dan bayangan tebing. Berubah sepanjang sungai, dari pagi sampai senja.
import * as THREE from 'three';
import {MK,LEN,ZONE,BR,CH,clamp,mix,sst,damp,sin,cos,PI,max,min,abs} from './river.js';
// satu larik untuk semua bahan: isinya diganti tiap gambar, tidak pernah disalin
export const SK=new Float32Array(16*4),U={SK:{value:SK},WM:{value:null}};
export const SUN=new THREE.Vector3(.13,.155,-1).normalize();
const set=(i,a,w)=>{SK[i*4]=a[0];SK[i*4+1]=a[1];SK[i*4+2]=a[2];if(w!==undefined)SK[i*4+3]=w};
/* 0 matahari, waktu | 1 cakrawala dingin, kepekatan kabut | 2 cakrawala hangat, terang kabut | 3 tengah dingin, embun | 4 tengah hangat, tinggi air
   5 puncak dingin, hujan | 6 puncak hangat, angin | 7 pendar lebar, basah | 8 pendar sempit, kilat | 9 warna matahari, bayangan awan | 10 cahaya sekitar, lampu
   11 peta: x0 z0 1/w 1/h | 12 atap gua, terang gua | 13 arah angin xz */
export const SKY=`
#ifndef SKYFN
#define SKYFN
uniform vec4 SK[16];uniform highp sampler2D WM;
#define SUN SK[0].xyz
#define SKT SK[0].w
vec3 skyBase(vec3 d){
  float m=dot(d,SUN),w=.5+.5*m,y=max(d.y,0.);
  vec3 hor=mix(SK[1].rgb,SK[2].rgb,w*w*w),mid=mix(SK[3].rgb,SK[4].rgb,w*w);
  vec3 c=mix(mix(SK[5].rgb,SK[6].rgb,w),mid,exp(-y*3.4));c=mix(c,hor,exp(-y*10.));m=max(m,0.);
  return c+SK[7].rgb*pow(m,16.)+SK[8].rgb*pow(m,140.);
}
vec3 fogCol(vec3 d){return skyBase(normalize(vec3(d.x,max(d.y,.02),d.z)))*SK[2].w*(1.+SK[8].w*.8);}
// kabut jauh + embun yang mengendap di atas muka air
float fogAmt(vec3 v){float l=length(v),hh=max(v.y,0.)/90.,a=pow(l*SK[1].w*(hh>.02?(1.-exp(-hh))/hh:1.),1.25),y0=max(cameraPosition.y-SK[4].w,0.),y1=max(cameraPosition.y-SK[4].w+v.y,0.),e0=exp(-y0*.13),e1=exp(-y1*.13),dy=y1-y0;
  a+=SK[3].w*(abs(dy)>.05?(e0-e1)/(.13*dy):e0)*l;return 1.-exp(-a);}
// x: kena matahari, y: terbuka ke langit. Dari peta bayangan tanah, bayangan awan, dan lorong gua
vec2 svis(vec3 w){vec4 t=textureLod(WM,(w.xz-SK[11].xy)*SK[11].zw,0.);float lit=smoothstep(-1.5,3.,w.y-t.r),ao=mix(t.g,1.,clamp((w.y-t.b)*.028,0.,1.));
  vec2 q=w.xz*.0075+SK[13].xy*SKT*.03;float c=sin(q.x+1.7*sin(q.y*.6))*sin(q.y*1.1+1.3*sin(q.x*.7+2.));lit*=1.-SK[9].w*smoothstep(-.05,.42,c);
  float g=t.a*step(w.y,SK[12].x);return vec2(lit*(1.-g),mix(ao,SK[12].y,g));}
#endif
`;
export function patch(){const C=THREE.ShaderChunk,UU=THREE.UniformsUtils,cl=UU.clone;
  UU.clone=s=>{const keep=s.SK,o={};for(const k in s)if(k!=='SK'&&k!=='WM')o[k]=s[k];const r=cl(o);if(keep||s.fogColor){r.SK=U.SK;r.WM=U.WM}return r};
  C.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vFogV;varying vec2 vSV;\n'+SKY+'\n#endif';
  C.fog_vertex='#ifdef USE_FOG\nvFogV=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;vSV=svis(cameraPosition+vFogV);\n#endif';
  C.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;varying vec2 vSV;\n'+SKY+'\n#endif';
  C.fog_fragment='#ifdef USE_FOG\n{float ff=fogAmt(vFogV);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogCol(normalize(vFogV))*mix(.12,1.,smoothstep(.0,.35,vSV.y)),ff);}\n#endif';
  // alphaHash hanya dipakai perahu bayangan: badannya berlubang-lubang halus, tepinya menyala
  C.alphahash_fragment='#ifdef USE_ALPHAHASH\n{vec3 gn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));float rm=pow(1.-abs(dot(gn,normalize(vViewPosition))),1.7),ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(ig>diffuseColor.a*mix(.62,1.9,rm))discard;totalEmissiveRadiance*=.16+1.9*rm;diffuseColor.rgb*=.30;}\n#endif';C.alphahash_pars_fragment='';
  // matahari dan cahaya langit dikali keterbukaan tempat itu
  C.lights_fragment_begin=C.lights_fragment_begin.replace(/getDirectionalLightInfo\(\s*directionalLight\s*,\s*directLight\s*\);/,m=>m+'\n#ifdef USE_FOG\ndirectLight.color*=vSV.x;\n#endif\n');
  C.lights_fragment_maps+='\n#ifdef USE_FOG\n#ifdef RE_IndirectDiffuse\nirradiance*=vSV.y;\n#ifdef STANDARD\niblIrradiance*=vSV.y;\n#endif\n#endif\n#if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)\nradiance*=vSV.y;\n#endif\n#endif\n'}
export const SHINE='SK[9].rgb'; // warna matahari di shader

// ---------- keadaan langit di tiap tempat. az: arah (0 = lurus dari garis mulai), el: tinggi matahari dalam derajat
const D={hs:[.40,.50,.69],hg:[.078,.048,.018],env:.95,fs:.86,mist:0,rain:0,wind:.35,cs:0,cov:.42,thin:.7,lamp:0,exp:1,sat:1.02,amb:1};
const K=[
 {id:'tepian',s:0,az:7.4,el:8.8,hc:[.40,.30,.36],hw:[.98,.46,.19],mc:[.20,.27,.42],mw:[.46,.38,.36],zc:[.035,.10,.25],zw:[.07,.17,.34],g1:[.36,.144,.04],g2:[1.52,.76,.29],lc:[4.6,1.80,.54],fog:.0024,mist:.0016,cov:.44},
 {id:'rimba',s:MK.rimba+260,az:-14,el:24,hc:[.42,.42,.42],hw:[1.0,.72,.40],mc:[.25,.36,.48],mw:[.50,.50,.45],zc:[.05,.15,.33],zw:[.09,.24,.44],g1:[.30,.18,.07],g2:[1.5,1.0,.5],lc:[4.9,3.0,1.35],hs:[.42,.55,.66],hg:[.07,.07,.022],fog:.0026,mist:.0034,cov:.36,wind:.25,exp:1.02},
 {id:'jeram',s:MK.jeram+260,az:-30,el:40,hc:[.50,.58,.66],hw:[.88,.82,.68],mc:[.27,.44,.68],mw:[.44,.56,.68],zc:[.045,.16,.42],zw:[.08,.24,.52],g1:[.18,.14,.08],g2:[1.2,1.0,.7],lc:[4.7,3.95,2.75],hs:[.46,.60,.80],hg:[.10,.085,.045],fog:.0013,mist:.0012,cs:.55,cov:.46,wind:.5,exp:.90},
 {id:'naga',s:MK.naga+420,az:-52,el:47,hc:[.52,.62,.70],hw:[.90,.86,.74],mc:[.27,.46,.72],mw:[.42,.56,.70],zc:[.04,.16,.44],zw:[.07,.23,.54],g1:[.16,.13,.08],g2:[1.1,.95,.7],lc:[4.8,4.15,3.05],hs:[.48,.62,.82],hg:[.13,.105,.065],fog:.0011,mist:.0010,cs:.35,cov:.38,wind:.4,exp:.88},
 {id:'danau',s:MK.danau+290,az:-66,el:31,hc:[.56,.66,.74],hw:[1.0,.86,.64],mc:[.27,.47,.72],mw:[.46,.58,.68],zc:[.04,.16,.43],zw:[.07,.23,.52],g1:[.22,.16,.08],g2:[1.4,1.1,.7],lc:[4.7,3.7,2.35],hs:[.47,.61,.80],hg:[.09,.095,.035],fog:.00072,mist:.0008,cs:.45,cov:.40,wind:.3,exp:.90},
 {id:'ngarai',s:MK.ngarai+400,az:-92,el:42,hc:[.60,.54,.46],hw:[1.0,.80,.54],mc:[.36,.44,.54],mw:[.56,.56,.54],zc:[.06,.16,.36],zw:[.10,.22,.42],g1:[.20,.14,.07],g2:[1.2,.9,.55],lc:[4.7,3.55,2.1],hs:[.48,.55,.64],hg:[.15,.10,.055],fog:.0019,mist:.0014,cs:.3,cov:.46,wind:1.5,exp:.92},
 {id:'terjun',s:MK.terjun+190,az:-112,el:30,hc:[.44,.48,.52],hw:[.66,.62,.56],mc:[.30,.36,.42],mw:[.42,.45,.47],zc:[.13,.18,.26],zw:[.17,.23,.31],g1:[.14,.11,.07],g2:[.4,.34,.24],lc:[2.5,2.05,1.45],hs:[.50,.58,.68],hg:[.09,.085,.05],fog:.0024,mist:.0040,cs:.5,cov:.66,wind:.9,exp:.98,amb:1.15},
 {id:'rawa',s:MK.rawa+300,az:-122,el:26,hc:[.150,.180,.195],hw:[.185,.210,.215],mc:[.105,.130,.150],mw:[.125,.150,.165],zc:[.050,.066,.085],zw:[.058,.076,.095],g1:[.02,.02,.018],g2:[.0,.0,.0],lc:[.42,.50,.56],hs:[.33,.40,.46],hg:[.040,.045,.032],fog:.0050,mist:.0030,rain:1,cov:.97,wind:1.3,exp:1.22,sat:.90,env:1.1},
 {id:'sawah',s:MK.sawah+230,az:-141,el:11,hc:[.30,.25,.33],hw:[1.15,.52,.20],mc:[.16,.18,.29],mw:[.42,.32,.32],zc:[.045,.075,.16],zw:[.07,.11,.22],g1:[.46,.19,.05],g2:[1.7,.8,.3],lc:[4.7,2.0,.72],hs:[.36,.40,.58],hg:[.07,.055,.02],fog:.0018,mist:.0024,rain:.12,cov:.60,wind:.45,exp:1.02,sat:1.06},
 {id:'raya',s:MK.raya+240,az:-147,el:6.2,hc:[.27,.19,.31],hw:[1.12,.38,.13],mc:[.13,.12,.26],mw:[.42,.24,.27],zc:[.026,.040,.12],zw:[.05,.065,.17],g1:[.42,.13,.03],g2:[1.6,.6,.17],lc:[3.9,1.25,.34],hs:[.31,.32,.52],hg:[.06,.04,.02],fog:.0017,mist:.0022,cov:.46,wind:.35,lamp:.75,exp:1.12,sat:1.06},
 {id:'senja',st:1,s:LEN+20,az:-148,el:3.0,hc:[.17,.11,.23],hw:[.98,.27,.09],mc:[.085,.080,.20],mw:[.32,.16,.22],zc:[.014,.022,.080],zw:[.026,.036,.115],g1:[.36,.09,.02],g2:[1.3,.42,.11],lc:[2.5,.68,.17],hs:[.25,.25,.45],hg:[.05,.03,.018],fog:.0016,mist:.0024,cov:.42,wind:.3,lamp:1,exp:1.34,sat:1.06}].map(k=>({...D,...k}));
// langit khusus gelanggang Musim Pacu. Hanya satu yang tersimpan pada satu waktu, digambar saat gelanggangnya dibuka
const TEMA=Object.fromEntries([
 {id:'embun',az:-104,el:25,hc:[.46,.55,.62],hw:[1.0,.82,.54],mc:[.24,.42,.66],mw:[.45,.55,.62],zc:[.04,.16,.42],zw:[.08,.24,.50],g1:[.24,.17,.08],g2:[1.4,1.05,.6],lc:[4.8,3.5,2.0],hs:[.45,.58,.76],hg:[.08,.09,.030],fog:.0014,mist:.0024,cov:.40,wind:.25,cs:.35,exp:.92},
 {id:'saga',az:-120,el:20,hc:[.52,.36,.34],hw:[1.15,.60,.26],mc:[.28,.28,.38],mw:[.56,.42,.36],zc:[.05,.11,.26],zw:[.10,.17,.32],g1:[.40,.20,.06],g2:[1.7,.9,.35],lc:[5.0,2.5,.95],hs:[.46,.46,.56],hg:[.14,.08,.04],fog:.0019,mist:.0018,cov:.50,cs:.2,wind:1.4,exp:1.02,sat:1.06,amb:1.1},
 {id:'malam',st:1,az:12,el:24,hc:[.030,.042,.075],hw:[.060,.075,.115],mc:[.014,.024,.055],mw:[.026,.040,.080],zc:[.004,.009,.028],zw:[.008,.016,.042],g1:[.035,.045,.065],g2:[.14,.13,.12],lc:[.55,.72,1.05],hs:[.11,.15,.27],hg:[.020,.020,.022],fog:.0022,mist:.0020,cov:.34,wind:.3,lamp:1,exp:1.6}].map(k=>[k.id,{...D,...k}]));
const VEC=['hc','hw','mc','mw','zc','zw','g1','g2','lc','hs','hg'],NUM=['az','el','env','fs','mist','rain','wind','cs','lamp','exp','sat','fog','amb'];
const write=c=>{const a=c.az*PI/180,e=c.el*PI/180;SUN.set(sin(a)*cos(e),sin(e),-cos(a)*cos(e));set(0,[SUN.x,SUN.y,SUN.z]);set(1,c.hc,c.fog);set(2,c.hw,c.fs);set(3,c.mc,c.mist);set(4,c.mw);set(5,c.zc,c.rain);set(6,c.zw,c.wind);set(7,c.g1);set(8,c.g2);set(9,c.lc,c.cs);set(10,c.hs,c.lamp)};

const tri=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
export const fullscreen=mat=>{const m=new THREE.Mesh(tri,mat);m.frustumCulled=false;return m};
const VS='varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
export class Cahaya{
  constructor(R,scene,q){Object.assign(this,{R,scene,q,c:{},key:-1,blend:-1,flash:0,bolt:3,bt:9,cave:0,t:0});this.hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1);const L=this.sun=new THREE.DirectionalLight(0xffffff,1);L.castShadow=true;L.shadow.mapSize.set(q.shadow,q.shadow);const r=this.reach=q.reach;Object.assign(L.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:260});L.shadow.bias=-.0006;L.shadow.normalBias=.05;
    this.lamps=Array.from({length:q.lamps},()=>{const p=new THREE.PointLight(0xff9a48,0,34,1.6);scene.add(p);return p});scene.add(this.hemi,L,L.target);scene.fog=new THREE.FogExp2(0xffffff,.002);this.one=new THREE.Scene();this.cam=new THREE.Camera();
    this.mixer=fullscreen(new THREE.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:VS,fragmentShader:'varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),k);}',uniforms:{a:{value:null},b:{value:null},k:{value:0}}}));this.dome()}
  // peta tanah kasar: tinggi dan lorong gua. Dari sini dihitung bayangan tebing yang jauh lebih panjang daripada jangkauan peta bayangan biasa
  ground(H,nx,nz,x0,z0,st,top){const d=new Uint16Array(nx*nz*4),h=THREE.DataUtils.toHalfFloat;for(let i=0;i<nx*nz;i++){d[i*4]=h(H.h[i]);d[i*4+1]=h(H.g[i]);d[i*4+3]=h(1)}const t=new THREE.DataTexture(d,nx,nz,THREE.RGBAFormat,THREE.HalfFloatType);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;
    const w=nx*st,l=nz*st;set(11,[x0-st/2,z0-st/2,1/w],1/l);SK[48]=top;SK[49]=.05;
    this.wm=new THREE.WebGLRenderTarget(nx,nz,{type:THREE.HalfFloatType,depthBuffer:false});U.WM.value=this.wm.texture;
    this.shade=fullscreen(new THREE.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:VS,uniforms:{H:{value:t},sun:{value:new THREE.Vector3},sz:{value:new THREE.Vector2(w,l)}},fragmentShader:`varying vec2 v;uniform sampler2D H;uniform vec3 sun;uniform vec2 sz;
      void main(){vec4 g=texture2D(H,v);vec2 d=normalize(sun.xz)/sz;float k=sun.y/length(sun.xz),m=-99.,t=7.;for(int i=0;i<40;i++){float h=texture2D(H,v+d*t).r;m=max(m,mix(h,g.r,smoothstep(110.,230.,t))-t*k);t+=2.+t*.075;}
        float o=0.;for(int a=0;a<10;a++){float q=float(a)*.6283;vec2 e=vec2(cos(q),sin(q))/sz;float s=0.;for(int i=1;i<7;i++){float l=float(i*i)*3.2+3.;float r=(texture2D(H,v+e*l).r-g.r-1.)/l;s=max(s,r/sqrt(1.+r*r));}o+=1.-s;}
        gl_FragColor=vec4(m,mix(.27,1.,pow(o/10.,1.2)),g.r,g.g);}`}));this.shadeNow()}
  shadeNow(){const u=this.shade.material.uniforms.sun.value;u.copy(SUN);u.y=max(u.y,.09);this.pass(this.shade,this.wm)}
  pass(m,rt){this.one.clear();this.one.add(m);const o=this.R.getRenderTarget();this.R.setRenderTarget(rt);this.R.render(this.one,this.cam);this.R.setRenderTarget(o)}
  // tiap keadaan langit digambar sekali: awan bervolume yang disinari matahari
  async bake(tick){const S=this.q.sky,o={type:THREE.HalfFloatType,depthBuffer:false,wrapS:THREE.RepeatWrapping},low=S<1500;
    const m=fullscreen(new THREE.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:VS,uniforms:{...U,cl:{value:new THREE.Vector4},st:{value:0}},defines:{NS:low?20:36},fragmentShader:SKY+`varying vec2 v;uniform vec4 cl;uniform float st;
      float h3(vec3 p){p=fract(p*vec3(.1031,.1130,.1137));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
      float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
      float dn(vec3 p,int o){p.xz+=cl.w*17.;float b=n3(p*.42)*.62+n3(p*1.05+3.)*.38,a=.5,s=0.,t=0.;vec3 q=p*2.1;for(int i=0;i<o;i++){s+=a*n3(q);t+=a;a*=.52;q=q*2.13+1.7;}
        float y=(p.y-1.)/1.25,pr=smoothstep(0.,.16,y)*smoothstep(1.,.35,y),c=1.-cl.x;return max(0.,smoothstep(c,c+.34,b*.72+s/t*.28+.02)*pr-(1.-pr)*.12-(1.-s/t)*.16*(1.-cl.x*.8));}
      void main(){float a=(v.x-.5)*6.2831853,e=(v.y-.5)*3.14159265;vec3 d=vec3(cos(e)*cos(a),sin(e),cos(e)*sin(a)),c=skyBase(d);
        if(d.y>.0){float m=max(dot(d,SUN),0.);
          {vec2 p=d.xz/(d.y+.10)*vec2(.55,1.9)+cl.w;float ci=n3(vec3(p,1.))*.5+n3(vec3(p*2.3,4.))*.28+n3(vec3(p*5.1,7.))*.15;ci=smoothstep(.46,.80,ci)*smoothstep(.03,.22,d.y);c=mix(c,mix(SK[3].rgb*1.9,SK[9].rgb*.30+SK[4].rgb,pow(m,2.)),ci*.55*cl.y);}
          vec3 L=normalize(vec3(SUN.x,max(SUN.y,.16),SUN.z)),amb=mix(SK[3].rgb,SK[5].rgb,.35)*.78+SK[1].rgb*.10,sc=vec3(0.);float g=.55,ph=.16+.62*pow(.5+.5*dot(d,SUN),3.)+2.2*pow(m,22.),T=1.,t0=1./(d.y+.045),dt=(2.25/(d.y+.045)-t0)/float(NS);
          float j=h3(vec3(gl_FragCoord.xy,3.));for(int i=0;i<NS;i++){vec3 p=d*(t0+(float(i)+j)*dt);p.y=1.+1.25*(float(i)+j)/float(NS);float q=dn(p,4);if(q>.004){float l=0.;for(int k=1;k<5;k++)l+=dn(p+L*float(k)*.17,2);
              float be=exp(-l*1.75),po=1.-exp(-q*7.),x=exp(-q*min(dt,.55)*7.5);vec3 lt=SK[9].rgb*be*ph*mix(po,1.,.4)+amb*mix(.42,1.,(p.y-1.)/1.25)*(1.-cl.z*.45);sc+=T*(1.-x)*lt;T*=x;if(T<.02)break;}}
          float hz=smoothstep(.0,.14,d.y);c=mix(c,c*T+sc,hz);
          if(st>0.){vec3 q=floor(d*190.);float s=step(.9975,h3(q))*h3(q+7.);c+=T*s*st*vec3(.8,.85,1.)*.5*smoothstep(.12,.5,d.y);}}
        else c=mix(c,SK[10].rgb*.12+vec3(.02,.025,.012),smoothstep(0.,-.12,d.y));
        gl_FragColor=vec4(min(c,vec3(40.)),1.);}`}));
    const pm=new THREE.PMREMGenerator(this.R),sm=new THREE.WebGLRenderTarget(512,256,o);sm.texture.mapping=THREE.EquirectangularReflectionMapping;
    this.lukis=(k,i)=>{write(k);m.material.uniforms.cl.value.set(k.cov,1-k.rain,k.rain,i*1.37);m.material.uniforms.st.value=k.st||0;if(!k.rt){k.rt=new THREE.WebGLRenderTarget(S,S/2,o);k.rt.texture.minFilter=THREE.LinearFilter}this.pass(m,k.rt);this.pass(m,sm);k.ibl=pm.fromEquirectangular(sm.texture,k.ibl||null)};
    for(let i=0;i<K.length;i++){this.lukis(K[i],i);await tick?.()}const e=K[0].ibl;this.env=new THREE.WebGLRenderTarget(e.width,e.height,{type:THREE.HalfFloatType,depthBuffer:false,generateMipmaps:false,magFilter:THREE.LinearFilter,minFilter:THREE.LinearFilter});this.env.texture.mapping=THREE.CubeUVReflectionMapping;this.env.texture.name='PMREM.cubeUv';this.scene.environment=this.env.texture;this.update(0,0,{x:0,y:0,z:0})}
  // pilih langit gelanggang. Kosong = langit mengikuti tempat di sungai seperti biasa
  tema(id){if(id===this.temaId)return;this.temaId=id;this.key=null;let t=K.find(k=>k.id===id)||null;if(!t&&TEMA[id]){t=TEMA[id];const L=this.laci;if(L!==t){if(L){t.rt=L.rt;t.ibl=L.ibl;L.rt=L.ibl=null}this.lukis(t,20);this.laci=t}}this.tm=t;this.n=0}
  dome(){const d=this.sky=fullscreen(new THREE.ShaderMaterial({depthWrite:false,depthFunc:THREE.LessEqualDepth,uniforms:{...U,t:{value:null},t2:{value:null},k:{value:0},ip:{value:new THREE.Matrix4()},cw:{value:new THREE.Matrix3()},bl:{value:new THREE.Vector4(0,0,0,-1)}},
      vertexShader:'varying vec3 d;uniform mat4 ip;uniform mat3 cw;void main(){vec4 q=ip*vec4(position.xy,1.,1.);d=cw*(q.xyz/q.w);gl_Position=vec4(position.xy,1.,1.);}',
      fragmentShader:SKY+`varying vec3 d;uniform sampler2D t,t2;uniform float k;uniform vec4 bl;float h1(float n){return fract(sin(n*91.7)*4375.5);}
      void main(){vec3 r=normalize(d);vec2 uv=vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31830989+.5);
        vec3 c=mix(textureLod(t,uv,0.).rgb,textureLod(t2,uv,0.).rgb,k);c+=SK[8].rgb*vec3(17.,20.,24.)*smoothstep(.99955,.99985,dot(r,SUN))*(1.-SK[5].w);
        // kilat menyala di dalam awan, dan sesekali garisnya terlihat
        if(SK[8].w>.003){vec3 b=normalize(bl.xyz);float q=max(dot(r,b),0.);c+=vec3(.75,.85,1.1)*SK[8].w*(.10+1.1*pow(q,9.))*(.4+c*3.);
          if(bl.w>0.&&r.y>0.&&r.y<.5){vec2 s=normalize(vec2(-b.z,b.x));float x=dot(r.xz,s)/max(dot(r,b),.2),y=r.y*34.,i=floor(y),f=y-i,w=mix(h1(i+bl.w),h1(i+1.+bl.w),f)-.5+.4*(mix(h1(i*3.+bl.w),h1(i*3.+3.+bl.w),f)-.5);if(q>.8)c+=vec3(3.,3.6,5.)*SK[8].w*smoothstep(.007,.0,abs(x-w*.075));}}
        {float l=min(mix(70.,130.,SK[5].w)/max(r.y,.004),2600.);c=mix(c,fogCol(r),1.-exp(-pow(l*SK[1].w,1.25)));}
        gl_FragColor=vec4(c,1.);}`}));
    d.renderOrder=50;d.onBeforeRender=(r,s,cam)=>{const u=d.material.uniforms;u.ip.value.copy(cam.projectionMatrixInverse);u.cw.value.setFromMatrix4(cam.matrixWorld);d.material.uniformsNeedUpdate=true};this.scene.add(d)}
  // s: tempat di sungai, f: titik yang jadi pusat bayangan
  update(s,dt,f,{cave=0,quiet=false}={}){const c=this.c;this.t+=dt;let i=0;while(i<K.length-2&&s>=K[i+1].s)i++;const a=this.tm||K[i],b=this.tm||K[i+1],k=this.tm?0:sst(.12,.88,(s-a.s)/(b.s-a.s));
    for(const n of VEC)c[n]=[0,1,2].map(j=>mix(a[n][j],b[n][j],k));for(const n of NUM)c[n]=mix(a[n],b[n],k);c.id=k<.5?a.id:b.id;
    // kilat: hanya saat hujan lebat
    let hit=0;this.bt+=dt;if(!quiet&&c.rain>.55&&(this.bolt-=dt)<0){this.bolt=3.5+Math.random()*7;this.bt=0;const q=Math.atan2(SUN.x,-SUN.z)+(Math.random()-.5)*1.6;this.sky.material.uniforms.bl.value.set(sin(q),.12,-cos(q),Math.random()<.65?Math.random()*50+1:-1);hit=1}
    const x=this.bt;this.flash=x<.7?max(0,(x<.09?1:x<.15?.15:x<.24?.8:.5*(1-x/.7))):0;
    this.cave=damp(this.cave,cave,1.6,dt||9);write(c);SK[3]=this.t%4000;SK[35]=this.flash;SK[19]=f.y;SK[31]=c.rain;SK[52]=cos(.7);SK[53]=sin(.7);
    const F=1+this.flash*2.6;this.hemi.color.setRGB(c.hs[0]*F,c.hs[1]*F,c.hs[2]*F*1.05);this.hemi.groundColor.setRGB(...c.hg);this.hemi.intensity=1.1*c.amb;this.sun.color.setRGB(...c.lc);this.scene.environmentIntensity=c.env*(1+this.flash*1.5);
    if(this.key!==a||abs(this.blend-k)>.004||k!==this.blend&&(k===0||k===1)){this.key=a;this.blend=k;const u=this.sky.material.uniforms,m=this.mixer.material.uniforms;u.t.value=a.rt.texture;u.t2.value=b.rt.texture;u.k.value=k;if(this.env){m.a.value=a.ibl.texture;m.b.value=b.ibl.texture;m.k.value=k;this.pass(this.mixer,this.env)}}
    if(this.wm&&(this.n=(this.n||0)+1)%24===1)this.shadeNow();
    // bayangan mengikuti pemain, dibulatkan supaya tepinya tidak bergetar
    const L=this.sun,g=this.reach*2/this.q.shadow*8,S=this._s||(this._s=new THREE.Vector3);S.copy(SUN);if(S.y<.12){S.y=.12;S.normalize()}L.target.position.set(Math.round(f.x/g)*g,Math.round(f.y/g)*g,Math.round(f.z/g)*g);L.position.copy(L.target.position).addScaledVector(S,130);L.target.updateMatrixWorld();return hit}
}
