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

const otot=(judul,bab)=>({judul,bab,pasang(el,data,{esc,kocok}){let L=kocok(data.otot.map((_,i)=>i)),n=0,buka=new Set;
 const F=[['origo','Origo'],['insersi','Insersi'],['saraf','Saraf'],['fungsi','Fungsi']];
 hidup(el,()=>{const o=data.otot[L[n]];return `<div class="i"><p class="s">Otot ${n+1} dari ${L.length}</p><h4>${esc(o.nama)}</h4><dl aria-live="polite">${F.map(([k,t])=>`<div><dt>${t}</dt><dd>${buka.has(k)?esc(o[k]):`<button class="t" data-a="buka" data-v="${k}" aria-label="Buka ${t.toLowerCase()}">Ketuk untuk membuka</button>`}</dd></div>`).join('')}</dl>${buka.size==4?`<p class="s">${esc(o.catatan)}.</p>`:''}<button class="b" data-a="mundur"${n?'':' disabled'}>Sebelumnya</button> ${buka.size<4?'<button class="b" data-a="semua">Buka semua</button> ':''}<button data-a="maju">${n==L.length-1?'Acak lagi':'Otot berikutnya'}</button></div>`},
 (a,v)=>{if(a=='buka'){buka.add(v);return '[data-a="buka"],[data-a="maju"]'}if(a=='semua'){F.forEach(f=>buka.add(f[0]));return '[data-a="maju"]'}buka.clear();if(a=='mundur'){n--;return '[data-a="maju"]'}if(++n==L.length){L=kocok(L);n=0}})}});

// Gambar dengan titik yang bisa diketuk. dasar(data,esc) menggambar latar; pos: kode -> [x, y, xLabel, yLabel, rata, jari-jari];
// menyala(kode, terpilih) menentukan titik lain yang ikut kuning. Titik tanpa kasus tetap bisa dipilih, tetapi tidak ditanyakan.
const peta=(judul,bab,{kotak,pos,awal,dasar,dalam=()=>'',menyala=()=>false})=>({judul,bab,pasang(el,data,{esc,kocok,catat}){
 const T=data.titik;let pil=awal,kasus=null,jawab=null,sisa=[];
 const baru=()=>{if(!sisa.length)sisa=kocok(Object.keys(T).filter(k=>T[k].kasus));kasus=sisa.pop();jawab=null};
 const svg=()=>{const p=kasus?jawab&&kasus:pil,ketuk=!kasus||!jawab;return `<svg viewBox="0 0 ${kotak}" role="group" aria-label="${esc(judul)}">${dasar(data,esc,p)}${Object.entries(pos).map(([k,[x,y,tx,ty,rata='middle',r=12]])=>{const t=data.label[k].split('|'),d=dalam(k,data,!!kasus&&!jawab);
  return `<g class="${k==p?'pil ':p&&menyala(k,p)?'on ':''}${ketuk?'ket':''}"${ketuk?` role="button" tabindex="0" data-a="titik" data-v="${k}" aria-pressed="${k==p}" aria-label="${esc(kasus?t.join(' '):T[k].nama)}"`:''}><circle cx="${x}" cy="${y}" r="24" fill="transparent"/><circle class="t" cx="${x}" cy="${y}" r="${r}"/>${d?`<text class="g" x="${x}" y="${y+5}" text-anchor="middle">${esc(d)}</text>`:''}${tx==null?'':t.map((s,i)=>`<text x="${tx}" y="${ty+i*17}" text-anchor="${rata}">${esc(s)}</text>`).join('')}</g>`}).join('')}</svg>`};
 const info=()=>{if(!kasus){const x=T[pil];return `<h4>${esc(x.nama)}</h4>${dl(x.baris.map(([a,b])=>[esc(a),b]),esc)}<p class="s">${esc(x.sumber)}</p><button data-a="tebak">${esc(data.tombol)}</button>`}
  const x=T[kasus];return `<h4>${esc(data.tanya)}</h4><p>${esc(x.kasus)}</p>${jawab?`<p><b>${jawab==kasus?'Benar':'Belum tepat'}: ${esc(x.nama)}.</b>${jawab==kasus?'':` Anda memilih ${esc(T[jawab].nama)}.`}</p>${dl(x.baris.map(([a,b])=>[esc(a),b]),esc)}<button data-a="tebak">Kasus lain</button> `:'<p class="s">Ketuk titiknya pada gambar.</p>'}<button class="b" data-a="jelajah">Kembali menjelajah</button>`};
 hidup(el,()=>`<div class="d"><div class="f">${svg()}</div><div class="i" aria-live="polite">${info()}</div></div><p class="s">${esc(data.catatan)}</p>`,
  (a,v)=>{if(a=='tebak'){baru();return '[data-a="titik"]'}if(a=='jelajah'){kasus=null;return '[data-a="tebak"]'}if(kasus){jawab=v;catat(T[kasus].soal,v==kasus);return '[data-a="tebak"]'}pil=v})}});

const TULANG='#8d857a',URUT=['kap','rad','epm','tro','ole','epl'];
const osifikasi=peta('Osifikasi siku','N04',{kotak:'400 400',awal:'epm',
 pos:{kap:[156,212,20,232,'start',19],rad:[150,284,20,304,'start',17],epm:[290,166,306,146,'start',14],tro:[226,216,262,246,'start',19],ole:[214,152,214,120,'middle',16],epl:[110,166,96,140,'end',12]},
 dalam:(k,d,tanya)=>tanya?'?':d.usia[k],menyala:(k,p)=>URUT.indexOf(k)<=URUT.indexOf(p),
 dasar:()=>`<g fill="${TULANG}"><path d="M172 12h60c-2 66 8 100 62 132q12 20-4 40l-46 4q-44 14-92 0l-44-6q-10-20 4-38c50-30 64-66 60-132z" opacity=".6"/><path d="M126 304q26 10 50 0l-6 26 10 62h-52l8-62z"/><path d="M190 238q34 18 72 0l-4 40-12 114h-46l-2-90z"/></g>`});

const jepitan=peta('Jepitan saraf lengan','N05',{kotak:'400 560',awal:'ctu',
 pos:{spi:[92,96,92,60],pin:[84,262,84,292],war:[70,410,84,372],pro:[200,214,200,248],ain:[232,326,250,331,'start'],ctu:[200,470,200,500],kub:[316,196,316,226],guy:[306,470,306,500]},
 dasar:({bingkai:b},esc,p)=>{const n=(d,k)=>`<path class="e${k.includes(p)?' on':''}" d="${d}"/>`;
  return `<path d="M34 36C28 130 40 176 26 226 20 300 44 380 40 450L36 556H364L362 450C358 380 384 300 376 226 360 176 372 130 366 36Z" fill="#8a5a4c" opacity=".35"/><g stroke="#aab6bc" stroke-dasharray="3 6" opacity=".7"><path d="M20 180H380M30 436H370"/></g><text class="k" x="392" y="174" text-anchor="end">${esc(b[3])}</text><text class="k" x="392" y="430" text-anchor="end">${esc(b[4])}</text>
  ${n('M112 40Q88 70 92 96Q96 160 84 206','spi')}${n('M84 206V340','spi pin')}${n('M84 206Q58 250 62 320Q64 380 70 410V520','spi war')}${n('M200 40V214','x')}${n('M200 214V470V540','pro')}${p=='ctu'?n('M200 470V540','ctu'):''}${n('M200 268Q232 280 232 326V400','pro ain')}${n('M290 40Q300 130 316 196','x')}${n('M316 196Q306 320 306 470V540','kub')}${p=='guy'?n('M306 470V540','guy'):''}
  <text class="k" x="112" y="26" text-anchor="middle">${esc(b[0])}</text><text class="k" x="200" y="26" text-anchor="middle">${esc(b[1])}</text><text class="k" x="290" y="26" text-anchor="middle">${esc(b[2])}</text>`}});

const kompartemen=peta('Kompartemen ekstensor','N05',{kotak:'400 300',awal:'1',
 pos:{1:[356,178,356,212],2:[306,102,322,58],3:[244,84,250,54],4:[190,92,186,40],5:[126,110,114,82],6:[60,152,50,122]},
 dalam:k=>k,
 dasar:({bingkai:b},esc)=>`<path d="M30 180C30 90 140 60 230 62 330 64 384 120 382 190 380 260 300 284 200 284 100 284 30 260 30 180Z" fill="#8a5a4c" opacity=".35"/><path d="M156 172Q158 122 214 122L262 118 276 96 290 122Q340 130 338 178 334 226 250 228 160 228 156 172Z" fill="#e9dccb"/><path d="M62 190Q62 152 100 150 142 150 144 188 142 226 102 228 62 226 62 190Z" fill="#e9dccb"/><text class="g" x="246" y="182" text-anchor="middle">${esc(b[0])}</text><text class="g" x="103" y="195" text-anchor="middle">${esc(b[1])}</text><text class="g" x="276" y="140" text-anchor="middle">${esc(b[2])}</text>`});

const WARNA={1:'#5b8f63',2:'#b8673a',3:'#7d6a9c',4:'#a5577f',5:'#a98a35',t1:'#5b8f63',t2:'#b8673a',t3:'#6a4f7a'};
const zona=peta('Zona tendon fleksor','N06',{kotak:'400 500',awal:'2',
 pos:{1:[150,92],2:[150,170],3:[150,268],4:[176,374],5:[176,456],t1:[352,196],t2:[318,250],t3:[256,318]},
 dalam:(k,d)=>d.label[k].replace('T-',''),
 dasar:({bingkai:b},esc,p)=>{const w=(k,d)=>`<path d="${d}" fill="${WARNA[k]}" opacity="${!p||k==p?1:.5}"/>`,F=[[64,92],[122,54],[180,42],[238,66]];
  return `${F.map(([x,y])=>`<path d="M${x} ${y+38}v-14a24 24 0 0 1 48 0v14z" fill="#8a5a4c" opacity=".7"/>`+w(1,`M${x} ${y+38}h48v26h-48z`)+w(2,`M${x} ${y+64}h48V218h-48z`)).join('')}${w(3,'M64 218H286L296 262 250 270 206 344H84Q62 280 64 218Z')}${w('t3','M296 262L250 270 206 344H262Q296 320 318 290Z')}${w('t2','M296 262L318 290 352 236 326 214Z')}${w('t1','M326 214L352 236 370 206 344 186Z')}<path d="M344 186L370 206Q392 172 376 156 358 150 344 186Z" fill="#8a5a4c" opacity=".7"/>${w(4,'M84 344H262L254 404H98Z')}${w(5,'M98 404H254L262 496H92Z')}<text class="k" x="270" y="408">${esc(b[0])}</text>`}});

export const widget={pleksus,ruang,otot:otot('Tebak otot bahu','N03'),osifikasi,ototLengan:otot('Tebak otot lengan','N04'),jepitan,kompartemen,ototLenganBawah:otot('Tebak otot lengan bawah','N05'),zona,ototTangan:otot('Tebak otot tangan','N06')};
