// ISI DI SINI: nama, link, dan akun dukunganmu. Hanya berkas ini yang perlu diubah.
//
// nama        muncul di menu Tentang. Kosong = tidak ditampilkan.
// github, instagram, facebook   isi nama akunnya saja ('namamu'), atau link lengkapnya.
// portofolio  alamat situsmu, lengkap dengan https://
// trakteer    dukungan dari Indonesia. Isi nama akunnya saja, atau link lengkap 'https://trakteer.id/namamu'.
// kofi        dukungan dari luar Indonesia. Isi 'namamu', atau 'https://ko-fi.com/namamu'.
//
// Yang kosong atau alamatnya salah tidak tampil ke pemain. Kalau trakteer dan kofi kosong, tombol "Dukung game ini" ikut hilang.
export const DEV={nama:'Jakijeki',versi:'0.9',github:'Dzakiudin',instagram:'jakijekiiii',facebook:'jakijekijuki',portofolio:'https://ahmad-dzakiudin.indevs.in',trakteer:'ahmad_dzakiudin',kofi:''};

// awal alamat, dan nama situsnya; portofolio boleh di situs mana saja
const TEMPAT={trakteer:'trakteer.id',kofi:'ko-fi.com',github:'github.com',instagram:'www.instagram.com',facebook:'www.facebook.com',portofolio:null};
// alamat https yang sah untuk satu akun, atau '' kalau belum diisi atau salah
export function alamat(jenis,isi=DEV[jenis]){const t=TEMPAT[jenis],s=String(isi||'').trim();if(!s||t===undefined)return'';
  if(!/^https?:/i.test(s))return t&&/^[\w.-]{1,60}$/.test(s)?`https://${t}/${s}`:'';
  try{const u=new URL(s.replace(/^http:/i,'https:')),polos=h=>h.replace(/^www\./,'');return u.username||u.password||t&&(polos(u.hostname)!==polos(t)||!/^\/[\w./-]+$/.test(u.pathname))?'':u.href}catch{return''}}
