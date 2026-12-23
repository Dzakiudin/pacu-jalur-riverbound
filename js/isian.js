// Pemeriksaan isian akun: nama, email, dan sandi. Dipakai layar (langsung saat mengetik) dan server (yang menentukan).
// Tiap fungsi mengembalikan '' kalau benar, atau kode kesalahannya. Tulisannya ada di layar-akun.js.
export const NAMA=[3,14],SANDI=[8,128];
export const rapiNama=s=>String(s??'').normalize('NFC').replace(/[\p{C}\s]+/gu,' ').trim().slice(0,NAMA[1]);
export const rapiEmail=s=>String(s??'').trim().toLowerCase();
export function periksaNama(s){s=rapiNama(s);if([...s].length<NAMA[0])return'nama pendek';if(!/^[\p{L}\p{M}\p{N} ._'-]+$/u.test(s)||!/[\p{L}\p{N}].*[\p{L}\p{N}]/u.test(s))return'nama huruf';return''}
export function periksaEmail(s){s=rapiEmail(s);if(!s)return'email kosong';return s.length<=254&&/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(s)&&!/^\.|\.\.|\.@/.test(s)?'':'email bentuk'}
// sandi yang paling sering dipakai orang, dan yang gampang ditebak dari nama game ini
const MUDAH=new Set('password password1 password12 password123 passw0rd p@ssw0rd p@ssword 12345678 123456789 1234567890 87654321 987654321 0987654321 11111111 00000000 88888888 qwertyui qwerty12 qwerty123 qwertyuiop 1q2w3e4r 1q2w3e4r5t zaq12wsx asdfghjkl asdfasdf abcd1234 abc12345 abcdefgh iloveyou sunshine princess football baseball superman pokemon1 letmein1 welcome1 admin123 adminadmin rahasia1 rahasia123 sayangku sayang123 bismillah bismillah1 alhamdulillah indonesia indonesia1 indonesia123 garuda123 jakarta1 bandung1 merdeka1 merdeka45 akucinta akusayang doraemon naruto123 pacujalur pacujalur1 pacujalur123 kuansing kuantansingingi telukkuantan'.split(' '));
export function periksaSandi(s,{email='',nama=''}={}){s=String(s??'');if([...s].length<SANDI[0])return'sandi pendek';if(s.length>SANDI[1])return'sandi panjang';const k=s.toLowerCase();
  if(MUDAH.has(k)||/^(.{1,3})\1+$/.test(k)||beruntun(k))return'sandi mudah';const e=rapiEmail(email),n=rapiNama(nama).toLowerCase();if(k===e||e&&k===e.split('@')[0]||n&&k===n)return'sandi mirip';return''}
const beruntun=k=>{for(const d of[1,-1]){let ok=true;for(let i=1;i<k.length&&ok;i++)ok=k.charCodeAt(i)-k.charCodeAt(i-1)===d;if(ok)return true}return false};
// 0 sampai 4, untuk batang kekuatan sandi di layar. Panjang lebih berpengaruh daripada campuran hurufnya
export function kuatSandi(s,o){s=String(s??'');if(!s)return 0;if(periksaSandi(s,o))return 1;const j=[/[a-z]/,/[A-Z]/,/\d/,/[^A-Za-z\d]/].filter(r=>r.test(s)).length,n=s.length+(j-1)*2+Math.min(4,new Set(s).size/4);return n>=20?4:n>=14?3:2}
