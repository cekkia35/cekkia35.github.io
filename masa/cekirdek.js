/* Dedikodu Apartmanı – oyun çekirdeği (hem oyunda hem bölüm üreticide kullanılır) */
(function(G){
const T={
 ayna:r=>r.slice().reverse(),
 abart:r=>r.length?[r[0]].concat(r):r,
 unut:r=>r.slice(0,-1),
 boya:r=>r.map(x=>[x[0],(x[1]+1)%3]),
 kaydir:r=>r.length?r.slice(1).concat([r[0]]):r,
 sasir:r=>r.map(x=>[(x[0]+1)%3,x[1]]),
 takas:r=>{if(r.length<2)return r.slice();const n=r.slice();const t=n[0];n[0]=n[n.length-1];n[n.length-1]=t;return n;},
 atla:r=>r.slice(1)
};
const ORDER=['ayna','unut','abart','boya','kaydir','sasir','takas','atla'];
const key=r=>r.map(x=>x[0]*3+x[1]).join('');
const ok=r=>r.length>=1&&r.length<=5;
function apply(r,seq){for(const c of seq){r=T[c](r);}return r;}
/* hedefe ulaşan tüm farklı sıralamalar (her ara adım 1-5 öğe olmalı) */
function solve(s,pool,k,t,limit){
 const tk=key(t),used=pool.map(()=>false),out=new Set(),seq=[];
 (function rec(r){
  if(limit&&out.size>=limit)return;
  if(seq.length===k){if(key(r)===tk)out.add(seq.join('>'));return;}
  const seen={};
  for(let i=0;i<pool.length;i++){if(used[i]||seen[pool[i]])continue;seen[pool[i]]=1;
   const n=T[pool[i]](r);if(!ok(n))continue;used[i]=true;seq.push(pool[i]);rec(n);seq.pop();used[i]=false;}
 })(s);
 return [...out];
}
function rng(seed){let s=(seed>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
/* bir bölüm üret: spec={len:[a,b],k,pool,must:[komşu],avail:[komşular]} */
function make(seed,spec){
 const R=rng(seed),pick=a=>a[Math.floor(R()*a.length)];
 for(let tries=0;tries<3000;tries++){
  const len=spec.len[0]+Math.floor(R()*(spec.len[1]-spec.len[0]+1));
  const s=[];for(let i=0;i<len;i++)s.push([Math.floor(R()*3),Math.floor(R()*3)]);
  if(new Set(s.map(x=>x[0]*3+x[1])).size<Math.min(len,3))continue;
  const av=spec.avail.slice(),pool=[];
  for(const m of spec.must||[]){pool.push(m);av.splice(av.indexOf(m),1);}
  while(pool.length<spec.pool&&av.length){pool.push(av.splice(Math.floor(R()*av.length),1)[0]);}
  // çözüm sırası: zorunlu komşuyu içeren rastgele k komşu
  const p2=pool.slice(),sol=[];
  for(const m of spec.must||[]){sol.push(m);p2.splice(p2.indexOf(m),1);}
  while(sol.length<spec.k){sol.push(p2.splice(Math.floor(R()*p2.length),1)[0]);}
  for(let i=sol.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[sol[i],sol[j]]=[sol[j],sol[i]];}
  let r=s,bad=false;for(const c of sol){r=T[c](r);if(!ok(r)){bad=true;break;}}
  if(bad||key(r)===key(s))continue;
  const all=solve(s,pool,spec.k,r,200);
  const sets=new Set(all.map(x=>x.split('>').sort().join('>')));
  if(sets.size!==1)continue; // tek doğru komşu seçimi olmalı
  let f=1;for(let i=2;i<=spec.k;i++)f*=i;
  if(spec.k>1&&all.length>=f&&!spec.free)continue; // sıra da önemli olmalı
  if(all.length>(spec.maxSol||2))continue;
  // karıştırılmış havuz sırası
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  return {s,p:pool,k:spec.k,t:r,sol:sol.join('>'),n:all.length};
 }
 return null;
}
/* günlük bulmaca: tarihten (YYYYMMDD) tohum */
function daily(ymd){const R=rng(ymd*7919);const k=3+(R()<0.5?1:0);
 return make(ymd*31+17,{len:[2,4],k,pool:k+2,avail:ORDER.slice(),maxSol:3});}
G.DA={T,ORDER,key,apply,solve,make,daily,rng};
})(typeof window!=='undefined'?window:globalThis);
