// Kemampuan bos: Ombak Naga, Harimau Menghadang, Rahang Buayo. Hanya aturan, gambarnya di roh.js.
// Perangkat yang menjalankan bos memilih kapan dan di mana, lalu menyiarkannya. Tiap perahu menghitung sendiri akibatnya untuk dirinya,
// dan mengabarkan kejadian yang memengaruhi teman: ombak dipecah, harimau terkecoh, atau perahunya tergigit.
import {DROP,BR,ISL,halfW,clamp,damp,abs,max,min,sign} from './river.js';
const HL=9.6,R2=x=>Math.round(x*100)/100,N=x=>Number.isFinite(x)?x:0;
export const KUASA={
  ombak:{n:'Ombak Naga',d:'Lewati celahnya, atau ngebut untuk memecahnya',tim:'Satu orang ngebut memecah ombak, yang lain ikut di belakangnya',lama:9},
  terkam:{n:'Harimau Menghadang',d:'Belok tajam ke satu sisi sampai dia terkecoh',tim:'Yang dihadang memancing ke satu sisi, temannya lewat di sisi lain',lama:8.5},
  rahang:{n:'Rahang Buayo',d:'Keluar dari lingkaran sebelum mulutnya menutup',tim:'Keluar dari lingkaran. Yang tergigit, dekati untuk menolong',lama:3.4}};
export const CELAH=4.8,HADANG=3.0,GIGIT=3.1,KATUP=2.0; // setengah lebar celah ombak, badan harimau, dan mulut buaya; detik sampai mulutnya menutup
export class Kuasa{
  constructor(r,j){Object.assign(this,{r,j,n:0,a:null,next:r.gel?9:15,seret:1,gigit:0})}
  // perahu pemain yang masih balapan, termasuk perahu ini
  tim(){const r=this.r;return[...(r.done?[]:[r.me]),...r.foes.filter(f=>f!==r.op&&!f.gone&&!(f.fin>0))]}
  // sungainya cukup lapang untuk kemampuan ini: bukan di terjunan, pulau, atau mulut cabang
  lapang(s){const r=this.r;return s<r.to-60&&s>r.from+90&&!DROP.some(([d])=>s>d-70&&s<d+45)&&!ISL.some(q=>s>q.s0-40&&s<q.s1+25)&&!BR.some(b=>b&&(s>b.a-30&&s<b.a+84||s>b.b-84&&s<b.b+25))}
  kosong(s,u){return abs(u)<halfW(s)-4.6&&!this.r.obs.some(o=>!o.ch&&o.on&&abs(o.s-s)<13&&abs(this.r.at(o)-u)<(o.k===5?o.len/2:o.r)+3)}
  coba(){const r=this.r,L=this.tim(),j=this.j;if(!L.length)return;const q=L.reduce((a,b)=>b.s>a.s?b:a),g=max(9,q.gs||q.v);let u=0;const s=q.s+30+g*2.9;
    const muat=j==='ombak'?this.lapang(s):[45,115,185].every(d=>this.lapang(q.s+(j==='rahang'?45:d)));if(q.ch||r.op.ch||q.flipT>0||(q===r.me&&r.flipT>0)||abs(r.op.s-q.s)>190||!muat){this.next=r.rt+1;return}
    if(j==='ombak'){const w=halfW(s),L=[-.62,-.3,.05,.34,.66].map(k=>k*w).filter(x=>abs(x-q.u)>5&&abs(x-q.u)<13&&this.kosong(s-4,x));u=L.length?L[(this.n*3+floor(s))%L.length]:r.lane(s)}
    this.mulai([this.n+1,R2(r.rt),R2(s),R2(u),r.nomor(q)])}
  mulai([n,t0,s,u,tg]){const r=this.r;this.n=n;const a=this.a={n,t0,s,u,tg,t:0,w:s,T:KUASA[this.j].lama};if(this.j==='terkam'){const b=r.perahu(tg);a.hu=b?b.u:0;a.hs=b?b.s+17:s;a.lolos=0}if(this.j==='rahang')a.L=this.tim().filter(b=>!b.ch&&abs(b.s-r.op.s)<200).map(b=>({b,u:b.u,s:b.s}));r.ev.push({e:'kuasa',j:this.j})}
  pack(){const a=this.a;return a?[a.n,a.t0,a.s,a.u,a.tg]:0}
  terima(p){if(!Array.isArray(p)||p.length!==5||!p.every(Number.isFinite)||!(p[0]>this.n)||abs(this.r.rt-p[1])>3||abs(p[3])>60)return;this.mulai(p)}
  update(dt){const r=this.r;this.seret=1;if(this.gigit>0)this.tahan(dt);for(const f of r.foes)if(f.gigit>0)f.gigit-=dt;
    if(!this.a){if(r.sim&&r.op&&!r.op.fin&&r.rt>this.next)this.coba();if(!this.a)return}
    const a=this.a;a.t=r.rt-a.t0;if(a.t<0)return;this[this.j](a,dt);if(a.t>a.T){this.a=null;this.next=r.rt+(r.gel?9:15)+(this.n*7%5)}}
  // ---------- ombak: satu dinding air selebar sungai dengan satu celah tenang. Kalau ada yang memecahnya, yang di belakang bebas lewat
  ombak(a){const r=this.r,m=r.me;a.w=a.s-3*max(0,a.t-1.1);if(a.sudah||r.done||r.pasif||a.t<.5||m.s+HL-1<a.w)return;a.sudah=1;if(m.ch||a.pecah||r.flipT>0||m.s>a.w+4)return;
    if(abs(m.u-a.u)<CELAH&&!r.jurus?.a){r.aura+=80;r.say({e:'celah'});r.en=min(1,r.en+.10)}else if(r.boost>0||r.jurus?.kebal>0)this.kabar('pecah');else this.kabar('ombak')}
  // ---------- harimau: berlari tepat di depan perahu terdepan dan mengikuti geraknya, tapi selalu telat sedikit
  terkam(a,dt){const r=this.r,m=r.me,b=r.perahu(a.tg);if(!b||b.gone||b.fin>0||(b===m&&r.done)){a.T=min(a.T,a.t+.6);return}if(a.kecoh)return;a.hs=b.s+17;a.hu=damp(a.hu,b.u,1.15,dt);const w=halfW(a.hs)-2;a.hu=clamp(a.hu,-w,w);if(a.t<1.1||r.done)return;
    if(b===m){if(r.flipT>0)return;const e=abs(m.u-a.hu)<HADANG&&!m.ch&&!(r.jurus?.kebal>0);if(e)this.seret=1.8;a.lolos=e?max(0,a.lolos-dt):a.lolos+dt;if(a.lolos>.5&&!r.pasif)this.kabar('kecoh')}
    else if(!r.pasif&&!m.ch&&m.s>b.s+3)this.kabar('kecoh')}
  // ---------- buaya: bayangannya ikut di bawah tiap perahu, telat ke samping, lalu mulutnya menutup
  rahang(a,dt){const r=this.r,m=r.me;for(const q of a.L){q.s=q.b.s;if(a.t<KATUP)q.u=damp(q.u,q.b.u,.40,dt);else if(!q.sudah){q.sudah=1;q.kena=abs(q.b.u-q.u)<GIGIT&&!q.b.ch&&!(q.b===m?r.jurus?.kebal>0:q.b.kebal>r.rt);if(q.b===m&&!r.done&&!r.pasif&&!(r.flipT>0)){if(q.kena)this.kabar('gigit');else{r.aura+=60;r.say({e:'elak'})}}}}}
  // tergigit: perahu tertahan. Teman yang mendekat melepaskannya hampir seketika, ngebut mempercepatnya
  tahan(dt){const r=this.r,m=r.me,by=r.foes.find(f=>f!==r.op&&!f.gone&&f.ch===m.ch&&abs(f.s-m.s)<22);this.seret=3.2;this.gigit-=dt*(by?5:r.boost>0?1.9:1);if(this.gigit<=0||r.done||r.flipT>0){this.gigit=0;if(!r.pasif)r.say({e:'bebas',n:by?r.nomor(by):-1})}}
  // sesuatu terjadi pada perahuku: akibatnya di sini, kabarnya ke teman
  kabar(e){const r=this.r;r.say({e,n:r.lajur});this.akibat(e);if(e==='kecoh'){r.aura+=120;r.give(.12)}if(e==='pecah'){r.aura+=120;r.give(.12)}}
  // dipanggil juga di perangkat teman seperahu
  akibat(e){const r=this.r,m=r.me,a=this.a;if(e==='ombak'){m.v*=.60;m.om+=(m.u<(a?a.u:0)?-1:1)*(r.easy?.8:1.1);r.en=max(0,r.en-.06);r.break()}else if(e==='pecah'){if(!(r.jurus?.kebal>0)){m.v*=.88;r.en=max(0,r.en-.20)}}else if(e==='gigit'){this.gigit=this.tim().length>1?4.5:2.4;m.v*=.55;r.break()}this.umum(e)}
  // yang berlaku untuk semua perahu, siapa pun pelakunya
  umum(e){const r=this.r,a=this.a;if(!a)return;if(e==='pecah'&&!a.pecah){a.pecah=a.t||.01;a.T=min(a.T,a.t+2.2);r.lambat=1.6}if(e==='kecoh'&&!a.kecoh){a.kecoh=a.t||.01;a.T=min(a.T,a.t+1.3);r.lambat=2.6}}
  // kabar dari perahu teman f
  dari(f,e){if(e==='gigit'){f.gigit=4.5;f.ditolong=0}else if(e==='bebas')f.gigit=0;else if(e==='pecah'||e==='kecoh'){this.umum(e);this.r.ev.push({e:e+'T',f})}}
  // ke mana sebaiknya perahuku pergi: [u, seberapa mendesak], atau null
  tuju(){const r=this.r,m=r.me,a=this.a;if(!a||m.ch||r.done||r.flipT>0)return null;const w=halfW(m.s)-4,sisi=(u,d)=>{const e=m.u-u,sd=abs(e)>.5?sign(e):-sign(u)||1;return clamp(u+(abs(u+sd*d)<w?sd:-sd)*d,-w,w)};
    if(this.j==='ombak'){const d=a.w-m.s-HL;return a.sudah||a.pecah||d<0||d>110||abs(a.u-m.u)<CELAH-2?null:[a.u,clamp(1.2-d/(max(9,m.gs)*3.4+8),.2)]}
    if(this.j==='terkam')return r.perahu(a.tg)!==m||a.kecoh?null:[sisi(a.hu,7),clamp(a.t*.6,0,.8)];
    const q=a.L.find(q=>q.b===m);return!q||q.sudah||abs(m.u-q.u)>GIGIT+.8?null:[sisi(q.u,6.5),clamp(.3+a.t*.45)]}
}
const floor=Math.floor;
