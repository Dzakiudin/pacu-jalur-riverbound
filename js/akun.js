// Akun pemain di sisi game: masuk sebagai tamu, dengan email, atau dengan Google, lalu menyamakan progres dengan server.
// akun.data adalah satu-satunya simpanan yang dipakai game: simpanan terakhir dari server, ditambah perintah yang belum terkirim.
// Game tidak pernah mengirim saldo. Yang dikirim perintah ("selesai balapan", "beli ini"), dan server yang menghitung.
// Tanpa server akun (misalnya halaman yang dibagikan), perintah yang sama dihitung di perangkat ini saja.
import * as S from './simpanan.js';import * as E from './ekonomi.js';import * as H from './harian.js';import {acakAman} from './peti.js';
const KA='pacu.antre',KK='pacu.kode',LAMA='pacu.akun',JATAH=52000; // JATAH: isi satu kiriman, dalam huruf. Batas server 80.000
const nomor=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');
// di dalam bingkai situs lain, browser bisa memblokir penyimpanan dan melempar galat saat disentuh. Game tetap jalan, hanya progresnya tidak tersimpan
const lemari=()=>{try{return globalThis.localStorage}catch{return null}};
export class Akun{
  // st: 'buka' = sedang menghubungi, 'ok', 'keluar' = tersambung tapi belum masuk, 'luring' = tidak tersambung, 'mati' = tidak ada server akun di sini
  // pasang(data): pakai simpanan ini. ganti(): akunnya bukan lagi yang tadi. kabar(): keadaan akun berubah
  constructor({pasang=()=>{},kabar=()=>{},ganti=()=>{},bahasa=()=>'id',aktif=true,gudang=lemari(),ambil=(...a)=>fetch(...a)}={}){
    Object.assign(this,{pasang,kabar,ganti,bahasa,aktif,ambil,K:aktif?'pacu.simpanan':'pacu.simpanan.sini',st:aktif?'buka':'mati',penyedia:{google:false,email:false,surat:false},pilih:null,info:null,L:[],janji:new Map(),sudah:new Set(),rantai:Promise.resolve(),mundur:0,geser:0,tk:null,terakhir:0});
    this.LS={baca:k=>{try{return JSON.parse(gudang.getItem(k))}catch{return null}},tulis:(k,v)=>{try{v==null?gudang.removeItem(k):gudang.setItem(k,JSON.stringify(v))}catch{}}};
    const c=this.LS.baca(this.K);if(c?.d){this.dasar=S.rapikan(c.d);this.a=aktif&&c.a?.teman?c.a:null;this.lokal=!!c.lokal}else{this.dasar=this.dariLama();this.a=null;this.lokal=true}
    this.muatAntre();this.hitung()}
  get nama(){return this.a?.nama||this.LS.baca('pacu.nama')||''}get teman(){return this.a?.teman||''}get tamu(){return !this.a||!!this.a.tamu}get masukkah(){return this.st==='ok'||!!this.a&&this.st==='luring'}
  // jam di perangkat bisa salah. Nomor hari mengikuti jam server, geser = selisihnya dalam milidetik
  hari(){return H.hari(this.jamKini())}jamKini(){return Date.now()+this.geser}
  jamServer(t){if(!Number.isFinite(t))return;const g=t-Date.now();this.geser=Math.abs(g)>9e4?g:0}
  // simpanan dari versi lama game ditulis terpisah-pisah. Dibaca sekali, dan tidak dihapus
  dariLama(){const g=k=>this.LS.baca('pacu.'+k);return S.rapikan({...Object.fromEntries(['jalur','roh','musim','musimTim','level','levelTim','harian','teman','main','menang'].map(k=>[k,g(k)])),rekor:Object.fromEntries(S.REKOR.map(k=>[k,g(k)]))})}

  // ---------- simpanan dan antrean di perangkat ini. Antrean dipisah per Player ID, jadi tidak pernah masuk ke akun lain
  hitung(){let d=this.dasar;for(const e of this.L){const r=E.jalankan(d,e.l||e.q,{h:this.hari()});if(!r.salah)d=r.d}this.data=d}
  muatAntre(){if(!this.a){this.L=[];return}const L=this.LS.baca(KA)?.[this.a.teman],ada=new Set(this.L.map(e=>e.op));for(const e of Array.isArray(L)?L:[])if(e?.op&&e.q&&!ada.has(e.op)&&!this.sudah.has(e.op))this.L.push(e)} // tab lain bisa ikut menambah
  simpan(){this.muatAntre();this.LS.tulis(this.K,{v:2,d:this.dasar,a:this.a,lokal:this.lokal});if(!this.a)return;const M=this.LS.baca(KA)||{};delete M[this.a.teman];for(const k of Object.keys(M).slice(0,-3))delete M[k];if(this.L.length)M[this.a.teman]=this.L;this.LS.tulis(KA,Object.keys(M).length?M:null)}
  set(st){this.st=st;this.kabar()}
  // progres yang belum pernah punya akun, untuk dibawa saat akunnya dibuat
  bawaan(){return this.lokal&&!S.kosong(this.dasar)?this.dasar:undefined}

  // ---------- hubungan ke server
  async api(p,isi,akhir){const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);try{const r=await this.ambil('api/'+p,{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify(isi||{}),signal:c.signal,keepalive:!!akhir});let d=null;try{d=await r.json()}catch{}return{st:r.status,d:d&&typeof d==='object'?d:null}}catch{return{st:0,d:null}}finally{clearTimeout(t)}}
  // semua yang mengubah akun berjalan bergiliran, supaya sesi yang sedang berganti tidak bertabrakan dengan kiriman lain
  urut(f){const p=this.rantai.then(f);this.rantai=p.then(()=>{},()=>{});return p}
  async minta(p,isi={}){const r=await this.api(p,{...isi,bahasa:this.bahasa()});if(r.st===200)return{ok:true,d:r.d||{}};if(r.d?.salah==='sesi')this.hilang();return{salah:r.d?.salah||'luring',isian:r.d?.isian,detik:r.d?.detik}}
  hilang(){if(this.st!=='keluar')this.set('keluar')}
  // hosting berkas saja menolak POST tanpa jawaban JSON, dan kodenya beda-beda: GitHub Pages 405, Netlify 404, itch.io 403
  gagal(r){if(!r.d&&[400,403,404,405,501].includes(r.st)&&!this.a){this.set('mati');return}this.mundur=Math.min(6,this.mundur+1);this.nanti(r.st===429?60000:Math.min(60000,4000*2**this.mundur));this.set('luring')}
  nanti(ms){clearTimeout(this.jam);if(this.aktif&&this.st!=='mati')this.jam=setTimeout(()=>this.segar(),ms)}
  segar(){if(!this.aktif||this.st==='mati')return;return this.a&&this.L.length?this.kirim():this.mulai()}
  // siapa yang sedang masuk di browser ini? Akun lama yang masih memakai kode langsung ditukar jadi sesi
  mulai(){return this.urut(async()=>{if(!this.aktif)return this.st;const r=await this.api('sesi',{bahasa:this.bahasa()});if(r.st!==200||!r.d){this.gagal(r);return this.st}this.penyedia=r.d.penyedia||this.penyedia;if(r.d.akun){this.terima(r.d);return this.st}
      const simpanan=this.LS.baca(KK),kode=simpanan?simpanan.kode:this.LS.baca(LAMA)?.kode;if(kode){const x=await this.api('kode',{kode,data:this.lokal?this.dasar:undefined,bahasa:this.bahasa()});if(x.st===200&&x.d?.akun){this.LS.tulis(KK,{kode});this.terima(x.d);return this.st}if(x.st!==401){this.gagal(x);return this.st}this.LS.tulis(KK,{})}
      this.mundur=0;this.set('keluar');return this.st})}
  terima(d){const a=d.akun;if(!a)return;this.jamServer(d.jam);const lain=this.a?.teman!==a.teman;this.a={teman:a.teman,nama:a.nama,tamu:!!a.tamu,lama:!!a.lama};this.info={dibuat:a.dibuat,email:a.email,google:a.google};this.dasar=S.rapikan(a.data);this.lokal=false;this.pilih=d.pilih||null;if(lain)this.L=[];if(!a.lama)this.LS.tulis(KK,{});this.muatAntre();this.hitung();this.simpan();this.mundur=0;this.terakhir=Date.now();clearTimeout(this.jam);if(lain)this.ganti();this.pasang(this.data);this.set('ok');if(this.L.length)this.kirimNanti(60)}
  // keluar atau akun dihapus: perangkat ini kembali seperti baru, tanpa sisa progres orang tadi
  bersihkan(){if(this.a){const M=this.LS.baca(KA)||{};delete M[this.a.teman];this.LS.tulis(KA,Object.keys(M).length?M:null)}this.a=null;this.info=null;this.pilih=null;this.L=[];this.dasar=S.rapikan(null);this.lokal=false;this.LS.tulis(KK,{});this.LS.tulis(LAMA,null);this.LS.tulis('pacu.nama',null);this.hitung();this.simpan();this.ganti();this.pasang(this.data);this.set('keluar')}

  // ---------- perintah
  // tanpa uang dan tanpa undian: berlaku saat itu juga, dikirim belakangan. l: bentuk perintah untuk dihitung di sini, kalau beda dari yang dikirim
  // hasilnya {o, op, beres} atau {salah}. beres: jawaban server {o}|{salah}, atau null kalau hanya dihitung di sini
  lakukan(q,l){if(!E.BEBAS.has(q.a))throw new Error('perintah ini harus lewat belanja()');const r=E.jalankan(this.data,l||q,{h:this.hari()});if(r.salah)return{salah:r.salah,beres:Promise.resolve(null)};const op=nomor();let beres=Promise.resolve(null);
    if(this.a){this.L.push({op,q,...(l?{l}:{})});beres=new Promise(j=>this.janji.set(op,j));this.data=r.d}else{this.dasar=this.data=r.d;this.lokal=true}this.simpan();this.pasang(this.data);if(this.a)this.kirimNanti(q.a==='hasil'||q.a==='susul'?0:350);return{o:r.o,op,beres}}
  // belanja, tukar, dan peti: selalu diputuskan server. Yang masih mengantre dikirim lebih dulu dalam kiriman yang sama
  async belanja(q){if(!this.a){const r=E.jalankan(this.data,q,{h:this.hari(),acak:acakAman});if(r.salah)return r;this.dasar=this.data=r.d;this.lokal=true;this.simpan();this.pasang(this.data);return{o:r.o}}return this.kirim({op:nomor(),q})}
  kirimNanti(ms){clearTimeout(this.jk);this.jk=setTimeout(()=>this.kirim(),ms)}
  kirim(x){return this.urut(()=>this.kirimkan(x))}
  async kirimkan(x){for(;;){if(!this.a||this.st==='keluar')return{salah:'sesi'};this.muatAntre();const siapa=this.a.teman,T=[];let n=0;for(const e of this.L){n+=JSON.stringify(e.q).length+60;if(T.length&&(n>JATAH||T.length>=30))break;T.push(e)}const habis=T.length===this.L.length,L=habis&&x?[...T,x]:T;if(!L.length)return null;
      const r=await this.api('perintah',{akun:siapa,L:L.map(({op,q})=>({op,q})),bahasa:this.bahasa()});if(this.a?.teman!==siapa)return{salah:'sesi'};
      if(r.st!==200||!r.d?.data){if(r.d?.salah==='sesi'){this.hilang();return{salah:'sesi'}}if(r.d?.salah==='akun lain'){this.mulai();return{salah:'sesi'}}if(r.st===429){this.nanti(30000);return{salah:'terlalu sering'}}if((r.st===400||r.st===413)&&T.length){for(const e of T){this.sudah.add(e.op);this.janji.get(e.op)?.(null);this.janji.delete(e.op)}this.L=this.L.filter(e=>!this.sudah.has(e.op));this.hitung();this.simpan();continue}this.gagal(r);return{salah:'luring'}}
      for(const e of L)this.sudah.add(e.op);this.L=this.L.filter(e=>!this.sudah.has(e.op));this.dasar=S.rapikan(r.d.data);this.jamServer(r.d.jam);this.hitung();this.simpan();this.mundur=0;this.terakhir=Date.now();this.pasang(this.data);if(this.st!=='ok')this.set('ok');else this.kabar();
      const J=new Map((r.d.L||[]).map(j=>[j.op,j]));for(const e of T){this.janji.get(e.op)?.(J.get(e.op)||null);this.janji.delete(e.op)}if(habis&&x)return J.get(x.op)||{salah:'luring'};if(!this.L.length&&!x)return null}}
  // halaman ditutup: kirim sekali lagi tanpa menunggu. Kalau ternyata sudah sampai, server tidak menghitungnya dua kali
  dorong(){if(!this.a||!this.L.length||!['ok','luring'].includes(this.st))return;const T=[];let n=0;for(const e of this.L){n+=JSON.stringify(e.q).length+60;if(n>JATAH||T.length>=30)break;T.push({op:e.op,q:e.q})}if(T.length)this.api('perintah',{akun:this.a.teman,L:T},true)}

  // ---------- masuk, daftar, dan mengurus akun. Semuanya menjawab {ok:true,d} atau {salah,isian,detik}
  pindah(p,isi){return this.urut(async()=>{const s=await this.siapkan();if(s)return s;const r=await this.minta(p,isi());if(r.ok&&r.d.akun)this.terima(r.d);return r})}
  // sebelum pindah akun: antrean dikirim habis, dan progres yang belum punya akun dititipkan dulu ke akun tamu, supaya bisa dibandingkan
  async siapkan(titip=false){if(this.a&&this.st!=='keluar'&&this.L.length){await this.kirimkan();if(this.L.length&&this.st!=='keluar')return{salah:'luring'}}if(titip&&this.bawaan()){const r=await this.minta('tamu',{data:this.bawaan(),nama:this.nama});if(!r.ok)return r;this.terima(r.d)}return null}
  jadiTamu(){return this.pindah('tamu',()=>({data:this.bawaan(),nama:this.nama}))}
  daftar({nama,email,sandi,ingat}){return this.pindah('daftar',()=>({nama,email,sandi,ingat,data:this.bawaan()}))}
  masuk({email,sandi,ingat}){return this.urut(async()=>{const s=await this.siapkan(true);if(s)return s;const r=await this.minta('masuk',{email,sandi,ingat});if(r.ok)this.terima(r.d);return r})}
  pakaiKode(kode){return this.urut(async()=>{const s=await this.siapkan(true);if(s)return s;const r=await this.minta('kode',{kode});if(r.ok){if(!r.d.pilih)this.LS.tulis(KK,{kode:S.bersihKode(kode)});this.terima(r.d)}return r})}
  get kode(){return this.a?.lama?this.LS.baca(KK)?.kode||'':''}
  google(niat,ingat=true){return this.urut(async()=>{const s=await this.siapkan(niat==='masuk');return s||this.minta('google',{niat,ingat})})}
  selesaikan(cara){return this.pindah('selesaikan',()=>({cara}))}
  reset(token,sandi,ingat){return this.pindah('reset',()=>({token,sandi,ingat}))}
  verif(token){return this.pindah('verif',()=>({token}))}
  lepas(jenis,sandi){return this.pindah('lepas',()=>({jenis,sandi}))}
  pulihkan(id){return this.pindah('pulihkan',()=>({id}))}
  keluar(yakin){return this.urut(async()=>{const s=await this.siapkan();if(s)return s;const r=await this.minta('keluar',{yakin});if(r.ok||r.salah==='sesi'){this.bersihkan();return{ok:true}}return r})}
  hapus(nama,sandi){return this.urut(async()=>{const r=await this.minta('hapus',{nama,sandi});if(r.ok)this.bersihkan();return r})}
  gantiNama(nama){return this.urut(async()=>{if(!this.a){this.LS.tulis('pacu.nama',nama);this.kabar();return{ok:true}}if(nama===this.a.nama)return{ok:true};const r=await this.minta('nama',{nama});if(r.ok){this.a.nama=r.d.nama;this.simpan();this.kabar()}return r})}
  gantiBahasa(){if(this.st==='ok')this.minta('bahasa')}

  // ---------- balapan: tiket diminta saat mulai, dan ikut dikirim bersama hasilnya supaya masuk papan peringkat
  berangkat(isi){this.tk=null;if(this.st!=='ok')return;const k=this.tk={t:null};this.api('mulai',isi).then(r=>{if(r.st===200)k.t=r.d?.tiket||null})}
  tiket(){const t=this.tk?.t||undefined;this.tk=null;return t}
  // ---------- papan dan teman. null = tidak tersambung atau tidak ada
  async tanya(p,isi){if(!this.aktif||this.st==='mati')return null;const r=await this.api(p,isi);return r.st===200?r.d:null}
  async harian(isi){if(!this.aktif||this.st==='mati')return null;const r=await this.api('harian',isi);this.jamServer(r.d?.jam);return r.st===200||r.d?.salah==='hari'?r.d:null}
  cariTeman(kode){return!this.aktif||this.st==='mati'?Promise.resolve({st:0}):this.api('teman',{kode})}
  papan(papan,minggu){return this.tanya('papan',{papan,minggu})}}
