// Tanah dan tumbuhan: petak 64 m di sepanjang sungai, dirapatkan di dekat pemain, dan hutan sampai ke punggung gunung.
import * as THREE from 'three';
import {A} from './alam.js';
import {SKY,U} from './cahaya.js';
import {species,portraits,treeCards,TREES} from './tumbuh.js';
import {CH,S0,LEN,MK,ZONE,OPEN,open,zoneAt,probe,height,cave,halfW,noise,fbm,rng,clamp,mix,sst,sin,cos,PI,max,min,abs,floor,hypot} from './river.js';
const ST=8,TS=64,NC=TS/ST,BIG=4,TAU=2*PI;
export class Tanah{
  constructor(scene,time,q){Object.assign(this,{scene,time,q,tiles:[],big:[],job:null,want:[],tmp:new THREE.Object3D})}
  // peta kasar 8 m untuk seluruh dunia: tinggi, jarak ke air, tempat di sungai
  async build(R,light,tick){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const c of CH)for(let i=0;i<c.N;i+=8){x0=min(x0,c.X[i]);x1=max(x1,c.X[i]);z0=min(z0,c.Z[i]);z1=max(z1,c.Z[i])}
    const B=TS*BIG;x0=floor((x0-230)/B)*B;z0=floor((z0-230)/B)*B;const nx=Math.ceil((x1+230-x0)/B)*B/ST+1,nz=Math.ceil((z1+230-z0)/B)*B/ST+1,n=nx*nz,F=()=>new Float32Array(n);Object.assign(this,{x0,z0,nx,nz});const G=this.G={h:F(),d:F(),s:F(),c:F(),t:F(),g:F(),y:F()};let top=0;
    let t=performance.now();for(let j=0,k=0;j<nz;j++){for(let i=0;i<nx;i++,k++){const x=x0+i*ST,z=z0+j*ST,o=probe(x,z);G.d[k]=o.d;G.s[k]=o.s;G.c[k]=o.c;G.t[k]=o.t;G.y[k]=o.y;G.h[k]=height(x,z,o);const c=cave(x,z);if(c){G.g[k]=1-sst(1,9,c.d);top=max(top,c.y)}}if(performance.now()-t>40){await tick?.(j/nz);t=performance.now()}}
    light.ground(G,nx,nz,x0,z0,ST,top+13);this.mat=this.material();this.ix={};
    for(let j=0;j<nz-1;j+=NC)for(let i=0;i<nx-1;i+=NC){let m=1e9,sm=1e9;for(let b=0;b<=NC;b+=2)for(let a=0;a<=NC;a+=2){const k=(j+b)*nx+i+a;if(G.d[k]<m){m=G.d[k];sm=G.s[k]}}this.tiles.push({i,j,x:x0+i*ST,z:z0+j*ST,cx:x0+(i+NC/2)*ST,cz:z0+(j+NC/2)*ST,m,s:sm,lod:9,near:m<150,g:[],v:0,low:0})}
    for(const q of this.tiles)if(q.near)this.lay(q,this.coarse(q),NC,2);this.satukan();await tick?.(1);
    this.far();this.T=species(this.q,this.time);this.forest(R);await tick?.(1)}
  // petak jauh digabung per 256 m supaya sekali gambar; petak yang sudah dirapatkan dikeluarkan dari gabungan
  satukan(){const by=new Map;this.grp=[];for(const q of this.tiles)if(q.near){const k=(q.i/(NC*BIG)|0)+','+(q.j/(NC*BIG)|0);by.has(k)||by.set(k,[]);by.get(k).push(q)}
    for(const L of by.values()){let nv=0,ni=0;for(const q of L){nv+=q.g[2].attributes.position.count;ni+=q.g[2].index.count}const p=new Float32Array(nv*3),n=new Int8Array(nv*4),w=new Uint8Array(nv*4),G={ix:[],dirty:true,I:new Uint16Array(ni)};let o=0;
      for(const q of L){const g=q.g[2],c=g.attributes.position.count;p.set(g.attributes.position.array,o*3);n.set(g.attributes.normal.array,o*4);w.set(g.attributes.mw.array,o*4);G.ix.push([q,g.index.array.map(v=>v+o)]);o+=c;q.grp=G;q.solo=false;q.mesh.visible=false}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(n,4,true));g.setAttribute('mw',new THREE.BufferAttribute(w,4,true));g.setIndex(new THREE.BufferAttribute(G.I,1).setUsage(THREE.DynamicDrawUsage));g.computeBoundingSphere();const m=G.m=new THREE.Mesh(g,this.mat);m.receiveShadow=true;m.matrixAutoUpdate=false;this.scene.add(m);this.grp.push(G)}this.pilah()}
  pilah(){for(const q of this.tiles)if(q.near&&(q.lod<2)!==q.solo){q.solo=q.lod<2;q.mesh.visible=q.solo;q.grp.dirty=true}for(const G of this.grp)if(G.dirty){G.dirty=false;let n=0;for(const[q,a]of G.ix)if(!q.solo){G.I.set(a,n);n+=a.length}G.m.geometry.setDrawRange(0,n);G.m.geometry.index.needsUpdate=true;G.m.visible=n>0}}
  // tinggi tanah di titik mana pun, dari petak paling rapat yang sudah jadi
  h(x,z,G=this.G.h){const f=clamp((x-this.x0)/ST,0,this.nx-1.001),g=clamp((z-this.z0)/ST,0,this.nz-1.001),i=floor(f),j=floor(g),k=j*this.nx+i,a=f-i,b=g-j;return mix(mix(G[k],G[k+1],a),mix(G[k+this.nx],G[k+this.nx+1],a),b)}
  near(q,G){const n=this.nx,k=q.j*n+q.i;return G[k]}
  index(n,skip,at){const key=n,own=!!at;if(!own&&this.ix[key])return this.ix[key];const I=[],w=n+1;for(let j=0;j<n;j++)for(let i=0;i<n;i++){if(skip?.(i,j))continue;const a=j*w+i,b=a+1,c=a+w,d=c+1;(own?abs(at(i+1,j,0)-at(i,j+1,0))<abs(at(i,j,0)-at(i+1,j+1,0)):(i+j)&1)?I.push(a,c,b,b,c,d):I.push(a,c,d,a,d,b)}
    // rok di keempat sisi menutup celah antarpetak
    const S=w*w;for(let i=0;i<n;i++){for(const[p,q,o,f,a,b]of[[i,i+1,0,0,i,0],[n*w+i,n*w+i+1,1,1,i,n-1],[i*w,(i+1)*w,2,1,0,i],[i*w+n,(i+1)*w+n,3,0,n-1,i]]){if(skip?.(a,b))continue;const u=S+o*w+i,v=u+1;f?I.push(p,u,q,q,u,v):I.push(p,q,u,q,v,u)}}
    const t=new THREE.BufferAttribute(new Uint16Array(I),1);if(!own)this.ix[key]=t;return t}
  coarse(q){const n=NC,w=n+3,P=[];for(let j=-1;j<=n+1;j++)for(let i=-1;i<=n+1;i++){const a=clamp(q.i+i,0,this.nx-1),b=clamp(q.j+j,0,this.nz-1),k=b*this.nx+a,G=this.G;P.push(G.h[k],G.d[k],G.s[k],G.c[k],G.t[k],G.y[k])}return P}
  // petak rapat dihitung sedikit demi sedikit supaya gambar tidak tersendat
  *fine(q,n){const st=TS/n,P=[];for(let j=-1;j<=n+1;j++){for(let i=-1;i<=n+1;i++){const x=q.x+i*st,z=q.z+j*st,o=probe(x,z);P.push(height(x,z,o),o.d,o.s,o.c,o.t,o.y)}yield}return P}
  lay(q,P,n,lod,sink){const st=TS/n*(q.b||1),w=n+3,m=n+1,N=m*m+4*m,pos=new Float32Array(N*3),nor=new Int8Array(N*4),mw=new Uint8Array(N*4),at=(i,j,c)=>P[((j+1)*w+i+1)*6+c];let hole=false;
    const sob=(i,j,c)=>[at(i-1,j-1,c)+2*at(i-1,j,c)+at(i-1,j+1,c)-at(i+1,j-1,c)-2*at(i+1,j,c)-at(i+1,j+1,c),at(i-1,j-1,c)+2*at(i,j-1,c)+at(i+1,j-1,c)-at(i-1,j+1,c)-2*at(i,j+1,c)-at(i+1,j+1,c)];let steep=false;
    const put=(k,i,j,dn)=>{const x=q.x+i*st,z=q.z+j*st,h=at(i,j,0),d=at(i,j,1),s=at(i,j,2);let[gx,gz]=sob(i,j,0);gx/=8*st;gz/=8*st;{const L=hypot(gx,gz),k=sst(.6,1.3,L)*min(1,at(i,j,3)/8);if(L>.7)steep=true;if(k>0){let[a,b]=sob(i,j,1);const m=hypot(a,b)||1;gx=mix(gx,a/m*L,k*.85);gz=mix(gz,b/m*L,k*.85)}}const l=1/hypot(gx,1,gz);pos[k*3]=x;pos[k*3+1]=h-dn;pos[k*3+2]=z;nor[k*4]=gx*l*127;nor[k*4+1]=l*127;nor[k*4+2]=gz*l*127;
      const nn=noise(x*.13,z*.13),wt=h-at(i,j,5),mud=max(1-sst(.5,3.5+3.5*nn,d),open(s)&&d<24?.8*(1-sst(13,20,d)):0),z_=q.z0??0;mw[k*4]=255*mud;mw[k*4+1]=255*sst(.5,-.02,wt);mw[k*4+2]=255*clamp(.28+.5*nn+.25*noise(x*.021+9,z*.021));mw[k*4+3]=255*this.green(s,d,x,z)};
    for(let j=0;j<m;j++)for(let i=0;i<m;i++)put(j*m+i,i,j,0);const dn=lod===3?26:lod===2?3:1.2;for(let i=0;i<m;i++){put(m*m+i,i,0,dn);put(m*m+m+i,i,n,dn);put(m*m+2*m+i,0,i,dn);put(m*m+3*m+i,n,i,dn)}
    // mulut gua: buang segitiga yang menghalangi lorong
    let skip=null;if(q.near&&hypot(q.cx-this.cvx,q.cz-this.cvz)<220)skip=(i,j)=>{for(const[a,b]of[[0,0],[1,0],[0,1],[1,1],[.5,.5]]){const c=cave(q.x+(i+a)*st,q.z+(j+b)*st),h=at(i+(a>.6?1:0),j+(b>.6?1:0),0);if(c&&c.d<1.4&&h<c.y+7.4)return true}return false};
    if(sink){const nt=(this.nx-1)/NC,k=n/BIG;skip=(i,j)=>this.tiles[(q.tj+floor(j/k))*nt+q.ti+floor(i/k)]?.near}
    if(steep)q.steep=true;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,4,true));g.setAttribute('mw',new THREE.BufferAttribute(mw,4,true));g.setIndex(steep||skip?this.index(n,skip,at):this.index(n));g.computeBoundingSphere();
    q.P??={};q.P[lod]=P;q.g[lod]=g;if(!q.mesh){q.mesh=new THREE.Mesh(g,this.mat);q.mesh.receiveShadow=true;q.mesh.matrixAutoUpdate=false;this.scene.add(q.mesh)}if(lod<q.lod){q.mesh.geometry=g;q.lod=lod}}
  // seberapa hijau berumput: padang bunga di danau, sawah, dan pekarangan
  green(s,d,x,z){if(s<-900)return.1;const id=ZONE[zoneAt(s)].id,n=noise(x*.03,z*.03);return id==='danau'?.75+.25*n:id==='sawah'?.95:id==='raya'||id==='tepian'?.35+.4*n:id==='rawa'?.35*n:.22*n}
  material(){const m=new THREE.MeshLambertMaterial(),c=CH[1],mid=c.N>>1;this.cvx=c.X[mid];this.cvz=c.Z[mid];const u={tc:{value:A.tanahC},tn:{value:A.tanahN},lc:{value:A.lumpurC},rc:{value:A.tebingC},rn:{value:A.tebingN}};
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='attribute vec4 mw;varying vec4 vMw;varying vec3 vW,vG;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMw=mw;vW=position;vG=normal;').replace('#include <fog_vertex>','#include <fog_vertex>\n{vec2 sn=normal.xz,sr=vec2(-sn.y,sn.x);vec3 sp=position+vec3(0.,2.5,0.);vSV=(svis(sp+vec3(sn.x,0.,sn.y)*15.)*2.+svis(sp+vec3(sn.x*13.+sr.x*9.,0.,sn.y*13.+sr.y*9.))+svis(sp+vec3(sn.x*13.-sr.x*9.,0.,sn.y*13.-sr.y*9.))+svis(sp+vec3(sn.x*22.+sr.x*18.,0.,sn.y*22.+sr.y*18.))+svis(sp+vec3(sn.x*22.-sr.x*18.,0.,sn.y*22.-sr.y*18.)))/6.;}');
      s.fragmentShader='uniform sampler2D tc,tn,lc,rc,rn;varying vec4 vMw;varying vec3 vW,vG;\nvec3 nW;float wetK;\n'+s.fragmentShader.replace('#include <map_fragment>',`{
        vec3 g=normalize(vG);float ds=length(vFogV);vec2 gu=vW.xz/4.2;vec3 g0=mix(texture2D(tc,gu).rgb,textureLod(tc,gu,9.).rgb,smoothstep(60.,260.,ds)),g1=texture2D(lc,gu*1.31).rgb;float lm=dot(g0,vec3(.6));
        float gk=smoothstep(.25,.75,vMw.x+(lm-.12)*.9);vec3 c=mix(g0*vec3(.92,1.02,.72),g1*vec3(2.5,2.0,1.55),gk);
        // rumput pendek menutup tanah
        float gr=vMw.w*(1.-gk);vec3 gc=mix(vec3(.062,.105,.022),vec3(.125,.150,.040),vMw.z)*(.55+3.2*lm);c=mix(c,gc,smoothstep(.15,.7,gr+(lm-.12)*1.2));
        c=mix(c,mix(vec3(.026,.046,.014),vec3(.060,.080,.026),vMw.z),smoothstep(90.,300.,ds)*(1.-gk)*(1.-.75*vMw.w));
        vec3 tnn=texture2D(tn,gu).xyz*2.-1.;vec3 nw=g+vec3(tnn.x,0.,tnn.y)*.9;
        // lereng terjal jadi dinding batu, diproyeksikan dari samping
        float rk=smoothstep(.80,.60,g.y+(lm-.12)*.5);
        if(rk>.001){vec2 b=pow(abs(g.xz),vec2(3.));b/=b.x+b.y+1e-4;vec2 ua=vec2(vW.z,vW.y)/8.5,ub=vec2(vW.x,vW.y)/8.5;vec3 r=texture2D(rc,ua).rgb*b.x+texture2D(rc,ub).rgb*b.y,r2=texture2D(rc,ua.yx*.23+.3).rgb*b.x+texture2D(rc,ub.yx*.23+.3).rgb*b.y;
          vec3 na=texture2D(rn,ua).xyz*2.-1.,nb=texture2D(rn,ub).xyz*2.-1.,n2=texture2D(rn,(ua*b.x+ub*b.y)*3.7).xyz*2.-1.;float nr=smoothstep(60.,10.,ds);
          r*=.55+1.5*dot(r2,vec3(.33));float st=.5+.5*sin(vW.y*.55+sin(vW.x*.05)*2.+sin(vW.z*.06)*2.);r*=mix(vec3(.80,.74,.68),vec3(1.12,1.08,1.0),st);r=mix(r,r*vec3(.42,.50,.26),smoothstep(.55,.95,g.y+r2.g*.6-.1)*.8);r*=1.-.55*vMw.y;
          {vec3 rc_=r*r*1.25+r*.12;float fr=smoothstep(180.,700.,ds);rc_=mix(rc_,mix(vec3(.060,.072,.034),vec3(.115,.100,.078),smoothstep(.62,.40,g.y)),fr);c=mix(c,rc_,rk);}vec3 gr=normalize(vec3(g.x,0.,g.z)/max(length(g.xz),.05)+vec3(0.,.22+.9*smoothstep(.5,.85,g.y),0.));nw=mix(nw,gr+(vec3(0.,na.y,na.x)*b.x+vec3(nb.x,nb.y,0.)*b.y)*1.25+vec3(n2.x*b.y,n2.y,n2.x*b.x)*.55*nr,rk);}
        {float fr=smoothstep(200.,650.,ds);if(fr>.001){vec3 m1=texture2D(rn,vW.xz/410.).xyz*2.-1.,m2=texture2D(rn,vW.xz/133.+.4).xyz*2.-1.;nw+=fr*(vec3(m1.x,0.,m1.y)*1.1+vec3(m2.x,0.,m2.y)*.8);c*=mix(1.,.55+2.1*texture2D(rc,vW.xz/173.).g,fr*.8);}}
        diffuseColor.rgb=c*mix(.72,1.16,vMw.z)*mix(1.,.46,vMw.y);wetK=max(vMw.y,SK[7].w*.6);nW=normalize(nw);}`)
        .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(nW,0.)).xyz);')
        .replace('#include <opaque_fragment>','{vec3 q=normalize(vFogV);float b=pow(max(dot(reflect(q,nW),SUN),0.),18.);outgoingLight+=SK[9].rgb*vec3(.20,.24,.30)*b*wetK*vSV.x*.22;outgoingLight*=1.-.3*SK[7].w;}\n#include <opaque_fragment>')};return m}
  // punggung bukit: petak 256 m yang kasar, lalu cincin luar sampai cakrawala
  far(){const n=NC*BIG/2,st=2,nx=this.nx,G=this.G;for(let j=0;j<this.nz-1;j+=NC*BIG)for(let i=0;i<nx-1;i+=NC*BIG){const P=[];for(let b=-1;b<=n+1;b++)for(let a=-1;a<=n+1;a++){const x=clamp(i+a*st,0,nx-1),z=clamp(j+b*st,0,this.nz-1),k=z*nx+x;P.push(G.h[k],G.d[k],G.s[k],G.c[k],G.t[k],G.y[k])}const q={x:this.x0+i*ST,z:this.z0+j*ST,b:BIG,ti:i/NC,tj:j/NC,g:[],lod:9};this.lay(q,P,n,3,true);this.big.push(q)}
    const sp=46,x1=this.x0+(nx-1)*ST,z1=this.z0+(this.nz-1)*ST,R=3300,xs=[],zs=[];for(let x=this.x0-R;x<=x1+R+sp;x+=sp)xs.push(x);for(let z=this.z0-R;z<=z1+R+sp;z+=sp)zs.push(z);const pos=[],mw=[],I=[],w=xs.length;zs.forEach((z,j)=>xs.forEach((x,i)=>{const o=probe(x,z,60),inn=x>this.x0+30&&x<x1-30&&z>this.z0+30&&z<z1-30,e=max(this.x0-x,x-x1,this.z0-z,z-z1);pos.push(x,(inn?-60:height(x,z,o)+sst(1400,3200,e)*190+fbm(x*.004+3,z*.004,3)*sst(200,900,e)*60),z);mw.push(0,0,noise(x*.004,z*.004),.1);if(i&&j){const a=j*w+i;const cx=x-sp/2,cz=z-sp/2;if(!(cx>this.x0+sp&&cx<x1-sp&&cz>this.z0+sp&&cz<z1-sp))I.push(a-w-1,a-1,a,a-w-1,a,a-w)}}));
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('mw',new THREE.Float32BufferAttribute(mw,4));g.setIndex(I);g.computeVertexNormals();const m=this.ring=new THREE.Mesh(g,this.mat);m.frustumCulled=false;this.scene.add(m)}
  // daftar pohon untuk seluruh peta; yang dekat digambar utuh, yang jauh jadi lembaran datar
  forest(R){const tex=portraits(R,this.T),mat=treeCards(tex,this.q.treeFar),G=this.G,W={tepian:[.7,3,4,.4,1,2.2,20],rimba:[2.1,5,4,4,.3,.6,3],jeram:[1.3,4,5,1.5,1,.4,8],naga:[1.1,2,5,1,2.2,.6,14],danau:[.22,3,2,.2,2.5,.8,8],ngarai:[.7,1,2,.4,4,1.2,12],terjun:[1.5,4,5,2,.5,.8,9],rawa:[1.1,.6,1,4,.5,2.6,4],sawah:[.12,1,2,.2,1,4,6],raya:[.75,2,4,.4,2,3.2,19]},by=new Map;
    for(const q of this.tiles){const r=rng(q.i*7919+q.j*104729),L=q.trees=[],id=q.s>-900?ZONE[zoneAt(q.s+(r()-.5)*70)].id:'rimba',w=W[id],wild=q.m>95,dn=(wild?1.25:.62)*this.q.trees;let n=TS*TS/92*dn*(wild?1:max(.35,w[0]*1.15));
      for(let e=0;e<n;e++){const x=q.x+r()*TS,z=q.z+r()*TS,d=this.h(x,z,G.d),a=r(),b=r(),c=r(),f=r();if(d<w[6]*(.6+.6*a)||d>q.m+95)continue;const s=this.h(x,z,G.s),y=this.h(x,z),sl=hypot(this.h(x+3,z)-y,this.h(x,z+3)-y)/3;if(sl>(d>85?1.7:.95)||open(s)&&d<24||this.lorong(x,z,y))continue;if(d<95&&id==='danau'&&noise(x*.03+4,z*.03)<.62&&d<70)continue;
        const cw=d>90?[4,5,2.5,1.2,.5]:[w[1],w[2],w[3],w[4],w[5]];let t=b*cw.reduce((p,q)=>p+q,0),k=0;while(k<4&&(t-=cw[k])>0)k++;const sc=(.72+.55*c)*(id==='danau'&&d<70?1.35:1)*(k===4?.9:1),T=this.T[TREES[k]];L.push([k,x,y-.25-sl*.6,z,sc,f*TAU,sl]);
        const key=(q.i/(NC*BIG)|0)+','+(q.j/(NC*BIG)|0);by.has(key)||by.set(key,[]);by.get(key).push(x,z,y-.4-sl,T.h*sc*(.94+.14*f),k,f<.5?0:1,c<.5?0:1,a)}}
    this.cards=[];for(const l of by.values()){const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setIndex([0,1,2,0,2,3]);const n=l.length/8,b=new THREE.InstancedInterleavedBuffer(new Float32Array(l),8);g.setAttribute('p',new THREE.InterleavedBufferAttribute(b,4,0));g.setAttribute('k',new THREE.InterleavedBufferAttribute(b,4,4));g.instanceCount=n;const bb=new THREE.Box3;for(let i=0;i<n;i++)bb.expandByPoint(new THREE.Vector3(l[i*8],l[i*8+2],l[i*8+1]));bb.expandByScalar(14);g.boundingBox=bb;g.boundingSphere=bb.getBoundingSphere(new THREE.Sphere);
      const m=new THREE.Mesh(g,mat);m.renderOrder=2;this.scene.add(m);this.cards.push(m)}}
  many(k,L,q){const T=this.T[k],o=this.tmp,out=[],bs=new THREE.Sphere(new THREE.Vector3(q.cx,0,q.cz),50);let lo=1e9,hi=-1e9;for(const e of L){lo=min(lo,e[1]);hi=max(hi,e[1])}bs.center.y=(lo+hi)/2+4;bs.radius=hypot(46,46,(hi-lo)/2+10);
    for(const[g,m]of T.t?[[T.g,T.m],[T.t,T.tm]]:[[T.g,T.m]]){const im=new THREE.InstancedMesh(g,m,L.length),c=new THREE.Color;L.forEach((e,i)=>{o.position.set(e[0],e[1],e[2]);o.rotation.set(e[5]||0,e[4],(e[5]||0)*.6);o.scale.set(e[3],e[3]*(e[6]||1),e[3]);o.updateMatrix();im.setMatrixAt(i,o.matrix);if(m!==T.tm&&!T.plain){const h=noise(i*1.7+q.i,k.length*3.1),t=e[7];t?im.setColorAt(i,c.setRGB(t[0]*(.85+.3*h),t[1]*(.85+.3*h),t[2]*(.85+.3*h))):im.setColorAt(i,c.setRGB(.80+.34*h,.98+.16*h,.78+.30*noise(i*2.3,q.j)))}});
      im.boundingSphere=bs;im.castShadow=!T.low&&this.q.leafShadow;im.receiveShadow=true;im.matrixAutoUpdate=false;this.scene.add(im);out.push(im)}return out}
  *grow(q){const by=[[],[],[],[],[]];for(const t of q.trees)by[t[0]].push([t[1],t[2],t[3],t[4],t[5],t[6]*.05,.9+.25*noise(t[1],t[3])]);q.tm=[];for(let k=0;k<5;k++)if(by[k].length){q.tm.push(...this.many(TREES[k],by[k],q));yield}}
  // semak, pakis, rumput, padi, dan bunga di dekat tepian
  *sow(q){q.sm=[];if(q.m>34)return;const n=TS/2,P=q.P[0]||(yield*this.fine(q,n)),w=n+3,at=(x,z,c)=>{const f=clamp((x-q.x)/2,0,n-.001),g=clamp((z-q.z)/2,0,n-.001),i=floor(f),j=floor(g),a=f-i,b=g-j,o=((j+1)*w+i+1)*6+c;return mix(mix(P[o],P[o+6],a),mix(P[o+w*6],P[o+w*6+6],a),b)};
    const r=rng(q.i*131+q.j*977),L={},put=(k,...e)=>(L[k]||(L[k]=[])).push(e),Q=this.q,N=TS*TS*.62*Q.grass;
    for(let e=0;e<N;e++){if(e%400===399)yield;const x=q.x+r()*TS,z=q.z+r()*TS,d=at(x,z,1),a=r(),b=r(),c=r(),rot=r()*TAU;if(d>44)continue;const s=at(x,z,2),id=ZONE[zoneAt(s)].id,o=open(s);
      if(d<-.6){ // tumbuhan yang mengapung
        if(d>-9&&id==='danau'&&noise(x*.06,z*.06)>.60&&a<.10)put('lotus',x,at(x,z,5)+.02,z,1.1+1.2*b,rot);else if(id==='rawa'&&d>-5.5&&noise(x*.07+3,z*.07)>.56&&a<.5)put('apung',x,at(x,z,5)-.04,z,.8+.9*b,rot,0,.8);continue}
      const y=at(x,z,0);if(this.lorong(x,z,y))continue;const sl=hypot(at(x+1.4,z,0)-y,at(x,z+1.4,0)-y)/1.4;if(sl>1.15){if(sl<2.6&&a<.05)put('bush',x,y-.3,z,.6+.7*b,rot);continue}
      const fall=Math.exp(-max(0,d-3)/9),wet=noise(x*.06+3,z*.06);
      if(id==='sawah'&&d>9&&!o){if(a<.62)put('grass',x,y-.06,z,.85+.35*b,rot,0,1.15,[.95,1.35,.42]);continue}
      if(id==='danau'&&!o){const f=noise(x*.045,z*.045),g=noise(x*.021+7,z*.021);if(d<.8&&a<.25){put('reed',x,y-.05,z,.6+.6*b,rot);continue}if(a<.42*(d>1?1:.2)&&f>.34)put('f'+min(3,floor(g*5.2-.6+.5*b)&3),x,y-.05,z,.75+.7*b,rot);else if(a<.8)put('grass',x,y-.05,z,.7+.7*b,rot,0,1,[1.0,1.15,.62]);continue}
      if(o){if(d>.5&&a<.26*(d<14?1:.7))put('grass',x,y-.05,z,.6+.6*b,rot);else if(d>19&&a>.965)put('bush',x,y-.15,z,.8+.8*b,rot);else if(d>12&&a>.95)put('f'+(floor(b*4)),x,y-.05,z,.7+.4*c,rot);continue}
      if(id==='rawa'&&d<9&&a<.030)put('nipah',x,y-.2,z,.55+.5*b,rot,(c-.5)*.12);
      if(d<1.6&&b<.10+.75*sst(.42,.62,wet)&&a<.5)put('reed',x,y-.05,z,.6+.7*c,rot);
      else if(d>1.2&&a<.030*fall+.008)put('bush',x,y-.15,z,(.55+.8*b)*(d>8?1.7:1),rot);else if(d>1&&a>.988)put('ban',x,y-.1,z,1+.7*b,rot);
      else if(d>.7&&a>.05&&a<.05+.24*fall+.03)put(b<.5?'fern':'weed',x,y-.05,z,.7+.9*c,rot);else if(d>.2&&a>.35&&a<.35+.42*fall+.05)put('grass',x,y-.05,z,.6+.8*c,rot);
      else if(id==='naga'&&a>.80&&a<.815)put('f'+(c<.5?0:3),x,y-.05,z,.8+.4*b,rot)}
    for(const k in L){q.sm.push(...this.many(k,L[k],q));yield}}
  lorong(x,z,y){if(hypot(x-this.cvx,z-this.cvz)>200)return false;const c=cave(x,z);return !!c&&c.d<4.5&&y<c.y+13}
  drop(q,k){if(q[k])for(const m of q[k]){this.scene.remove(m);m.dispose()}q[k]=null}
  // dipanggil tiap gambar: pilih kerapatan, bangun yang kurang, buang yang jauh
  update(c,budget=2.6){const F=this.q.treeFar,L=this.q.lowFar;if(((this.f=(this.f||0)+1)&7)===1){this.want.length=0;for(const q of this.tiles){const d=max(0,hypot(q.cx-c.x,q.cz-c.z)-45);q.ds=d;if(q.near){const e=q.steep?.6:1,l=d*e<this.q.t0?0:d*e<this.q.t1?1:2;if(q.g[l]){if(q.lod!==l){q.lod=l;q.mesh.geometry=q.g[l]}}else{if(q.g[l+1]&&q.lod<l)0;this.want.push([d,q,'g',l])}}
        if(d<F&&!q.tm&&q.trees.length)this.want.push([d+20,q,'t']);else if(d>F+60&&q.tm)this.drop(q,'tm');if(q.near&&d<L&&!q.sm)this.want.push([d+30,q,'s']);else if(d>L+50&&q.sm){this.drop(q,'sm');if(d>L+260){delete q.P[0]}}}this.want.sort((a,b)=>a[0]-b[0]);this.pilah()}
    const t=performance.now();while(performance.now()-t<budget){if(!this.job){const w=this.want.shift();if(!w)break;const[,q,k,l]=w;if(k==='g'&&q.g[l]||k==='t'&&q.tm||k==='s'&&q.sm)continue;this.job={q,k,l,g:k==='g'?this.fine(q,l?TS/4:TS/2):k==='t'?this.grow(q):this.sow(q)}}
      const r=this.job.g.next();if(r.done){const{q,k,l}=this.job;if(k==='g')this.lay(q,r.value,l?TS/4:TS/2,l);this.job=null}}}
  // saat pindah tempat mendadak (mulai, ulang): kerjakan yang terdekat sampai siap
  async ready(c,tick,R=130){this.job=null;this.f=0;for(let i=0;i<900;i++){this.update(c,14);if(!this.job&&!this.want.some(w=>w[0]<R))break;if(i%3===2)await tick?.(i)}}
  get small(){const L=[];for(const q of this.tiles)if(q.sm)L.push(...q.sm);return L}
}
