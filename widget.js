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

// Tulisan latar: beberapa baris dipisah "|".
const tls=(esc,x,y,t,rata='middle',k='k')=>t.split('|').map((s,i)=>`<text class="${k}" x="${x}" y="${y+i*17}" text-anchor="${rata}">${esc(s)}</text>`).join('');
const DAGING='#8a5a4c',TL='#e9dccb';

const iskiadikum=peta('Foramen iskiadikum','N07',{kotak:'400 440',awal:'sgn',
 pos:{sgn:[176,92,196,72,'start'],pir:[236,166,262,150,'start'],pud:[120,236,104,262,'end'],ign:[172,232,172,262],sci:[226,262,246,284,'start'],nqf:[196,338,176,344,'end']},
 dasar:({bingkai:b},esc,p)=>{const n=(d,k)=>`<path class="e${k==p?' on':''}" d="${d}"/>`;return `<g fill="${TL}" opacity=".5"><path d="M20 60Q70 40 108 70L96 150 70 250 40 290Q14 180 20 60Z"/><path d="M108 70Q160 0 270 30 330 60 320 110 250 60 190 110L160 130Q120 110 108 70Z"/><path d="M300 170Q350 150 366 200L356 420H296L300 260Z"/><path d="M130 330Q170 310 176 360 170 410 130 400 104 370 130 330Z"/></g><path d="M78 130Q160 128 310 184L306 204Q180 190 70 200Z" fill="${p=='pir'?'#d98a5e':'#a9393f'}"/>
 ${n('M120 80Q150 84 176 92Q240 92 290 116','sgn')}${n('M112 202L120 236Q104 280 122 318','pud')}${n('M160 198L172 232Q130 280 100 300','ign')}${n('M220 196Q224 230 226 262Q246 340 250 430','sci')}${n('M190 198Q200 260 196 338L280 350','nqf')}
 ${tls(esc,56,94,b[0],'middle','g')}${tls(esc,331,222,b[1],'middle','g')}${tls(esc,142,376,b[2],'middle','g')}`}});

const kuadran=peta('Kuadran asetabulum','N07',{kotak:'400 380',awal:'ps',
 pos:{as:[262,152,316,112],ai:[258,246,316,282],ps:[164,146,84,126],pi:[166,238,84,264]},
 dasar:({bingkai:b},esc,p)=>{const q=(k,d)=>`<path d="${d}" fill="${{as:'#a9393f',ai:'#a9393f',ps:'#5b8f63',pi:'#a98a35'}[k]}" opacity="${k==p?1:.5}"/>`;
  return `<path d="M130 116Q60 40 120 20 250 0 330 56L300 96Q290 120 296 160L372 250 340 330 200 356 150 340 120 280Q100 200 130 116Z" fill="${TL}" opacity=".28"/>${q('as','M212 194L257 107A98 98 0 0 1 299 239Z')}${q('ai','M212 194L299 239A98 98 0 0 1 167 281Z')}${q('ps','M212 194L125 149A98 98 0 0 1 257 107Z')}${q('pi','M212 194L167 281A98 98 0 0 1 125 149Z')}<path class="h" d="M330 56L122 368"/><g stroke="#e9f0f3" stroke-dasharray="5 5"><path d="M326 58L160 294M108 140L316 248"/></g><circle cx="330" cy="56" r="5" fill="#e9f0f3"/>${tls(esc,342,46,b[0],'start')}${tls(esc,14,366,b[1],'start')}${tls(esc,386,366,b[2],'end')}`}});

const kaputFemur=peta('Suplai darah kaput femur','N08',{kotak:'400 460',awal:'mfc',
 pos:{pro:[318,392,318,424],mfc:[268,270,300,264,'start'],lfc:[180,300,160,346],cin:[150,172,136,152,'end'],ret:[196,126,176,84,'middle'],lig:[290,92,310,72,'start']},
 dasar:({bingkai:b},esc,p)=>{const n=(d,k,o=1)=>`<path class="h" d="${d}"/><path class="e${k.split(' ').includes(p)?' on':''}" d="${d}"${o==1?'':` opacity="${o}"`}/>`;
  return `<path d="M232 24A72 72 0 1 1 236 168L214 196 206 250Q212 262 200 274L186 300 184 460H92L88 250Q50 220 60 170 66 128 104 122 130 122 146 146L180 108Q160 50 232 24Z" fill="${TL}" opacity=".5"/>
 ${n('M364 330L318 392Q318 430 318 460','pro')}${n('M330 376Q310 300 268 270Q232 236 214 214Q196 206 176 208','mfc')}${n('M322 384Q240 340 180 300Q140 270 128 230Q126 208 134 194','lfc')}${n('M134 194Q138 176 150 172Q184 180 214 214','cin mfc lfc')}${n('M150 172Q170 140 196 126Q214 96 232 64','ret mfc')}${n('M196 194Q214 164 236 138','ret mfc')}${n('M376 128Q330 100 290 92L268 90','lig')}
 ${tls(esc,238,96,b[0],'middle','g')}${tls(esc,96,176,b[1],'middle','g')}`}});

const lutut=peta('Ligamen dan meniskus lutut','N09',{kotak:'400 370',awal:'acl',
 pos:{acl:[188,136,188,112],pcl:[206,256,206,288],mcl:[34,190,34,220],lcl:[362,226,362,256],mm:[104,252,96,282],ml:[290,130,300,92],pop:[314,268,330,298]},
 dasar:({bingkai:b},esc,p)=>`<path d="M38 176Q30 90 110 74 200 50 290 74 372 92 362 180 356 270 280 288 238 296 206 272 170 296 120 290 44 270 38 176Z" fill="${TL}" opacity=".45"/>
 <path d="M160 104Q66 78 62 178 66 280 172 258" fill="none" stroke="${p=='mm'?'#ffd24a':'#7fa8c9'}" stroke-width="26" stroke-linecap="round"/><path d="M232 148Q250 104 296 116 346 136 336 192 316 250 256 240 236 232 234 214" fill="none" stroke="${p=='ml'?'#ffd24a':'#7fa8c9'}" stroke-width="24" stroke-linecap="round"/>
 <ellipse cx="188" cy="140" rx="24" ry="17" fill="#d98a7e"/><ellipse cx="206" cy="254" rx="20" ry="15" fill="#d98a7e"/><path d="M28 150Q20 190 28 230" stroke="#d98a7e" stroke-width="10" fill="none"/><path d="M300 254L340 300" stroke="#d98a7e" stroke-width="12"/>
 ${tls(esc,200,26,b[0])}${tls(esc,200,354,b[1])}${tls(esc,14,60,b[2],'start')}${tls(esc,386,60,b[3],'end')}`});

const kompartemenTungkai=peta('Kompartemen tungkai','N09',{kotak:'400 390',awal:'a',
 pos:{a:[238,108,238,82],l:[326,172,326,146],sp:[190,328,190,306],dp:[196,218,196,248]},
 dasar:({bingkai:b},esc,p)=>{const k=(c,w,d)=>`<path d="${d}" fill="${w}" opacity="${c==p?1:.55}"/>`;
  return `<path d="M110 60Q200 20 290 60 384 110 380 210 370 350 200 364 40 356 26 220 26 110 110 60Z" fill="${DAGING}" opacity=".3"/>${k('a','#b8673a','M150 62Q240 30 310 82L286 176 196 166 170 130Z')}${k('l','#7d6a9c','M314 86Q376 130 370 214L318 208 294 178Z')}${k('dp','#5b8f63','M96 186L192 172 284 186 306 222Q250 268 180 262 110 250 96 186Z')}${k('sp','#a5577f','M36 200Q60 262 130 270 230 290 312 230L368 224Q350 348 200 354 50 344 36 200Z')}<path d="M62 100Q90 66 142 64L162 134 186 166 94 178Q56 150 62 100Z" fill="${TL}"/><circle cx="300" cy="200" r="20" fill="${TL}"/>
 ${tls(esc,110,130,b[0],'middle','g')}${tls(esc,300,205,b[1],'middle','g')}${tls(esc,200,20,b[2])}${tls(esc,200,384,b[3])}`}});

const sarafTungkai=peta('Lesi saraf tungkai','N09',{kotak:'400 640',awal:'cpn',
 pos:{lfc:[92,74,14,20,'start'],fem:[200,92,200,64],obt:[288,122,304,102,'start'],sci:[148,190,130,186,'end'],cpn:[104,326,90,296,'end'],dpn:[158,408,174,402,'start'],spn:[88,456,6,486,'start'],saf:[278,414,294,410,'start'],tar:[226,554,244,560,'start'],sur:[128,556,112,574,'end']},
 dasar:({bingkai:b},esc,p)=>{const n=(d,k)=>`<path class="h" d="${d}"/><path class="e${k.split(' ').includes(p)?' on':''}" d="${d}"/>`;
  return `<path d="M60 30Q44 160 70 290 52 400 92 560L70 624H270L262 560Q316 400 306 290 344 160 346 30Z" fill="${DAGING}" opacity=".35"/><g stroke="#aab6bc" stroke-dasharray="3 6" opacity=".7"><path d="M20 140H380M20 290H380M30 530H370"/></g>${tls(esc,392,156,b[0],'end')}${tls(esc,392,284,b[1],'end')}${tls(esc,392,524,b[2],'end')}
 ${n('M128 34L92 74Q72 130 74 220','lfc')}${n('M200 78V92Q210 160 196 230','fem')}${n('M206 130Q262 220 270 300L278 414Q268 500 262 590','fem saf')}${n('M262 60L288 122Q290 180 270 230','obt')}${n('M168 40Q146 110 148 190V280','sci')}${n('M148 280Q112 296 104 326','sci cpn')}${n('M104 326Q150 350 158 408Q160 500 176 606','sci cpn dpn')}${n('M104 326Q80 390 88 456Q110 520 146 606','sci cpn spn')}${n('M148 280Q212 330 214 420Q214 500 226 554Q228 590 214 616','sci tar')}${n('M186 326Q112 440 128 556L104 612','sci sur')}`}});

const ligamenKaki=peta('Ligamen pergelangan lateral','N10',{kotak:'400 340',awal:'atfl',
 pos:{atfl:[222,168,250,186,'start'],cfl:[166,216,150,240,'end'],ptfl:[116,178,98,170,'end'],aitfl:[206,92,224,84,'start']},
 dasar:({bingkai:b},esc,p)=>{const l=(k,d)=>`<path d="${d}" fill="none" stroke="${k==p?'#ffd24a':'#d98a7e'}" stroke-width="13" stroke-linecap="round"/>`;
  return `<g fill="${TL}"><path d="M110 0H262L268 104Q200 124 108 108Z" opacity=".4"/><path d="M96 130Q180 96 268 126L330 146Q352 172 326 196L262 190 214 200 120 204 78 186Z" opacity=".6"/><path d="M40 228Q66 196 130 210L220 214 322 206 336 252 250 270 200 288 96 316Q40 312 40 228Z" opacity=".5"/><path d="M336 152L396 176V252L342 250Z" opacity=".3"/></g>${l('ptfl','M160 170L88 184')}${l('cfl','M172 184L156 244')}${l('atfl','M186 164L258 172')}${l('aitfl','M186 104L236 84')}<path d="M142 0H188L196 130Q194 186 172 192 148 184 144 130Z" fill="#cdbfae"/>
 ${tls(esc,167,40,b[0],'middle','g')}${tls(esc,232,40,b[1],'middle','g')}${tls(esc,292,164,b[2],'middle','g')}${tls(esc,100,284,b[3],'middle','g')}`}});

const terowonganTarsal=peta('Pergelangan kaki medial','N10',{kotak:'400 380',awal:'nt',
 pos:{tp:[204,176,150,132,'end'],fdl:[234,152,222,40,'middle'],av:[262,132,272,60,'middle'],nt:[290,118,318,38,'middle'],fhl:[320,138,346,122,'start'],spr:[152,246,152,276]},
 dasar:({bingkai:b},esc,p)=>{const g=(k,w,d,t=9)=>`<path d="${d}" fill="none" stroke="${k==p?'#ffd24a':w}" stroke-width="${t}" stroke-linecap="round"/>`;
  return `<g fill="${TL}"><path d="M120 0H206L212 96Q206 158 176 164 146 156 136 110L116 90Z" opacity=".75"/><path d="M214 190Q300 170 356 200 392 236 372 300 330 330 290 300L200 262Z" opacity=".5"/><path d="M118 176Q190 150 250 176L214 214 122 236Z" opacity=".35"/><path d="M58 196Q92 180 114 192V250Q82 262 56 246Z" opacity=".7"/></g>${g('spr','#d9b98a','M206 226L108 240',14)}
 ${g('tp','#c4575a','M222 0Q226 120 204 176Q160 214 92 236')}${g('fdl','#c4575a','M246 0Q250 110 234 152Q214 240 40 300')}${g('av','#e0523f','M270 0Q276 90 262 132Q250 230 150 312')}${g('nt','#d8cf6a','M296 0Q304 80 290 118Q280 240 186 320')}${g('fhl','#a9393f','M326 0Q336 90 320 138Q290 214 226 240Q120 276 24 276')}
 ${tls(esc,168,30,b[0],'middle','g')}${tls(esc,330,264,b[1],'middle','g')}${tls(esc,62,182,b[2],'middle')}`}});

// Medula servikal dari potongan melintang; belakang di atas.
const medula=peta('Potongan medula spinalis','N02',{kotak:'470 380',awal:'gs',
 pos:{kd:[216,96,250,40,'start'],kl:[292,158,466,122,'end'],sl:[318,216,466,214,'end'],sa:[272,286,290,340,'start'],ka:[182,290,150,340,'end'],gs:[200,184,60,60,'middle']},
 dasar:({bingkai:b},esc,p)=>{const t=(k,d,w)=>`<path d="${d}" fill="${w}" opacity="${k==p?1:.55}"/>`;
  return `<ellipse cx="200" cy="190" rx="158" ry="128" fill="${TL}" opacity=".45"/>${t('kd','M200 66Q236 66 252 76L212 160H200Z','#7fa8c9')}${t('kl','M262 106Q318 124 322 170L280 194 250 160Z','#c4575a')}${t('sl','M326 178Q340 230 306 264L292 240 298 196Z','#5b8f63')}${t('sa','M300 270Q272 300 236 310L240 276 286 246Z','#a98a35')}${t('ka','M196 316Q176 316 160 312L166 262 196 246Z','#a5577f')}
  <path d="M130 84L158 140 172 172H228L242 140 270 84 262 150 246 196 268 252Q256 284 232 270L214 208H186L168 270Q144 284 132 252L154 196 138 150Z" fill="${DAGING}" opacity="${p=='gs'?1:.75}"/><path d="M200 62V160M200 318V244" stroke="#0a0e11" stroke-width="4"/><path d="M200 184L84 76" stroke="#aab6bc" stroke-dasharray="3 6"/>${tls(esc,200,24,b[0])}${tls(esc,200,372,b[1])}`}});

// Lumbal dari belakang tanpa lamina: tiap akar melintasi diskus di medial, lalu keluar di bawah pedikel yang senomor.
const radiksLumbal=peta('Diskus dan radiks lumbal','N02',{kotak:'400 560',awal:'b',
 pos:{a:[232,148],b:[232,288],c:[330,288],d:[230,428],e:[186,288]},
 dalam:(k,d)=>d.label[k],
 dasar:({bingkai:b},esc,p)=>{const K={a:'l4',b:'l5',c:'l4',d:'s1',e:'l5 s1 x'}[p]||'',n=(k,d)=>`<path class="h" d="${d}"/><path class="e${K.split(' ').includes(k)?' on':''}" d="${d}"/>`;
  return `<g fill="${TL}" opacity=".5">${[20,160,300].map(y=>`<rect x="96" y="${y}" width="208" height="112" rx="16"/>`).join('')}<path d="M96 440H304L270 556H130Z"/></g><g fill="#7fa8c9" opacity=".8">${[134,274,414].map(y=>`<rect x="92" y="${y}" width="216" height="24" rx="12"/>`).join('')}</g><g fill="${TL}">${[66,206,346].map(y=>`<ellipse cx="112" cy="${y}" rx="17" ry="25"/><ellipse cx="288" cy="${y}" rx="17" ry="25"/>`).join('')}</g>
  ${n('l3','M222 0Q226 70 262 100L372 150')}${n('l4','M210 0L218 150Q226 214 262 242L372 316')}${n('l5','M198 0L206 260Q218 350 262 384L372 456')}${n('s1','M186 0L194 380Q206 470 244 556')}${n('x','M172 0L176 556')}
  ${[52,192,332,486].map((y,i)=>tls(esc,144,y+12,b[i],'middle','g')).join('')}${[[388,172,4],[388,340,5],[388,480,6],[262,548,7]].map(([x,y,i])=>tls(esc,x,y,b[i],i==7?'start':'end')).join('')}`}});

// Fisis: epifisis di atas, metafisis di bawah; tiap zona satu pita berisi sel sesuai ukurannya.
const fisis=peta('Lapisan fisis','N01',{kotak:'400 500',awal:'pr',
 pos:{re:[180,95],pr:[180,165],ma:[180,235],dg:[180,293],pk:[180,341],ps:[180,408]},dalam:()=>'',
 dasar:({bingkai:b,label:l},esc,p)=>{const Z=[['re',68,56],['pr',124,82],['ma',206,60],['dg',266,54],['pk',320,42],['ps',362,90]],X=[80,112,144,214,246,278],c=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`,B='#7fa8c9';
  const sel={re:[[82,82],[116,106],[140,84],[222,108],[250,84],[284,104]].map(([x,y])=>c(x,y,7,6,B)),pr:X.flatMap(x=>[0,1,2,3,4,5].map(i=>c(x,136+i*12,11,4.5,B))),ma:X.flatMap(x=>[222,248].map(y=>c(x,y,12,11,B))),dg:X.flatMap(x=>[280,306].map(y=>`<ellipse cx="${x}" cy="${y}" rx="13" ry="11" fill="none" stroke="${B}" stroke-dasharray="4 3"/>`)),pk:X.map(x=>`<path d="M${x-16} 322V360" stroke="#fff" stroke-width="5" opacity=".75"/>`),ps:X.map(x=>`<path d="M${x-16} 362V446" stroke="${TL}" stroke-width="9"/>`+c(x,400,4,30,DAGING))};
  return `<path d="M52 68Q44 20 180 14Q316 20 308 68Z" fill="${TL}" opacity=".6"/><path d="M52 452L76 500H284L308 452Z" fill="${TL}" opacity=".6"/>${Z.map(([k,y,t])=>`<rect x="52" y="${y}" width="256" height="${t}" fill="${k=='ps'?DAGING:B}" opacity="${k==p?.42:.14}"/>${sel[k].join('')}<path d="M308 ${y+t/2}H316" stroke="#aab6bc"/>${tls(esc,320,y+t/2+(l[k].includes('|')?-4:5),l[k],'start')}`).join('')}
  <path d="M52 124L38 152 52 184" fill="#5b8f63"/><path d="M50 196V330" stroke="#a98a35" stroke-width="6"/>${tls(esc,1,96,b[2],'start')}${tls(esc,1,350,b[3],'start')}${tls(esc,180,46,b[0])}${tls(esc,180,484,b[1])}`}});

// Sarkomer istirahat dan kontraksi; miosin tetap panjang, garis Z mendekat.
const sarkomer=peta('Sarkomer','N01',{kotak:'400 420',awal:'a',
 pos:{z:[50,120,50,46,'middle'],i:[84,120,84,218,'middle'],a:[140,120,140,46,'middle'],h:[200,120,200,218,'middle']},
 dasar:({bingkai:b},esc,p)=>{const g=(y,z,ak)=>{const r=400-z,n=[0,1,2,3].map(i=>y+i*28),T=(x,w,o)=>`<rect x="${x}" y="${y-18}" width="${w}" height="120" fill="#e8b64c" opacity="${o}"/>`;
   return `${p=='a'?T(110,180,.2):p=='i'?T(z,110-z,.25)+T(290,110-z,.25):p=='h'?T(z+ak,r-z-2*ak,.3):''}${n.map(v=>`<path d="M${z} ${v}H${z+ak}M${r} ${v}H${r-ak}" stroke="#7fa8c9" stroke-width="4"/>`).join('')}${n.slice(0,3).map(v=>`<path d="M110 ${v+14}H290" stroke="${DAGING}" stroke-width="10" stroke-linecap="butt"/>`).join('')}<path d="M${z} ${y-18}V${y+102}M${r} ${y-18}V${y+102}" stroke="${p=='z'?'#e8b64c':TL}" stroke-width="6"/>`};
  return g(80,50,116)+g(276,84,102)+tls(esc,200,20,b[0])+tls(esc,200,250,b[1])+`<path d="M60 404H90" stroke="#7fa8c9" stroke-width="4"/><path d="M220 404H250" stroke="${DAGING}" stroke-width="10"/>`+tls(esc,98,409,b[2],'start')+tls(esc,258,409,b[3],'start')}});

// Model 3D per regio. Bentuk dari anatomi/3d/NNN.glb (Z-Anatomy, CC BY-SA 4.0); nama, keterangan, dan sudut pandang dari widget-data.json.
const LAPIS=[['tulang','Tulang'],['ligamen','Ligamen'],['bursa','Bursa dan selubung'],['otot','Otot'],['pembuluh','Pembuluh'],['saraf','Saraf'],['lekat','Origo dan insersi']];
const ARAH=[['Depan',[0,0,1]],['Belakang',[0,0,-1]],['Luar',[-1,0,0]],['Dalam',[1,0,0]],['Atas',[0,1,.01]],['Bawah',[0,-1,.01]]];
const GERAK=[['kiri','Ke kiri','◀\uFE0E'],['atas','Ke atas','▲\uFE0E'],['bawah','Ke bawah','▼\uFE0E'],['kanan','Ke kanan','▶\uFE0E'],['kecil','Perkecil','−'],['besar','Perbesar','+']];
const SERAT=`float acak(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}
float derau(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(acak(i),acak(i+vec3(1,0,0)),f.x),mix(acak(i+vec3(0,1,0)),acak(i+vec3(1,1,0)),f.x),f.y),mix(mix(acak(i+vec3(0,0,1)),acak(i+vec3(1,0,1)),f.x),mix(acak(i+vec3(0,1,1)),acak(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const model3d=bab=>({judul:'Model 3D',bab,pasang(el,D,{esc,kocok,tiga,model}){
 const w=document.createElement('div');w.className='wg m3';el.replaceChildren(w);let mati=false,buang=()=>{};
 const awal=p=>{w.innerHTML=`<div class="i"><h4>${esc(D.judul)} dalam 3D</h4><p>${p||'Geser satu jari untuk memutar, cubit untuk memperbesar, atau pakai tombol di bawah gambar. Ketuk struktur untuk melihat nama dan keterangannya.'}</p><button data-m="buka">${p?'Coba lagi':'Buka model 3D'}</button></div>`;w.querySelector('button').onclick=buka};
 const buka=async()=>{w.innerHTML='<div class="i"><p role="status">Menyiapkan model…</p></div>';
  try{const[T,b]=await Promise.all([tiga(),model(bab)]);const g=await new T.GLTFLoader().parseAsync(b,'');if(!mati)buang=mulai(T,g.scene)}
  catch(e){console.error(e);if(!mati)awal(/WebGL/.test(e.message)?'HP atau browser ini belum bisa menampilkan 3D. Gambar dan penjelasan di bab tetap bisa dipakai.':esc(e.message))}};
 const mulai=(T,isi)=>{
  w.innerHTML=`<div class="pg"><canvas tabindex="0" aria-label="Model 3D ${esc(D.judul)}. Pakai daftar struktur di bawah untuk memilih tanpa menyentuh gambar."></canvas><svg aria-hidden="true"></svg><div class="lb" aria-hidden="true"></div><button class="b lp" data-m="penuh" aria-pressed="false" aria-label="Layar penuh">⛶</button></div>
  <div class="nv"><div role="group" aria-label="Fungsi satu jari dan panah"><button class="b" data-m="mode" data-v="putar" aria-pressed="true">Putar</button><button class="b" data-m="mode" data-v="geser" aria-pressed="false">Geser</button><button class="b" data-m="awal" aria-label="Kembali ke tampilan awal">Reset</button></div>
  <div role="group" aria-label="Tombol navigasi, boleh ditahan">${GERAK.map(([k,n,t])=>`<button class="b" data-g="${k}" aria-label="${n}">${t}</button>`).join('')}</div></div>
  <div class="pn"><div class="i" aria-live="polite"></div><div class="br" role="group" aria-label="Sudut pandang">${ARAH.map(([n],i)=>`<button class="b" data-m="arah" data-v="${i}">${n}</button>`).join('')}</div>
  ${D.lihat.length?`<div class="br" role="group" aria-label="Tampilan pilihan">${D.lihat.map((l,i)=>`<button class="b" data-m="lihat" data-v="${i}">${esc(l.nama)}</button>`).join('')}</div>`:''}
  <div class="br" role="group" aria-label="Lapisan yang tampil">${LAPIS.filter(([k])=>Object.values(D.bagian).some(x=>x[1]==k)).map(([k,n])=>`<button class="b" data-m="lapis" data-v="${k}">${n}</button>`).join('')}<button class="b" data-m="label" aria-pressed="true">Label</button></div>
  <details><summary>Daftar struktur</summary><input type="search" placeholder="Cari struktur" aria-label="Cari struktur"><div class="br df"></div></details>
  <p class="s">Model: Z-Anatomy dan BodyParts3D, CC BY-SA 4.0, dipotong dan diwarnai ulang. Bentuknya satu orang dewasa, jadi variasi anatomi tidak terlihat.</p></div>`;
  const $=s=>w.querySelector(s),cv=$('canvas'),pg=$('.pg'),info=$('.pn .i'),lb=$('.lb'),gr=$('.pg svg');
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.setClearColor(0xffffff);
  const S=new T.Scene(),K=new T.PerspectiveCamera(28,1,.05,30),C=new T.OrbitControls(K,cv);C.enableDamping=false;C.minDistance=.12;C.maxDistance=9;C.maxTargetRadius=1.3;C.minPolarAngle=0;C.maxPolarAngle=Math.PI;C.zoomToCursor=true;
  const lampu=new T.DirectionalLight(0xffffff,2.1);lampu.position.set(-.6,.9,1);K.add(lampu);S.add(K,new T.HemisphereLight(0xffffff,0x9a8878,1.5),isi);
  const B={},urut=[];
  for(const o of isi.children){const n=o.userData.name||o.name,d=D.bagian[n];if(!d){o.visible=false;continue}
   const x=B[n]={n,o,label:d[0],lapis:d[1],latar:d[2],on:true,m:[]};urut.push(x);x.id=urut.length;x.warna=new T.MeshBasicMaterial({color:new T.Color().setRGB((x.id&255)/255,(x.id>>8)/255,0,T.LinearSRGBColorSpace),side:T.DoubleSide,toneMapped:false});
   const s=new T.Vector3(...(o.userData.s||[0,1,0]));
   o.traverse(m=>{if(!m.isMesh)return;const j=m.material.name,tb=j=='simpai'||j=='selubung',mt=new T.MeshLambertMaterial({color:m.material.color,side:T.DoubleSide,transparent:tb,opacity:tb?.5:1,depthWrite:!tb,polygonOffset:d[1]=='lekat',polygonOffsetFactor:-2,polygonOffsetUnits:-4});
    const[r,k]=j=='otot'?[95,.5]:j=='tendon'||j=='ligamen'?[130,.22]:j=='tulang'?[26,.13]:[1,0];
    mt.onBeforeCompile=h=>{h.uniforms.sr={value:s};h.uniforms.sk={value:new T.Vector3(r,k,j=='tulang'?0:.97)};
     h.vertexShader='varying vec3 vP;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
     h.fragmentShader='varying vec3 vP;uniform vec3 sr,sk;\n'+SERAT+'\n'+h.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(sk.y>0.){vec3 q=(vP-sr*dot(vP,sr)*sk.z)*sk.x;diffuseColor.rgb*=1.-sk.y*.55+sk.y*(derau(q)*.7+derau(q*2.3)*.4);}')
      .replace('#include <opaque_fragment>','float tp=abs(dot(normalize(vNormal),normalize(vViewPosition)));outgoingLight*=mix(.38,1.,smoothstep(.0,.5,tp));\n#include <opaque_fragment>')};
    m.material=mt;x.m.push(m)})}
  let pil=null,label=true,tebak=null,sisa=[],jadwal=0,tunda=0,utama=D.utama||[];const lap=new Set;
  const RT=new T.WebGLRenderTarget(4,4),buf={};
  const tampil=x=>x.on&&lap.has(x.lapis);
  // Selama diputar, resolusi diturunkan supaya gerak lancar; dipulihkan sebelum label ditulis.
  const RASIO=Math.min(devicePixelRatio,2),rasio=n=>{if(R.getPixelRatio()!=n)R.setPixelRatio(n)};rasio(RASIO);
  const gambar=()=>{jadwal=0;if(mati)return;R.render(S,K)};
  const minta=()=>{jadwal||=requestAnimationFrame(gambar)};
  // Peta nomor struktur di layar: dipakai untuk ketukan dan untuk menaruh label pada bagian yang benar-benar terlihat.
  const peta=()=>{const W=Math.round(pg.clientWidth/2),H=Math.round(pg.clientHeight/2);RT.setSize(W,H);const a=urut.filter(tampil);
   for(const x of a)for(const m of x.m){m.userData.a=m.material;m.material=x.warna;if(m.userData.a.transparent)m.visible=false}
   R.setRenderTarget(RT);R.setClearColor(0);R.clear();const cs=R.outputColorSpace;R.render(S,K);R.setRenderTarget(null);R.setClearColor(0xffffff);
   for(const x of a)for(const m of x.m){m.material=m.userData.a;m.visible=true}
   const p=new Uint8Array(W*H*4);R.readRenderTargetPixels(RT,0,0,W,H,p);return{W,H,di:(x,y)=>{const i=((H-1-y)*W+x)*4;return p[i]+p[i+1]*256}}};
  // Titik putar dipindah ke permukaan di tengah layar, supaya bagian yang diperbesar tidak terlempar saat diputar. Gambar tidak bergeser.
  const sinar=new T.Raycaster,mata=new T.Vector3;let diam=false;
  const poros=({W,H,di})=>{K.getWorldDirection(mata);let j=-K.position.dot(mata);
   if(C.getDistance()<2.2){let k=1e9,q;for(let y=0;y<H;y+=3)for(let x=0;x<W;x+=3){const d=(x-W/2)**2+(y-H/2)**2;if(d<k&&di(x,y)){k=d;q=[x,y]}}
    if(!q)return;sinar.setFromCamera(new T.Vector2((q[0]+.5)/W*2-1,1-(q[1]+.5)/H*2),K);const h=sinar.intersectObjects(urut[di(...q)-1]?.m||[],false)[0];if(!h)return;j=h.point.sub(K.position).dot(mata)}
   if(j<=C.minDistance||j>=C.maxDistance)return;C.target.copy(K.position).addScaledVector(mata,j);diam=true;C.update();diam=false};
  const lukisLabel=()=>{tunda=0;if(mati)return;if(R.getPixelRatio()!=RASIO){rasio(RASIO);gambar()}lb.replaceChildren();gr.replaceChildren();const pt=peta(),{W,H,di}=pt;poros(pt);if(!label||tebak)return;
   const n=new Map;for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const i=di(x,y);if(i){let a=n.get(i);if(!a)n.set(i,a={x:0,y:0,n:0,p:[]});a.x+=x;a.y+=y;a.n++;a.p.push(x,y)}}
   const muat=Math.floor(pg.clientHeight/48),L=[...n].map(([i,a])=>({b:urut[i-1],...a})).filter(a=>a.b&&(a.b===pil||!a.b.latar&&a.b.lapis!='lekat'&&a.n>=14)||a.b?.lapis=='lekat'&&a.n>=14)
    .map(a=>{const u=utama.indexOf(a.b.n);return{...a,s:a.b===pil?1e9:a.b.lapis=='lekat'?2e6+a.n:u>=0?1e6-u:a.n}}).sort((a,b)=>b.s-a.s);
   const nama=new Set,kiri=[],kanan=[];
   for(const a of L){if(nama.has(a.b.label))continue;const cx=a.x/a.n,cy=a.y/a.n;let k=1e9,q;for(let i=0;i<a.p.length;i+=2){const d=(a.p[i]-cx)**2+(a.p[i+1]-cy)**2;if(d<k){k=d;q=[a.p[i]*2,a.p[i+1]*2]}}
    let sisi=q[0]<pg.clientWidth/2?kiri:kanan;if(sisi.length>=muat&&Math.abs(q[0]/pg.clientWidth-.5)<.2)sisi=sisi==kiri?kanan:kiri;if(sisi.length>=muat)continue;nama.add(a.b.label);sisi.push({t:a.b.label,q,b:a.b})}
   let garis='';const LW=pg.clientWidth,LH=pg.clientHeight,rg=document.createRange();
   for(const[sisi,ki]of[[kiri,1],[kanan,0]]){sisi.sort((a,b)=>a.q[1]-b.q[1]);
    for(const a of sisi){const s=document.createElement('span');s.textContent=a.t;s.className=(ki?'ki':'ka')+(a.b===pil?' p':'');lb.append(s);rg.selectNodeContents(s);const l=rg.getBoundingClientRect().width+8;a.e=s;a.h=s.offsetHeight;a.x=ki?l:LW-l}
    const susun=()=>{let y=ki?4:46,bw=LH-4;for(const a of sisi){a.y=Math.max(y,a.q[1]-a.h/2);y=a.y+a.h+4}for(const a of [...sisi].reverse()){a.y=Math.min(a.y,bw-a.h);bw=a.y-4}};
    // Tukar urutan dua label yang garisnya bersilangan sampai tidak ada lagi.
    const sg=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])),silang=(a,b)=>{const p=[a.x,a.y+a.h/2],r=[b.x,b.y+b.h/2];return sg(p,a.q,r)*sg(p,a.q,b.q)<0&&sg(r,b.q,p)*sg(r,b.q,a.q)<0};
    susun();for(let n=0;n<60;n++){let t=0;for(let i=0;i<sisi.length&&!t;i++)for(let j=i+1;j<sisi.length&&!t;j++)if(silang(sisi[i],sisi[j])){[sisi[i],sisi[j]]=[sisi[j],sisi[i]];t=1}if(!t)break;susun()}
    for(const a of sisi){a.e.style.top=a.y+'px';garis+=`<path d="M${a.x} ${a.y+a.h/2}L${a.q[0]} ${a.q[1]}"/><circle cx="${a.q[0]}" cy="${a.q[1]}" r="2.2"/>`}}
   gr.setAttribute('viewBox',`0 0 ${pg.clientWidth} ${pg.clientHeight}`);gr.innerHTML=garis};
  const berubah=()=>{for(const x of urut)x.o.visible=tampil(x);lb.replaceChildren();gr.replaceChildren();minta();clearTimeout(tunda);tunda=setTimeout(lukisLabel,180)};
  const tombol=()=>{for(const b of w.querySelectorAll('[data-m=lapis]'))b.setAttribute('aria-pressed',lap.has(b.dataset.v))};
  const arah=([x,y,z],pusat=[0,0,0],r=1)=>{C.target.set(...pusat);const a=pg.clientWidth/pg.clientHeight,j=r*1.02/Math.tan(K.fov*Math.PI/360)/Math.min(1,a*1.05);K.position.set(x,y,z).normalize().multiplyScalar(j).add(C.target);C.update();berubah()};
  const pilih=x=>{for(const m of pil?.m||[])m.material.emissive.set(0);pil=x;for(const m of x?.m||[])m.material.emissive.set(0x4a3400);tulis();berubah()};
  const tulis=()=>{if(tebak){info.innerHTML=`<h4>Tunjukkan: ${esc(tebak.x.label)}</h4><p>${tebak.p||'Ketuk strukturnya pada model. Model boleh diputar dulu.'}</p><button data-m="${tebak.ok?'tebak':'serah'}">${tebak.ok?'Berikutnya':'Tunjukkan jawabannya'}</button> ${tebak.s?`<button class="b" data-m="kupas">Sembunyikan ${esc(tebak.s.label)}</button> `:''}<button class="b" data-m="selesai">Selesai</button>`;return}
   if(!pil){info.innerHTML=`<p>Ketuk satu struktur, atau mulai kuis menunjuk struktur.</p><button data-m="tebak">Kuis tunjuk struktur</button> <button class="b" data-m="ulang">Tampilkan semua</button>`;return}
   const k=D.info[pil.n],l=LAPIS.find(a=>a[0]==pil.lapis)[1];info.innerHTML=`<h4>${esc(pil.label)}</h4>${k?dl(k,esc):`<p class="s">${pil.lapis=='lekat'?pil.latar=='e'?'Insersi (biru)':'Origo (merah)':l}</p>`}<button data-m="dekat">Dekatkan</button> <button class="b" data-m="hanya">Hanya ini</button> <button class="b" data-m="sembunyi">Sembunyikan</button> <button class="b" data-m="ulang">Tampilkan semua</button>`};
  const semua=()=>{for(const x of urut)x.on=true;lap.clear();for(const[k]of LAPIS)if(k!='lekat')lap.add(k);tombol()};
  let rumah=()=>arah(ARAH[0][1]);
  const lihat=l=>{pilih(null);for(const x of urut)x.on=!(l.tutup||[]).includes(x.n);lap.clear();l.lapis.forEach(k=>lap.add(k));utama=l.utama||D.utama||[];tombol();(rumah=()=>arah(l.arah,l.pusat,l.r))()};
  let geser=false;
  // Tombol navigasi: sekali ketuk satu langkah, ditahan bergerak terus.
  let tahan=null;const gerak=(g,ms)=>{const d=ms/1000,x=(g=='kanan')-(g=='kiri'),y=(g=='bawah')-(g=='atas');
   if(x||y){if(geser)C.pan(x*300*d,y*300*d);else{x&&C.rotateLeft(x*1.4*d);y&&C.rotateUp(y*1.4*d)}}else{K.position.sub(C.target).multiplyScalar(Math.exp((g=='kecil'?1.3:-1.3)*d)).add(C.target);C.update()}};
  const mulaiGerak=g=>{const t={g,lepas:false};tahan=t;let a=performance.now(),n=0;const f=b=>{if(mati||tahan!==t)return;const ms=Math.min(50,b-a);a=b;if(ms>0){n+=ms;gerak(g,ms)}if(!t.lepas||n<200)requestAnimationFrame(f);else tahan=null};requestAnimationFrame(f)};
  const lepas=()=>{if(tahan)tahan.lepas=true};
  for(const b of w.querySelectorAll('[data-g]')){b.addEventListener('pointerdown',e=>{if(e.button)return;b.setPointerCapture(e.pointerId);mulaiGerak(b.dataset.g)});for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,lepas);
   b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('click',e=>{if(!e.detail){mulaiGerak(b.dataset.g);lepas()}})}
  const dekat=()=>{const k=new T.Box3;for(const m of pil.m)k.expandByObject(m);const b=k.getBoundingSphere(new T.Sphere);arah(K.position.clone().sub(C.target).toArray(),b.center.toArray(),Math.max(b.radius,.05))};
  const A={arah:v=>(rumah=()=>arah(ARAH[v][1]))(),awal:()=>rumah(),dekat,mode:v=>{geser=v=='geser';C.touches.ONE=geser?T.TOUCH.PAN:T.TOUCH.ROTATE;C.mouseButtons.LEFT=geser?T.MOUSE.PAN:T.MOUSE.ROTATE;for(const b of w.querySelectorAll('[data-m=mode]'))b.setAttribute('aria-pressed',(b.dataset.v=='geser')==geser)},lihat:v=>lihat(D.lihat[v]),lapis:v=>{lap.has(v)?lap.delete(v):lap.add(v);tombol();berubah()},
   label:(v,b)=>{label=!label;b.setAttribute('aria-pressed',label);berubah()},penuh:(v,b)=>{const p=w.classList.toggle('penuh');b.setAttribute('aria-pressed',p);b.textContent=p?'Tutup':'⛶'},
   sembunyi:()=>{pil.on=false;pilih(null)},ulang:()=>{semua();utama=D.utama||[];pilih(null)},
   hanya:()=>{const n=pil.label.toLowerCase();for(const x of urut)x.on=x===pil||x.lapis=='tulang'||x.lapis=='lekat'&&n.includes(x.label.toLowerCase());lap.add('tulang').add('lekat').add(pil.lapis);tombol();berubah()},
   tebak:()=>{pilih(null);if(!sisa.length)sisa=kocok(urut.filter(x=>!x.latar&&x.lapis!='lekat'&&(D.kuis||[]).includes(x.n)));const x=sisa.pop();semua();tebak={x};tulis();berubah()},
   kupas:()=>{tebak.s.on=false;tebak.s=null;tebak.p='';tulis();berubah()},
   serah:()=>{const x=tebak.x;tebak.ok=true;tebak.s=null;tebak.p='Ini letaknya.';for(const y of urut)y.on=y===x||y.lapis=='tulang';pilih(x)},selesai:()=>{tebak=null;semua();pilih(null)},
   pilih:v=>{const x=B[v];if(tebak)return;x.on=true;lap.add(x.lapis);tombol();pilih(x);pg.scrollIntoView({block:'nearest'})}};
  const klik=e=>{const b=e.target.closest('[data-m]');if(b)A[b.dataset.m](b.dataset.v,b)};w.addEventListener('click',klik);
  let t0=null;cv.addEventListener('pointerdown',e=>{t0=e.isPrimary?[e.clientX,e.clientY]:null});
  cv.addEventListener('pointerup',e=>{if(!t0||Math.hypot(e.clientX-t0[0],e.clientY-t0[1])>8)return;const r=cv.getBoundingClientRect(),{W,H,di}=peta(),x=Math.round((e.clientX-r.left)/2),y=Math.round((e.clientY-r.top)/2);let k=0;
   for(let d=0;d<6&&!k;d++)for(let i=-d;i<=d&&!k;i++)for(let j=-d;j<=d&&!k;j++)if(x+i>=0&&x+i<W&&y+j>=0&&y+j<H)k=di(x+i,y+j);
   const b=urut[k-1]||null;if(!tebak)return pilih(b);if(!b||tebak.ok)return;tebak.ok=b.label==tebak.x.label;tebak.s=tebak.ok?null:b;tebak.p=tebak.ok?'<b>Benar.</b>':`Itu ${esc(b.label)}. Coba lagi, atau sembunyikan dulu bila menutupi.`;tebak.ok?pilih(b):tulis()});
  C.addEventListener('change',()=>{if(diam)return;C.rotateSpeed=Math.min(.7,Math.max(.3,.35*Math.sqrt(C.getDistance())));rasio(Math.min(1,RASIO));berubah()});
  const df=$('.df'),cari=$('input'),isiDaftar=()=>{const q=cari.value.toLowerCase();df.innerHTML=urut.filter(x=>x.lapis!='lekat'&&x.label.toLowerCase().includes(q)).sort((a,b)=>a.label.localeCompare(b.label)).map(x=>`<button class="b" data-m="pilih" data-v="${esc(x.n)}">${esc(x.label)}</button>`).join('')||'<p class="s">Tidak ada struktur dengan nama itu.</p>'};
  cari.addEventListener('input',isiDaftar);isiDaftar();
  const uk=()=>{R.setSize(pg.clientWidth,pg.clientHeight,false);K.aspect=pg.clientWidth/pg.clientHeight;K.updateProjectionMatrix();berubah();gambar()},ro=new ResizeObserver(uk);ro.observe(pg);uk();
  semua();tulis();D.lihat[0]?lihat(D.lihat[0]):arah(ARAH[0][1]);w.uji={R,B,K,C,S,peta,gambar,urut,tampil};
  return()=>{mati=true;ro.disconnect();clearTimeout(tunda);C.dispose();isi.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});RT.dispose();R.dispose();R.forceContextLoss()}};
 awal();return()=>{mati=true;buang()}}});

export const widget={m3N03:{...model3d('N03'),judul:"Bahu dalam 3D"},m3N04:{...model3d('N04'),judul:"Lengan atas dan siku dalam 3D"},m3N05:{...model3d('N05'),judul:"Lengan bawah dan pergelangan dalam 3D"},m3N06:{...model3d('N06'),judul:"Tangan dalam 3D"},m3N07:{...model3d('N07'),judul:"Pelvis dalam 3D"},m3N08:{...model3d('N08'),judul:"Paha dan panggul dalam 3D"},m3N09:{...model3d('N09'),judul:"Lutut dan tungkai bawah dalam 3D"},m3N10:{...model3d('N10'),judul:"Kaki dan pergelangan kaki dalam 3D"},m3N02:{...model3d('N02'),judul:"Tulang belakang dalam 3D"},fisis,sarkomer,medula,radiksLumbal,ototPunggung:otot('Tebak otot punggung dan leher','N02'),pleksus,ruang,otot:otot('Tebak otot bahu','N03'),osifikasi,ototLengan:otot('Tebak otot lengan','N04'),jepitan,kompartemen,ototLenganBawah:otot('Tebak otot lengan bawah','N05'),zona,ototTangan:otot('Tebak otot tangan','N06'),iskiadikum,kuadran,ototPanggul:otot('Tebak otot panggul','N07'),kaputFemur,ototPaha:otot('Tebak otot paha','N08'),lutut,kompartemenTungkai,sarafTungkai,ototTungkai:otot('Tebak otot tungkai','N09'),ligamenKaki,terowonganTarsal,ototKaki:otot('Tebak otot kaki','N10')};
