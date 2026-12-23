// Koin, upgrade, dan semua barang hiasan milik pemain. Hanya data dan hitungan, tanpa gambar, supaya bisa diuji di Node.
// juara: nomor gelanggang di Musim Pacu. Barang itu tidak dijual, hanya didapat dengan menjuarai gelanggangnya.
// Menambah barang: tulis di akhir daftarnya. Urutannya disimpan di perangkat pemain, jadi jangan diacak atau dihapus.
export const KATALOG={
  warna:[
    {n:'Merah',h:0,c:{base:'#b8161c',dark:'#3a0a0c',gold:'#ffc21a',light:'#fff2cf'}},
    {n:'Hijau',h:300,c:{base:'#1f8a4c',dark:'#0b2e1c',gold:'#ffd24a',light:'#f4ffe6'}},
    {n:'Biru',h:300,c:{base:'#2f74c9',dark:'#0f2447',gold:'#ffd24a',light:'#f2f8ff'}},
    {n:'Kuning',h:500,c:{base:'#e8b21c',dark:'#4a1a0a',gold:'#a3181c',light:'#7a1015'}},
    {n:'Putih gading',h:500,c:{base:'#efe4cc',dark:'#5e1a14',gold:'#c08a18',light:'#8c1216'}},
    {n:'Ungu',h:800,c:{base:'#6a2c91',dark:'#1e0a2e',gold:'#ffc84a',light:'#f8ecff'}},
    {n:'Merah muda',h:900,c:{base:'#de5a8e',dark:'#5c1234',gold:'#ffe9a8',light:'#fff6fa'}},
    {n:'Hitam',h:1200,c:{base:'#1b181d',dark:'#070608',gold:'#ffc21a',light:'#fff2cf'}},
    {n:'Badai',h:0,juara:3,c:{base:'#2b8c93',dark:'#0a2028',gold:'#8ff5e2',light:'#f0fffb'}}],
  ukiran:[
    {n:'Pucuk Rebung',d:'Tunas bambu',h:0,id:'rebung'},
    {n:'Awan Larat',d:'Awan berarak',h:400,id:'awan'},
    {n:'Siku Keluang',d:'Siku kelelawar',h:400,id:'siku'},
    {n:'Itik Pulang Petang',d:'Barisan itik',h:700,id:'itik'},
    {n:'Tampuk Manggis',d:'Kelopak manggis',h:700,id:'manggis'},
    {n:'Sisik Nago',d:'Sisik naga',h:1500,id:'sisik'}],
  kru:[
    {n:'Merah',h:0,c:{shirt:'#a5161d',shirt2:'#d59a1a',ikat:'#ffc21a',ikat2:'#fff2cf'}},
    {n:'Kuning',h:350,c:{shirt:'#e2a51a',shirt2:'#a5161d',ikat:'#a5161d',ikat2:'#fff2cf'}},
    {n:'Hijau',h:350,c:{shirt:'#1d7f48',shirt2:'#e9dcae',ikat:'#ffd24a',ikat2:'#f4ffe6'}},
    {n:'Biru',h:350,c:{shirt:'#2660c4',shirt2:'#f0e8d6',ikat:'#ffffff',ikat2:'#ffd24a'}},
    {n:'Putih gading',h:600,c:{shirt:'#ece3d0',shirt2:'#a5161d',ikat:'#a5161d',ikat2:'#c08a18'}},
    {n:'Hitam',h:900,c:{shirt:'#242027',shirt2:'#c99a1c',ikat:'#ffc21a',ikat2:'#b8161c'}},
    {n:'Ungu',h:1200,c:{shirt:'#74309a',shirt2:'#e0b83c',ikat:'#ffd24a',ikat2:'#f8ecff'}}],
  penari:[
    {n:'Hitam',h:0,c:{dance:'#17131a',tan:'#b8161c',kain:'#ffc21a'}},
    {n:'Merah',h:500,c:{dance:'#a5161d',tan:'#ffc21a',kain:'#e9b93a'}},
    {n:'Putih gading',h:500,c:{dance:'#efe6d4',tan:'#a5161d',kain:'#b8161c',glass:null}},
    {n:'Biru',h:800,c:{dance:'#1f4fa8',tan:'#ffd24a',kain:'#e8dcc0'}},
    {n:'Emas',h:2500,c:{dance:'#e3a91c',tan:'#b8161c',kain:'#a5161d'}}],
  hiasan:[
    {n:'Polos',h:0,id:''},
    {n:'Umbul-umbul',h:600,id:'umbul'},
    {n:'Payung kuning',h:900,id:'payung'},
    {n:'Lampion',h:1500,id:'lampion'},
    {n:'Kepala naga',h:3000,id:'naga'},
    {n:'Ikat padi',h:0,juara:0,id:'padi'},
    {n:'Naga emas',h:0,juara:1,id:'nagaemas'},
    {n:'Pita angin',h:0,juara:2,id:'pita'},
    {n:'Mahkota Narosa',h:0,juara:4,id:'mahkota'}],
  // efek dayung: percikan di ujung dayung tiap kayuhan. id: warna bara di fx.js, 'kertas' = kertas warna. Hanya hiasan
  efek:[
    {n:'Air sungai',h:0,id:''},
    {n:'Buih salju',h:600,id:'putih'},
    {n:'Percik emas',h:800,id:'emas'},
    {n:'Arus biru',h:900,id:'air'},
    {n:'Daun giok',h:900,id:'giok'},
    {n:'Bara api',h:1600,id:'bara'},
    {n:'Kertas pesta',h:1800,id:'kertas'},
    {n:'Kabut ungu',h:2600,id:'ungu'}]};
export const JENIS=Object.keys(KATALOG);
// upgrade: lima tingkat, harga per tingkat. Pengaruhnya diatur NAIK di game.js, urutannya sama
export const UPG=[{n:'Dayung',d:'Tiap kayuhan mendorong lebih kuat'},{n:'Tenaga',d:'Ngebut lebih lama, terisi lebih cepat'},{n:'Kemudi',d:'Perahu lebih cepat berbelok'},{n:'Lambung',d:'Tabrakan tidak terlalu memperlambat'}],BIAYA=[150,300,550,900,1400];
export const GELAR=[[0,'Anak Tepian'],[1500,'Pendayung'],[5000,'Tukang Onjai'],[12000,'Jagoan Gelanggang'],[25000,'Rajo Sungai']];
export const gelar=t=>{let i=0;while(i<GELAR.length-1&&t>=GELAR[i+1][0])i++;return i};
const bulat=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.floor(x))):a;
export const AWAL=300;
// simpanan yang rusak atau dari versi lama selalu jadi bentuk yang sah
export function rapikan(o){o=o&&typeof o==='object'?o:{};const p={},pk={};for(const j of JENIS){const n=KATALOG[j].length;p[j]=[...new Set([0,...(Array.isArray(o.punya?.[j])?o.punya[j]:[])])].filter(i=>Number.isInteger(i)&&i>=0&&i<n);pk[j]=p[j].includes(o.pakai?.[j])?o.pakai[j]:0}
  const koin=o.koin===undefined?AWAL:bulat(o.koin,0,1e7);return{koin,total:bulat(o.total??0,0,1e8),naik:UPG.map((_,i)=>bulat(o.naik?.[i],0,BIAYA.length)),punya:p,pakai:pk,nama:typeof o.nama==='string'?o.nama.slice(0,14):''}}
// barang nomor i dari jenis j, atau undefined. Jenis dan nomor bisa datang dari pemain, jadi nama seperti 'constructor' harus gagal di sini
export const barang=(j,i)=>JENIS.includes(j)&&Number.isInteger(i)?KATALOG[j][i]:undefined;
export const punya=(s,j,i)=>JENIS.includes(j)&&s.punya[j].includes(i);
// kelas kelangkaan, untuk warna dan label di layar: 0 biasa, 1 langka, 2 sakti, 3 hadiah juara
export const kelasBarang=(j,i)=>{const b=barang(j,i);return!b?0:b.juara!==undefined?3:b.h>=1500?2:b.h>=700?1:0};
// h: harga khusus (penawaran harian), kalau ada
export function beli(s,j,i,h=barang(j,i)?.h){const b=barang(j,i);if(!b||b.juara!==undefined||punya(s,j,i)||!(h>=0)||s.koin<h)return false;s.koin-=h;s.punya[j].push(i);s.pakai[j]=i;return true}
export const pasang=(s,j,i)=>punya(s,j,i)&&(s.pakai[j]=i,true);
// hadiah juara: langsung jadi milik pemain. false kalau sudah punya
export function beri(s,j,i){if(!barang(j,i)||punya(s,j,i))return false;s.punya[j].push(i);return true}
export const harga=(s,i)=>BIAYA[s.naik[i]]??null;
export function naikkan(s,i){const h=harga(s,i);if(h===null||s.koin<h)return false;s.koin-=h;s.naik[i]++;return true}
// ada yang bisa dibeli sekarang? untuk tanda di menu
export const adaBaru=s=>UPG.some((_,i)=>harga(s,i)!==null&&harga(s,i)<=s.koin)||JENIS.some(j=>KATALOG[j].some((b,i)=>b.juara===undefined&&!punya(s,j,i)&&b.h<=s.koin));
// hadiah satu balapan: aura jadi koin, ditambah bonus. putaran: berapa kali semua lawan sudah dikalahkan.
// otomatis: di kendali Santai jogetnya jalan sendiri, jadi auranya lebih murah daripada aura yang didapat dengan Irama
// musim: balapannya cuma seperlima panjang biasa, jadi hadiah menangnya lebih kecil, ditambah hadiah juara gelanggang dan juara musim
export const HAD={aura:130,otomatis:500,batas:400,menang:250,putaran:75,bersih:60,sampai:40,musim:{menang:[80,100,130],tahun:20,bersih:20,sampai:20,gel:200,musim:500}};
export function hadiah({aura=0,menang=false,hits=9,putaran=0,otomatis=false,tiba=true,musim=null}){const a=Math.min(HAD.batas,Math.round(Math.max(0,aura)/(otomatis?HAD.otomatis:HAD.aura)))||0,Q=musim?HAD.musim:HAD,m=menang?(musim?Q.menang[musim.b]+Q.tahun*musim.y:Q.menang+Q.putaran*putaran):0,b=tiba&&hits<1?Q.bersih:0,s=tiba?Q.sampai:0,g=musim&&menang&&musim.b===2?Q.gel:0,k=g&&musim.g===4?Q.musim:0;return{sampai:s,aura:a,menang:m,bersih:b,gel:g,musim:k,semua:s+a+m+b+g+k}}
// penampilan dalam bentuk ringkas untuk dikirim ke teman, dan sebaliknya. Kiriman orang selalu diperiksa
export const ringkas=s=>JENIS.map(j=>s.pakai[j]);
export const baca=a=>JENIS.map((j,i)=>Array.isArray(a)?bulat(a[i],0,KATALOG[j].length-1):0);
// gabungkan penampilan pemain dengan warna dasar perahunya. Bawaan (0) memakai warna dasar itu, supaya perahu di main bareng tetap beda-beda
export function dandan(dasar,a,nama=''){const[w,u,k,p,h,e]=baca(a),K=KATALOG;return{name:nama||dasar.name,ukir:K.ukiran[u].id,hias:K.hiasan[h].id,efek:K.efek[e].id,c:{...dasar.c,...(w?K.warna[w].c:{}),...(k?K.kru[k].c:{}),...(p?K.penari[p].c:{})}}}
// susunan main bareng: tidak ada dua lambung yang warnanya mirip. Yang memilih warna didahulukan, sisanya memakai warna dasar atau warna lain yang masih bebas
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mirip=(a,b)=>{const p=rgb(a),q=rgb(b);return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<95};
export function dandanSemua(dasar,L){const A=L.map(x=>baca(x?.a)),T=[],pakai=[];
  for(const pilih of[true,false])A.forEach((a,i)=>{if(!!a[0]!==pilih)return;let t=null;for(const w of[a[0],0,...KATALOG.warna.keys()].filter((w,k)=>k<2||KATALOG.warna[w].juara===undefined)){t=dandan(dasar[i],[w,...a.slice(1)],L[i]?.nama);if(!pakai.some(b=>mirip(b,t.c.base)))break}pakai.push(t.c.base);T[i]=t});return T}
