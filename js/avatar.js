// Gambar profil pemain. Dipilih dari dua belas gambar yang dibuat game sendiri, jadi tidak ada foto yang diunggah dan tidak ada yang perlu disaring.
import {KATALOG} from './jalur.js';import {ikon,motif} from './ukiran.js';
const LATAR=['#7a1519','#1d5a4a','#8a5a12','#214a7a','#5a2a72'],simpan=new Map(),C={base:'#5e1418',dark:'#2a0d0c',gold:'#ffc21a',light:'#fff2cf'};
function lukis(i){const u=128,c=document.createElement('canvas');c.width=c.height=u;const g=c.getContext('2d'),r=g.createRadialGradient(u/2,u*.38,6,u/2,u/2,u*.72);
  if(i<10){const penari=i<5,b=(penari?KATALOG.penari:KATALOG.kru)[penari?i:i-4],q=document.createElement('canvas');q.width=256;q.height=88;ikon(q.getContext('2d'),256,penari?'penari':'kru',b,C,LATAR[i%5]);const w=penari?72:46,y=penari?0:4;g.drawImage(q,128-w/2,y,w,w,0,0,u,u)}
  else{g.fillStyle=LATAR[i===10?0:1];g.fillRect(0,0,u,u);g.save();const m=i===10?'manggis':'itik',k=i===10?1.9:1.75;g.translate(u/2,u/2);g.scale(k,k);g.translate(i===10?-48:-94,-46);motif(g,m,192,{...C,base:LATAR[i===10?0:1]});g.restore()}
  r.addColorStop(0,'#fff0');r.addColorStop(1,'#1c0a0899');g.fillStyle=r;g.fillRect(0,0,u,u);return c}
// kanvas baru untuk satu avatar, ukuran di layar diatur CSS (.ava)
export function avatar(i,c='ava'){i=Number.isInteger(i)&&i>=0&&i<12?i:0;if(!simpan.has(i))simpan.set(i,lukis(i));const e=document.createElement('canvas');e.width=e.height=128;e.className=c;e.setAttribute('aria-hidden','true');e.getContext('2d').drawImage(simpan.get(i),0,0);return e}
