// Pembelian mutiara dengan uang asli. BELUM AKTIF: selama PENYEDIA null, pemain tidak melihat tombol apa pun.
// Cara menyalakan dan yang wajib dibereskan lebih dulu ada di catatan "Rilis ke Toko" (folder pacu jalur memory/Panduan).
//
// Sebelum dinyalakan:
// 1. Kunci pembayaran dan pemeriksaan bukti beli harus di server, bukan di berkas ini. Semua orang bisa membaca berkas ini.
// 2. Mutiara yang dibeli harus ditambahkan oleh server, sesudah bukti belinya diperiksa. Saldo, belanja, dan isi peti sudah dihitung di server (server/akun.mjs),
//    tapi perintah untuk menambah mutiara dari pembelian memang belum dibuat. Jangan menambahnya dari game.
//
// Bentuk penyedia: { paket(): [{id, m, harga}], beli(id): Promise<{m} | {batal:true} | null> }
// harga adalah tulisan yang sudah jadi dari toko (misalnya "Rp15.000"), supaya mata uang dan pajaknya benar di tiap negara.
export const PENYEDIA=null;
// isi paket yang disarankan. id harus sama dengan id produk di Play Console atau Steamworks
export const PAKET=[{id:'mutiara_50',m:50},{id:'mutiara_160',m:160},{id:'mutiara_350',m:350},{id:'mutiara_900',m:900}];
export const siap=()=>!!PENYEDIA,paket=()=>PENYEDIA?PENYEDIA.paket():[];
export async function beli(id){if(!PENYEDIA)return null;try{return await PENYEDIA.beli(id)}catch{return null}}
