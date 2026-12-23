// Satu perahu, empat peran: Tukang Onjai (belok dan ngebut), Anak Pacu (mendayung), Tukang Tari, dan Timbo Ruang (menimba dan memukul irama).
// Satu perangkat memegang perahu dan menghitung semuanya; perangkat lain hanya mengirim apa yang dilakukan orangnya dan mengikuti hasilnya.
// Peran yang tidak ada orangnya dijalankan otomatis, jadi dua orang pun sudah bisa main. Hanya aturan, tanpa gambar.
import {DROP,rough,rate,zoneAt,zoneK,shift,clamp,abs,max,min,floor,sign,sin} from './river.js';
import {beatTime,EZ} from './game.js';
export const PERAN=['mudi','dayung','tari','timbo'],MUDI=0,DAYUNG=1,TARI=2,TIMBO=3;
export const JENDELA=.45,LAMA_ABA=3.4; // aba-aba serempak: boleh meleset sekian detik, dan kelihatan sekian detik sebelumnya
const ABA0=44,ABAJ=52,PASNYA=.115,OKENYA=.21,F=x=>Number.isFinite(x)?x:0,R2=x=>Math.round(x*100)/100;
// air yang masuk perahu menurut kejadiannya, dan yang keluar sekali timba
const MASUK={hit:.16,ombak:.34,whirl:.12,flip:.42,gigit:.12},TIMBA=.075;
// tambahan laju lawan untuk tiap orang setelah yang pertama
export const TAMBAH=.42;
export class Awak{
  // aku: nomor peranku. orang: peran mana yang ada orangnya. pegang: perangkat ini yang memegang perahu
  constructor(r,{aku=0,orang=[true],pegang=true}={}){Object.assign(this,{r,aku,orang:[0,1,2,3].map(i=>!!orang[i]),pegang,air:0,joget:false,k:0,hadir:new Set(),sudah:-1,dengarN:[0,0,0,0],timbaT:-9,nTimba:0,nGendang:0,dr:0,boost0:-9,jasa:{pas:0,ketuk:0,timba:0,joget:0,serempak:0}})}
  get n(){return max(1,this.orang.filter(Boolean).length)}
  // ---------- aba-aba serempak: semua menekan tombol utamanya pada hitungan yang sama. Waktunya dari irama, jadi sama di semua perangkat
  waktu(k){return beatTime(ABA0+k*ABAJ)}
  // siapa yang melepas jurus: penarinya. Kalau tidak ada penari, jurumudinya, lalu siapa pun yang ada
  get pelepas(){const o=this.orang;return o[TARI]?TARI:o[MUDI]?MUDI:max(0,o.indexOf(true))}
  // aba-aba yang sedang berjalan: {k, sisa detik}, atau null
  aba(){const r=this.r;if(r.done||r.rt<0||this.n<2||r.me.s>r.to-190)return null;const t=this.waktu(this.k)-r.rt;return t<LAMA_ABA&&t>-JENDELA?{k:this.k,t,sudah:this.sudah===this.k}:null}
  // ---------- tombol utama ditekan. t: waktu balapan saat jempol turun
  tekan(t){const r=this.r;if(r.done||t<0)return;const a=this.aba();if(a&&!a.sudah&&abs(this.waktu(a.k)-t)<JENDELA){this.sudah=a.k;this.jasa.serempak++;this.pegang?this.hadir.add(this.aku):this.kirim('ser',a.k);r.ev.push({e:'ikutaba'})}
    if(this.aku===DAYUNG)this.kayuh(t);else if(this.aku===TIMBO)this.air>.05?this.menimba(t):this.pukul(t)}
  kirim(e,n,g=0){const r=this.r;r.log.push([++r.seq,e,n,R2(g)]);if(r.log.length>10)r.log.shift()}
  // nada terdekat dengan ketukan: [mutu 0..2, panjang kayuhannya]
  dekat(t){const r=this.r;let n=null,d=9;for(let i=max(0,r.ni-3);i<r.ni+5&&i<r.notes.length;i++){const q=r.notes[i],e=abs(t-q.t);if(!q.ku&&e<d){d=e;n=q}}if(!n||d>=OKENYA)return[0,1];n.ku=1;return[d<PASNYA?2:1,clamp(Math.pow(n.g,.82),.56,1.8)]}
  kayuh(t){const r=this.r,[q,g]=this.dekat(t);this.jasa.ketuk++;r.strokes++;if(q){r.combo++;r.best=max(r.best,r.combo);if(q===2){this.jasa.pas++;r.pas++}else r.oke++;this.pegang?this.dorong(q,g):this.kirim('kay',q,g)}else{r.miss++;r.combo=floor(r.combo*.6)}r.ev.push({e:'row',good:q,aku:1})}
  pukul(t){const[q,g]=this.dekat(t);this.jasa.ketuk++;if(q===2)this.jasa.pas++;if(q)this.pegang?this.irama(q,g):this.kirim('gen',q,g);this.r.ev.push({e:'gendang',good:q,aku:1})}
  menimba(t){if(t-this.timbaT<.11)return;this.timbaT=t;this.jasa.timba++;if(this.pegang)this.buang();else{this.air=max(0,this.air-TIMBA);this.kirim('tim',1)}this.r.ev.push({e:'timba',aku:1})}
  // ---------- akibatnya, dihitung di perangkat pemegang perahu
  // kayuhan pemain menambah dorongan di atas kayuhan kru yang selalu jalan
  dorong(q,g){const r=this.r,me=r.me;if(r.done||r.rt<0)return;if(r.flipT>1.3){r.flipT=max(1.3,r.flipT-(q===2?.20:.09));return}if(r.kuasa?.gigit>0)r.kuasa.gigit=max(.01,r.kuasa.gigit-.09*q);if(!(r.flipT>0))me.v+=EZ.dorong*r.up.d*g*(q===2?.29:.17)*(1+.35*min(r.combo,40)/40)*(r.boost>0?EZ.ngebut:1);me.om*=q===2?.82:.92;if(r.dancing)r.wob=max(0,r.wob-(q===2?.055:.02))}
  irama(q,g){const r=this.r;this.nGendang++;if(!r.done)r.en=min(1,r.en+.011*q*g);if(r.dancing)r.wob=max(0,r.wob-.012*q)}
  buang(){this.nTimba++;this.air=max(0,this.air-TIMBA)}
  // tarikan kru otomatis: sedikit lebih lemah kalau ada pendayung sungguhan, karena ketukannya yang menambah
  get tarik(){return this.orang[DAYUNG]?.88:1}
  get hambat(){return 1+.5*this.air}
  catat(e){const k=MASUK[e];if(k)this.air=clamp(this.air+k)}
  pimpin(dt,inp){const r=this.r,me=r.me;if(this.aku===TARI)this.joget=!!inp.dance;if(r.drop!==this.dr){if(r.drop>this.dr&&r.drop<4)this.air=clamp(this.air+.22);this.dr=r.drop}
    if(!r.done){const ada=this.orang[TIMBO];this.air=clamp(this.air+((.010+.055*rough(me.s,me.ch)*clamp(me.gs/20,0,1.3)+.010*zoneK(me.s,'rawa'))*(ada?2.2:1)-(ada?0:.075*min(1,this.air*6)))*dt)}
    this.nilaiAba()}
  nilaiAba(){const r=this.r,t=this.waktu(this.k);if(r.rt<=t+.8)return;const n=[...this.hadir].filter(i=>this.orang[i]).length,N=this.n;this.k++;this.hadir.clear();if(r.done||N<2||!n||r.flipT>0||r.me.s>r.to-190)return;
    if(n>=N){r.boost=max(r.boost,3);r.en=min(1,r.en+.35);r.me.v+=1.6;r.tired=false}else r.boost=max(r.boost,1.1*n/N);r.say({e:'kompak',n:n*10+N})}
  // apa yang dilakukan orang di peran ke-i, dari siarannya
  dengar(i,m){if(!m)return;const r=this.r;if(i===TARI)this.joget=!!m.d;if(i===DAYUNG){r.combo=clamp(F(m.c)|0,0,999);r.best=max(r.best,r.combo)}
    for(const q of Array.isArray(m.q)?m.q.slice(-10):[]){if(!Array.isArray(q)||!(q[0]>this.dengarN[i]))continue;this.dengarN[i]=q[0];const k=clamp(F(q[2])|0,0,1e6),g=clamp(F(q[3]),.4,2);
      if(q[1]==='ser'){if(k===this.k)this.hadir.add(i)}else if(q[1]==='jur'){const J=r.jurus;if(J&&!J.a&&i===this.pelepas&&J.isi>.85&&!r.done){r.say({e:'jurus',n:k});J.mulai(k)}}else if(i===DAYUNG&&q[1]==='kay')this.dorong(min(2,k),g);else if(i===TIMBO&&q[1]==='gen')this.irama(min(2,k),g);else if(i===TIMBO&&q[1]==='tim'){this.buang();r.ev.push({e:'timba'})}}}
  // ---------- perangkat yang ikut: perahu bergerak menurut kabar terakhir, irama dan kejadian sungai dihitung sendiri
  ikuti(dt,inp){const r=this.r,me=r.me;for(;r.ni<r.notes.length&&r.notes[r.ni].t<=r.rt-(this.aku===DAYUNG?OKENYA:0);r.ni++){const n=r.notes[r.ni];if(r.done||n.t<0)continue;if(this.aku!==DAYUNG)r.ev.push({e:'row',good:r.boost>0?2:1});else if(!n.ku){if(!r.jurus?.a)r.combo=floor(r.combo*.6);r.ev.push({e:'kayuh'})}}
    if(r.rt<0)return;if(!r.done)r.time=r.rt;const z=zoneAt(me.s);if(z!==r.zone){r.zone=z;if(!r.done)r.ev.push({e:'zone',n:z})}
    const w=r.gust(me.s,r.rt)*.5;r.wind=w;if(abs(w)>.45&&!(r.rt-r.gw<14)){r.gw=r.rt;r.ev.push({e:'gust',n:sign(w)})}
    r.boost=max(0,r.boost-dt);r.flipT=max(0,(r.flipT||0)-dt);r.fallT=max(0,r.fallT-dt);r.hitT=max(0,r.hitT-dt);r.lambat=max(0,r.lambat-dt);if(r.kuasa)r.kuasa.update(dt);if(r.jurus)r.jurus.update(dt);
    const p=me.psi;me.s+=me.gs*rate(me.s,me.ch)*dt;me.u+=me.v*sin(me.psi)*dt;r.jatuh(me,dt);r.fast=r.inCur(me);
    for(let i=0;i<DROP.length;i++)if(!me.ch&&r.drop<=i&&me.s>DROP[i][0]+3){r.drop=i+1;if(me.s<DROP[i][0]+40)r.ev.push({e:'drop',n:i})}
    if(this.k<999&&r.rt>this.waktu(this.k)+.8)this.k++;
    if(this.aku===TARI){this.joget=!!inp.dance;r.dancing=this.joget&&!(r.fallT>0)&&!(r.flipT>0)&&!r.done&&r.rt>1;if(r.dancing)this.jasa.joget=max(this.jasa.joget,r.danceT)}return p}
  tiru(m,dt){const r=this.r,me=r.me,lag=clamp(r.rt-F(m.t),0,1.2),go=k=>1-Math.exp(-k*dt);
    for(const q of Array.isArray(m.q)?m.q.slice(-10):[]){if(!Array.isArray(q)||!(q[0]>r.heard))continue;r.heard=q[0];const n=F(q[2]),e=q[1];
      if(e==='hit'){const o=r.obs[n|0];if(o){r.hits++;r.hitT=1.1;o.on=r.stays(o);r.ev.push({e,o})}}
      else if(e==='fall'){r.fallT=2.4;r.ev.push({e,n})}else if(e==='flip'){r.flipT=3.4;r.flipD=n;r.ev.push({e,n})}
      else if(r.kuasa&&['ombak','pecah','kecoh','gigit','bebas','celah','elak'].includes(e)){if(e==='bebas')r.kuasa.gigit=0;else r.kuasa.akibat(e);r.ev.push({e,n})}
      else if(e==='jurus'){r.jurus?.mulai(n);r.ev.push({e,n})}else if(e==='tahan'){if(r.jurus)r.jurus.perisai=0;r.ev.push({e})}
      else if(['near','scrape','fast','whirl','weed','cut','out','kompak'].includes(e))r.ev.push({e,n});else if(e==='bank')r.ev.push({e,n,t:F(q[3])});else if(e==='bump'&&r.op)r.ev.push({e,f:r.op})}
    const h=clamp(F(m.h)|0,0,3);if(h!==me.ch){const p=shift(me.s,me.u,me.ch,h);me.ch=h;me.s=p.s;me.u=F(m.u)}
    const e=F(m.s)+F(m.g)*rate(me.s,me.ch)*lag-me.s,u=F(m.u)+F(m.v)*sin(F(m.p))*lag;me.s+=abs(e)>22?e:e*go(4);me.u+=abs(u-me.u)>7?u-me.u:(u-me.u)*go(8);me.v+=(F(m.v)-me.v)*go(8);me.gs+=(F(m.g)-me.gs)*go(8);me.psi+=(F(m.p)-me.psi)*go(8);me.phi+=(F(m.y)-me.phi)*go(12);me.tip=min(1,abs(me.phi)/.5);r.steer+=(clamp(F(m.x),-1,1)-r.steer)*go(8);
    r.en=clamp(F(m.en));const b=max(Array.isArray(m.aw)&&m.aw[3]?.16:0,F(m.bo)-lag);if(b>0&&!(r.rt-this.boost0<.4))r.ev.push({e:'go'});if(b>0)this.boost0=r.rt;r.boost=b;if(F(m.fp)>0&&!(r.flipT>0))r.flipT=F(m.fp);
    r.wob=clamp(F(m.w));r.danceT=F(m.dt);r.pend=F(m.pe);r.aura=F(m.a);if(this.aku!==TARI)r.dancing=!!m.d;if(this.aku!==DAYUNG){r.combo=F(m.c);r.best=F(m.bs)}
    const[a,t,g]=Array.isArray(m.aw)?m.aw.map(F):[0,0,0];if(this.aku!==TIMBO||abs(a-this.air)>.2)this.air=clamp(a);else this.air+=(clamp(a)-this.air)*go(2.5);if(t>this.nTimba&&this.aku!==TIMBO)r.ev.push({e:'timba'});this.nTimba=t;this.nGendang=g;if(r.jurus&&!r.jurus.a&&Array.isArray(m.aw))r.jurus.isi=clamp(F(m.aw[4]));
    if(r.op)r.boss(m,dt);if(m.fi&&!r.done)r.end(F(m.fi))}
  // pemegang perahu keluar: perangkat ini meneruskan dari keadaan terakhir
  ambil(q){this.pegang=true;this.dengarN=q;this.hadir.clear();const r=this.r;r.me.om=0;r.sim=true;if(r.kuasa){r.kuasa.next=max(r.kuasa.next,r.rt+6)}this.dr=r.drop}
  lepas(n){this.pegang=false;this.r.sim=false;this.r.heard=n}
  pack(){const r=this.r;return this.pegang?{aw:[R2(this.air),this.nTimba,this.nGendang,r.run?1:0,R2(r.jurus?.isi||0)]}:{t:R2(r.rt),pr:this.aku,q:r.log,d:this.joget?1:0,c:r.combo,s:R2(r.me.s)}}
  // angka untuk layar akhir, sesuai peranku: [judul, nilai, catatan]
  andil(){const j=this.jasa,r=this.r;return[['Tabrakan',r.hits+'',r.hits?'':'Bersih!'],['Dayung pas',Math.round(100*j.pas/max(1,j.ketuk))+'%',r.best],['Joget terlama',j.joget,''],['Timba',j.timba+'','']][this.aku]}
}
