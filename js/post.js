// Kamera: gerak kabur, titik fokus, bayangan celah (AO), cahaya meluber, berkas matahari, mata yang menyesuaikan terang, warna film, dan butiran.
import * as THREE from 'three';
import {fullscreen,SUN,SK} from './cahaya.js';
const VS='varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const mat=(fs,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
export class Post{
  constructor(r,q){this.r=r;this.q=q;this.cam=new THREE.Camera();this.scene=new THREE.Scene();this.quad=fullscreen(null);this.scene.add(this.quad);
    const o={type:THREE.HalfFloatType,depthBuffer:false};this.main=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:q.msaa});this.main.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);
    this.mips=Array.from({length:6},()=>new THREE.WebGLRenderTarget(4,4,o));this.ups=Array.from({length:5},()=>new THREE.WebGLRenderTarget(4,4,o));this.ray=[0,1].map(()=>new THREE.WebGLRenderTarget(4,4,o));
    this.down=mat(`varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);vec3 c=min(texture2D(t,v+o*px).rgb,vec3(30.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.75,2.2,l)/(1.+l*.05);}s+=c;}gl_FragColor=vec4(s*.25,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},first:{value:0}});
    this.up=mat(`varying vec2 v;uniform sampler2D t,b;uniform vec2 px;void main(){vec3 s=texture2D(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);s+=texture2D(t,v+o*px).rgb;s+=2.*texture2D(t,v+(i<2?vec2(o.x,0.):vec2(0.,o.x+float(i-2)*0.))*px*1.).rgb;}gl_FragColor=vec4(s/16.*.92+texture2D(b,v).rgb,1.);}`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()}});
    this.rays=mat(`varying vec2 v;uniform sampler2D t,d;uniform vec2 sun;uniform float first,len;void main(){vec2 s=(sun-v)*len/16.;vec3 c=vec3(0.);vec2 p=v;float w=1.,tw=0.;for(int i=0;i<16;i++){vec3 q=min(texture2D(t,p).rgb,vec3(6.));if(first>.5)q*=step(.99999,texture2D(d,p).r);c+=q*w;tw+=w;w*=.94;p+=s;}gl_FragColor=vec4(c/tw,1.);}`,{t:{value:null},d:{value:this.main.depthTexture},sun:{value:new THREE.Vector2()},first:{value:1},len:{value:.5}});
    // celah dan sudut jadi lebih gelap: dihitung dari kedalaman, setengah ukuran layar
    this.aoT=[0,1].map(()=>new THREE.WebGLRenderTarget(4,4,{depthBuffer:false}));
    this.ao=mat(`varying vec2 v;uniform sampler2D d;uniform mat4 ip;uniform vec2 px;uniform float pk;
      vec3 vp(vec2 u){vec4 q=ip*vec4(vec3(u,texture2D(d,u).r)*2.-1.,1.);return q.xyz/q.w;}
      void main(){vec2 v=v+px*.25;float z=texture2D(d,v).r;vec3 p=vp(v);float ds=-p.z;if(z>.9999||ds>90.){gl_FragColor=vec4(1.);return;}
        vec3 a=vp(v+vec2(px.x,0.))-p,b=p-vp(v-vec2(px.x,0.)),c=vp(v+vec2(0.,px.y))-p,e=p-vp(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
        float R=mix(.5,1.7,smoothstep(4.,60.,ds)),sr=min(R*pk/ds,.16),h=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,o=0.;
        for(int i=0;i<12;i++){float r=(float(i)+.5)/12.,t=float(i)*2.39996+h;vec2 q=v+vec2(cos(t),sin(t)*px.y/px.x)*sr*r;vec3 w=vp(q)-p;float l=dot(w,w);o+=max(0.,dot(w,n)-.02*ds*.12)/(l+.02)*step(l,R*R*1.6);}
        gl_FragColor=vec4(vec3(mix(max(.42,1.-o*R*.165),1.,smoothstep(45.,90.,ds))),1.);}`,{d:{value:this.main.depthTexture},ip:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2()},pk:{value:1}});
    this.aoB=mat(`varying vec2 v;uniform sampler2D t,d;uniform vec2 px;uniform float nf;float li(float z){return nf/(1.0003-z);}void main(){vec2 q=px*.25;float z=li(texture2D(d,v+q).r),s=0.,w=0.;for(int i=-2;i<2;i++)for(int j=-2;j<2;j++){vec2 u=v+(vec2(float(i),float(j))+.5)*px;float k=max(.02,1.-abs(li(texture2D(d,u+q).r)-z)/(z*.03+.05));s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`,{t:{value:null},d:{value:this.main.depthTexture},px:{value:new THREE.Vector2()},nf:{value:.1}});
    // rata-rata terang gambar, menyusul perlahan seperti pupil mata
    this.exT=[0,1].map(()=>new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,depthBuffer:false,magFilter:THREE.NearestFilter,minFilter:THREE.NearestFilter}));
    this.exm=mat(`uniform sampler2D t,o;uniform float k;void main(){float s=0.,w=0.;for(int i=0;i<12;i++)for(int j=0;j<8;j++){vec2 p=(vec2(float(i),float(j))+.5)/vec2(12.,8.);float q=1.-.7*length(p-.5);s+=log(.003+min(dot(texture2D(t,p).rgb,vec3(.2126,.7152,.0722)),4.))*q;w+=q;}float a=s/w,b=texture2D(o,vec2(.5)).r;gl_FragColor=vec4(b+(a-b)*k,0.,0.,1.);}`,{t:{value:null},o:{value:null},k:{value:1}});this.exI=0;
    this.fin=mat(`varying vec2 v;uniform sampler2D t,b,ry,d,ao,ex;uniform mat4 iv,pv,bi;uniform vec2 px;uniform vec3 ryc,dof,dcam;uniform float T,mb,sunOn,flash,sat,wet,asp,expo,zoom,aoK,grade,hentak;uniform vec4 nada;uniform vec3 garis,garisC,flashC;
      float hs(vec2 p){uvec2 q=uvec2(ivec2(p))*uvec2(1597334673u,3812015801u);uint n=(q.x^q.y)*1597334673u;n^=n>>15;n*=2246822519u;n^=n>>13;return float(n)*(1./4294967295.);}
      vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      // tetes air di lensa: membiaskan gambar, lalu mengering
      vec2 drops(vec2 u){vec2 o=vec2(0.);for(int k=0;k<2;k++){float g=k==0?9.:19.;vec2 p=u*vec2(asp,1.)*g,i=floor(p),f=fract(p)-.5;float h=hs(i+float(k)*71.),h2=hs(i+vec2(31.,7.)),h3=hs(i+vec2(3.,57.));vec2 q=f-(vec2(h,h2)-.5)*.55;q.y*=.82;float r=.05+.17*h3*h3,l=length(q)/r;if(h3>.60&&l<1.)o+=q/r*l*(1.-l*l)*2.*smoothstep(h*.6,h*.6+.25,wet)*smoothstep(.12,.42,length(u-.5));}return o;}
      void main(){vec2 vv=v,dp=wet>.01?drops(v):vec2(0.);vec2 v=clamp(vv-dp*.045,.001,.999);float z=texture2D(d,v).r;vec4 w=iv*vec4(vec3(v,z)*2.-1.,1.);w/=w.w;vec4 q=pv*w;vec2 vel=(v-(q.xy/q.w*.5+.5))*mb;
        vec3 l=(bi*w).xyz;float on=smoothstep(1.9,1.2,abs(l.x))*smoothstep(11.6,10.4,abs(l.z))*smoothstep(-.25,.15,l.y)*step(l.y,4.);vel*=1.-on;
        float m=length(vel);if(m>.035)vel*=.035/m;
        {vec2 e=v-vec2(.5,.56);vel+=e*dot(e,e)*zoom*.16;}m=length(vel);
        vec3 c=vec3(0.);float j=hs(gl_FragCoord.xy+floor(T*60.)*vec2(37.,17.))-.5,tw=0.;
        // titik fokus: yang jauh dari jarak fokus jadi lembut
        float coc=dof.x>0.?dof.x*clamp(abs(1./max(length(w.xyz-dcam),.1)-1./dof.y)*dof.z,0.,1.):0.;int n=coc>.0006?22:8;
        for(int i=0;i<22;i++){if(i>=n)break;vec2 o=vel*((float(i)+.5+j)/float(n)-.5);if(coc>.0006){float r=sqrt((float(i)+.5)/22.)*coc,a=float(i)*2.39996+j*6.2832;o+=vec2(cos(a),sin(a)*asp)*r;}vec2 p=clamp(v+o,.001,.999);float k=1.;
          if(on<.5&&m>.002&&coc<=.0006){vec4 w2=iv*vec4(vec3(p,texture2D(d,p).r)*2.-1.,1.);vec3 l2=(bi*(w2/w2.w)).xyz;if(abs(l2.x)<1.5&&abs(l2.z)<10.6&&l2.y>.1&&l2.y<4.)k=.02;}
          c+=min(texture2D(t,p).rgb,vec3(30.))*k;tw+=k;}
        c/=tw;if(zoom>.01){vec2 e=(v-.5)*dot(v-.5,v-.5)*.020*zoom;c.r=mix(c.r,texture2D(t,v+e).r,.6);c.b=mix(c.b,texture2D(t,v-e).b,.6);}
        if(aoK>0.)c*=mix(1.,texture2D(ao,v).r,aoK);
        c+=texture2D(b,v).rgb*.050;c+=texture2D(ry,v).rgb*.15*sunOn*ryc;
        // adegan jurus: dunia meredup jadi satu warna, hanya perahu dan yang bersinar tetap berwarna
        if(nada.a>0.){float hi=max(c.r,max(c.g,c.b)),kp=max(smoothstep(1.2,3.4,hi)*step(z,.99999),smoothstep(2.6,1.3,abs(l.x))*smoothstep(12.5,10.,abs(l.z))*smoothstep(-.35,.2,l.y)*step(l.y,3.6)*.72);{float sa=(hi-min(c.r,min(c.g,c.b)))/max(hi,.001);kp=max(kp,smoothstep(.5,.8,sa)*smoothstep(.45,1.1,hi)*step(z,.99999));}c=mix(c,mix(min(dot(c,vec3(.2126,.7152,.0722)),2.2)*nada.rgb,c,kp),nada.a);}
        c*=1.16*expo*clamp(pow(.16/max(exp(texture2D(ex,vec2(.5)).r),.001),.34),.74,1.55);c=film(c);c=mix(c,c*c*(3.-2.*c),.48);
        float L=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(L),c,sat);c=mix(c*mix(vec3(1.),vec3(.88,.99,1.13),grade),c*mix(vec3(1.),vec3(1.05,1.0,.94),grade),smoothstep(.05,.7,L));
        vec2 e=v-.5;c*=1.-dot(e,e)*.7;
        // garis kecepatan dari titik lenyap, dan satu kedipan gambar terbalik saat tenaganya meledak
        if(garis.x>0.){vec2 g=(v-garis.yz)*vec2(asp,1.);float r=length(g),an=atan(g.y,g.x)*.15915494*150.,i=floor(an),t=floor(T*20.),h=hs(vec2(i+300.,t+11.)),h2=hs(vec2(i+700.,t+5.)),w=1.-abs(fract(an)-.5)*2.;float a0=.30+.45*h2;c=mix(c,garisC,step(.55,h)*smoothstep(1.-min(1.,(r-a0)*1.5),1.,w)*smoothstep(a0,a0+.30,r)*garis.x);}
        if(hentak>0.){float b=smoothstep(.20,.27,L);c=mix(c,mix(flashC,vec3(.010,.008,.014),b),hentak);}c+=flash*flashC;
        c=pow(max(c,0.),vec3(1./2.2));c+=(hs(gl_FragCoord.xy+floor(T*60.)*vec2(53.,29.)+400.)-.5)*.017;gl_FragColor=vec4(c,1.);}`,
      {t:{value:this.main.texture},b:{value:null},ry:{value:null},d:{value:this.main.depthTexture},iv:{value:new THREE.Matrix4()},pv:{value:new THREE.Matrix4()},bi:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2()},T:{value:0},mb:{value:.5},sunOn:{value:1},flash:{value:0},sat:{value:1.02},wet:{value:0},asp:{value:1.6},ao:{value:null},ex:{value:null},ryc:{value:new THREE.Vector3(1,.8,.55)},dof:{value:new THREE.Vector3(0,10,1)},dcam:{value:new THREE.Vector3()},expo:{value:1},zoom:{value:0},aoK:{value:0},grade:{value:1},hentak:{value:0},nada:{value:new THREE.Vector4(1,1,1,0)},garis:{value:new THREE.Vector3(0,.5,.5)},garisC:{value:new THREE.Vector3(1,1,1)},flashC:{value:new THREE.Vector3(1,.9,.7)}});this.sunK=1;
    this.vp=new THREE.Matrix4();this.fresh=true}
  size(w,h){this.fin.uniforms.asp.value=w/h;this.main.setSize(w,h);let a=w,b=h;this.mips.forEach((m,i)=>{a=Math.max(2,a>>1);b=Math.max(2,b>>1);m.setSize(a,b);if(i<5)this.ups[i].setSize(a,b)});for(const r of this.ray)r.setSize(Math.max(2,w>>2),Math.max(2,h>>2));for(const r of this.aoT)r.setSize(Math.max(2,w>>1),Math.max(2,h>>1))}
  pass(m,to){this.quad.material=m;this.r.setRenderTarget(to);this.r.render(this.scene,this.cam)}
  render(scene,cam,boat,T,dt){const r=this.r;r.setRenderTarget(this.main);r.clear();r.render(scene,cam);
    const D=this.down.uniforms;let src=this.main;for(let i=0;i<6;i++){D.t.value=src.texture;D.px.value.set(.5/src.width,.5/src.height);D.first.value=i?0:1;this.pass(this.down,this.mips[i]);src=this.mips[i]}
    const U=this.up.uniforms;for(let i=4;i>=0;i--){U.t.value=src.texture;U.b.value=this.mips[i].texture;U.px.value.set(1/src.width,1/src.height);this.pass(this.up,this.ups[i]);src=this.ups[i]}
    const s=new THREE.Vector4(SUN.x,SUN.y,SUN.z,0).applyMatrix4(cam.matrixWorldInverse),front=-s.z,F=this.fin.uniforms;s.applyMatrix4(cam.projectionMatrix);const sx=s.x/s.w*.5+.5,sy=s.y/s.w*.5+.5;F.sunOn.value=front>0?this.sunK*(Math.max(0,1-Math.max(0,Math.hypot(sx-.5,sy-.5)-.5)*1.6)*Math.min(1,front*3)):0;{const m=Math.max(SK[36],.01);F.ryc.value.set(1,SK[37]/m*1.6,SK[38]/m*1.6).clampScalar(0,1)}
    if(F.sunOn.value>0){const R=this.rays.uniforms;R.sun.value.set(sx,sy);R.t.value=this.main.texture;R.first.value=1;R.len.value=.75;this.pass(this.rays,this.ray[0]);R.t.value=this.ray[0].texture;R.first.value=0;R.len.value=.16;this.pass(this.rays,this.ray[1])}
    if(this.q.ao){const u=this.ao.uniforms,a=this.aoT[0];u.ip.value.copy(cam.projectionMatrixInverse);u.px.value.set(1/a.width,1/a.height);u.pk.value=cam.projectionMatrix.elements[0]*.5;this.pass(this.ao,a);const b=this.aoB.uniforms;b.t.value=a.texture;b.px.value.copy(u.px.value);this.pass(this.aoB,this.aoT[1]);F.ao.value=this.aoT[1].texture;F.aoK.value=.85}
    {const u=this.exm.uniforms,i=this.exI^=1;u.t.value=this.main.texture;u.o.value=this.exT[i^1].texture;u.k.value=this.exF?1-Math.exp(-dt*1.7):1;this.exF=1;this.pass(this.exm,this.exT[i]);F.ex.value=this.exT[i].texture}F.dcam.value.copy(cam.position);
    this.vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);if(this.fresh){F.pv.value.copy(this.vp);this.fresh=false}
    F.iv.value.copy(this.vp).invert();F.bi.value.copy(boat.matrixWorld).invert();F.b.value=this.ups[0].texture;F.ry.value=this.ray[1].texture;F.T.value=T%10;F.mb.value=Math.min(1,.0105/Math.max(dt,.004));
    this.pass(this.fin,null);F.pv.value.copy(this.vp)}
}
