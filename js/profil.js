// Halaman profil: XP, level, lencana, dan angka statistik. Semuanya dihitung dari simpanan, jadi berlaku juga untuk progres lama
// dan tidak ada yang perlu disimpan lagi. Dipakai bersama oleh game dan server.
import * as J from './jalur.js';import * as S from './simpanan.js';import {LVMAKS} from './jurus.js';
export const xp=d=>d.main*40+d.menang*80+Math.floor(d.jalur.total/10)+S.piala(d)*250+d.harian.emas*60;
// level n dimulai di 60 x n x (n-1) XP: level 2 setelah satu dua balapan, level 10 setelah kira-kira 35 kali menang
export const LVLMAKS=99,mulaiLv=n=>60*n*(n-1);
export function tingkat(x){let n=Math.min(LVLMAKS,Math.floor((1+Math.sqrt(1+x/15))/2));while(n<LVLMAKS&&x>=mulaiLv(n+1))n++;while(n>1&&x<mulaiLv(n))n--;const a=mulaiLv(n),b=mulaiLv(n+1);return{lv:n,ada:x-a,butuh:n>=LVLMAKS?0:b-a,k:n>=LVLMAKS?1:(x-a)/(b-a)}}
const barang=d=>J.JENIS.reduce((a,j)=>a+d.jalur.punya[j].length-1,0)+d.roh.rupa.reduce((a,r)=>a+r.length-1,0),cepat=d=>{const a=d.rekor.waktuS,b=d.rekor.waktu2;return a&&b?Math.min(a,b):a||b};
// n: nama, d: caranya, sudah(d): [berapa sekarang, berapa yang dibutuhkan]. Urutannya boleh diubah, tidak ada yang menyimpannya
export const LENCANA=[
  {id:'kayuh',n:'Kayuhan pertama',d:'Selesaikan satu balapan',s:d=>[d.main,1]},
  {id:'menang',n:'Menang perdana',d:'Menangkan satu balapan',s:d=>[d.menang,1]},
  {id:'dualima',n:'Langganan menang',d:'Menangkan 25 balapan',s:d=>[d.menang,25]},
  {id:'bersih',n:'Tanpa gores',d:'Sampai finis tanpa tabrakan',s:d=>[d.stat.bersih,1]},
  {id:'arus',n:'Secepat arus',d:'Balapan penuh di bawah 4 menit 20 detik',s:d=>[cepat(d)&&cepat(d)<=260?1:0,1]},
  {id:'gelanggang',n:'Juara gelanggang',d:'Raih satu piala',s:d=>[S.piala(d),1]},
  {id:'musim',n:'Penakluk musim',d:'Tamatkan satu Musim Pacu',s:d=>[d.musim.juara+d.musimTim.juara,1]},
  {id:'emas',n:'Medali emas',d:'Dapat emas di tantangan harian',s:d=>[d.harian.emas,1]},
  {id:'runtun',n:'Tujuh hari setia',d:'Main tantangan harian 7 hari berturut-turut',s:d=>[Math.max(d.stat.runtun,d.harian.runtun),7]},
  {id:'kompak',n:'Seirama',d:'Selesaikan 5 balapan main bareng',s:d=>[d.stat.bareng,5]},
  {id:'enam',n:'Enam roh',d:'Miliki semua jurus',s:d=>[d.roh.lv.filter(Boolean).length,d.roh.lv.length]},
  {id:'puncak',n:'Roh terkuat',d:'Naikkan satu jurus ke tingkat tertinggi',s:d=>[Math.max(...d.roh.lv),LVMAKS]},
  {id:'kolektor',n:'Kolektor',d:'Kumpulkan 12 barang hiasan',s:d=>[barang(d),12]},
  {id:'perahu',n:'Perahu kebanggaan',d:'Penuhi semua upgrade perahu',s:d=>[d.jalur.naik.reduce((a,b)=>a+b),J.UPG.length*J.BIAYA.length]},
  {id:'rajo',n:'Rajo Sungai',d:'Capai gelar tertinggi',s:d=>[J.gelar(d.jalur.total),J.GELAR.length-1]}];
export const lencana=d=>LENCANA.map(l=>{const[a,b]=l.s(d);return{...l,a:Math.min(a,b),b,buka:a>=b}});
export const ringkasan=d=>{d=S.rapikan(d);const x=xp(d);return{xp:x,...tingkat(x),gelar:J.gelar(d.jalur.total),main:d.main,menang:d.menang,rasio:d.main?Math.min(100,Math.round(100*d.menang/d.main)):0,piala:S.piala(d),juara:d.musim.juara+d.musimTim.juara,rekor:d.rekor,koin:d.jalur.koin,total:d.jalur.total,mutiara:d.roh.m,barang:barang(d),jurus:d.roh.lv.filter(Boolean).length,emas:d.harian.emas,runtun:d.harian.runtun,bersih:d.stat.bersih,bareng:d.stat.bareng,musim:d.musim.i,musimTim:d.musimTim.i,lencana:lencana(d).filter(l=>l.buka).length,avatar:d.avatar}};
