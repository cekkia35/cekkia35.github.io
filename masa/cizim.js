/* Dedikodu Apartmanı – çizimler (taşlar, komşu yüzleri, apartman) */
(function(G){
const COL=['#e8483b','#2f7de1','#e0a21b'];
const GL=[
 '<path d="M5 9l2-5 3 4h4l3-4 2 5v6c0 4-3 6-7 6s-7-2-7-6z" fill="#fff"/><circle cx="9.5" cy="13" r="1.3" fill="C"/><circle cx="14.5" cy="13" r="1.3" fill="C"/><path d="M11 16h2l-1 1z" fill="C"/>',
 '<path d="M3 12c3-6 11-6 14 0-3 6-11 6-14 0zM16 12l6-5v10z" fill="#fff"/><circle cx="7.5" cy="11" r="1.3" fill="C"/>',
 '<path d="M2 12C2 5 22 5 22 12z" fill="#fff"/><path d="M12 12v7c0 2-3 2-3 0" stroke="#fff" stroke-width="2" fill="none"/>'];
const tile=x=>`<div class="tile" style="background:${COL[x[1]]}"><svg viewBox="0 0 24 24">${GL[x[0]].replace(/"C"/g,`"${COL[x[1]]}"`)}</svg></div>`;
const row=r=>r.map(tile).join('');
/* komşular: ad, ten, saç, saç tipi, gözlük, gömlek */
const P={
 ayna:{n:'Kaan',s:'#f1c27d',h:'#6b3e1f',hs:1,c:'#2f7de1'},
 unut:{n:'Hilmi Dede',s:'#e6b48c',h:'#ffffff',hs:3,c:'#7a6a55'},
 abart:{n:'Nermin Teyze',s:'#f3c9a5',h:'#b9b9c6',hs:2,gl:1,c:'#c94f6d'},
 boya:{n:'Berber Sabri',s:'#d9a06c',h:'#1d1a2b',hs:4,c:'#ffffff'},
 kaydir:{n:'Bakkal Cemil',s:'#c98d5e',h:'#3b2a1d',hs:5,c:'#3cbf6a'},
 sasir:{n:'Selin',s:'#f6d0b1',h:'#e8711b',hs:6,c:'#7a5aa8'},
 takas:{n:'Postacı Nuri',s:'#e3a979',h:'#2a2140',hs:7,c:'#2f6fb5'},
 atla:{n:'Gül',s:'#8d5a3b',h:'#1a1110',hs:8,c:'#e0a21b'}};
function face(k){const p=P[k];let hair='',ex='';
 if(p.hs==1)hair=`<path d="M14 26c0-12 10-18 18-18s18 6 18 18c-6-5-12-6-18-3-6-3-12-2-18 3z" fill="${p.h}"/><path d="M16 22h32l4 4H12z" fill="#2f7de1"/>`;
 if(p.hs==2)hair=`<circle cx="32" cy="9" r="7" fill="${p.h}"/><path d="M13 30c0-13 9-19 19-19s19 6 19 19c-4-6-10-9-19-9s-15 3-19 9z" fill="${p.h}"/>`;
 if(p.hs==3){hair=`<path d="M13 32c0-6 2-9 4-10M51 32c0-6-2-9-4-10" stroke="${p.h}" stroke-width="5" fill="none"/>`;ex=`<path d="M24 44c4-3 12-3 16 0-5 2-11 2-16 0z" fill="#fff"/>`;}
 if(p.hs==4){hair=`<path d="M13 28c0-12 9-18 19-18s19 6 19 18c-5-4-12-6-19-6s-14 2-19 6z" fill="${p.h}"/>`;ex=`<path d="M23 44c3-4 15-4 18 0-4-1-14-1-18 0z" fill="${p.h}"/><path d="M44 52l8-8" stroke="#c0c6d0" stroke-width="3"/>`;}
 if(p.hs==5){hair=`<path d="M14 26c2-10 10-14 18-14s16 4 18 14c-4-3-8-4-18-4s-14 1-18 4z" fill="${p.h}"/>`;ex=`<path d="M18 56h28v8H18z" fill="#3cbf6a"/>`;}
 if(p.hs==6)hair=`<path d="M10 52c-2-22 6-40 22-40s24 18 22 40c-3 0-4-14-6-20-6 4-26 4-32 0-2 6-3 20-6 20z" fill="${p.h}"/>`;
 if(p.hs==7){hair=`<path d="M13 26c0-10 9-16 19-16s19 6 19 16z" fill="#2f6fb5"/><path d="M12 26h40v4H12z" fill="#1d4f86"/><circle cx="32" cy="18" r="3" fill="#e0a21b"/>`;ex=`<path d="M24 45h16" stroke="${p.h}" stroke-width="3" stroke-linecap="round"/><path d="M40 52l10 8" stroke="#7a4b23" stroke-width="3"/>`;}
 if(p.hs==8)hair=`<path d="M13 32c0-14 8-21 19-21s19 7 19 21c-3-7-10-11-19-11s-16 4-19 11z" fill="${p.h}"/><circle cx="48" cy="18" r="7" fill="${p.h}"/><circle cx="44" cy="22" r="3" fill="#e8483b"/>`;
 const gl=p.gl?`<circle cx="25" cy="34" r="5" fill="none" stroke="#1d1a2b" stroke-width="1.8"/><circle cx="39" cy="34" r="5" fill="none" stroke="#1d1a2b" stroke-width="1.8"/><path d="M30 34h4" stroke="#1d1a2b" stroke-width="1.8"/>`:'';
 return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 64c0-8 6-12 15-12s15 4 15 12z" fill="${p.c}"/><circle cx="32" cy="34" r="17" fill="${p.s}"/>${hair}<circle cx="25" cy="34" r="2" fill="#1d1a2b"/><circle cx="39" cy="34" r="2" fill="#1d1a2b"/><path d="M27 42q5 4 10 0" stroke="#1d1a2b" stroke-width="2" fill="none"/>${ex}${gl}</svg>`;}
/* boya ve şaşır için küçük döngü çizimi */
function cycle(k){
 if(k==='boya')return `<div class="row sm" style="justify-content:center;align-items:center">${tile([0,0])}›${tile([0,1])}›${tile([0,2])}</div>`;
 if(k==='sasir')return `<div class="row sm" style="justify-content:center;align-items:center">${tile([0,1])}›${tile([1,1])}›${tile([2,1])}</div>`;
 return '';}
/* ana menü apartmanı */
function building(){
 const ks=['ayna','abart','unut','boya','sasir','kaydir','takas','atla'];let w='';
 for(let f=0;f<3;f++)for(let c=0;c<3;c++){const x=432+c*74,y=128+f*58,i=f*3+c,k=ks[i%8],lit=(i*7)%5<3;
  w+=`<rect x="${x}" y="${y}" width="52" height="42" rx="5" fill="${lit?'#ffd76a':'#2d4a6b'}" stroke="#fff3d6" stroke-width="5"/>`;
  if(i%2===0)w+=`<g transform="translate(${x+8},${y+2}) scale(.58)">${face(k).replace(/<\/?svg[^>]*>/g,'')}</g>`;
  w+=`<path d="M${x-4} ${y+44}h60" stroke="#d99a1a" stroke-width="5"/>`;}
 return `<svg viewBox="0 0 740 360" preserveAspectRatio="xMidYMax slice"><circle cx="340" cy="70" r="30" fill="#fff6c9" opacity=".8"/><path d="M0 300c80-30 160-20 240 0s160 20 240-10 180-30 260 0V360H0z" fill="#9bd77a"/><rect x="410" y="108" width="262" height="252" rx="8" fill="#f2b632"/><rect x="400" y="96" width="282" height="18" rx="7" fill="#b8241a"/><rect x="518" y="306" width="46" height="54" rx="6" fill="#7a3e1d"/><circle cx="554" cy="334" r="3" fill="#ffd76a"/>${w}<path d="M712 300v-40M702 270l10-12 10 12" stroke="#2fae62" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M370 300v-28" stroke="#7a4b23" stroke-width="6"/><circle cx="370" cy="262" r="22" fill="#4fbf6f"/></svg>`;}
G.ART={COL,tile,row,P,face,cycle,building};
})(typeof window!=='undefined'?window:globalThis);
