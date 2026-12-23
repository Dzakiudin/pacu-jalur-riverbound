// Musim Pacu: lima gelanggang, masing-masing tiga babak gugur. Hanya data dan hitungan, tanpa gambar, supaya bisa diuji di Node.
// Tiap gelanggang adalah sepotong sungai (dari..sampai). langit: tema di cahaya.js, kosong = ikut tempatnya di sungai.
import {MK,LEN} from './river.js';
import {TAHUN,AKHIR,JUARA,urai} from './musim-aturan.js';export {TAHUN,AKHIR,JUARA,urai,rapikan,menang,kalah,piala,roma} from './musim-aturan.js';
export const GEL=[
  {n:'Kampung Sawah',d:'Pagi berembun, air tenang',dari:MK.sawah+22,sampai:LEN,langit:'embun',rapat:1.10,angin:0,juara:JUARA[0]},
  {n:'Kelok Naga',d:'Siang terik, ada jalan pintas lewat gua',dari:MK.naga+14,sampai:MK.danau+430,langit:'',rapat:1.0,angin:0,juara:JUARA[1]},
  {n:'Ngarai Angin',d:'Angin samping, batu jatuh, dan terjunan',dari:MK.danau+480,sampai:MK.rawa+42,langit:'saga',rapat:1.0,angin:1.25,juara:JUARA[2]},
  {n:'Rawo Badai',d:'Badai, pusaran, kayu hanyut',dari:MK.rawa-30,sampai:MK.raya+140,langit:'rawa',rapat:.92,angin:1.1,juara:JUARA[3]},
  {n:'Tepian Narosa',d:'Final malam, diterangi lampion',dari:0,sampai:MK.naga+66,langit:'malam',rapat:.92,angin:0,juara:JUARA[4]}];
export const BABAK=['Penyisihan','Semifinal','Final'];
// lawan tiap babak. Yang di final adalah juara bertahan, dan dia memakai hiasan yang diperebutkan
const w=(base,dark,gold,light,shirt,shirt2,dance,tan)=>({base,dark,gold,light,shirt,shirt2,dance,tan});
export const LAWAN=[
  [{name:'Bangau Putih',ukir:'itik',c:w('#e9e6da','#39424a','#5c8a9a','#25323a','#e4e2d8','#5c8a9a','#2b3338','#5c8a9a')},
   {name:'Itik Terbang',ukir:'itik',hias:'umbul',c:w('#3f8f8a','#10302f','#ffd24a','#f4ffe6','#3a8a84','#e8c23a','#173534','#e8c23a')},
   {name:'Kobau Bagak',ukir:'rebung',hias:'padi',c:w('#5a3a26','#20120a','#f0c23c','#fff2cf','#6b4428','#e0b030','#2a180c','#e0b030')}],
  [{name:'Ular Daun',ukir:'sisik',c:w('#6f9a1f','#20300a','#ffe24a','#fbffe0','#6a9420','#24401a','#1e2c0c','#ffe24a')},
   {name:'Gajah Putih',ukir:'manggis',hias:'payung',c:w('#d9d4cc','#4a1a14','#c08a18','#8c1216','#d8d2c8','#9a1a1e','#4a1a14','#c08a18')},
   {name:'Naga Sirah',kuasa:'ombak',ukir:'sisik',hias:'nagaemas',c:w('#12613f','#0a2b20','#f0c23c','#f7efd6','#14794c','#0e5a39','#0f3d2b','#3a2a10')}],
  [{name:'Angin Puyuh',ukir:'awan',c:w('#7a92a8','#26323e','#f4f0de','#ffffff','#6f8aa2','#e8e2cc','#26323e','#e8e2cc')},
   {name:'Batu Berguling',ukir:'siku',hias:'umbul',c:w('#8a5a3a','#2e1a10','#ffcf8a','#fff0d8','#84543a','#3a2a22','#2e1a10','#ffcf8a')},
   {name:'Olang Barantai',ukir:'awan',hias:'pita',c:w('#1b3f8f','#0c1836','#ff9d2e','#fdf3df','#2456c2','#ff9d2e','#142a5e','#5a2c0c')}],
  [{name:'Petir Tunggal',ukir:'siku',c:w('#2e2a5c','#0e0c24','#ffe84a','#f4f2ff','#3a3474','#ffe84a','#12102a','#ffe84a')},
   {name:'Harimau Rawang',kuasa:'terkam',ukir:'siku',hias:'umbul',c:w('#e0a412','#17100a','#1c140c','#fff3c4','#e8b01c','#1c140c','#17100a','#3a2508')},
   {name:'Siluman Buayo',kuasa:'rahang',ukir:'sisik',hias:'lampion',c:w('#31505c','#0a161c','#7df0d8','#e6fffa','#4b2170','#7df0d8','#160a22','#7df0d8')}],
  [{name:'Bulan Purnama',ukir:'manggis',hias:'lampion',c:w('#c9c4e0','#2a2450','#7a5ac0','#2a2450','#b8b0dc','#5a3aa0','#2a2450','#ffe9a8')},
   {name:'Siposan Rimbo',ukir:'rebung',hias:'naga',c:w('#d9661a','#3d1606','#ffe08a','#fff6df','#e0761f','#7a2f0c','#2b1508','#7a2f0c')},
   {name:'Limbago Malam',ukir:'siku',hias:'mahkota',c:w('#1d1a20','#0b0a0c','#e8d9b0','#ffffff','#26222b','#6d1f3f','#0f0d11','#5c1531')}]];
const bulat=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.floor(x))):a;
// kecepatan lawan tiap babak di tahun pertama. Angkanya diukur, bukan ditebak: uji/musim.mjs mencari kecepatan yang seimbang untuk pemain
// pemula tanpa upgrade, lalu lawannya dibuat lebih pelan daripada itu, dari 1,3 m/dtk di babak pertama sampai 0,1 di final.
// Kalau lintasan atau rintangan diubah, ukur lagi: satu tingkat semua upgrade kira-kira setara 0,4 m/dtk. t: tambahan tiap tahun
export const LAJU={sendiri:{t:.36,v:[18.9,19.35,19.8, 19.5,19.05,19.6, 19.7,20.3,20.0, 19.4,20.05,19.4, 19.25,19.35,19.6]},
  tim:{t:.36,v:[20.9,20.9,20.75, 20.6,20.6,20.9, 20.8,21.35,21.0, 20.5,20.05,19.75, 20.3,20.15,20.2]},
  irama:{t:.2,v:[16.6,17.4,17.0, 13.0,16.0,15.7, 15.6,15.4,15.5, 16.2,15.6,15.4, 15.7,15.0,15.8]}};
// k: berapa kali berturut-turut kalah di babak ini. Tiap kekalahan membuat lawannya sedikit lebih pelan, paling banyak delapan kali, dan mulai kekalahan kedua ia tidak lewat jalan pintas lagi
export const RINGAN=.25;
const laju=(L,q,k)=>L.v[q.g*3+q.b]+L.t*q.y-RINGAN*Math.min(k,8);
const ROMA=['','II','III','IV','V'];
// semua yang dibutuhkan satu balapan di game.js, dari angka tempatnya
export function babak(i,tim=false,k=0){k=bulat(k,0,9);const q=urai(i),G=GEL[q.g],L=LAWAN[q.g][q.b];return{...q,G,dari:G.dari,sampai:G.sampai,langit:G.langit,rapat:G.rapat*[1.12,1,.92][q.b],angin:G.angin,benih:211+q.g*37+q.b*101+q.y*13,
  laju:laju(tim?LAJU.tim:LAJU.sendiri,q,k),lawan:{...L,name:L.name+(q.y?' '+ROMA[q.y]:''),v:laju(LAJU.irama,q,k),cut:k>1?[]:q.g===1&&q.b===2?[1]:q.g===3&&q.b>0?[3]:[]}}}
