(()=>{
const W=window;
W.__omzImgs=()=>[...document.querySelectorAll('model-response img.image')];
W.__omzDone=async(n,ms)=>{const t0=Date.now();while(Date.now()-t0<ms){const mr=[...document.querySelectorAll('model-response')];const im=W.__omzImgs().filter(i=>i.complete&&i.naturalWidth>300);
 if(im.length>=n)return 'OK '+im.length;const last=mr[mr.length-1];if(last&&/上限|limit|もう一度お試し|作成できません|生成できません/.test(last.innerText)&&!document.querySelector('.stop, [aria-label*="停止"]'))return 'MSG '+last.innerText.slice(0,200);
 await new Promise(r=>setTimeout(r,1500))}return 'WAIT '+W.__omzImgs().length};
W.__omzConv=(idx,n,th)=>{const img=W.__omzImgs()[idx];const w=img.naturalWidth,h=img.naturalHeight;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0);const d=g.getImageData(0,0,w,h).data;
 const bg=new Uint8Array(w*h);for(let i=0;i<w*h;i++){const r=d[i*4],G=d[i*4+1],b=d[i*4+2];bg[i]=(G>170&&r<110&&b<110&&G-r>110&&G-b>110)?1:0}
 const col=new Int32Array(w);for(let x=0;x<w;x++){let s=0;for(let y=0;y<h;y++)if(!bg[y*w+x])s++;col[x]=s}
 let runs=[],st=-1;for(let x=0;x<=w;x++){const on=x<w&&col[x]>2;if(on&&st<0)st=x;if(!on&&st>=0){runs.push([st,x]);st=-1}}
 runs=runs.filter(r=>r[1]-r[0]>w*0.004);
 while(runs.length>n){let bi=0,bgp=1e9;for(let i=0;i<runs.length-1;i++){const gp=runs[i+1][0]-runs[i][1];if(gp<bgp){bgp=gp;bi=i}}runs.splice(bi,2,[runs[bi][0],runs[bi+1][1]])}
 if(runs.length<n)return {err:'frames '+runs.length,runs};
 const fr=runs.map(([a,b])=>{let t=h,bt=0;for(let y=0;y<h;y++){let s=0;for(let x=a;x<b;x++)if(!bg[y*w+x])s++;if(s>1){if(y<t)t=y;bt=y+1}}return {a,b,t,bt}});
 const sc=Math.max(...fr.map(f=>f.bt-f.t))/th;
 const outs=fr.map(f=>{const ow=Math.max(1,Math.round((f.b-f.a)/sc)),oh=Math.max(1,Math.round((f.bt-f.t)/sc));const px=new Uint8ClampedArray(ow*oh*4);
  for(let oy=0;oy<oh;oy++)for(let ox=0;ox<ow;ox++){const x0=f.a+(ox+.25)*sc,x1=f.a+(ox+.75)*sc,y0=f.t+(oy+.25)*sc,y1=f.t+(oy+.75)*sc;let R=0,G=0,B=0,k=0,tot=0;
   for(let y=Math.floor(y0);y<=Math.min(h-1,Math.floor(y1));y++)for(let x=Math.floor(x0);x<=Math.min(w-1,Math.floor(x1));x++){tot++;const i=y*w+x;if(!bg[i]){R+=d[i*4];G+=d[i*4+1];B+=d[i*4+2];k++}}
   const o=(oy*ow+ox)*4;if(k*2>tot){px[o]=R/k;px[o+1]=G/k;px[o+2]=B/k;px[o+3]=255}}
  return {ow,oh,px}});
 const FW=Math.max(...outs.map(o=>o.ow)),FH=Math.max(...outs.map(o=>o.oh));const oc=document.createElement('canvas');oc.width=FW*n;oc.height=FH;const og=oc.getContext('2d');
 outs.forEach((o,i)=>{const id=new ImageData(o.px,o.ow,o.oh);const tc=document.createElement('canvas');tc.width=o.ow;tc.height=o.oh;tc.getContext('2d').putImageData(id,0,0);og.drawImage(tc,i*FW+Math.floor((FW-o.ow)/2),FH-o.oh)});
 W.__omzOut=oc;return {size:[oc.width,oc.height],fw:FW,src:[w,h],runs:runs.length}};
const crcT=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcT[n]=c>>>0}
const crc=b=>{let c=0xffffffff;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0};
const chunk=(t,data)=>{const o=new Uint8Array(12+data.length),dv=new DataView(o.buffer);dv.setUint32(0,data.length);for(let i=0;i<4;i++)o[4+i]=t.charCodeAt(i);o.set(data,8);dv.setUint32(8+data.length,crc(o.subarray(4,8+data.length)));return o};
W.__omzPal=async()=>{const oc=W.__omzOut,w=oc.width,h=oc.height,d=oc.getContext('2d').getImageData(0,0,w,h).data;
 const cols=new Map();for(let i=0;i<w*h;i++)if(d[i*4+3]){const k=((d[i*4]>>2)<<12)|((d[i*4+1]>>2)<<6)|(d[i*4+2]>>2);cols.set(k,(cols.get(k)||0)+1)}
 let boxes=[[...cols.entries()].map(([k,c])=>[(k>>12)<<2,((k>>6)&63)<<2,(k&63)<<2,c])];
 while(boxes.length<63){let bi=-1,br=-1,bc=0;boxes.forEach((b,i)=>{if(b.length<2)return;for(let c=0;c<3;c++){let mn=255,mx=0;for(const p of b){if(p[c]<mn)mn=p[c];if(p[c]>mx)mx=p[c]}const r=(mx-mn)*Math.sqrt(b.length);if(r>br){br=r;bi=i;bc=c}}});if(bi<0||br<=0)break;
  const b=boxes[bi].sort((p,q)=>p[bc]-q[bc]);const tot=b.reduce((s,p)=>s+p[3],0);let acc=0,m=1;for(let i=0;i<b.length-1;i++){acc+=b[i][3];if(acc>=tot/2){m=i+1;break}}boxes.splice(bi,1,b.slice(0,m),b.slice(m))}
 const pal=boxes.map(b=>{let s=[0,0,0],n=0;for(const p of b){for(let c=0;c<3;c++)s[c]+=p[c]*p[3];n+=p[3]}return s.map(v=>Math.round(v/n))});
 const near=new Map();const idx=(r,g,b)=>{const k=(r<<16)|(g<<8)|b;if(near.has(k))return near.get(k);let bi=0,bd=1e9;pal.forEach((p,i)=>{const dd=(p[0]-r)**2+(p[1]-g)**2+(p[2]-b)**2;if(dd<bd){bd=dd;bi=i}});near.set(k,bi+1);return bi+1};
 const raw=new Uint8Array((w+1)*h);for(let y=0;y<h;y++){raw[y*(w+1)]=0;for(let x=0;x<w;x++){const i=(y*w+x)*4;raw[y*(w+1)+1+x]=d[i+3]?idx(d[i],d[i+1],d[i+2]):0}}
 const z=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
 const ih=new Uint8Array(13),dv=new DataView(ih.buffer);dv.setUint32(0,w);dv.setUint32(4,h);ih[8]=8;ih[9]=3;
 const pl=new Uint8Array(3*(pal.length+1));pal.forEach((p,i)=>pl.set(p,3+i*3));const tr=new Uint8Array([0]);
 const parts=[new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('PLTE',pl),chunk('tRNS',tr),chunk('IDAT',z),chunk('IEND',new Uint8Array(0))];
 const all=new Uint8Array(parts.reduce((s,p)=>s+p.length,0));let o=0;for(const p of parts){all.set(p,o);o+=p.length}
 const hs=[...new Uint8Array(await crypto.subtle.digest('SHA-256',all))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);
 let s='';for(const x of all)s+=String.fromCharCode(x);return {b64:btoa(s),hash:hs,size:[w,h]}};
W.__omzGet=async(idx,n,h)=>{const r=W.__omzConv(idx,n,h);if(r.err)return r;const p=await W.__omzPal();return {...p,info:r}};
W.__omzType=t=>{const e=document.querySelector('.ql-editor');e.focus();return !!e};
return 'ok'})()
;window.__omzSave=async(name,idx,n,h)=>{const r=await window.__omzGet(idx,n,h);if(r.err)return r;localStorage.setItem('omz_out_'+name,r.b64);return {name,hash:r.hash,size:r.size,fw:r.info.fw}};
window.__omzPut=async(k,b64)=>{localStorage.setItem('omz_ref_'+k,b64);return k};
window.__omzAttach=async(k)=>{const bin=Uint8Array.from(atob(localStorage.getItem('omz_ref_'+k)),c=>c.charCodeAt(0));const im=await createImageBitmap(new Blob([bin],{type:'image/png'}));const c=document.createElement('canvas');c.width=im.width*8;c.height=im.height*8;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#00ff00';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);const blob=await new Promise(r=>c.toBlob(r,'image/png'));const f=new File([blob],'otehon_'+k+'.png',{type:'image/png'});const dt=new DataTransfer();dt.items.add(f);const e=document.querySelector('.ql-editor');e.focus();e.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));return 'pasted '+k};
'helpers ok'
