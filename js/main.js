// Merangkai semuanya: dunia, kamera, masukan, tampilan angka, dan urutan permainan.
import * as THREE from 'three';
import {patch,Cahaya} from './cahaya.js';
patch();
import {LEN,ZONE,BR,MK,place,heading,halfW,wy,wave,rough,rate,cave,shift,clamp,mix,sst,damp,sin,cos,PI,abs,min,max} from './river.js';
import {PERAN,MUDI,DAYUNG,TARI,TIMBO,LAMA_ABA} from './awak.js';
import {GFX,choose} from './gambar.js';import {Tanah} from './tanah.js';import {Water} from './water.js';import {Land} from './land.js';import {Halang} from './halang.js';import {Boat,HL,PROW} from './boat.js';import {loadPeople} from './people.js';import {A,loadAlam} from './alam.js';import {Fx} from './fx.js';import {Post} from './post.js';import {Sound} from './audio.js';import {tr,angka,koma,catat,setLang,tebak,lang} from './bahasa.js';import {Party,connect,cleanName,cleanCode} from './net.js';import {Race,ME,RIVALS,CREW,BOSS,beatTime,beatAt,pilot,lawan,lanjut} from './game.js';import * as J from './jalur.js';import * as M from './musim.js';import {pita} from './ukiran.js';import {peta,piala,medali} from './peta.js';import {Akun} from './akun.js';import {Roh} from './roh.js';import {Adegan,rupaJurus,potret} from './adegan.js';import {JURUS,KELAS,bacaKode} from './jurus.js';import * as P from './peti.js';import {KUASA} from './bos.js';import * as HR from './harian.js';import {layarHarian,besar} from './layar-harian.js';import {PetiRoh} from './peti3d.js';
import {$,el,TENANG,bunyi,suara,kunciDialog,toast,salin} from './antarmuka.js';import {layarMasuk,SALAH} from './layar-masuk.js';import {layarAkun} from './layar-akun.js';import {layarToko} from './layar-toko.js';import {layarDukung,isiTentang} from './layar-dukung.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),H=location.hash+location.search;
const touch=matchMedia('(pointer:coarse)').matches;
// setelan milik perangkat ini: bahasa, suara, gambar, kendali. Progres pemain tidak di sini, semuanya di akun.data
const store={get(k,d){try{return JSON.parse(localStorage.getItem('pacu.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('pacu.'+k,JSON.stringify(v))}catch{}}};
// akun dan simpanannya. ?akun=0 mematikannya, dan uji otomatis (?step, ?auto) hanya memakainya kalau diminta lewat ?akun
const UJI=/[?&#](step|auto)/.test(H),akun=new Akun({pasang:pasangSimpanan,kabar:kabarAkun,ganti(){akunLain=true},bahasa:()=>lang,aktif:!window.claude?.use&&!/[?&]akun=0/.test(H)&&(!UJI||/[?&]akun/.test(H))});let akunLain=false;
catat(document.body);setLang(/[?&]lang=(\w\w)/.exec(H)?.[1]||store.get('bahasa','')||tebak());
const fail=t=>{$('load').hidden=false;$('loadt').textContent=t};
let R;try{R=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'})}catch{fail(tr('Browser ini belum bisa menampilkan 3D. Coba buka di Chrome atau Safari terbaru.'));throw 0}
const want=/gfx=(\w+)/.exec(H)?.[1]||(/low/.test(H)?'rendah':store.get('gambar','auto')),gfx=choose(R.getContext(),touch,want),Qy={...GFX[gfx]},LOW=!!Qy.low;
{const g=$('gfx');g.value=GFX[want]?want:'auto';g.onchange=()=>{store.set('gambar',g.value);$('load').hidden=false;$('loadt').textContent=tr('Mengganti mutu gambar…');setTimeout(()=>location.reload(),60)}}
R.toneMapping=THREE.NoToneMapping;R.outputColorSpace=THREE.LinearSRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.info.autoReset=false;
let lp=0;const prog=k=>{lp=max(lp,k);$('loadb').style.transform=`scaleX(${lp})`},tick=()=>{prog(min(.94,lp+.018));return new Promise(r=>setTimeout(r))};
const scene=new THREE.Scene();scene.matrixWorldAutoUpdate=false;const cam=new THREE.PerspectiveCamera(62,1,.1,6000),time={value:0},wtime={value:0};
await document.fonts?.load?.('800 40px "Barlow Condensed"').catch(()=>{});
const light=new Cahaya(R,scene,Qy);await Promise.all([loadPeople(LOW,Qy),loadAlam(LOW)]);prog(.35);await tick();
const tanah=new Tanah(scene,time,Qy);await tanah.build(R,light,tick);prog(.6);await light.bake(tick);prog(.8);
const water=new Water(scene,Qy);await tick();const land=new Land(scene,time,Qy,tanah);await tick();const fx=new Fx(scene,time,Qy,land.falls),post=new Post(R,Qy),halang=new Halang(scene,tanah),snd=new Sound(),roh=new Roh(scene,fx,snd,time,LOW);await roh.siap(tick);const adegan=new Adegan(scene,fx,snd,time,LOW);await adegan.siap(tick);const peti=new PetiRoh(scene,adegan,fx,snd,LOW);await tick();let ltoko=null;snd.on=!store.get('mute',false);snd.vol(store.get('musik',1),store.get('efek',1));
// progres pemain, dibaca dari akun.data. Yang mengubahnya hanya akun.lakukan() dan akun.belanja(), lalu baca() dipanggil lagi
let punyaku,rohku,musim,musimTim,level,tlevel;const baca=()=>{const d=akun.data;punyaku=d.jalur;rohku=d.roh;musim=d.musim;musimTim=d.musimTim;level=d.level;tlevel=d.levelTim};baca();let MINE=J.dandan(ME,J.ringkas(punyaku),punyaku.nama);
let me=new Boat(scene,0,MINE,LOW),ops=[];const TEAMS=CREW;
// Musim Pacu: kemajuan main sendiri dan kemajuan bareng tim. babakI: babak yang sedang dimainkan sendiri, null = balapan biasa, 'h' = tantangan harian
let hariG=null; // {h,B,nama,batas}: hari, bayangan yang dilawan, dan batas waktu medali
let babakI=null,gelBaru=false;const punyaPiala=()=>M.piala(musim)+M.piala(musimTim);
let lastTxt={},race,mode='menu',T=0,wt=0,shake=0,flash=0,ends=0,camK=0,paused=false,seen={},hurry=0;
// kendali: 'santai' (kru mendayung sendiri) atau 'irama' (mendayung ikut ketukan)
let kendali=/irama/.test(H)?'irama':/santai/.test(H)?'santai':store.get('kendali','santai')==='irama'?'irama':'santai';
const setKendali=k=>{kendali=k;store.set('kendali',k);document.documentElement.classList.toggle('santai',k==='santai');for(const b of document.querySelectorAll('.kd'))b.setAttribute('aria-checked',b.dataset.k===k)};
for(const b of document.querySelectorAll('.kd'))b.onclick=()=>{setKendali(b.dataset.k);$('kdn').hidden=mode!=='race'};setKendali(kendali);
const scrap=b=>{b.detach();scene.remove(b.g);b.g.traverse(o=>{o.geometry?.dispose();if(o.material){if(!Object.values(A).includes(o.material.map))o.material.map?.dispose();o.material.dispose()}})};
// n: susunan main bareng {seed,part,foes,lane,teams}. Tanpa n berarti main sendiri
function setup(lv,n,bi=null){const gel=bi===null?null:bi==='h'?HR.tantangan(hariG?.h??akun.hari()):M.babak(bi,!!n?.team,n?.mk??musim.k),harian=!!gel?.harian;race=new Race(lv,n?.seed??4,{up:punyaku.naik,...n,gel,easy:kendali==='santai',bayang:harian&&hariG?.B?hariG:null,jurus:{j:rohku.p,lv:rohku.lv[rohku.p],adil:!!n?.foes&&!n.team}});if(race.jurus)race.jurus.rupa=rohku.kena[race.jurus.j];race.rek=harian?new HR.Rekam(gel.dari):null;race.batas=harian?hariG?.batas:null;light.tema(gel?gel.langit:'');land.panggung(gel?gel.G:null);batas();const mine=n?n.teams[n.lane]:MINE,rest=harian?race.foes.map(f=>({...TEAMS[1],name:f.name})):n?.foes?[...n.teams.filter((_,i)=>i!==n.lane),...(race.team?[race.rival]:[])]:[race.rival];if(me.team!==mine)me.dandan(mine);ops.forEach(scrap);ops=rest.map((t,i)=>new Boat(scene,i+1,t,LOW));for(const b of ops)b.hantu(harian);water.u.nb.value=harian?1:1+ops.length;$('tags').replaceChildren();for(let i=2;i<6;i++){const e=$('p'+i),t=rest[i-2];e.hidden=!t;if(t)e.style.background=t.c.shirt}$('p1').style.background=mine.c.base;$('dapat').hidden=true;$('p'+(1+ops.length)).classList.toggle('bos',race.team||!!race.awak);lastTxt={};
  pops.replaceChildren(el('b'),el('span'));popT=popP=0;roh.bersih();adegan.bersih();tutupAdegan();halang.set(race);me.reset(race.from,race.me.u);ops.forEach((b,i)=>b.reset(race.from,race.foes[i].u));if(harian)for(const f of race.foes){const t=el('div',f.name,'tag hantu');t.hidden=true;$('tags').append(t)}water.clear();snd.next=-32;snd.hype=0;post.fresh=true;post.exF=0;seen={};hurry=90;ay=null;banT=0;$('zone').classList.remove('on');kelas();label()}
// tulisan yang bergantung pada keadaan balapan; dipanggil lagi saat bahasa diganti
function label(){$('of').textContent=race.rek?'':tr('dari {n}',{n:race.team?2:1+ops.length});$('surge').firstElementChild.textContent=tr(race.auto?'Ngebut':'Sentak');$('ept').textContent=tr(race.awak?race.awak.andil()[0]:race.auto?'Tabrakan':'Dayung pas');if(race.awak){const t=['Ngebut','Kayuh','Joget','Gendang'][race.awak.aku];$('surge').firstElementChild.textContent=tr(t);regu()}lambang();$('regu').hidden=!race.awak;lastTxt={};hintI=-1}

// ---------- masukan
const key={},inp={x:0,dance:false,go:false};let goId=null,touchX=0,touchD=false,steerId=null,ox=0,oy=0,lastPerf=0;
const row=()=>{if(mode!=='race'||paused||race.auto)return;race.tap(race.rt+(performance.now()/1000-lastPerf)-snd.lag*.6)};
// main satu perahu: satu tombol untuk peranku, juga dipakai menjawab aba-aba serempak
const tekan=()=>{if(mode==='race'&&!paused&&race.awak)race.awak.tekan(race.rt+(performance.now()/1000-lastPerf)-snd.lag*.6)},UTAMA=[' ','shift','arrowup','w','arrowdown','s'];
// jurus: di satu perahu berempat, yang melepasnya penari. Di mode lain, siapa pun yang pegang perahunya
const bolehJurus=()=>!!race.jurus&&(!race.awak||race.awak.pelepas===race.awak.aku);
const lepasJurus=()=>{if(mode!=='race'||paused||lembar||!bolehJurus())return;const j=race.jurus;if(j.lepas()){for(const k in key)if(k===' ')key[k]=0;return}if(j.isi>=1&&!j.a&&race.me.ch)sayOnce('jurusch',3,()=>pop('Keluar dulu dari jalan pintas','','',2))};
const dance=on=>{touchD=on},surge=()=>{if(mode==='race'&&!paused)race.surge()};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(kunciDialog(e)||ltoko?.kunci(k,e))return;if(k==='escape'&&lembar){if(lembar.id!=='masuk'||!lmasuk.mundur())tutup();return}if(/INPUT|SELECT/.test(e.target.tagName))return;if(document.body.classList.contains('lobby')){if(k==='escape')$('lx').click();return}if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(lembar||jeda||mode!=='race'){if(k==='arrowup'||k==='arrowdown'){geserFokus(k==='arrowup'?-1:1);e.preventDefault();return}if((k===' '||k==='enter')&&e.target.closest?.('button,a'))return}if(lembar)return;if([' ','arrowup','arrowleft','arrowright','arrowdown'].includes(k))e.preventDefault();if(e.repeat)return;if(jeda&&(k==='escape'||k==='p'||k===' '||k==='enter')){resume();return}if(paused)return;key[k]=1;
  if(k==='m')mute();if(k==='e'||k==='q'){lepasJurus();return}if((k==='escape'||k==='p')&&mode==='race'){pause();return}
  if(mode==='menu'&&(k===' '||k==='enter')){start();return}if(mode==='end'&&(k===' '||k==='enter')&&ends>1.2){again();return}if(race.awak&&UTAMA.includes(k))tekan();else if(k===' ')row();if(k==='arrowdown'||k==='s'||k==='shift')surge()});
addEventListener('keyup',e=>{key[e.key.toLowerCase()]=0});
const pad=$('pad');
pad.addEventListener('pointerdown',e=>{e.preventDefault();document.activeElement?.blur?.();if(mode!=='race')return;if((race.part==='dance'||race.part!=='row'&&!(race.awak?.aku>0)&&e.clientX<innerWidth*.5)&&e.pointerType!=='mouse'){if(steerId===null){steerId=e.pointerId;ox=e.clientX;oy=e.clientY;stick(0,0,true)}}else if(race.auto){goId=e.pointerId;tekan()}else row()});
$('jurusb').addEventListener('pointerdown',e=>{e.preventDefault();lepasJurus()});
$('surge').addEventListener('pointerdown',e=>{e.preventDefault();if(race.auto){goId=e.pointerId;tekan();return}race.charge>=1?surge():row()});
addEventListener('pointermove',e=>{if(e.pointerId!==steerId)return;const dx=e.clientX-ox,dy=oy-e.clientY;touchX=clamp(dx/52,-1,1);if(abs(dx)>60)ox=e.clientX-Math.sign(dx)*60;if(race.auto)stick(touchX*40,0,true);else{if(dy>34)dance(true);else if(dy<18)dance(false);stick(touchX*40,clamp(dy,-10,58),true)}});
const lift=e=>{if(e.pointerId===goId)goId=null;if(e.pointerId===steerId){steerId=null;touchX=0;dance(false);stick(0,0,false)}};addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
const stick=(x,y,on)=>{const s=$('stick');s.classList.toggle('on',on);if(on){s.style.left=ox+'px';s.style.top=oy+'px';s.firstElementChild.style.transform=`translate(${x}px,${-y}px)`}else{s.style.left=s.style.top='';s.firstElementChild.style.transform=''}};
addEventListener('contextmenu',e=>e.preventDefault());
const lbMute=()=>{const b=$('mute');b.classList.toggle('mati',!snd.on);b.title=tr(snd.on?'Suara nyala':'Suara mati');b.setAttribute('aria-label',b.title)},mute=()=>{const m=snd.on;snd.mute(m);store.set('mute',m);lbMute()};lbMute();$('mute').onclick=mute;
// jeda: main sendiri berhenti sungguhan; main bareng hanya membuka menunya, balapan tetap jalan
let jeda=false,lembar=null,asal=null;
function pause(){if(mode!=='race'||jeda)return;jeda=true;paused=!net;$('hold').hidden=false;$('jn').hidden=!net;$('ulang').hidden=!!net;if(paused)snd.c?.suspend?.();$('lanjut').focus({preventScroll:true})}
function resume(){const p=paused;jeda=paused=false;tutup();goId=null;$('hold').hidden=true;document.activeElement?.blur?.();if(p)snd.c?.resume?.();for(const k in key)key[k]=0;if(p)anchor=null}
const diam=()=>{if(!net)pause()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)diam()});addEventListener('blur',diam);
function pulang(){resume();if(net&&mode==='end'&&!net.op)bayar(race.place===1);hadiahT=null;if(party){party.body=null;if(net&&party.code){party.leave();setHash('')}}net=null;babakI=null;setup(level);mode='menu';cut=true;hurry=90;document.body.className='menu';$('tags').replaceChildren();rekor();lakun.muat5(true);lmasuk.segarkan()}
$('jb').onclick=e=>{e.currentTarget.blur();pause()};$('lanjut').onclick=resume;$('ulang').onclick=()=>{resume();start()};$('keluar').onclick=$('pulang').onclick=pulang;
// lembar: satu layar di atas menu. Membuka lembar lain menutup yang sedang terbuka
function buka(id,dari=null){if(lembar)tutup(true);lembar=$(id);asal=dari;document.body.classList.add('buka');lembar.classList.add('on');for(const e of lembar.querySelectorAll('.gulir'))e.scrollTop=0;$('kdn').hidden=true;lembar.querySelector('button,select')?.focus({preventScroll:true});suara('buka')}
function tutup(ganti){if(!lembar)return;const L=lembar;if(L.id==='toko'){ltoko.keluar();if(me.team!==MINE)me.dandan(MINE)}if((L.id==='musim'||L.id==='harian')&&babakI===null){hariG=null;setup(level);cut=true}L.classList.remove('on');lembar=null;if(L.id==='masuk')lmasuk.bersih();if(ganti===true)return;document.body.classList.remove('buka');asal?.focus?.({preventScroll:true});asal=null}
for(const b of document.querySelectorAll('[data-p]'))b.onclick=()=>buka(b.dataset.p,b);for(const b of document.querySelectorAll('.balik'))b.onclick=tutup;
const geserFokus=d=>{const W=lembar||(jeda?$('hold'):mode==='end'?$('end'):$('nav')),L=[...W.querySelectorAll('button,select,input,a')].filter(e=>e.offsetParent!==null&&!e.disabled),i=L.indexOf(document.activeElement);if(L.length)L[i<0?d>0?0:L.length-1:(i+d+L.length)%L.length].focus()};
const vol=()=>{const m=$('vm').value/100,e=$('ve').value/100;snd.vol(m,e);store.set('musik',m);store.set('efek',e)};$('vm').value=snd.vm*100;$('ve').value=snd.ve*100;$('vm').oninput=$('ve').oninput=vol;$('ve').onchange=()=>snd.ready();
const lbPenuh=()=>{$('penuh').textContent=tr(document.fullscreenElement?'Keluar dari layar penuh':'Layar penuh')};$('penuh').hidden=!document.fullscreenEnabled;$('penuh').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{$('penuh').hidden=true})};document.addEventListener('fullscreenchange',lbPenuh);
const rekor=()=>{const k=kendali==='santai'?'S':'2',Q=akun.data.rekor,b=Q['waktu'+k];$('rec').textContent=b?tr('Rekor {t}, {n} aura',{t:clock(b),n:num(Q['aura'+k])}):''};for(const b of document.querySelectorAll('.kd'))b.addEventListener('click',()=>{rekor();lakun.muat5()});
layarDukung();
// ganti bahasa langsung, tanpa memuat ulang
function bahasa(l){setLang(l);for(const e of document.querySelectorAll('.lang'))e.value=lang;const g=$('gfx');g.options[0].textContent=GFX[want]?tr('Otomatis'):tr('Otomatis ({g})',{g:tr(gfx[0].toUpperCase()+gfx.slice(1))});isiTentang();document.documentElement.style.setProperty('--joget',JSON.stringify(tr('Joget')));lbMute();lbPenuh();rekor();if(lembar?.id==='musim')isiMusim();lharian.isi();ltoko.isi();lmasuk.gambar();lakun.segarkan();if(mode==='end')tulisHadiah();if(race)label();sig='';akun.gantiBahasa()}
for(const e of document.querySelectorAll('.lang'))e.onchange=()=>{store.set('bahasa',e.value);bahasa(e.value)};
const kelas=()=>{const c=document.body.classList;c.toggle('norow',race.part==='dance');c.toggle('noturn',race.part==='row');c.toggle('auto',race.auto);c.toggle('harian',!!race.rek);c.toggle('awak',!!race.awak);PERAN.forEach((p,i)=>c.toggle('p-'+p,race.awak?.aku===i));c.toggle('tim',race.team)};
// jenis balapan main sendiri dan kendalinya, seperti yang dicatat ekonomi.js dan server
const jenisB=()=>race.rek?'harian':race.gel?'musim':'biasa',kdB=()=>race.easy?'santai':'irama';
function start(){jeda=paused=false;snd.start();setup(level,null,babakI);akun.berangkat({jenis:jenisB(),kd:kdB(),i:race.gel?.i,h:race.gel?.harian});mode='race';document.body.className='race';kelas();if(race.gel)papan();ends=0;hintI=-1;goId=null;for(const k in key)key[k]=0}
function again(){if(net)lobby();else if(babakI==='h')lharian.pergi();else if(babakI===null)start();else if(gelBaru)keMusim($('kemusim'));else{babakI=musim.i;start()}}
const papan=()=>race.rek?banner('Tantangan harian',race.foes[0]?tr('Lawan bayangan {n}',{n:race.foes[0].name}):'',6):banner(race.gel.G.n,tr('{b}, lawan {n}',{b:tr(M.BABAK[race.gel.b]),n:race.rival.name}),6);
$('go').onclick=e=>{e.currentTarget.blur();babakI=null;start()};$('again').onclick=e=>{e.currentTarget.blur();again()};

// ---------- tulisan di layar
const lukisJurus=(c,j,r=0)=>{if(!$('load').hidden)return;const f=potret(R,adegan,j,r),g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(f,0,0,c.width,c.height)};
// tombol jurus: lambang dan warnanya mengikuti jurus yang dipasang
function lambang(){const b=$('jurusb'),j=race.jurus;b.hidden=!bolehJurus();if(!j)return;const J_=JURUS[j.j];b.style.setProperty('--w',rupaJurus(J_.id,j.rupa).judul);b.setAttribute('aria-label',tr(J_.n));lukisJurus(b.firstElementChild,j.j,j.rupa)}
// kabar penting menutup papan nama kemampuan bos, supaya tulisannya tidak bertumpuk
const tutupPapan=()=>{if($('zone').classList.contains('awas')){banT=0;$('zone').classList.remove('on')}};
const pops=$('pop');let popT=0,popP=0;const pop=(a,b='',c='',p=1)=>{if(p<6&&adegan.jalan&&!adegan.singkat)return;if(popT>.45&&p<popP)return;popP=p;if(p>3)tutupPapan();pops.className='hud '+c;pops.innerHTML='';const x=document.createElement('b'),y=document.createElement('span');x.textContent=tr(a);y.textContent=tr(b);pops.append(x,y);pops.style.animation='none';void pops.offsetWidth;pops.style.animation='';popT=1.3};
// papan nama wilayah dan petunjuk jalan, di kiri atas
let banT=0;const banner=(a,b,t=3.4,c='')=>{const z=$('zone');z.classList.toggle('awas',!!c);z.firstElementChild.textContent=tr(a);z.lastElementChild.textContent=tr(b);z.classList.add('on');banT=t};
const num=n=>angka(n),clock=t=>{const d=Math.round(t*10),m=d/600|0,s=(d-m*600)/10;return`${m}:${s.toFixed(1).padStart(4,'0').replace('.',koma())}`};
const HINT=touch?['Jempol kanan: tap saat garis bertemu di tengah','Jempol kiri: geser untuk belok','Jempol kiri ke atas dan tahan: joget. Lepas untuk menyimpan aura','','Tap saat garis bertemu di tengah. Temanmu yang belok','Geser untuk belok. Tarik ke atas dan tahan untuk joget','Ketuk tombol Sentak untuk mendayung sekuat tenaga','Tenaga menipis. Joget sebentar, lalu simpan auranya','Perahu miring! Belok ke sisi yang turun']:['Spasi saat garis bertemu di tengah','Panah kiri dan kanan untuk belok','Tahan panah atas: joget. Lepas untuk menyimpan aura','','Spasi saat garis bertemu di tengah. Temanmu yang belok','Panah kiri dan kanan untuk belok. Tahan panah atas untuk joget','Panah bawah: sentak, dayung sekuat tenaga','Tenaga menipis. Joget sebentar, lalu simpan auranya','Perahu miring! Belok ke sisi yang turun'];
const EASY=touch?['Jempol kiri: geser untuk belok. Kru mendayung sendiri','Tahan jempol kanan untuk ngebut','Tenaga habis. Lepas dulu supaya terisi lagi','Ikuti tanda panah kalau ada halangan','Dekat dengan teman, tenaga lebih cepat terisi','Geser untuk belok. Tarik ke atas untuk joget','Tap saat garis bertemu di tengah. Meleset tidak apa-apa']:['Panah kiri dan kanan untuk belok. Kru mendayung sendiri','Tahan Spasi untuk ngebut','Tenaga habis. Lepas Spasi supaya terisi lagi','Ikuti tanda panah kalau ada halangan','Dekat dengan teman, tenaga lebih cepat terisi','Panah kiri dan kanan untuk belok. Tahan panah atas untuk joget','Spasi saat garis bertemu di tengah. Meleset tidak apa-apa'];
let hintI=-1;const hint=i=>{if(i===hintI)return;hintI=i;const t=typeof i==='string'?(i[0]==='a'?AWAK:EASY)[+i.slice(1)]:HINT[i];$('hint').textContent=t?tr(t):'';$('hint').classList.toggle('off',!t)};
// petunjuk Santai: satu per satu, dan hilang begitu pemain sudah melakukannya
const AWAK=[touch?['','Tap saat garis bertemu di tengah. Meleset tidak apa-apa','Tahan layar untuk joget. Lepas sebelum olengnya penuh','Ketuk layar. Ada air: ditimba. Kering: pukul gendang ikut irama']:['','Spasi saat garis bertemu di tengah. Meleset tidak apa-apa','Tahan Spasi untuk joget. Lepas sebelum olengnya penuh','Ketuk Spasi. Ada air: ditimba. Kering: pukul gendang ikut irama']][0];
function tips(r){const t=r.rt;if(r.awak?.aku>0)return hint(t<13?'a'+r.awak.aku:3);if(r.part)return hint(t<11?r.part==='row'?'e6':'e5':3);if(r.tired&&r.en<.3)return hint('e2');if(t<6)return hint('e0');if(!store.ngebut)return hint('e1');if(r.team&&t>16&&t<24)return hint('e4');if(abs(r.warn)>.3&&!(store.panah>5)){return hint('e3')}hint(3)}
const lane=$('lane'),lx=lane.getContext('2d');let ring=0,ringC='#fff';
function drawLane(){const A=race.awak;if(race.auto&&!(A&&(A.aku===DAYUNG||A.aku===TIMBO)))return;const dpr=min(2,devicePixelRatio||1),w=lane.clientWidth,h=lane.clientHeight;if(lane.width!==(w*dpr|0)){lane.width=w*dpr|0;lane.height=h*dpr|0}lx.setTransform(dpr,0,0,dpr,0,0);lx.clearRect(0,0,w,h);const c=w/2,m=h/2,sp=w*.5/1.55,t=race.rt-snd.lag*.3,bo=race.boost>0;
  lx.strokeStyle=bo?'rgba(255,194,26,.6)':'rgba(255,244,216,.35)';lx.lineWidth=bo?3:2;lx.beginPath();lx.moveTo(0,m);lx.lineTo(c-22,m);lx.moveTo(c+22,m);lx.lineTo(w,m);lx.stroke();
  for(let i=max(0,race.ni-2);i<race.notes.length;i++){const n=race.notes[i],d=n.t-t;if(d>1.55)break;if((A?n.ku:n.hit)||d<-.12)continue;const a=min(1,(1.55-d)*2.4),big=n.g>1.5||n.b%4===0,sm=n.g<.8;for(const s of[-1,1]){const x=c+s*(20+max(-.02,d)*sp);lx.fillStyle=`rgba(255,${big?194:244},${big?26:216},${a})`;lx.beginPath();const hh=big?34:sm?17:24,ww=big?7:5;lx.roundRect(x-ww/2,m-hh/2,ww,hh,3);lx.fill()}}
  const pulse=max(0,1-((race.beat%1+1)%1)*2.2);lx.lineWidth=4;lx.strokeStyle=ring>0?ringC:bo?'#ffc21a':'#fff4d8';lx.globalAlpha=1;lx.beginPath();lx.arc(c,m,17+pulse*3+ring*9,0,7);lx.stroke();if(ring>0){lx.globalAlpha=ring;lx.fillStyle=ringC;lx.beginPath();lx.arc(c,m,15,0,7);lx.fill();lx.globalAlpha=1}}
const set=(id,v)=>{if(lastTxt[id]!==v){lastTxt[id]=v;$(id).textContent=v}},sty=(id,k,v)=>{const q=id+k;if(lastTxt[q]!==v){lastTxt[q]=v;$(id).style.setProperty(k,v)}},cls=(id,c,v)=>{const q=id+'.'+c;if(lastTxt[q]!==v){lastTxt[q]=v;$(id).classList.toggle(c,v)}};
const maju=s=>(s-race.from)/(race.to-race.from);function batas(){for(const b of $('track').querySelectorAll('b'))b.remove();for(const z of ZONE){const k=maju(z.s);if(k<.02||k>.98)continue;const b=document.createElement('b');b.style.left=k*100+'%';$('track').prepend(b)}}
function hud(dt){const r=race;ring=max(0,ring-dt*4.5);popT=max(0,popT-dt);if(banT>0&&(banT-=dt)<=0)$('zone').classList.remove('on');set('kmh',Math.round(max(0,r.me.gs)*3.6)+'');set('aura',num(r.aura));set('pend',r.pend>1?'+'+num(r.pend):'');const L=r.foes.filter(f=>!f.gone||f.fin>0),fr=L.filter(f=>f.s>r.me.s+.01),near=(fr.length?fr:L).reduce((a,f)=>!a||abs(f.s-r.me.s)<abs(a.s-r.me.s)?f:a,null),g=near?r.me.s-near.s:0;if(r.team){const o=r.op,a=max(r.me.s,...L.filter(f=>f!==o).map(f=>f.s))-o.s;set('pos',a>=0?'1':'2');set('gap',abs(a)<1?tr('Sejajar {o}',{o:o.name}):tr(a>0?'Tim {n} m di depan {o}':'Tim {n} m di belakang {o}',{n:num(abs(a)),o:o.name}))}else if(r.rek){const w=max(0,r.time),B=r.batas,k=B?w<=B[3]?3:w<=B[2]?2:w<=B[1]?1:0:0;set('pos',clock(w));set('of',k?besar(tr(HR.MEDALI[k]))+' '+clock(B[k]):'');const f=r.foes[0],d=f?r.me.s-f.s:0;set('gap',!f?'':abs(d)<1?tr('Sejajar {o}',{o:f.name}):tr(d>0?'{n} m di depan {o}':'{n} m di belakang {o}',{n:num(abs(d)),o:f.name}))}else{set('pos',1+fr.length+'');const nm=near?.name||(ops.length===1?race.rival.name:'');set('gap',!near?'':abs(g)<1?tr('Sejajar {o}',{o:nm}):tr(g>0?'{n} m di depan {o}':'{n} m di belakang {o}',{n:num(abs(g)),o:nm}))}
  set('combo',r.combo>=4?r.combo+'':'');cls('br','off',r.combo<4||r.auto&&r.awak?.aku!==DAYUNG);if(r.awak)hudAwak(r);$('p1').style.left=clamp(maju(r.me.s))*100+'%';r.foes.forEach((f,i)=>{$('p'+(i+2)).style.left=clamp(maju(f.s))*100+'%'});
  const tip=r.me.tip||0,wb=max(r.dancing||r.wob>.04?r.wob:0,sst(.22,1,tip));cls('wob','on',r.auto&&r.awak?.aku!==TARI?tip>.42:r.dancing||wb>.06);sty('wob','--k',wb.toFixed(2));cls('wob','hot',wb>.66);
  sty('ten','--k',r.en.toFixed(2));cls('ten','hot',r.en<.25);sty('surge','--k',(r.auto?r.en:r.boost>0?r.boost/4.5:r.charge).toFixed(3));cls('surge','go',!r.auto&&r.charge>=1&&!(r.boost>0));cls('surge','run',r.boost>0);cls('surge','low',r.auto&&r.tired);cls('surge','pair',!!r.mateBy);{const j=r.jurus;sty('jurusb','--k',(j?.isi||0).toFixed(3));cls('jurusb','go',!!j&&j.isi>=1&&!r.done);cls('jurusb','jeda',!!j&&j.isi>=1&&!j.siap);cls('jurusb','perisai',j?.perisai>0)}
  {const w=r.easy&&mode==='race'&&!(r.flipT>0)?r.warn:0;cls('awL','on',w<-.12);cls('awR','on',w>.12);sty('awL','--k',abs(w).toFixed(2));sty('awR','--k',abs(w).toFixed(2))}
  if(r.team){const f=r.total-Math.floor(r.total);sty('sorak','--k',(r.cheer>0?r.cheer/5:f).toFixed(3));cls('sorak','on',r.cheer>0)}
  cls('angin','on',abs(r.wind)>.12);sty('angin','--d',r.wind<0?'-1':'1');sty('angin','--k',(.5+.5*min(1,abs(r.wind))).toFixed(2));
  // papan petunjuk sebelum percabangan
  for(let k=1;k<BR.length;k++){const d=BR[k].a-r.me.s;if(d<150&&d>40&&!seen['br'+k]&&!r.me.ch){seen['br'+k]=1;banner(BR[k].u0<0?'← Jalan pintas':'Jalan pintas →',tr(BR[k].cave?'{n}, gelap dan sempit':BR[k].slick?'{n}, curam dan licin':'{n}, sempit',{n:BR[k].n}),4.5)}}
  if(r.easy)tips(r);else if(tip>.62&&r.me.gs>4&&r.part!=='row')hint(8);else if(r.en<.2&&r.part!=='row'&&!r.dancing&&r.rt>20)hint(7);else if(net&&r.part)hint(r.rt<11?r.part==='row'?4:5:3);else if(!store.seen){const b=r.rt;hint(b<9?0:b<15?1:b<24||(!r.danced&&b<34)?2:r.charge>=1&&!r.surged?6:3)}else hint(r.charge>=1&&!r.surged&&r.rt<60?6:3);if(r.dancing&&r.danceT>2)r.danced=1;drawLane()}

// ---------- kejadian dari permainan
const sayOnce=(k,t,f)=>{if(!(race.rt-(seen[k]??-99)<t)){seen[k]=race.rt;f()}};
const kapal=b=>b===race.me?me:ops[race.foes.indexOf(b)];
const jolt=k=>{shake=min(1.4,max(shake,k))};
function events(){for(const e of race.ev){if(e.e==='hit'||e.e==='bump')me.shock=1.1;if(e.e==='bump')(ops[race.foes.indexOf(e.f)]||ops[0]).shock=1;if(e.e==='fall'||e.e==='flip')me.shock=1.7;switch(e.e){
  case'row':{if(race.awak){if(e.aku?e.good:!(me.stroke<.25))me.stroke=0;if(!e.aku){if(me.stroke===0){me.kick=1;sv+=.6*(race.boost>0?1.5:1);if(race.awak.aku!==DAYUNG)snd.row(1)}break}nyala(DAYUNG);if(e.good===2&&race.combo%10===0)pop(tr('{n} kali',{n:race.combo}),'kompak!','',1)}else me.stroke=0;ring=1;ringC=['#ff5a4a','#ffd98a','#ffc21a'][e.good];snd.row(race.auto&&e.good?2:e.good);if(e.good){me.kick=1;sv+=(e.good===2?1.15:.6)*(race.boost>0?1.5:1);if(e.good===2&&!race.auto){if(race.combo%10===0&&race.combo)pop(tr('{n} kali',{n:race.combo}),'kompak!','',1)}}else if(!race.easy){snd.bad();pop('Kurang pas','','bad',0)}break}
  // satu perahu, empat peran
  case'kayuh':if(!(me.stroke<.25)){me.stroke=0;me.kick=1}break;
  case'gendang':ring=1;ringC=['#ff5a4a','#ffd98a','#ffc21a'][e.good];snd.tabuh(e.good);if(e.good)nyala(TIMBO);break;
  case'timba':{nyala(TIMBO);me.menimba();snd.timba();const sd=me.sisi,w=me.world(sd*.95,1.2,me.z(4)+.7),v=me.world(sd*4.4,1.5,me.z(4)+.5).sub(w);for(let i=0;i<(LOW?7:16);i++){const q=.45+Math.random()*.6;fx.add(w.x,w.y+Math.random()*.15,w.z,v.x*q+(Math.random()-.5)*.6,1.2+Math.random()*1.3,v.z*q+(Math.random()-.5)*.6,.9,.012+.024*Math.random(),0)}break}
  case'ikutaba':snd.tabuh(2);flash=max(flash,.05);break;
  case'kompak':{const a=e.n/10|0,b=e.n%10;if(a>=b){pop('Serempak!','Semua kompak, perahu melesat','gold',5);snd.surge();snd.bank(2);flash=.10;sv+=2.6;for(let i=0;i<4;i++)fx.burst(me.world((Math.random()-.5)*4,2.2,(Math.random()-.5)*13),LOW?6:14)}else pop(tr('{n} dari {m} serempak',{n:a,m:b}),'','',3);break}
  case'late':ring=.6;ringC='#ff5a4a';break;
  case'bank':{const q=e.t>8?3:e.t>5?2:e.t>2.5?1:0;if(race.auto&&q<2){snd.bank(q);break}pop('+'+num(e.n),['Aura masuk','Mantap!','Aura naik!','Aura tak terbendung!'][q],'gold',3);snd.bank(q);flash=.10;break}
  case'fall':pop('Kecebur!',e.n?tr('{n} aura hanyut',{n:num(e.n)}):'','bad',4);snd.plunge();jolt(.5);wet=1;me.fall=2.4;plunge=.62;break;
  case'flip':pop('Terbalik!',race.auto?'Tunggu sebentar, perahunya ditegakkan':'Dayung seirama supaya cepat tegak','bad',6);snd.plunge();snd.hit();jolt(1.1);wet=1;break;
  case'hit':{const w=halang.at(e.o)||me.g.position;pop({0:'Kena kayu!',1:'Kena batu!',2:'Kena kayu!',4:'Kena batu!',5:'Kena pohon!',7:'Kena papan!'}[e.o.k]||'Kena!','','bad',3);snd.hit();jolt(1);wet=max(wet,.75);const p=w.clone();p.y=me.wl;fx.slam(p,V(0,0,0),1.1);break}
  case'near':pop('+50','Nyaris!','',1);snd.whoosh(.5);break;case'fast':pop('Arus cepat!','','gold',0);snd.whoosh(.7);break;case'scrape':jolt(.4);snd.scrape();break;case'bump':snd.hit();jolt(.4);pop('Senggol!','','',1);break;
  case'zone':if(race.gel){if(race.rt>2&&race.me.s<race.to-40)banner(ZONE[e.n].n,'')}else if(e.n||race.rt>.2)banner(ZONE[e.n].n,ZONE[e.n].d);break;
  case'cut':pop('Jalan pintas!',BR[e.n].n,'gold',3);snd.bank(1);break;case'out':break;
  case'ready':snd.ready();break;case'boost':race.surged=1;pop('Sentak!','','gold',3);snd.surge();flash=.08;sv+=2.4;break;
  case'crack':{const o=e.o,w=halang.at(o);sayOnce('crack',5,()=>{pop('Awas!',o.k===5?'Pohon tumbang':o.k===7?'Jembatan rontok':o.slide?'Longsor':'Batu jatuh','bad',2);snd.crack(o.k===5?1:0)});if(o.k===4){const y=wy(o.s)+24,p=place(o.s,o.sd*(halfW(o.s)+6),y);fx.dust(p,LOW?4:10,2.5,1.4)}else if(o.k===5&&w)fx.dust(place(o.s,o.sd*(halfW(o.s)+2.5),wy(o.s)+1),LOW?4:8,1.5,1);break}
  case'land':{const o=e.o,p=place(o.s,race.at(o),wy(o.s)+.1,undefined,o.ch),d=max(0,o.s-me.s);fx.slam(p,V(0,0,0),o.k===7?.6:1.3);if(o.k===5)for(let i=-1;i<2;i++)fx.slam(place(o.s,o.u+i*o.len*.36,wy(o.s)+.1),V(0,0,0),.9);jolt(.7*sst(90,10,d));snd.boom(sst(130,10,d),o.k!==7);break}
  case'go':store.ngebut=1;snd.whoosh(.6);sv+=1.6;break;
  case'pair':pop('Beriringan!','Tenaga kalian lebih cepat terisi','gold',2);snd.bank(0);break;
  case'aid':pop(tr('Tolong {n}!',{n:e.f.name}),'Perahunya lebih cepat tegak','gold',3);snd.bank(1);break;
  case'helped':pop(tr('{n} menolongmu!',{n:e.f.name}),'','gold',6);snd.bank(1);break;
  case'sorak':pop('Sorak kampung!','Satu tim ngebut','gold',5);snd.whistle();snd.surge();snd.bank(2);flash=.10;sv+=2.4;for(const b of[me,...ops.filter((_,i)=>race.foes[i]!==race.op)])if(b.g.visible)for(let i=0;i<3;i++)fx.burst(b.world((Math.random()-.5)*5,2.4,(Math.random()-.5)*14),LOW?7:16);break;
  case'whirl':pop('Pusaran!','','bad',3);jolt(.7);wet=max(wet,.5);snd.plunge();break;case'weed':pop('Eceng gondok','Perahu melambat','',1);snd.scrape();break;
  case'gust':sayOnce('gust',9,()=>pop('Angin kencang!',e.n>0?'Dari kiri, tahan ke kiri':'Dari kanan, tahan ke kanan','',2));snd.gust();break;
  case'drop':snd.whoosh(1);break;
  // jurus: dilepas, siap, selesai, rintangan yang hancur, dan jurus teman
  case'jurus':{const{J,j,rupa}=bacaKode(e.n);if(J)mainkan(j,rupa);break}
  case'jurusPenuh':if(bolehJurus()){sayOnce('jurussiap',3,()=>pop('Jurus siap!',touch?'Ketuk lambangnya':'Tekan E','gold',3));snd.siap?.()}break;
  case'jurusUsai':tutupAdegan();snd.whoosh(.8);break;
  case'hancur':{const w=halang.at(e.o);if(w){const p=w.clone();p.y=wy(e.o.s,e.o.ch)+.1;fx.slam(p,V(0,0,0),1.5);fx.dust(p,LOW?3:7,1.4,.7);fx.bara(p,adegan.R?.bara||'emas',LOW?12:44,6,.8,null,1,.07)}snd.pecah?.(e.o.k);jolt(.45);break}
  case'tahan':pop('Tertahan!','Perisai lampion melindungi perahumu','gold',4);snd.hit();snd.bank(1);jolt(.5);if(e.o){const w=halang.at(e.o);if(w)fx.bara(w,'emas',LOW?14:50,6,.8,null,1.1,.07)}break;
  case'jurusT':{const{J,j,rupa}=bacaKode(e.n),b=kapal(e.f);if(J&&b?.g.visible)adegan.mulai(j,b,true,rupa);if(J)sayOnce('jt'+e.f.name,4,()=>pop(tr('{n} melepas {j}!',{n:e.f.name,j:tr(J.n)}),race.team?JURUST[J.id]||'':'','',3));break}
  // kemampuan bos
  case'kuasa':{const K=KUASA[e.j];banner(K.n,net&&race.team?K.tim:K.d,4.6,'awas');jolt(.35);break}
  case'ombak':pop('Kena ombak!','','bad',5);jolt(1.2);wet=1;me.shock=1.2;snd.slam(1.1);fx.slam(me.world(0,0,-HL+2),V(0,0,0),1.7);break;
  case'pecah':pop('Ombaknya pecah!','','gold',6);jolt(1);wet=max(wet,.8);snd.slam(1.2);snd.bank(2);flash=.10;sv+=2;break;
  case'celah':pop('Lolos lewat celah!','','gold',4);snd.whoosh(1);snd.bank(1);break;
  case'kecoh':pop('Harimaunya terkecoh!',tr('{n} melambat',{n:race.rival.name}),'gold',6);snd.bank(2);flash=.08;break;
  case'pecahT':case'kecohT':pop(tr(e.e==='pecahT'?'{n} memecah ombak!':'{n} mengecoh harimaunya!',{n:e.f.name}),'','gold',5);snd.bank(1);break;
  case'gigit':pop('Tergigit!',race.kuasa.tim().length>1?'Tahan, temanmu bisa menolong':'Tahan ngebut supaya cepat lepas','bad',6);jolt(1.2);wet=1;me.shock=1.7;break;
  case'elak':pop('Berhasil menghindar!','','gold',4);snd.whoosh(.9);snd.bank(1);break;
  case'bebas':{const f=e.n>=0?race.foes.find(f=>race.nomor(f)===e.n):null;pop(f?.name?tr('{n} menolongmu!',{n:f.name}):'Lepas!','','gold',5);snd.bank(1);break}
  case'finish':finish();break}}race.ev.length=0}
let plunge=0,wet=0,lag_=0,sv=0;
// ---------- adegan jurus: makhluk dan kameranya di adegan.js; di sini tulisan, pinggir hitam ala bioskop, dan guncangannya
const JURUST={lampion:'Tenagamu ikut terisi',buayo:'Perahu lawan melambat',petir:'Perahu lawan melambat'};
let adeganT=0;const tutupAdegan=()=>{adeganT=0;document.body.classList.remove('sinema');$('jrs').classList.remove('on')};
// adegan singkat: kamera tetap di belakang perahu dan layar tidak berkedip. Bawaannya ikut setelan gerak di perangkat
const adeganSingkat=()=>{const s=store.get('adegan',matchMedia('(prefers-reduced-motion:reduce)').matches?'singkat':'penuh')==='singkat';adegan.singkat=adegan.tenang=s;$('adg').value=s?'singkat':'penuh'};adeganSingkat();$('adg').onchange=()=>{store.set('adegan',$('adg').value);adeganSingkat()};
// kilat kecil dari petir dibuat lemah, supaya layar tidak berkedip-kedip
adegan.kedip=k=>{if(!adegan.tenang)flash=max(flash,min(.09,k*.22))};peti.kedip=k=>{if(!adegan.tenang)flash=max(flash,k>.3?.30:.07)};peti.hentak=k=>{if(!adegan.tenang)jolt(k)};
function mainkan(j,rupa=0){const q=JURUS[j],R=rupaJurus(q.id,rupa);if(!adegan.mulai(j,me,false,rupa))return;const e=$('jrs');e.firstElementChild.textContent=tr(KELAS[q.kelas]);e.lastElementChild.textContent=tr(rupa?q.rupa[rupa]:q.n);e.style.setProperty('--w',R.judul);e.classList.remove('on');void e.offsetWidth;e.classList.add('on');adeganT=1.75;if(!adegan.singkat)document.body.classList.add('sinema');popT=0;pops.replaceChildren(el('b'),el('span'))}
// kalimat untuk babak yang baru dimenangkan. o: hasil hitungan ekonomi.js, yang sudah memajukan musimnya dan memberi barang juaranya
const titik=()=>lang==='ja'||lang==='zh'?'。':'. ',deret=(...L)=>L.filter(Boolean).join(lang==='ja'||lang==='zh'?'、':', ');
function kataBabak(o){const q=race.gel,b=o?.babak;if(!b?.gel)return tr(q.b?'Lolos ke final {g}.':'Lolos ke semifinal {g}.',{g:q.G.n});$('epiala').hidden=false;piala($('epiala'));return(b.musim?tr('Juara Musim Pacu {n}',{n:M.roma(q.y)}):tr('Juara {g}',{g:q.G.n}))+titik()+(o.barang?tr('{h} sekarang ada di Inventaris.',{h:tr(J.barang(...o.barang).n)}):'')}
// laporan satu balapan untuk ekonomi.js. Saldo tidak pernah dikirim, hanya apa yang terjadi di sungai
const laporan=q=>{const r=race;return{a:'hasil',kd:kdB(),aura:Math.round(r.aura),hits:r.hits,waktu:Math.round((r.time>0?r.time:max(0,r.rt))*1000)/1000,otomatis:r.auto,tiba:r.time>0,tiket:akun.tiket(),...q}};
function finish(){$('epiala').hidden=true;if(net){finishNet();return}if(race.rek){finishHarian();return}const op=ops[0];document.body.classList.remove('net');$('rank').hidden=true;$('ketoko2').hidden=false;mode='end';ends=0;const r=race,win=r.place===1;me.mood=win?'win':'lose';op.mood=win?'lose':'win';const kk=race.easy?'S':'2',bt=akun.data.rekor['waktu'+kk],ba=akun.data.rekor['aura'+kk],nt=!r.gel&&(!bt||r.time<bt),na=!r.gel&&r.aura>ba,h=akun.lakukan(laporan({jenis:jenisB(),menang:win,i:r.gel?.i}));store.seen=1;store.set('seen',1);snd.whistle();snd.bank(3);
  $('ettl').textContent=tr(win?'Menang!':'Kalah tipis');const g=abs(r.me.s-r.op.s);if(!win&&g>40)$('ettl').textContent=tr('Tertinggal');$('esub').textContent=win?tr('{a} lebih dulu dari {b}',{a:me.team.name,b:r.rival.name}):tr('{a} sampai lebih dulu',{a:r.rival.name});
  $('et').textContent=clock(r.time);$('etb').textContent=r.gel?'':nt?tr('Rekor baru'):tr('Rekor {n}',{n:clock(bt)});$('ea').textContent=num(r.aura);$('eab').textContent=r.gel?'':na?tr('Rekor baru'):tr('Rekor {n}',{n:num(ba)});const all=r.pas+r.oke+r.miss;$('ep').textContent=r.auto?r.hits+'':Math.round(100*r.pas/max(1,all))+'%';$('epb').textContent=r.auto?r.hits?'':tr('Bersih!'):tr('{n} kali beruntun',{n:r.best});
  h.beres.then(j=>{if(race!==r||mode!=='end'||!j?.o?.papan)return;const q=(o,e)=>{const x=o?.semua;if(x?.baru)$(e).textContent=deret(tr('Rekor baru'),tr('peringkat {n}',{n:num(x.urutan)}))};q(j.o.papan.waktu,'etb');q(j.o.papan.aura,'eab')});
  const o=terima(h);gelBaru=false;if(r.gel){if(win){const q=r.gel;$('esub').textContent=kataBabak(o);gelBaru=q.b===2;if(gelBaru)$('ettl').textContent=tr('Juara!');$('again').textContent=tr(q.b===0?'Lanjut ke semifinal':q.b===1?'Lanjut ke final':q.g<4?'Gelanggang berikutnya':'Musim berikutnya')}else{$('esub').textContent+=titik()+tr('Babak ini bisa langsung diulang.');$('again').textContent=tr('Balas')}document.body.className='end';return}
  $('again').textContent=win?tr('Lawan {n}',{n:lawan(RIVALS,level).name}):tr('Balas');document.body.className='end'}

// ---------- tantangan harian: medali, selisih dengan bayangan, dan hadiah hari itu
function finishHarian(){const r=race,f=r.foes[0],q=lharian.selesai(r.gel.harian,r.time,r.rek.L,r.easy),d=f?r.time-f.jejak.waktu:0,unggul=f&&d<=0,det=x=>tr('{n} detik',{n:(Math.round(abs(x)*10)/10).toFixed(1).replace('.',koma())}),lp=laporan({jenis:'harian',h:r.gel.harian,jejak:r.rek.L}),h=akun.lakukan(lp,{...lp,jejak:undefined,tiket:undefined,med:q.med});document.body.classList.remove('net');$('rank').hidden=true;$('ketoko2').hidden=false;$('tags').replaceChildren();mode='end';ends=0;r.place=q.med||unggul?1:2;me.mood=r.place===1?'win':'';if(ops[0])ops[0].mood='';store.seen=1;store.set('seen',1);snd.whistle();snd.bank(3);
  $('ettl').textContent=tr(['Sampai finis!','Medali perunggu!','Medali perak!','Medali emas!'][q.med]);if(q.med){$('epiala').hidden=false;medali($('epiala'),q.med)}
  $('esub').textContent=[f?tr(unggul?'{d} lebih cepat dari {n}':'{d} di belakang {n}',{d:det(d),n:f.name}):'',q.B&&q.med<3?tr('Kurang {d} lagi untuk {m}',{d:det(r.time-q.B[q.med+1]),m:tr(HR.MEDALI[q.med+1])}):''].filter(Boolean).join(titik());
  $('et').textContent=clock(r.time);const kr=q.baru?q.lama?tr('Rekor baru'):'':tr('Rekor {n}',{n:clock(q.lama)});$('etb').textContent=kr;$('ea').textContent=num(r.aura);$('eab').textContent='';const all=r.pas+r.oke+r.miss;$('ep').textContent=r.auto?r.hits+'':Math.round(100*r.pas/max(1,all))+'%';$('epb').textContent=r.auto?r.hits?'':tr('Bersih!'):tr('{n} kali beruntun',{n:r.best});
  terima(h);$('again').textContent=tr('Coba lagi');document.body.className='end harian';
  h.beres.then(j=>{const u=j?.o?.harian;if(race!==r||mode!=='end'||!u?.urutan)return;$('etb').textContent=deret(kr,tr('peringkat {n} dari {m}',{n:num(u.urutan),m:num(u.ikut)}))})}

// ---------- Musim Pacu: lima gelanggang, latar belakangnya gelanggang yang sedang dihadapi
function keMusim(dari){if(mode==='end')pulang();buka('musim',dari);setup(level,null,musim.i);cut=true;isiMusim()}
function isiMusim(){const b=M.babak(musim.i,false,musim.k);$('mstahun').textContent=deret(tr('Musim {n}',{n:M.roma(b.y)}),musim.juara?tr('juara {n} kali',{n:musim.juara}):'');peta($('peta'),b.g,b.g);
  $('mgel').replaceChildren(...M.GEL.map((G,i)=>{const li=el('li',null,i===b.g?'kini':i<b.g?'sudah':''),c=el('canvas'),p=el('span',null,'pip');c.width=c.height=64;piala(c,i<b.g);for(let k=0;k<3;k++)p.append(el('i',null,i<b.g||i===b.g&&k<b.b?'on':i===b.g&&k===b.b?'kini':''));li.append(el('span',i+1,'no'),el('b',G.n),p,c);
    if(i===b.g){const[j,n]=G.juara;li.append(el('p',tr(G.d)),el('p',tr('{b}, lawan {n}',{b:tr(M.BABAK[b.b]),n:b.lawan.name}),'lw'),el('p',tr('Hadiah juara: {h}',{h:J.punya(punyaku,j,n)?koin(J.HAD.musim.gel+(b.g===4?J.HAD.musim.musim:0)):tr(J.KATALOG[j][n].n)})))}return li}))}
$('kemusim').onclick=e=>keMusim(e.currentTarget);$('mgo').onclick=()=>{babakI=musim.i;tutup();start()};
store.seen=store.get('seen',0);

// ---------- hadiah balapan: dihitung di sini supaya langsung tampil, lalu dicocokkan dengan jawaban server
let hadiahT=null;const koin=n=>tr('{n} koin',{n:num(n)});
function terima(h){if(h.salah)return null;const r=race,T=hadiahT=hadiahT?.r===r?hadiahT:{r,L:[]},k=T.L.push(h.o)-1;tulisHadiah();h.beres.then(j=>{if(!j||hadiahT!==T)return;if(j.salah){T.L[k]=null;toast(tr('Hasil balapan ini tidak bisa dicatat server, jadi hadiahnya tidak masuk.'),'gagal',6000)}else if(j.o?.h)T.L[k]=j.o;tulisHadiah()});return h.o}
// main bareng: koin dasar sekali saat balapanmu selesai, bonus menang menyusul kalau timmu baru menang belakangan
function bayar(menang){const n=net;let o;if(!n.op){n.lapor=laporan({jenis:'bareng',menang,put:race.put,tim:!!n.tim,ketua:!!party?.isLead,i:race.gel?.i});const h=akun.lakukan(n.lapor);n.op=h.op||'-';n.hm=menang;o=terima(h)}else if(menang&&!n.hm){n.hm=true;o=terima(akun.lakukan({a:'susul',awal:n.op},{a:'susul',awal:n.lapor}))}else return;if(o?.babak)n.kata=kataBabak(o);n.q=''}
function tulisHadiah(){const L=hadiahT?.L.filter(Boolean)||[],e=$('dapat');if(mode!=='end'||hadiahT?.r!==race)return;e.hidden=!L.length;if(!L.length)return;const h=L.at(-1).h,m=L.reduce((a,o)=>a+(o.mutiara||0),0),x=(k,t)=>h[k]?tr(t,{n:num(h[k])}):'';e.children[1].textContent='+'+koin(h.semua);e.children[2].hidden=e.children[3].hidden=!m;e.children[3].textContent=m?'+'+tr('{n} mutiara',{n:num(m)}):'';
  e.children[4].textContent=deret(x('harian','tantangan hari ini {n}'),x('runtun','runtun {n}'),x('medali','medali {n}'),tr('aura {n}',{n:num(h.aura)}),x('menang','menang {n}'),h.gel?tr('juara {n}',{n:num(h.gel+h.musim)}):'',x('bersih','tanpa tabrakan {n}'),x('sampai','sampai finis {n}'))+(L.some(o=>o.naik)?titik()+tr('Gelar baru: {g}!',{g:tr(J.GELAR[J.gelar(punyaku.total)][1])}):'')}
// geser untuk memutar barang yang sedang dilihat di Shop
{let id=null,x=0,y=0;pad.addEventListener('pointerdown',e=>{if(ltoko?.sibuk){ltoko.sentuh();return}if(ltoko?.aktif){id=e.pointerId;x=e.clientX;y=e.clientY}});addEventListener('pointermove',e=>{if(e.pointerId!==id||!ltoko.aktif)return;ltoko.putar(e.clientX-x,e.clientY-y);x=e.clientX;y=e.clientY});const lepas=e=>{if(e.pointerId===id)id=null};addEventListener('pointerup',lepas);addEventListener('pointercancel',lepas)}

// ---------- akun: simpanannya berubah, akunnya berganti, atau keadaannya berubah
let otoTamu=UJI||/[?&]tamu/.test(H)||/^#(teman-[a-z0-9]{8}|main-[a-z0-9]{4})$/i.test(location.hash),tahanMasuk=true;
function pasangSimpanan(){const lv=level;baca();lharian.pasang(akun.data);const t=J.dandan(ME,J.ringkas(punyaku),punyaku.nama);if(JSON.stringify(t)!==JSON.stringify(MINE))MINE=t;if(akunLain){akunLain=false;lharian.lupakan();lakun.lupakan();$('nm').value=cleanName(akun.nama)}
  if(mode==='menu'&&!net){const m=lembar?.id;if(m==='musim'){if(race.gel?.i!==musim.i){setup(level,null,musim.i);cut=true}isiMusim()}else if(level!==lv&&!lembar&&!document.body.classList.contains('lobby'))setup(level);if(m!=='toko'&&me.team!==MINE)me.dandan(MINE)}lakun.kartu();lakun.isiProfil();ltoko.segarkan();rekor();sig=''}
// hosting berkas saja (GitHub Pages, Netlify, itch.io) tidak punya server: menu yang membutuhkannya disembunyikan. Server kita menjawab 400 untuk /net tanpa nomor pemain
let cekServer=false;async function tanpaServer(){if(cekServer||window.claude?.use||!akun.aktif||akun.st!=='mati')return;cekServer=true;const r=await fetch('net').catch(()=>null);document.body.toggleAttribute('data-tanpaserver',!!r&&r.status!==400)}
function kabarAkun(){tanpaServer();if(!lakun)return;if(!$('nm').value)$('nm').value=cleanName(akun.nama);lakun.isiProfil();lakun.muat5();if(!tahanMasuk&&!otoTamu)lmasuk.segarkan()}
bunyi.main=j=>snd.ui(j);
// pita ukiran emas untuk kepala lembar dan dialog, digambar dari motif yang sama dengan lambung perahu
document.documentElement.style.setProperty('--pita',`url(${pita('manggis',96,{base:'#2a0d0c',gold:'#d9a02c',light:'#ffd97a',dark:'#1c0a08'},1)})`);
// peramban baru mengizinkan suara sesudah sentuhan pertama
for(const j of['pointerdown','keydown'])addEventListener(j,()=>snd.start(),{once:true,capture:true});
const diMenu=()=>mode==='menu'&&!net&&!document.body.classList.contains('lobby');
const lmasuk=layarMasuk({akun,buka,tutup,num,menu:()=>diMenu()&&!lembar||lembar?.id==='masuk',keProfil:(t,l)=>lakun.bukaProfil(t,l)}),lakun=layarAkun({akun,buka,num,clock,kendali:()=>kendali,masuk:()=>lmasuk,menu:()=>diMenu()&&!lembar});
const lharian=layarHarian({akun,store,buka,num,clock,koin,kendali:()=>kendali,latar(){if(mode==='end')pulang();if(mode==='menu'&&!net){hariG={h:lharian.hari()};setup(level,null,'h');cut=true}},mulai(b){if(net||mode==='race')return;hariG=b;babakI='h';if(lembar)tutup();start()}});
ltoko=layarToko({akun,adegan,peti,snd,buka,num,koin,potret:lukisJurus,mainkan,tutupAdegan,potong(){cut=post.fresh=true},me:()=>me,LOW,kedip:()=>{flash=.06}});$('ketoko2').onclick=()=>{pulang();ltoko.bukaLayar($('ketoko'))};
addEventListener('pagehide',()=>akun.dorong());addEventListener('online',()=>akun.nanti(300));
// kembali ke halaman ini: progres dari perangkat lain ikut diambil
document.addEventListener('visibilitychange',()=>{if(document.hidden)akun.dorong();else if(mode==='menu'&&Date.now()-akun.terakhir>6e4)akun.segar()});

// ---------- main bareng
let party=null,net=null,joining=false,sig='';const lobbyOn=()=>document.body.classList.contains('lobby'),say=t=>{$('lmsg').textContent=tr(t)};
const LINK=()=>(window.claude?.use?'https://claude.ai/artifact/7vXDuzHwrQkPjDw3vgWbuN':location.origin+location.pathname)+'#main-'+party.code.toLowerCase(),hashCode=()=>cleanCode(/^#main-([a-z0-9]{4})$/i.exec(location.hash)?.[1]);
const setHash=h=>{try{history.replaceState(null,'',h||'#')}catch{}};
$('nm').value=cleanName(akun.nama);
async function lobby(){const back=net;if(back&&mode==='end'&&!back.op)bayar(race.place===1);hadiahT=null;net=null;babakI=null;if(party)party.body=null;if(back||mode==='end'){setup(level);mode='menu';cut=true}document.body.className='menu lobby';$('tags').replaceChildren();sig='';if(party){showLobby();return}
  $('lpre').hidden=$('lin').hidden=true;say('Menyambungkan…');if(joining)return;joining=true;const t=await connect();joining=false;if(!t){if(lobbyOn())say(window.claude?.use?'Main bareng belum bisa tersambung. Masuk dulu ke akun Claude, lalu buka game ini dari undangan temanmu.':'Main bareng belum bisa tersambung. Coba muat ulang halamannya.');return}party=new Party(t);if(lobbyOn())showLobby()}
function showLobby(m=''){const c=party.code;$('lpre').hidden=!!c;$('lin').hidden=!c;$('lkeluar').hidden=!c;if(!c)$('lgo').hidden=true;say(m);if(!c&&hashCode())$('cd').value=hashCode();sig='';refresh()}
const ready=()=>{const n=cleanName($('nm').value);if(!n){say('Isi namamu dulu, biar temanmu tahu itu kamu.');$('nm').focus();return false}$('nm').value=n;party.name=n;akun.gantiNama(n).then(r=>{if(!/^nama/.test(r?.salah||''))return;toast(SALAH(r.salah),'gagal');$('nm').value=cleanName(akun.nama);if(akun.nama)party.name=akun.nama});snd.start();return true};
async function enter(code){if(!party||joining||!ready())return;const c=cleanCode(code);if(c.length!==4){say('Kode ruang ada 4 huruf atau angka.');$('cd').focus();return}joining=true;say(tr('Mencari ruang {c}…',{c}));const r=await party.join(c);joining=false;if(r==='ok'){setHash('#main-'+c.toLowerCase());showLobby()}else say(tr(r==='full'?'Ruang {c} sudah penuh, maksimal 4 orang.':'Ruang {c} belum ketemu. Cek kodenya, dan pastikan temanmu masih di ruang itu.',{c}))}
$('party').onclick=e=>{e.currentTarget.blur();lobby()};$('mk').onclick=()=>{if(!ready())return;setHash('#main-'+party.create().toLowerCase());showLobby()};$('jf').onsubmit=e=>{e.preventDefault();enter($('cd').value)};
const keluarRuang=()=>{party.leave();setHash('');$('cd').value='';showLobby()};$('lkeluar').onclick=keluarRuang;$('lx').onclick=()=>{if(party?.code)keluarRuang();else{document.body.className='menu';latar(null);$('party').focus({preventScroll:true});lakun.muat5();lmasuk.segarkan()}};
$('cp').onclick=()=>salin(LINK(),tr('Link tersalin. Kirim ke temanmu.'));
for(const b of $('modes').children)b.onclick=()=>{if(party.isLead){party.mode=b.dataset.m;party.tick(true);sig='';refresh()}};
$('lgo').onclick=()=>{party.start(party.mode==='adu'?level:tlevel);watch()};
// di ruang dengan mode Musim, latar belakangnya gelanggang yang akan dilombakan. Sekaligus menyiapkannya sebelum mulai
const latar=i=>{if(mode==='menu'&&!net&&(race.gel?.i??null)!==i){setup(level,null,i);cut=true}};
// penampilan tiap perahu menurut pemegang pertamanya
const timOf=bt=>J.dandanSemua(TEAMS,bt.map(b=>{const q=party.jalurOf(b.find(Boolean));return{a:q.a,nama:cleanName(q.n)}}));
const names=b=>[...new Set(b)].filter(Boolean).map(i=>party.nameOf(i)).join(' & ');
function refresh(){if(!party)return;party.jl={a:J.ringkas(punyaku),n:punyaku.nama,g:J.gelar(punyaku.total),p:punyaPiala(),u:punyaku.naik};party.ms=musimTim.i;party.mk=musimTim.k;if(!lobbyOn())return;if(!party.code){latar(null);const R=party.rooms(),s=JSON.stringify(R);if(s===sig)return;sig=s;$('openw').hidden=!R.length;$('open').replaceChildren(...R.slice(0,6).map(r=>{const b=el('button',`${r.who||tr('Teman')} (${r.n}/4)`,'alt');b.disabled=r.n>=4;b.onclick=()=>enter(r.code);return b}));return}
  party.lv=tlevel;const l=party.lobby,B=party.boats(l),lead=party.isLead,busy=party.others().some(q=>q.p.b)&&!lead,rupa=timOf(B),s=JSON.stringify([l,B.map(names),rupa.map(t=>t.c.base),l.mode==='awak'?[B,party.pr,...party.others().map(q=>q.p.pr)]:0,B.map(b=>b.filter(Boolean)).map(b=>[party.jalurOf(b[0]).g,party.jalurOf(b[0]).p]),lead,busy,party.leaderId(),party.t.ok()]);latar(l.mode==='musim'?l.ms:null);if(s===sig)return;sig=s;$('code').textContent=party.code;const me=party.t.id,row=[];$('who').classList.toggle('peran',l.mode==='awak');
  if(l.mode==='awak')B[0].forEach((id,i)=>{const q=el('button',null,'alt'),[n,t]=TEKS[i],punya=id===me;q.append(el('b',tr(n)),el('span',tr(t)),el('em',id?punya?tr('{n} (kamu)',{n:party.nameOf(id)}):party.nameOf(id):tr('Otomatis'),id?'':'kosong'));q.setAttribute('aria-pressed',punya);q.disabled=!!id&&!punya&&party.others().find(o=>o.id===id)?.p.pr===i;q.onclick=()=>{party.pr=i;party.tick(true);sig='';refresh()};const li=el('li');li.append(q);row.push(li)});
  else B.forEach((b,i)=>{const pair=b[0]!==b[1];for(const id of new Set(b)){const li=el('li'),sw=el('i');sw.style.background=rupa[i].c.base;const role=pair?id===b[0]?'mendayung':'belok dan joget':l.mode==='satu'?'pegang dua-duanya':'';li.append(sw,el('b',id===me?tr('{n} (kamu)',{n:party.nameOf(id)}):party.nameOf(id)),el('span',tr(role||J.GELAR[party.jalurOf(id).g][1])+(!role&&party.jalurOf(id).p?', '+tr('{n} piala',{n:party.jalurOf(id).p}):'')));if(lead&&pair&&id===b[1]){const q=el('button',tr('Tukar peran'),'alt');q.onclick=()=>{party.sw[i]^=1;party.tick(true);refresh()};li.append(q)}row.push(li)}});$('who').replaceChildren(...row);
  for(const o of $('modes').children){const on=o.dataset.m===l.mode;o.setAttribute('aria-checked',on);o.disabled=!lead;if(on)$('mket').textContent=o.lastElementChild.textContent}const n=l.ord.length;$('lgo').hidden=!lead;$('lgo').disabled=n<2;
  say(!party.t.ok()?'Sambungan putus, mencoba lagi…':busy?'Balapan sedang jalan. Kamu ikut di ronde berikutnya.':n<2?window.claude?.use?'Kirim kode atau link ini ke temanmu. Undang dulu mereka lewat tombol Share di halaman ini.':'Kirim kode atau link ini ke temanmu.':(l.mode==='adu'?'':l.mode==='musim'?(q=>tr('{g}, {b}. Lawan: {n}.',{g:q.G.n,b:tr(M.BABAK[q.b]).toLowerCase(),n:q.lawan.name})+' ')(M.babak(l.ms,true)):tr('Bos yang dihadapi: {n}.',{n:lawan(BOSS,l.lv||0).name})+' ')+(lead?'':tr('Tunggu {n} memulai balapan.',{n:party.nameOf(party.leaderId())})))}
function watch(){if(!party?.code)return;const c=party.call();if(!c)return;if(performance.now()-c.t0>2500){party.done=c.id;return}begin(c)}
setInterval(()=>{watch();refresh()},200);
function begin(c){const me_=party.t.id,lane=c.bt.findIndex(b=>b.includes(me_)),[a,b]=c.bt[lane],part=c.awak||a===b?'':a===me_?'row':'dance',foes=c.bt.filter((_,i)=>i!==lane);party.done=c.id;
  net={id:c.id,t0:c.t0,part,tim:c.tim,awak:c.awak?c.bt[lane]:null,row:c.bt.map(b=>b[0]),mate:part?part==='row'?b:a:null,foes,name:names(c.bt[lane]),left:false};snd.start();setup(c.lv,{seed:c.seed,part,foes:foes.length,lane,team:c.tim,up:c.awak?naikAwak(c.bt[lane]):c.tim?punyaku.naik:null,teams:timOf(c.bt),mk:c.mk,awak:c.awak?{aku:c.bt[lane].indexOf(me_),orang:c.bt[lane].map(Boolean),pegang:c.bt[lane].find(Boolean)===me_}:null},c.ms);akun.berangkat({jenis:'bareng',kd:kdB(),i:race.gel?.i,ruang:party.code});net.team=me.team;if(net.awak){net.name=me.team.name;net.nama=net.awak.map(id=>id?party.nameOf(id):'');regu();net.pm=net.awak.findIndex(Boolean)}race.foes.forEach((f,i)=>f.name=foes[i]?names(foes[i]):race.rival.name);
  race.rt=(performance.now()-c.t0)/1000;party.body=()=>({i:c.id,...race.pack()});mode='race';ends=0;hintI=-1;for(const k in key)key[k]=0;paused=false;$('hold').hidden=true;document.body.className='race';kelas();goId=null;cut=true;$('tags').replaceChildren(...race.foes.map(f=>el('div',f.name,f===race.op&&(race.team||race.awak)?'tag bos':'tag')),...(net.awak||[]).map((id,i)=>{const t=el('div',id&&id!==me_?party.nameOf(id):'','tag kru');t.dataset.p=i;return t}));for(const t of $('tags').children)t.hidden=true;if(race.gel)papan();pop(c.tim?'Satu tim!':'Siap-siap!',net.awak?tr('Kamu {p}',{p:tr(TEKS[race.awak.aku][0])}):part==='row'?'Kamu mendayung':part==='dance'?'Kamu belok dan joget':c.tim?tr('Kalahkan {n} bareng-bareng',{n:race.rival.name}):'','',2)}
// ---------- satu perahu, empat peran: siapa yang memegang perahu, dan siapa yang diikuti
const TEKS=[['Tukang Onjai','Belok dan ngebut'],['Anak Pacu','Mendayung ikut irama'],['Tukang Tari','Joget, jangan sampai kecebur'],['Timbo Ruang','Menimba air dan memukul gendang']];
const naikAwak=P=>P.filter(Boolean).map(id=>id===party.t.id?punyaku.naik:party.jalurOf(id).u).reduce((a,b)=>a.map((x,i)=>max(x,b[i]||0)),[0,0,0,0]);
const nyalaT=[0,0,0,0],nyala=i=>{nyalaT[i]=.35};
const namaKru=i=>net?.nama?.[i]||'';
function regu(){const A=race.awak;if(!A)return;$('regu').replaceChildren(...TEKS.map(([n],i)=>{const li=el('li',null,(i===A.aku?'aku ':'')+(A.orang[i]?'':'kosong')),id=net?.awak?.[i];li.append(el('b',tr(n)),el('span',A.orang[i]&&id?namaKru(i):A.orang[i]?'':tr('Otomatis')));return li}))}
function hudAwak(r){const A=r.awak,q=A.aba(),dt=1/60;cls('airp','on',A.air>.05);sty('airp','--k',A.air.toFixed(2));cls('airp','hot',A.air>.45);cls('aba','on',!!q);if(q){sty('aba','--k',clamp(q.t/LAMA_ABA).toFixed(3));cls('aba','ok',q.sudah);$('aba').children[1].textContent=q.sudah?'✓':q.t>.12?Math.ceil(q.t/.62):'!';}
  if(A.aku===TIMBO){const kering=A.air<=.05;const t=tr(kering?'Gendang':'Timba');if(lastTxt.su!==t){lastTxt.su=t;$('surge').firstElementChild.textContent=t}cls('lane','redup',!kering)}
  if(r.dancing)nyalaT[TARI]=.2;if(r.boost>0)nyalaT[MUDI]=.2;const L=$('regu').children;for(let i=0;i<4&&L[i];i++){nyalaT[i]=max(0,nyalaT[i]-dt);const on=nyalaT[i]>0;if(L[i].on!==on){L[i].on=on;L[i].classList.toggle('on',on)}}}
const seqOf=m=>Array.isArray(m?.q)?+m.q.at(-1)?.[0]||0:0;
function awakStep(dt){const P=net.awak,A=race.awak,aku=party.t.id,ada=P.map(id=>!!id&&party.here(id)),pm=ada.indexOf(true);
  P.forEach((id,i)=>{if(!id||A.orang[i]===ada[i])return;A.orang[i]=ada[i];regu();if(mode==='race')pop(tr(ada[i]?'{n} kembali':'{n} keluar',{n:namaKru(i)}),ada[i]?'':tr('{p} jalan otomatis',{p:tr(TEKS[i][0])}),ada[i]?'gold':'bad',4)});
  if(P[pm]===aku){if(!A.pegang)A.ambil(P.map(id=>id?seqOf(stOf(id)):0))}else if(A.pegang)A.lepas(seqOf(stOf(P[pm])));else if(net.pm!==pm)race.heard=seqOf(stOf(P[pm]));net.pm=pm;
  if(A.pegang){P.forEach((id,i)=>{if(ada[i]&&id!==aku)A.dengar(i,stOf(id))});if(!ada[MUDI]&&mode==='race'){const a=pilot(race,false);inp.x=a.x;inp.go=a.go}}else{const m=stOf(P[pm]);if(m)A.tiru(m,dt)}
  const o=race.op;if(o?.fin>0&&!o.seen){o.seen=1;if(!race.done)pop(tr('{n} sampai!',{n:race.rival.name}),'Bosnya duluan. Tetap sampai finis, ya','bad',6)}}
// pemain tiruan untuk uji: mengetuk tepat pada nadanya, menimba, dan ikut aba-aba
function awakAuto(dt){const A=race.awak,n=race.notes.find(n=>!n.ku&&n.t>=race.rt-dt*.6&&n.t<race.rt+dt*.6),q=A.aba();if(q&&!q.sudah&&q.t<=0)A.tekan(race.rt);else if(A.aku===DAYUNG||A.aku===TIMBO&&A.air<=.05){if(n)A.tekan(n.t)}else if(A.aku===TIMBO&&(A.tb=(A.tb||0)-dt)<0){A.tb=.22;A.tekan(race.rt)}}
const stOf=id=>{const s=party.state(id);return s&&s.i===net.id?s:null};
function netStep(dt){if(net.awak)awakStep(dt);else if(race.part){if(!party.here(net.mate)){race.part='';pop(tr('{n} keluar',{n:party.nameOf(net.mate)}),'Sekarang kamu pegang semuanya','bad',4)}else{const m=stOf(net.mate);if(m){if(race.part==='row'){inp.x=clamp(+m.x||0,-1,1);inp.dance=false}race.mate(m,dt)}}}
  net.foes.forEach(([a,b],i)=>{const f=race.foes[i],ha=party.here(a),hb=party.here(b);race.foe(f,stOf(ha?a:b),stOf(hb?b:a),dt);const g=!ha&&!hb;if(g&&!f.gone&&!f.fin)pop(tr('{n} keluar',{n:f.name}),'','bad',1);f.gone=g});
  // bos dijalankan oleh satu perangkat saja; kalau orangnya keluar, yang berikutnya melanjutkan
  if(race.team){const id=net.row.find(i=>party.here(i))||party.t.id;race.sim=id===party.t.id;if(!race.sim)race.boss(stOf(id),dt);
    for(const f of race.foes)if(f.fin>0&&!f.seen){f.seen=1;const w=timWin();if(!race.done)pop(tr('{n} sampai!',{n:f.name}),f===race.op?w?'':'Bosnya duluan. Tetap sampai finis, ya':w?'Tim kalian menang!':'',f===race.op?'bad':'gold',6)}}
  // perahu terakhir tidak ditunggu selamanya
  if(!race.done&&race.part!=='dance'&&!race.ikut){const t=Math.min(...race.foes.filter(f=>f.fin>0).map(f=>f.fin));if(race.rt>t+75||race.rt>660)race.end(-1)}
  if(mode==='end'){if((net.c=(net.c||0)+dt)>.25){net.c=0;ranks()}}}
// tim menang kalau salah satu perahunya sampai sebelum bos
const timWin=()=>{const r=race,h=[r.done&&r.time>0?r.time:0,...r.foes.filter(f=>f!==r.op).map(f=>f.fin)].filter(x=>x>0),b=r.op.fin;return h.length>0&&(!(b>0)||min(...h)<=b)};
function ranks(){const r=race,L=[{me:1,name:net.name,fin:r.done?r.time:0,s:r.me.s,aura:r.aura,team:me.team},...r.foes.map((f,i)=>({f,name:f.name,fin:f.fin||0,s:f.s,aura:f===r.op?null:f.aura,team:ops[i].team,gone:f.gone}))],v=x=>x.fin>0?x.fin:x.fin<0||x.gone?1e6:1e5-x.s;L.sort((a,b)=>v(a)-v(b));
  const p=L.findIndex(x=>x.me)+1,coop=!!net.tim,one=coop&&!r.team,win=r.team?timWin():p===1&&r.time>0,q=JSON.stringify(L.map(x=>[x.name,x.fin,Math.round(x.aura||0),!!x.gone]));r.place=win?1:max(2,p);me.mood=win?'win':'lose';L.forEach((x,i)=>{if(x.f){const w=r.team?(x.f===r.op)!==win:!i;x.f.place=w?1:max(2,i+1);ops[r.foes.indexOf(x.f)].mood=x.fin>0||r.team?w?'win':'lose':''}});if(r.gel&&!win&&!net.hm&&!net.dn&&r.op.fin>0){net.dn=1;akun.lakukan({a:'kalah',tim:true,i:r.gel.i})}if(ends>1.6)bayar(win);if(q===net.q)return;net.q=q;
  $('ettl').textContent=coop?tr(win?r.gel?.b===2?'Kita juara!':'Kita menang!':'Belum menang'):win?tr('Menang!'):r.time<0?tr('Belum sampai'):tr('Urutan ke-{n}',{n:p});const w=L[0],wait=L.some(x=>!x.fin&&!x.gone);$('esub').textContent=coop?win?net.kata||tr('{n} kalah.',{n:r.rival.name})+' '+(r.team?tr('Sorak kampung {n} kali, tolong-menolong {m} kali.',{n:r.sk,m:r.aids}):tr('Kalian kompak!')):tr('{n} sampai duluan. Coba lagi bareng-bareng.',{n:r.rival.name}):wait?tr('Menunggu perahu lain sampai.'):win?tr('Perahumu paling dulu sampai.'):tr('{n} paling dulu sampai.',{n:w.name});$('ea').textContent=num(r.aura);if(r.awak){const[,v,c]=r.awak.andil(),i=r.awak.aku;$('ep').textContent=i===TARI?tr('{n} detik',{n:v.toFixed(1).replace('.',koma())}):v;$('epb').textContent=i===DAYUNG?tr('{n} kali beruntun',{n:c}):tr(c)}else{$('ep').textContent=(r.part==='dance'?r.pct||0:r.pack().ps)+'%';$('epb').textContent=tr('{n} kali beruntun',{n:r.best})}
  if(r.awak){const[j,v]=r.awak.andil();$('esub').textContent+=(lang==='ja'||lang==='zh'?'':' ')+tr('Andilmu: {j} {v}.',{j:tr(j).toLowerCase(),v:r.awak.aku===TARI?tr('{n} detik',{n:v.toFixed(1).replace('.',koma())}):v})}
  $('rank').replaceChildren(...L.map((x,i)=>{const li=el('li',null,x.me?'me':''),k=el('i');k.style.background=x.team.c.base;li.append(el('span',i+1+'.'),k,el('b',x.name),el('span',x.fin>0?clock(x.fin):tr(x.gone?'keluar':x.fin<0?'belum sampai':'masih mendayung')),el('span',x.aura===null?'':tr('{n} aura',{n:num(x.aura)})));return li}))}
function finishNet(){if(jeda)resume();mode='end';ends=0;snd.whistle();snd.bank(3);$('rank').hidden=false;$('ketoko2').hidden=true;hadiahT=null;$('et').textContent=race.time>0?clock(race.time):'–';$('etb').textContent=$('eab').textContent='';$('again').textContent=tr('Balapan lagi');net.q='';ranks();document.body.className='end net';for(const t of $('tags').children)t.hidden=true}
// nama melayang di atas perahu teman
const tv=V(0,0,0);function tags(){if(!net&&!race.rek||mode!=='race')return;[...$('tags').children].forEach((t,i)=>{const kr=t.dataset.p,b=kr===undefined?ops[i]:me;if(kr===undefined)tv.set(0,3.3,1);else tv.set(...[[.3,1.9,HL-2.6],[.35,1.75,me.z(6)],[0,2.75,PROW],[0,2.25,me.z(4)+1.05]][kr]);b.g.localToWorld(tv);const d=tv.distanceTo(cam.position);tv.project(cam);const on=tv.z<1&&d<170&&abs(tv.x)<1.05&&abs(tv.y)<1&&race.rt>-1&&(kr===undefined||!!t.textContent&&race.rt<14);t.hidden=!on;if(on)t.style.transform=`translate(${((tv.x*.5+.5)*innerWidth).toFixed(1)}px,${((.5-tv.y*.5)*innerHeight).toFixed(1)}px) translate(-50%,-100%)`})}

// ---------- kamera
const cp=V(0,0,0),ct=V(0,0,0),tp=V(0,0,0),tt=V(0,0,0),q1=V(0,0,0),cv=V(0,0,0),lc=V(0,0,0);let fov=62,roll=0,cut=true,ay=null,flipK=0,focus=[0,10,1];
// menu: pemandangan sedikit ikut arah tetikus, dan papan kayunya bergeser ke arah sebaliknya
const lirik={x:0,y:0,a:0,b:0},geserPapan=()=>{const x=(-lirik.a*7).toFixed(1),y=(-lirik.b*4).toFixed(1);if(x+y!==lirik.s){lirik.s=x+y;const s=$('papanr').style;s.setProperty('--px',x+'px');s.setProperty('--py',y+'px')}};addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!TENANG.matches){lirik.x=e.clientX/innerWidth*2-1;lirik.y=e.clientY/innerHeight*2-1}},{passive:true});
function camera(dt){const g=me.g,tall=innerHeight>innerWidth,ch=me.ch,rs=rate(me.s,ch);let k=9,f=tall?74:60;
  // tinggi kamera mengikuti air dengan halus supaya jeram terasa, tapi gambar tidak ikut terguncang
  const base=min(me.y,me.wl+.6);ay=ay===null||cut?base:damp(ay,base,mode==='race'?6:12,dt);const W=(x,y,z,o,own=0)=>{g.localToWorld(o.set(x,y,z));if(!own)o.y+=ay-me.y;return o};focus=[0,10,1];
  const jr=adegan.kamera(W,tall,tp,tt);if(jr){f=jr.f;k=jr.k;focus=jr.focus;if(jr.cut)cut=post.fresh=true;camera.jurus=1}else if(camera.jurus){camera.jurus=0;if(mode==='menu')cut=post.fresh=true}
  if(jr);else if(ltoko?.aktif)ltoko.cam(W,tall,(v,o)=>{f=v;k=7;focus=o},T,tp,tt);
  else if(mode==='menu'){const a=T*.06,q=sin(a)*.5;lirik.a=damp(lirik.a,lirik.x,2.6,dt);lirik.b=damp(lirik.b,lirik.y,2.6,dt);geserPapan();W(2.7+q*.7+lirik.a*.22,2.05+.15*sin(T*.3)+lirik.b*.12,PROW+4.6+q,tp);W((tall?.1:-.95)-lirik.a*.06,1.75,PROW-2.0,tt);if(tall)W(1.9,2.2,PROW+5.6,tp);f=tall?62:46;k=3;focus=[.010,5.2,1.6]}
  else if(mode==='race'){camera.fin=0;const pre=race.rt<0?sst(beatTime(-8),-.5,race.rt):1;camK=damp(camK,race.dancing&&(!race.auto||race.awak?.aku===TARI)?1:0,race.dancing?2.6:3.2,dt);const sp=clamp(me.gs/26,0,1.3),q=camK*camK*(3-2*camK),nose=max(0,-sin(me.pitch)*HL);
    flipK=damp(flipK,me.flipT>.5?1:0,me.flipT>.5?4:1.8,dt);
    const a=V(0,3.35+(race.easy&&race.part!=='row'?.95:0)+(tall?.9:0)+nose*1.05+sp*.15,HL-.1+(tall?1.4:0)+sp*.5),b=V(2.35,2.75+nose*.4,PROW+5.9);a.lerp(b,q);a.lerp(V(4.6,4.6,HL-1.5),flipK);W(a.x,a.y,a.z,tp);W(mix(0,-.15,q),mix(1.0,1.75,q),mix(-13,PROW-6,q),tt);
    // pandangan ditarik ke arah sungai di depan: tikungan, turunan, dan ujung lorong kelihatan lebih dulu
    {const d=30+sp*8,e=ch?min(me.s+d*rs,BR[ch].b-2):me.s+d;place(e,me.u*.45,wy(e,ch)+1.3,q1,ch);tt.lerp(q1,(.50-.22*q)*(1-flipK)*pre)}tt.lerp(W(0,.4,-1,q1),flipK*.85);
    if(pre<1){const s=V(5.2,1.25,PROW-3.6);s.lerp(a,sst(.35,1,pre));W(s.x,s.y,s.z,tp);const e=sst(.30,.95,pre);q1.copy(tt);W(0,mix(1.5,1,pre),mix(PROW+2,-13,e),tt).lerp(q1,sst(.7,1,pre));k=30}
    // pembuka: menyusuri wajah para pendayung, lalu pindah ke sapuan ke belakang perahu
    const u=(race.rt-beatTime(-8))/(-.5-beatTime(-8)),close=u<.46;if(close){const e=u/.46;W(mix(-.16,.20,e),mix(1.24,1.36,e),mix(-7.75,-7.35,e),tp,1);W(tall?-.42:mix(.05,-.04,e),tall?1.02:1.13,-5.2,tt,1);f=tall?60:44;focus=[.012,2.0,1.1]}if(close!==camera.close){if(camera.close!==undefined)cut=post.fresh=true;camera.close=close}
    f+=close?0:sp*9+(race.fast?3:0)+(race.boost>0?9:0)+(me.air>.05?6:0)-q*4-flipK*6;if(!close)tt.addScaledVector(q1.set(cos(heading(me.s,ch)),0,sin(heading(me.s,ch))),race.steer*1.3)}
  else{const a=ends*.10+.5;const e=sst(3.2,6.5,ends);W(mix(.55,4.6*cos(a)+.4,e),mix(1.42,1.65+ends*.03,e),mix(-7.85,PROW-4.8*sin(a)-1.2,e),tp);W(tall?0:mix(1.0,1.4,e),mix(1.30,1.55,e),mix(-5.4,PROW+1.2,e),tt);if(!camera.fin){camera.fin=1;cut=post.fresh=true}if(ends<.9){k=3.2}f=tall?60:48;focus=[.010*(1-e),2.4,1.1]}
  if(cut){cp.copy(tp);ct.copy(tt);cut=false;fov=f;lc.copy(tp);if(jr)roll=jr.roll}else{ // ikut perahu persis, sisanya menyusul halus
    const mv=q1.subVectors(g.position,camera.last||g.position);mv.y=0;cp.add(mv);ct.add(mv);const h=1-Math.exp(-k*dt);cp.lerp(tp,h);ct.lerp(tt,1-Math.exp(-k*.75*dt));fov=damp(fov,f,3,dt)}
  camera.last=(camera.last||V(0,0,0)).copy(g.position);shake=damp(shake,0,4.2,dt);
  // tiap kayuhan mendorong perahu maju, kamera tertinggal sedikit lalu menyusul
  for(let q=0;q<2;q++){sv+=(-lag_*70-sv*11)*dt*.5;lag_+=sv*dt*.5}
  cam.position.copy(cp);if(mode==='race'){const h=heading(me.s,ch);cam.position.x-=sin(h)*lag_*2.2;cam.position.z+=cos(h)*lag_*2.2;cam.position.y+=lag_*.5+.03*sin(T*1.9);cam.position.x+=.025*sin(T*1.3)}
  // guncangan: benturan, gemuruh jeram, dan angin
  const rum=mode==='race'?rough(me.s,ch)*clamp(me.gs/24)*.035+abs(race.wind)*.02+(race.boost>0?.015:0):0,sh=shake*shake*.9+shake*.25;cam.position.x+=sh*.16*sin(T*53)+rum*sin(T*31+1);cam.position.y+=sh*.18*sin(T*61)+rum*sin(T*37);
  if(jr){const w=cam.position.distanceTo(g.position)<22?me.wl:wy(me.s,ch);cam.position.y=max(cam.position.y,w+.38)}else if(mode==='race'&&!camera.close){const w=wy(me.s-HL*rs,ch)+wave(me.s-HL,me.u,wt,rough(me.s,ch));cam.position.y=max(cam.position.y,w+1.1)}else cam.position.y=max(me.wl+.45,cam.position.y);
  cam.up.set(0,1,0);cam.lookAt(ct);if(ltoko?.aktif)ltoko.geser(tall,cam);roll=damp(roll,jr?jr.roll:mode==='race'?-race.steer*.045+clamp(me.phi,-.5,.5)*.22+race.wind*.02:0,4,dt);cam.rotateZ(roll+sh*.035*sin(T*47)+rum*.10*sin(T*29));cam.fov=fov+(mode==='race'?lag_*9:0);cam.updateProjectionMatrix();cam.updateMatrixWorld();cv.subVectors(cam.position,lc).divideScalar(max(dt,.001));if(cv.length()>80)cv.set(0,0,0);lc.copy(cam.position)}

// ---------- satu langkah
const aba=(t,c)=>{pop('','',c,5);pops.firstElementChild.textContent=t;pops.lastElementChild.textContent=lang==='id'?'':tr(t)};
// efek dayung: percikan berwarna di ujung tiap dayung, hanya hiasan
function percik(w,ef,vel,aku){if(!aku&&Math.random()<.5)return;const v=q1.set(vel.x*.45,.9,vel.z*.45);if(ef==='kertas'){for(let i=aku?LOW?2:4:1;i--;)fx.add(w.x,w.y+.1,w.z,v.x+(Math.random()-.5)*2.4,2.2+2.2*Math.random(),v.z+(Math.random()-.5)*2.4,1.7+Math.random(),.045+.03*Math.random(),2)}else fx.bara(w,ef,aku?LOW?3:8:2,.95,.15,v,.95,.06)}
let anchor=null,crowd=0,party_c=0,fire_c=0;
function step(dt,auto){T+=dt;time.value=T;let beat;
  if(mode==='menu'){wt=T;me.dance=damp(me.dance,1,2,dt);me.v=3.2;me.gs=0;me.s=race.from;me.u=-5.2;beat=T*104/60;if(beat%1<(me._b??0)){me.stroke=0}me._b=beat%1;for(const op of ops){op.v=3;op.s=race.from-1;op.u=5.2;op.dance=.6;if(((beat+.1)%1)<(op._b??0))op.stroke=0;op._b=(beat+.1)%1}ltoko?.langkah(dt)}
  else{const a=auto?pilot(race,auto.dance,auto.cuts||[],auto.boost??true):null;inp.x=a?a.x:clamp((key.arrowright||key.d?1:0)-(key.arrowleft||key.a?1:0)+touchX,-1,1);inp.dance=a?a.dance:!!(key.arrowup||key.w||touchD||race.awak?.aku===TARI&&(key[' ']||key.shift||goId!==null));inp.go=a?!!a.go:!!(key[' ']||key.shift||key.arrowup||key.w||goId!==null);
    if(auto&&!race.auto){const n=race.notes.find(n=>!n.hit&&n.t>=race.rt-dt*.6&&n.t<race.rt+dt*.6);if(n)race.tap(n.t+(auto.err||0)*(Math.random()-.5))}
    if(auto&&race.awak)awakAuto(dt);if(auto?.jurus&&race.jurus?.siap)lepasJurus();
    if(mode==='end'){ends+=dt;inp.x=clamp(-race.me.u*.08+kap()*race.me.gs*1.3,-1,1);inp.dance=false;if(race.me.s>race.to+(race.gel?45:95))race.me.v*=1-dt*1.2}
    if(net)netStep(dt);race.update(dt,inp);wt=race.rt;if(race.rek&&mode==='race')race.rek.catat(race.rt,race.me,race.boost>0,race.flipT>0,race.done);events();beat=race.beat;
    // hitungan mulai
    for(const[b,t]of[[-4,'Satu'],[-3,'Dua'],[-2,'Tigo'],[-1,'Siap'],[0,'Dayung!']])if(race.lastB<b&&beat>=b){aba(t,b?'':'gold');if(b===0){snd.whistle();flash=.08}}race.lastB=beat;
    {const{s,u,v,gs,psi,ch,phi}=race.me;Object.assign(me,{s,u,v,gs,psi,ch,flipT:race.flipT||0,flipD:race.flipD||1,boost:race.boost});me.phi=damp(me.phi,phi,22,dt)}const win=mode==='end'&&race.place===1;me.dance=damp(me.dance,race.dancing||win?1:.0,5,dt);me.wob=race.wob;me.genangan(race.awak?race.awak.air:0);
    race.foes.forEach((f,i)=>{const op=ops[i];op.s=f.s;op.u=f.u;op.v=f.v;op.gs=f.gs||f.v;op.psi=f.psi;op.ch=f.ch||0;op.phi=damp(op.phi,f.phi||0,14,dt);op.flipT=f.flipT||0;op.flipD=f.flipD||1;op.boost=f.boost||0;if(f===race.op||f.hantu){op.dance=damp(op.dance,sin(T*.35)>.1||mode==='end'&&!win?1:.1,3,dt);if(race.rt>0){const b=beat+.04;if(Math.floor(b)!==op._f){op._f=Math.floor(b);op.stroke=0;op.kick=1}}}
      else{op.dance=damp(op.dance,f.d||f.fin>0&&f.place===1?1:0,5,dt);op.wob=f.w||0;if(f.row){op.stroke=0;op.kick=1;f.row=false}if(f.fell){op.fall=2.4;op.shock=1.7;f.fell=false}}})}
  water.u.T.value=wt;const all=[me,...ops];for(const b of all){b.stroke+=dt;b.fall=max(0,b.fall-dt);const vis=b===me||abs(b.s-me.s)<340&&!ltoko?.aktif&&!(b.gaib&&mode==='end'&&ends>.7)&&!adegan.sorot;b.g.visible=vis;if(!vis)b.y=null;
    const tr=(b===me?-(race.steer||0)*.02:0)+(b===me?b.wob*.10*sin(T*7.3):0)+.012*sin(T*2.1+b.i);b.rv+=((tr-b.roll)*60-b.rv*9)*dt;b.roll+=b.rv*dt;if(vis)b.update(T,dt,beat,wt);
    let bow=b.s+HL-.6,bu=b.u+(HL-.6)*sin(b.psi),bc=b.ch;if(bc){const m=shift(bow,bu,bc,0);if(abs(m.u)<halfW(m.s)+4.6){bow=m.s;bu=m.u;bc=0}}if(b.hch!==bc){b.hch=bc;b.prevBow=bow}if(b.gaib)b.pudar(.44*(mode==='end'?sst(.7,0,ends):1)*mix(.12,1,max(sst(1.3,3.8,abs(b.u-me.u)),sst(17,25,abs(b.s-me.s)))));else if(bow>b.prevBow&&!(b.angkat>.4))water.stamp(b.i,b.prevBow,bow,bu,wt,clamp(b.v/11),bc);b.prevBow=max(b.prevBow,bow);if(mode==='menu')b.prevBow=bow}
  for(const b of all)b.g.updateMatrixWorld();
  for(const b of all){if(!b.g.visible||b.angkat>.4){b.kick=b.land=0;continue}if(b.gaib){b.land=b.kick=0;if(mode==='race'&&(b.em=(b.em||0)+dt)>.09){b.em=0;fx.bara(b.world((Math.random()-.5)*1.2,.7,-HL+Math.random()*HL*2),'air',1,.5,.5,V(0,.5,0),1.1,.05)}continue}const h=heading(b.s,b.ch)+b.psi,gv=b.gs||b.v,vel=V(sin(h)*gv,0,-cos(h)*gv),rgh=rough(b.s,b.ch),y=b.wl;if(b.kick&&(b===me||abs(b.s-me.s)<70)){b.kick=0;b.sp=.05}
    if(b.sp>0&&(b.sp-=dt)<=0&&!(b.sw>0))for(let k=0;k<18;k++){const w=b.paddleAt(k);w.y=max(w.y,y-.05);if(b.team.efek)percik(w,b.team.efek,vel,b===me);fx.splash(w,vel,b===me?(LOW?3:b.boost>0?7:5):2,(.62+.3*clamp(gv/20))*(b.boost>0?1.3:1))}
    // air terbelah di haluan, makin buas di jeram
    b.em=(b.em||0)+dt*gv*(LOW?1.4:2.6)*(1+1.4*rgh);for(;b.em>1;b.em--){const sd=Math.random()<.5?-1:1,w=b.world(sd*(.25+.5*Math.random()),0,-HL+1.4+Math.random()*3.2),c=cos(h),s=sin(h),q=sd*(1+1.8*Math.random())*(1+rgh*.6);fx.add(w.x,y+.08,w.z,vel.x*.55+c*q,(.7+1.7*Math.random()*gv/18)*(1+rgh*.8),vel.z*.55+s*q,.7,.009+.016*Math.random(),0);if(Math.random()<.22+.25*rgh)fx.add(w.x,y+.12,w.z,vel.x*.5+c*q,.5+rgh,vel.z*.5+s*q,.8,.16+.14*Math.random()+rgh*.15,1)}
    if(b.land>0){const p=b.land;b.land=0;for(const[x,z]of[[-1,-HL+2],[1,-HL+2],[-1.3,-3],[1.3,-3],[-1.2,4],[1.2,4]]){const w=b.world(x,0,z);w.y=y+.05;fx.slam(w,vel,p*(LOW?.6:1)*(z<0?1:.6))}if(b===me){jolt(.35+.6*p);wet=max(wet,.4*p);snd.slam(p)}}
    if(b.sw>.3&&(b.sc=(b.sc||0)+dt)>.07){b.sc=0;const w=b.world((Math.random()-.5)*4,0,(Math.random()-.5)*16);w.y=y;fx.splash(w,V(0,0,0),5,.8)}}
  if(plunge>0&&(plunge-=dt)<=0){const w=me.world(1.6,0,PROW+.6);w.y=me.wl;for(let i=0;i<6;i++)fx.splash(w,V(0,0,0),16,1.7)}
  if(mode!=='menu'||hurry>0)halang.update(race,me.s,me.ch,T,wt);if(mode!=='menu')roh.bos(race,dt,T,wt,kapal);if(adegan.a&&!adegan.tamu&&mode==='end')adegan.usai=true;adegan.update(dt,T,wt,!adegan.tamu&&mode!=='menu'?race.jurus?.a?.t??null:null);if(adegan.jalan&&adegan.lewat(adegan.a.lepas)&&!adegan.tenang){jolt(1);wet=max(wet,adegan.a.id==='naga'||adegan.a.id==='buayo'?.7:.3)}if(adeganT>0&&(adeganT-=dt)<=0)$('jrs').classList.remove('on');ltoko?.update(dt,T,wt);
  {const U=water.u;let i=0,w=0;for(const o of race.obs){if(o.s<me.s-30)continue;if(o.s>me.s+260)break;if(o.k===3){if(w<3)U.wp.value[w++].set(o.s,o.u,o.r,o.rot)}else if(i<12&&(o.k===1||o.k===4&&o.t>=1.05||(o.k===0||o.k===2)&&o.on||o.k===5&&o.t>=1.35))U.obs.value[i++].set(o.s+1e4*o.ch,race.at(o),o.k===1||o.k===4?o.r*1.05:o.k===5?1.6:1.2,o.k===1||o.k===4?1:2)}for(;i<12;i++)U.obs.value[i].z=0;for(;w<3;w++)U.wp.value[w].z=0;
    const C=race.cur,j=max(0,C.findIndex(c=>c.s1>me.s-30));for(let n=0;n<8;n++){const c=C[j+n];c?U.cur.value[n].set(c.s0,c.s1,c.u,c.w):U.cur.value[n].w=0}}
  camera(dt);tags();
  const Y=wy(me.s,me.ch),c0=cave(cam.position.x,cam.position.z),inC=c0&&c0.d<2&&cam.position.y<c0.y+13?1:0;
  const thunder=light.update(me.s,dt,place(me.s+14,me.u*.5,Y,tp,me.ch),{cave:inC,quiet:mode==='menu'}),L=light.c;if(thunder)snd.thunder();
  tanah.update(cam.position,hurry>0?(hurry--,12):LOW?2.2:2.8);land.update(cam.position);land.glow(light.lamps,cam.position,T,L.lamp);adegan.terangi(light.lamps);
  fx.fly(cam.position,T,me.s,Y);if(!me.ch)fx.rapid(me.s,dt,60*Qy.drops);fx.rain.material.uniforms.cv.value.copy(cv);fx.flush();
  const near=me.s<race.from+90||me.s>race.to-190||(me.s>MK.sawah+90&&me.s<MK.sawah+250)||(me.s>MK.raya+70&&me.s<MK.raya+210)||(me.s>MK.danau+100&&me.s<MK.danau+195);crowd=damp(crowd,near?1:.06,1.5,dt);
  {let rp=0;for(const o of[-10,15,45])rp=max(rp,rough(me.s+o,me.ch)*(o>30?.6:1));let fd=1e9;for(const f of land.falls)fd=min(fd,f.p.distanceTo(cam.position));snd.air({v:me.gs||me.v,crowd:crowd*(race.dancing?1.35:1),rain:L.rain*(1-.75*light.cave),wind:clamp(L.wind*.5+abs(race.wind)*.8)*(1-.8*light.cave),rapid:rp*(mode==='race'?1:.4),fall:sst(90,8,fd),cave:light.cave,night:L.lamp})}
  snd.hype=damp(snd.hype,race.dancing||race.boost>0||mode==='end'&&race.place===1?1:0,6,dt);
  if(mode!=='menu'){hud(dt)}flash=damp(flash,0,5,dt);wet=max(0,wet-dt*.24);if(mode==='race'){if(race.fast||race.boost>0)wet=max(wet,min(.26,wet+dt*.7));const w=max(L.rain*.34*(1-light.cave),rough(me.s,me.ch)*.24*clamp(me.gs/22));if(wet<w)wet=min(w,wet+dt*.5)}
  const F=post.fin.uniforms;F.wet.value=wet;F.flash.value=flash;F.sat.value=L.sat*(1+.10*camK);F.expo.value=L.exp;post.sunK=(1-L.rain)*(1-light.cave);F.zoom.value=damp(F.zoom.value,mode==='race'?(race.boost>0?1:0)*.9+clamp((me.gs-20)/22)*.45+(me.air>.05?.4:0):0,5,dt);F.dof.value.set(LOW?0:focus[0],focus[1],focus[2]);adegan.layar(F);ltoko?.layar(F);
  if(mode==='end'){if(race.place===1&&ends<5&&(party_c+=dt)>.16){party_c=0;const w=me.world((Math.random()-.5)*9,2.6,PROW-3+Math.random()*12);fx.burst(w,LOW?9:22)}if((fire_c-=dt)<=0&&ends<40){fire_c=.35+Math.random()*(race.place===1?.7:1.6);const p=place(me.s+40+Math.random()*90,(Math.random()*2-1)*46,Y+34+Math.random()*26);fx.boom(p,LOW?60:150,.8+.5*Math.random());snd.boom(.35,false);flash=max(flash,.035)}}return beat}
const kap=()=>{const a=heading(race.me.s),b=heading(race.me.s+4);return(b-a)/4};
const MUSIC={tepian:1,rimba:1.5,jeram:2,naga:2,danau:.5,ngarai:2.5,terjun:3,rawa:2.6,sawah:1.5,raya:3};
function music(){if(!snd.live)return;const now=snd.c.currentTime;if(mode==='menu')return;const off=now-race.rt;if(anchor===null||abs(off-anchor)>.030)anchor=off;else anchor=mix(anchor,off,.03);const z=ZONE[clamp(race.zone,0,ZONE.length-1)].id;snd.schedule(race.beat,b=>beatTime(b)+anchor,race.rt<beatTime(-4)?0:mode==='end'?3:min(3,MUSIC[z]+(race.gel?.b===2?.5:0)),z==='rawa'||z==='ngarai')}
let ratio=1,W0=0,H0=0;
function size(){W0=innerWidth;H0=innerHeight;const p=min(devicePixelRatio||1,Qy.px)*ratio;R.setPixelRatio(1);const w=max(2,W0*p|0),h=max(2,H0*p|0);R.setSize(w,h,false);post.size(w,h);cam.aspect=W0/max(1,H0);cam.updateProjectionMatrix()}
addEventListener('resize',()=>{size();cut=true});
let odd=0;
function draw(dt){R.info.reset();scene.updateMatrixWorld();for(const b of[me,...ops])if(b.g.visible)b.crew.lod(cam.position);if(!LOW||odd++%2===0||cut)water.reflect(R,scene,cam,[...fx.soft,...tanah.small,...roh.tanda(),...adegan.tanda()],wy(me.s+9*rate(me.s,me.ch),me.ch));post.render(scene,cam,me.shell,T,dt)}

// ---------- mulai
setup(level);size();step(1/60,null);await tanah.ready(cam.position,tick);prog(.97);await tick();
// semua bahan disiapkan sekarang, supaya wilayah baru tidak membuat gambar tersendat
{const tmp=[],p=place(30,0,3),old=[];for(const k in tanah.T)tmp.push(...tanah.many(k,[[p.x,p.y,p.z,1,0]],{cx:p.x,cz:p.z,i:0,j:0}));scene.traverse(o=>{old.push([o,o.visible,o.frustumCulled]);if(o!==light.sky)o.visible=true;o.frustumCulled=false});
  // browser kadang terus menjawab "belum siap" kalau GPU sedang sibuk; lewat 4 detik, gambar saja langsung
  try{await Promise.race([R.compileAsync(scene,cam),new Promise(r=>setTimeout(r,4000))])}catch{}for(const k in A)if(A[k]?.isTexture)R.initTexture(A[k]);await tick();draw(1/60);old.forEach(([o,v,f])=>{o.visible=v;o.frustumCulled=f});tmp.forEach(o=>{scene.remove(o);o.dispose()})}
post.fresh=true;post.exF=0;for(let i=0;i<3;i++){step(1/60,null);draw(1/60)}prog(1);$('load').hidden=true;document.body.className='menu';
bahasa(lang);lakun.kartu();lakun.muat5();
const undangan=()=>{const k=/^#teman-([a-z0-9]{8})$/i.exec(location.hash)?.[1];if(k&&mode==='menu'&&(!lembar||lembar.id==='masuk')){setHash('');lharian.undangan(k.toUpperCase());return true}};
// siapa yang masuk di sini? Yang datang dari undangan atau uji otomatis langsung jadi tamu; yang lain memilih sendiri di layar masuk
(async()=>{const link=undangan();if(!link&&hashCode())lobby();await akun.mulai();if(akun.st==='keluar'&&otoTamu)await akun.jadiTamu();otoTamu=false;await lmasuk.hash();tahanMasuk=false;lmasuk.segarkan()})();
addEventListener('hashchange',async()=>{if(undangan())return;if(hashCode()){if(mode==='menu')lobby()}else if(mode==='menu'&&await lmasuk.hash())lmasuk.segarkan()});
let prev=performance.now(),slow=0,quick=0,ups=0,frames=0;
const manual=/step/.test(H),auto=/auto/.test(H)?{dance:true,err:.05,cuts:[1,3],jurus:true}:null;
function loop(now){requestAnimationFrame(loop);const raw=(now-prev)/1000;prev=now;if(paused||raw<=0)return;let dt=min(raw,.05);lastPerf=performance.now()/1000;if(net){let d=(performance.now()-net.t0)/1000-race.rt;if(d<=0)return;for(;d>.06;d-=.05)race.update(.05,inp);dt=d}step(dt,mode==='menu'?null:auto);music();draw(dt);
  // ketajaman turun kalau perangkat kewalahan, dan naik lagi pelan-pelan kalau ternyata sanggup
  if(raw<.25&&++frames>40){slow=raw>1/45?slow+1:max(0,slow-1);quick=raw<1/57?quick+1:max(0,quick-4);if(slow>40&&ratio>.5){ratio*=.85;slow=quick=0;frames=0;size()}else if(quick>900&&ratio<.99&&ups<3){ups++;ratio=min(1,ratio/.92);quick=0;frames=0;size()}}}
if(!manual)requestAnimationFrame(loop);
// alat uji: melangkah tanpa menunggu waktu
window.PACU={step(n,dt=1/60,a={dance:true}){for(let i=0;i<n;i++){if(i===n-1)draw(dt);step(dt,mode==='menu'?null:a)}draw(dt)},start,draw,size,setup,TEAMS,get race(){return race},get akun(){return akun},get harian(){return lharian},get masuk(){return lmasuk},get profil(){return lakun},get lembar(){return lembar?.id},get hadiah(){return hadiahT},get musim(){return musim},set musim(v){musim=M.rapikan(v)},get musimTim(){return musimTim},set musimTim(v){musimTim=M.rapikan(v)},M,get mode(){return mode},get net(){return net},get party(){return party},get ops(){return ops},info:()=>({tri:R.info.render.triangles,calls:R.info.render.calls,ratio,gfx,w:R.domElement.width}),cam,light,tanah,land,fx,post,snd,R,scene,halang,water,roh,adegan,peti,get toko(){return ltoko},buka,tutup,get rohku(){return rohku},P,mainkan,lepasJurus,get me(){return me},set cut(v){cut=v},
  // lompat ke tempat tertentu, untuk memeriksa wilayah
  async jump(s,u=0,ch=0){const m=race.me;Object.assign(m,{s,u,ch,psi:0,phi:0,om:0,v:20,gs:22});race.obs.forEach(o=>{if(o.s<s-5)o.passed=1});for(const f of race.foes){f.s=s+14;f.u=u>0?u-7:u+7;f.v=18}race.drop=9;me.y=null;for(const o of ops)o.y=null;cut=true;water.clear();step(1/60,{dance:false});await tanah.ready(cam.position)}};
