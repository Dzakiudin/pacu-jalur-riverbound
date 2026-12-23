// Aturan maju dan mundur di Musim Pacu. Dipisah dari musim.js supaya server juga bisa memakainya: tidak menyentuh layar, Three.js, atau river.js.
// juara: hiasan [jenis, nomor] untuk juara tiap gelanggang. panjang: meter lintasannya, dicocokkan dengan sungai di uji/ekonomi.mjs
export const JUARA=[['hiasan',5],['hiasan',6],['hiasan',7],['warna',8],['hiasan',8]],PANJANG=[1258,1206,1252,1360,1656];
export const TAHUN=5,AKHIR=TAHUN*15-1;
const bulat=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.floor(x))):a;
// tempat di musim ditulis sebagai satu angka: tahun x 15 + gelanggang x 3 + babak
export const urai=i=>{i=bulat(i,0,AKHIR);return{i,y:i/15|0,g:(i%15)/3|0,b:i%3}};
export const rapikan=o=>{o=o&&typeof o==='object'?o:{};return{i:bulat(o.i,0,AKHIR),juara:bulat(o.juara,0,999),k:bulat(o.k,0,9)}};
// babak i dimenangkan. Mengembalikan simpanan baru dan apa yang didapat: gelanggang selesai, atau semusim penuh.
// Tahun terakhir diulang terus. Yang sudah lebih jauh (ikut musim teman) tidak mundur
export function menang(st,i){const q=urai(i),s=rapikan(st),gel=q.b===2,musim=gel&&q.g===4,ulang=musim&&q.y===TAHUN-1,n=ulang?q.y*15:q.i+1;return{st:{i:s.i===q.i?n:Math.max(s.i,n),juara:s.juara+(musim?1:0),k:0},gel,musim,ulang}}
export function kalah(st,i){const s=rapikan(st);return s.i===urai(i).i?{...s,k:Math.min(9,s.k+1)}:s}
// berapa gelanggang yang sudah dijuarai, dari semua musim
export const piala=st=>st.juara*5+urai(st.i).g;
export const roma=y=>['I','II','III','IV','V'][y];
