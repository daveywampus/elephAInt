// ElephAInt Game Den: tiny shared helpers (keys, touch buttons, sprites, text)
const D=(()=>{
  const c=document.getElementById('c'),x=c&&c.getContext('2d');if(x)x.imageSmoothingEnabled=false;
  const held={},hit={};
  const map={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D',a:'L',d:'R',w:'U',s:'D',' ':'A',Enter:'A',z:'A'};
  addEventListener('keydown',e=>{const k=map[e.key];if(!k)return;e.preventDefault();if(!held[k])hit[k]=1;held[k]=1});
  addEventListener('keyup',e=>{const k=map[e.key];if(k)held[k]=0});
  document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;
    const dn=e=>{e.preventDefault();if(!held[k])hit[k]=1;held[k]=1},up=()=>held[k]=0;
    b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up)});
  if(c)c.addEventListener('pointerdown',e=>{e.preventDefault();hit.A=1;held.A=1;setTimeout(()=>held.A=0,120)});
  const img=s=>{const i=new Image();i.src=s;return i};
  const text=(t,px,py,size=8,col='#9cf5b5',al='left')=>{x.font=size+'px "Press Start 2P", monospace';x.textAlign=al;x.fillStyle='#000';x.fillText(t,px+1,py+1);x.fillStyle=col;x.fillText(t,px,py)};
  const pressed=k=>{const v=hit[k];hit[k]=0;return!!v};
  const best=(key,v)=>{try{const b=+(localStorage.getItem(key)||0);if(v>b){localStorage.setItem(key,v);return v}return b}catch(e){return v}};
  const loop=f=>{let last=0;const t=n=>{if(n-last>=1000/60-1){last=n;f()}requestAnimationFrame(t)};requestAnimationFrame(t)};
  return{c,x,held,pressed,img,text,best,loop};
})();
