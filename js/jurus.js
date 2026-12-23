// Jurus: kekuatan roh yang terisi selama balapan, lalu dilepas dengan satu tombol. Hanya data dan aturan; adegannya di adegan.js.
// Berkas ini juga dipakai server (lewat peti.js), jadi tidak boleh menyentuh layar, Three.js, atau river.js.
const min=Math.min,max=Math.max,abs=Math.abs,floor=Math.floor,clamp=(x,a=0,b=1)=>max(a,min(b,x)),sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},N=x=>Number.isFinite(x)?x:0;
// Urutannya disimpan di perangkat pemain: tambah di akhir, jangan diacak atau dihapus.
// rupa: nama penampilan lain, warnanya di adegan.js. Hanya hiasan, tidak mengubah kekuatan. Nomor 0 = asli
// T: lama adegan dalam detik. lepas: saat tenaganya meledak. dv: tambahan laju puncak (m/dtk) di tingkat 1
export const JURUS=[
  {id:'lampion',n:'Seribu Lampion',d:'Tenaga penuh, dan perisai yang menahan tabrakan',kelas:0,rupa:['Asli','Lampion Giok','Lampion Mawar'],T:4.3,lepas:1.5,dv:6},
  {id:'harimau',n:'Harimau Cindaku',d:'Membuka jalan dan menghancurkan rintangan di depan',kelas:1,rupa:['Asli','Harimau Putih','Harimau Malam'],T:4.0,lepas:1.35,dv:9},
  {id:'buayo',n:'Buayo Putih',d:'Menyeret perahu lawan, lalu mendorong perahumu',kelas:1,rupa:['Asli','Buayo Emas','Buayo Rawa'],T:4.1,lepas:1.5,dv:8},
  {id:'elang',n:'Elang Kuantan',d:'Mengangkat perahu terbang di atas semua rintangan',kelas:1,rupa:['Asli','Elang Salju','Elang Api'],T:4.4,lepas:1.3,dv:10},
  {id:'petir',n:'Halilintar',d:'Menyambar lawan, dan ngebut tanpa menghabiskan tenaga',kelas:2,rupa:['Asli','Petir Merah','Petir Emas'],T:4.0,lepas:1.25,dv:9},
  {id:'naga',n:'Naga Sati',d:'Membelah sungai dengan laju paling tinggi',kelas:2,rupa:['Asli','Naga Emas','Naga Api'],T:4.4,lepas:1.4,dv:13}];
export const KELAS=['Biasa','Langka','Sakti'],LVMAKS=5;
export const nomorJurus=id=>JURUS.findIndex(q=>q.id===id);
// satu tingkat menambah sepersepuluh kekuatan
export const kuat=lv=>1+.10*(clamp(floor(N(lv)),1,LVMAKS)-1);
export const TINGGI=5.4; // setinggi apa elang mengangkat perahu
// pengisian: sekitar tiga atau empat jurus dalam satu balapan penuh, lebih sering kalau mainnya berani
const DETIK=170,ISI={near:.045,cut:.09,celah:.09,elak:.09,kecoh:.15,pecah:.12,kompak:.11,bebas:.03};
// jurus yang dikirim ke perangkat lain: nomor, tingkat, dan rupanya dalam satu angka
export const kodeJurus=(j,lv,rupa=0)=>rupa*1000+j*10+lv,bacaKode=k=>{k=max(0,floor(N(k)));const j=floor(k/10)%100,J=JURUS[j];return{j,J,lv:clamp(k%10,1,LVMAKS),rupa:J&&J.rupa[floor(k/1000)]?floor(k/1000):0}};
export class Jurus{
  // j: jurus yang dipasang, lv: tingkatnya 1..5. adil: di Adu perahu semua jurus sama kuat, bedanya hanya adegan
  constructor(r,{j=0,lv=1,rupa=0,adil=false,isi=null}={}){const q=JURUS[j]?j:0;Object.assign(this,{r,j:q,rupa,lv:adil?1:clamp(floor(N(lv)),1,LVMAKS),adil:!!adil,isi:isi??(r.gel?.55:.35),a:null,kebal:0,gratis:0,perisai:0,sisa:0,buka:0,n:0,tinggi:0,v0:18})}
  get kode(){return kodeJurus(this.j,this.lv,this.rupa)}
  // boleh dilepas sekarang? Saat terbalik pun boleh: perahunya langsung tegak lagi
  get siap(){const r=this.r;return this.isi>=1&&!this.a&&!r.done&&r.rt>2&&!r.me.ch&&r.me.s<r.to-90}
  tambah(k){const p=this.isi>=1;this.isi=clamp(this.isi+k);if(!p&&this.isi>=1)this.r.ev.push({e:'jurusPenuh'})}
  catat(e){if(this.a)return;let k=ISI[e.e]||0;if(e.e==='bank')k=min(.11,.014*N(e.t));if(e.e==='row'&&e.good===2&&!this.r.auto)k=.0018;if(k)this.tambah(k)}
  lepas(){if(!this.siap)return false;const r=this.r;this.isi=0;if(r.ikut){r.awak.kirim('jur',this.kode);return true}r.say({e:'jurus',n:this.kode});this.mulai(this.kode);return true}
  // dipanggil di semua perangkat yang menjalankan perahu ini
  mulai(kode){const r=this.r,me=r.me,{j,J,lv}=bacaKode(kode);if(!J||this.a)return;this.isi=0;this.n++;const k=kuat(lv);
    this.a={j,id:J.id,lv,t:0,T:J.T,lepas:J.lepas,dv:this.adil?25/(J.T-J.lepas):J.dv*k,k};this.kebal=J.T+1.3;this.v0=clamp(me.v,16,24);if((r.dancing||r.pend)&&!r.pasif)r.bank();r.dancing=false;
    r.flipT=0;r.fallT=0;r.hitT=0;r.wob=0;me.om=0;me.phi*=.4;if(r.kuasa?.gigit>0)r.kuasa.gigit=.001}
  // meledak: akibat yang terjadi sekali, tepat saat adegannya memuncak
  ledak(a){const r=this.r;if(this.adil)return;if(a.id==='lampion'){if(!r.ikut&&r.part!=='dance'){r.en=1;r.tired=false}this.perisai=8+2*a.lv}else if(a.id==='buayo')this.seret(3.2+.45*a.lv);else if(a.id==='petir'){this.gratis=a.T-a.lepas+3.5+.6*a.lv;this.seret(1.4+.15*a.lv)}else if(a.id==='harimau')this.buka=a.T-a.lepas+3+.6*a.lv}
  seret(t){const r=this.r;if(r.op&&r.sim)r.lambat=max(r.lambat,t)}
  // jurus perahu lain: yang menguntungkan tim berlaku juga di sini
  dari(f,kode){const r=this.r,{J,lv}=bacaKode(kode);if(!J||!r.team)return;if(J.id==='lampion'&&r.part!=='dance'){r.en=min(1,r.en+.35+.05*lv);r.tired=false}if(J.id==='buayo')this.seret(3.2+.45*lv);if(J.id==='petir')this.seret(1.4+.15*lv)}
  get aktif(){return!!this.a}
  // terbang: tidak menyentuh air, jadi rintangan dan pusaran lewat di bawah
  get terbang(){return this.tinggi>1.2}
  update(dt){const r=this.r,me=r.me,laju=!r.ikut&&r.part!=='dance';this.kebal=max(0,this.kebal-dt);this.gratis=max(0,this.gratis-dt);this.perisai=max(0,this.perisai-dt);this.buka=max(0,this.buka-dt);if(r.rt>0&&!r.done&&!this.a)this.tambah(dt/DETIK*(r.boost>0?1.35:1));
    if(this.gratis>0&&laju&&!r.done){r.boost=max(r.boost,.16);r.tired=false}if(this.buka>0)this.bersihkan();
    if(this.sisa>0){this.sisa-=dt;if(laju&&me.v>this.v0+1)me.v-=(me.v-this.v0-1)*1.0*dt}
    const a=this.a;if(!a){this.tinggi=0;return}const l=a.t;a.t+=dt;if(l<a.lepas&&a.t>=a.lepas)this.ledak(a);
    if(laju&&!r.done){const w=this.v0+a.dv*sst(a.lepas-.25,a.lepas+.8,a.t)*(1-.35*sst(a.T-.6,a.T,a.t));if(me.v<w)me.v+=(w-me.v)*(1-Math.exp(-3.4*dt));if(a.t>a.lepas)r.boost=max(r.boost,.16)}
    this.tinggi=a.id==='elang'?TINGGI*sst(a.lepas-.1,a.lepas+.8,a.t)*(1-sst(a.T-.75,a.T-.08,a.t)):0;
    if(a.t>=a.T||r.done){this.a=null;this.tinggi=0;this.sisa=1.8;r.safe=max(r.safe,1.2);r.ev.push({e:'jurusUsai',id:a.id})}}
  // harimau berlari di depan: rintangan di jalurnya hancur sebelum perahu sampai
  bersihkan(){const r=this.r,me=r.me;for(const o of r.obs){if(o.s<me.s)continue;if(o.s>me.s+34)break;if(!o.on||o.ch!==me.ch||o.k===3||o.k===6)continue;const u=r.at(o),d=abs(u-me.u)-(o.k===5?o.len/2:0);if(d<5.2){o.on=false;o.hancur=1;r.ev.push({e:'hancur',o});if(!r.pasif)r.aura+=25}}}
}
