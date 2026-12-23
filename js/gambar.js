// Pilihan mutu gambar. Otomatis menebak dari perangkat; ketajaman lalu menyesuaikan diri saat main.
export const GFX={
  rendah:{low:true,msaa:2,refl:384,leaf:.40,trees:.55,grass:.35,crowd:.45,shadow:1024,reach:26,px:1.2,far:.6,leafShadow:false,treeFar:90,lowFar:45,t0:40,t1:110,lamps:2,sky:1024,ao:0,rain:900,drops:.4},
  sedang:{msaa:2,refl:512,leaf:.60,trees:.8,grass:.6,crowd:.7,shadow:1536,reach:32,px:1.25,far:.8,leafShadow:true,treeFar:140,lowFar:60,t0:60,t1:150,lamps:3,sky:1536,ao:0,rain:1600,drops:.7},
  tinggi:{msaa:4,refl:1024,leaf:.85,trees:1,grass:.85,crowd:1,shadow:2048,reach:40,px:1.5,far:1,leafShadow:true,treeFar:190,lowFar:75,t0:80,t1:200,lamps:4,sky:2048,ao:1,rain:2600,drops:1},
  ultra:{msaa:4,refl:1536,leaf:1,trees:1.1,grass:1.1,crowd:1.1,shadow:3072,reach:46,px:2,far:1.15,leafShadow:true,treeFar:240,lowFar:95,t0:100,t1:240,lamps:5,sky:2048,ao:1,rain:3600,drops:1.2}};
export function choose(gl,touch,want){if(GFX[want])return want;if(touch)return'rendah';let n='';try{const e=gl.getExtension('WEBGL_debug_renderer_info');n=gl.getParameter(e?e.UNMASKED_RENDERER_WEBGL:gl.RENDERER)||''}catch{}
  if(/SwiftShader|llvmpipe|Basic Render|Mali|Adreno|PowerVR/i.test(n))return'rendah';if(/RTX|Radeon.*RX\s?[67]\d{3}|Radeon Pro|GTX 1[06][678]0|Apple M\d|Arc\(TM\) A7/i.test(n))return'tinggi';return'sedang'}
