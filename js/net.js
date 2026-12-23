// Main bareng: menyambungkan pemain, ruang, siapa memimpin, dan jam bersama.
// Tiap pemain hanya menyiarkan keadaannya sendiri; yang diterima dari orang lain selalu dianggap belum tentu benar.
const now=()=>performance.now(),N=x=>Number.isFinite(x)?x:0,ABC='BCDFGHJKMNPQRSTVWXZ23456789';
export const cleanName=s=>String(s??'').replace(/[\p{C}\s]+/gu,' ').trim().slice(0,14);
export const cleanCode=s=>String(s??'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4);

// ---------- dua jalur sambungan dengan bentuk yang sama: {id, set(obj), peers(), ok()}
async function viaClaude(){const room=await window.claude.use('room');if(!room)return null;let dead=false;const t={id:null,set:o=>room.presence(o).catch(()=>{}),peers:()=>room.peers().filter(p=>p.kind==='viewer'&&!p.sameTab).map(p=>({id:p.peer,p:p.presence})),ok:()=>!dead&&room.connected()};
  return new Promise(done=>{const see=()=>{const m=room.peers().find(p=>p.sameTab);if(m&&!t.id){t.id=m.peer;done(t)}};room.onPeers(see,()=>{dead=true;done(null)});setTimeout(()=>{see();if(!t.id){dead=true;done(null)}},15000)})}
async function viaServer(){const id=Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join(''),key=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2),P=new Map();let open=false,busy=false,next=null;
  const send=async()=>{if(busy||!next)return;busy=true;const b=next;next=null;try{await fetch('net',{method:'POST',body:JSON.stringify({id,key,p:b})})}catch{}busy=false;if(next)send()};let full={};
  const t={id,set(o){full={...full,...o};next=full;send()},peers:()=>[...P].map(([id,p])=>({id,p})),ok:()=>open};
  return new Promise(done=>{const es=new EventSource(`net?id=${id}&key=${key}`);es.onopen=()=>{open=true;P.clear();if(Object.keys(full).length){next=full;send()}done(t)};es.onerror=()=>{open=false;if(es.readyState===2)done(null)};es.onmessage=e=>{const m=JSON.parse(e.data);m.p?P.set(m.id,m.p):P.delete(m.id)};setTimeout(()=>{if(!open){es.close();done(null)}},6000)})}
export const connect=()=>(window.claude?.use?viaClaude():viaServer()).catch(()=>null);

// cara main: 'tim' = perahu masing-masing lawan bos, 'satu' = berdua per perahu lawan bos, 'adu' = saling lomba,
// 'awak' = berempat di satu perahu, tiap orang satu peran (awak.js),
// 'musim' = seperti 'tim', tapi yang dilawan babak Musim Pacu milik pemimpin ruang
const MODES=['tim','awak','satu','adu','musim'],babak=x=>Math.max(0,Math.min(74,N(x)|0));
export class Party{
  constructor(tr){this.t=tr;this.code=null;this.name='';this.lead=false;this.ord=[];this.mode='tim';this.sw=[0,0];this.lv=0;this.ms=0;this.mk=0;this.pr=null;this.S=null;this.rtt=new Map();this.echo={};this.seen=new Map();this.at=new Map();this.body=null;this.gone=new Map();this.timer=setInterval(()=>this.tick(),66);this.c=0}
  close(){this.leave();clearInterval(this.timer)}
  // orang yang satu ruang. Yang hilang sebentar tetap dihitung 4 detik supaya putus sesaat tidak merusak balapan
  others(){if(!this.code)return[];const t=now(),L=this.t.peers().filter(q=>q.p&&q.p.r===this.code);for(const q of L)this.gone.set(q.id,{q,t});for(const[id,g]of this.gone){if(t-g.t>4000)this.gone.delete(id);else if(!L.some(q=>q.id===id))L.push(g.q)}return L}
  rooms(){const m=new Map();for(const{p}of this.t.peers()){const c=cleanCode(p?.r);if(c.length!==4)continue;const g=m.get(c)||{code:c,n:0,who:''};g.n++;if(p.h)g.who=cleanName(p.nm);m.set(c,g)}return[...m.values()]}
  leaderId(){const L=this.others(),h=L.filter(q=>q.p.h).map(q=>q.id);if(this.lead)h.push(this.t.id);return(h.length?h:[this.t.id,...L.map(q=>q.id)]).sort()[0]}
  get isLead(){return!!this.code&&this.leaderId()===this.t.id}
  nameOf(id){return id===this.t.id?this.name:cleanName((this.others().find(q=>q.id===id)||this.gone.get(id)?.q)?.p.nm)||'Teman'}
  get lobby(){const me=this.isLead,p=me?this:this.others().find(q=>q.id===this.leaderId())?.p.L||{};const all=[this.t.id,...this.others().map(q=>q.id)],ord=(Array.isArray(p.ord)?p.ord:[]).filter(x=>all.includes(x));return{lv:Math.min(14,Math.abs(N(p.lv)|0)),ms:babak(p.ms),mk:Math.min(9,babak(p.mk)),mode:MODES.includes(p.mode)?p.mode:'tim',sw:[p.sw?.[0]?1:0,p.sw?.[1]?1:0],ord:[...ord,...all.filter(x=>!ord.includes(x)).sort()].slice(0,4)}}
  // susunan perahu: [[pendayung, penari], ...]; kalau sendirian di perahu, dua-duanya orang yang sama
  boats(l=this.lobby){if(l.mode==='awak')return[this.peran(l)];if(l.mode!=='satu')return l.ord.map(a=>[a,a]);const B=[];for(let i=0;i<l.ord.length;i+=2){const a=l.ord[i],b=l.ord[i+1]??a;B.push(l.sw[i>>1]?[b,a]:[a,b])}return B}
  // siapa memegang peran apa, urutannya seperti PERAN di awak.js; '' = belum ada orangnya. Yang memilih sendiri didahulukan
  peran(l=this.lobby){const P=['','','',''],sisa=[],mau=id=>{const w=id===this.t.id?this.pr:this.others().find(q=>q.id===id)?.p.pr;return Number.isInteger(w)&&w>=0&&w<4?w:null};for(const id of l.ord){const w=mau(id);if(w!==null&&!P[w])P[w]=id;else sisa.push(id)}for(const id of sisa)P[P.indexOf('')]=id;return P}
  // penampilan perahu seseorang: {a: pilihan hiasan, n: nama jalur, g: gelar}. Isinya diperiksa lagi di jalur.js
  jalurOf(id){const j=id===this.t.id?this.jl:(this.others().find(q=>q.id===id)||this.gone.get(id)?.q)?.p.jl;return{a:Array.isArray(j?.a)?j.a:[],n:cleanName(j?.n),g:Math.max(0,Math.min(4,N(j?.g)|0)),p:Math.max(0,Math.min(999,N(j?.p)|0)),u:[0,1,2,3].map(i=>Math.max(0,Math.min(5,N(j?.u?.[i])|0)))}}
  create(){let c='';for(const b of crypto.getRandomValues(new Uint8Array(4)))c+=ABC[b%ABC.length];this.enter(c,true);return c}
  async join(c){for(let i=0;i<16;i++){const n=this.t.peers().filter(q=>q.p?.r===c).length;if(n>=4)return'full';if(n){this.enter(c,false);return'ok'}await new Promise(r=>setTimeout(r,250))}return'none'}
  enter(c,lead){this.code=c;this.lead=lead;this.ord=[this.t.id];this.mode='tim';this.sw=[0,0];this.pr=null;this.S=null;this.done=null;this.gone.clear();this.tick(true)}
  leave(){this.code=null;this.lead=false;this.S=null;this.body=null;this.tick(true)}
  start(lv){if(!this.isLead)return;this.S={id:Math.random().toString(36).slice(2,9),t0:Math.round(now()+7200),seed:Math.random()*1e6|0,lv:lv|0,m:this.mode,ms:this.ms,mk:this.mk,bt:this.boats()};this.tick(true)}
  // aba-aba dari pemimpin, sudah diubah ke jam perangkat ini. null kalau belum ada
  call(){let S,off=0;if(this.isLead)S=this.S;else{const id=this.leaderId(),p=this.others().find(q=>q.id===id)?.p;S=p?.S;off=this.offset(id);if(off===null)return null}
    if(!S||typeof S.id!=='string'||S.id===this.done||!Array.isArray(S.bt))return null;const bt=S.bt.slice(0,4).filter(b=>Array.isArray(b)&&b.length===(S.m==='awak'?4:2)&&b.every(x=>typeof x==='string'));if(!bt.some(b=>b.includes(this.t.id)))return null;return{id:S.id,t0:N(S.t0)-off,seed:N(S.seed)|0,lv:Math.min(14,Math.abs(N(S.lv)|0)),tim:S.m!=='adu',awak:S.m==='awak',ms:S.m==='musim'?babak(S.ms):null,mk:Math.min(9,babak(S.mk)),bt}}
  // selisih jam orang itu dengan jam sini, dari sampel dengan bolak-balik tercepat
  offset(id){const a=this.rtt.get(id);return a?.length?a.reduce((x,y)=>y[0]<x[0]?y:x)[1]:null}
  ping(id){const a=this.rtt.get(id);return a?.length?Math.min(...a.map(x=>x[0])):null}
  state(id){const p=this.others().find(q=>q.id===id)?.p;return p&&p.b&&typeof p.b==='object'?p.b:null}
  // saat balapan, orang yang diam 6 detik dianggap keluar walau sambungannya belum dilaporkan putus
  here(id){return id===this.t.id||this.others().some(q=>q.id===id)&&(!this.body||now()-(this.at.get(id)??now())<6000)}
  tick(force){const t=now(),L=this.others();for(const{id,p}of L){if(this.seen.get(id)===p.n)continue;this.seen.set(id,p.n);this.at.set(id,t);this.echo[id]=[N(p.n),Math.round(t)];const e=p.e?.[this.t.id];if(Array.isArray(e)){const r=(t-N(e[0]))-(N(p.n)-N(e[1]));if(r>-5&&r<4000){const a=this.rtt.get(id)||[];a.push([r,((N(e[1])-N(e[0]))+(N(p.n)-t))/2]);if(a.length>40)a.shift();this.rtt.set(id,a)}}}
    for(const id in this.echo)if(!L.some(q=>q.id===id))delete this.echo[id];
    if(this.code&&!this.lead&&this.leaderId()===this.t.id){const l=this.last||{};this.lead=true;Object.assign(this,{mode:l.mode||'tim',sw:l.sw||[0,0],ord:l.ord||[this.t.id]})}
    if(this.code&&this.lead&&this.leaderId()!==this.t.id)this.lead=false;
    if(this.code){this.last=this.lobby;if(this.lead)this.ord=this.last.ord}
    if(!force&&!this.body&&++this.c%3)return;
    this.t.set({r:this.code,nm:this.name||null,jl:this.code?this.jl||null:null,pr:this.code?this.pr:null,h:this.lead?1:null,n:Math.round(t),e:this.code?{...this.echo}:null,L:this.lead?{mode:this.mode,sw:this.sw,ord:this.ord,lv:this.lv,ms:this.ms,mk:this.mk}:null,S:this.lead&&this.S?this.S:null,b:this.body?this.body():null})}
}
