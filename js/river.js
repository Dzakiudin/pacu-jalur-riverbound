// Peta sungai: garis tengah, lebar, turunan, arus, cabang, dan bentuk tanah. Dipakai bersama oleh gambar dan aturan main.
import * as THREE from 'three';
export const S0=-220;
export const {sin,cos,abs,min,max,exp,PI,floor,hypot,sqrt,sign}=Math;
export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const damp=(a,b,k,dt)=>mix(b,a,exp(-k*dt));
export const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const HT=new Float32Array(65536);{const r=rng(99);for(let i=0;i<65536;i++)HT[i]=r()}
export const noise=(x,y)=>{const i=floor(x),j=floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),a=i&255,b=i+1&255,c=(j&255)<<8,d=(j+1&255)<<8;return mix(mix(HT[c|a],HT[c|b],u),mix(HT[d|a],HT[d|b],u),v)};
export const fbm=(x,y,n=4)=>{let s=0,a=.5,t=0;for(let i=0;i<n;i++){s+=a*noise(x,y);t+=a;a*=.5;const q=x*1.6+y*1.2+7.3;y=-x*1.2+y*1.6+3.1;x=q}return s/t};

// ---------- jalur: [panjang, belok derajat (+ kanan), setengah lebar, turun meter, kekuatan jeram, tanda]
const SEG=[[310,0,20,0,0,'tepian'],[150,42,19,0,0],[170,-64,18,.4,.05],
 [120,88,15,.4,.1,'rimba'],[150,-122,14,.6,.15],[125,100,14,.6,.12],[160,10,25,.6,.1,'pulau1'],[95,-60,16,.4,.1],
 [100,-46,15,2,.55,'jeram'],[120,66,14,3,.8],[90,-16,18,2,.7,'pulau2'],[110,-62,13,3,.95],[110,54,15,2.5,.8],
 [100,56,25,.4,.2,'naga'],[70,30,18,.4,.15],[500,-262,16,2.0,.18],[120,82,19,.5,.1],
 [110,26,26,.1,0,'danau'],[340,-52,46,0,0],[80,24,28,.2,.05],
 [80,40,15,.8,.2,'ngarai'],[175,158,14,1.2,.25],[70,0,14,.8,.35],[185,-170,14,1.4,.3],[70,0,14,.8,.35],[130,84,14,1.2,.3],[70,-20,18,.4,.1],
 [70,0,22,.5,.2,'terjun'],[250,-150,17,1,.4],[60,10,20,.4,.2],
 [150,118,19,.4,.12,'rawa'],[90,-30,23,.2,.12],[200,-168,16,.4,.15],[170,146,17,.4,.15],[100,-40,18,.3,.1],
 [150,-70,20,.2,0,'sawah'],[170,86,19,.2,0],[160,-74,20,.2,0,'pulau3'],
 [190,70,20,.2,0,'raya'],[180,-76,21,.1,0],[160,46,22,.1,0],[330,0,23,0,0]];
const MK={};let LSUM=S0;for(const q of SEG){if(q[5])MK[q[5]]=LSUM;LSUM+=q[0]}
export const LEN=LSUM-60,S1=LEN+420;
// ---------- wilayah. id dipakai oleh cahaya, tumbuhan, suara, dan rintangan
export const ZONE=[['tepian','Tepian Narosa','Gelanggang pacu'],['rimba','Rimbo Gadang','Hutan lebat berkelok'],['jeram','Jeram Gading','Arus deras dan batu besar'],['naga','Kelok Naga','Ada jalan pintas lewat gua'],['danau','Danau Bungo','Tarik napas dulu'],['ngarai','Ngarai Angin','Awas angin dan batu jatuh'],['terjun','Terjun Tigo','Tiga terjunan beruntun'],['rawa','Rawo Badai','Hujan, pusaran, kayu hanyut'],['sawah','Kampung Sawah','Hujan mulai reda'],['raya','Tepian Raya','Habis-habisan sampai finis']].map(([id,n,d])=>({id,n,d,s:MK[id]}));
export const zoneAt=s=>{let i=0;while(i<ZONE.length-1&&s>=ZONE[i+1].s)i++;return i};
// seberapa kuat pengaruh wilayah z di s, 0..1, berbaur di perbatasan
export const zoneK=(s,z,b=45)=>{const i=ZONE.findIndex(q=>q.id===z),e=i<ZONE.length-1?ZONE[i+1].s:1e6;return min(i?sst(ZONE[i].s-b,ZONE[i].s+b,s):1,1-sst(e-b,e+b,s))};
// terjunan: [di s, tinggi, panjang lereng]
export const DROP=[[MK.terjun+78,2.6,7],[MK.terjun+178,3.6,8],[MK.terjun+286,4.6,9]];
const blur=(A,r,n=2)=>{for(let q=0;q<n;q++){const B=A.slice(),N=A.length;let s=0;for(let i=-r;i<=r;i++)s+=B[clamp(i,0,N-1)];for(let i=0;i<N;i++){A[i]=s/(2*r+1);s+=B[min(N-1,i+r+1)]-B[max(0,i-r)]}}return A};
function build(){const N=S1-S0+2,F=()=>new Float32Array(N),c={N,s0:S0,X:F(),Z:F(),TH:F(),K:F(),HW:F(),WY:F(),AM:F()},sl=F();let p=0;
  for(const[L,deg,w,dr,am]of SEG)for(let i=0;i<L&&p<N;i++,p++){c.K[p]=deg*PI/180/L;c.HW[p]=w;sl[p]=dr/L;c.AM[p]=am}
  const q=p-1;for(;p<N;p++){c.K[p]=0;c.HW[p]=c.HW[q];c.AM[p]=c.AM[q]}
  blur(c.K,11);blur(c.HW,13);blur(c.AM,14);blur(sl,8);
  for(const[s,h,l]of DROP){const a=s-S0;for(let i=0;i<l;i++)sl[a+i]+=h/l;for(let i=-10;i<46;i++)c.AM[a+i]=max(c.AM[a+i],i<l?.3:.95*(1-sst(l,46,i)))}
  blur(sl,1);blur(c.AM,4);let y=0;for(let i=N-1;i>=0;i--){c.WY[i]=y;y+=sl[i]}{const o=c.WY[LEN-S0];for(let i=0;i<N;i++)c.WY[i]-=o}
  for(let i=1;i<N;i++){c.TH[i]=c.TH[i-1]+c.K[i-1];const t=(c.TH[i]+c.TH[i-1])/2;c.X[i]=c.X[i-1]+sin(t);c.Z[i]=c.Z[i-1]-cos(t)}
  // arah 0 di garis mulai
  return c}
const at=(A,f)=>{f=clamp(f,0,A.length-1.001);const i=floor(f);return A[i]+(A[i+1]-A[i])*(f-i)};
export const CH=[build()];
const M=CH[0];
// ---------- cabang: lubang masuk di s=a geser u0, keluar di s=b geser u1. via: titik antara [maju 0..1, geser meter] terhadap garis lurus masuk-keluar
export const BR=[null,
  {id:'gua',n:'Guo Kalolawa',a:MK.naga+186,b:MK.naga+622,u0:-12,u1:-12,hw:6.8,r:40,wig:9,am:.22,cave:[.17,.85]},
  {id:'luncur',n:'Luncuran Licin',a:MK.terjun+38,b:MK.terjun+338,u0:-13,u1:-11,hw:5.6,r:44,wig:6,am:.12,slick:1},
  {id:'parit',n:'Parit Nipah',a:MK.rawa+200,b:MK.rawa+456,u0:-13,u1:-10,hw:5.4,r:33,wig:3,am:.06}];
const EN=36;
// meter sepanjang cabang -> s, dan sebaliknya
export const sOf=(b,i)=>i<EN?b.a+i:i>b.L-EN?b.b-(b.L-i):b.a+EN+(i-EN)*b.mid;
export const iOf=(b,s)=>s-b.a<EN?s-b.a:b.b-s<EN?b.L-(b.b-s):EN+(s-b.a-EN)/b.mid;
for(let k=1;k<BR.length;k++){const b=BR[k],i0=b.a-S0,i1=b.b-S0,A=[M.X[i0]+cos(M.TH[i0])*b.u0,M.Z[i0]+sin(M.TH[i0])*b.u0],B=[M.X[i1]+cos(M.TH[i1])*b.u1,M.Z[i1]+sin(M.TH[i1])*b.u1],dx=B[0]-A[0],dz=B[1]-A[1],D=hypot(dx,dz),n=[-dz/D,dx/D];
  // dua busur dan lorong berliku di antaranya
  const wrap=q=>{while(q>PI)q-=2*PI;while(q<-PI)q+=2*PI;return q},tc=Math.atan2(dx,-dz),a1=wrap(M.TH[i0]-tc),a2=wrap(tc-M.TH[i1]),r1=b.r,r2=r1*(1-cos(a1))/(1-cos(a2)),hh=r1*(1-cos(a1)),L=[],sg=sign(a1);
  for(let i=0;i<=200;i++){const f=a1*i/200;L.push([r1*(sin(a1)-sin(a1-f))*sg,r1*(cos(a1-f)-cos(a1))*sg])}{const xa=r1*sin(a1)*sg,xb=D-r2*sin(a2)*sg;for(let i=1;i<200;i++){const t=i/200;L.push([mix(xa,xb,t),(hh+b.wig*sin(2*PI*t)*sin(PI*t))*sg])}}
  for(let i=200;i>=0;i--){const f=a2*i/200;L.push([D-r2*(sin(a2)-sin(a2-f))*sg,r2*(cos(a2-f)-cos(a2))*sg])}
  const fine=L.map(([f,o])=>[A[0]+dx/D*f+n[0]*o,A[1]+dz/D*f+n[1]*o]);
  const X=[A[0]],Z=[A[1]];let acc=0;for(let i=1;i<fine.length;i++){let[x0,z0]=fine[i-1],[x1,z1]=fine[i],d=hypot(x1-x0,z1-z0);while(acc+d>=1){const f=(1-acc)/d;x0=mix(x0,x1,f);z0=mix(z0,z1,f);X.push(x0);Z.push(z0);d=hypot(x1-x0,z1-z0);acc=0}acc+=d}
  if(acc>.3){X.push(B[0]);Z.push(B[1])}const N=X.length,c={N,s0:0,L:N-1,b,X:Float32Array.from(X),Z:Float32Array.from(Z),TH:new Float32Array(N),K:new Float32Array(N),HW:new Float32Array(N),WY:new Float32Array(N),AM:new Float32Array(N)};
  let t=M.TH[i0];for(let i=0;i<N;i++){const a=max(0,i-1),e=min(N-1,i+1);let q=Math.atan2(X[e]-X[a],-(Z[e]-Z[a]));while(q-t>PI)q-=2*PI;while(q-t<-PI)q+=2*PI;t=c.TH[i]=q}blur(c.TH,4,2);
  const ya=M.WY[i0],yb=M.WY[i1];for(let i=0;i<N;i++){c.K[i]=c.TH[min(N-1,i+1)]-c.TH[i];const f=i/(N-1),fl=1-sst(4,34,i)*(1-sst(N-34,N-4,i));c.HW[i]=b.hw+2.6*fl+(b.cave?3.2*sst(.40,.48,f)*(1-sst(.56,.64,f)):0);c.AM[i]=b.am;c.WY[i]=mix(ya,yb,b.slick?.10*f+.90*sst(.12,.86,f):sst(.03,.97,f))}
  c.TH[0]=M.TH[i0];b.L=N-1;b.mid=(b.b-b.a-2*EN)/(b.L-2*EN);{let e=M.TH[i1];while(e-c.TH[N-1]>PI)e-=2*PI;while(e-c.TH[N-1]<-PI)e+=2*PI;c.TH[N-1]=e}CH.push(c)}
// posisi (s,u,cabang) -> saluran dan indeks. Di luar rentang cabang, kembali ke sungai utama
const R3=[M,0,0];
const res=(s,u,b)=>{if(b){const q=BR[b];if(s<q.a){R3[0]=M;R3[1]=s-S0;R3[2]=u+q.u0}else if(s>q.b){R3[0]=M;R3[1]=s-S0;R3[2]=u+q.u1}else{R3[0]=CH[b];R3[1]=iOf(q,s);R3[2]=u}}else{R3[0]=M;R3[1]=s-S0;R3[2]=u}return R3};
export const heading=(s,b=0)=>{const r=res(s,0,b);return at(r[0].TH,r[1])};
export const halfW=(s,b=0)=>{const r=res(s,0,b);return at(r[0].HW,r[1])};
export const wy=(s,b=0)=>{const r=res(s,0,b);return at(r[0].WY,r[1])};
export const kappa=(s,b=0)=>{const r=res(s,0,b);return at(r[0].K,r[1])};
export const rough=(s,b=0)=>{const r=res(s,0,b);return at(r[0].AM,r[1])};
// berapa meter jalur utama yang terlewati tiap satu meter dayungan
export const rate=(s,b=0)=>b&&s-BR[b].a>EN&&BR[b].b-s>EN?BR[b].mid:1;
export const place=(s,u,y=0,o=new THREE.Vector3(),b=0)=>{const r=res(s,u,b),c=r[0],f=r[1],w=r[2],t=at(c.TH,f);return o.set(at(c.X,f)+cos(t)*w,y,at(c.Z,f)+sin(t)*w)};
// pulau di tengah sungai: dua sisi dengan sifat berbeda
export const ISL=[{s0:MK.pulau1+5,s1:MK.pulau1+155,u:3,w:7.5},{s0:MK.pulau2+12,s1:MK.pulau2+76,u:-2,w:4.2},{s0:MK.danau+190,s1:MK.danau+280,u:-19,w:11},{s0:MK.danau+300,s1:MK.danau+385,u:15,w:10},{s0:MK.rawa+140,s1:MK.rawa+196,u:7,w:4},{s0:MK.pulau3+30,s1:MK.pulau3+120,u:2,w:5}];
const islW=(q,s)=>{const f=(s-q.s0)/(q.s1-q.s0);return f<=0||f>=1?-99:q.w*Math.pow(max(0,1-Math.pow(abs(f*2-1),2.2)),.55)};
export const isle=(s,u)=>{let d=-99;for(const q of ISL)if(s>q.s0&&s<q.s1)d=max(d,islW(q,s)-abs(u-q.u));return d};
export const isleAt=(s,m=0)=>ISL.find(q=>s>q.s0-m&&s<q.s1+m);
export {islW};
// arus: laju air searah sungai. Tengah dan sisi luar tikungan lebih deras, tepian lebih lambat
export const flow=(s,u,b=0)=>{const r=res(s,u,b),c=r[0],f=r[1],w=at(c.HW,f),k=at(c.K,f),dy=max(0,at(c.WY,f-3)-at(c.WY,f+3))/6,q=clamp(r[2]/w,-1,1),base=(1.6+34*Math.pow(dy,.72))*Math.pow(17/max(w,9),.8)*(c.b?.slick?1.1:1);return min(11,base*(1-.62*Math.pow(abs(q),2.4))*(1-clamp(k*46,-.6,.6)*q))};
// gelombang berdiri di jeram; rumus yang sama dipakai di shader air
export const wave=(s,u,t,a)=>a<.02?0:a*(.30*sin(s*.14+u*.42-t*.35)+.40*sin(s*.40-t*1.3+.7*sin(u*.23))+.26*sin(s*.71+u*.33-t*2.3)+.16*sin(u*.83-s*.27+t*1.7)+.10*sin(s*1.37-u*.6+t*3.1));
export const WAVE_GLSL=`float wv(vec2 p,float a){float u=p.x,s=p.y;return a*(.30*sin(s*.14+u*.42-T*.35)+.40*sin(s*.40-T*1.3+.7*sin(u*.23))+.26*sin(s*.71+u*.33-T*2.3)+.16*sin(u*.83-s*.27+T*1.7)+.10*sin(s*1.37-u*.6+T*3.1));}`;

// ---------- bentuk tanah. Setiap titik dunia mencari saluran terdekat, jadi tikungan patah, leher sungai, dan pulau muncul sendiri
// watak tepian menurut s: tebing kiri/kanan, jarak mundur, bukit, sawah
const side=(s,sd)=>{const n=zoneK(s,'naga',60),g=zoneK(s,'ngarai',50),t=zoneK(s,'terjun',50),j=zoneK(s,'jeram',60),d=zoneK(s,'danau',60),w=zoneK(s,'sawah',50),r=zoneK(s,'rawa',60),o=max(zoneK(s,'tepian',40),zoneK(s,'raya',50));
  return{c:44*n+58*g+34*t+13*j*(.6+.8*noise(s*.02,sd*3+5)),b:7*n+2.5*g+4*t+5*j+30*(1-min(1,n+g+t+j)),h:1-.75*d-.7*w-.55*r-.35*o,t:w}};
const HC=48,HM=new Map,SM=[];
{const add=(c,i,k)=>{const x=c.X[i],z=c.Z[i],t=c.TH[i],b=c.b,f=b?i/(c.N-1):0,hid=b?.cave&&f>b.cave[0]&&f<b.cave[1],s=b?sOf(b,i):i+S0,q={c,i,k,x,z,nx:cos(t),nz:sin(t),w:c.HW[i],y:c.WY[i],s,hid,L:side(s,-1),R:side(s,1)};SM.push(q);if(hid)return;const h=floor(x/HC)*4096+floor(z/HC);HM.has(h)||HM.set(h,[]);HM.get(h).push(q)};
  CH.forEach((c,k)=>{for(let i=0;i<c.N;i+=4)add(c,i,k)})}
const CS=[];for(let i=0;i<M.N;i+=40)CS.push([M.X[i],M.Z[i],M.WY[i]]);
const wide=(x,z)=>{let W=0,y=0,m=1e12;for(const c of CS){const d=(c[0]-x)**2+(c[1]-z)**2,w=1/((d+900)*(d+900));W+=w;y+=w*c[2];if(d<m)m=d}return[y/W,sqrt(m)]};
// gunung: [x, z, tinggi, jari-jari]
export const PEAK=[[-840,-1210,470,560],[820,-1500,330,520],[-1250,-2950,420,640],[-2750,420,300,760],[330,-2750,360,560],[-60,-820,120,240],[-2500,-1500,260,520]];
const near=(x,z,R)=>{const a=floor((x-R)/HC),b=floor((x+R)/HC),c=floor((z-R)/HC),d=floor((z+R)/HC),L=[];for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){const q=HM.get(i*4096+j);if(q)for(const e of q)L.push(e)}return L};
// tempat orang berkumpul: [dari, sampai]
export const OPEN=[[-60,90],[MK.danau+120,MK.danau+175],[MK.sawah+110,MK.sawah+230],[MK.raya+90,MK.raya+190],[LEN-190,LEN+80]];
export const open=s=>OPEN.some(([a,b])=>s>a&&s<b);
export {MK};
// jarak bertanda ke air terdekat (negatif = di air), tinggi muka air, dan campuran watak tepian
const OUT={d:0,y:0,c:0,b:0,h:0,t:0,s:0,u:0,k:0};
export function probe(x,z,R=150){let L=near(x,z,R);if(!L.length){const[y,m]=wide(x,z),o=OUT;o.d=max(R,m-20);o.y=y;o.c=o.t=0;o.b=30;o.h=1;o.s=-1e4;o.u=0;o.k=0;return o}let bd=1e9,B=null;const best={};
  for(const q of L){const d=(q.x-x)**2+(q.z-z)**2;const b=best[q.k];if(!b||d<b[0])best[q.k]=[d,q]}
  for(const k in best){const q=best[k][1],c=q.c;let f=q.i+((x-q.x)*q.nz*1-(z-q.z)*q.nx*1);// proyeksi ke arah maju (sin t, -cos t)
    f=clamp(f,0,c.N-1.001);const t=at(c.TH,f),X=at(c.X,f),Z=at(c.Z,f),u=(x-X)*cos(t)+(z-Z)*sin(t),al=abs((x-X)*sin(t)-(z-Z)*cos(t)),w=at(c.HW,f),s=c.b?sOf(c.b,f):f+S0,sg=u<0?31:0;let d=hypot(max(0,abs(u)-w),max(0,al-3)*(abs(u)<w?1:1));if(abs(u)<w&&al<4)d=abs(u)-w;
    d-=(noise(s*.16+sg,2)-.5)*1.5+(noise(s*.62+sg,9)-.5)*.7;if(!c.b)d=max(d,isle(s,u)+(noise(s*.3,u*.3)-.5));if(d<bd){bd=d;B=[at(c.WY,f),s,u,q.k]}}
  const[yd,mm]=wide(x,z);if(bd>90)bd=mix(bd,min(bd,max(90,mm-18)),sst(90,140,bd));let W=2e-6,y=W*yd,c=0,b=W*30,h=W,tt=0;const R2=R*R;for(const q of L){const dx=x-q.x,dz=z-q.z,e=max(0,sqrt(dx*dx+dz*dz)-q.w)+5,r2=dx*dx+dz*dz;if(r2>R2)continue;const g=1-r2/R2,w=g*g/(e*e*e),P=dx*q.nx+dz*q.nz<0?q.L:q.R;W+=w;y+=w*q.y;c+=w*P.c;b+=w*P.b;h+=w*P.h;tt+=w*P.t}
  const o=OUT;o.d=bd;o.y=mix(B[0],y/W,sst(2,30,bd));o.c=c/W;o.b=b/W;o.h=h/W;o.t=tt/W;o.s=B[1];o.u=B[2];o.k=B[3];return o}
export function height(x,z,o=probe(x,z)){const d=o.d;if(d<0)return o.y+max(-2.8,d*.55);
  const n=noise(x*.07,z*.07),big=fbm(x*.006+9,z*.006,4),e=d+(noise(x*.05+3,z*.05)-.5)*7*min(1,d/6);let y=1.5*(1-exp(-d*.42))+(n-.4)*1.1*sst(1,9,d);
  if(o.c>.5){const b=o.b,v=.82+.5*(noise(x*.021,z*.021)-.3);y+=o.c*v*(.44*sst(b,b+4.5,e)+.30*sst(b+8,b+13,e)+.26*sst(b+18,b+26,e))+sst(b,b+20,e)*(noise(x*.13,z*.13)-.5)*3.2-o.c*v*.55*sst(70,150,d)}
  y+=o.h*sst(26,130,d)*(14+20*big)+sst(110,560,d)*(30+190*Math.pow(big,1.7));
  for(const[px,pz,ph,pr]of PEAK){const q=hypot(x-px,z-pz,pr*.13)/pr;if(q<1){const k=1-q,r=1-abs(fbm(x*.0052+px,z*.0052,5)*2-1);y+=ph*sst(70,330,d)*((k*k*(1.5-.5*k))*(.62+.62*r)+.17*sst(0,.35,k)*(1-abs(fbm(x*.0135+pz,z*.0135,3)*2-1)-.5))}}
  if(o.t>.01){const q=sst(9,70,d)*11+sst(60,150,d)*10,st=1.15,f=q/st,i=floor(f);y=mix(y,1.35*(1-exp(-d*.5))+(i+sst(.80,1,f-i))*st+sst(120,420,d)*60*big,o.t*sst(4,10,d))}
  return o.y+y}
export const ground=(s,u,b=0)=>{const p=place(s,u,0,G3,b);return height(p.x,p.z)};const G3=new THREE.Vector3();

// lorong gua: jarak ke garis tengahnya, dan tinggi airnya. Hanya untuk titik di sekitar gua
const CV=SM.filter(q=>q.hid),CC=CV.length?[(CV[0].x+CV.at(-1).x)/2,(CV[0].z+CV.at(-1).z)/2]:[0,0];
export const cave=(x,z)=>{if(hypot(x-CC[0],z-CC[1])>170)return null;let m=1e9,B=null;for(const q of CV){const d=(q.x-x)**2+(q.z-z)**2;if(d<m){m=d;B=q}}return B&&m<900?{d:sqrt(m)-B.w,y:B.y,q:B}:null};
// dari sungai utama ke cabang dan sebaliknya: cari kedudukan titik dunia di saluran lain
export function shift(s,u,from,to){const c=CH[to],p=place(s,u,0,G4,from),i0=to?iOf(BR[to],s):s-S0;let bi=0,bd=1e9;for(let i=max(0,floor(i0-26));i<min(c.N,i0+26);i++){const d=(c.X[i]-p.x)**2+(c.Z[i]-p.z)**2;if(d<bd){bd=d;bi=i}}
  const t=c.TH[bi],dx=p.x-c.X[bi],dz=p.z-c.Z[bi],f=clamp(bi+dx*sin(t)-dz*cos(t),0,c.N-1);return{s:to?sOf(BR[to],f):f+S0,u:dx*cos(t)+dz*sin(t)}}
const G4=new THREE.Vector3();
