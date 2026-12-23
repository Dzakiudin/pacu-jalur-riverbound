// Jurus milik pemain, mutiara, dan Peti Roh. Hanya data dan hitungan, dipakai bersama oleh game dan server.
// Peluangnya ditulis di sini dan ditampilkan apa adanya di layar toko: yang dibaca pemain selalu sama dengan yang dihitung.
import {JURUS,KELAS,LVMAKS} from './jurus.js';
const bulat=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.floor(x))):a,O=x=>x&&typeof x==='object'?x:{},A=x=>Array.isArray(x)?x:[];
export const AWALM=30; // mutiara pertama, cukup untuk tiga peti
export const HARGA={peti:10,sepuluh:90,koin:500,koinMaks:3}; // koinMaks: berapa peti sehari yang boleh dibeli dengan koin
// jaminan: paling lambat peti ke-10 sejak Langka terakhir isinya Langka atau lebih, dan peti ke-40 sejak Sakti terakhir isinya Sakti
export const JAMIN=[0,10,40];
// harga jurus langsung dengan koin, harga satu salinan untuk naik tingkat, dan harga rupa dengan mutiara, menurut kelas
export const BELI={jurus:[0,3500,9000],salinan:[200,500,1200],rupa:[25,45,80]};
// yang sudah dimiliki tidak hangus. Rupa jadi mutiara; jurus yang sudah tingkat akhir jadi koin
export const GANTI={rupa:[3,8,25],koin:[150,600,2000]};
// salinan yang dibutuhkan untuk naik dari tingkat lv ke lv+1
export const butuh=lv=>lv>=LVMAKS?0:lv;
// isi peti, dalam persen. Jumlahnya tepat 100
const isi=(()=>{const L=[],tiap={jurus:[15,5,1.4],rupa:[2.5,1,.3]};JURUS.forEach((J,j)=>{L.push({t:'jurus',j,kelas:J.kelas,p:tiap.jurus[J.kelas]});for(let r=1;r<J.rupa.length;r++)L.push({t:'rupa',j,r,kelas:J.kelas,p:tiap.rupa[J.kelas]})});for(const[n,p]of[[100,30],[200,18],[400,7]])L.push({t:'koin',n,kelas:0,p});return L})();
export const ISI=isi,PELUANG=KELAS.map((_,k)=>Math.round(isi.reduce((a,q)=>a+(q.kelas===k?q.p:0),0)*1000)/1000);

// p: jurus yang dipasang, lv: tingkat tiap jurus (0 = belum punya), sal: salinan yang belum terpakai, rupa: rupa yang dimiliki, kena: rupa yang dipakai
// m: mutiara, mt: semua mutiara yang pernah didapat, n: peti yang pernah dibuka, al/as: peti sejak Langka/Sakti terakhir, h: hari terakhir, g: peti gratis hari itu sudah diambil, kk: peti koin hari itu
export function rapikan(o){o=O(o);const lv=JURUS.map((J,j)=>bulat(A(o.lv)[j],j===0?1:0,LVMAKS)),rupa=JURUS.map((J,j)=>[...new Set([0,...A(A(o.rupa)[j])])].filter(r=>Number.isInteger(r)&&r>=0&&r<J.rupa.length)),m=o.m===undefined?AWALM:bulat(o.m,0,1e6);
  return{p:lv[bulat(o.p,0,JURUS.length-1)]?bulat(o.p,0,JURUS.length-1):0,lv,sal:lv.map((l,j)=>l&&l<LVMAKS?bulat(A(o.sal)[j],0,99):0),rupa,kena:rupa.map((R,j)=>R.includes(A(o.kena)[j])?o.kena[j]:0),m,mt:Math.max(m,o.mt===undefined?AWALM:bulat(o.mt,0,1e8)),n:bulat(o.n,0,1e7),al:bulat(o.al,0,JAMIN[1]-1),as:bulat(o.as,0,JAMIN[2]-1),h:bulat(o.h,0,1e6),g:o.g?1:0,kk:bulat(o.kk,0,HARGA.koinMaks)}}
export const punyaJurus=(s,j)=>s.lv[j]>0;
export const kosong=s=>!s.n&&s.mt<=AWALM&&s.lv.every((l,j)=>l===(j?0:1))&&s.rupa.every(R=>R.length===1);
export const pasang=(s,j)=>punyaJurus(s,j)&&(s.p=j,true);
export const kenakan=(s,j,r)=>s.rupa[j]?.includes(r)&&(s.kena[j]=r,true);
export function tambahM(s,n){n=bulat(n,0,1e6);s.m+=n;s.mt+=n;return n}
// hari baru: peti gratis dan jatah peti koin terisi lagi. Jam perangkat yang dimundurkan tidak memberi apa-apa
export function hariIni(s,h){if(h>s.h){s.h=h;s.g=0;s.kk=0}return s}
export const gratis=(s,h)=>h>s.h||h===s.h&&!s.g;
export const sisaKoin=(s,h)=>h>s.h?HARGA.koinMaks:h===s.h?HARGA.koinMaks-s.kk:0;

// ---------- salinan dan tingkat
function salin(s,j,n=1){for(let i=0;i<n;i++){if(!s.lv[j]){s.lv[j]=1;continue}if(s.lv[j]>=LVMAKS)return n-i;if(++s.sal[j]>=butuh(s.lv[j])){s.sal[j]-=butuh(s.lv[j]);s.lv[j]++}}if(s.lv[j]>=LVMAKS)s.sal[j]=0;return 0}
export const kurang=(s,j)=>s.lv[j]&&s.lv[j]<LVMAKS?butuh(s.lv[j])-s.sal[j]:0;
export const hargaNaik=(s,j)=>kurang(s,j)*BELI.salinan[JURUS[j].kelas];
// koin ada di jalur.js, jadi yang membayar koin adalah pemanggilnya: harga dulu, lalu panggil ini
export function beliJurus(s,j){if(s.lv[j]||!JURUS[j])return false;s.lv[j]=1;s.p=j;return true}
export function naikJurus(s,j){const k=kurang(s,j);if(!k)return false;salin(s,j,k);return true}
export function beliRupa(s,j,r){const J=JURUS[j],h=BELI.rupa[J?.kelas];if(!J||!(r>0)||!J.rupa[r]||s.rupa[j].includes(r)||s.m<h)return false;s.m-=h;s.rupa[j].push(r);s.kena[j]=r;return true}

// ---------- peti
// acak(): angka 0 sampai kurang dari 1. Di server memakai pengacak kriptografi, sama seperti di game
export const acakAman=()=>{const a=new Uint32Array(1);globalThis.crypto.getRandomValues(a);return a[0]/4294967296};
// kelas yang dijamin oleh peti berikutnya: 0 tidak ada, 1 Langka ke atas, 2 Sakti
export const dijamin=s=>s.as+1>=JAMIN[2]?2:s.al+1>=JAMIN[1]?1:0;
function satu(s,acak){const g=dijamin(s),L=isi.filter(q=>q.kelas>=g),W=L.reduce((a,q)=>a+q.p,0);let x=acak()*W,q=L[L.length-1];for(const c of L){if(x<c.p){q=c;break}x-=c.p}
  s.n++;s.al=q.kelas>=1?0:s.al+1;s.as=q.kelas>=2?0:s.as+1;const o={t:q.t,kelas:q.kelas,koin:0,m:0};if(q.t==='koin'){o.koin=q.n;return o}o.j=q.j;
  if(q.t==='rupa'){o.r=q.r;o.baru=!s.rupa[q.j].includes(q.r);if(o.baru)s.rupa[q.j].push(q.r);else o.m=tambahM(s,GANTI.rupa[q.kelas]);return o}
  const l=s.lv[q.j];o.baru=!l;if(salin(s,q.j))o.koin=GANTI.koin[q.kelas];o.lv=s.lv[q.j];o.naik=!!l&&o.lv>l;o.sal=s.sal[q.j];return o}
// cara: 'gratis', 'satu', 'sepuluh', atau 'koin'. Mengembalikan {isi:[...],koin} (koin: jumlah koin yang didapat), atau null kalau tidak boleh
export function buka(s,cara,h,acak=acakAman){hariIni(s,h);let n=1;if(cara==='gratis'){if(!gratis(s,h))return null;s.g=1}else if(cara==='koin'){if(sisaKoin(s,h)<=0)return null;s.kk++}else if(cara==='satu'){if(s.m<HARGA.peti)return null;s.m-=HARGA.peti}else if(cara==='sepuluh'){if(s.m<HARGA.sepuluh)return null;s.m-=HARGA.sepuluh;n=10}else return null;
  const L=[];for(let i=0;i<n;i++)L.push(satu(s,acak));return{isi:L,koin:L.reduce((a,q)=>a+q.koin,0)}}
// mutiara dari bermain: medali harian (selisih dari medali yang sudah diambil), hari ketujuh beruntun, juara gelanggang, dan juara musim
export const DAPAT={medali:[0,2,4,7],hadir:1,tujuh:10,gel:8,musim:25};
// q: hasil selesai() dari harian.js
export const mutiaraHarian=q=>(q.sampai?DAPAT.hadir+(q.st.runtun%7===0?DAPAT.tujuh:0):0)+DAPAT.medali[q.st.hm]-DAPAT.medali[q.hl??q.st.hm];

// dua perangkat sama-sama maju: jurus, tingkat, dan rupa tidak ada yang hilang. Mutiara tidak dijumlah, dipakai yang pernah mendapat lebih banyak
export function gabung(a,b){a=rapikan(a);b=rapikan(b);const[p,q]=b.mt>a.mt||b.mt===a.mt&&b.n>a.n?[b,a]:[a,b],lv=p.lv.map((l,j)=>Math.max(l,q.lv[j]));
  return rapikan({...p,lv,sal:lv.map((l,j)=>p.lv[j]===q.lv[j]?Math.max(p.sal[j],q.sal[j]):p.lv[j]===l?p.sal[j]:q.sal[j]),rupa:p.rupa.map((R,j)=>[...R,...q.rupa[j]]),m:p.mt===q.mt?Math.min(p.m,q.m):p.m,n:Math.max(p.n,q.n),h:Math.max(p.h,q.h),g:p.h===q.h?p.g||q.g:p.h>q.h?p.g:q.g,kk:p.h===q.h?Math.max(p.kk,q.kk):p.h>q.h?p.kk:q.kk})}
