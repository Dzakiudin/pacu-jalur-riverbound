// Semua perubahan pada progres pemain: hadiah balapan, belanja, peti, tukar mutiara, dan memasang barang.
// Satu berkas untuk dua tempat. Kalau ada server akun, yang menentukan adalah hitungan di server; game hanya menampilkan hasilnya.
// Tanpa server (misalnya halaman yang dibagikan), game menghitung sendiri dengan aturan yang sama persis.
// Tidak boleh menyentuh layar, Three.js, atau river.js.
import * as J from './jalur.js';import * as P from './peti.js';import * as H from './harian.js';import * as M from './musim-aturan.js';import * as S from './simpanan.js';import {JURUS} from './jurus.js';
const bulat=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.floor(x))):a,no=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
export const PUTARAN=5; // sama dengan PUTARAN di game.js, dicocokkan di uji/ekonomi.mjs
const putaran=l=>Math.min(PUTARAN-1,Math.floor(l/3)),lanjut=l=>l+1<PUTARAN*3?l+1:PUTARAN*3-3;

// ---------- penawaran harian: empat barang dengan potongan harga, sama untuk semua orang, ganti tiap 00.00 UTC
const PERAHU=['warna','ukiran','hiasan'],KOSTUM=['kru','penari'],DISKON=[20,25,30,40],simpan=new Map();
const daftar=js=>js.flatMap(j=>J.KATALOG[j].map((b,i)=>({j,i,asli:b.h})).filter(q=>q.asli>0&&J.KATALOG[j][q.i].juara===undefined)),RUPA=JURUS.flatMap((q,j)=>q.rupa.map((_,r)=>({j,r,asli:P.BELI.rupa[q.kelas]}))).filter(q=>q.r);
const KOLAM=[daftar(PERAHU),daftar(KOSTUM),daftar(['efek']),RUPA];
const acakHari=h=>{let a=(h*2654435761)>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
export function penawaran(h){if(simpan.has(h))return simpan.get(h);const r=acakHari(h),L=KOLAM.map((K,n)=>{
    // barang yang sama tidak muncul dua hari berturut-turut: tiap kolam digilir dengan langkah yang tidak habis dibagi panjangnya
    let l=5;while([2,3,5,7,11,13].some(p=>l%p===0&&K.length%p===0))l++;const q=K[(h*l+n*3)%K.length],d=DISKON[Math.floor(r()*DISKON.length)],x=n<3?10:1;return{...q,mata:n<3?'koin':'mutiara',diskon:d,harga:Math.max(1,Math.round(q.asli*(100-d)/100/x)*x)}});if(simpan.size>9)simpan.clear();simpan.set(h,L);return L}
const tawaran=(h,q)=>penawaran(h).find(t=>q.r===undefined?t.r===undefined&&t.j===q.j&&t.i===q.i:t.r===q.r&&t.j===q.j);

// ---------- bundle: sekali beli dapat semua isinya. Yang sudah dimiliki tidak ikut dibayar
export const BUNDEL=[
  {id:'tepian',n:'Paket Anak Tepian',d:'Bekal pertama untuk perahu yang beda sendiri.',mata:'koin',hemat:35,isi:[['warna',1],['ukiran',1],['hiasan',1],['efek',1]]},
  {id:'riau',n:'Paket Pesisir Riau',d:'Kuning dan merah kebesaran, lengkap dengan payungnya.',mata:'koin',hemat:35,isi:[['ukiran',4],['kru',1],['penari',1],['hiasan',2],['efek',2]]},
  {id:'malam',n:'Paket Malam Narosa',d:'Hitam dan emas di bawah cahaya lampion.',mata:'koin',hemat:40,isi:[['warna',7],['kru',5],['penari',4],['hiasan',3],['efek',7]]},
  {id:'roh',n:'Paket Tiga Roh',d:'Penampilan lain untuk harimau, buayo, dan elang.',mata:'mutiara',hemat:35,isi:[['rupa',1,1],['rupa',2,1],['rupa',3,1]]}];
const milik=(d,[t,a,b])=>t==='rupa'?d.roh.rupa[a].includes(b):J.punya(d.jalur,t,a),nilai=([t,a])=>t==='rupa'?P.BELI.rupa[JURUS[a].kelas]:J.KATALOG[t][a].h;
export function hargaBundel(d,id){const b=BUNDEL.find(b=>b.id===id);if(!b)return null;const L=b.isi.filter(q=>!milik(d,q)),x=b.mata==='koin'?10:1,asli=L.reduce((a,q)=>a+nilai(q),0);return{b,sisa:L,asli,harga:Math.round(asli*(100-b.hemat)/100/x)*x}}
export const punyaIsi=milik;

// ---------- mutiara ditukar jadi koin
export const TUKAR=[{m:10,koin:400},{m:30,koin:1300},{m:80,koin:3600}];

// ---------- harga satu belanjaan, supaya layar dan server selalu menyebut angka yang sama. null = tidak dijual
// hasilnya {mata:'koin'|'mutiara', harga, asli}
export function harga(d,q,h){const s=d.jalur,r=d.roh,k=(n,asli=n)=>({mata:'koin',harga:n,asli}),m=(n,asli=n)=>({mata:'mutiara',harga:n,asli});switch(q.a){
  case'naik':{const x=no(q.i,J.UPG.length)?J.harga(s,q.i):null;return x===null?null:k(x)}
  case'beli':{const b=J.barang(q.j,q.i);if(!b||b.juara!==undefined||J.punya(s,q.j,q.i))return null;const t=tawaran(h,q);return k(t?t.harga:b.h,b.h)}
  case'jurus.beli':return no(q.j,JURUS.length)&&!r.lv[q.j]?k(P.BELI.jurus[JURUS[q.j].kelas]):null;
  case'jurus.naik':{const x=no(q.j,JURUS.length)?P.hargaNaik(r,q.j):0;return x?k(x):null}
  case'rupa.beli':{const g=no(q.j,JURUS.length)&&JURUS[q.j];if(!g||!Number.isInteger(q.r)||!(q.r>0)||!g.rupa[q.r]||r.rupa[q.j].includes(q.r))return null;const a=P.BELI.rupa[g.kelas],t=tawaran(h,q);return m(t?t.harga:a,a)}
  case'peti':return q.cara==='gratis'?P.gratis(r,h)?m(0):null:q.cara==='satu'?m(P.HARGA.peti):q.cara==='sepuluh'?m(P.HARGA.sepuluh,P.HARGA.peti*10):q.cara==='koin'?P.sisaKoin(r,h)>0?k(P.HARGA.koin):null:null;
  case'bundel':{const b=hargaBundel(d,q.id);return b&&b.sisa.length?b.b.mata==='koin'?k(b.harga,b.asli):m(b.harga,b.asli):null}
  case'tukar':return no(q.i,TUKAR.length)?m(TUKAR[q.i].m):null}return null}

// ---------- hadiah satu balapan. q: {jenis,kd,menang,aura,hits,waktu,otomatis,tiba,i,h,med,put,tim,ketua}
export const JENIS=['biasa','musim','harian','bareng'];
const terima=(d,n)=>{d.jalur.koin+=n;d.jalur.total+=n},mutiara=(d,n)=>n>0?P.tambahM(d.roh,n):0;
// maju satu babak, dengan mutiara dan barang juaranya
function babak(d,tim,i,o){const k=tim?'musimTim':'musim',w=M.menang(d[k],i),q=M.urai(i);d[k]=w.st;o.babak={i:q.i,gel:w.gel,musim:w.musim};if(w.gel){o.mutiara+=mutiara(d,P.DAPAT.gel+(w.musim?P.DAPAT.musim:0));const[j,n]=M.JUARA[q.g];if(J.beri(d.jalur,j,n))o.barang=[j,n]}}
const rincian=(d,q)=>J.hadiah({aura:q.aura,menang:q.menang,hits:q.hits,putaran:q.jenis==='bareng'?bulat(q.put,0,PUTARAN-1):putaran(d.level),otomatis:q.otomatis,tiba:q.tiba,musim:Number.isInteger(q.i)?M.urai(q.i):null});
function hasil(d,q){const o={koin:0,mutiara:0,h:null,barang:null,babak:null,lama:J.gelar(d.jalur.total)},easy=q.kd!=='irama';q={...q,aura:bulat(q.aura,0,1e6),hits:bulat(q.hits,0,999),menang:!!q.menang,otomatis:!!q.otomatis,tiba:q.tiba!==false};
  if(!JENIS.includes(q.jenis))return{salah:'jenis'};if(q.jenis==='musim'&&q.i!==d.musim.i)return{salah:'babak'};if(q.i!==undefined&&!no(q.i,M.AKHIR+1))return{salah:'babak'};
  if(q.jenis==='harian'){if(!Number.isInteger(q.h)||!(q.waktu>0))return{salah:'hari'};const g=H.selesai(d.harian,q.h,easy?0:1,q.waktu,bulat(q.med,0,3)),a=J.hadiah({aura:q.aura,otomatis:q.otomatis,tiba:false}).aura;d.harian=g.st;d.stat.runtun=Math.max(d.stat.runtun,g.st.runtun);d.main++;
    o.h={aura:a,harian:g.sampai,runtun:g.runtun,medali:g.medali,semua:a+g.semua};o.mutiara=mutiara(d,P.mutiaraHarian(g));o.koin=o.h.semua;terima(d,o.koin);o.naik=J.gelar(d.jalur.total)>o.lama;return o}
  o.h=rincian(d,q);o.koin=o.h.semua;d.main++;if(q.menang)d.menang++;if(q.tiba&&q.hits<1)d.stat.bersih++;
  if(q.jenis==='biasa'){const kk=easy?'S':'2',R=d.rekor;if(q.waktu>=60&&(!R['waktu'+kk]||q.waktu<R['waktu'+kk]))R['waktu'+kk]=Math.round(q.waktu*1000)/1000;R['aura'+kk]=Math.max(R['aura'+kk],q.aura);if(q.menang)d.level=lanjut(d.level)}
  else if(q.jenis==='musim'){if(q.menang)babak(d,false,q.i,o);else d.musim=M.kalah(d.musim,q.i)}
  else{d.stat.bareng++;if(q.tim&&q.menang)tim(d,q,o)}
  terima(d,o.koin);o.naik=J.gelar(d.jalur.total)>o.lama;return o}
function tim(d,q,o){if(q.i!==undefined)babak(d,true,q.i,o);else if(q.ketua)d.levelTim=lanjut(d.levelTim)}
// main bareng: timmu baru menang setelah hadiahmu dihitung. awal: balapan yang tadi dikirim, selalu diambil dari catatan, bukan dari pemain
function susul(d,q){const a=q.awal;if(!a||a.jenis!=='bareng'||a.menang)return{salah:'awal'};const o={koin:0,mutiara:0,barang:null,babak:null,lama:J.gelar(d.jalur.total)},h=rincian(d,{...a,menang:true}),l=rincian(d,{...a,menang:false});o.h=h;o.koin=Math.max(0,h.semua-l.semua);d.menang++;if(a.tim)tim(d,a,o);terima(d,o.koin);o.naik=J.gelar(d.jalur.total)>o.lama;return o}

// ---------- satu perintah. Simpanan lama tidak diubah; yang baru dikembalikan
// ctx: {h: nomor hari ini, acak: pengacak untuk peti}. Hasilnya {d, o} atau {salah}
// 'kurang' = uangnya tidak cukup, 'tidak ada' = barangnya tidak dijual atau sudah dimiliki
export function jalankan(asal,q,{h,acak}={}){if(!q||typeof q!=='object')return{salah:'perintah'};const d=S.rapikan(asal),s=d.jalur,r=d.roh,beres=o=>({d:S.rapikan(d),o:{...o}}),gagal=x=>({salah:x});
  const bayar=()=>{const p=harga(d,q,h);if(!p)return gagal('tidak ada');const ada=p.mata==='koin'?s.koin:r.m;if(ada<p.harga)return gagal('kurang');if(p.mata==='koin')s.koin-=p.harga;else r.m-=p.harga;return{p}};
  switch(q.a){
    case'hasil':case'susul':{const o=q.a==='hasil'?hasil(d,q):susul(d,q);return o.salah?gagal(o.salah):beres(o)}
    case'kalah':{const k=q.tim?'musimTim':'musim';if(!no(q.i,M.AKHIR+1))return gagal('babak');d[k]=M.kalah(d[k],q.i);return beres()}
    case'naik':{const b=bayar();if(b.salah)return b;s.naik[q.i]++;return beres({...b.p,lv:s.naik[q.i]})}
    case'beli':{const b=bayar();if(b.salah)return b;s.punya[q.j].push(q.i);s.pakai[q.j]=q.i;return beres(b.p)}
    case'pasang':return J.pasang(s,q.j,q.i)?beres():gagal('tidak ada');
    case'nama':if(typeof q.n!=='string')return gagal('nama');s.nama=q.n.replace(/[\p{C}\s]+/gu,' ').trim().slice(0,14);return beres();
    case'jurus.beli':{const b=bayar();if(b.salah)return b;P.beliJurus(r,q.j);return beres(b.p)}
    case'jurus.naik':{const b=bayar();if(b.salah)return b;P.naikJurus(r,q.j);return beres({...b.p,lv:r.lv[q.j]})}
    case'jurus.pasang':return no(q.j,JURUS.length)&&P.pasang(r,q.j)?beres():gagal('tidak ada');
    case'rupa.beli':{const b=bayar();if(b.salah)return b;r.rupa[q.j].push(q.r);r.kena[q.j]=q.r;return beres(b.p)}
    case'rupa.pakai':return no(q.j,JURUS.length)&&P.kenakan(r,q.j,q.r)?beres():gagal('tidak ada');
    case'peti':{const p=harga(d,q,h);if(!p)return gagal(q.cara==='koin'?'habis':'tidak ada');if((p.mata==='koin'?s.koin:r.m)<p.harga)return gagal('kurang');const x=P.buka(r,q.cara,h,acak);if(!x)return gagal('tidak ada');if(p.mata==='koin')s.koin-=p.harga;if(x.koin)terima(d,x.koin);return beres({...p,isi:x.isi,koin:x.koin})}
    case'bundel':{const x=hargaBundel(d,q.id),b=bayar();if(b.salah)return b;for(const[t,a,c]of x.sisa)if(t==='rupa')r.rupa[a].push(c);else{s.punya[t].push(a);s.pakai[t]=a}return beres({...b.p,isi:x.sisa})}
    case'tukar':{const b=bayar();if(b.salah)return b;s.koin+=TUKAR[q.i].koin;return beres({...b.p,koin:TUKAR[q.i].koin})}
    case'avatar':if(!no(q.i,S.AVATAR))return gagal('tidak ada');d.avatar=q.i;return beres();
    case'teman':{const k=H.kodeTeman(q.k);if(k.length!==8)return gagal('kode');d.teman=q.hapus?d.teman.filter(x=>x!==k):[...d.teman,k];return beres()}}
  return gagal('perintah')}
// perintah yang tetap boleh tanpa sambungan: tidak memakai uang dan tidak diundi
export const BEBAS=new Set(['hasil','susul','kalah','pasang','nama','jurus.pasang','rupa.pakai','avatar','teman']);
