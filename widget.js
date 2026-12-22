// Gambar interaktif anatomi SiapOrto. Hanya bentuk gambar dan perilaku; semua isi ada di widget-data.json.
const P={C5:[34,96],C6:[34,144],C7:[34,216],C8:[34,288],T1:[34,336],TS:[114,120],TM:[114,216],TI:[114,312],LC:[212,120],PC:[212,216],MC:[212,312],SS:[176,72],LT:[74,398],TD:[240,398],mcn:[286,88],ax:[286,168],ra:[286,222],me:[286,278],ul:[286,340]};
const E='C5-LT C6-LT C7-LT C5-TS C6-TS C7-TM C8-TI T1-TI TS-PC TM-PC TI-PC TS-LC TM-LC TI-MC PC-TD LC-mcn LC-me MC-me MC-ul PC-ax PC-ra TS-SS'.split(' ').map(e=>e.split('-'));
const hilir=n=>{const r=new Set(n?[n]:[]);for(const x of r)for(const[a,b]of E)if(a==x)r.add(b);return r};
const jalur=([a,b])=>{const[x,y]=P[a],[u,v]=P[b],m=(x+u)/2;return v>390?`M${x} ${y}C${u} ${y} ${u} ${y+50} ${u} ${v}`:`M${x} ${y}C${m} ${y} ${m} ${v} ${u} ${v}`};

// Satu pendengar per widget: ketuk, Enter, atau spasi pada [data-a]; fokus dikembalikan setelah digambar ulang.
const hidup=(el,gambar,aksi)=>{const w=document.createElement('div');w.className='wg';el.replaceChildren(w);
 const lukis=f=>{w.innerHTML=gambar();if(f)w.querySelector(f)?.focus({preventScroll:true})};
 const jalan=t=>lukis(aksi(t.dataset.a,t.dataset.v)||`[data-a="${t.dataset.a}"]${t.dataset.v?`[data-v="${t.dataset.v}"]`:''}`);
 w.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t&&!t.disabled)jalan(t)});
 w.addEventListener('keydown',e=>{const t=e.target.closest('svg [data-a]');if(t&&(e.key=='Enter'||e.key==' ')){e.preventDefault();jalan(t)}});
 lukis()};
const dl=(L,esc)=>`<dl>${L.map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;

const pleksus={judul:'Pleksus brakialis',bab:'N03',pasang(el,data,api){
 const {esc,kocok,catat}=api,L=data.lesi;let pil='ax',kasus=null,jawab=null,sisa=[];
 const baru=()=>{if(!sisa.length)sisa=kocok(Object.keys(L));kasus=sisa.pop();jawab=null};
 const svg=()=>{const ketuk=!kasus||!jawab,p=kasus?jawab&&kasus:pil,H=hilir(p);
  return `<svg viewBox="0 0 400 436" role="group" aria-label="Skema pleksus brakialis"><text class="k" x="18" y="26">Akar</text><text class="k" x="114" y="26" text-anchor="middle">Trunkus</text><text class="k" x="212" y="26" text-anchor="middle">Korda</text><text class="k" x="280" y="26">Saraf</text>
  ${E.map(e=>[H.has(e[0]),e]).sort((a,b)=>a[0]-b[0]).map(([on,e])=>`<path class="h" d="${jalur(e)}"/><path class="e${on?' on':''}" d="${jalur(e)}"/>`).join('')}
  ${Object.entries(P).map(([k,[x,y]])=>{const akhir=x==286,akar=x==34,bawah=y>390,t=data.label[k].split('|'),bisa=L[k]&&ketuk,tx=akhir?x+15:akar?x-13:k=='SS'?x+4:x,ty=akhir?y+5-(t.length-1)*9:akar?y+5:bawah?y+26:y-17;
   return `<g class="${H.has(k)?'on ':''}${k==p?'pil ':''}${bisa?'ket':''}"${bisa?` role="button" tabindex="0" data-a="lesi" data-v="${k}" aria-pressed="${k==p}" aria-label="${esc(L[k].nama)}"`:''}>${bisa?`<rect x="${akhir?x-20:x-44}" y="${akhir?y-26:bawah?y-14:y-34}" width="${akhir?132:88}" height="52" fill="transparent"/>`:''}<circle class="t" cx="${x}" cy="${y}" r="${akar?6:10}"/>${t.map((s,i)=>`<text x="${tx}" y="${ty+i*17}" text-anchor="${akhir?'start':akar?'end':'middle'}">${esc(s)}</text>`).join('')}</g>`}).join('')}</svg>`};
 const info=()=>{if(!kasus){const x=L[pil];return `<h4>${esc(x.nama)}</h4>${dl([['Lemah',x.lemah],['Baal',x.baal],['Tanda',x.tanda],['Rawan',x.rawan]],esc)}<p class="s">${esc(x.sumber)}</p><button data-a="tebak">Tebak letak cedera</button>`}
  const x=L[kasus];return `<h4>Di mana cederanya?</h4><p>${esc(x.kasus)}</p>${jawab?`<p><b>${jawab==kasus?'Benar':'Belum tepat'}: ${esc(x.nama)}.</b> ${jawab==kasus?'':`Anda memilih ${esc(L[jawab].nama)}. `}${esc(x.tanda)}.</p><button data-a="tebak">Kasus lain</button> `:'<p class="s">Ketuk titiknya pada gambar.</p>'}<button class="b" data-a="jelajah">Kembali menjelajah</button>`};
 hidup(el,()=>`<div class="d"><div class="f">${svg()}</div><div class="i" aria-live="polite">${info()}</div></div><p class="s">Garis kuning adalah serabut di distal cedera, yang bisa terkena seluruhnya atau sebagian. Skema ini menunjukkan hubungan, bukan letak sebenarnya.</p>`,
  (a,v)=>{if(a=='tebak'){baru();return '[data-a="lesi"]'}if(a=='jelajah'){kasus=null;return '[data-a="tebak"]'}if(kasus){jawab=v;catat(L[kasus].soal,v==kasus);return '[data-a="tebak"]'}pil=v})}};

const ruang={judul:'Ruang di sekitar bahu',bab:'N03',pasang(el,data,{esc}){let p='q';const [tmi,tma,tri,hum]=data.label;
 hidup(el,()=>`<div class="d"><div class="f"><svg viewBox="0 0 400 300" role="group" aria-label="Skema ruang bahu kanan dari belakang"><g fill="#e9dccb"><path d="M14 24L128 60L128 118L52 262Z" opacity=".45"/><path d="M300 40h44v252h-44z"/><circle cx="312" cy="50" r="34"/></g><path d="M70 118L300 62v34L78 158z" fill="#c4575a"/><path d="M56 214L300 150v40L50 262z" fill="#a9393f"/><path d="M158 72h36l42 220h-40z" fill="#d98a7e"/>
 <text x="84" y="141" transform="rotate(-13 84 141)">${esc(tmi)}</text><text x="70" y="236" transform="rotate(-14 70 236)">${esc(tma)}</text><text x="322" y="205" text-anchor="middle" transform="rotate(-90 322 200)">${esc(hum)}</text>${tri.split('|').map((t,i)=>`<text x="176" y="${40+i*18}" text-anchor="middle">${esc(t)}</text>`).join('')}
 ${[['q',251,136],['s',128,172],['i',262,234]].map(([k,x,y])=>`<g class="ket ${k==p?'pil':''}" role="button" tabindex="0" data-a="ruang" data-v="${k}" aria-pressed="${k==p}" aria-label="${esc(data.ruang[k].nama)}"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/><circle class="t" cx="${x}" cy="${y}" r="13"/><text class="g" x="${x}" y="${y+5}" text-anchor="middle">${k.toUpperCase()}</text></g>`).join('')}</svg></div>
 <div class="i" aria-live="polite"><h4>${esc(data.ruang[p].nama)}</h4>${dl([['Batas',data.ruang[p].batas],['Isi',data.ruang[p].isi]],esc)}<p class="s">Ketuk Q, S, atau I pada gambar.</p></div></div>`,(a,v)=>{p=v})}};

const otot={judul:'Tebak otot bahu',bab:'N03',pasang(el,data,{esc,kocok}){let L=kocok(data.otot.map((_,i)=>i)),n=0,buka=new Set;
 const F=[['origo','Origo'],['insersi','Insersi'],['saraf','Saraf'],['fungsi','Fungsi']];
 hidup(el,()=>{const o=data.otot[L[n]];return `<div class="i"><p class="s">Otot ${n+1} dari ${L.length}</p><h4>${esc(o.nama)}</h4><dl aria-live="polite">${F.map(([k,t])=>`<div><dt>${t}</dt><dd>${buka.has(k)?esc(o[k]):`<button class="t" data-a="buka" data-v="${k}" aria-label="Buka ${t.toLowerCase()}">Ketuk untuk membuka</button>`}</dd></div>`).join('')}</dl>${buka.size==4?`<p class="s">${esc(o.catatan)}.</p>`:''}<button class="b" data-a="mundur"${n?'':' disabled'}>Sebelumnya</button> ${buka.size<4?'<button class="b" data-a="semua">Buka semua</button> ':''}<button data-a="maju">${n==L.length-1?'Acak lagi':'Otot berikutnya'}</button></div>`},
 (a,v)=>{if(a=='buka'){buka.add(v);return '[data-a="buka"],[data-a="maju"]'}if(a=='semua'){F.forEach(f=>buka.add(f[0]));return '[data-a="maju"]'}buka.clear();if(a=='mundur'){n--;return '[data-a="maju"]'}if(++n==L.length){L=kocok(L);n=0}})}};

export const widget={pleksus,ruang,otot};
