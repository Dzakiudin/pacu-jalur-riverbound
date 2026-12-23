// Aset alam hasil scan (Poly Haven, CC0): lembar daun, tekstur tanah dan kayu, bentuk batu dan batang hanyut.
import * as THREE from 'three';
export const A={};
export async function loadAlam(low){const tl=new THREE.TextureLoader(),an=low?2:8;
  const tex=async(k,srgb=true,wrap=true)=>{const t=await tl.loadAsync('alam/'+k);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(wrap)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=an;return t};
  const J=await fetch('alam/alam.json').then(r=>r.json()),names={tanahC:['tanah-c',1],tanahN:['tanah-n',0],lumpurC:['lumpur-c',1],kulitC:['kulit-c',1],kulitN:['kulit-n',0],kelapaC:['kelapa-c',1],kelapaN:['kelapa-n',0],papanC:['papan-c',1],papanN:['papan-n',0],dekC:['dek-c',1],batuC:['batu-c',1],batuN:['batu-n',0],kayuC:['kayu-c',1],kayuN:['kayu-n',0],tebingC:['tebing-c',1],tebingN:['tebing-n',0]};
  await Promise.all([...Object.entries(names).map(async([k,[f,s]])=>{A[k]=await tex(f+'.jpg',!!s)}),tex(low?'daun1.webp':'daun.webp',true,false).then(t=>{t.premultiplyAlpha=false;A.daun=t})]);
  A.uv=J.uv;const by=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
  const geo=o=>{const g=new THREE.BufferGeometry(),p=Float32Array.from(new Int16Array(by(o.p)),v=>v/4000);g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(Float32Array.from(new Int8Array(by(o.n)),v=>v/127),3));g.setAttribute('uv',new THREE.BufferAttribute(Float32Array.from(new Uint16Array(by(o.uv)),v=>v/65535),2));g.setIndex(new THREE.BufferAttribute(new Uint16Array(by(o.i)),1));return g};
  A.batu=J.rock_moss_set_01.map(geo);A.kayu=J.dead_tree_trunk_02.map(geo);
  A.batuM=new THREE.MeshStandardMaterial({map:A.batuC,normalMap:A.batuN,roughness:.50,color:0xffffff});A.kayuM=new THREE.MeshStandardMaterial({map:A.kayuC,normalMap:A.kayuN,roughness:.62,color:0xf4e6d4})}
