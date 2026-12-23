// Tantangan harian: satu potongan sungai yang sama untuk semua orang, ganti tiap pukul 00.00 UTC. Semua perahu sama kuat, tanpa upgrade.
// Berkas ini juga dipakai server, jadi tidak boleh menyentuh layar, Three.js, atau river.js. Angka ruasnya dicocokkan dengan sungai di uji/harian.mjs.
export const SEHARI=864e5,hari=(t=Date.now())=>Math.floor(t/SEHARI),sisa=(t=Date.now())=>SEHARI-t%SEHARI;
// dari, sampai, nomor wilayah di garis mulai dan garis finis (ZONE di river.js)
export const RUAS=[[0,1656,0,3],[420,1656,1,3],[1010,2330,1,3],[1604,2810,3,4],[2250,3530,3,5],[2860,4112,4,7],[4070,5400,7,9],[4570,5830,7,9],[4802,6060,8,9]];
const LANGIT=['','embun','saga','rawa','malam'],m=(a,b)=>((a%b)+b)%b,simpan=new Map();
// h: nomor hari. Hasilnya berbentuk sama dengan satu babak di musim.js, jadi game.js tidak perlu tahu bedanya
export function tantangan(h){if(simpan.has(h))return simpan.get(h);const[dari,sampai,za,zb]=RUAS[m(h*4+Math.floor(h/9),RUAS.length)],langit=LANGIT[m(h*2+Math.floor(h/5),5)],q=m(h*7+Math.floor(h/3),3);
  const G={n:'',dari,sampai,langit,za,zb},T={harian:h,i:-1,y:0,g:-1,b:0,G,dari,sampai,langit,rapat:[1.08,1,.93][q],angin:[.6,1,1.25][m(h,3)],benih:1009+m(h*31,9973),laju:0,jurus:{j:m(h*5+Math.floor(h/6),6),lv:3},lawan:{name:'',v:0,cut:[]}};if(simpan.size>9)simpan.clear();simpan.set(h,T);return T}

// ---------- rekaman bayangan: empat contoh per detik, tujuh huruf tiap contoh. Balapan 70 detik jadi sekitar 2.000 huruf
const A='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',I=Object.fromEntries([...A].map((c,i)=>[c,i])),N=7,HZ=4,KS=50,BIS=9.6;
const tulis=(v,n,mx)=>{v=Math.max(0,Math.min(mx,Math.round(v)));let s='';for(let i=0;i<n;i++){s=A[v&63]+s;v>>=6}return s},baca=(s,i,n)=>{let v=0;for(let k=0;k<n;k++)v=v*64+I[s[i+k]];return v};
export class Rekam{
  constructor(dari){this.dari=dari;this.L='';this.n=0}
  // dipanggil tiap langkah. o: {s,u,psi,ch}, ngebut, terbalik
  catat(t,o,ngebut,balik,akhir){if(t<0||!akhir&&t<this.n/HZ||this.n>2400)return;this.n++;this.L+=tulis((o.s-this.dari+20)*KS,3,262143)+tulis((o.u+32)*64,2,4095)+tulis((o.psi+.9)*35,1,63)+tulis((o.ch&3)+(ngebut?4:0)+(balik?8:0),1,63)}
}
export class Bayang{
  constructor(L,dari,waktu){this.L=L;this.waktu=waktu;this.n=L.length/N;this.P=Array.from({length:this.n},(_,i)=>({s:baca(L,i*N,3)/KS-20+dari,u:baca(L,i*N+3,2)/64-32,psi:baca(L,i*N+5,1)/35-.9,f:baca(L,i*N+6,1)}));this.o={s:dari,u:0,psi:0,ch:0,gs:0,ngebut:false,balik:false}}
  // tempatnya pada detik t. Contoh terakhir diambil tepat di garis finis
  di(t){const{P,n,o,waktu}=this,x=Math.max(0,t)*HZ,ak=n-1;let i=Math.min(ak-1,Math.floor(x));if(i<0)i=0;const a=P[i],b=P[Math.min(ak,i+1)],t0=i/HZ,t1=i+1>=ak?waktu:(i+1)/HZ,k=t1>t0?(Math.max(0,t)-t0)/(t1-t0):1,j=(a.f&3)!==(b.f&3)||Math.abs(b.u-a.u)>5,q=Math.max(0,k),e=Math.min(1,q);
    o.gs=t1>t0?Math.max(0,(b.s-a.s)/(t1-t0)):o.gs;o.s=q>1?b.s+Math.min(80,o.gs*(q-1)*(t1-t0)):a.s+(b.s-a.s)*e;o.u=j?e<.5?a.u:b.u:a.u+(b.u-a.u)*e;o.psi=a.psi+(b.psi-a.psi)*e;const f=(e<.5?a:b).f;o.ch=f&3;o.ngebut=!!(f&4);o.balik=!!(f&8);return o}
}
// rekaman dari orang lain diperiksa dulu: bentuknya benar, panjangnya cocok dengan waktunya, dan gerakannya mungkin
export function periksa(L,waktu,h){if(typeof L!=='string'||L.length%N||L.length>16800||!/^[\w-]+$/.test(L)||!(waktu>=20&&waktu<=600))return false;const n=L.length/N,T=tantangan(h);if(n<8||Math.abs(n-waktu*HZ-1.5)>2.5||(T.sampai-T.dari)/waktu>CEPAT)return false;const P=new Bayang(L,T.dari,waktu).P;if(Math.abs(P[0].s-T.dari)>6||P[n-1].s+BIS<T.sampai-3)return false;for(let i=1;i<n;i++){const d=P[i].s-P[i-1].s;if(!(d>-3&&d<22))return false}return true}
export const CEPAT=30; // rata-rata tercepat yang masih mungkin, m/dtk

// ---------- medali dan hadiah. Batas waktunya kelipatan waktu pelatih, yaitu pengemudi otomatis di sungai hari itu
export const MEDALI=['','perunggu','perak','emas'],BATAS={santai:[0,1.20,1.06,1.0],irama:[0,1.60,1.22,1.06]};
export const batas=(latih,kd)=>BATAS[kd].map(k=>k?Math.round(latih*k*10)/10:0);
export const medali=(waktu,B)=>waktu>0?waktu<=B[3]?3:waktu<=B[2]?2:waktu<=B[1]?1:0:0;
export const HADIAH={sampai:60,medali:[0,40,90,160],runtun:15,runtunMaks:7};
const bulat=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.floor(x))):a,dua=(o,f)=>[0,1].map(i=>f(Array.isArray(o)?o[i]:0));
// h: hari terakhir sampai finis, runtun: berapa hari berturut-turut, medali dan waktu terbaik hari itu [santai, irama], hm: medali tertinggi yang hadiahnya sudah diambil
export const rapikan=o=>{o=o&&typeof o==='object'?o:{};return{h:bulat(o.h,0,1e6),runtun:bulat(o.runtun,0,1e5),medali:dua(o.medali,x=>bulat(x,0,3)),waktu:dua(o.waktu,x=>Number.isFinite(x)&&x>=20&&x<=600?Math.round(x*1000)/1000:0),hm:bulat(o.hm,0,3),emas:bulat(o.emas,0,1e6)}};
export const kini=(st,h)=>st.h===h?st:{...st,medali:[0,0],waktu:[0,0],hm:0,runtun:st.h===h-1?st.runtun:0};
// satu tantangan selesai. Hadiah sampai dan runtun sekali sehari; hadiah medali hanya selisih dari medali yang sudah diambil
export function selesai(st,h,k,waktu,med){st=rapikan(st);if(h<st.h)return{st,sampai:0,runtun:0,medali:0,semua:0,baru:false};const pertama=st.h!==h,s=pertama?{...kini(st,h),h,runtun:kini(st,h).runtun+1}:{...st,medali:[...st.medali],waktu:[...st.waktu]},baru=!s.waktu[k]||waktu<s.waktu[k];if(baru)s.waktu[k]=waktu;s.medali[k]=Math.max(s.medali[k],med);
  const H=HADIAH,a=pertama?H.sampai:0,b=pertama?H.runtun*Math.min(H.runtunMaks,s.runtun-1):0,c=med>s.hm?H.medali[med]-H.medali[s.hm]:0;const hl=s.hm;if(med===3&&s.hm<3)s.emas++;s.hm=Math.max(s.hm,med);return{st:s,sampai:a,runtun:b,medali:c,semua:a+b+c,baru,hl}}
export function gabung(a,b){a=rapikan(a);b=rapikan(b);if(a.h!==b.h){const q=a.h>b.h?a:b;return{...q,emas:Math.max(a.emas,b.emas)}}const w=(x,y)=>x&&y?Math.min(x,y):x||y;return{h:a.h,runtun:Math.max(a.runtun,b.runtun),medali:a.medali.map((x,i)=>Math.max(x,b.medali[i])),waktu:a.waktu.map((x,i)=>w(x,b.waktu[i])),hm:Math.max(a.hm,b.hm),emas:Math.max(a.emas,b.emas)}}
// kode teman: 8 huruf, boleh dibagikan. Beda dengan kode akun yang rahasia
export const kodeTeman=s=>String(s??'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8),teman=L=>[...new Set((Array.isArray(L)?L:[]).map(kodeTeman).filter(k=>k.length===8))].slice(-30);
