// Musik dan suara, semuanya dibangkitkan saat main: gendang, celempong, tepuk, air, dan sorak.
import {clamp} from './river.js';
const N=(b)=>146.83*Math.pow(2,b/12); // dari D
const LOW='x...x...x...x...',HI='..x.x.x...x.x.xx',CLAP='....x.......x...',SH='x.xxx.xxx.xxx.xx';
const MELD=[[12,null,15,17,19,null,17,15],[12,15,17,null,22,19,17,null],[24,null,22,19,17,null,19,22],[19,17,15,12,15,null,12,null]]; // nada gelap untuk rawa dan ngarai
const MEL=[[12,null,14,16,19,null,16,14],[12,14,16,null,21,19,16,null],[24,null,21,19,16,null,19,21],[19,16,14,12,14,null,12,null]],BASS=[0,0,-3,-5];
export class Sound{
  constructor(){this.on=true;this.vm=this.ve=1;this.hype=0;this.next=0}
  start(){if(this.c){this.c.resume?.();return}try{const c=this.c=new(window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'}),o=this.out=c.createGain(),k=c.createDynamicsCompressor();o.gain.value=this.on?.8:0;k.threshold.value=-14;k.ratio.value=5;o.connect(k).connect(c.destination);this.mus=c.createGain();this.mus.gain.value=.9*this.vm;this.mus.connect(o);const am=this.amb=c.createGain();am.gain.value=this.ve;am.connect(o);
      {const L=c.sampleRate*1.5|0,ir=c.createBuffer(2,L,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);let y=0;for(let i=0;i<L;i++){const t=i/L;y+=((Math.random()*2-1)-y)*(.55-.4*t);d[i]=y*Math.pow(1-t,3.2)*(i<900?i/900:1)}}const v=c.createConvolver(),g=c.createGain();v.buffer=ir;g.gain.value=.34;this.mus.connect(v);v.connect(g).connect(o);this.rev=v;this.sfx=c.createGain();this.sfx.gain.value=this.ve;this.sfx.connect(o);this.gema=c.createGain();this.gema.gain.value=.12;this.sfx.connect(this.gema);this.gema.connect(v)}
      const e=this.echo=c.createDelay(.6);e.delayTime.value=.27;const f=c.createGain();f.gain.value=.28;const w=c.createGain();w.gain.value=.30;e.connect(f).connect(e);e.connect(w).connect(o);
      const n=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nz=n;
      const loop=(type,fr,q)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=n;s.loop=true;b.type=type;b.frequency.value=fr;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(am);s.start();return{b,g}};
      this.water=loop('bandpass',520,.5);this.roar=loop('lowpass',420,.4);this.roar2=loop('bandpass',1150,.5);this.rain=loop('highpass',3200,.3);this.rain2=loop('bandpass',1500,.4);this.wind=loop('bandpass',340,2.2);this.wind2=loop('bandpass',760,5);this.crowd=loop('bandpass',950,.9);this.crowd2=loop('bandpass',1700,1.4);this.cic=loop('bandpass',5200,9);{const l=c.createOscillator(),a=c.createGain();l.frequency.value=23;a.gain.value=.010;this.cicA=a;l.connect(a).connect(this.cic.g.gain);l.start()}c.resume?.()}catch{this.c=null}}
  get live(){return this.c&&this.c.state==='running'}
  get lag(){return this.live?clamp(this.c.outputLatency||0,0,.12):0}
  // keras musik dan efek, 0 sampai 1
  vol(m,e){this.vm=m;this.ve=e;if(this.c){const t=this.c.currentTime;this.mus.gain.setTargetAtTime(.9*m,t,.03);this.sfx.gain.setTargetAtTime(e,t,.03);this.amb.gain.setTargetAtTime(e,t,.03)}}
  mute(v){this.on=!v;if(this.c)this.out.gain.setTargetAtTime(v?0:.8,this.c.currentTime,.03)}
  tone(t,f,a,d,type='sine',f1=0,to=this.mus){const c=this.c,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d*.6);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.003);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(to);o.start(t);o.stop(t+d+.02);return g}
  hiss(t,a,d,type,f,q=1,to=this.mus){const c=this.c,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nz;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.004);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(g).connect(to);s.start(t,Math.random());s.stop(t+d+.02)}
  drum(t,a=1){this.tone(t,150,.75*a,.32,'sine',52);this.tone(t,320,.16*a,.07,'triangle',140);this.hiss(t,.16*a,.05,'lowpass',900)}
  slap(t,a=1){this.tone(t,430,.20*a,.09,'triangle',260);this.hiss(t,.20*a,.07,'bandpass',1900,.9)}
  gong(t,n,a=.16){const f=N(n);for(const[r,l,d]of[[1,1,.75],[2.01,.35,.5],[2.74,.30,.35],[5.2,.10,.16]]){const g=this.tone(t,f*r,a*l,d);if(r===1)g.connect(this.echo)}}
  hey(t,a=.2){for(const f of[196,247,294])for(const[bf,q]of[[700,5],[1250,6]]){const c=this.c,o=c.createOscillator(),b=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*(1+Math.random()*.02),t);o.frequency.linearRampToValueAtTime(f*.9,t+.16);b.type='bandpass';b.frequency.value=bf;b.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(b).connect(g).connect(this.out);o.start(t);o.stop(t+.25)}}
  // time(b): kapan hitungan b berbunyi, dalam detik jam AudioContext
  schedule(beat,time,level,dark){if(!this.live)return;const ML=dark?MELD:MEL;let q=Math.max(this.next,Math.ceil((beat-.05)*4));for(;;q++){let t=time(q/4);if(t>this.c.currentTime+.14)break;if(t<this.c.currentTime-.02)continue;t=Math.max(t,this.c.currentTime);const i=((q%16)+16)%16,bar=Math.floor(q/16),b=((bar%4)+4)%4,calm=level>0&&level<1;
      if(calm?i===0||i===8:LOW[i]==='x')this.drum(t,calm?.55:i?.85:1);if(level>=1&&HI[i]==='x')this.slap(t,.6+.4*(i%4===2));if(level>=1&&SH[i]==='x')this.hiss(t,.05,.035,'highpass',6500);
      if(level>0&&i%2===0){const n=ML[b][i/2];if(n!=null&&(!calm||i%4===0))this.gong(t,n,calm?.17:.13+.05*this.hype)}
      if(level>=1.5&&CLAP[i]==='x')this.hiss(t,.42,.11,'bandpass',1500,.8);
      if(level>=2&&(i===0||i===6||i===10))this.tone(t,N(BASS[b]-12),.34,.30,'triangle');
      if(level>=2.5&&(i===3||i===11||i===14))this.drum(t,.55);if(level>=3&&b===3&&i>=8&&i%2===1)this.slap(t,.9);
      if(this.hype>.5){if(i%4===2)this.tone(t,N(BASS[b]),.20,.13,'square');if(i%2)this.gong(t,ML[b][(i-1)/2]??12,.05);if(i===12)this.hey(t,.22)}}
    this.next=q}
  row(good){if(!this.live)return;const t=this.c.currentTime;this.hiss(t,good?.34:.18,.22,'bandpass',good?1100:600,.7,this.sfx);if(good>1)this.tone(t,1174,.05,.12,'sine',0,this.sfx)}
  bad(){if(this.live)this.tone(this.c.currentTime,110,.25,.16,'triangle',70,this.sfx)}
  hit(){if(!this.live)return;const t=this.c.currentTime;this.tone(t,95,.9,.35,'sine',38,this.sfx);this.hiss(t,.6,.25,'lowpass',700,1,this.sfx);this.hiss(t+.02,.35,.12,'bandpass',2100,1.5,this.sfx)}
  plunge(){if(!this.live)return;const t=this.c.currentTime;this.hiss(t+.30,.7,.6,'bandpass',700,.6,this.sfx);this.hiss(t+.36,.5,1.1,'lowpass',420,.6,this.sfx)}
  // haluan menghantam air di kaki terjunan
  slam(p){if(!this.live)return;const t=this.c.currentTime;this.tone(t,70,.8*p,.5,'sine',30,this.sfx);this.hiss(t,.75*p,.8,'bandpass',620,.5,this.sfx);this.hiss(t+.05,.4*p,1.2,'highpass',2600,.4,this.sfx)}
  sweep(t,a,d,f0,f1,q=1.2){const c=this.c,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nz;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d*.55);b.frequency.exponentialRampToValueAtTime(f0,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+d*.4);g.gain.linearRampToValueAtTime(0,t+d);s.connect(b).connect(g).connect(this.sfx);s.start(t);s.stop(t+d+.05)}
  // auman makhluk roh. j: naga, harimau, buaya, elang
  auman(j='naga',a=1){if(!this.live)return;const c=this.c,t=c.currentTime,[f0,f1,d,am,q]={naga:[74,46,2.1,17,520],harimau:[118,58,1.25,31,760],buaya:[62,38,1.0,44,420],elang:[1750,1050,.95,9,2300]}[j]||[80,50,1.4,24,600],g=c.createGain(),b=c.createBiquadFilter(),l=c.createOscillator(),lg=c.createGain(),m=c.createGain();
    b.type='bandpass';b.frequency.setValueAtTime(q*.6,t);b.frequency.linearRampToValueAtTime(q*1.5,t+d*.25);b.frequency.exponentialRampToValueAtTime(q*.45,t+d);b.Q.value=j==='elang'?4:.8;m.gain.value=.6;l.frequency.value=am;lg.gain.value=.4;l.connect(lg).connect(m.gain);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime((j==='elang'?.22:.85)*a,t+.07);g.gain.setValueAtTime((j==='elang'?.18:.75)*a,t+d*.45);g.gain.exponentialRampToValueAtTime(.001,t+d);
    for(const k of j==='elang'?[1,1.01]:[1,1.013,.5]){const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f0*k*.8,t);o.frequency.linearRampToValueAtTime(f0*k*1.15,t+d*.2);o.frequency.exponentialRampToValueAtTime(f1*k,t+d);o.connect(b);o.start(t);o.stop(t+d+.05)}
    const s=c.createBufferSource(),sg=c.createGain();s.buffer=this.nz;s.loop=true;sg.gain.value=j==='elang'?.12:.55;s.connect(sg).connect(b);s.start(t,Math.random());s.stop(t+d+.05);b.connect(m).connect(g);g.connect(this.sfx);g.connect(this.rev);l.start(t);l.stop(t+d+.05);if(j!=='elang')this.tone(t,f1*1.1,.5*a,d*.8,'sine',f1*.6,this.sfx)}
  // musik adegan jurus: angin naik, gendang makin rapat, ledakan tepat saat tenaganya lepas, lalu nada khas jurus itu
  jurus(id,lepas,a=1){if(!this.live)return;const t=this.c.currentTime+.01,L=t+lepas,S=this.sfx,M={naga:[0,7,12,15,19],harimau:[0,3,7,12,10],buayo:[0,5,7,10,12],elang:[12,16,19,24,28],petir:[0,6,7,12,18],lampion:[12,14,16,19,24]}[id]||[0,7,12,16,19];
    // naik
    {const c=this.c,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nz;s.loop=true;b.type='bandpass';b.Q.value=1.1;b.frequency.setValueAtTime(180,t);b.frequency.exponentialRampToValueAtTime(id==='lampion'?3800:2600,L);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime((id==='lampion'?.16:.42)*a,L-.02);g.gain.linearRampToValueAtTime(0,L+.03);s.connect(b).connect(g).connect(S);s.start(t);s.stop(L+.1);
      const o=c.createOscillator(),og=c.createGain(),of=c.createBiquadFilter();o.type='sawtooth';of.type='lowpass';of.frequency.value=900;o.frequency.setValueAtTime(N(M[0]-12),t);o.frequency.exponentialRampToValueAtTime(N(M[0]),L);og.gain.setValueAtTime(.0001,t);og.gain.exponentialRampToValueAtTime(.15*a,L-.03);og.gain.linearRampToValueAtTime(0,L+.02);o.connect(of).connect(og).connect(S);og.connect(this.rev);o.start(t);o.stop(L+.1)}
    // gendang makin rapat
    if(id!=='lampion')for(let k=0,x=0;x<lepas-.06;k++){const e=x/lepas;this.drum(t+x,(.30+.6*e)*a);if(k%2)this.slap(t+x+.03,.4*e*a);x+=.27-.19*e}else for(let i=0;i<9;i++)this.gong(t+i*lepas/9,M[i%5]+(i>4?12:0),.07*a);
    // ledakan
    const p=id==='lampion'?.45:1;this.tone(L,58,1.1*a*p,1.3,'sine',26,S);this.tone(L,116,.5*a*p,.5,'triangle',40,S);this.hiss(L,.8*a*p,.9,'lowpass',1200,.5,S);this.hiss(L+.02,.45*a*p,1.5,'bandpass',id==='buayo'||id==='naga'?620:2100,.5,S);this.drum(L,1.3*a);
    this.gong(L,M[0]-12,.42*a);this.gong(L+.02,M[0],.30*a);M.forEach((n,i)=>this.gong(L+.10+i*(id==='lampion'?.13:.085),n+12,(.20-.015*i)*a));[0,2,4].forEach(i=>this.tone(L+.05,N(M[i]),.10*a,2.1,'triangle',0,this.rev));
    if(a>.6)for(const[d,q]of[[-.18,.24],[.10,.40],[.52,.26],[.94,.26]])this.hey(L+d,q);
    if(id==='petir')this.sambar(1,lepas);if(id==='lampion')for(let i=0;i<14;i++)this.gong(L+.4+i*.19+Math.random()*.06,M[Math.random()*5|0]+24,.045*a)}
  // petir dekat: retakan tajam lalu gemuruh. tunda: detik dari sekarang
  // peti dibuka: kayu bergetar makin cepat, tenaga naik, lalu tutupnya meledak terbuka. k: kelas tertinggi di dalamnya
  peti(k=0){if(!this.live)return;const t=this.c.currentTime+.01,L=t+1.25,S=this.sfx;for(let i=0,x=.28;x<1.2;i++,x+=.15-.010*i){this.tone(t+x,150+14*i,.16+.02*i,.09,'triangle',80,S);this.hiss(t+x,.12+.02*i,.05,'bandpass',1500+120*i,2,S)}
    {const c=this.c,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nz;s.loop=true;b.type='bandpass';b.Q.value=2;b.frequency.setValueAtTime(260,t+.2);b.frequency.exponentialRampToValueAtTime(4200,L);g.gain.setValueAtTime(.0001,t+.2);g.gain.exponentialRampToValueAtTime(.26+.07*k,L-.02);g.gain.linearRampToValueAtTime(0,L+.03);s.connect(b).connect(g).connect(S);s.start(t+.2);s.stop(L+.1)}
    this.tone(L,72,.75,.6,'sine',30,S);this.hiss(L,.6,.7,'bandpass',900,.5,S);const M=[[12,16,19],[12,16,19,24,28],[12,16,19,24,28,31,36]][k];M.forEach((n,i)=>{this.gong(L+i*.075,n,.20);if(k===2)this.gong(L+.6+i*.06,n+12,.07)});if(k)this.sweep(L,.22,1.1,900,5200,.8)}
  // kartu dari peti terbalik satu per satu
  // bunyi antarmuka: kayu yang diketuk dan talempong kecil, supaya senada dengan musiknya
  ui(j){if(!this.live)return;const t=this.c.currentTime,S=this.sfx,tok=(f,a,x=0)=>{this.tone(t+x,f,a,.07,'triangle',f*.6,S);this.hiss(t+x,a*.7,.03,'bandpass',f*4,1.4,S)},bel=(n,a,x)=>{this.tone(t+x,N(n),a,.42,'sine',0,S);this.tone(t+x,N(n)*2.01,a*.35,.24,'sine',0,S)};
    if(j==='sorot')tok(620,.022);else if(j==='klik')tok(360,.13);else if(j==='buka'){tok(300,.08);bel(12,.045,.02);bel(16,.04,.07)}else if(j==='tutup'){tok(260,.07);bel(12,.03,.01)}else if(j==='kabar')bel(16,.06,0);else if(j==='berhasil'){bel(14,.07,0);bel(19,.07,.08)}else if(j==='gagal'){this.tone(t,170,.14,.16,'triangle',105,S);this.tone(t+.11,128,.13,.20,'triangle',84,S)}else if(j==='beli'){for(let i=0;i<4;i++){this.hiss(t+i*.055,.10,.04,'highpass',5200,1,S);bel([12,16,19,24][i],.08,i*.055)}tok(300,.14)}}
  kartu(i,k=0){if(!this.live)return;const t=this.c.currentTime;this.hiss(t,.10,.06,'highpass',2600,1,this.sfx);this.gong(t+.02,[12,19,24][k]+[0,2,4,7,9][i%5],[.10,.15,.22][k])}
  sambar(k=1,tunda=0){if(!this.live)return;const t=this.c.currentTime+tunda;for(let i=0;i<4;i++)this.hiss(t+i*.022*Math.random(),.75*k,.05+.04*i,'highpass',1500-250*i,.7,this.sfx);this.hiss(t+.03,.7*k,1.0,'lowpass',420,.6,this.sfx);this.tone(t,70,.6*k,.7,'sine',30,this.sfx)}
  // rintangan yang hancur diterjang: kayu (0,2,5,7) atau batu
  pecah(k){if(!this.live)return;const t=this.c.currentTime,w=k!==1&&k!==4;for(let i=0;i<5;i++)this.hiss(t+i*.018+Math.random()*.02,.5,.06,'bandpass',w?1200+900*Math.random():500+400*Math.random(),2,this.sfx);this.tone(t,w?120:80,.7,.28,'triangle',40,this.sfx);this.hiss(t+.02,.4,.5,'bandpass',620,.6,this.sfx)}
  // tenaga jurus penuh
  siap(){if(!this.live)return;const t=this.c.currentTime;[12,19,24,31].forEach((n,i)=>this.gong(t+i*.075,n,.15));this.sweep(t,.16,.7,700,3200)}
  // rahang mengatup
  katup(){if(!this.live)return;const t=this.c.currentTime;this.tone(t,130,.9,.16,'square',48,this.sfx);this.hiss(t,.8,.10,'bandpass',1500,.8,this.sfx);this.hiss(t+.03,.7,.7,'bandpass',560,.5,this.sfx)}
  whoosh(k){if(this.live)this.sweep(this.c.currentTime,.30*k,.55+.3*k,300,1500)}
  gust(){if(this.live){const t=this.c.currentTime;this.sweep(t,.5,2.6,190,620,2.4)}}
  scrape(){if(this.live&&!(this.c.currentTime-(this.ts||0)<.25)){const t=this.ts=this.c.currentTime;this.hiss(t,.22,.28,'bandpass',900,.7,this.sfx)}}
  crack(tree){if(!this.live)return;const t=this.c.currentTime;for(let i=0;i<(tree?6:4);i++)this.hiss(t+i*(.05+.09*Math.random()),.5,.05,'bandpass',tree?1500+900*Math.random():700+500*Math.random(),2,this.sfx);this.tone(t,60,.5,.9,'sine',34,this.sfx);if(tree)this.sweep(t+.2,.3,1.1,160,420,3)}
  boom(k,wet){if(!this.live||k<.05)return;const t=this.c.currentTime;this.tone(t,wet?64:90,.9*k,.6,'sine',28,this.sfx);this.hiss(t,.6*k,wet?.9:.5,wet?'bandpass':'lowpass',wet?560:900,.5,this.sfx);if(!wet)for(let i=0;i<5;i++)this.hiss(t+.35+i*.06+Math.random()*.05,.10*k,.05,'highpass',3800,1,this.sfx)}
  thunder(){if(!this.live)return;const t=this.c.currentTime+.25+Math.random()*.9;this.hiss(t,.55,.35,'bandpass',900,.4,this.sfx);for(let i=0;i<5;i++)this.hiss(t+.05+i*(.18+.22*Math.random()),.75-.11*i,1.3+Math.random(),'lowpass',190-18*i,.7,this.sfx);this.tone(t+.05,48,.55,2.2,'sine',26,this.sfx)}
  // gendang timbo dan air yang dibuang dari perahu
  tabuh(q){if(!this.live)return;const t=this.c.currentTime;this.drum(t,q>1?1.1:.7);if(q>1)this.slap(t+.01,.7)}
  timba(){if(!this.live)return;const t=this.c.currentTime;this.hiss(t,.16,.09,'bandpass',900,.8,this.sfx);this.hiss(t+.16,.30,.30,'bandpass',620,.6,this.sfx)}
  ready(){if(!this.live)return;const t=this.c.currentTime;[19,24,28].forEach((k,i)=>this.gong(t+i*.055,k,.12))}
  surge(){if(!this.live)return;const t=this.c.currentTime;this.hey(t,.34);this.hey(t+.24,.30);this.tone(t,82,.8,.4,'sine',40,this.sfx);this.sweep(t,.45,1.1,260,1900)}
  bank(n){if(!this.live)return;const t=this.c.currentTime;[12,16,19,24].slice(0,1+n).forEach((k,i)=>this.gong(t+i*.07,k+12,.16))}
  whistle(){if(!this.live)return;const c=this.c,t=c.currentTime,o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),g=c.createGain();o.type='square';o.frequency.value=2350;l.frequency.value=34;lg.gain.value=170;l.connect(lg).connect(o.frequency);g.gain.setValueAtTime(.0,t);g.gain.linearRampToValueAtTime(.06,t+.02);g.gain.setValueAtTime(.06,t+.45);g.gain.linearRampToValueAtTime(0,t+.55);o.connect(g).connect(this.out);o.start(t);l.start(t);o.stop(t+.6);l.stop(t+.6)}
  bird(t){const c=this.c,f=1700+Math.random()*1500,n=2+Math.random()*4|0,k=Math.random(),p=c.createStereoPanner?.();if(p){p.pan.value=Math.random()*1.6-.8;p.connect(this.rev);p.connect(this.out)}for(let i=0;i<n;i++)this.tone(t+i*(.13+.1*k),f*(1+.12*(i%2)),.022,.11,'sine',f*(k<.5?1.5:.72),p||this.out)}
  // suasana: semua lapisan alam, diatur dari tempat perahu berada
  air({v,crowd,rain=0,wind=0,rapid=0,fall=0,cave=0,night=0}){if(!this.live)return;const t=this.c.currentTime,G=(n,g,k=.25)=>n.g.gain.setTargetAtTime(g,t,k),dry=1-rain,hutan=clamp(1-crowd*1.1)*(1-cave)*dry;
    G(this.cic,.016*hutan*(1+1.2*night),.6);this.cicA.gain.setTargetAtTime(.012*hutan*(1+1.2*night),t,.6);if(t>(this.nb||0)){if(this.nb&&hutan>.4&&night<.6)this.bird(t+.05);this.nb=t+2.5+Math.random()*5}
    G(this.water,.03+v*.0055,.1);this.water.b.frequency.setTargetAtTime(420+v*24,t,.1);
    const r=Math.max(rapid,fall),w1=.75+.25*Math.sin(t*2.3)*Math.sin(t*1.1);G(this.roar,.42*r*w1,.3);G(this.roar2,.13*r*w1+.05*fall,.3);this.roar.b.frequency.setTargetAtTime(320+260*r,t,.3);
    G(this.rain,.075*rain,.5);G(this.rain2,.05*rain,.5);const gw=.6+.4*Math.sin(t*.9)+.3*Math.sin(t*2.1);G(this.wind,.30*wind*Math.max(.2,gw),.35);G(this.wind2,.10*wind*wind*Math.max(.1,gw),.35);this.wind.b.frequency.setTargetAtTime(260+260*wind*gw,t,.4);this.wind2.b.frequency.setTargetAtTime(620+520*wind*gw,t,.4);
    this.gema.gain.setTargetAtTime(.12+1.5*cave,t,.4);
    const w=.8+.2*Math.sin(t*3.1)*Math.sin(t*1.7);G(this.crowd,crowd*.20*w,.2);G(this.crowd2,crowd*.07*w,.15)}
}
