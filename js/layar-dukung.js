// Kotak "Dukung game ini": pilih Trakteer (Indonesia) atau Ko-fi (luar Indonesia). Alamatnya diatur di pengembang.js.
// Game tidak pernah menerima uang atau data pembayaran: tombolnya hanya membuka halaman resmi Trakteer atau Ko-fi di tab baru.
import {tr,lang} from './bahasa.js';import {$,el,dialog,lambang,salin,toast} from './antarmuka.js';import {DEV,alamat} from './pengembang.js';
const CARA=[{id:'trakteer',n:'Trakteer',w:()=>tr('Dari Indonesia'),d:()=>tr('Bayar dengan QRIS, e-wallet, atau transfer bank.')},{id:'kofi',n:'Ko-fi',w:()=>tr('Dari luar Indonesia'),d:()=>tr('Bayar dengan PayPal atau kartu.')}];
// Nama pengembang dan linknya di menu Tentang. Semua link dibuka di tab baru supaya game tidak tertutup.
const LINK=[['github','GitHub'],['instagram','Instagram'],['facebook','Facebook'],['portofolio','Portofolio']];
export function isiTentang(isi=DEV){const L=LINK.map(([k,n])=>[k,n,alamat(k,isi[k])]).filter(x=>x[2]);$('pgb').hidden=!isi.nama&&!L.length;$('oleh').hidden=!isi.nama;$('oleh').textContent=tr('Dibuat oleh {n}',{n:isi.nama});$('ver').textContent=tr('Versi {v}',{v:isi.versi});
  $('tautan').replaceChildren(...L.map(([k,n,url])=>{const a=el('a'),li=el('li');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(lambang(k,24),el('span',n==='Portofolio'?tr('Portofolio'):n));li.append(a);return li}))}
export function layarDukung({isi=DEV}={}){const ada=()=>CARA.map(c=>({...c,url:alamat(c.id,isi[c.id])})).filter(c=>c.url);
  function buka(){let L=ada();if(!L.length)return;if(lang!=='id')L=[...L].reverse();let kini=L[0];const G=el('div',null,'dukung');G.setAttribute('role','radiogroup');G.setAttribute('aria-label',tr('Pilih cara mendukung'));const tanda=()=>{for(const b of G.children)b.setAttribute('aria-checked',b.dataset.c===kini.id)};
    for(const c of L){const b=el('button',null,'opt');b.dataset.c=c.id;b.setAttribute('role','radio');b.append(el('small',c.w()),el('b',c.n),el('span',c.d()));b.onclick=()=>{kini=c;tanda();D.isi(I,T())};G.append(b)}
    const I=[el('p',tr('Pacu Jalur: Riverbound gratis dimainkan. Kalau kamu suka, dukunganmu membantu game ini terus dikembangkan.')),G,el('p',tr('Pembayaran diproses di halaman resmi mereka. Dukungan ini sukarela, dan tidak menambah koin atau mutiara.'),'ket')],T=()=>[{t:tr('Buka {n}',{n:kini.n}),ikon:'hati',aksi(){window.open(kini.url,'_blank','noopener,noreferrer');toast(tr('Terima kasih sudah mendukung Pacu Jalur: Riverbound!'),'berhasil')}},{t:tr('Salin link'),kelas:'alt',aksi(){salin(kini.url,tr('Link tersalin.'));return false}},{t:tr('Tutup'),kelas:'alt'}];
    const D=dialog({judul:tr('Dukung game ini'),isi:I,tombol:T(),kelas:'lebar'});tanda()}
  function tampil(){$('dukung').hidden=$('dkg').hidden=!ada().length}
  $('dukung').onclick=buka;$('dukung2').onclick=buka;tampil();return{buka,tampil}}
