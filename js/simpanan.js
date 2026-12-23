// Simpanan pemain: semua progres dalam satu objek. Bentuknya, pembersihannya, dan cara menggabungkan dua perangkat.
// Dipakai bersama oleh game dan server, jadi tidak boleh menyentuh layar atau Three.js.
import * as J from './jalur.js';import * as H from './harian.js';import * as P from './peti.js';import * as M from './musim-aturan.js';
const bulat=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.floor(x))):a,O=x=>x&&typeof x==='object'?x:{};
export const AKHIR=M.AKHIR,LEVEL=14,REKOR=['waktuS','waktu2','auraS','aura2']; // S = Santai, 2 = Irama
// stat: hitungan yang tidak ada di tempat lain, untuk halaman profil dan lencana
const stat=o=>(o=O(o),{runtun:bulat(o.runtun,0,1e5),bersih:bulat(o.bersih,0,1e6),bareng:bulat(o.bareng,0,1e6)});
export const AVATAR=12;
export function rapikan(o){o=O(o);const r=O(o.rekor),w=x=>Number.isFinite(x)&&x>=60&&x<=3600?Math.round(x*1000)/1000:0;return{v:1,jalur:J.rapikan(o.jalur),musim:M.rapikan(o.musim),musimTim:M.rapikan(o.musimTim),level:bulat(o.level,0,LEVEL),levelTim:bulat(o.levelTim,0,LEVEL),
  rekor:{waktuS:w(r.waktuS),waktu2:w(r.waktu2),auraS:bulat(r.auraS,0,1e7),aura2:bulat(r.aura2,0,1e7)},harian:H.rapikan(o.harian),teman:H.teman(o.teman),roh:P.rapikan(o.roh),main:bulat(o.main,0,1e6),menang:bulat(o.menang,0,1e6),stat:stat(o.stat),avatar:bulat(o.avatar,0,AVATAR-1)}}
export const piala=d=>M.piala(d.musim)+M.piala(d.musimTim);
export const kosong=d=>!d.jalur.total&&!d.main&&!d.musim.i&&!d.musimTim.i&&!d.level&&!d.levelTim&&P.kosong(d.roh);
// dua perangkat sama-sama maju sebelum sempat bertemu: barang dan rekor tidak boleh ada yang hilang.
// Koin tidak dijumlah, supaya tidak berlipat; dipakai koin milik yang total koinnya lebih banyak. Kalau totalnya sama, yang sudah belanja yang benar
export function gabung(a,b){a=rapikan(a);b=rapikan(b);const[p,q]=b.jalur.total>a.jalur.total?[b,a]:[a,b],jauh=(x,y)=>y.juara>x.juara||y.juara===x.juara&&(y.i>x.i||y.i===x.i&&y.k>x.k)?y:x,cepat=(x,y)=>x&&y?Math.min(x,y):x||y,punya={};
  for(const j of J.JENIS)punya[j]=[...new Set([...p.jalur.punya[j],...q.jalur.punya[j]])];
  return rapikan({jalur:{...p.jalur,koin:p.jalur.total===q.jalur.total?Math.min(p.jalur.koin,q.jalur.koin):p.jalur.koin,punya,naik:p.jalur.naik.map((n,i)=>Math.max(n,q.jalur.naik[i])),nama:p.jalur.nama||q.jalur.nama},musim:jauh(p.musim,q.musim),musimTim:jauh(p.musimTim,q.musimTim),level:Math.max(p.level,q.level),levelTim:Math.max(p.levelTim,q.levelTim),
    rekor:{waktuS:cepat(p.rekor.waktuS,q.rekor.waktuS),waktu2:cepat(p.rekor.waktu2,q.rekor.waktu2),auraS:Math.max(p.rekor.auraS,q.rekor.auraS),aura2:Math.max(p.rekor.aura2,q.rekor.aura2)},harian:H.gabung(p.harian,q.harian),teman:[...q.teman,...p.teman],roh:P.gabung(p.roh,q.roh),main:Math.max(p.main,q.main),menang:Math.max(p.menang,q.menang),stat:Object.fromEntries(Object.keys(p.stat).map(k=>[k,Math.max(p.stat[k],q.stat[k])])),avatar:p.avatar||q.avatar})}
// kode akun: 16 huruf tanpa yang mirip (0/O, 1/I), ditulis berkelompok empat
export const HURUF='BCDFGHJKMNPQRSTVWXZ23456789';
export const bersihKode=s=>String(s??'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,16),tulisKode=s=>bersihKode(s).replace(/(.{4})(?=.)/g,'$1-');
