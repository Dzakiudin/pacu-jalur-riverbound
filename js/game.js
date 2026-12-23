// Aturan main. Tidak tahu apa-apa soal gambar dan suara: yang terjadi dicatat di `ev`.
import {LEN,S0,MK,CH,BR,ISL,DROP,ZONE,zoneAt,zoneK,isle,islW,halfW,heading,kappa,rough,rate,flow,wave,wy,shift,sOf,iOf,noise,rng,clamp,mix,sst,damp,sin,cos,abs,min,max,floor,PI,hypot,sign} from './river.js';
import {Kuasa} from './bos.js';
import {Awak,TAMBAH} from './awak.js';
import {Jurus} from './jurus.js';
export const HL=9.6;
export const RIVALS=[
  {name:'Naga Sirah',v:16.4,cut:[],ukir:'sisik',c:{base:'#12613f',dark:'#0a2b20',gold:'#f0c23c',light:'#f7efd6',shirt:'#14794c',shirt2:'#0e5a39',dance:'#0f3d2b',tan:'#3a2a10'}},
  {name:'Olang Barantai',v:17.7,cut:[3],ukir:'awan',c:{base:'#1b3f8f',dark:'#0c1836',gold:'#ff9d2e',light:'#fdf3df',shirt:'#2456c2',shirt2:'#ff9d2e',dance:'#142a5e',tan:'#5a2c0c'}},
  {name:'Limbago Malam',v:18.9,cut:[1,3],ukir:'siku',c:{base:'#1d1a20',dark:'#0b0a0c',gold:'#e8d9b0',light:'#ffffff',shirt:'#26222b',shirt2:'#6d1f3f',dance:'#0f0d11',tan:'#5c1531'}}];
export const ME={name:'Rajo Sanjo',c:{base:'#b8161c',dark:'#3a0a0c',gold:'#ffc21a',light:'#fff2cf',shirt:'#a5161d',shirt2:'#d59a1a',dance:'#17131a',tan:'#b8161c'}};
// perahu pemain saat main bareng, dan bos yang dilawan bersama-sama
export const CREW=[ME,RIVALS[1],RIVALS[2],{name:'Siposan Rimbo',c:{base:'#d9661a',dark:'#3d1606',gold:'#ffe08a',light:'#fff6df',shirt:'#e0761f',shirt2:'#7a2f0c',dance:'#2b1508',tan:'#7a2f0c'}}];
// kuasa: kemampuan bos di bos.js
export const BOSS=[{...RIVALS[0],v:17.2,hias:'naga',kuasa:'ombak'},{name:'Harimau Rawang',kuasa:'terkam',v:18.3,cut:[3],ukir:'siku',hias:'umbul',c:{base:'#e0a412',dark:'#17100a',gold:'#1c140c',light:'#fff3c4',shirt:'#e8b01c',shirt2:'#1c140c',dance:'#17100a',tan:'#3a2508'}},{name:'Siluman Buayo',kuasa:'rahang',v:19.3,cut:[1,3],ukir:'sisik',hias:'lampion',c:{base:'#4b2170',dark:'#160a22',gold:'#b8f05a',light:'#f3e9ff',shirt:'#5c2a8a',shirt2:'#b8f05a',dance:'#160a22',tan:'#2c1444'}}];
// setelah semua lawan kalah, mereka datang lagi lebih kuat: Naga Sirah II, III, sampai V. Lawan ke-l dari daftar L
export const PUTARAN=5,putaran=l=>min(PUTARAN-1,floor(l/3)),lawan=(L,l)=>{const p=putaran(l),q=L[l%3];return p?{...q,name:q.name+' '+['','II','III','IV','V'][p]}:q},lanjut=l=>l+1<PUTARAN*3?l+1:PUTARAN*3-3;
// irama: makin lama makin cepat. Q[i] = detik pada hitungan i/4
const Q=[0];for(let i=0;i<4*1300;i++)Q.push(Q[i]+15/(102+18*sst(0,190,i/4)+12*sst(260,620,i/4)));
export const beatTime=b=>{if(b<0)return b*60/102;const x=min(b*4,Q.length-1.001),i=floor(x);return mix(Q[i],Q[i+1],x-i)};
export const beatAt=t=>{if(t<0)return t*102/60;let a=0,b=Q.length-1;while(b-a>1){const m=(a+b)>>1;Q[m]<=t?a=m:b=m}return(a+(t-Q[a])/(Q[b]-Q[a]))/4};
// angka kendali Santai: dorongan tiap kayuhan, kali ngebut, tenaga terpakai dan terisi per detik, bantuan menghindar
export const EZ={dorong:2.12,ngebut:1.62,pakai:.17,isi:.062,bantu:.30,diam:.10,lawan:[19.5,20.2,20.8],bos:[20.6,21.5,22.0],sorak:1.25,ulang:.62};
// pengaruh satu tingkat upgrade: dayung = dorongan, tenaga = pakai dan isi, kemudi = belok, lambung = laju yang tersisa setelah menabrak
export const NAIK={dayung:.022,tenaga:.07,kemudi:.05,lambung:.055};
export const PAS=.075,OKE=.150,TIP=.50; // TIP: miring sejauh ini (radian), perahu terbalik
// pola dayung per bar. Kayuhan jarang = panjang dan kuat, kayuhan rapat = pendek dan cepat
const F4=[0,1,2,3],PT={awal:[F4,F4,F4,[0,1,2]],tepian:[F4,F4,F4,[0,1,2]],rimba:[F4,[0,1,2,2.5,3],F4,[0,1,2]],jeram:[[0,1,2,2.5,3],F4,[0,.5,1,2,3],F4],naga:[F4,F4,[0,1,2,2.5,3],[0,1,2]],danau:[[0,2],[0,2],[0,2],[0,1,2]],ngarai:[F4,[0,.5,1,2,3],F4,[0,1,2,2.5,3]],terjun:[F4,F4,[0,1,2],F4],rawa:[[0,1,1.5,2,3],F4,[0,1,1.5,2,3],[0,1,2]],sawah:[F4,[0,1,2,2.5,3],F4,F4],raya:[[0,1,2,2.5,3],[0,.5,1,2,3],[0,1,2,2.5,3],[0,.5,1,2,2.5,3]],akhir:[[0,.5,1,2,2.5,3],[0,.5,1,2,2.5,3]]};
const F=x=>Number.isFinite(x)?x:0,R2=x=>Math.round(x*100)/100,wrap=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a};
// ---------- rintangan. k: 0 kayu melintang, 1 batu, 2 kayu hanyut, 3 pusaran, 4 batu jatuh, 5 pohon tumbang, 6 eceng gondok, 7 papan jembatan
export const KIND={LOG:0,ROCK:1,DRIFT:2,WHIRL:3,FALL:4,TREE:5,WEED:6,PLANK:7};
const HARD={0:'kayu',1:'batu',2:'kayu',4:'batu',5:'pohon',7:'papan'};
export const hitName=o=>HARD[o.k];
// jalur aman: selalu ada celah yang bisa dilewati, tidak pernah tertutup rintangan
function lane(r){const N=floor((LEN+300)/10)+1,G=new Float32Array(N);let u=0,t=0,hold=0;for(let i=0;i<N;i++){const s=i*10,w=halfW(s)-5.2;if(--hold<=0){t=(r()*2-1)*w*.82;hold=6+r()*8|0;for(const q of ISL)if(s>q.s0-90&&s<q.s1){const L=[-w,q.u-q.w-4.8],R=[q.u+q.w+4.8,w];const c=[L,R].filter(([a,b])=>b-a>1.5);const p=c[(r()*c.length)|0]||[-w,w];t=mix(p[0],p[1],.3+.4*r());hold=ceil10(q.s1+10-s)}}
    for(const[ds,h]of DROP)if(s>ds-70&&s<ds+40)t=clamp(t,-5,5);t=clamp(t,-w,w);u+=clamp(t-u,-2.1,2.1);u=clamp(u,-w,w);if(isle(s,u)>-4.8){for(const q of ISL)if(s>q.s0&&s<q.s1){const e=islW(q,s)+4.8;u=u<q.u?q.u-e:q.u+e}}G[i]=u}return G}
const ceil10=x=>Math.ceil(x/10);
export class Race{
  // part: kosong = pegang semuanya, 'row' = hanya mendayung, 'dance' = hanya belok dan joget. foes: jumlah perahu orang lain, 0 = lawan komputer
  // gel: satu babak Musim Pacu dari musim.js, isinya potongan sungai, lawan, dan kecepatannya. bos: lawannya bos bersama walau cuma satu perahu
  // bayang: {B,nama}, rekaman orang lain di tantangan harian. Perahunya tembus pandang dan tidak bisa disenggol
  // awak: {aku,orang,pegang}, satu perahu dengan empat peran, lihat awak.js
  // jurus: {j,lv,adil} dari jurus.js, atau null kalau balapannya tanpa jurus. Di tantangan harian jurusnya sama untuk semua orang
  // team: semua perahu orang satu tim melawan bos komputer. easy: kendali Santai. sim: perangkat ini yang menjalankan perahu komputer
  constructor(level,seed=4,{part='',foes=0,lane:ln=0,team=false,easy=false,up=null,gel=null,bos=false,bayang=null,awak=null,jurus=null}={}){this.gel=gel;if(gel?.harian){up=null;jurus=gel.jurus||null}this.from=gel?gel.dari:0;this.to=gel?gel.sampai:LEN;const U=[0,1,2,3].map(i=>clamp(F(up?.[i])|0,0,5));this.up={d:1+NAIK.dayung*U[0],t:1+NAIK.tenaga*U[1],k:1+NAIK.kemudi*U[2],l:NAIK.lambung*U[3]};this.put=gel?gel.y:putaran(level);this.lv=gel?gel.b:level%3;this.team=!!team&&foes>0;this.lajur=foes?ln:0;this.lambat=0;this.easy=!!easy||!!awak;this.auto=this.easy&&!part;this.awak=awak?new Awak(this,awak):null;this.sim=!foes&&part!=='dance'&&!this.ikut;const boat=u=>({s:this.from,u,v:0,psi:0,ch:0,phi:0,om:0,gs:0,tip:0});this.part=part;this.level=level;this.rival=gel?gel.lawan:bos&&!this.team?{...lawan(BOSS,level),v:RIVALS[level%3].v,cut:RIVALS[level%3].cut}:lawan(team?BOSS:RIVALS,level);this.rt=beatTime(-8);this.ev=[];this.me=boat(-5.2);this.op=boat(5.2);this.foes=[this.op];if(gel?.harian){this.me.u=0;this.op=null;this.foes=bayang?[{...boat(0),hantu:true,jejak:bayang.B,name:bayang.nama,fin:0}]:[]}
    if(foes){const n=foes+1+(team?1:0),at=i=>(i-(n-1)/2)*(n>2?5.6:10.4);this.me.u=at(ln);this.foes=[];for(let i=0;i<=foes;i++)if(i!==ln)this.foes.push({...boat(at(i)),k:0,aura:0,tm:0});if(this.team)this.foes.push(this.op=boat(at(n-1)));else this.op=null}
    this.kuasa=this.op&&this.rival.kuasa?new Kuasa(this,this.rival.kuasa):null;this.jurus=jurus?new Jurus(this,jurus):null;
    Object.assign(this,{log:[],seq:0,heard:0,strokes:0,combo:0,best:0,aura:0,pend:0,danceT:0,wob:0,dancing:false,fallT:0,hitT:0,safe:0,time:0,done:false,place:0,pas:0,oke:0,miss:0,steer:0,falls:0,flips:0,en:1,charge:0,boost:0,wind:0,zone:-1,drop:0,cut:0,hits:0,run:false,tired:false,warn:0,tm:0,sk:0,cheer:0,total:0,aids:0,mateBy:null,notes:[],ni:0,bar:0});
    this.grow();this.layout(gel?.harian?gel.benih:gel?seed+gel.benih:seed+level*13);this.obs.forEach((o,i)=>o.i=i)}
  // barisan ketukan ditulis beberapa bar di depan, menurut tempat perahu saat itu
  grow(){const b=beatAt(max(0,this.rt));while(this.bar*4<b+7){const s=this.me.s+max(6,this.me.gs)*(this.bar*4-b)*.5,id=this.bar<8?'awal':s>this.to-(this.gel?230:420)?'akhir':ZONE[zoneAt(s)].id,P=PT[id];for(const q of P[this.bar%P.length]){const nb=this.bar*4+q,p=this.notes.at(-1);this.notes.push({b:nb,t:beatTime(nb),hit:0,g:p?nb-p.b:1})}this.bar++}}
  layout(seed){const r=rng(seed),K=KIND,O=this.obs=[],P=this.path=lane(r);this.cur=[];const add=(k,s,u,rad,o={})=>{const q={k,s,u,r:rad,rot:r()*6.28,on:true,ch:0,...o};O.push(q);return q},free=(s,u,m)=>abs(u-this.lane(s))>m&&isle(s,u)<-m*.6&&abs(u)<halfW(s)-1.2,pick=(s,m,n=14)=>{const w=halfW(s)-1.6;for(let i=0;i<n;i++){const u=(r()*2-1)*w;if(free(s,u,m))return u}return null};
    const gap={tepian:[74,2],rimba:[52,3],jeram:[30,3],naga:[56,2],danau:[90,1],ngarai:[56,2],terjun:[62,1],rawa:[46,3],sawah:[70,2],raya:[84,2]},rp=this.gel?.rapat||1;let s=this.from+165;
    while(s<this.to-120){const id=ZONE[zoneAt(s)].id,[g,n]=gap[id];if(DROP.some(([d,h])=>s>d-40&&s<d+34)||BR.some(b=>b&&(abs(s-b.a-20)<34||abs(s-b.b+16)<34))){s+=12;continue}
      const c=r();let u;
      if(id==='rawa'&&c<.24&&halfW(s)>14&&(u=pick(s,8.4))!=null)add(K.WHIRL,s,u,6.6+r()*1.6,{rot:r()<.5?-1:1});
      else if((id==='rawa'||id==='jeram'||id==='naga')&&c<.55){for(let i=0;i<(id==='rawa'?2:1);i++)if((u=pick(s+i*9,6.6))!=null)add(K.DRIFT,s+i*9,u,2.1,{amp:1.6+r()*1.8,w:.5+r()*.5,ph:r()*6.28})}
      else if((id==='danau'||id==='rawa'||id==='sawah')&&c<.78){for(let i=0;i<4;i++)if((u=pick(s+i*3,5.2))!=null)add(K.WEED,s+i*3+r()*2,u,2.6+r()*1.2)}
      else if(id==='rimba'&&c<.24||id==='rawa'&&c<.9){this.tree(add,r,s)}
      else if(id==='jeram'||id==='ngarai'||id==='terjun'){for(let i=0;i<n;i++)if((u=pick(s+i*4,5.1))!=null)add(K.ROCK,s+i*4,u,1.2+r()*.55)}
      else if((u=pick(s,6.3))!=null){add(K.LOG,s,u,2.4,{rot:(r()-.5)*.8});if(r()<.4&&(u=pick(s+7,5.2))!=null)add(K.ROCK,s+7,u,1.2+r()*.3)}
      s+=g*rp*(.8+.55*r())}
    // batu jatuh dan longsoran di ngarai; jembatan bambu yang rontok di jeram
    for(const q of[70,178,300,430,560]){const s0=MK.ngarai+q,slide=q===178||q===430,sd=r()<.5?-1:1;for(let i=0;i<(slide?7:3);i++){const a=s0+i*(slide?5:9)+r()*3,w=halfW(a),u=slide?sd*(w-1.5-r()*w*.75):(r()*2-1)*(w-2);if(free(a,u,4.9))add(K.FALL,a,u,1.15+r()*.6,{sd,slide:slide?1:0,near:62+i*(slide?1.5:5),dly:.05+r()*.35,t:-1})}}
    for(let i=0;i<7;i++){const a=MK.jeram+372+(r()-.5)*5,u=(r()*2-1)*(halfW(a)-3);if(free(a,u,4.2))add(K.PLANK,a,u,1.0,{near:66-i*3,dly:r()*.5,t:-1})}
    // isi cabang
    {const b=BR[1],i=[.24,.36,.70,.79];i.forEach((f,j)=>add(K.ROCK,sOf(b,b.L*f),(j%2?1:-1)*(4.6+r()*.8),1.1,{ch:1}));const c=BR[2];[.36,.52,.68].forEach((f,j)=>add(K.ROCK,sOf(c,c.L*f),(j%2?-1:1)*(3.7+r()*.5),.95,{ch:2}));const d=BR[3];[.3,.48,.66].forEach((f,j)=>add(j===1?K.LOG:K.WEED,sOf(d,d.L*f),(j%2?1:-1)*2.9,j===1?1.7:2.1,{ch:3,rot:0}))}
    if(this.gel){const a=this.from+120,b=this.to-30;this.obs=O.filter(o=>o.s>a&&o.s<b)}this.obs.sort((a,b)=>a.s-b.s);
    // urat arus deras di luar jalur aman: cepat, tapi dekat rintangan
    let sd=1;for(let s0=this.from+110,i=0;s0<this.to-160;s0+=230+r()*170){if(isleNear(s0)||zoneK(s0,'jeram')>.4||zoneK(s0,'terjun')>.4)continue;const w=halfW(s0+30)-5;sd=-sd;this.cur.push({s0,s1:s0+66+r()*30,u:clamp(this.lane(s0+40)*.5+sd*w*(.2+.4*r()),-w,w),w:3.6})}}
  // pohon di tepian yang tumbang ke sungai: menutup satu sisi, sisi lain selalu bebas
  tree(add,r,s){const w=halfW(s),g=this.lane(s),sd=g>0?-1:1,free=min(13,w-sd*g-5.4);if(free<5)return;add(KIND.TREE,s,sd*(w-free/2),1.0,{sd,len:free,near:78,dly:.05,t:-1})}
  lane(s){const f=clamp(s/10,0,this.path.length-1.001),i=floor(f);return mix(this.path[i],this.path[i+1],f-i)}
  // nomor lajur dipakai bersama semua perangkat: perahu ke-i dari kiri
  perahu(i){return i===this.lajur?this.me:this.foes[i<this.lajur?i:i-1]}
  nomor(b){if(b===this.me)return this.lajur;const i=this.foes.indexOf(b);return i<this.lajur?i:i+1}
  get beat(){return beatAt(this.rt)}
  // ikut: perangkat ini hanya mengikuti perahu yang dipegang orang lain. pasif: tidak menghitung akibat kejadian di sungai
  get ikut(){return!!this.awak&&!this.awak.pegang}
  get pasif(){return this.part==='row'||this.ikut}
  say(e){this.ev.push(e);this.awak?.catat(e.e);this.jurus?.catat(e);this.log.push([++this.seq,e.e,e.o?e.o.i:e.good??e.n??0,R2(e.t||0)]);if(this.log.length>8)this.log.shift()}
  break(){if(this.combo>=8)this.ev.push({e:'break',n:this.combo});this.combo=0}
  tap(t){ // t: waktu balapan saat jempol turun
    if(this.done||t<-OKE||this.part==='dance'||this.auto)return;const pas=this.easy?.115:PAS,oke=this.easy?.21:OKE;this.strokes++;let n=null,d=9;for(let i=max(0,this.ni-2);i<this.ni+5&&i<this.notes.length;i++){const q=this.notes[i],e=abs(t-q.t);if(!q.hit&&e<d){d=e;n=q}}
    const me=this.me;if(n&&d<oke){n.hit=1;const good=d<pas;this.combo++;this.best=max(this.best,this.combo);good?this.pas++:this.oke++;const k=min(this.combo,40)/40,gp=clamp(Math.pow(n.g,.82),.56,1.8),tired=mix(.66,1,sst(.02,.28,this.en));
        // saat terbalik, dayung yang pas mempercepat perahu tegak
        if(this.flipT>1.3)this.flipT=max(1.3,this.flipT-(good?.20:.09));if(!(this.flipT>0))me.v+=(good?2.40:1.60)*(1+.36*k)*gp*tired*(this.fallT>0?.5:1)*(this.boost>0?1.42:1)*this.up.d;this.en=max(0,this.en-(good?.0075:.0105)*gp/this.up.t);const full=this.charge>=1;this.charge=min(1,this.charge+(good?.050:.018)*gp);if(!full&&this.charge>=1){this.ev.push({e:'ready'});if(this.easy)this.surge()}
        // kayuhan serempak ikut menahan badan perahu supaya tegak
        me.om*=good?.80:.90;if(good)me.phi*=.95;if(this.dancing)this.wob=max(0,this.wob-(good?.105:.035)*sqrtg(gp));this.say({e:'row',good:good?2:1})}
    else if(this.easy)this.say({e:'row',good:0});else{this.break();this.miss++;this.en=max(0,this.en-.018);this.charge=max(0,this.charge-.10);me.om+=(this.strokes%2?1:-1)*.42;if(this.dancing)this.wob+=.20;me.v*=.96;this.say({e:'row',good:0})}}
  // kendali Santai: satu kayuhan otomatis, lebih kuat selama tombol ngebut ditahan
  pull(n){n.hit=1;this.strokes++;const me=this.me,gp=clamp(Math.pow(n.g,.82),.56,1.8);if(!(this.flipT>0))me.v+=EZ.dorong*this.up.d*gp*(this.hitT>0?.45:1)*(this.boost>0?EZ.ngebut:1)*(this.awak?this.awak.tarik:1);me.om*=.8;if(this.dancing)this.wob=max(0,this.wob-.06*gp);const e={e:'row',good:this.boost>0?2:1};if(this.awak)this.ev.push(e);else this.say(e)}
  sprint(on,dt){const ok=on&&!this.done&&this.rt>0&&!(this.flipT>0)&&!this.tired&&this.en>0;if(ok){if(!this.run)this.ev.push({e:'go'});this.en=max(0,this.en-(this.cheer>0?0:EZ.pakai/this.up.t)*dt);this.boost=max(this.boost,.13);if(this.en<=0)this.tired=true}else{this.en=min(1,this.en+EZ.isi*this.up.t*dt);if(this.hitT<.4&&(!on||this.en>.35))this.tired=false}this.run=ok}
  // rintangan yang bakal kena kalau lurus terus, dan sisi mana yang aman
  look(){const me=this.me,g=max(9,me.gs),far=HL+g*2.5;let best=1e9,sd=0;const see=(ds,du,R,s)=>{if(ds<best&&abs(du)<R){best=ds;const a=me.ch?-me.u||1:this.lane(s)-me.u;sd=abs(a)>.7?sign(a):-sign(du)||1}};
    for(const o of this.obs){const ds=o.s-me.s;if(ds<-HL*.4)continue;if(ds>far)break;if(!o.on||o.ch!==me.ch||o.t<0)continue;const dr=me.v*Math.sin(me.psi)*clamp(ds/g,0,1.1)*.6;see(max(0,ds),this.at(o)-me.u-dr,(o.k===5?o.len/2:o.r)+(o.k===6?.6:1.9),o.s)}
    if(!me.ch)for(const q of ISL)if(q.s0-me.s<far&&q.s1>me.s){const at=clamp(me.s+HL+g,q.s0+(q.s1-q.s0)*.2,q.s1-4);see(max(0,q.s0-me.s),q.u-me.u,islW(q,at)+2.4,at)}
    return best<1e8?[sd,clamp(1.15-(best-HL)/(far-HL))]:[0,0]}
  // bantuan kemudi: ikut lengkung sungai, menjauh dari tepi, dan menghindar kalau pemain diam
  assist(x){const me=this.me,b=BR[me.ch],lim=halfW(me.s,me.ch)-2.4,e=abs(me.u)/max(lim,1),mo=!me.ch&&BR.some(q=>q&&me.u*q.u0>0&&(me.s>q.a-60&&me.s<q.a+66)),[a0,k0]=this.look(),ku=this.kuasa?.tuju(),kk=ku&&ku[1]>k0,sd=kk?sign(ku[0]-me.u)*(abs(ku[0]-me.u)>.8?1:0):a0,k=kk?ku[1]:k0;this.warn=k>.12?sd*k:0;let y=kappa(me.s+5,me.ch)*me.gs*(me.ch?.66:1.32)*.87+x;
    if(!mo)y-=sign(me.u)*sst(.80,1.02,e)*(x*me.u>0?.95:.45);if(me.ch&&abs(x)<.3)y-=me.u*.10;if(sd&&x*sd>-.2)y+=sd*k*(abs(x)>.2?EZ.bantu:EZ.diam*(kk?.6:1));return clamp(y,-1.15,1.15)}
  // ---------- satu tim: saling isi tenaga, saling tolong, dan semangat bersama
  give(k){if(this.team&&this.part!=='dance'&&!this.done)this.tm+=k*EZ.sorak/(this.foes.length)}
  crewUp(dt){const me=this.me,A=this.foes.filter(f=>f!==this.op&&!f.gone&&!(f.fin));let by=null,front=-1e9;for(const f of A){front=max(front,f.s);if(f.ch===me.ch&&abs(f.s-me.s)<30&&(!by||abs(f.s-me.s)<abs(by.s-me.s)))by=f}
    this.cheer=max(0,this.cheer-dt);if(by!==this.mateBy){if(by&&!this.mateBy&&!(this.rt-this.pairT<14)&&this.rt>12){this.pairT=this.rt;this.ev.push({e:'pair',f:by})}this.mateBy=by}
    if(this.part!=='dance'){if(by)this.en=min(1,this.en+.050*dt);const gap=front-me.s;if(gap>16&&!this.done)me.v+=clamp((gap-16)*.035,0,1.75)*dt;this.give(dt*((by?.016:.006)+(this.boost>0&&!(this.cheer>0)?.012:0)));if(this.flipT>1.2&&by){if(!this.helped){this.helped=1;this.aids++;this.ev.push({e:'helped',f:by})}this.flipT=max(1.2,this.flipT-dt*1.4)}else if(!(this.flipT>0))this.helped=0}
    for(const f of A){if(f.flipT>0){if(!f.aid&&f===by){f.aid=1;this.aids++;this.ev.push({e:'aid',f});this.give(.15)}}else if(f.gigit>0){if(!f.ditolong&&f===by){f.ditolong=1;this.aids++;this.ev.push({e:'aid',f});this.give(.15)}}else f.aid=0}
    this.total=this.tm+this.foes.reduce((a,f)=>a+(f===this.op?0:f.tm||0),0);const n=floor(this.total);if(n>this.sk){this.sk=n;if(!this.done){this.cheer=5;this.ev.push({e:'sorak',n});if(this.part!=='dance'){this.boost=max(this.boost,5);this.en=min(1,this.en+.35)}}}}
  // sentak: semua pendayung mengerahkan tenaga beberapa detik
  surge(){if(this.done||this.rt<0||this.part==='dance'||this.charge<1||this.boost>0||this.flipT>0)return false;this.charge=0;this.boost=4.5;this.me.v+=2.4;this.en=max(0,this.en-.15);this.say({e:'boost'});return true}
  bank(){if(this.pend>=1){const p=Math.round(this.pend);this.aura+=p;this.en=min(1,this.en+min(.30,.05+this.danceT*.030));if(this.awak?.orang[2]&&this.danceT>1.5)this.boost=max(this.boost,min(3,this.danceT*.42));this.say({e:'bank',n:p,t:this.danceT})}this.pend=0;this.danceT=0}
  tumble(){this.say({e:'fall',n:Math.round(this.pend)});this.pend=0;this.danceT=0;this.dancing=false;this.fallT=2.4;this.wob=0;this.me.v*=.72;this.falls++;this.break()}
  // terbalik: semua tercebur, lalu perahu dibalikkan bersama-sama
  flip(d){this.say({e:'flip',n:d});if(this.dancing||this.pend){this.pend=0;this.danceT=0;this.dancing=false}this.wob=0;this.flipT=3.4;this.flipD=d;this.me.v*=.30;this.boost=0;this.en=max(.12,this.en-.12);this.flips++;this.break()}
  gust(s,t){const k=(1.0*zoneK(s,'ngarai')+.75*zoneK(s,'rawa')+.35*zoneK(s,'terjun'))*(this.gel?this.gel.angin:1);if(k<.05)return 0;const a=t*.115,i=floor(a),f=a-i,h=noise(i*3.7+.5,17.3)*2-1;return k*sign(h||1)*(.45+.55*abs(h))*sst(.10,.24,f)*(1-sst(.58,.78,f))}
  // gerak satu perahu: laju terhadap air, arus, belok, kelembaman di tikungan, dan dinding
  move(b,x,dt,o={}){x=clamp(x,o.gain?-1.15:-1,o.gain?1.15:1);const k=kappa(b.s,b.ch),slick=BR[b.ch]?.slick,fl=flow(b.s,b.u,b.ch),c=Math.cos(b.psi),sn=Math.sin(b.psi),g=b.v*c+fl;b.fl=fl;b.gs=g;const ds=g*dt/clamp(1-b.u*k,.5,1.6),t=clamp(x,-1.15,1.15)*(o.gain||.33+(b.ch?.05:0))*(o.up||1),p0=b.psi;
    b.psi=damp(b.psi,t,(slick?2.0:3.4)*(o.gain?1.3:1)*(o.up||1),dt)-k*ds*(b.ch?.75:1.5);b.psi=clamp(b.psi,-.85,.85);b.turn=(b.psi-p0)/max(dt,.001)+k*g;b.u+=(b.v*sn+(o.wx||0))*dt;b.s+=ds*rate(b.s,b.ch);return this.wall(b)}
  // dinding sungai, pulau, dan perpindahan ke cabang
  wall(b){const m=1.3+HL*.5*abs(Math.sin(b.psi));
    if(!b.ch){for(let k=1;k<BR.length;k++){const q=BR[k];if(b.s<q.a+8||b.s>q.b-8||b.s>q.a+64&&b.s<q.b-64)continue;const e=halfW(b.s)-abs(b.u);if(e>4.5||b.u*q.u0<0||!(b.s<q.a+64))continue;const p=shift(b.s,b.u,0,k),f=halfW(p.s,k)-abs(p.u);if(f>e+.4){this.hop(b,k,p);return false}}}
    else{const q=BR[b.ch],i=iOf(q,b.s);if(b.s>=q.b-1||i>=q.L-2||b.s<q.a+1){this.hop(b,0,shift(b.s,b.u,b.ch,0));return false}if(i<70||i>q.L-70){const p=shift(b.s,b.u,b.ch,0),e=halfW(b.s,b.ch)-abs(b.u),f=halfW(p.s)-abs(p.u);if(f>e+.6){this.hop(b,0,p);return false}}}
    const lim=halfW(b.s,b.ch)-m;let hit=0;if(abs(b.u)>lim){let ok=false;if(!b.ch){for(let k=1;k<BR.length&&!ok;k++){const q=BR[k];if(b.u*q.u0>0&&(b.s>q.a-2&&b.s<q.a+70||b.s<q.b+4&&b.s>q.b-70)){const p=shift(b.s,b.u,0,k);if(halfW(p.s,k)-abs(p.u)>m)ok=true}}}else{const q=BR[b.ch],i=iOf(q,b.s);if(i<74||i>q.L-74){const p=shift(b.s,b.u,b.ch,0);if(halfW(p.s)-abs(p.u)>m)ok=true}}
      if(!ok){hit=sign(b.u);b.u=hit*lim;if(b.psi*hit>0)b.psi*=.8}}
    if(!b.ch){for(const q of ISL)if(b.s>q.s0-HL&&b.s<q.s1+HL){for(const o of[0,-HL*.8,HL*.8]){const e=islW(q,b.s+o)+m*.8,d=b.u+o*Math.sin(b.psi)-q.u;if(e>0&&abs(d)<e){const sd=d<0?-1:1;b.u+=sd*(e-abs(d))*.5;b.psi=damp(b.psi,sd*.12,6,.016);hit=-sd}}}}
    return hit}
  hop(b,k,p){const h=heading(b.s,b.ch)+b.psi;const was=b.ch;b.ch=k;b.s=p.s;b.u=p.u;b.psi=clamp(wrap(h-heading(b.s,k)),-.85,.85);b.hopT=1;if(b===this.me&&this.part!=='row'){if(k){this.say({e:'cut',n:k});this.give(.12)}else if(p.s>BR[was].b-80)this.say({e:'out',n:was})}}
  inCur(b){return!b.ch&&this.cur.some(c=>b.s+4>c.s0&&b.s-4<c.s1&&abs(b.u-c.u)<c.w)}
  // tempat rintangan saat ini (kayu hanyut bergeser ke kiri dan kanan)
  at(o){return o.k===2?o.u+o.amp*sin(o.w*this.rt+o.ph):o.u}
  live(o){return o.on&&(o.t===undefined||o.t>=(o.k===5?1.35:1.05))}
  pack(){const m=this.me,o=this.op,all=this.pas+this.oke+this.miss;if(this.ikut)return this.awak.pack();return{t:R2(this.rt),s:R2(m.s),u:R2(m.u),v:R2(m.v),p:R2(m.psi),x:R2(this.steer),h:m.ch,g:R2(m.gs),y:R2(m.phi),fp:R2(this.flipT||0),en:R2(this.en),bo:R2(this.boost),k:this.strokes,c:this.combo,bs:this.best,ps:Math.round(100*this.pas/max(1,all)),d:this.dancing?1:0,w:R2(this.wob),dt:R2(this.danceT),pe:Math.round(this.pend),a:Math.round(this.aura),fi:this.done?this.time||-1:0,q:this.log,tm:R2(this.tm),...(this.awak?this.awak.pack():{}),...(this.op&&this.sim?{o:[R2(o.s),R2(o.u),R2(o.v),R2(o.psi),o.fin||0,o.ch,R2(o.gs)],ku:this.kuasa?.pack()||0}:{})}}
  // teman satu perahu: bagian yang dia pegang mengikuti hitungannya
  mate(m,dt){const me=this.me,lag=clamp(this.rt-F(m.t),0,1.2),go=k=>1-Math.exp(-k*dt);
    for(const q of Array.isArray(m.q)?m.q.slice(-8):[]){if(!Array.isArray(q)||!(q[0]>this.heard))continue;this.heard=q[0];const n=F(q[2]);if(q[1]==='jurus'){this.jurus?.mulai(n);this.ev.push({e:'jurus',n});continue}if(q[1]==='tahan'){if(this.jurus)this.jurus.perisai=0;this.ev.push({e:'tahan'});continue}
      if(this.part==='dance'){if(q[1]==='row'){this.ev.push({e:'row',good:clamp(n|0,0,2)});me.om*=n===2?.80:n===1?.9:1.1;if(this.dancing)this.wob=max(0,this.wob+(n===2?-.105:n===1?-.035:.20))}else if(q[1]==='late'){this.ev.push({e:'late'});if(this.dancing)this.wob+=.13}else if(q[1]==='boost')this.ev.push({e:'boost'})}
      else{if(q[1]==='hit'){const o=this.obs[n|0];if(o){this.hits++;me.v*=.50;this.hitT=1.1;this.break();o.on=this.stays(o);this.ev.push({e:'hit',o})}}else if(q[1]==='fall'){me.v*=.72;this.fallT=2.4;this.break();this.ev.push({e:'fall',n})}else if(q[1]==='flip'){me.v*=.30;this.flipT=3.4;this.flipD=n;this.boost=0;this.en=max(.12,this.en-.12);this.break();this.ev.push({e:'flip',n})}else if(q[1]==='bank'){this.give(.05);this.en=min(1,this.en+min(.30,.05+F(q[3])*.030));this.ev.push({e:'bank',n,t:F(q[3])})}else if(this.kuasa&&['ombak','pecah','kecoh','gigit','bebas','celah','elak'].includes(q[1])){if(q[1]==='bebas')this.kuasa.gigit=0;else this.kuasa.akibat(q[1]);if(q[1]==='pecah'||q[1]==='kecoh')this.give(.12);this.ev.push({e:q[1],n})}else if(['near','bump','scrape','fast','whirl','weed','cut','out'].includes(q[1])){this.ev.push({e:q[1],n});if(q[1]==='near'||q[1]==='cut')this.give(q[1]==='cut'?.12:.05)}}}
    if(this.part==='dance'){const s=F(m.s)+F(m.g)*rate(me.s,me.ch)*lag;let e=s-me.s;me.s+=abs(e)>22?e:e*go(4);me.v+=(F(m.v)-me.v)*go(9);this.combo=F(m.c);this.best=F(m.bs);this.pct=F(m.ps);this.en=clamp(F(m.en));this.boost=max(0,F(m.bo)-lag);
      this.tm=max(this.tm,F(m.tm));if(this.op&&!this.team)this.boss(m,dt);
      if(m.fi&&!this.done)this.end(F(m.fi))}
    else{const h=clamp(F(m.h)|0,0,3);if(h!==me.ch){const p=shift(me.s,me.u,me.ch,h);me.ch=h;me.s=p.s;me.u=F(m.u)}const u=F(m.u)+me.v*sin(F(m.p))*lag;me.u+=(u-me.u)*go(8);me.psi+=(F(m.p)-me.psi)*go(8);me.phi+=(F(m.y)-me.phi)*go(12);this.dancing=!!m.d;this.wob=clamp(F(m.w));this.danceT=F(m.dt);this.pend=F(m.pe);this.aura=F(m.a)}}
  // perahu komputer yang dijalankan di perangkat teman
  boss(m,dt){const o=this.op,go=k=>1-Math.exp(-k*dt);if(!m||!Array.isArray(m.o)){o.s+=(o.gs||0)*rate(o.s,o.ch)*dt;return}const lag=clamp(this.rt-F(m.t),0,1.2),[s,u,v,p,f,h,g]=m.o.map(F),e=s+g*lag-(o.s+=g*rate(o.s,o.ch)*dt);o.ch=clamp(h|0,0,3);o.s+=abs(e)>14?e:e*go(5);o.u+=abs(u-o.u)>6?u-o.u:(u-o.u)*go(6);o.v=v;o.gs=g;o.psi=p;if(f)o.fin=f;this.kuasa?.terima(m.ku)}
  // perahu lawan yang dimainkan orang: a dari pendayungnya, b dari penarinya
  foe(f,a,b,dt){const go=k=>1-Math.exp(-k*dt);if(a){const lag=clamp(this.rt-F(a.t),0,1.2),rs=rate(f.s,f.ch),e=clamp(F(a.s),-5,LEN+260)+F(a.g)*rs*lag-(f.s+=this.rt-F(a.t)<1.2?f.gs*rs*dt:0);f.s+=abs(e)>16?e:e*go(6);f.v+=(clamp(F(a.v),0,60)-f.v)*go(9);f.gs+=(clamp(F(a.g),0,70)-f.gs)*go(9);const k=F(a.k);f.row=k>f.k;f.k=max(f.k,k);f.boost=F(a.bo);f.tm=max(f.tm||0,min(F(a.tm),99));if(a.fi)f.fin=F(a.fi)}
    if(b){const lag=clamp(this.rt-F(b.t),0,1.2),h=clamp(F(b.h)|0,0,3),j=h!==f.ch;f.ch=h;const w=halfW(f.s,h);f.psi+=(clamp(F(b.p),-.9,.9)-f.psi)*go(8);const u=clamp(F(b.u)+f.v*sin(F(b.p))*lag,-w,w);f.u+=j?u-f.u:(u-f.u)*go(7);f.phi=(f.phi||0)+(clamp(F(b.y),-1,1)-(f.phi||0))*go(10);f.flipT=F(b.fp);f.flipD=F(b.y)<0?-1:1;f.d=!!b.d;f.w=clamp(F(b.w));f.aura=max(0,F(b.a));f.fell=false;for(const q of Array.isArray(b.q)?b.q:[])if(Array.isArray(q)&&q[0]>(f.h||0)){f.h=q[0];if(q[1]==='fall')f.fell=true;else if(q[1]==='jurus'){if(this.jurus){this.jurus.dari(f,F(q[2]));f.kebal=this.rt+5;this.ev.push({e:'jurusT',f,n:F(q[2])})}}else if(this.kuasa&&['pecah','kecoh','gigit','bebas'].includes(q[1]))this.kuasa.dari(f,q[1])}}}
  end(t){if(this.done)return;if(!this.pasif&&(this.dancing||this.pend))this.bank();this.done=true;this.time=t;this.dancing=false;this.boost=0;this.place=1+this.foes.filter(f=>f.fin>0&&(t<0||f.fin<=t)).length;this.ev.push({e:'finish'})}
  stays(o){return o.k===1||o.k===4||o.k===5||o.k===3||o.k===6}
  // goyang badan perahu: berat, lebar, gelombang, angin, dan belokan. Lewat batasnya, perahu terbalik
  sway(b,dt,x,wx){const T=this.rt,a=rough(b.s,b.ch),W=(o)=>(wave(b.s+o,b.u+.7,T,a)-wave(b.s+o,b.u-.7,T,a))/1.4,sl=a>.02?(W(-6)+W(0)+W(6))/3:0,ez=this.easy,w2=(ez?13:9)*(this.dancing?.80:1),ph=b.phi;
    let q=-w2*sin(ph)-2*(this.boost>0?.24:.30)*3*b.om+sl*5.8*w2*.42+clamp((b.turn||0)*b.v,-26,26)*.116*(1-.7*(b.hopT||0))-wx*1.35-(ez?2.6*b.om:0);if(this.dancing&&!ez)q+=this.wob*this.wob*2.4*sin(T*5.2);b.hopT=max(0,(b.hopT||0)-dt*.9);b.om+=q*dt;b.phi+=b.om*dt;b.tip=damp(b.tip||0,min(1,hypot(b.phi,b.om/3.2)/TIP),9,dt)}
  update(dt,inp){this.rt+=dt;const{me,op,part}=this,go=this.rt>=0;if(this.jurus?.a&&!this.pasif&&!this.done)inp={...pilot(this,false,[],false),dance:false};if(!this.ikut)this.steer=damp(this.steer,inp.x,9,dt);this.grow();if(this.ikut){this.awak.ikuti(dt,inp);return}
    if(this.auto&&!this.done)for(let i=this.ni;i<this.notes.length&&this.notes[i].t<=this.rt;i++)if(!this.notes[i].hit)this.pull(this.notes[i]);
    for(;this.ni<this.notes.length&&this.notes[this.ni].t<this.rt-(this.easy?.21:OKE)-.02;this.ni++){const n=this.notes[this.ni];if(!n.hit&&!this.done&&part!=='dance'){n.hit=2;if(this.jurus?.a){this.ev.push({e:'row',good:1});continue}if(this.easy)this.combo=floor(this.combo*.6);else if(n.b>=2){this.break();this.charge=max(0,this.charge-.05);if(this.dancing)this.wob+=.13;this.say({e:'late'})}}}
    if(!go)return;if(!this.done)this.time=this.rt;const z=zoneAt(me.s);if(z!==this.zone){this.zone=z;if(!this.done)this.ev.push({e:'zone',n:z})}
    this.en=min(1,this.en+dt*(zoneK(me.s,'danau')>.5?.026:.0140));this.boost=max(0,this.boost-dt);if(this.auto)this.sprint(!!inp.go,dt);if(this.team)this.crewUp(dt);if(this.awak)this.awak.pimpin(dt,inp);if(this.jurus)this.jurus.update(dt);const sakti=this.jurus?.kebal>0;this.lambat=max(0,this.lambat-dt);if(this.kuasa)this.kuasa.update(dt);this.flipT=max(0,(this.flipT||0)-dt);this.safe=max(0,this.safe-dt);if(this.flipT>0)this.safe=2;
    // laju: dorongan dayung melawan hambatan air
    const drag=b=>(.10*b.v+.0088*b.v*b.v)*(b.mud||1);const f=this.inCur(me);me.v+=(f?5.0:0)*dt+(this.done?1.2:.35)*dt-drag(me)*(this.kuasa?.seret||1)*(this.awak?this.awak.hambat:1)*dt;if(f&&!this.fast&&!this.done&&part!=='row'&&!(this.rt-this.lf<3)){this.say({e:'fast'});this.lf=this.rt}this.fast=f;
    // angin samping
    const wn=this.gust(me.s,this.rt)*(this.easy?.5:1);this.wind=wn;let wx=wn*2.6;if(abs(wn)>.45&&!(this.rt-this.gw<14)){this.gw=this.rt;this.ev.push({e:'gust',n:sign(wn)})}
    this.jatuh(me,dt);if(part!=='row')this.near(me,dt);wx+=me.wx||0;
    if(part!=='dance'||true){const st0=this.flipT>0?0:this.fallT>1.6?this.steer*.4:this.steer,ez=this.easy&&part!=='row',st=ez&&!(this.flipT>0)?this.assist(st0):st0,sc=this.move(me,st,dt,{wx,gain:this.easy?.40:0,up:this.up.k});if(part!=='row'){if(sc&&!sakti){me.v-=me.v*.75*dt;this.wob+=.35*dt;me.om-=sc*1.5*dt;if(!this.scr)this.say({e:'scrape'})}}else if(sc&&!sakti)me.v-=me.v*.75*dt;this.scr=sc}
    // terjunan: masuk lurus, atau perahu miring
    for(let i=0;i<DROP.length;i++)if(!me.ch&&this.drop<=i&&me.s>DROP[i][0]+3){this.drop=i+1;if(me.s>DROP[i][0]+40)continue;this.ev.push({e:'drop',n:i});if(part!=='row'&&!sakti&&abs(me.psi)>.16)me.om+=sign(me.psi)*min(2.2,abs(me.psi)*7)}
    if(part!=='row'){this.sway(me,dt,this.steer,wn);if(this.safe>0){me.phi=clamp(me.phi,-.5,.5);if(this.flipT>0){me.phi=damp(me.phi,0,4,dt);me.om=0}}else if(sakti){me.phi=clamp(me.phi,-.4,.4);if(this.jurus.terbang){me.phi=damp(me.phi,0,5,dt);me.om*=1-4*dt}}else if(abs(me.phi)>(this.easy?.66:TIP)&&!this.done)this.flip(sign(me.phi))}
    // lawan komputer
    if(op&&this.sim){const br=this.rival.cut.find(k=>op.s>BR[k].a-60&&op.s<BR[k].a+44)||0;let tu;if(op.ch){tu=0;for(const o of this.obs)if(o.ch===op.ch&&o.on&&o.s>op.s-HL&&o.s<op.s+34&&abs(o.u)<o.r+3.2)tu=o.u>0?-1.9:1.9}else if(br)tu=mouth(br,op.s+18);else{tu=this.lane(op.s+26)+.9*sin(op.s/60);const c=this.cur.find(c=>c.s1>op.s+15&&c.s0<op.s+30&&abs(c.u-tu)<4);if(c)tu=c.u}
      if(!op.ch&&!me.ch&&abs(op.s-me.s)<HL*2+3&&abs(tu-me.u)<2.8)tu=me.u+(op.u>me.u?3.2:-3.2);op.tu=damp(op.tu??tu,tu,br&&!op.ch?9:5,dt);
      const hum=this.team?this.foes.filter(f=>f!==op&&!f.gone):[],g=max(me.s,...hum.map(f=>f.s))-op.s;if(!op.ch)for(const f of hum)if(!f.ch&&abs(op.s-f.s)<HL*2+3&&abs(op.tu-f.u)<2.8)op.tu=damp(op.tu,f.u+(op.u>f.u?3.2:-3.2),7,dt);const lv=this.lv,base=this.auto||this.team?(this.gel?this.gel.laju:(this.team?EZ.bos[lv]+.15*(hum.length-1):EZ.lawan[lv]+(this.awak?TAMBAH*(this.awak.n-1):0))+EZ.ulang*this.put)+(g<0?max(-.9,g*.04)+clamp((g+80)*.02,-2.5,0):min(1.8+.3*lv,g*.05)):this.rival.v+(this.gel?0:.8*this.put)+clamp(g*.055,-2.0,5.4+.6*lv),want=(base+clamp((g-110)*.032,0,5.4))*sst(-.5,4.5,this.rt)-(this.lambat>0?4.5:0)+.6*sin(this.rt*.8);op.v=damp(op.v,op.done?6:want,1.1,dt);op.psi0=op.psi;this.move(op,clamp((op.tu-op.u)*.30+kappa(op.s+4,op.ch)*op.gs*1.3,-1,1),dt);op.phi=damp(op.phi,clamp((op.turn||0)*op.v*.012,-.2,.2)+.05*sin(this.rt*2.2+1)*rough(op.s,op.ch)*2,4,dt)}
    for(const f of this.foes)if(f.hantu){const o=f.jejak.di(this.rt),q=f.psi;f.turn=(o.psi-q)/max(dt,.001);f.s=o.s;f.u=o.u;f.psi=o.psi;f.ch=o.ch;f.v=f.gs=o.gs;f.phi=damp(f.phi,clamp(f.turn*o.gs*.012,-.2,.2),4,dt);f.boost=o.ngebut?1:0;if(o.balik&&!(f.flipT>0))f.flipT=3.4;f.flipT=max(0,(f.flipT||0)-dt);if(!f.fin&&this.rt>=f.jejak.waktu)f.fin=f.jejak.waktu}
    // dua perahu bersenggolan
    for(const f of this.foes)if(!f.hantu&&!this.jurus?.terbang&&f.ch===me.ch&&abs(me.s-f.s)<HL*1.9&&abs(me.u-f.u)<1.75){const d=(me.u<f.u?-1:1),p=(1.75-abs(me.u-f.u))*.5;if(part!=='row')me.u+=d*p;if(f===op&&this.sim)f.u-=d*p;if(part!=='row'&&!(this.team&&f!==op)&&(!this.bump||this.rt-this.bump>1)){this.say({e:'bump',f});me.om+=d*.9;this.wob+=this.dancing?.22:0}this.bump=this.rt}
    this.dance(dt,inp);
    if(!this.done&&part!=='dance'&&me.s+HL>=this.to)this.end(this.rt);
    if(op&&this.sim)if(!op.fin&&op.s+HL>=this.to)op.fin=this.rt;if(op&&op.s>this.to+40)op.done=1}
  // pohon tumbang, batu jatuh, dan papan jembatan mulai bergerak saat perahu mendekat
  jatuh(me,dt){for(const o of this.obs){if(o.s<me.s-40)continue;if(o.s>me.s+130)break;if(o.t===undefined||o.ch!==me.ch)continue;const ds=o.s-me.s;if(o.t<0){if(ds<o.near*clamp(me.gs/20,.55,1.6)&&ds>0){o.t=0;this.ev.push({e:'crack',o})}}else{const a=o.t;o.t+=dt;const h=o.k===5?1.35:1.05;if(a<h&&o.t>=h)this.ev.push({e:'land',o})}}}
  // semua rintangan di sekitar perahuku
  near(me,dt){this.hitT=max(0,this.hitT-dt);const sn=Math.sin(me.psi),cs=Math.cos(me.psi);me.wx=0;me.mud=1;this.suck=0;const sakti=this.jurus?.kebal>0;
    for(const o of this.obs){if(o.s<me.s-40)continue;if(o.s>me.s+130)break;const ds=o.s-me.s;
      if(!o.on||o.ch!==me.ch||sakti&&(o.k===3||o.k===6))continue;const u=this.at(o),du=u-me.u;
      if(o.k===3){let k=0;for(const e of[-6,0,6]){const l=hypot(ds-e*cs,du-e*sn),q=clamp(1-l/(o.r*1.25));k+=q/3;if(q>0){me.wx+=(du-e*sn)/max(l,1)*q*2.6+o.rot*sign(ds-e||1)*q*1.2;me.om+=(o.rot*sin(this.rt*3)*2.6+sign(du||1)*1.1)*q*q*dt}}if(k>0){me.mud=1+k*1.6;this.suck=max(this.suck,k);const core=hypot(ds,du)<o.r*.34;if(core&&!o.cd&&!this.done){o.cd=1;me.v*=.62;me.om+=o.rot*1.7;this.break();this.say({e:'whirl'})}}continue}
      const al=ds*cs+du*sn,la=-ds*sn+du*cs;
      if(o.k===6){if(abs(al)<HL&&abs(la)<o.r*.9){me.mud=max(me.mud,1.75);if(!o.cd){o.cd=1;this.say({e:'weed'})}}continue}
      if(!this.live(o))continue;
      let hit;if(o.k===5){const L=o.len/2,a=abs(du)<L+.5;hit=abs(ds)<HL*cs+1.4&&a}else hit=abs(al)<HL+.4&&abs(la)<o.r*.82+.62;
      if(hit&&(sakti||this.done))continue;if(hit&&this.hitT<=0&&!(this.flipT>0)&&this.jurus?.perisai>0){this.jurus.perisai=0;this.hitT=.8;o.on=false;o.hancur=1;o.passed=1;this.say({e:'tahan',o});continue}
      if(hit&&this.hitT<=0&&!this.done&&!(this.flipT>0)&&!(o.k===5&&o.cd)){o.cd=1;this.hitT=1.1;this.hits++;me.v*=(this.easy?.54:.50)+this.up.l;if(this.auto){this.en=max(0,this.en-.12+.3*this.up.l);this.boost=0;this.tired=true}this.break();if(this.dancing)this.wob+=.6;o.on=this.stays(o);const sd=la>0?-1:1;if(o.k===5)me.u-=o.sd*(abs(du)<o.len/2-1?0:.8);else if(o.on)me.u+=sd*1.5;me.om+=sd*(o.k===1||o.k===4?1.75:1.15)*clamp(me.gs/20,.5,1.3)*(this.easy?.6:1);this.say({e:'hit',o})}
      else if(o.s<me.s-HL&&!o.passed){o.passed=1;const e=o.k===5?abs(du)-o.len/2:abs(du)-o.r;if(e<2.4&&this.hitT<=0&&!this.done&&!sakti){this.say({e:'near'});this.aura+=50;this.charge=min(1,this.charge+.06);this.give(.05);if(this.auto)this.en=min(1,this.en+.08)}}}}
  // joget: makin lama makin mahal, makin lama makin oleng
  dance(dt,inp){this.fallT=max(0,this.fallT-dt);if(this.part==='row')return;const was=this.dancing,me=this.me,man=!!this.awak?.orang[2];if(this.easy){if(this.wob>.80)this.rest=true;else if(this.wob<.05)this.rest=false}const go=man?this.awak.joget:this.auto?!this.rest&&this.rt>4&&this.hitT<=0&&(me.tip||0)<.55&&rough(me.s+15,me.ch)<.4&&abs(this.warn)<.75:!!inp.dance&&!(this.easy&&this.rest);this.dancing=go&&!this.jurus?.a&&this.fallT<=0&&!(this.flipT>0)&&!this.done&&this.rt>1;
    if(this.dancing){this.danceT+=dt;const risk=1+1.1*rough(me.s,me.ch)+.5*abs(this.wind);this.pend+=dt*(60+34*this.danceT)*(.5+me.v/20)*(1+min(this.auto&&!this.awak?.orang[1]?20:this.combo,40)/40)*risk;this.wob+=dt*(.10+.030*this.danceT+.30*abs(this.steer)+.55*max(0,me.tip-.35))}else{if(was&&!(this.flipT>0))this.bank();this.wob=max(0,this.wob-dt*.55)}
    if(this.dancing&&this.awak)this.awak.jasa.joget=max(this.awak.jasa.joget,this.danceT);if(this.wob>=1&&this.dancing&&(!this.easy||man))this.tumble();this.wob=clamp(this.wob)}
}
const sqrtg=x=>Math.sqrt(x),isleNear=s=>ISL.some(q=>s+90>q.s0&&s<q.s1+20);
// pengemudi otomatis, untuk layar pembuka dan pengujian. cuts: cabang yang diambil
const mouth=(k,s)=>{const q=shift(max(s,BR[k].a+1),0,k,0);return q.u};
// pelatih tantangan harian: pengemudi otomatis menjalani sungai hari itu beberapa kali dengan gaya berbeda, dan yang tercepat dipakai.
// Waktunya jadi patokan medali, geraknya jadi bayangan pertama. Dikerjakan sepotong-sepotong lewat jeda() supaya layar tidak macet
const GAYA=[[0,[]],[.07,[]],[-.07,[]],[0,[1,2,3]]];
export async function latih(gel,easy,Rekam,jeda){let b=null;for(const[x,cuts]of GAYA){const k=new Rekam(gel.dari),t=await sekali(gel,easy,k,x,cuts,jeda);if(!b||t<b.waktu)b={waktu:t,jejak:k.L}}return b}
async function sekali(gel,easy,rekam,geser,cuts,jeda){const r=new Race(0,0,{gel,easy});let n=0;while(!r.done&&r.rt<400){if(r.jurus?.siap)r.jurus.lepas();const a=pilot(r,true,cuts,true);a.x=clamp(a.x+geser,-1,1);if(!easy){const q=r.notes.find(q=>!q.hit&&q.t>=r.rt-.01&&q.t<r.rt+1/60-.01);if(q&&n%19!==7)r.tap(q.t+.05*sin(n*1.7))}r.update(1/60,a);r.ev.length=0;rekam.catat(r.rt,r.me,r.boost>0,r.flipT>0,r.done);if(++n%240===0)await jeda?.()}return r.time}
export const pilot=(r,dance=true,cuts=[],boost=true)=>{const b=r.me;let tu;const br=cuts.find(k=>b.s>BR[k].a-60&&b.s<BR[k].a+44);if(b.ch){tu=0;for(const o of r.obs)if(o.ch===b.ch&&o.on&&o.s>b.s-HL&&o.s<b.s+36&&abs(o.u)<o.r+3.2)tu=o.u>0?-2:2}else tu=br?mouth(br,b.s+18):r.lane(b.s+12+b.gs*.55);
  if(!b.ch&&!br)for(const f of r.foes)if(!f.hantu&&f.ch===0&&f.s>b.s&&f.s-b.s<34&&abs(f.u-tu)<2.6)tu=f.u+(tu>f.u?3:-3);
  {const q=r.kuasa?.tuju();if(q)tu=q[0]}
  const go=boost&&(r.run?r.en>.04:r.en>.6)&&rough(b.s+20)<.75;if(boost&&!r.auto&&r.charge>=1&&r.en>.45&&rough(b.s+20)<.5)r.surge();return{go,x:clamp((tu-b.u)*.24+(r.easy?0:kappa(b.s+5,b.ch)*b.gs*(b.ch?.66:1.32))-b.phi*.2,-1,1),dance:dance&&r.wob<.7&&(r.dancing||r.wob<.05)&&r.rt>4&&b.tip<.55&&rough(b.s+15,b.ch)<.4}};
