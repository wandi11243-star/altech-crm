
const LOGO="data:image/png;base64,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";
const BLOGO={"Philips": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANwAAAAuBAMAAACxLmqgAAAAMFBMVEX////+///1+P3h6vqlwO9mluU3dd0SXtcEVdUAVdYAVdUEUtQAU9QAUdQAUNQATNNOkqnbAAAErklEQVR42u2YW2wUVRjHfzO7jdYHOkutNtbAdGmJUml64wFRU+gWLBjjBdQYSbwEgwnyojbVkGAskQJqSLGmiQqkQRLpJY0hQOxW90Gw2AurL4Ld3U71QSO2M/UBVLozPpyd2Utr03bWN76XPXN25vzOOd//fN83AzctayYBcqWkAEyOuB1theIDsCbCKZ2eSsUZXML7Ij7pqUq42KPH+gFYowJcDQFSQAGsIQ25TgGsoGG3usR8AwrAoAYbVUnJ36Ew8fHYZMQGytVVBc1w5age+Rq80K7rRiQC8tP+W7d3AcinANYDcNdx4FoZsOowcK3MQBItgeO2U8Bfa4HcFl03+4D6pcWNSkjQAp+b0U6QnyneJ3DTYkmY0ah8wuq252qKXqsTWAegdwJFTl9ZYvrTncBqADOY6IrFhp5db4QBas6JWZmRGICctvfmFydqs6OJ0b8DAN6Hu5wu3wwcnK3JkgZvvF4LVO9KLuWxFJw34Bdb81KFS06gTgXgm2qQ7wkByH6/CirgTdx0+ZyvsAjgR3/YFc1sknzv9ALma92avBrAs2Uv0v6rUhInR47KdQ13A2ZVjytceUu4RGsNAQOq5ntIA+7fok/5hksPKYazOgmzTz4SBvPx9wyX2xnRCh4U2vABePf0A8RGFSNNKsEOABFhXNn0dypgLUUBkKIARPu0dGXGfwGYco9jRAEsH1LmH2kH4Tc1O6vD6rCVD5gr/gM3pgDjWTh05hRABRZAvHnD7DhDATxZzDeGAjDw4YZZcQpZNl0o58pnW9VENEn912cAcXsiK1cC3OEGN9lRDnDjfOfLQ5dm4DCAZfbFm6qdHBaetPMADmP+XC582XnwwqFQJq5Qs5kAg4OzDDS//ZaWALKOdfmTXtHTl1NvhNN9Jy8HsAz3PvM/L3AMv+FkiFXVGVLJ3wOwJAu40hAg6RA/U6DavH0VSZwFno0hQD7mHldaCVA4BozuP2/zBqqSOMlf8uSxlAi3+NJO9tdsfhSgXAP48szpJxLLa3WkYpbcLjX2Aqxtth9UF6NJvq/nzudCgHe32KY+/fe2bgD+VAxbmaVqLAjgfd/OruYBDWDdAwvDydtMLQRwb2uiZ2hs8qOvAMbVsI0zY+K3odV5cGKYlIJr3pYYKOfTkDNQ19SRMDCuZJZGa3aFZlbZizHPpmBKxA62AuRkVmLb2vqzEyxzNm9PLXnitgzszfTW4rP+2TGkuSYFkBTOPtIPSHn2oYojSuJkJQb6ZNQ9zWwCS4+NAMhbhxJr9CTilVOJhZhc4Pn2A5iZ2bj8wJQ1Zl8ULc2PaoBHBchLVmK2oOZvPwQAfpqR/K3kSJb+wruv6LohlewOA8u1jAS0IDW0ALkNc5YsxujoW8sOGjlv9wDyB7jAmUHgvjkdYAGDg6Wq2QPgGZn5SrLQkmtuf/8hIogQ4KZLrnF5c+PiakqaeFVzjTs+N85I4kpP9otj7g2AdCHttpoSoF2USwHglvSWFLBD3EXxOLnixdhuOaVR2149qoFcVdzYpwncTmeXHRXsTLZ/bUr4PLOVcI51vcn24XXnBucd9vS3xQXNMNAeE98GJP5nyy9WMr983LTs2L+a1pRxE2/zEQAAAABJRU5ErkJggg==", "Hisense": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4BAMAAADLSivhAAAAMFBMVEX///////7//v7v+fjB6OZ4zswms7EIqqgDq6cDqqcEqacBqakBqagBqKYAqKcApaRnvQ28AAAClUlEQVR42u3XPWgTYRzH8e9zF20V8a4RrAGh14oggtgYHCqoJMRNEVFblNYXhBZBRdAhIvgyGlEEdXBwE9+oxUmHXrRTFZPquXSK6YmD2sbmiQ61JblzOF+a4FB1cXie6fjB53nu+T//g+fEIH89qhr/MBRWWGGFFVZYYYUVVljhOeGiHQXftrHt6JyxCG76oWtl/SQbNpurR4ns+9Ob/idbtkPu6XTR/jznlUM/n0yHMTCXxEz0dhgBYowAxGCE+nAW9kAHEPNXsFSLpBDN22TiVDmVF/H7F0pNfW9Cq1KI5o365lPlVL4Wz4DexjPYc8yfXnakJJvCPcu7CuVCR0dXScKr2x+7S7Ip3LOoq1AudGyswe2S9334YNnsP53Rop9er+jt19cMaofzDqCffzc7POrMxj7kftS/wSVpIb/m9Z0GTwy0XUbW+RiEH4LQ/G2TCB8BTDbcuOsPaffSlnccEUmbiCA0gvBEbbUlnSbFAUAssJycO37nDP4WilUk/gtobHNyzvidMxhbKHp1R+Wy4AaHADCuy6Hig4MhKnYwrSmAq5NDlf5GnaL963W/YwMMOxTMWF24Xs9UhjexMg4YUveqEmPhej1T/REurmsSDZAIH7H2Ynqqe2BsO2N7z+F9vSj8tWiVy+mp7oGxszfdyDn8TB0WAFjA1nTWlHC+3300inwIB4DK4+emhB2WO9yJvO3Ut+f3wuHnABIzMTebZR5gTTh6cJKJ8Zg7CPPMmpVlUlTxQ8klr5NC7PYl4VW5W1oJwiSFJCnMIMwHoaz5JPUWJiXrpPeuRcio91m2ZNDjE5d6W58mvJdf4l65yX9rYaPHJ64cag32XBXqz11hhRVWWGGFFVZYYYUV/l9wqPAP+BvzOQJfEVyNvwAAAABJRU5ErkJggg==", "Siemens": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4BAMAAADLSivhAAAAMFBMVEX///////70+vq/4+KBychCsK8SnZwAmpkAmZsAmZkAmZgAmJgAlpYAlZUAlZQAk5S8CNL5AAADMklEQVR42u3VT4gbZRjH8e+82awIbvImulotJZPZ7PYg0qjpXdOJIosg2LWglNWiFsVDcRVRPKxWxcuu0D2tQhUvUkEUKVh1uqaC9bIsU8U/2Eky6bri/7xx8dTMjIcZk8FT8dTDO5eBH/Phfd/nfd53jFX+/yPQWGONNdZYY4011lhjjS9LPJa8u3t6fUmvQNgHDNnDkECPApEaJUqZIJWSaZyZXzqQ26iYv52bMYHojfskDmzNc74zYwLB6YaceJ/9F88Y9Xez+x0AjFUAccOy4uqnV5V45IQCjGdehekqNy5GO24/pQBxZBmxECyLhYkln0JDjkbe+ZwL2VcGzkxh4ABjq7+77EAcd7jb8Fwgu+j5Yystb1wsvQdi9whHOVfcHH2dLL8oEYDs7qq0ASQWZIDw2CxcbDEle6mCZY5TOfHDW34cTZkYTVC/3NZScVLJU1QQbgKlc5m75l9PV1tB6c2Xz8TRlY/CJpK2eZUvVZKEAfC9hBII98AfarTPEm/2wbVk2oZt52BbRc1c34wjex9g0a5CNwrOfhWoUZOEDxE6j+9Jpr3VaBwDwwy/eE3IJLnjQxCER6Brsv7RyXSHbVcJTx+txpHnOD+CYUb9thEn647TB1ENfRi/BbxT1RTeqpmEHydztCwrDxTkd8oaJgBlOhA8VQfvaAoP7rerBCvxp9fY9i7gRdXyr0+qbds3AU/SBr5dqRP9ao6qLc4/cM8TyZK5Yo4//4YygWF2/03aQFH2geDsydnPeqmRM/sGO+XwoFnWrQqEyV+5YVIHNs3Ih1r1yzJGap9/fqwQKiH7cQEOYzz7Nj+ZvrF47zB5AbJlFyYOl2UH6cohzn9qhf7YwZckUPA8Mu8ABSwXCRTWISshOPRBnsjbKHWMuLdF0mFtX9zpooBe3DUEh7jWRRmopJPpFfMKZNih9nxq2kU76lsLn0/OZTqTcwBr0zN+0b4unJ4cD6enAePC3gzfNBDbtSlV3N1Mn+d6/kKwQcUcNCsmEK7Vcmvi4U/8iun5SWIPmtTkoLm35OdbfgoTisi41JtLyf9cgIJLtkj9x9BYY4011lhjjTXWWOPLHf8DffIebNczcG8AAAAASUVORK5CYII="};
/* ===== UTIL ===== */
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
/* Rupiah selalu angka penuh dengan titik ribuan: Rp 12.500.000 (tidak disingkat jt/M). */
/* Pemanggilan async yang sudah menampilkan error sendiri; sisanya dicatat di console. */
const logError=error=>console.error(error);
const grp=n=>{const d=String(Math.abs(Math.round(+n||0)));let out='';for(let i=0;i<d.length;i++){if(i&&(d.length-i)%3===0)out+='.';out+=d[i];}return out;};
const rp=n=>((+n||0)<=-0.5?'-Rp ':'Rp ')+grp(n);
const uid=p=>p+'-'+Math.random().toString(36).slice(2,8);
const iso=d=>{const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,10);};
const today=()=>iso(new Date());
const addDays=(d,n)=>{const x=new Date(d+'T00:00:00');x.setDate(x.getDate()+n);return iso(x);};
const addMonths=(d,n)=>{const x=new Date(d+'T00:00:00');x.setMonth(x.getMonth()+n);return iso(x);};
const dID=s=>s?new Date(s+'T00:00:00').toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}):'-';
const dShort=s=>s?new Date(s+'T00:00:00').toLocaleDateString('id-ID',{day:'2-digit',month:'short'}):'-';
const daysTo=s=>Math.round((new Date(s+'T00:00:00')-new Date(today()+'T00:00:00'))/864e5);
const nowTS=()=>new Date().toLocaleString('id-ID',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
const esc=s=>(s==null?'':String(s)).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mthID=()=>new Date().toLocaleDateString('id-ID',{month:'long',year:'numeric'});
const mLabel=ym=>{const[y,m]=ym.split('-');return new Date(y,m-1,1).toLocaleDateString('id-ID',{month:'short'});};
function monthsBack(n){const a=[],d=new Date();for(let i=n-1;i>=0;i--){const x=new Date(d.getFullYear(),d.getMonth()-i,15);a.push(iso(x).slice(0,7));}return a;}
function toast(msg,type='ok'){const c={ok:'bg-ok',warn:'bg-warn',bad:'bg-bad',info:'bg-navy'}[type]||'bg-navy';
  const t=document.createElement('div');t.className=`${c} text-white px-4 py-2.5 rounded-lg shadow-lg text-sm fade max-w-[90vw]`;t.textContent=msg;
  $('#toastRoot').appendChild(t);setTimeout(()=>t.remove(),2800);}
const BCOL={Hisense:'#0EA5A0',Philips:'#2563EB',Siemens:'#C2780A'};
const bcol=b=>BCOL[b]||'#62656E';
const bchip=b=>`<span class="inline-flex items-center gap-1.5 text-[11px] font-semibold" style="color:${bcol(b)}"><span class="w-1.5 h-1.5 rounded-full" style="background:${bcol(b)}"></span>${esc(b)}</span>`;

/* charts */
function vbars(data,color='#D92E35'){const h=120,bw=72,gap=18,n=data.length,W=n*(bw+gap);const max=Math.max(1,...data.map(d=>d[1]));
  return `<svg viewBox="0 0 ${W} ${h+40}" width="100%" preserveAspectRatio="xMidYMid meet" style="max-height:180px">${data.map((d,i)=>{const bh=Math.max(2,d[1]/max*h);const x=i*(bw+gap)+gap/2;const y=h-bh+16;return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="5" fill="${color}" opacity="${i===n-1?1:.55}"/><text x="${x+bw/2}" y="${y-5}" text-anchor="middle" font-size="10" fill="#16181D" font-weight="600">${grp(d[1])}</text><text x="${x+bw/2}" y="${h+32}" text-anchor="middle" font-size="11" fill="#62656E">${d[0]}</text>`;}).join('')}</svg>`;}
function hbars(data,color='#D92E35',fmt=rp){const max=Math.max(1,...data.map(d=>d[1]));return data.length?data.map(d=>`<div class="mb-2.5"><div class="flex justify-between text-sm mb-1 gap-3"><span class="text-ink truncate">${esc(d[0])}</span><span class="font-semibold tabular whitespace-nowrap">${fmt(d[1])}</span></div><div class="h-2 rounded-full bg-cream overflow-hidden"><div class="h-full rounded-full" style="width:${Math.max(2,d[1]/max*100)}%;background:${d[2]||color}"></div></div></div>`).join(''):'<div class="text-sm text-slate">Belum ada data.</div>';}
function donut(parts){const tot=parts.reduce((s,p)=>s+p.v,0)||1;let acc=0;const R=52,C=2*Math.PI*R;
  const segs=parts.map(p=>{const frac=p.v/tot;const dash=frac*C;const seg=`<circle r="${R}" cx="70" cy="70" fill="none" stroke="${p.c}" stroke-width="22" stroke-dasharray="${dash} ${C-dash}" stroke-dashoffset="${-acc*C}" transform="rotate(-90 70 70)"/>`;acc+=frac;return seg;}).join('');
  return `<div class="flex items-center gap-5 flex-wrap"><svg viewBox="0 0 140 140" width="130" height="130">${segs}<circle r="40" cx="70" cy="70" fill="#fff"/></svg><div class="text-sm space-y-1.5">${parts.map(p=>`<div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-sm" style="background:${p.c}"></span><span class="text-ink">${esc(p.l)}</span><b class="tabular ml-1">${Math.round(p.v/tot*100)}%</b><span class="text-xs text-slate">${rp(p.v)}</span></div>`).join('')||'<div class="text-slate">Belum ada data.</div>'}</div></div>`;}

function oTotalRaw(o){const sub=(o.items||[]).reduce((s,i)=>s+i.q*i.h,0);return sub+(o.ppn?Math.round(sub*(o.ppnRate||11)/100):0);}

/* ===== STATE ===== */
let S;
function recalcInvoices(){(S.invoices||[]).forEach(i=>{const paid=S.payments.filter(p=>p.inv===i.id&&p.status==='verified').reduce((s,p)=>s+p.jumlah,0);i.sisa=Math.max(0,i.jumlah-paid);i.status=i.sisa<=0?'lunas':paid>0?'sebagian':'belum';});}

/* ===== LOOKUPS ===== */
const ROLES={owner:{t:'Owner',d:'Pantau semua, approval order & harga, analisa',c:'bg-navy'},admin:{t:'Admin',d:'Penawaran, order, surat jalan, invoice, verifikasi bayar',c:'bg-blue'},sales:{t:'Sales',d:'Pelanggan, kunjungan, penawaran proyek, order, tagih',c:'bg-red'},gudang:{t:'Kepala Gudang',d:'Stok, barang masuk, trip & armada',c:'bg-his'},checker:{t:'Checker',d:'Cek barang masuk & muatan, input serial number',c:'bg-sie'},supir:{t:'Supir',d:'Pengantaran, serah terima, setor COD',c:'bg-slate'}};
const uName=id=>{const u=(S.users||[]).find(x=>x.id===id);return u?u.nama:'-';};
const cust=id=>S.customers.find(c=>c.id===id)||{};
const ordById=id=>S.orders.find(o=>o.id===id)||{};
const prod=id=>S.products.find(p=>p.id===id)||{};
const katOf=p=>S.kats.find(k=>k.nama===p.kat)||{};
const needSN=pid=>!!katOf(prod(pid)).sn;
const sjById=id=>S.sjs.find(s=>s.id===id)||{};
const quoteById=id=>S.quotes.find(q=>q.id===id)||{};
const oSub=o=>(o.items||[]).reduce((s,i)=>s+i.q*i.h,0);
const oPPN=o=>o.ppn?Math.round(oSub(o)*(o.ppnRate||S.settings.ppn)/100):0;
const oTotal=o=>oSub(o)+oPPN(o);
const custPiutang=cid=>S.invoices.filter(i=>i.cust===cid&&i.sisa>0).reduce((s,i)=>s+i.sisa,0);
const custOverdue=cid=>S.invoices.some(i=>i.cust===cid&&i.sisa>0&&daysTo(i.jto)<0);
const vehName=id=>{const v=S.vehicles.find(x=>x.id===id);return v?v.plat:'-';};
const canPrice=()=>S.settings.priceRoles.includes(S.me.role);
const grupOf=c=>S.settings.grup.find(g=>g.id===c.grup)||S.settings.grup[0];
const stdDisc=(cid,brand)=>{const g=grupOf(cust(cid));return (g.disc||{})[brand]||0;};
const reserved=pid=>S.orders.filter(o=>['disetujui','surat_jalan'].includes(o.status)).reduce((s,o)=>s+o.items.filter(i=>i.pid===pid).reduce((a,i)=>a+i.q,0),0);
const avail=pid=>prod(pid).stok-reserved(pid);
const lowStock=()=>S.products.filter(p=>p.stok<=p.min);
const SHIPPED=['dikirim','selesai'];
const STAT={baru:{t:'Perlu Approval',c:'bg-warn/15 text-warn'},disetujui:{t:'Disetujui',c:'bg-info/15 text-info'},surat_jalan:{t:'Surat Jalan',c:'bg-sky/30 text-blue2'},dikirim:{t:'Dikirim',c:'bg-navy/10 text-navy'},selesai:{t:'Selesai',c:'bg-ok/15 text-ok'},batal:{t:'Batal',c:'bg-slate/15 text-slate'},
  perlu_assign:{t:'Perlu Assign',c:'bg-warn/15 text-warn'},siap_muat:{t:'Siap Muat',c:'bg-info/15 text-info'},
  belum:{t:'Belum Bayar',c:'bg-bad/15 text-bad'},sebagian:{t:'Sebagian',c:'bg-warn/15 text-warn'},lunas:{t:'Lunas',c:'bg-ok/15 text-ok'},
  draft:{t:'Draft',c:'bg-slate/15 text-slate'},terkirim:{t:'Terkirim',c:'bg-info/15 text-info'},nego:{t:'Negosiasi',c:'bg-warn/15 text-warn'},menang:{t:'Menang / PO',c:'bg-ok/15 text-ok'},kalah:{t:'Kalah',c:'bg-bad/15 text-bad'},
  menunggu_cek:{t:'Menunggu Cek',c:'bg-warn/15 text-warn'},diterima:{t:'Diterima',c:'bg-ok/15 text-ok'},
  diajukan:{t:'Diajukan',c:'bg-warn/15 text-warn'},dikirim_principal:{t:'Di Principal',c:'bg-info/15 text-info'},klaim_selesai:{t:'Selesai',c:'bg-ok/15 text-ok'},ditolak:{t:'Ditolak',c:'bg-bad/15 text-bad'},
  gudang:{t:'Di Gudang',c:'bg-ok/15 text-ok'}};
const badge=k=>{const s=STAT[k]||{t:k,c:'bg-slate/15 text-slate'};return `<span class="inline-block px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap ${s.c}">${s.t}</span>`;};
/* ===== ICONS ===== */
const IP={more:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',dash:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',pelanggan:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',followup:'M7 4h10v4a5 5 0 0 1-10 0zM7 5H4v1a4 4 0 0 0 3.5 4M17 5h3v1a4 4 0 0 1-3.5 4M12 13v5M8 21h8M9 18h6',kunjungan:'M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',penawaran:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8M8 9h2',penjualan:'M6 6h15l-1.5 9h-12zM6 6 5 3H2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2M18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2',katalog:'M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',stok:'M3 21V8l9-5 9 5v13M7 21v-8h10v8M7 17h10',promo:'M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z',suratjalan:'M9 2h6v4H9zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6',gudang:'M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5',pengantaran:'M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',garansi:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',piutang:'M2 5h20v14H2zM2 10h20M6 15h4',verifikasi:'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3',keuangan:'M3 3v18h18M7 16v-5M12 16V8M17 16v-8',target:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4',analisa:'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',pengaturan:'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6'};
const ico=(k,c='w-4 h-4')=>`<svg class="${c} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${IP[k]||IP.dash}"/></svg>`;

/* ===== NAV ===== */
const NAV=[
  {k:'dash',t:'Dashboard',g:'',roles:['owner','admin','sales','gudang','checker','supir']},
  {k:'pelanggan',t:'Pelanggan (CRM)',g:'Penjualan',roles:['owner','admin','sales']},
  {k:'followup',t:'Follow-up Pelanggan',g:'Penjualan',roles:['owner','admin','sales']},
  {k:'kunjungan',t:'Kunjungan Sales',g:'Penjualan',roles:['owner','admin','sales']},
  {k:'penawaran',t:'Penawaran Proyek',g:'Penjualan',roles:['owner','admin','sales']},
  {k:'penjualan',t:'Sales Order',g:'Penjualan',roles:['owner','admin','sales']},
  {k:'promo',t:'Program & Promo',g:'Penjualan',roles:['owner','admin','sales']},
  {k:'katalog',t:'Katalog & SKU',g:'Barang',roles:['owner','admin','sales','gudang']},
  {k:'stok',t:'Stok & Barang Masuk',g:'Barang',roles:['owner','admin','gudang','checker']},
  {k:'garansi',t:'Garansi & Klaim',g:'Barang',roles:['owner','admin','sales','gudang']},
  {k:'suratjalan',t:'Surat Jalan',g:'Pengiriman',roles:['owner','admin','gudang']},
  {k:'gudang',t:'Trip & Muatan',g:'Pengiriman',roles:['owner','gudang','checker']},
  {k:'pengantaran',t:'Pengantaran',g:'Pengiriman',roles:['owner','admin','gudang','supir']},
  {k:'piutang',t:'Invoice & Piutang',g:'Keuangan',roles:['owner','admin','sales']},
  {k:'verifikasi',t:'Verifikasi Pembayaran',g:'Keuangan',roles:['owner','admin']},
  {k:'keuangan',t:'Laporan Keuangan',g:'Keuangan',roles:['owner','admin']},
  {k:'target',t:'Target & Bonus',g:'Kinerja',roles:['owner','sales']},
  {k:'analisa',t:'Analisa Bisnis',g:'Kinerja',roles:['owner']},
  {k:'pengaturan',t:'Pengaturan',g:'Sistem',roles:['owner','admin']},
];
let route='dash',tab='';
/* Hak akses per halaman dari server: none / view / edit. Server tetap memeriksa ulang setiap permintaan. */
const can=(k,l='view')=>{const a=(S.me&&S.me.access||{})[k]||'none';return l==='edit'?a==='edit':a!=='none';};
const ACT_PAGE={'order-new':'penjualan','penjualan-new':'penjualan','order-approve':'penjualan','order-cancel':'penjualan',
  'quote-new':'penawaran','quote-edit':'penawaran','quote-order':'penawaran','quote-approve':'penawaran','quote-status':'penawaran',
  'cust-new':'pelanggan','cust-edit':'pelanggan','cust-approve':'pelanggan',
  'sj-create':'suratjalan','sj-edit':'suratjalan','trip-new':'gudang','trip-kirim':'gudang','kirim-foto':'pengantaran','kirim-selesai':'pengantaran',
  'pay':'piutang','kas-approve':'verifikasi','kas-reject':'verifikasi',
  'prod-new':'katalog','prod-edit':'katalog','kat-new':'katalog','kat-edit':'katalog','kat-brand':'katalog','csv-import':'katalog',
  'opname':'stok','grn-new':'stok','claim-new':'garansi','claim-upd':'garansi','promo-new':'promo','promo-del':'promo','promo-toggle':'promo',
  'set-umum':'pengaturan','set-pajak':'pengaturan','set-grup':'pengaturan','prole-toggle':'pengaturan','veh-new':'pengaturan','veh-edit':'pengaturan','veh-del':'pengaturan','veh-toggle':'pengaturan',
  'top-add':'pengaturan','top-del':'pengaturan','area-add':'pengaturan','area-del':'pengaturan','tipe-add':'pengaturan','tipe-del':'pengaturan','jp-add':'pengaturan','jp-del':'pengaturan',
  'target-edit':'target','visit-new':'kunjungan','visit-start':'kunjungan','visit-end':'kunjungan','plan-new':'kunjungan','plan-cancel':'kunjungan','plan-saran':'kunjungan'};
const actAllowed=cmd=>!ACT_PAGE[cmd]||can(ACT_PAGE[cmd],'edit');
const LOGOIMG=c=>`<div class="bg-white rounded-lg ${c} w-fit"><img src="${LOGO}" alt="Altech" class="h-full w-auto"></div>`;

/* ===== SHELL ===== */
let ALERTS = null;
let alertsError = '';
let alertsRequest = 0;

/* Bahan badge menu & reminder dari server. Diambil saat login, pindah menu, dan setelah simpan. */
async function refreshAlerts() {
    const request = ++alertsRequest;
    try {
        await saves;
        const data = await demoRequest('/demo/alerts');
        if (request !== alertsRequest) return;
        ALERTS = data;
        alertsError = '';
    } catch (error) {
        if (request !== alertsRequest) return;
        alertsError = error.message;
    }
    $$('[data-badge]').forEach(slot => { slot.innerHTML = navBadge(slot.dataset.badge); });
    const box = $('#dashReminders');
    if (box) {
        box.innerHTML = remindersCard(S.me.role);
        bindActions();
    }
}

function navBadge(k){const r=S.me.role,c=ALERTS?.counts||{};let n=0;
  if(k==='followup')n=r==='sales'?c.followup_due:c.followup_late;
  if(k==='bell')n=c.unread;
  if(k==='penjualan'&&r==='owner')n=c.orders_baru;
  if(k==='penjualan'&&r==='admin')n=c.orders_disetujui;
  if(k==='pelanggan'&&r==='owner')n=S.customers.filter(c=>c.status==='prospek').length;
  if(k==='verifikasi')n=c.payments_pending;
  if(k==='stok'&&['checker','gudang'].includes(r))n=S.grns.filter(g=>g.status==='menunggu_cek').length;
  if(k==='gudang'&&r==='gudang')n=S.sjs.filter(s=>s.status==='perlu_assign').length;
  if(k==='gudang'&&r==='checker')n=S.sjs.filter(s=>s.status==='siap_muat'&&s.checker===S.me.id&&!s.cek).length;
  if(k==='pengantaran'&&r==='supir')n=S.sjs.filter(s=>s.supir===S.me.id&&s.status==='dikirim').length;
  if(k==='penawaran'&&r==='owner')n=S.quotes.filter(q=>q.hargaOk===false).length;
  if(k==='garansi'&&r==='admin')n=S.claims.filter(c=>c.status==='diajukan').length;
  return n?`<span class="ml-auto text-[10px] font-bold bg-red text-white rounded-full px-1.5 min-w-[18px] text-center">${n}</span>`:'';}
/* Sidebar bisa diciutkan jadi ikon saja; pilihan disimpan di browser ini. */
let navMini=false;try{navMini=localStorage.getItem('altech.navMini')==='1';}catch(e){}
function navToggle(){navMini=!navMini;try{localStorage.setItem('altech.navMini',navMini?'1':'0');}catch(e){}render();}
function navHTML(items,mobile){let last=null;const mini=navMini&&!mobile;return items.map(n=>{const head=n.g&&n.g!==last?(mini?'<div class="mx-4 my-2 border-t border-white/10"></div>':`<div class="px-5 pt-4 pb-1.5 u-label text-[10px] text-sky/60">${n.g}</div>`):'';last=n.g;
  const on=route===n.k;
  return head+`<button data-nav="${n.k}" ${mini?`title="${esc(n.t)}" aria-label="${esc(n.t)}"`:''} ${on?'aria-current="page"':''} class="relative w-full flex items-center ${mini?'justify-center px-0 py-2.5':'gap-3 px-5 '+(mobile?'py-3':'py-2.5')} text-[13.5px] leading-snug text-left transition ${on?'bg-white/10 text-white border-l-2 border-red':'text-white/70 hover:bg-white/5 hover:text-white border-l-2 border-transparent'}">${ico(n.k,mini?'w-5 h-5':'w-4 h-4')}${mini?'':`<span class="min-w-0 flex-1">${n.t}</span>`}<span data-badge="${n.k}" class="${mini?'absolute top-1 right-2':'shrink-0'}">${navBadge(n.k)}</span></button>`;}).join('');}
/* Menu bawah di ponsel: maksimal 4 menu utama + tombol Menu untuk sisanya. */
const BOTTOM_PRIORITY=['dash','followup','penjualan','kunjungan','pelanggan','pengantaran','gudang','stok','suratjalan','piutang','verifikasi','katalog','garansi'];
function bottomItems(items){const keys=items.map(n=>n.k);const pick=BOTTOM_PRIORITY.filter(k=>keys.includes(k));const all=items.length<=5?keys:pick.slice(0,4);return all.map(k=>items.find(n=>n.k===k));}
function bottomNav(items){const main=bottomItems(items);const more=items.length>main.length;
  const btn=(attr,k,label,on)=>`<button ${attr} class="relative flex-1 min-w-0 flex flex-col items-center justify-center gap-1 pt-2 pb-1.5 min-h-[56px] text-[11px] leading-tight ${on?'text-red font-semibold':'text-slate'}">${ico(k,'w-[22px] h-[22px]')}<span class="truncate max-w-full px-1">${label}</span>${k==='more'?'':`<span data-badge="${k}" class="absolute top-1 left-1/2 ml-2">${navBadge(k)}</span>`}</button>`;
  return `<nav aria-label="Menu utama" class="md:hidden fixed bottom-0 inset-x-0 z-30 bg-paper/95 backdrop-blur border-t border-line flex pb-[env(safe-area-inset-bottom)]">${main.map(n=>btn(`data-nav="${n.k}" ${route===n.k?'aria-current="page"':''}`,n.k,esc(SHORT[n.k]||n.t),route===n.k)).join('')}${more?btn('data-call="drawerOpen"','more','Menu',!main.some(n=>n.k===route)):''}</nav>`;}
const SHORT={dash:'Beranda',followup:'Follow-up',pelanggan:'Pelanggan',kunjungan:'Kunjungan',penawaran:'Penawaran',penjualan:'Order',promo:'Promo',katalog:'Katalog',stok:'Stok',garansi:'Garansi',suratjalan:'Surat Jalan',gudang:'Trip',pengantaran:'Antar',piutang:'Piutang',verifikasi:'Verifikasi',keuangan:'Keuangan',target:'Target',analisa:'Analisa',pengaturan:'Pengaturan'};
let navigationRequest = 0;

function navigateTo(button) {
    const destination = button.dataset.nav;
    const main = $('#main');
    const request = ++navigationRequest;
    moduleRequest++;
    main.setAttribute('aria-busy', 'true');
    main.innerHTML = loadingBox(`Memuat ${esc(button.textContent.trim())}...`);
    $('#drawer').classList.add('hidden');

    requestAnimationFrame(() => requestAnimationFrame(() => {
        if (request !== navigationRequest) return;
        route = destination;
        tab = '';
        sjPage = 1;
        resetRecords();
        try {
            render();
            window.scrollTo(0, 0);
            refreshAlerts().catch(logError);
        } catch (error) {
            const target = $('#main');
            target.removeAttribute('aria-busy');
            target.innerHTML = `<p role="alert" class="rounded-xl border border-line bg-paper p-4 text-sm text-bad">Menu gagal dimuat. Pilih menu untuk mencoba lagi.</p>`;
            console.error(error);
        }
    }));
}

function render(){
  if(!S.me){renderLogin();return;}
  const role=S.me.role,items=NAV.filter(n=>can(n.k));
  if(!items.find(n=>n.k===route))route=items[0].k;
  const mini=navMini;
  const NAV_SCROLLERS=['aside nav','#drawer [role="dialog"]'];
  const scrolls=NAV_SCROLLERS.map(q=>document.querySelector(q)?.scrollTop||0);
  $('#app').innerHTML=`<div class="flex min-h-screen">
    <aside class="hidden md:flex flex-col ${mini?'w-[4.5rem]':'w-64'} bg-deep grid-bg text-white shrink-0 sticky top-0 h-screen transition-[width] duration-200">
      <button data-home type="button" title="Kembali ke Dashboard" class="${mini?'px-3 justify-center':'px-4'} py-4 border-b border-white/10 flex items-center gap-2.5 text-left hover:bg-white/5">${LOGOIMG(mini?'h-9 p-1':'h-10 p-1')}${mini?'':'<div class="leading-tight min-w-0"><div class="font-display font-extrabold text-sm">ALTECH CRM</div><div class="text-[10.5px] text-sky/70 whitespace-nowrap">Hisense · Philips · Siemens</div></div>'}</button>
      <nav aria-label="Menu utama" class="flex-1 overflow-y-auto no-scrollbar py-1.5">${navHTML(items)}</nav>
      <button data-call="navToggle" type="button" aria-label="${mini?'Lebarkan menu':'Ciutkan menu'}" title="${mini?'Lebarkan menu':'Ciutkan menu'}" class="border-t border-white/10 ${mini?'justify-center':'px-5'} py-3 flex items-center gap-2 text-xs text-white/60 hover:text-white hover:bg-white/5"><svg class="w-4 h-4 shrink-0 transition-transform ${mini?'rotate-180':''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>${mini?'':'<span>Ciutkan menu</span>'}</button>
    </aside>
    <div class="flex-1 min-w-0 flex flex-col">
      <div class="sticky top-0 z-30"><div id="installBar"></div><header class="bg-paper/95 backdrop-blur border-b border-line px-4 sm:px-6 h-14 flex items-center justify-between gap-3 pt-[env(safe-area-inset-top)] box-content">
        <div class="flex items-center gap-3 min-w-0"><button data-home type="button" aria-label="Kembali ke Dashboard" class="md:hidden shrink-0">${LOGOIMG('h-8 p-1')}</button>
          <h1 class="font-display font-bold text-ink text-base sm:text-lg truncate">${items.find(n=>n.k===route).t}</h1></div>
        <div class="flex items-center gap-2 shrink-0">${bellButton()}<div class="text-right hidden sm:block leading-tight"><div class="font-semibold text-ink text-sm">${esc(S.me.nama)}</div><div class="text-[11px] text-slate">${ROLES[role].t}</div></div>
          <button data-call="accountOpen" aria-label="Akun ${esc(S.me.nama)}" class="w-9 h-9 rounded-full ${ROLES[role].c} text-white grid place-items-center font-display font-bold text-sm" title="${esc(S.me.nama)} · ${ROLES[role].t}">${esc(S.me.nama[0])}</button>
          <button data-call="pwSelf" class="hidden sm:block text-xs text-slate hover:text-ink border border-line rounded-lg px-3 py-2">Ganti password</button>
          <button data-call="logout" class="hidden sm:block text-xs text-slate hover:text-bad border border-line rounded-lg px-3 py-2">Keluar</button></div>
      </header></div>
      <main id="main" class="px-4 pt-4 pb-28 sm:px-6 sm:pt-6 md:pb-8 flex-1 max-w-[1400px] w-full"></main>
    </div></div>
  ${bottomNav(items)}
  <div id="drawer" class="md:hidden fixed inset-0 z-40 hidden"><div class="absolute inset-0 bg-black/40" data-call="drawerClose"></div>
    <div role="dialog" aria-label="Semua menu" class="absolute inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl bg-deep text-white overflow-y-auto no-scrollbar pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
      <div class="sticky top-0 bg-deep flex items-center justify-between px-5 pt-3 pb-2 border-b border-white/10 gap-3"><span class="font-display font-bold">Semua menu</span><button data-call="drawerClose" aria-label="Tutup" class="w-11 h-11 -mr-3 grid place-items-center text-white/70 text-xl">✕</button></div>
      ${navHTML(items,true)}</div></div>`;
  NAV_SCROLLERS.forEach((q,i)=>{const el=document.querySelector(q);if(el)el.scrollTop=scrolls[i];});
  $$('[data-nav]').forEach(button=>button.onclick=()=>navigateTo(button));
  $$('[data-home]').forEach(b=>b.onclick=()=>navigateTo({dataset:{nav:'dash'},textContent:'Dashboard'}));
  installDraw();
  renderModule();
}
const EYE_SVG=d=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const EYE_ON=EYE_SVG('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>');
const EYE_OFF=EYE_SVG('<path d="M3 3l18 18"/><path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.9 0 3.6-.6 5-1.4"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>');
function renderLogin(){
  $('#app').innerHTML=`<div id="installBar"></div><div class="min-h-screen grid lg:grid-cols-2">
    <div class="hidden lg:flex flex-col justify-between bg-deep grid-bg text-white p-12 relative overflow-hidden gap-3">
      <div class="absolute -right-24 top-1/3 w-[28rem] h-[28rem] rounded-full bg-blue/25 blur-3xl"></div>
      ${LOGOIMG('h-24 p-3')}
      <div class="relative"><div class="inline-flex items-center gap-2 border border-white/20 rounded-full px-3 py-1 mb-5"><span class="w-1.5 h-1.5 rounded-full bg-red"></span><span class="u-label text-[11px] text-white/80">Dealer resmi · Cabang Batam</span></div>
        <h1 class="font-display font-extrabold text-5xl leading-[1.05] mb-5">Satu sistem,<br><span class="text-sky">dari penawaran</span><br>sampai lunas.</h1>
        <p class="text-white/70 max-w-md">Penawaran proyek · Sales order · Stok & serial number · Surat jalan · Trip · Pengantaran · Invoice & PPN · Piutang · Garansi · Analisa.</p>
        <div class="flex gap-6 mt-8">${['Hisense','Philips','Siemens'].map(b=>`<div><div class="u-label text-[10px] text-white/40 mb-1.5">Authorized</div><img src="${BLOGO[b]}" alt="${b}" class="h-12 rounded-lg bg-white ${b==='Philips'?'px-3 py-3':''}"></div>`).join('')}</div></div>
      <p class="relative text-xs text-white/40">PT Altech Kreasindo, Batam</p></div>
    <div class="flex items-center justify-center p-6 bg-cream"><div class="w-full max-w-sm">
      <div class="lg:hidden mb-6">${LOGOIMG('h-16 p-1.5 border border-line')}</div>
      <h2 class="font-display font-extrabold text-2xl text-ink mb-1">Masuk</h2>
      <p class="text-slate text-sm mb-5">Login sesuai peran Anda.</p>
      <form id="login-form">
      <label class="block mb-3"><span class="text-xs font-semibold text-slate block mb-1">Username</span><input id="lg-user" class="w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm" name="username" autocomplete="username" required></label>
      <div class="mb-4"><label for="lg-pass" class="text-xs font-semibold text-slate block mb-1">Password</label><div class="relative"><input id="lg-pass" name="password" type="password" required autocomplete="current-password" class="w-full rounded-lg border border-line bg-paper pl-3 pr-11 py-2.5 text-sm"><button type="button" id="lg-eye" aria-label="Tampilkan password" aria-pressed="false" aria-controls="lg-pass" class="absolute inset-y-0 right-0 w-11 flex items-center justify-center text-slate hover:text-ink rounded-r-lg">${EYE_ON}</button></div></div>
      <button type="submit" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg hover:bg-blue2">Masuk</button>
      <div id="lg-err" role="alert" class="text-xs text-bad mt-2 h-4"></div>
      </form>
    </div></div></div>`;
  installDraw();
  $('#login-form').onsubmit=e=>{e.preventDefault();doLogin().catch(logError);};
  $('#lg-eye').onclick=()=>{
    const input=$('#lg-pass'),eye=$('#lg-eye'),show=input.type==='password';
    input.type=show?'text':'password';
    eye.innerHTML=show?EYE_OFF:EYE_ON;
    eye.setAttribute('aria-pressed',String(show));
    eye.setAttribute('aria-label',show?'Sembunyikan password':'Tampilkan password');
    input.focus();
  };
}
/* ===== UI HELPERS ===== */
/* Tombol di HTML memanggil aksi lewat data-call, tanpa script inline, supaya CSP bisa melarang script inline. */
function saveLost(id){const q=quoteById(id);q.status='kalah';q.alasan=$('#l-alasan').value+($('#l-ket').value?' — '+$('#l-ket').value:'');reR(q.no+' ditandai kalah','warn');}
function saveClaimUpd(id){const k=S.claims.find(x=>x.id===id);k.status=$('#ku-st').value;k.hasil=$('#ku-h').value;reR('Klaim diperbarui');}
function csvCopy(){const box=$('#csv-out');box.select();navigator.clipboard.writeText(box.value).then(()=>toast('Disalin'),()=>toast('Salin manual dengan Ctrl+C','warn'));}
const CALLS={
  pwSelf:()=>pwForm(null),
  pwUser:el=>pwForm(el.dataset.arg),
  userAdd:()=>userForm(),
  userStatus:el=>userChange(el.dataset.arg,false),
  userDelete:el=>userChange(el.dataset.arg,true),
  close:()=>closeModal(),
  reloadPage:()=>location.reload(),
  accountOpen:()=>modal(esc(S.me.nama),`<p class="text-sm text-slate mb-4">${ROLES[S.me.role].t}</p><div class="grid gap-2"><button data-call="pwSelf" class="w-full border border-line font-semibold py-2.5 rounded-lg">Ganti password</button><button data-call="logout" class="w-full border border-line text-bad font-semibold py-2.5 rounded-lg">Keluar</button></div>`),
  pick:el=>document.getElementById(el.dataset.arg).click(),
  ffSave:()=>window.__ffcb&&window.__ffcb(),
  act:el=>handleAct(el.dataset.arg),
  omzetRange:el=>omzetRange(el.dataset.arg),
  aksesSave:el=>aksesSave(el),
  closeAct:el=>{closeModal();handleAct(el.dataset.arg);},
  fifo:el=>fifoSN(el),
  edSet:el=>edSet(+el.dataset.i,el.dataset.k,el.value),
  edAdd:()=>{ED.items.push({pid:'',q:1,d:0,h:0,list:0});edRender();},
  edDel:el=>{ED.items.splice(+el.dataset.i,1);edRender();},
  grAdd:()=>{GR.push({pid:'',q:1,sn:''});grRender();},
  grDel:el=>{GR.splice(+el.dataset.i,1);grRender();},
  grPid:el=>{GR[+el.dataset.i].pid=el.value;grRender();},
  grQ:el=>{GR[+el.dataset.i].q=+el.value;},
  grSn:el=>{GR[+el.dataset.i].sn=el.value;},
  drawerClose:()=>$('#drawer').classList.add('hidden'),
  drawerOpen:()=>$('#drawer').classList.remove('hidden'),
  navToggle:()=>navToggle(),
  csvCopy:()=>csvCopy(),
  lostSave:el=>saveLost(el.dataset.arg),
  claimSave:el=>saveClaimUpd(el.dataset.arg),
  visitEnd:el=>{closeModal();visitEnd(el.dataset.arg);},
  quoteFor:el=>{closeModal();quoteForm(null,el.dataset.arg);},
  visitOrder:el=>{closeModal();orderForm(el.dataset.arg);window.__visitOrder=el.dataset.visit;},
};
/* Fungsi simpan/aksi yang cukup menerima satu argumen dari data-arg. */
['bellOpen', 'fuCheck', 'fuNoTier', 'fuSave', 'fuTier', 'fuTierSave', 'fuVisit', 'installApp', 'pialaSave', 'doGrn', 'doImport', 'doOpname', 'doPlanCancel', 'doSerah', 'logout', 'refreshAlerts', 'regFromVisit', 'saveClaim', 'saveCust', 'saveGrn', 'saveKat', 'saveMuatCek', 'saveOrder', 'savePay', 'savePlan', 'saveProd', 'savePromo', 'saveQuote', 'saveSjEdit', 'saveTarget', 'saveTrip', 'saveVeh', 'saveVisitEnd', 'saveVisitStart', 'tryPrint'].forEach(name=>{CALLS[name]=el=>window[name](el.dataset.arg??'');});
['click','input','change'].forEach(type=>document.addEventListener(type,event=>{
  const el=event.target.closest('[data-call]');
  if(!el||(el.dataset.on||'click')!==type)return;
  const fn=CALLS[el.dataset.call];
  if(fn)fn(el,event);
}));
function modal(title,bodyHTML,opts={}){document.body.classList.add('overflow-hidden');$('#modalRoot').innerHTML=`<div class="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"><div class="absolute inset-0 bg-deep/60" data-call="close"></div><div role="dialog" aria-modal="true" aria-labelledby="crm-dialog-title" class="relative bg-paper rounded-t-2xl sm:rounded-2xl shadow-2xl w-full ${opts.xl?'max-w-5xl':opts.wide?'max-w-3xl':'max-w-lg'} max-h-[92dvh] sm:max-h-full min-h-0 flex flex-col overflow-hidden fade pb-[env(safe-area-inset-bottom)]"><div class="flex items-center justify-between gap-3 px-5 py-3 border-b border-line shrink-0 bg-paper rounded-t-2xl z-10"><h3 id="crm-dialog-title" class="font-display font-bold text-ink min-w-0">${title}</h3><button aria-label="Tutup dialog" data-call="close" class="w-10 h-10 -mr-2 shrink-0 grid place-items-center rounded-lg hover:bg-cream text-slate">✕</button></div><div class="min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5">${bodyHTML}</div></div></div>`;}
function closeModal(){$('#modalRoot').innerHTML='';document.body.classList.remove('overflow-hidden');}
function ask(msg,fn){modal('Konfirmasi',`<p class="text-sm mb-5">${esc(msg)}</p><div class="flex gap-2"><button data-call="close" class="flex-1 border border-line rounded-lg py-2.5 font-semibold">Batal</button><button id="ask-ok" class="flex-1 bg-bad text-white rounded-lg py-2.5 font-semibold">Ya, lanjutkan</button></div>`);$('#ask-ok').onclick=()=>{closeModal();fn();};}
const fld=(l,i)=>`<label class="block mb-3"><span class="text-xs font-semibold text-slate block mb-1">${l}</span>${i}</label>`;
const inp=(id,a='')=>`<input id="${id}" ${a} class="w-full rounded-lg border border-line bg-cream px-3 py-2 text-sm">`;
const txa=(id,v='',a='')=>`<textarea id="${id}" ${a} class="w-full rounded-lg border border-line bg-cream px-3 py-2 text-sm font-mono">${esc(v)}</textarea>`;
const sel=(id,o,v,a='')=>`<select id="${id}" ${a} class="w-full rounded-lg border border-line bg-cream px-3 py-2 text-sm">${o.map(x=>`<option value="${esc(x[0])}" ${String(x[0])===String(v)?'selected':''}>${esc(x[1])}</option>`).join('')}</select>`;
const uploadBox=(id,label,cur)=>`<div class="mb-3"><span class="text-xs font-semibold text-slate block mb-1">${label}</span><input id="${id}" type="file" accept="image/*" class="hidden"><button type="button" data-call="pick" data-arg="${id}" class="w-full border-2 border-dashed border-line rounded-lg py-3 text-sm text-slate hover:border-blue">📷 Pilih / ambil foto</button><div id="${id}-n" class="text-xs text-ok mt-1">${cur?'✓ '+esc(cur):''}</div></div>`;
const card=(i,c='')=>`<div class="bg-paper border border-line rounded-xl ${c}">${i}</div>`;
const stat=(l,v,s,t='ink')=>`<div class="bg-paper border border-line rounded-xl p-4 min-w-0"><div class="text-xs text-slate">${l}</div><div class="font-display font-extrabold text-base min-[400px]:text-lg sm:text-xl 2xl:text-2xl leading-tight text-${t} mt-1 tabular break-words">${v}</div>${s?`<div class="text-xs text-slate mt-1">${s}</div>`:''}</div>`;
const sTitle=(t,r='')=>`<div class="flex items-center justify-between mb-3 gap-3 flex-wrap"><h2 class="font-display font-bold text-ink">${t}</h2><div class="flex gap-2 flex-wrap">${r}</div></div>`;
const btn=(t,a,c='bg-navy text-white hover:bg-navy2')=>`<button data-act="${a}" class="${c} text-sm font-semibold px-3.5 py-2 rounded-lg transition">${t}</button>`;
const BP='bg-blue text-white hover:bg-blue2',BO='bg-paper border border-line text-ink hover:bg-cream';
const sbtn=(t,a,c='border border-line text-ink hover:bg-cream')=>`<button data-act="${a}" class="text-xs font-semibold ${c} rounded-md px-2.5 py-1 whitespace-nowrap">${t}</button>`;
const tabs=(opts,cur)=>`<div class="flex gap-1 bg-paper border border-line rounded-lg p-1 mb-4 w-fit max-w-full overflow-x-auto">${opts.map(o=>`<button data-tab="${o[0]}" class="px-3.5 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap ${cur===o[0]?'bg-navy text-white':'text-slate hover:text-ink'}">${o[1]}</button>`).join('')}</div>`;
const panel=(t,inner,r='')=>card(`<div class="p-5"><div class="flex justify-between items-center mb-4 gap-2"><h3 class="font-display font-bold text-ink">${t}</h3>${r}</div>${inner}</div>`);
const TH=c=>`<thead><tr class="text-left text-[11px] uppercase tracking-wide text-slate border-b border-line bg-cream/60">${c.map(x=>{const r=x.startsWith('>');return `<th class="px-4 py-2.5 font-semibold ${r?'text-right':''}">${r?x.slice(1):x}</th>`;}).join('')}</tr></thead>`;
const table=(cols,rows,empty='Belum ada data.')=>card(`<div class="overflow-x-auto"><table data-paginate class="rtable w-full text-sm">${TH(cols)}<tbody>${rows||`<tr><td colspan="${cols.length}" class="px-4 py-8 text-center text-slate">${empty}</td></tr>`}</tbody></table></div>`,'overflow-hidden');
const td=(x,c='')=>`<td class="px-4 py-2.5 ${c}">${x}</td>`;
const empty=t=>`<div class="text-sm text-slate p-6 text-center bg-paper border border-dashed border-line rounded-xl">${t}</div>`;

/* ===== ROUTER ===== */
const loadingBox=t=>`<div role="status" class="flex items-center gap-3 rounded-xl border border-line bg-paper p-4 text-sm text-slate"><span aria-hidden="true" class="h-4 w-4 rounded-full border-2 border-line border-t-blue motion-safe:animate-spin"></span>${t}</div>`;
function showRetry(box,error,retry){box.innerHTML=`<div role="alert" class="rounded-xl border border-line bg-paper p-4 text-sm text-bad">${esc(error.message)} <button type="button" class="ml-2 font-semibold text-blue">Coba lagi</button></div>`;box.querySelector('button').onclick=retry;}
/* Order, invoice, dan pembayaran yang harus tersedia sebelum menu digambar. */
function routeNeeds(){const role=S.me.role;const running=()=>S.sjs.filter(s=>s.status!=='selesai').map(s=>s.order);
  switch(route){
    case 'dash':return ['gudang','checker','supir'].includes(role)?{active:true,orders:running()}:null;
    case 'pelanggan':case 'katalog':case 'stok':return {active:true};
    case 'gudang':return {active:true,orders:running()};
    case 'suratjalan':return {orders:sjPageItems().map(s=>s.order)};
    case 'pengantaran':return {orders:deliveryTrips(role).flatMap(([,group])=>group.map(s=>s.order))};
    case 'kunjungan':return visitNeeds();
  }
  return null;}
let moduleRequest=0;
function renderModule(){const request=++moduleRequest,needs=routeNeeds();
  if(!recordsReady(needs)){const main=$('#main');main.innerHTML=loadingBox('Memuat data...');
    ensureRecords(needs).then(()=>{if(request===moduleRequest&&main.isConnected)renderModule();},error=>{if(request===moduleRequest&&main.isConnected)showRetry(main,error,renderModule);});
    return;}
  const fn={dash:mDash,followup:mFollowup,pelanggan:mPelanggan,kunjungan:mKunjungan,penawaran:mPenawaran,penjualan:mPenjualan,katalog:mKatalog,stok:mStok,promo:mPromo,garansi:mGaransi,suratjalan:mSuratJalan,gudang:mGudang,pengantaran:mPengantaran,piutang:mPiutang,verifikasi:mVerifikasi,keuangan:mKeuangan,target:mTarget,analisa:mAnalisa,pengaturan:mPengaturan}[route];
  $('#main').innerHTML=`<div class="fade">${fn?fn(S.me.role):''}</div>`;bindActions();if(window.__after){const f=window.__after;window.__after=null;f();}}

/* ===== DASHBOARD ===== */
const ymNow=()=>today().slice(0,7);
const pipeVal=f=>S.quotes.filter(q=>['draft','terkirim','nego'].includes(q.status)&&(!f||f(q))).reduce((s,q)=>s+oSub(q),0);
function mDash(role){
  const office=['owner','admin','sales'].includes(role);
  let cards='';
  if(office)cards=Array(4).fill(stat('Memuat...','—','')).join('');
  else if(role==='gudang')cards=[stat('SJ perlu assign',S.sjs.filter(s=>s.status==='perlu_assign').length,'','warn'),stat('Siap dimuat',S.sjs.filter(s=>s.status==='siap_muat').length,'','blue'),stat('Barang masuk menunggu cek',S.grns.filter(g=>g.status==='menunggu_cek').length,'','warn'),stat('SKU di bawah minimum',lowStock().length,'perlu PO ke principal','bad')].join('');
  else if(role==='checker')cards=[stat('Cek muatan',S.sjs.filter(s=>s.status==='siap_muat'&&s.checker===S.me.id&&!s.cek).length,'menunggu Anda','warn'),stat('Cek barang masuk',S.grns.filter(g=>g.status==='menunggu_cek').length,'dari principal','warn'),stat('Muatan dicek (total)',S.sjs.filter(s=>s.cek&&s.checker===S.me.id).length,'','ok'),stat('Unit ber-SN di gudang',S.units.filter(u=>u.status==='gudang').length,'AC & MCCB','ink')].join('');
  else if(role==='supir')cards=[stat('Pengantaran aktif',S.sjs.filter(s=>s.supir===S.me.id&&['siap_muat','dikirim'].includes(s.status)).length,''),stat('Selesai (total)',S.sjs.filter(s=>s.supir===S.me.id&&s.status==='selesai').length,'','ok')].join('');
  const quick=office?`<div class="flex flex-wrap gap-2 mb-5">${btn('+ Sales Order','penjualan-new',BP)}${btn('+ Penawaran Proyek','quote-new','bg-navy text-white hover:bg-navy2')}${btn('+ Pelanggan','cust-new',BO)}${role==='sales'?btn('📍 Check-in Kunjungan','visit-new',BO):''}</div>`:role==='gudang'?`<div class="flex flex-wrap gap-2 mb-5">${btn('+ Barang Masuk (GRN)','grn-new',BP)}${btn('🚚 Buat Trip','trip-new','bg-navy text-white')}</div>`:'';
  const brandMix=['owner','admin'].includes(role)?`<div id="dashBrand" class="mt-4"></div>`:'';
  const left=['supir','checker'].includes(role)?deliveryQuick(role):role==='gudang'?gudangQuick():`<div id="dashOrders">${orderSummaryTable(null)}</div>`;
  if(office)window.__after=()=>{loadDashboard(role);loadOmzetChart().catch(logError);};
  return `${quick}<div id="dashCards" class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">${cards}</div>${office?omzetPanel():''}
    <div class="grid lg:grid-cols-3 gap-4"><div class="lg:col-span-2 min-w-0">${sTitle('Siklus operasional')}${cycleStrip()}${left}${brandMix}</div>
    <div>${sTitle('Reminder & tindakan')}<div id="dashReminders">${remindersCard(role)}</div></div></div>`;
}
/* ===== Grafik omzet Dashboard: Terkini (30 hari), Bulan (12 bulan), Tahun (5 tahun) ===== */
let OMZET={range:'terkini',data:null,req:0};
const OMZET_RANGES=[['terkini','Terkini','30 hari terakhir'],['bulan','Bulan','12 bulan terakhir'],['tahun','Tahun','5 tahun terakhir']];
const BULAN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
function omzetLabel(key,long){if(OMZET.range==='tahun')return key;if(OMZET.range==='bulan'){const [y,m]=key.split('-');return BULAN[+m-1]+(long||m==='01'?' '+y:'');}const [y,m,d]=key.split('-');return long?`${+d} ${BULAN[+m-1]} ${y}`:String(+d);}
function omzetPanel(){const cur=OMZET_RANGES.find(r=>r[0]===OMZET.range);
  return `<section aria-labelledby="omzetTitle" class="bg-paper border border-line rounded-xl p-4 sm:p-5 mb-6">
    <div class="flex flex-wrap items-start justify-between gap-3 mb-3"><div class="min-w-0"><h2 id="omzetTitle" class="font-display font-bold text-ink">Omzet (DPP) · <span id="omzetSub" class="text-slate font-semibold">${cur[2]}</span></h2><div id="omzetTotal" class="text-sm text-slate mt-0.5">&nbsp;</div></div>
    <div role="tablist" aria-label="Periode grafik" class="flex gap-1 bg-cream border border-line rounded-lg p-1">${OMZET_RANGES.map(([k,t])=>`<button role="tab" aria-selected="${k===OMZET.range}" data-call="omzetRange" data-arg="${k}" class="px-3.5 py-1.5 min-h-[36px] rounded-md text-sm font-semibold ${k===OMZET.range?'bg-navy text-white':'text-slate hover:text-ink'}">${t}</button>`).join('')}</div></div>
    <div id="omzetChart" class="relative min-h-[240px]">${loadingBox('Memuat grafik...')}</div>
    <details class="mt-2 text-sm"><summary class="cursor-pointer text-slate hover:text-ink w-fit">Lihat sebagai tabel</summary><div id="omzetTable" class="mt-2"></div></details></section>`;}
function omzetRange(k){if(!OMZET_RANGES.some(r=>r[0]===k)||k===OMZET.range)return;OMZET.range=k;OMZET.data=null;
  $$('[data-call="omzetRange"]').forEach(b=>{const on=b.dataset.arg===k;b.setAttribute('aria-selected',on);b.className=`px-3.5 py-1.5 min-h-[36px] rounded-md text-sm font-semibold ${on?'bg-navy text-white':'text-slate hover:text-ink'}`;});
  const sub=$('#omzetSub');if(sub)sub.textContent=OMZET_RANGES.find(r=>r[0]===k)[2];loadOmzetChart().catch(logError);}
async function loadOmzetChart(){const box=$('#omzetChart');if(!box)return;const req=++OMZET.req;box.innerHTML=loadingBox('Memuat grafik...');
  try{const data=await demoRequest('/demo/reports/omzet?range='+OMZET.range);if(req!==OMZET.req||!box.isConnected)return;OMZET.data=data.points;drawOmzet();}
  catch(error){if(req===OMZET.req&&box.isConnected)showRetry(box,error,loadOmzetChart);}}
function niceStep(v){const p=Math.pow(10,Math.floor(Math.log10(v)));return [1,2,2.5,5,10].map(m=>m*p).find(x=>x>=v);}
function drawOmzet(){const box=$('#omzetChart'),pts=OMZET.data;if(!box||!pts)return;
  const total=pts.reduce((a,p)=>a+p.total,0);$('#omzetTotal').textContent='Total periode: '+rp(total);
  $('#omzetTable').innerHTML=`<div class="overflow-x-auto max-h-72 overflow-y-auto border border-line rounded-lg"><table class="w-full text-sm"><thead><tr class="text-xs text-slate border-b border-line bg-cream/60"><th class="text-left px-3 py-2">Periode</th><th class="text-right px-3 py-2">Omzet (DPP)</th></tr></thead><tbody>${pts.map(p=>`<tr class="border-b border-line last:border-0"><td class="px-3 py-1.5">${omzetLabel(p.key,true)}</td><td class="px-3 py-1.5 text-right tabular">${rp(p.total)}</td></tr>`).join('')}</tbody></table></div>`;
  const W=Math.max(280,box.clientWidth),H=240,max=Math.max(...pts.map(p=>p.total));
  const step=max>0?niceStep(max/4):1,top=step*Math.max(1,Math.ceil(max/step)),ticks=[...Array(Math.round(top/step)+1)].map((_,i)=>i*step);
  const font='font-family="Inter, system-ui, sans-serif"';
  const L=Math.min(W*0.42,10+6.4*Math.max(...ticks.map(t=>rp(t).length))),R=8,T=12,B=28,pw=W-L-R,ph=H-T-B,n=pts.length,slot=pw/n,bw=Math.max(3,Math.min(48,slot-Math.max(2,slot*.28)));
  const y=v=>T+ph-(v/top)*ph,every=Math.max(1,Math.ceil(n*(OMZET.range==='terkini'?30:46)/pw));
  const grid=ticks.map(t=>`<line x1="${L}" x2="${W-R}" y1="${y(t)}" y2="${y(t)}" stroke="${t?'#E6E6EA':'#C9CBD1'}" stroke-width="1"/><text x="${L-8}" y="${y(t)+4}" text-anchor="end" font-size="11" fill="#62656E" ${font}>${rp(t)}</text>`).join('');
  const bars=pts.map((p,i)=>{const x=L+i*slot+(slot-bw)/2,h=Math.max(0,y(0)-y(p.total)),r=Math.min(4,bw/2,h);
    const path=h>0?`<path data-bar="${i}" d="M${x},${y(0)} V${y(0)-h+r} Q${x},${y(0)-h} ${x+r},${y(0)-h} H${x+bw-r} Q${x+bw},${y(0)-h} ${x+bw},${y(0)-h+r} V${y(0)} Z" fill="#D92E35"/>`:'';
    const lab=(n-1-i)%every===0?`<text x="${L+i*slot+slot/2}" y="${H-8}" text-anchor="middle" font-size="11" fill="#62656E" ${font}>${omzetLabel(p.key)}</text>`:'';
    return path+lab;}).join('');
  box.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik omzet ${esc(OMZET_RANGES.find(r=>r[0]===OMZET.range)[2])}, total ${rp(total)}" class="block select-none touch-pan-y">${grid}${bars}<line id="omzetCross" x1="0" x2="0" y1="${T}" y2="${y(0)}" stroke="#16181D" stroke-opacity=".25" stroke-dasharray="3 3" visibility="hidden"/><rect id="omzetHit" x="${L}" y="${T}" width="${pw}" height="${ph+B}" fill="transparent"/></svg>
    <div id="omzetTip" role="status" class="pointer-events-none absolute z-10 hidden rounded-lg bg-ink text-white text-xs px-3 py-2 shadow-lg whitespace-nowrap"></div>`;
  const hit=$('#omzetHit'),tip=$('#omzetTip'),cross=$('#omzetCross');
  const show=e=>{const rect=box.getBoundingClientRect();const i=Math.min(n-1,Math.max(0,Math.floor((e.clientX-rect.left-L)/slot)));const p=pts[i],cx=L+i*slot+slot/2;
    $$('#omzetChart [data-bar]').forEach(b=>b.setAttribute('fill',+b.dataset.bar===i?'#A51F25':'#D92E35'));
    cross.setAttribute('x1',cx);cross.setAttribute('x2',cx);cross.setAttribute('visibility','visible');
    tip.innerHTML=`<div class="text-white/70">${omzetLabel(p.key,true)}</div><div class="font-semibold tabular text-sm">${rp(p.total)}</div>`;tip.classList.remove('hidden');
    const tw=tip.offsetWidth;tip.style.left=Math.min(W-tw,Math.max(0,cx-tw/2))+'px';tip.style.top=Math.max(0,y(p.total)-tip.offsetHeight-10)+'px';};
  const hide=()=>{tip.classList.add('hidden');cross.setAttribute('visibility','hidden');$$('#omzetChart [data-bar]').forEach(b=>b.setAttribute('fill','#D92E35'));};
  hit.addEventListener('pointermove',show);hit.addEventListener('pointerdown',show);hit.addEventListener('pointerleave',hide);}
let omzetResize=0;window.addEventListener('resize',()=>{clearTimeout(omzetResize);omzetResize=setTimeout(drawOmzet,150);});
function remindersCard(role){
  const note=t=>card(`<div class="p-5 text-sm text-slate text-center">${t}</div>`);
  if(!ALERTS)return note(alertsError?`${esc(alertsError)} <button type="button" data-call="refreshAlerts" class="font-semibold text-blue">Coba lagi</button>`:'Memuat reminder...');
  const rem=reminders(role);
  if(!rem.length)return note('Tidak ada reminder. 👍');
  return card(rem.map(r=>`<div class="flex gap-3 p-3 border-b border-line last:border-0"><div class="w-2 h-2 rounded-full mt-1.5 shrink-0 bg-${r.tone}"></div><div class="text-sm min-w-0"><div class="text-ink font-medium">${esc(r.t)}</div><div class="text-xs text-slate">${esc(r.s)}</div>${r.act?`<button data-act="${r.act}" class="text-xs text-blue font-semibold mt-1">${r.actTxt} →</button>`:''}</div></div>`).join(''),'overflow-hidden');
}
/* Angka order, invoice, dan pembayaran datang dari server; penawaran, target, dan klaim masih dari data modul. */
function dashboardCards(role,d){
  if(role==='owner'){const q=S.quotes.filter(q=>['draft','terkirim','nego'].includes(q.status));
    return [stat('Omzet bulan ini (DPP)',rp(d.omzet_month),'order terkirim/selesai'),stat('Total piutang',rp(d.piutang.sum),`${d.piutang.over_count} invoice lewat JTO`,'bad'),stat('Pipeline penawaran',rp(pipeVal()),q.length+' penawaran aktif','blue'),stat('Perlu approval',d.orders_baru+d.prospek+S.quotes.filter(q=>q.hargaOk===false).length,'order · pelanggan · harga','warn')].join('');}
  if(role==='sales'){const t=S.targets.find(x=>x.sales===S.me.id)||{omzet:1,tagihan:1};const p=d.omzet_month/(t.omzet||1);
    return [stat('Omzet saya',rp(d.omzet_month),'target '+rp(t.omzet)),stat('Capaian target',Math.round(p*100)+'%','',(p>=.8?'ok':'warn')),stat('Pipeline penawaran saya',rp(pipeVal(q=>q.sales===S.me.id)),'','blue'),stat('Piutang pelanggan saya',rp(d.piutang.sum),'wajib ditagih','bad')].join('');}
  return [stat('Order perlu SJ',d.orders_disetujui,'sudah disetujui','blue'),stat('Bayar menunggu verifikasi',d.payments_pending,'','warn'),stat('Total piutang',rp(d.piutang.sum),d.piutang.over_count+' lewat JTO','bad'),stat('Klaim garansi aktif',S.claims.filter(c=>['diajukan','dikirim_principal'].includes(c.status)).length,'','ink')].join('');
}
function orderSummaryTable(list){
  const rows=(list||[]).map(o=>`<tr class="border-b border-line last:border-0 hover:bg-cream cursor-pointer" data-act="order-view:${esc(o.id)}">${td(`<span class="font-mono text-xs">${esc(o.no)}</span>`)}${td(`<div class="font-medium">${esc(o.cust_nama||'-')}</div>${o.proyek?`<div class="text-[11px] text-slate">${esc(o.proyek)}</div>`:''}`)}${td(esc(uName(o.sales)),'text-slate')}${td(rp(o.total),'text-right tabular')}${td(badge(o.status))}</tr>`).join('');
  return table(['No','Pelanggan','Sales','>Nilai','Status'],rows,list?'Belum ada order.':'Memuat data...');
}
let summaryRequest = 0;

async function loadSummary(url, box, render) {
    if (!box) return;
    const request = ++summaryRequest;

    try {
        await saves;
        if (request !== summaryRequest || !box.isConnected) return;
        const data = await demoRequest(url);
        if (request !== summaryRequest || !box.isConnected) return;
        render(data);
        bindActions();
    } catch (error) {
        if (request !== summaryRequest || !box.isConnected) return;
        box.innerHTML = `<div role="alert" class="col-span-full rounded-xl border border-line bg-paper p-4 text-sm text-bad">${esc(error.message)} <button type="button" class="ml-2 font-semibold text-blue">Coba lagi</button></div>`;
        box.querySelector('button').onclick = () => loadSummary(url, box, render);
    }
}

function loadDashboard(role) {
    const cards = $('#dashCards');
    loadSummary('/demo/dashboard', cards, data => {
        cards.innerHTML = dashboardCards(role, data);
        $('#dashOrders').innerHTML = orderSummaryTable(data.recent_orders);
        const brand = $('#dashBrand');
        if (brand) brand.innerHTML = panel('Komposisi omzet per brand · ' + mthID(), donut(data.brands.map(b => ({l: b.brand, c: bcol(b.brand), v: b.total}))));
    }).catch(logError);
}
function reminders(role){const out=[],A=ALERTS||{invoices:[],orders:[],payments:[]};
  A.invoices.forEach(i=>{const d=daysTo(i.jto);if(d<0)out.push({t:`Lewat JTO: ${i.cust_nama}`,s:`${rp(i.sisa)} · telat ${-d} hari`+(i.giro?` · giro cair ${dShort(i.giro)}`:''),tone:'bad',act:'go:piutang',actTxt:'Tagih'});else if(d<=3)out.push({t:`JTO mendekat: ${i.cust_nama}`,s:`${rp(i.sisa)} · ${d} hari lagi`,tone:'warn',act:'go:piutang',actTxt:'Ingatkan'});});
  if(role==='owner'){A.orders.forEach(o=>out.unshift({t:`Approval order: ${o.cust_nama}`,s:`${o.no} · ${rp(o.total)} · ${(o.approval||[]).join('; ')}`,tone:'warn',act:'order-view:'+o.id,actTxt:'Review'}));S.quotes.filter(q=>q.hargaOk===false).forEach(q=>out.unshift({t:`Approval harga penawaran ${q.no}`,s:`${cust(q.cust).nama} · ${q.proyek||''}`,tone:'warn',act:'quote-view:'+q.id,actTxt:'Review'}));S.customers.filter(c=>c.status==='prospek').forEach(c=>out.push({t:`Pelanggan baru menunggu: ${c.nama}`,s:`${c.tipe} · PIC ${uName(c.pic)}`,tone:'info',act:'cust-view:'+c.id,actTxt:'Lihat'}));}
  if(role==='admin')A.orders.forEach(o=>out.unshift({t:`Buat surat jalan: ${o.no}`,s:o.cust_nama,tone:'info',act:'order-view:'+o.id,actTxt:'Proses'}));
  if(role==='sales'){S.quotes.filter(q=>q.sales===S.me.id&&['terkirim','nego'].includes(q.status)&&daysTo(q.berlaku)<=5).forEach(q=>out.unshift({t:`Follow up ${q.no} — berlaku ${daysTo(q.berlaku)} hari lagi`,s:`${cust(q.cust).nama} · ${rp(oSub(q))}`,tone:'warn',act:'quote-view:'+q.id,actTxt:'Buka'}));S.customers.filter(c=>c.pic===S.me.id&&c.last&&daysTo(c.last)<-30&&c.status==='aktif').forEach(c=>out.push({t:`Follow up repeat: ${c.nama}`,s:`Order terakhir ${dID(c.last)}`,tone:'info',act:'cust-view:'+c.id,actTxt:'Hubungi'}));}
  if(['gudang','owner','admin'].includes(role)){const ls=lowStock();if(ls.length)out.push({t:`${ls.length} SKU di bawah stok minimum`,s:ls.slice(0,3).map(p=>p.sku).join(', ')+(ls.length>3?'…':''),tone:'bad',act:'go:stok',actTxt:'Cek stok'});}
  if(role==='gudang')S.sjs.filter(s=>s.status==='perlu_assign').forEach(s=>out.unshift({t:`Assign trip: ${s.no}`,s:cust(ordById(s.order).cust).nama+' · '+s.rute,tone:'warn',act:'go:gudang',actTxt:'Atur'}));
  if(['checker','gudang'].includes(role))S.grns.filter(g=>g.status==='menunggu_cek').forEach(g=>out.unshift({t:`Cek barang masuk ${g.no} (${g.brand})`,s:`${g.items.reduce((s,i)=>s+i.q,0)} item · ${g.ref}`,tone:'warn',act:'grn-check:'+g.id,actTxt:'Cek'}));
  if(role==='checker')S.sjs.filter(s=>s.status==='siap_muat'&&s.checker===S.me.id&&!s.cek).forEach(s=>out.unshift({t:`Cek muatan ${s.trip||s.no}`,s:cust(ordById(s.order).cust).nama,tone:'warn',act:'go:gudang',actTxt:'Cek'}));
  if(['owner','admin'].includes(role))A.payments.forEach(p=>out.push({t:`Verifikasi pembayaran: ${p.cust_nama}`,s:`${rp(p.jumlah)} · ${p.metode}`,tone:'warn',act:'go:verifikasi',actTxt:'Verifikasi'}));
  if(role==='admin')S.claims.filter(c=>c.status==='diajukan').forEach(c=>out.push({t:`Klaim garansi baru ${c.no}`,s:cust(c.cust).nama+' · '+prod(c.pid).nama,tone:'info',act:'go:garansi',actTxt:'Proses'}));
  if(role==='supir')S.sjs.filter(s=>s.supir===S.me.id&&s.status==='dikirim').forEach(s=>out.push({t:`Antar ke ${cust(ordById(s.order).cust).nama}`,s:ordById(s.order).alamat||'',tone:'info',act:'go:pengantaran',actTxt:'Buka'}));
  return out.slice(0,9);}
function cycleStrip(){const st=['Kunjungan','Penawaran','Sales Order','Approval','Surat Jalan','Cek Muat + SN','Kirim','Serah Terima','Invoice + PPN','Bayar','Verifikasi','Repeat'];return `<div class="bg-paper border border-line rounded-xl p-3 mb-4 overflow-x-auto no-scrollbar"><div class="flex items-center gap-1 min-w-max">${st.map((s,i)=>`<span class="text-xs font-semibold text-ink bg-cream border border-line rounded-full px-3 py-1">${s}</span>${i<st.length-1?'<span class="text-red text-xs">→</span>':''}`).join('')}</div></div>`;}
function gudangQuick(){const ls=lowStock().slice(0,8);return panel('Stok di bawah minimum',ls.length?`<div class="divide-y divide-line">${ls.map(p=>`<div class="flex justify-between items-center py-2 text-sm gap-3"><div><div class="font-medium">${esc(p.nama)}</div><div class="text-[11px] text-slate font-mono">${p.sku}</div></div><div class="text-right"><div class="font-bold text-bad tabular">${p.stok} ${p.satuan}</div><div class="text-[11px] text-slate">min ${p.min}</div></div></div>`).join('')}</div>`:'<div class="text-sm text-slate">Semua stok aman.</div>');}
function deliveryQuick(role){const m=S.sjs.filter(s=>role==='supir'?s.supir===S.me.id:s.checker===S.me.id).filter(s=>s.status!=='selesai'&&s.status!=='perlu_assign');return m.length?`<div class="grid gap-3">${m.map(s=>sjRow(s,role)).join('')}</div>`:empty('Tidak ada tugas aktif.');}

/* ===== PELANGGAN ===== */
let custQ='',custTier='';
let customerRequest = 0;
let customerSearchTimer;

async function loadCustomers(page) {
    const cards = $('#customerCards');
    const pager = $('#customerPager');
    if (!cards || !pager) return;
    const request = ++customerRequest;
    pager.setAttribute('aria-busy', 'true');
    pager.textContent = 'Memuat pelanggan...';

    try {
        await saves;
        if (request !== customerRequest || !cards.isConnected) return;
        const data = await demoRequest('/demo/customers?' + new URLSearchParams({q: custQ, tier: custTier, page}));
        if (request !== customerRequest || !cards.isConnected) return;
        if (page > data.last_page) return loadCustomers(data.last_page);

        cards.innerHTML = customerCards(data.data, S.me.role);
        pager.innerHTML = paginationControls(page, data.last_page, data.total, data.from, data.to);
        pager.onclick = event => {
            const button = event.target.closest('button[data-page]');
            if (button && !button.disabled) loadCustomers(Number(button.dataset.page)).catch(logError);
        };
        bindActions();
    } catch (error) {
        if (request === customerRequest && cards.isConnected) pager.textContent = error.message;
    } finally {
        if (request === customerRequest && cards.isConnected) pager.removeAttribute('aria-busy');
    }
}

function mPelanggan(role){const add=['admin','sales','owner'].includes(role);
  window.__after=()=>{loadCustomers(1).catch(logError);$('#custQ').oninput=event=>{custQ=event.target.value;clearTimeout(customerSearchTimer);customerRequest++;customerSearchTimer=setTimeout(()=>loadCustomers(1).catch(logError),250);};$('#custTier').onchange=event=>{custTier=event.target.value;loadCustomers(1).catch(logError);};};
  return `${sTitle('Pelanggan (CRM)',add?btn('+ Daftar Pelanggan Baru','cust-new',BP):'')}
  <div class="flex gap-2 mb-4 flex-wrap"><input id="custQ" value="${esc(custQ)}" placeholder="Cari nama, tipe, area, kontak…" class="flex-1 min-w-[220px] rounded-lg border border-line bg-paper px-3 py-2 text-sm"><select id="custTier" aria-label="Saring piala" class="rounded-lg border border-line bg-paper px-3 py-2 text-sm"><option value="">Semua piala</option>${Object.entries(TIER).map(([k,t])=>`<option value="${k}" ${custTier===k?'selected':''}>${t.t}</option>`).join('')}<option value="none" ${custTier==='none'?'selected':''}>Belum ada piala</option></select></div>
  <div id="customerCards" class="grid sm:grid-cols-2 xl:grid-cols-3 gap-3"></div>
  <nav id="customerPager" aria-label="Halaman pelanggan" class="flex flex-wrap items-center justify-between gap-2 border border-line rounded-lg bg-paper mt-3 px-3 py-2 text-sm text-slate"></nav>`;}
function customerCards(list,role){return list.map(c=>{const pi=custPiutang(c.id),od=custOverdue(c.id);return `<div class="bg-paper border border-line rounded-xl p-4 hover:shadow-sm transition">
    <div class="flex items-start justify-between gap-2"><div class="min-w-0"><div class="font-semibold text-ink truncate">${esc(c.nama)}</div><div class="text-xs text-slate mt-0.5">${esc(c.tipe)} · ${esc(c.area)}</div></div>
    <span class="text-[11px] px-2 py-0.5 rounded font-semibold shrink-0 ${c.status==='aktif'?'bg-ok/15 text-ok':c.status==='prospek'?'bg-warn/15 text-warn':'bg-slate/15 text-slate'}">${c.status}</span></div>
    <div class="flex flex-wrap gap-1.5 mt-2">${tierBtn(c.id,c.tier)}<span class="text-[11px] bg-skysoft text-blue2 font-semibold rounded px-2 py-0.5">Harga: ${esc(grupOf(c).nama)}</span></div>
    <div class="grid grid-cols-3 gap-2 mt-3 text-xs"><div><div class="text-slate">Limit</div><div class="font-semibold tabular">${c.limit?rp(c.limit):'—'}</div></div><div><div class="text-slate">TOP</div><div class="font-semibold">${c.top?c.top+' hari':'Cash'}</div></div><div><div class="text-slate">Piutang</div><div class="font-semibold tabular ${od?'text-bad':pi>0?'text-warn':'text-ok'}">${rp(pi)}</div></div></div>
    <div class="flex gap-2 mt-3 pt-3 border-t border-line"><button data-act="cust-view:${c.id}" class="flex-1 text-xs font-semibold border border-line rounded-lg py-1.5 hover:bg-cream">Detail</button>
    ${['admin','owner'].includes(role)?`<button data-act="cust-edit:${c.id}" class="text-xs font-semibold border border-line rounded-lg py-1.5 px-3 hover:bg-cream">Edit</button>`:''}
    ${c.status==='prospek'&&role==='owner'?`<button data-act="cust-approve:${c.id}" class="flex-1 text-xs font-semibold text-white bg-ok rounded-lg py-1.5">Setujui</button>`:['sales','admin','owner'].includes(role)&&c.status==='aktif'?`<button data-act="order-new:${c.id}" class="flex-1 text-xs font-semibold text-white bg-blue rounded-lg py-1.5">+ Order</button>`:''}</div></div>`;}).join('')||empty('Tidak ada pelanggan.');}

/* ===== PENAWARAN ===== */
function mPenawaran(role){let list=S.quotes.slice().sort((a,b)=>b.tgl.localeCompare(a.tgl));if(role==='sales')list=list.filter(q=>q.sales===S.me.id);
  const open=list.filter(q=>['draft','terkirim','nego'].includes(q.status));const won=list.filter(q=>q.status==='menang'),lost=list.filter(q=>q.status==='kalah');
  const wr=won.length+lost.length?Math.round(won.length/(won.length+lost.length)*100)+'%':'—';
  return `<div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">${stat('Pipeline aktif',rp(open.reduce((s,q)=>s+oSub(q),0)),open.length+' penawaran','blue')}${stat('Win rate',wr,`${won.length} menang · ${lost.length} kalah`,'ok')}${stat('Nilai menang',rp(won.reduce((s,q)=>s+oSub(q),0)),'jadi sales order')}${stat('Segera kadaluarsa',open.filter(q=>daysTo(q.berlaku)<=5).length,'≤ 5 hari','warn')}</div>
  ${sTitle('Penawaran Harga Proyek',btn('+ Buat Penawaran','quote-new',BP))}
  ${table(['No / Tgl','Pelanggan & Proyek','Sales','>Nilai (DPP)','Berlaku','Status',''],list.map(q=>{const d=daysTo(q.berlaku);return `<tr class="border-b border-line last:border-0 hover:bg-cream">${td(`<div class="font-mono text-xs">${q.no}</div><div class="text-[11px] text-slate">${dShort(q.tgl)}</div>`)}${td(`<div class="font-medium">${esc(cust(q.cust).nama)}</div><div class="text-[11px] text-slate">${esc(q.proyek||'-')}${q.jenisProyek?' · '+esc(q.jenisProyek):''}</div>`)}${td(uName(q.sales),'text-slate')}${td(rp(oSub(q)),'text-right tabular font-semibold')}${td(['draft','terkirim','nego'].includes(q.status)?`${dShort(q.berlaku)} <span class="text-[11px] ${d<0?'text-bad':d<=5?'text-warn':'text-slate'}">(${d<0?'lewat':d+'h'})</span>`:'<span class="text-slate">-</span>','whitespace-nowrap')}${td(badge(q.status)+(q.hargaOk===false?'<div class="text-[10px] text-warn mt-0.5">⏳ approval harga</div>':''))}${td(sbtn('Buka','quote-view:'+q.id),'text-right')}</tr>`;}).join(''),'Belum ada penawaran.')}
  <p class="text-xs text-slate mt-3">Diskon di atas standar grup harga pelanggan butuh approval Owner sebelum penawaran bisa dikirim/dicetak. Penawaran yang menang dikonversi langsung jadi Sales Order.</p>`;}

/* ===== PENJUALAN ===== */
let soFilter='semua';
let orderRequest = 0;

async function loadOrders(page) {
    const box = $('#orderRows');
    const pager = $('#orderPager');
    if (!box || !pager) return;
    const request = ++orderRequest;
    pager.setAttribute('aria-busy', 'true');
    pager.textContent = 'Memuat order...';

    try {
        await saves;
        if (request !== orderRequest || !box.isConnected) return;
        const data = await demoRequest('/demo/orders?' + new URLSearchParams({status: soFilter, page}));
        if (request !== orderRequest || !box.isConnected) return;
        if (page > data.last_page) return loadOrders(data.last_page);

        box.innerHTML = orderRows(data.data, S.me.role);
        pager.innerHTML = paginationControls(page, data.last_page, data.total, data.from, data.to);
        pager.onclick = event => {
            const button = event.target.closest('button[data-page]');
            if (button && !button.disabled) loadOrders(Number(button.dataset.page)).catch(logError);
        };
        bindActions();
    } catch (error) {
        if (request === orderRequest && box.isConnected) pager.textContent = error.message;
    } finally {
        if (request === orderRequest && box.isConnected) pager.removeAttribute('aria-busy');
    }
}

function orderRows(list,role){return list.map(o=>{const brands=[...new Set(o.items.map(i=>i.brand))];return `<tr class="border-b border-line last:border-0 hover:bg-cream">${td(`<div class="font-mono text-xs">${o.no}</div><div class="text-[11px] text-slate">${dShort(o.tgl)}</div>`)}${td(`<div class="font-medium">${esc(cust(o.cust).nama)}</div>${o.proyek?`<div class="text-[11px] text-slate">${esc(o.proyek)}</div>`:''}`)}${td(uName(o.sales),'text-slate')}${td(`<div class="flex flex-col">${brands.map(bchip).join('')}</div>`)}${td(`<span class="text-[11px] uppercase font-semibold ${o.bayar==='kredit'?'text-warn':'text-ok'}">${o.bayar}</span>`)}${td(rp(oTotal(o)),'text-right tabular')}${td(badge(o.status))}
    ${td(`<div class="flex gap-1 justify-end">${sbtn('Lihat','order-view:'+o.id)}${o.status==='baru'&&role==='owner'?sbtn('Setujui','order-approve:'+o.id,'bg-ok text-white'):''}${o.status==='disetujui'&&['admin','owner'].includes(role)?sbtn('Buat SJ','sj-create:'+o.id,'bg-navy text-white'):''}</div>`,'text-right')}</tr>`;}).join('');}

function mPenjualan(role){
  window.__after=()=>loadOrders(1);
  const F=[['semua','Semua'],['baru','Perlu approval'],['disetujui','Disetujui'],['surat_jalan','Surat jalan'],['dikirim','Dikirim'],['selesai','Selesai']];
  const newBtn=['sales','admin','owner'].includes(role)?btn('+ Sales Order Baru','order-new',BP):'';
  return `${sTitle('Sales Order',newBtn)}<div class="flex gap-1.5 mb-3 flex-wrap">${F.map(f=>`<button data-act="sofilter:${f[0]}" class="text-xs font-semibold rounded-full px-3 py-1 border ${soFilter===f[0]?'bg-navy text-white border-navy':'bg-paper border-line text-slate'}">${f[1]}</button>`).join('')}</div>
  ${card(`<div class="overflow-x-auto"><table class="rtable w-full text-sm">${TH(['No / Tgl','Pelanggan','Sales','Brand','Bayar','>Total (+PPN)','Status',''])}<tbody id="orderRows"><tr><td colspan="8" class="px-4 py-8 text-center text-slate">Memuat order...</td></tr></tbody></table></div>`)}
  <nav id="orderPager" aria-label="Halaman order" class="flex flex-wrap items-center justify-between gap-2 border border-line rounded-lg bg-paper mt-3 px-3 py-2 text-sm text-slate"></nav>
  <p class="text-xs text-slate mt-3">Harga otomatis = pricelist − diskon standar grup pelanggan. Diskon tambahan, lewat limit, atau ada piutang telat → butuh approval Owner. Order cash/transfer di muka langsung disetujui.</p>`;}


/* ===== KATALOG ===== */
let katF={q:'',brand:'',kat:'',jenis:''};
let catalogRequest = 0;
let catalogTimer;

function katRows(list){const editP=canPrice();const role=S.me.role;const g=id=>S.settings.grup.find(x=>x.id===id)||{disc:{}};
  const rows=list.map(p=>{const av=avail(p.id);return `<tr class="border-b border-line last:border-0 hover:bg-cream">${td(`<span class="font-mono text-[11px]">${p.sku}</span>`,'whitespace-nowrap')}${td(`<div class="font-medium">${esc(p.nama)}</div><div class="text-[11px] text-slate">${esc(p.spek)}</div>`)}${td(`${bchip(p.brand)}<div class="text-[11px] text-slate">${esc(p.kat)} · ${esc(p.jenis)}</div>`)}${td(rp(p.harga),'text-right tabular font-semibold')}${td(rp(p.harga*(1-(g('dealer').disc[p.brand]||0)/100)),'text-right tabular text-slate')}${td(rp(p.harga*(1-(g('proyek').disc[p.brand]||0)/100)),'text-right tabular text-slate')}${td(`<span class="font-semibold ${p.stok<=p.min?'text-bad':'text-ink'}">${av}</span><span class="text-[11px] text-slate"> / ${p.stok} ${p.satuan}</span>`,'text-right tabular whitespace-nowrap')}${editP||['gudang'].includes(role)?td(`<div class="flex gap-1 justify-end">${editP?sbtn('Ubah','prod-edit:'+p.id):''}${sbtn('Kartu','stok-card:'+p.id)}</div>`,'text-right'):''}</tr>`;}).join('');
  return rows;}
let catalogBuffer;

function prefetchCatalog(params, request, body, lastPage) {
    const page = Number(params.get('page'));
    if (page >= lastPage || navigator.connection?.saveData) return;
    const next = new URLSearchParams(params);
    next.set('page', page + 1);
    const key = next.toString();
    const snapshot = version;
    const fetchNext = () => {
        if (request !== catalogRequest || !body.isConnected || document.hidden || version !== snapshot) return;
        if (catalogBuffer?.key === key && catalogBuffer.version === snapshot) return;
        catalogBuffer = {
            key,
            version: snapshot,
            result: demoRequest('/demo/catalog?' + key).catch(() => null),
        };
    };
    if (window.requestIdleCallback) window.requestIdleCallback(fetchNext);
    else setTimeout(fetchNext, 350);
}

async function loadCatalog(page) {
    const body = $('#katBody');
    const pager = $('#katPager');
    if (!body || !pager) return;
    const current = ++catalogRequest;
    const params = new URLSearchParams({...katF, page});
    pager.textContent = 'Memuat SKU…';

    try {
        await saves;
        if (current !== catalogRequest || !body.isConnected) return;
        const key = params.toString();
        const cached = catalogBuffer?.key === key && catalogBuffer.version === version ? catalogBuffer.result : null;
        const data = (cached && await cached) || await demoRequest('/demo/catalog?' + key);
        if (current !== catalogRequest || !body.isConnected) return;
        if (page > data.last_page) return loadCatalog(data.last_page);
        body.innerHTML = katRows(data.data) || '<tr><td colspan="8" class="p-4 text-slate">Tidak ada SKU yang cocok.</td></tr>';
        $('#katCount').textContent = data.total;
        pager.innerHTML = paginationControls(page, data.last_page, data.total, data.from, data.to);
        pager.onclick = event => {
            const button = event.target.closest('button[data-page]');
            if (button && !button.disabled) loadCatalog(Number(button.dataset.page)).catch(logError);
        };
        bindActions();
        prefetchCatalog(params, current, body, data.last_page);
    } catch (error) {
        if (current === catalogRequest && body.isConnected) {
            pager.textContent = error.message;
        }
    } finally {
        if (current === catalogRequest && body.isConnected) pager.removeAttribute('aria-busy');
    }
}


function mKatalog(role){const editP=canPrice();tab=tab||'produk';
  if(tab==='produk'){const kats=S.kats.filter(k=>!katF.brand||k.brand===katF.brand);const jen=katF.kat?(S.kats.find(k=>k.nama===katF.kat)||{jenis:[]}).jenis:[];
    window.__after=()=>{loadCatalog(1).catch(logError);const e=$('#katQ');e.oninput=()=>{katF.q=e.value;clearTimeout(catalogTimer);catalogRequest++;catalogTimer=setTimeout(()=>loadCatalog(1).catch(logError),250);};
      [['katB','brand'],['katK','kat'],['katJ','jenis']].forEach(([id,k])=>{const e=$('#'+id);if(e)e.onchange=()=>{katF[k]=e.value;if(k==='brand'){katF.kat='';katF.jenis='';}if(k==='kat')katF.jenis='';clearTimeout(catalogTimer);renderModule();};});};
    return `${sTitle('Katalog Barang & SKU',(editP?btn('+ Tambah SKU','prod-new',BP)+btn('Import CSV','csv-import',BO):'')+btn('Export CSV','csv-export',BO))}
    ${tabs([['produk','SKU'],['brand','Brand'],['kategori','Kategori & Jenis']],tab)}
    <div class="grid sm:grid-cols-4 gap-2 mb-3"><input id="katQ" value="${esc(katF.q)}" placeholder="Cari SKU / nama / spek…" class="sm:col-span-1 rounded-lg border border-line bg-paper px-3 py-2 text-sm">
      <select id="katB" class="rounded-lg border border-line bg-paper px-3 py-2 text-sm"><option value="">Semua brand</option>${S.brands.map(b=>`<option ${katF.brand===b.nama?'selected':''}>${esc(b.nama)}</option>`).join('')}</select>
      <select id="katK" class="rounded-lg border border-line bg-paper px-3 py-2 text-sm"><option value="">Semua kategori</option>${kats.map(k=>`<option ${katF.kat===k.nama?'selected':''}>${esc(k.nama)}</option>`).join('')}</select>
      <select id="katJ" class="rounded-lg border border-line bg-paper px-3 py-2 text-sm" ${katF.kat?'':'disabled'}><option value="">Semua jenis</option>${jen.map(j=>`<option ${katF.jenis===j?'selected':''}>${esc(j)}</option>`).join('')}</select></div>
    <div class="text-xs text-slate mb-2"><b id="katCount">?</b> SKU · harga belum termasuk PPN · stok = tersedia / fisik</div>
    ${card(`<div class="overflow-x-auto"><table class="rtable w-full text-sm">${TH(['SKU','Barang','Brand · Kategori','>Pricelist','>Dealer','>Proyek','>Stok',...(editP||role==='gudang'?['']:[])])}<tbody id="katBody"><tr><td colspan="8" class="p-4 text-slate">Memuat SKU?</td></tr></tbody></table></div>`,'overflow-hidden')}
    <nav id="katPager" aria-label="Halaman katalog" class="flex flex-wrap items-center justify-between gap-2 border border-line rounded-lg bg-paper mt-2 px-3 py-2 text-sm text-slate"></nav>`;}
  if(tab==='brand')return `${sTitle('Brand Resmi')}${tabs([['produk','SKU'],['brand','Brand'],['kategori','Kategori & Jenis']],tab)}<div class="grid md:grid-cols-3 gap-3">${S.brands.map(b=>{const ps=S.products.filter(p=>p.brand===b.nama);const nilai=ps.reduce((s,p)=>s+p.stok*p.harga,0);return `<div class="bg-paper border border-line rounded-xl p-5 border-t-4" style="border-top-color:${bcol(b.nama)}"><div class="u-label text-[10px] text-slate">Authorized</div><div class="flex items-center gap-3 mt-1">${BLOGO[b.nama]?`<img src="${BLOGO[b.nama]}" alt="${esc(b.nama)}" class="h-11 rounded-md border border-line ${b.nama==='Philips'?'px-2 py-2.5 bg-white':''}">`:''}<div class="font-display font-extrabold text-2xl" style="color:${bcol(b.nama)}">${esc(b.nama)}</div></div><div class="text-sm text-ink mt-1">${esc(b.lini)}</div><div class="text-xs text-slate mt-1">Principal: ${esc(b.principal)}</div><div class="grid grid-cols-3 gap-2 mt-4 text-center">${[['SKU',ps.length],['Kategori',S.kats.filter(k=>k.brand===b.nama).length],['Nilai stok',rp(nilai)]].map(x=>`<div class="bg-cream rounded-lg p-2"><div class="font-display font-bold text-ink text-sm">${x[1]}</div><div class="text-[10px] text-slate">${x[0]}</div></div>`).join('')}</div><button data-act="kat-brand:${esc(b.nama)}" class="w-full mt-3 text-xs font-semibold border border-line rounded-lg py-1.5 hover:bg-cream">Lihat SKU →</button></div>`;}).join('')}</div>`;
  return `${sTitle('Kategori & Jenis Barang',editP?btn('+ Kategori','kat-new',BP):'')}${tabs([['produk','SKU'],['brand','Brand'],['kategori','Kategori & Jenis']],tab)}${S.brands.map(b=>`<div class="mb-5"><div class="flex items-center gap-2 mb-2">${bchip(b.nama)}</div><div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">${S.kats.filter(k=>k.brand===b.nama).map(k=>`<div class="bg-paper border border-line rounded-xl p-4"><div class="flex justify-between items-start gap-3"><div class="font-semibold text-ink">${esc(k.nama)}</div>${editP?`<button data-act="kat-edit:${k.id}" class="text-xs text-blue font-semibold">Edit</button>`:''}</div><div class="text-xs text-slate mt-1">${S.products.filter(p=>p.kat===k.nama).length} SKU · satuan ${esc(k.satuan)} · garansi ${k.garansi} bln${k.sn?' · <b class="text-red">wajib SN</b>':''}</div><div class="flex flex-wrap gap-1 mt-2">${k.jenis.map(j=>`<span class="text-[11px] bg-cream border border-line rounded px-2 py-0.5">${esc(j)}</span>`).join('')}</div></div>`).join('')}</div></div>`).join('')}<p class="text-xs text-slate">Struktur barang: <b>Brand → Kategori → Jenis → SKU</b>. Kategori bertanda "wajib SN" mewajibkan input serial number saat barang masuk & saat muat (untuk garansi).</p>`;}

/* ===== PROMO ===== */
function mPromo(role){const can=['owner','admin'].includes(role);
  return `${sTitle('Program Principal & Promo',can?btn('+ Tambah Program','promo-new',BP):'')}
  <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">${S.promos.map(p=>`<div class="bg-paper border ${p.aktif?'border-blue/40':'border-line'} rounded-xl p-4"><div class="flex justify-between items-start gap-2"><div class="font-display font-bold text-ink">${esc(p.nama)}</div><span class="text-[11px] px-2 py-0.5 rounded font-semibold ${p.aktif?'bg-ok/15 text-ok':'bg-slate/15 text-slate'}">${p.aktif?'Aktif':'Nonaktif'}</span></div><div class="text-xs text-slate mt-2">Jenis: <b class="text-ink">${p.tipe==='cashback'?'Cashback':p.tipe==='diskon'?'Diskon':'Hadiah'}</b>${p.nilai?' '+p.nilai+'%':''} · Min. ${rp(p.min)}</div><div class="text-xs text-slate">Berlaku untuk: <b class="text-ink">${esc(p.scope)}</b></div>${p.ket?`<div class="text-xs text-slate mt-1 italic">${esc(p.ket)}</div>`:''}${can?`<div class="flex gap-2 mt-3">${sbtn(p.aktif?'Nonaktifkan':'Aktifkan','promo-toggle:'+p.id)}${sbtn('Hapus','promo-del:'+p.id,'text-bad border border-bad/30')}</div>`:''}</div>`).join('')||empty('Belum ada program.')}</div>
  <p class="text-xs text-slate mt-3">Program aktif otomatis terdeteksi saat input penawaran / order bila syarat brand/kategori & minimum terpenuhi.</p>`;}
/* ===== STOK & BARANG MASUK ===== */
let stokF={q:'',low:false};
function stokRows(){const q=stokF.q.toLowerCase();const role=S.me.role;let list=S.products.filter(p=>(!q||(p.sku+' '+p.nama).toLowerCase().includes(q))&&(!stokF.low||p.stok<=p.min));
  return list.map(p=>{const rs=reserved(p.id),av=p.stok-rs;return `<tr class="border-b border-line last:border-0 hover:bg-cream">${td(`<span class="font-mono text-[11px]">${p.sku}</span>`,'whitespace-nowrap')}${td(`<div class="font-medium">${esc(p.nama)}</div><div>${bchip(p.brand)} <span class="text-[11px] text-slate">· ${esc(p.kat)}</span></div>`)}${td(p.stok,'text-right tabular font-semibold')}${td(rs||'-','text-right tabular text-slate')}${td(`<span class="${av<0?'text-bad':''}">${av}</span>`,'text-right tabular font-semibold')}${td(p.min,'text-right tabular text-slate')}${td(p.stok<=p.min?'<span class="text-[11px] font-semibold bg-bad/15 text-bad rounded px-2 py-0.5">Di bawah min</span>':'<span class="text-[11px] font-semibold bg-ok/15 text-ok rounded px-2 py-0.5">Aman</span>')}${td(`<div class="flex gap-1 justify-end">${sbtn('Kartu','stok-card:'+p.id)}${['gudang','owner'].includes(role)?sbtn('Opname','opname:'+p.id):''}</div>`,'text-right')}</tr>`;}).join('');}
function mStok(role){tab=tab||(role==='checker'?'masuk':'stok');const T=[['stok','Stok Barang'],['masuk','Barang Masuk (GRN)'],['sn','Serial Number'],['mutasi','Mutasi Stok']];
  const nilai=S.products.reduce((s,p)=>s+p.stok*p.harga,0);
  const head=`<div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">${stat('Total SKU',S.products.length,'3 brand')}${stat('Nilai stok (pricelist)',rp(nilai),'','blue')}${stat('Di bawah minimum',lowStock().length,'SKU','bad')}${stat('GRN menunggu cek',S.grns.filter(g=>g.status==='menunggu_cek').length,'','warn')}</div>`;
  if(tab==='stok'){window.__after=()=>{const e=$('#stokQ');if(e)e.oninput=()=>{stokF.q=e.value;$('#stokBody').innerHTML=stokRows();bindActions();};};
    return `${head}${sTitle('Stok Gudang',['gudang','owner','admin'].includes(role)?btn('+ Barang Masuk','grn-new',BP):'')}${tabs(T,tab)}
    <div class="flex gap-2 mb-3 flex-wrap items-center"><input id="stokQ" value="${esc(stokF.q)}" placeholder="Cari SKU / nama…" class="flex-1 min-w-[200px] rounded-lg border border-line bg-paper px-3 py-2 text-sm"><button data-act="stok-low" class="text-xs font-semibold rounded-full px-3 py-1.5 border ${stokF.low?'bg-bad text-white border-bad':'bg-paper border-line text-slate'}">Hanya di bawah minimum</button></div>
    ${card(`<div class="overflow-x-auto"><table data-paginate class="rtable w-full text-sm">${TH(['SKU','Barang','>Fisik','>Dipesan','>Tersedia','>Min','Status',''])}<tbody id="stokBody">${stokRows()}</tbody></table></div>`,'overflow-hidden')}
    <p class="text-xs text-slate mt-3"><b>Dipesan</b> = order sudah disetujui tapi belum berangkat. Stok fisik berkurang otomatis saat trip berangkat dan bertambah saat barang masuk diverifikasi checker.</p>`;}
  if(tab==='masuk'){const list=S.grns.slice().sort((a,b)=>b.tgl.localeCompare(a.tgl));
    return `${head}${sTitle('Penerimaan Barang dari Principal',['gudang','owner','admin'].includes(role)?btn('+ Barang Masuk (GRN)','grn-new',BP):'')}${tabs(T,tab)}
    ${table(['No / Tgl','Principal','No. DO principal','Item','Status',''],list.map(g=>`<tr class="border-b border-line last:border-0 hover:bg-cream">${td(`<div class="font-mono text-xs">${g.no}</div><div class="text-[11px] text-slate">${dShort(g.tgl)}</div>`)}${td(bchip(g.brand))}${td(esc(g.ref),'font-mono text-xs')}${td(`${g.items.length} SKU · ${g.items.reduce((s,i)=>s+i.q,0)} qty<div class="text-[11px] text-slate">${g.items.map(i=>prod(i.pid).sku).slice(0,3).join(', ')}</div>`)}${td(badge(g.status)+(g.checker?`<div class="text-[11px] text-slate mt-0.5">cek: ${uName(g.checker)}</div>`:''))}${td(g.status==='menunggu_cek'&&['checker','gudang','owner'].includes(role)?sbtn('Cek & Terima','grn-check:'+g.id,'bg-ok text-white'):sbtn('Detail','grn-check:'+g.id),'text-right')}</tr>`).join(''))}
    <p class="text-xs text-slate mt-3">Alur: Gudang input GRN dari DO/packing list principal → <b>Checker</b> hitung fisik & verifikasi serial number (AC/MCCB) → stok bertambah otomatis.</p>`;}
  if(tab==='sn'){const snProds=S.products.filter(p=>needSN(p.id));
    return `${head}${sTitle('Serial Number (unit bergaransi)')}${tabs(T,tab)}
    <div class="flex gap-2 mb-4"><input id="snQ" placeholder="Scan / ketik serial number…" class="flex-1 rounded-lg border border-line bg-paper px-3 py-2 text-sm font-mono"><button data-act="sn-find" class="bg-navy text-white text-sm font-semibold px-4 rounded-lg">Cari</button></div><div id="snRes" class="mb-4"></div>
    ${table(['SKU','Barang','>Di gudang','>Terkirim'],snProds.map(p=>`<tr class="border-b border-line last:border-0">${td(`<span class="font-mono text-[11px]">${p.sku}</span>`,'whitespace-nowrap')}${td(esc(p.nama))}${td(S.units.filter(u=>u.pid===p.id&&u.status==='gudang').length,'text-right tabular font-semibold')}${td(S.units.filter(u=>u.pid===p.id&&u.status==='terkirim').length,'text-right tabular text-slate')}</tr>`).join(''))}`;}
  const mv=S.moves.slice().sort((a,b)=>b.tgl.localeCompare(a.tgl));
  return `${head}${sTitle('Mutasi Stok (80 terakhir)')}${tabs(T,tab)}${table(['Tanggal','Barang','>Qty','Referensi','Keterangan','Oleh'],mv.map(m=>`<tr class="border-b border-line last:border-0">${td(dShort(m.tgl),'whitespace-nowrap')}${td(`<div class="font-medium">${esc(prod(m.pid).nama)}</div><div class="font-mono text-[11px] text-slate">${prod(m.pid).sku}</div>`)}${td(`<b class="${m.q<0?'text-bad':'text-ok'}">${m.q>0?'+':''}${m.q}</b>`,'text-right tabular')}${td(esc(m.ref),'font-mono text-xs')}${td(esc(m.ket),'text-slate')}${td(uName(m.by),'text-slate')}</tr>`).join(''),'Belum ada mutasi.')}`;}

/* ===== GARANSI & KLAIM ===== */
function warrantyEnd(u){if(!u||!u.tgl)return null;return addMonths(u.tgl,katOf(prod(u.pid)).garansi||12);}
function snCard(sn){const u=S.units.find(x=>x.sn.toLowerCase()===String(sn).trim().toLowerCase());if(!u)return `<div class="bg-bad/10 border border-bad/30 rounded-xl p-4 text-sm text-bad">Serial number <b class="font-mono">${esc(sn)}</b> tidak ditemukan di sistem.</div>`;
  const p=prod(u.pid),end=warrantyEnd(u),s=sjById(u.sj),o=ordById(s.order),ok=end&&daysTo(end)>=0;
  return `<div class="bg-paper border ${u.status==='gudang'?'border-line':ok?'border-ok/40':'border-bad/40'} rounded-xl p-4"><div class="flex justify-between items-start flex-wrap gap-2"><div><div class="font-mono text-sm font-bold">${esc(u.sn)}</div><div class="font-semibold text-ink">${esc(p.nama)}</div><div class="text-xs text-slate">${p.sku} · ${esc(p.spek)}</div></div>${u.status==='gudang'?badge('gudang'):`<span class="text-xs font-bold px-2.5 py-1 rounded ${ok?'bg-ok/15 text-ok':'bg-bad/15 text-bad'}">${ok?'GARANSI AKTIF':'GARANSI HABIS'}</span>`}</div>
    ${u.status!=='gudang'?`<div class="grid sm:grid-cols-4 gap-3 mt-3 text-sm"><div><div class="text-xs text-slate">Pelanggan</div>${esc(cust(u.cust).nama||'-')}</div><div><div class="text-xs text-slate">Surat jalan / SO</div><span class="font-mono text-xs">${s.no||'-'} · ${o.no||'-'}</span></div><div><div class="text-xs text-slate">Tgl serah terima</div>${dID(u.tgl)}</div><div><div class="text-xs text-slate">Garansi s/d</div><b>${end?dID(end):'(belum diterima)'}</b></div></div>${['sales','admin','owner'].includes(S.me.role)?`<button data-act="claim-new:${esc(u.sn)}" class="mt-3 text-xs font-semibold bg-red text-white rounded-lg px-3 py-1.5">+ Ajukan klaim untuk unit ini</button>`:''}`:`<div class="text-xs text-slate mt-2">Masuk via ${esc(u.grn)} · masih di gudang</div>`}</div>`;}
function mGaransi(role){const list=S.claims.slice().sort((a,b)=>b.tgl.localeCompare(a.tgl));const can=['admin','owner'].includes(role);
  return `${sTitle('Cek Garansi by Serial Number')}<div class="flex gap-2 mb-3"><input id="snQ" placeholder="Scan / ketik SN unit AC / MCCB…" class="flex-1 rounded-lg border border-line bg-paper px-3 py-2 text-sm font-mono"><button data-act="sn-find" class="bg-navy text-white text-sm font-semibold px-4 rounded-lg">Cek</button></div><div id="snRes" class="mb-6"><div class="text-xs text-slate">Contoh SN terkirim: ${S.units.filter(u=>u.status==='terkirim').slice(0,3).map(u=>`<button data-act="sn-try:${u.sn}" class="font-mono text-blue underline mr-2">${u.sn}</button>`).join('')}</div></div>
  ${sTitle('Klaim Garansi',['sales','admin','owner'].includes(role)?btn('+ Ajukan Klaim','claim-new',BP):'')}
  ${table(['No / Tgl','Pelanggan','Barang','Keluhan','Status',''],list.map(k=>`<tr class="border-b border-line last:border-0 hover:bg-cream">${td(`<div class="font-mono text-xs">${k.no}</div><div class="text-[11px] text-slate">${dShort(k.tgl)}</div>`)}${td(esc(cust(k.cust).nama),'font-medium')}${td(`<div>${esc(prod(k.pid).nama)}</div><div class="text-[11px] text-slate font-mono">${k.sn?esc(k.sn):'qty '+k.qty}</div>`)}${td(`<div class="max-w-xs">${esc(k.keluhan)}</div>${k.hasil?`<div class="text-[11px] text-blue mt-0.5">→ ${esc(k.hasil)}</div>`:''}`)}${td(badge(k.status))}${td(can&&!['klaim_selesai','ditolak'].includes(k.status)?sbtn('Update','claim-upd:'+k.id):'','text-right')}</tr>`).join(''),'Belum ada klaim.')}
  <p class="text-xs text-slate mt-3">Masa garansi per kategori diatur di Katalog → Kategori & Jenis. Garansi dihitung dari tanggal serah terima ke pelanggan.</p>`;}

/* ===== SURAT JALAN ===== */
const SJ_PER_PAGE=20;
let sjPage=1;
const sjLastPage=()=>Math.max(1,Math.ceil(S.sjs.length/SJ_PER_PAGE));
function sjPageItems(){sjPage=Math.min(Math.max(1,sjPage),sjLastPage());return S.sjs.slice().sort((a,b)=>b.tgl.localeCompare(a.tgl)||b.no.localeCompare(a.no)).slice((sjPage-1)*SJ_PER_PAGE,sjPage*SJ_PER_PAGE);}
function mSuratJalan(role){const list=sjPageItems();const canEdit=['owner','admin','gudang'].includes(role);const first=(sjPage-1)*SJ_PER_PAGE;
  window.__after=()=>{$('#sjPager').onclick=event=>{const button=event.target.closest('button[data-page]');if(button&&!button.disabled){sjPage=Number(button.dataset.page);renderModule();}};};
  const cols=['No SJ','Pelanggan','Kirim via','Rute','Checker','Status',''];
  return `${sTitle('Surat Jalan')}<p class="text-xs text-slate mb-3">Mode kirim <b>armada sendiri</b> (mobil + supir + trip) atau <b>ekspedisi</b> (luar kota, isi nama ekspedisi & resi). Bisa diedit langsung di sini.</p>
  ${card(`<div class="overflow-x-auto"><table class="rtable w-full text-sm">${TH(cols)}<tbody>${list.map(s=>{const o=ordById(s.order);return `<tr class="border-b border-line last:border-0 hover:bg-cream">${td(`<div class="font-mono text-xs">${s.no}</div><div class="text-[11px] text-slate">${o.no||''} · ${dShort(s.tgl)}</div>`)}${td(esc(cust(o.cust).nama),'font-medium')}${td(s.mode==='ekspedisi'?`<span class="text-[11px] bg-red/10 text-red rounded px-1.5 py-0.5 font-semibold">Ekspedisi</span><div class="text-[11px] text-slate">${esc(s.ekspedisi||'-')}${s.resi?' · '+esc(s.resi):''}</div>`:`${s.trip?`<span class="text-[11px] bg-navy/10 text-navy rounded px-1.5 py-0.5 font-semibold">${s.trip}</span>`:''}<div class="text-[11px] text-slate">${vehName(s.mobil)} · ${uName(s.supir)}</div>`,'text-xs')}${td(esc(s.rute),'text-xs')}${td(uName(s.checker)+(s.cek?' <span class="text-ok">✓</span>':''),'text-xs')}${td(badge(s.status))}${td(`<div class="flex gap-1 justify-end">${canEdit&&['perlu_assign','siap_muat'].includes(s.status)?sbtn('Edit','sj-edit:'+s.id):''}${sbtn('Cetak','sj-print:'+s.id)}</div>`,'text-right')}</tr>`;}).join('')||'<tr><td colspan="7" class="px-4 py-8 text-center text-slate">Belum ada surat jalan.</td></tr>'}</tbody></table></div>`,'overflow-hidden')}
  <nav id="sjPager" aria-label="Halaman surat jalan" class="flex flex-wrap items-center justify-between gap-2 border border-line rounded-lg bg-paper mt-3 px-3 py-2 text-sm text-slate">${paginationControls(sjPage,sjLastPage(),S.sjs.length,first+1,first+list.length)}</nav>`;}

/* ===== TRIP & MUATAN ===== */
function mGudang(role){const need=S.sjs.filter(s=>s.status==='perlu_assign');const ready=S.sjs.filter(s=>s.status==='siap_muat'&&(role!=='checker'||s.checker===S.me.id));
  const trips={};ready.forEach(s=>{const k=s.trip||('solo-'+s.id);(trips[k]=trips[k]||[]).push(s);});
  return `${need.length&&role!=='checker'?`<div class="bg-warn/10 border border-warn/30 rounded-xl p-4 mb-5"><div class="flex items-center justify-between mb-2 gap-2 flex-wrap"><h3 class="text-sm font-semibold text-warn">Surat jalan perlu diatur (${need.length})</h3><span class="text-xs text-slate">Gabungkan SJ searah ke 1 mobil, atau set ekspedisi untuk luar kota</span></div>
    <div class="grid md:grid-cols-2 gap-2 mb-3">${need.map(s=>{const o=ordById(s.order);return `<div class="bg-paper border border-line rounded-lg p-3 text-sm flex justify-between items-center gap-2"><div><span class="font-mono text-xs text-slate">${s.no}</span> <b>${esc(cust(o.cust).nama)}</b><div class="text-xs text-slate">${esc(s.rute)} · ${o.items.length} SKU · ${o.items.reduce((a,i)=>a+i.q,0)} qty</div></div>${sbtn('Ekspedisi / edit','sj-edit:'+s.id)}</div>`;}).join('')}</div>
    ${btn('🚚 Buat Trip (gabungkan SJ)','trip-new','bg-navy text-white')}</div>`:''}
  ${sTitle('Siap dimuat — cek fisik, serial number & foto muatan')}
  <div class="grid md:grid-cols-2 gap-3">${Object.entries(trips).map(([k,g])=>tripCard(g,k,role)).join('')||empty('Tidak ada muatan menunggu.')}</div>`;}
function tripCard(group,key,role){const s0=group[0];const allCek=group.every(s=>s.cek);const eks=s0.mode==='ekspedisi';
  return `<div class="bg-paper border border-line rounded-xl p-4"><div class="flex justify-between items-start gap-2"><div><div class="font-mono text-xs text-slate">${s0.trip||s0.no}</div><div class="font-semibold text-ink">${group.length} tujuan · ${eks?'Ekspedisi '+esc(s0.ekspedisi||''):vehName(s0.mobil)}</div></div>${badge(s0.status)}</div>
    <div class="text-xs text-slate mt-1 grid grid-cols-2 gap-1">${eks?`<div>📦 Resi: ${esc(s0.resi||'-')}</div>`:`<div>👤 Supir: ${uName(s0.supir)}</div>`}<div>✔ Checker: ${uName(s0.checker)}</div></div>
    <div class="mt-2 space-y-1">${group.map(s=>{const o=ordById(s.order);const snNeed=o.items.filter(i=>needSN(i.pid)).reduce((a,i)=>a+i.q,0);return `<div class="text-xs flex justify-between items-center bg-cream rounded px-2 py-1.5 gap-2"><span>${s.no} · <b>${esc(cust(o.cust).nama)}</b>${snNeed?` <span class="text-red">· ${snNeed} SN</span>`:''}</span><span class="${s.cek?'text-ok':'text-warn'} font-semibold whitespace-nowrap">${s.cek?'✓ dicek':'belum dicek'}</span></div>`;}).join('')}</div>
    <div class="flex gap-2 mt-3"><button data-act="muat-cek:${key}" class="flex-1 text-xs font-semibold ${allCek?'border border-line text-ink':'bg-blue text-white'} rounded-lg py-2">${allCek?'✓ Lihat hasil cek':'☑ Cek muatan + SN + foto'}</button><button data-act="trip-kirim:${key}" class="flex-1 text-xs font-semibold ${allCek?'bg-ok text-white':'bg-line text-slate'} rounded-lg py-2">Berangkat →</button></div></div>`;}

/* ===== PENGANTARAN ===== */
function deliveryTrips(role){let list=S.sjs.filter(s=>['siap_muat','dikirim','selesai'].includes(s.status));if(role==='supir')list=list.filter(s=>s.supir===S.me.id);
  const trips={};list.forEach(s=>{const k=s.trip||('solo-'+s.id);(trips[k]=trips[k]||[]).push(s);});
  return Object.entries(trips).sort((a,b)=>(a[1].every(s=>s.status==='selesai'))-(b[1].every(s=>s.status==='selesai'))||b[1][0].tgl.localeCompare(a[1][0].tgl)).slice(0,30);}
function mPengantaran(role){const ord=deliveryTrips(role);
  return `${sTitle('Pengantaran')}<div class="grid md:grid-cols-2 gap-3">${ord.map(([k,g])=>tripDeliver(k,g,role)).join('')||empty('Belum ada pengantaran.')}</div>`;}
function tripDeliver(tripNo,group,role){const s0=group[0];const eks=s0.mode==='ekspedisi';
  const act=eks?['owner','admin','gudang'].includes(role):['supir','owner','admin','gudang'].includes(role);
  return `<div class="bg-paper border border-line rounded-xl p-4"><div class="flex justify-between items-start gap-2"><div><div class="font-mono text-xs text-slate">${tripNo.startsWith('solo')?s0.no:tripNo} · ${eks?'Ekspedisi':vehName(s0.mobil)}</div><div class="font-semibold text-ink">${group.length} tujuan · ${eks?esc(s0.ekspedisi||''):uName(s0.supir)}</div></div>${badge(s0.status)}</div>
    <div class="mt-2 space-y-2">${group.map(s=>sjStop(s,role,act)).join('')}</div></div>`;}
function sjStop(s,role,act){const o=ordById(s.order),c=cust(o.cust);const done=s.status==='selesai';const eks=s.mode==='ekspedisi';
  return `<div class="border border-line rounded-lg p-2.5 text-sm"><div class="flex justify-between items-start gap-2"><div><b>${esc(c.nama)}</b><div class="text-xs text-slate">${esc(o.alamat||'')} · ${esc(o.penerima||'')} ${esc(o.hp||'')}</div>${eks&&s.resi?`<div class="text-xs text-slate">Resi: <span class="font-mono">${esc(s.resi)}</span></div>`:''}</div>${badge(s.status)}</div>
    ${o.bayar==='cod'&&!done?`<div class="text-xs text-warn font-semibold mt-1">💵 COD — tagih ${rp(oTotal(o))}</div>`:''}
    ${(o.retur&&o.retur.length)?`<div class="text-xs text-bad mt-1">⚠ Retur/kendala: ${esc(o.retur[0].ket)}</div>`:''}
    ${(s.foto||[]).map(f=>`<div class="text-[11px] text-slate">🖼 ${esc(f.name)} · ${esc(f.ts)}</div>`).join('')}
    ${!done&&act&&s.status==='dikirim'?`<div class="flex flex-wrap gap-2 mt-2">${eks?'':`<button data-act="kirim-foto:${s.id}" class="text-xs font-semibold bg-navy text-white rounded-lg px-3 py-1.5">📷 Foto tiba</button>`}<button data-act="kirim-selesai:${s.id}" class="text-xs font-semibold bg-ok text-white rounded-lg px-3 py-1.5">${eks?'Konfirmasi diterima pelanggan':'Serah terima & selesai'}</button></div>`:''}
    ${s.status==='siap_muat'?'<div class="text-xs text-slate mt-1">Menunggu cek muatan oleh checker.</div>':''}</div>`;}
function sjRow(s,role){return tripDeliver(s.trip||('solo-'+s.id),[s],role);}

/* ===== PIUTANG ===== */
let financeRequest = {};

async function loadPaged(key, rowsId, pagerId, url, params, page, render, onData) {
    const box = $(rowsId);
    const pager = $(pagerId);
    if (!box || !pager) return;
    const request = financeRequest[key] = (financeRequest[key] || 0) + 1;
    pager.setAttribute('aria-busy', 'true');
    pager.textContent = 'Memuat data...';

    try {
        await saves;
        if (request !== financeRequest[key] || !box.isConnected) return;
        const data = await demoRequest(url + '?' + new URLSearchParams({...params, page}));
        if (request !== financeRequest[key] || !box.isConnected) return;
        if (page > data.last_page) return loadPaged(key, rowsId, pagerId, url, params, data.last_page, render, onData);

        if (onData) onData(data);
        box.innerHTML = render(data.data);
        pager.innerHTML = paginationControls(page, data.last_page, data.total, data.from, data.to);
        pager.onclick = event => {
            const button = event.target.closest('button[data-page]');
            if (button && !button.disabled) loadPaged(key, rowsId, pagerId, url, params, Number(button.dataset.page), render, onData).catch(logError);
        };
        bindActions();
    } catch (error) {
        if (request === financeRequest[key] && box.isConnected) pager.textContent = error.message;
    } finally {
        if (request === financeRequest[key] && box.isConnected) pager.removeAttribute('aria-busy');
    }
}

const loadingRow = cols => `<tr><td colspan="${cols}" class="px-4 py-8 text-center text-slate">Memuat data...</td></tr>`;
const pagedTable = (cols, id) => card(`<div class="overflow-x-auto"><table class="rtable w-full text-sm">${TH(cols)}<tbody id="${id}Rows">${loadingRow(cols.length)}</tbody></table></div>`);

function invoiceRows(list, role) {
  if (!list.length) return '<tr><td colspan="7" class="px-4 py-8 text-center text-slate">Tidak ada invoice.</td></tr>';
  return list.map(i=>{const d=daysTo(i.jto);return `<tr class="border-b border-line last:border-0 ${i.sisa>0&&d<0?'bg-bad/5':''}">${td(`<div class="font-medium">${esc(i.cust_nama||'-')}</div><div class="text-[11px] text-slate">PIC ${uName(i.pic)}</div>`)}${td(`<div class="font-mono text-xs">${esc(i.faktur||i.order_no||i.id)}</div><div class="text-[11px] text-slate">${esc(i.order_no||'')}${i.fp?' · FP '+esc(i.fp):''}</div>`)}${td(rp(i.jumlah),'text-right tabular')}${td(rp(i.sisa),'text-right tabular font-semibold '+(i.sisa>0?'text-bad':'text-ok'))}${td(`${dID(i.jto)}${i.sisa>0?` <span class="text-[11px] ${d<0?'text-bad':'text-slate'}">(${d<0?'telat '+(-d)+'h':d+'h'})</span>`:''}`,'whitespace-nowrap')}${td(badge(i.status)+(i.pending?'<div class="text-[10px] text-warn mt-0.5">⏳ verifikasi</div>':'')+(i.giro&&i.sisa>0?`<div class="text-[10px] text-info">giro ${dShort(i.giro)}</div>`:''))}
    ${td(`<div class="flex gap-1 justify-end">${['admin','owner'].includes(role)&&i.order?sbtn('Invoice','faktur:'+i.order):''}${i.sisa>0&&['admin','sales','owner'].includes(role)?sbtn('Bayar','pay:'+i.id,'bg-ok text-white'):''}${i.sisa>0?sbtn('WA','wa:'+i.id,'border border-ok/40 text-ok'):''}</div>`,'text-right')}</tr>`;}).join('');
}

function invoiceSummary(m) {
  const box = $('#invoiceSummary');
  if (!box || !m) return;
  const names = ['Belum JTO','1–30 hari','31–60 hari','> 60 hari'];
  box.innerHTML = `<div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">${stat('Total piutang',rp(m.total.sum),m.total.count+' invoice','bad')}${stat('Lewat JTO',rp(m.over.sum),m.over.count+' invoice','warn')}${stat('Giro belum cair',rp(m.giro.sum),'','info')}${stat('JTO ≤ 3 hari',m.soon,'invoice','warn')}</div>
  <div class="mb-5">${panel('Umur piutang (aging)',`<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">${m.aging.map((a,ix)=>`<div class="rounded-lg p-3 ${ix===0?'bg-ok/10':ix===1?'bg-warn/10':'bg-bad/10'}"><div class="text-xs text-slate">${names[ix]}</div><div class="font-display font-extrabold text-lg tabular">${rp(a.sum)}</div><div class="text-[11px] text-slate">${a.count} invoice</div></div>`).join('')}</div>`)}</div>`;
}

function mPiutang(role){
  const cols=['Pelanggan','Invoice','>Nilai','>Sisa','Jatuh tempo','Status',''];
  window.__after=()=>{
    loadPaged('inv-open','#invOpenRows','#invOpenPager','/demo/invoices',{section:'open'},1,list=>invoiceRows(list,role),data=>invoiceSummary(data.summary)).catch(logError);
    loadPaged('inv-closed','#invClosedRows','#invClosedPager','/demo/invoices',{section:'closed'},1,list=>invoiceRows(list,role)).catch(logError);
  };
  return `<div id="invoiceSummary" class="min-h-[8rem]"></div>
  ${sTitle('Invoice belum lunas')}${pagedTable(cols,'invOpen')}
  <nav id="invOpenPager" aria-label="Halaman invoice belum lunas" class="flex flex-wrap items-center justify-between gap-2 border border-line rounded-lg bg-paper mt-3 px-3 py-2 text-sm text-slate"></nav>
  <div class="mt-6">${sTitle('Lunas terbaru')}${pagedTable(cols,'invClosed')}
  <nav id="invClosedPager" aria-label="Halaman invoice lunas" class="flex flex-wrap items-center justify-between gap-2 border border-line rounded-lg bg-paper mt-3 px-3 py-2 text-sm text-slate"></nav></div>`;}

/* ===== VERIFIKASI PEMBAYARAN ===== */
function pendingRows(list) {
  if (!list.length) return '<tr><td colspan="6" class="px-4 py-8 text-center text-slate">Tidak ada pembayaran menunggu verifikasi.</td></tr>';
  return list.map(p=>`<tr class="border-b border-line last:border-0">${td(esc(p.cust_nama||'-'),'font-medium')}${td(esc(p.untuk),'font-mono text-xs')}${td(`<span class="capitalize">${p.metode}</span>${p.visit?`<div class="text-[11px] text-blue font-semibold">📍 ditagih saat kunjungan</div>`:''}${p.buktiImg?`<img src="${p.buktiImg}" class="h-12 rounded mt-1 border border-line">`:''}${p.giroCair?`<div class="text-[11px] text-slate">cair ${dShort(p.giroCair)}</div>`:''}${p.bukti?`<div class="text-[11px] text-ok">📎 ${esc(p.bukti)}</div>`:''}`)}${td(rp(p.jumlah),'text-right tabular font-semibold')}${td(`${dShort(p.tgl)}<br>${uName(p.diterima)}`,'text-xs text-slate')}${td(`<div class="flex gap-1 justify-end">${sbtn('✓ Uang masuk','kas-approve:'+p.id,'bg-ok text-white')}${sbtn('Tolak','kas-reject:'+p.id,'text-bad border border-bad/30')}</div>`,'text-right')}</tr>`).join('');
}

function verifiedRows(list) {
  if (!list.length) return '<div class="p-5 text-sm text-slate text-center">Belum ada.</div>';
  return list.map(p=>`<div class="flex justify-between items-center px-4 py-2.5 border-b border-line last:border-0 text-sm gap-2"><div><span class="font-medium">${esc(p.cust_nama||'-')}</span> <span class="text-xs text-slate">· ${p.metode} · ${dShort(p.tgl)}</span></div><div class="flex items-center gap-2"><span class="tabular text-ok font-semibold">${rp(p.jumlah)}</span><span class="text-[11px] text-ok">✓ ${uName(p.verifiedBy||p.diterima)}</span></div></div>`).join('');
}

function paymentSummary(m) {
  const box = $('#paymentSummary');
  if (!box || !m) return;
  box.innerHTML = `<div class="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-5">${stat('Menunggu verifikasi',m.pending_count,'cek mutasi rekening / uang fisik','warn')}${stat('Nilai pending',rp(m.pending_sum),'')}${stat('Kas masuk bulan ini',rp(m.kas_month),'terverifikasi','ok')}</div>`;
}

function mVerifikasi(role){
  window.__after=()=>{
    loadPaged('pay-pending','#payPendingRows','#payPendingPager','/demo/payments',{status:'pending'},1,pendingRows,data=>paymentSummary(data.summary)).catch(logError);
    loadPaged('pay-verified','#payVerifiedRows','#payVerifiedPager','/demo/payments',{status:'verified'},1,verifiedRows).catch(logError);
  };
  return `<div id="paymentSummary" class="min-h-[5rem]"></div>
  ${sTitle('Pembayaran menunggu verifikasi')}
  ${pagedTable(['Pelanggan','Untuk','Metode','>Jumlah','Diinput',''],'payPending')}
  <nav id="payPendingPager" aria-label="Halaman pembayaran menunggu verifikasi" class="flex flex-wrap items-center justify-between gap-2 border border-line rounded-lg bg-paper mt-3 px-3 py-2 text-sm text-slate"></nav>
  <div class="mt-6">${sTitle('Terverifikasi terbaru')}<div class="bg-paper border border-line rounded-xl overflow-hidden"><div id="payVerifiedRows"><div class="p-5 text-sm text-slate text-center">Memuat data...</div></div></div>
  <nav id="payVerifiedPager" aria-label="Halaman pembayaran terverifikasi" class="flex flex-wrap items-center justify-between gap-2 border border-line rounded-lg bg-paper mt-3 px-3 py-2 text-sm text-slate"></nav></div>`;}

/* ===== KEUANGAN ===== */
function mKeuangan(role){
  window.__after=()=>{const box=$('#financeReport');loadSummary('/demo/reports/finance',box,data=>{box.innerHTML=financeReport(data);}).catch(logError);};
  return `<div id="financeReport"><div role="status" class="rounded-xl border border-line bg-paper p-4 text-sm text-slate">Memuat laporan keuangan...</div></div>`;}
function financeReport(d){
  const omzetM=d.months.map(m=>[mLabel(m.ym),m.omzet]);
  const kasM=d.months.map(m=>[mLabel(m.ym),m.kas]);
  const now=d.months[d.months.length-1];
  const metC={cash:'#2F9E6B',transfer:'#D92E35',giro:'#D08A1E',cod:'#CF364C'};
  return `<div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">${stat('Omzet bulan ini (DPP)',rp(now.omzet),mthID())}${stat('PPN keluaran bulan ini',rp(d.ppn_month),S.settings.ppn+'% dari DPP','blue')}${stat('Kas masuk bulan ini',rp(now.kas),'terverifikasi','ok')}${stat('Piutang berjalan',rp(d.piutang),'','bad')}</div>
  <div class="grid lg:grid-cols-2 gap-4 mb-4">${panel('Tren omzet DPP (6 bulan)',vbars(omzetM,'#D92E35'))}${panel('Tren kas masuk (6 bulan)',vbars(kasM,'#2F9E6B'))}</div>
  <div class="grid lg:grid-cols-2 gap-4 mb-4">${panel('Omzet per brand (kumulatif)',hbars(d.brands.map(b=>[b.brand,b.total,bcol(b.brand)])))}${panel('Penerimaan per metode',donut(d.methods.map(m=>({l:m.metode[0].toUpperCase()+m.metode.slice(1),v:m.total,c:metC[m.metode]||'#62656E'}))))}</div>
  <div class="grid lg:grid-cols-2 gap-4">${panel('Pelanggan penyumbang omzet terbesar',hbars(d.top_customers.map(c=>[c.nama,c.total]),'#24272E'))}${panel('Pembayaran terbaru',`<div class="text-sm">${d.recent_payments.map(p=>`<div class="flex justify-between py-2 border-b border-line last:border-0 gap-2"><div><div class="font-medium">${esc(p.cust_nama||'-')}</div><div class="text-[11px] text-slate">${dID(p.tgl)} · ${esc(p.metode)}${p.status!=='verified'?' (belum diverifikasi)':''}</div></div><div class="tabular font-semibold ${p.status!=='verified'?'text-slate':'text-ok'}">${rp(p.jumlah)}</div></div>`).join('')}</div>`)}</div>
  <p class="text-xs text-slate mt-3">Omzet dihitung dari DPP (sebelum PPN) order yang sudah dikirim/selesai. Kas masuk hanya pembayaran yang sudah diverifikasi admin/owner.</p>`;}

/* ===== TARGET & BONUS ===== */
const loadingNote=t=>`<div role="status" class="rounded-xl border border-line bg-paper p-4 text-sm text-slate">${t}</div>`;
function mTarget(role){
  window.__after=()=>{const box=$('#targetBody');loadSummary('/demo/reports/sales-performance',box,d=>{box.innerHTML=targetCards(role,d);}).catch(logError);};
  return `${sTitle('Target & Bonus Sales · '+mthID())}<div id="targetBody">${loadingNote('Memuat target...')}</div>
  <div class="mt-4 bg-paper border border-line rounded-xl p-4 text-xs text-slate"><b class="text-ink">Rumus bonus:</b> omzet ≥100% & tagihan ≥90% → 0,5% omzet · omzet 80–99% → 0,25% · tagihan &lt;90% → bonus ×50%. Target diatur Owner di Pengaturan → Target.</div>`;}
function targetCards(role,d){let reps=S.users.filter(u=>u.role==='sales');if(role==='sales')reps=reps.filter(u=>u.id===S.me.id);
  const rows=reps.map(u=>{const t=S.targets.find(x=>x.sales===u.id)||{omzet:1,tagihan:1};const p=d.reps[u.id]||{};const omzet=p.omzet_month||0;const tagih=p.collected_month||0;const pO=omzet/(t.omzet||1),pT=tagih/(t.tagihan||1);
    const byB=['Hisense','Philips','Siemens'].map(b=>[b,p.brands_month?.[b]||0,bcol(b)]);
    return{u,t,omzet,tagih,pO,pT,byB,bonus:calcBonus(omzet,pO,pT)};});
  return `<div class="grid gap-3">${rows.map(r=>`<div class="bg-paper border border-line rounded-xl p-5"><div class="flex items-center justify-between mb-4 gap-3"><div class="font-display font-bold text-ink text-lg">${esc(r.u.nama)}</div><div class="text-right"><div class="text-xs text-slate">Estimasi bonus</div><div class="font-display font-extrabold text-xl ${r.bonus>0?'text-ok':'text-slate'} tabular">${rp(r.bonus)}</div></div></div><div class="grid sm:grid-cols-2 gap-4">${bar('Omzet (DPP)',r.omzet,r.t.omzet,r.pO)}${bar('Penagihan',r.tagih,r.t.tagihan,r.pT)}</div><div class="flex gap-4 mt-3 flex-wrap">${r.byB.map(b=>`<div class="text-xs">${bchip(b[0])} <b class="tabular">${rp(b[1])}</b></div>`).join('')}</div><div class="text-xs mt-3 ${r.pT>=.9?'text-ok':'text-warn'}">${r.pT>=.9?'✓ Syarat penagihan terpenuhi — bonus penuh.':'⚠ Bonus dipotong 50% bila penagihan < 90%.'}</div></div>`).join('')}</div>`;}
function calcBonus(o,pO,pT){let r=pO>=1?.005:pO>=.8?.0025:0;let b=o*r;if(pT<.9)b*=.5;return b;}
function bar(l,v,t,p){const pct=Math.min(100,Math.round(p*100));const c=p>=1?'bg-ok':p>=.8?'bg-blue':'bg-warn';return `<div><div class="flex justify-between text-xs mb-1 gap-3"><span class="text-slate">${l}</span><span class="font-semibold tabular">${rp(v)} / ${rp(t)} · ${pct}%</span></div><div class="h-2.5 rounded-full bg-cream overflow-hidden"><div class="h-full ${c}" style="width:${pct}%"></div></div></div>`;}

/* ===== ANALISA ===== */
function mAnalisa(role){tab=tab||'rekomendasi';
  const local={proyek:anProyek,kunjungan:kvAnalisa};
  const remote={rekomendasi:anReko,brand:anBrand,sku:anSku,pelanggan:anPelanggan,sales:anSales,tim:anTim};
  let body;
  if(local[tab])body=local[tab]();
  else{const draw=remote[tab],url=tab==='sales'?'/demo/reports/sales-performance':'/demo/reports/analysis?section='+tab;
    window.__after=()=>{const box=$('#analysisBody');loadSummary(url,box,d=>{box.innerHTML=draw(d);}).catch(logError);};
    body=`<div id="analysisBody">${loadingNote('Memuat analisa...')}</div>`;}
  return `${sTitle('Analisa Bisnis')}${tabs([['rekomendasi','Rekomendasi'],['brand','Brand & Kategori'],['sku','SKU & Stok'],['pelanggan','Pelanggan'],['proyek','Penawaran'],['sales','Sales'],['kunjungan','Kunjungan'],['tim','Operasional']],tab)}${body}`;}
function anReko(d){const recs=[];
  d.overdue.forEach(i=>{const c=cust(i.cust);recs.push({p:'Tinggi',t:`Tagih ${c.nama} — telat ${-daysTo(i.jto)} hari`,s:`Sisa ${rp(i.sisa)}. PIC ${uName(c.pic)} hubungi hari ini; ${i.giro?'giro cair '+dShort(i.giro):'minta komitmen tanggal bayar'}. Tahan order kredit baru sampai lunas.`,tone:'bad'});});
  lowStock().slice(0,5).forEach(p=>{const sold=d.sold[p.id]||0;recs.push({p:sold>0?'Tinggi':'Sedang',t:`PO ke principal ${p.brand}: ${p.nama}`,s:`Stok ${p.stok} ${p.satuan} (min ${p.min}), dipesan ${d.reserved[p.id]||0}. Terjual ${sold} ${p.satuan} dalam 6 bulan.`,tone:sold>0?'bad':'warn'});});
  S.quotes.filter(q=>['terkirim','nego'].includes(q.status)&&daysTo(q.berlaku)<=5).forEach(q=>recs.push({p:'Tinggi',t:`Closing ${q.no} · ${cust(q.cust).nama}`,s:`${rp(oSub(q))} untuk ${q.proyek}. Berlaku ${daysTo(q.berlaku)} hari lagi — dorong keputusan atau perpanjang.`,tone:'warn'}));
  S.customers.filter(c=>c.status==='aktif'&&c.last&&daysTo(c.last)<-30).forEach(c=>recs.push({p:'Sedang',t:`Repeat order: ${c.nama}`,s:`Sudah ${-daysTo(c.last)} hari tidak order. Tawarkan program aktif (${S.promos.filter(p=>p.aktif).map(p=>p.nama).join(', ')||'-'}).`,tone:'warn'}));
  S.users.filter(u=>u.role==='sales').forEach(u=>{const t=S.targets.find(x=>x.sales===u.id)||{omzet:1,tagihan:1};const om=d.reps[u.id]?.omzet_month||0;const tg=d.reps[u.id]?.collected_month||0;if(om/t.omzet>=.8&&tg/t.tagihan<.9)recs.push({p:'Tinggi',t:`Dampingi penagihan ${u.nama}`,s:`Omzet ${Math.round(om/t.omzet*100)}% tapi penagihan ${Math.round(tg/t.tagihan*100)}%.`,tone:'bad'});else if(om/t.omzet<.5)recs.push({p:'Sedang',t:`Bantu ${u.nama} kejar target`,s:`Baru ${Math.round(om/t.omzet*100)}% target. Pipeline penawaran: ${rp(pipeVal(q=>q.sales===u.id))}.`,tone:'warn'});});
  const ordered=new Set(d.ordered);const dead=S.products.filter(p=>p.stok>0&&!ordered.has(p.id)).sort((a,b)=>b.stok*b.harga-a.stok*a.harga).slice(0,3);
  if(dead.length)recs.push({p:'Info',t:'Stok tidak bergerak 6 bulan',s:dead.map(p=>`${p.sku} (${rp(p.stok*p.harga)})`).join(', ')+' — buat program atau tawarkan ke proyek.',tone:'info'});
  if(S.sjs.filter(s=>s.status==='perlu_assign').length)recs.push({p:'Sedang',t:'Surat jalan belum diatur',s:'Gabungkan SJ searah ke 1 trip agar hemat armada & BBM.',tone:'warn'});
  const rank={Tinggi:0,Sedang:1,Info:2};recs.sort((a,b)=>rank[a.p]-rank[b.p]);
  return `<p class="text-sm text-slate mb-3">Rekomendasi otomatis dari data terkini — urut dari yang paling mendesak.</p><div class="space-y-2">${recs.map(r=>`<div class="bg-paper border border-line rounded-xl p-4 flex gap-3"><span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded h-fit ${r.tone==='bad'?'bg-bad/15 text-bad':r.tone==='warn'?'bg-warn/15 text-warn':'bg-info/15 text-info'}">${r.p}</span><div><div class="font-semibold text-ink text-sm">${esc(r.t)}</div><div class="text-xs text-slate mt-0.5">${esc(r.s)}</div></div></div>`).join('')||empty('Semua terkendali.')}</div>`;}
function anBrand(d){const br=d.brands.map(x=>[x.brand,x.total,bcol(x.brand)]);const kt=d.categories.map(x=>[x.brand+' · '+x.kat,x.total,bcol(x.brand)]);
  const mg=['Hisense','Philips','Siemens'].map(b=>{const m=d.discounts[b]||{list:0,net:0};return [b,m.list?((1-m.net/m.list)*100):0,bcol(b)];});
  return `<div class="grid lg:grid-cols-2 gap-4 mb-4">${panel('Omzet per brand',hbars(br))}${panel('Rata-rata diskon riil dari pricelist',hbars(mg,'#D92E35',v=>v.toFixed(1)+'%')+'<p class="text-xs text-slate mt-2">Bandingkan dengan diskon dari principal untuk melihat margin tersisa per brand.</p>')}</div>${panel('Omzet per kategori',hbars(kt.slice(0,12)))}`;}
function anSku(d){const top=d.top.map(x=>[x.sku+' · '+x.n,x.total]);const qty=d.sold;
  const cover=S.products.filter(p=>qty[p.id]).map(p=>{const perM=qty[p.id]/6;return {p,perM,mo:perM?p.stok/perM:99};}).sort((a,b)=>a.mo-b.mo).slice(0,10);
  return `<div class="grid lg:grid-cols-2 gap-4">${panel('10 SKU terlaris (nilai)',hbars(top))}${panel('Ketahanan stok (bulan) — paling kritis',`<div class="divide-y divide-line">${cover.map(c=>`<div class="flex justify-between py-2 text-sm gap-2"><div><div class="font-medium">${esc(c.p.nama)}</div><div class="text-[11px] text-slate">rata² ${c.perM.toFixed(1)} ${c.p.satuan}/bln · stok ${c.p.stok}</div></div><b class="tabular ${c.mo<1?'text-bad':c.mo<2?'text-warn':'text-ok'}">${c.mo.toFixed(1)} bln</b></div>`).join('')}</div>`)}</div>`;}
function anPelanggan(d){const rows=S.customers.filter(c=>c.status==='aktif').map(c=>{const x=d.customers[c.id]||{};const omzet=x.omzet||0;const freq=x.orders||0;const pi=x.piutang||0;const late=!!x.overdue;return{c,omzet,freq,pi,sehat:late?'Perlu perhatian':pi>0?'Lancar':'Sehat',use:c.limit?pi/c.limit:0};}).sort((a,b)=>b.omzet-a.omzet);
  const tipe={};rows.forEach(r=>tipe[r.c.tipe]=(tipe[r.c.tipe]||0)+r.omzet);
  return `<div class="grid lg:grid-cols-2 gap-4 mb-4">${panel('Omzet per pelanggan',hbars(rows.slice(0,8).map(r=>[r.c.nama,r.omzet]),'#24272E'))}${panel('Omzet per tipe pelanggan',hbars(Object.entries(tipe).sort((a,b)=>b[1]-a[1]),'#CF364C'))}</div>
  ${table(['Pelanggan','PIC','>Omzet','Order','>Piutang','Pakai limit','Kesehatan kredit'],rows.map(r=>`<tr class="border-b border-line last:border-0">${td(esc(r.c.nama),'font-medium')}${td(uName(r.c.pic),'text-slate')}${td(rp(r.omzet),'text-right tabular font-semibold')}${td(r.freq+'x','text-center')}${td(rp(r.pi),'text-right tabular '+(r.pi>0?'text-bad':'text-ok'))}${td(r.c.limit?Math.round(r.use*100)+'%':'—','text-center')}${td(`<span class="text-[11px] px-2 py-0.5 rounded font-semibold ${r.sehat==='Sehat'?'bg-ok/15 text-ok':r.sehat==='Lancar'?'bg-warn/15 text-warn':'bg-bad/15 text-bad'}">${r.sehat}</span>`)}</tr>`).join(''))}`;}
function anProyek(){const q=S.quotes;const by={};q.forEach(x=>{const k=x.jenisProyek||'Lainnya';by[k]=by[k]||{n:0,v:0,w:0,l:0};by[k].n++;by[k].v+=oSub(x);if(x.status==='menang')by[k].w++;if(x.status==='kalah')by[k].l++;});
  const lost=q.filter(x=>x.status==='kalah');
  return `<div class="grid lg:grid-cols-2 gap-4 mb-4">${panel('Nilai penawaran per jenis proyek',hbars(Object.entries(by).map(([k,v])=>[k,v.v]).sort((a,b)=>b[1]-a[1]),'#D92E35'))}${panel('Funnel penawaran',hbars(['draft','terkirim','nego','menang','kalah'].map(s=>[STAT[s].t,q.filter(x=>x.status===s).reduce((a,x)=>a+oSub(x),0)]),'#24272E'))}</div>
  ${panel('Alasan kalah',lost.length?lost.map(x=>`<div class="py-2 border-b border-line last:border-0 text-sm"><b>${x.no}</b> · ${esc(cust(x.cust).nama)} · ${rp(oSub(x))}<div class="text-xs text-bad">${esc(x.alasan||'-')}</div></div>`).join(''):'<div class="text-sm text-slate">Belum ada.</div>')}`;}
function anSales(d){const rows=S.users.filter(u=>u.role==='sales').map(u=>{const x=d.reps[u.id]||{};const omzet=x.omzet_all||0;const tagih=x.collected_all||0;const qs=S.quotes.filter(q=>q.sales===u.id);const w=qs.filter(q=>q.status==='menang').length,l=qs.filter(q=>q.status==='kalah').length;return{u,omzet,tagih,vis:S.visits.filter(v=>v.sales===u.id).length,cust:x.customers||0,pipe:pipeVal(q=>q.sales===u.id),wr:w+l?Math.round(w/(w+l)*100)+'%':'—'};}).sort((a,b)=>b.omzet-a.omzet);
  return `<div class="mb-4">${panel('Omzet per sales (6 bulan)',hbars(rows.map(r=>[r.u.nama,r.omzet]),'#CF364C'))}</div>${table(['Sales','>Omzet','>Tertagih','>Pipeline','Win rate','Kunjungan','Pelanggan'],rows.map(r=>`<tr class="border-b border-line last:border-0">${td(esc(r.u.nama),'font-medium')}${td(rp(r.omzet),'text-right tabular')}${td(rp(r.tagih),'text-right tabular text-ok')}${td(rp(r.pipe),'text-right tabular text-blue')}${td(r.wr,'text-center')}${td(r.vis,'text-center')}${td(r.cust,'text-center')}</tr>`).join(''))}`;}
function anTim(d){const supir=S.users.filter(u=>u.role==='supir').map(u=>[u.nama,S.sjs.filter(s=>s.supir===u.id&&s.status==='selesai').length]);const chk=S.users.filter(u=>u.role==='checker').map(u=>[u.nama,S.sjs.filter(s=>s.checker===u.id&&s.cek).length+S.grns.filter(g=>g.checker===u.id).length]);
  const avgL=d.lead_days==null?'-':d.lead_days.toFixed(1);
  const n=(rows,unit)=>rows.map(c=>`<div class="flex justify-between py-1.5 text-sm border-b border-line last:border-0 gap-3"><span>${esc(c[0])}</span><b>${c[1]} ${unit}</b></div>`).join('')||'<div class="text-sm text-slate">Belum ada.</div>';
  return `<div class="grid sm:grid-cols-4 gap-3 mb-4">${stat('Rata² order → kirim',avgL+' hari','')}${stat('Trip aktif',new Set(S.sjs.filter(s=>s.trip&&s.status!=='selesai').map(s=>s.trip)).size,'')}${stat('Via ekspedisi',S.sjs.filter(s=>s.mode==='ekspedisi').length,'SJ')}${stat('Armada',S.vehicles.length,S.vehicles.filter(v=>v.status==='tersedia').length+' tersedia')}</div><div class="grid lg:grid-cols-2 gap-4">${panel('Pengantaran selesai per supir',n(supir,'SJ'))}${panel('Pengecekan per checker (muatan + GRN)',n(chk,'cek'))}</div>`;}

/* ===== PENGATURAN ===== */
function mPengaturan(role){tab=tab||'umum';
  return `${sTitle('Pengaturan')}${tabs([['umum','Perusahaan & Pajak'],['harga','Grup Harga & Hak'],['tim','Tim & Peran'],['mobil','Armada'],['target','Target Sales'],['piala','Piala'],['lain','TOP & Area'],...(role==='owner'?[['akses','Hak Akses']]:[])],tab)}${({umum:setUmum,harga:setHarga,tim:setTim,mobil:setMobil,target:setTarget,piala:setPiala,lain:setLain,akses:setAkses}[tab]||setUmum)()}
  <div class="mt-6 text-xs text-slate"></div>`;}
/* Hak akses per peran: tabel halaman × peran, disimpan di server. */
let AKSES=null;
function setAkses(){if(S.me.role!=='owner')return '';window.__after=loadAkses;return `<div id="aksesBox">${loadingBox('Memuat hak akses...')}</div>`;}
async function loadAkses(){const box=$('#aksesBox');if(!box)return;
  try{AKSES=await demoRequest('/demo/access');if(box.isConnected)box.innerHTML=aksesTable();}
  catch(error){if(box.isConnected)showRetry(box,error,()=>{box.innerHTML=loadingBox('Memuat hak akses...');loadAkses().catch(logError);});}}
function aksesTable(){const roles=AKSES.roles.filter(r=>r!=='owner');const lv=[['none','Tidak ada'],['view','Lihat'],['edit','Edit']];
  const rows=Object.entries(AKSES.pages).map(([k,label])=>`<tr class="border-b border-line last:border-0"><td class="py-2.5 pr-4 font-medium text-ink whitespace-nowrap">${esc(label)}</td>${roles.map(r=>`<td class="py-2 px-2"><select data-ak="${r}|${k}" aria-label="${esc(label)} untuk ${esc(ROLES[r].t)}" class="w-full min-w-[7rem] rounded-lg border border-line bg-cream px-2.5 py-1.5 text-sm">${lv.map(([v,t])=>`<option value="${v}" ${AKSES.matrix[r][k]===v?'selected':''}>${t}</option>`).join('')}</select></td>`).join('')}</tr>`).join('');
  return panel('Hak akses per peran',`<p class="text-sm text-slate mb-4">Atur halaman yang boleh dibuka tiap peran. <b>Lihat</b> hanya bisa membaca, <b>Edit</b> bisa menambah dan mengubah data. Owner selalu punya akses penuh.</p>
  <div class="overflow-x-auto -mx-1 px-1"><table class="w-full text-sm"><thead><tr class="text-xs text-slate border-b border-line"><th class="text-left py-2 pr-4">Halaman</th>${roles.map(r=>`<th class="text-left py-2 px-2">${esc(ROLES[r].t)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
  <div class="flex flex-wrap gap-2 mt-4"><button data-call="aksesSave" class="bg-navy text-white font-semibold py-2.5 px-4 rounded-lg text-sm">Simpan hak akses</button><span class="text-xs text-slate self-center">Perubahan berlaku saat pengguna memuat ulang halaman.</span></div>`);}
async function aksesSave(btn){const matrix={};$$('[data-ak]').forEach(el=>{const [r,k]=el.dataset.ak.split('|');(matrix[r]=matrix[r]||{})[k]=el.value;});
  btn.disabled=true;try{const res=await demoRequest('/demo/access',{method:'PUT',body:JSON.stringify({matrix})});AKSES.matrix=res.matrix;toast('Hak akses tersimpan');}
  catch(error){toast(error.message,'bad');}finally{btn.disabled=false;}}
function setUmum(){const s=S.settings;return `<div class="grid lg:grid-cols-2 gap-4">${panel('Identitas perusahaan (kop dokumen)',`${fld('Nama perusahaan',inp('st-nama','value="'+esc(s.perusahaan)+'"'))}${fld('Alamat usaha',inp('st-alamat','value="'+esc(s.alamatUsaha)+'"'))}<div class="grid grid-cols-2 gap-3">${fld('Telepon / WA',inp('st-telp','value="'+esc(s.telpUsaha)+'"'))}${fld('Email',inp('st-email','value="'+esc(s.email)+'"'))}</div>${fld('Rekening pembayaran',inp('st-bank','value="'+esc(s.bank)+'"'))}${fld('NPWP perusahaan',inp('st-npwp','value="'+esc(s.npwp)+'"'))}<button data-act="set-umum" class="bg-navy text-white font-semibold py-2.5 px-4 rounded-lg text-sm">Simpan</button>`)}
  ${panel('Pajak & kebijakan approval',`${fld('Tarif PPN (%)',inp('st-ppn','type=number step=0.01 value="'+s.ppn+'"'))}<p class="text-xs text-slate -mt-2 mb-3">Harga katalog = sebelum PPN. Tarif berlaku untuk order/penawaran baru.</p><label class="flex items-center gap-2 text-sm mb-4"><input id="st-kwa" type="checkbox" ${s.kreditWajibApproval?'checked':''} class="w-4 h-4"> Semua order kredit wajib approval Owner (meski dalam limit)</label><button data-act="set-pajak" class="bg-navy text-white font-semibold py-2.5 px-4 rounded-lg text-sm">Simpan</button>`)}</div>`;}
function setHarga(){const all=['owner','admin','sales'];return `<div class="grid lg:grid-cols-3 gap-4"><div class="lg:col-span-2">${panel('Grup harga — diskon standar dari pricelist (%)',`<div class="overflow-x-auto"><table class="w-full text-sm"><thead><tr class="text-xs text-slate border-b border-line"><th class="text-left py-2">Grup</th>${['Hisense','Philips','Siemens'].map(b=>`<th class="text-right py-2">${b}</th>`).join('')}</tr></thead><tbody>${S.settings.grup.map(g=>`<tr class="border-b border-line"><td class="py-2 font-medium">${esc(g.nama)}<div class="text-[11px] text-slate">${S.customers.filter(c=>c.grup===g.id).length} pelanggan</div></td>${['Hisense','Philips','Siemens'].map(b=>`<td class="py-2 text-right"><input data-gd="${g.id}|${b}" type="number" step="0.5" value="${g.disc[b]||0}" class="w-20 text-right rounded-lg border border-line bg-cream px-2 py-1 text-sm"></td>`).join('')}</tr>`).join('')}</tbody></table></div><button data-act="set-grup" class="mt-3 bg-navy text-white font-semibold py-2 px-4 rounded-lg text-sm">Simpan diskon</button><p class="text-xs text-slate mt-2">Harga jual otomatis = pricelist × (1 − diskon grup). Diskon di atas angka ini → wajib approval Owner.</p>`)}</div>
  ${panel('Siapa boleh ubah harga',`<p class="text-sm text-slate mb-3">Peran yang boleh ubah pricelist & mengetik harga net langsung tanpa approval.</p><div class="space-y-2">${all.map(r=>`<label class="flex items-center gap-2 text-sm"><input type="checkbox" data-act="prole-toggle:${r}" ${S.settings.priceRoles.includes(r)?'checked':''} class="w-4 h-4"> ${ROLES[r].t}</label>`).join('')}</div>`)}</div>`;}
function setTim(){return `${sTitle('Tim & Peran',S.me.role==='owner'?'<button data-call="userAdd" class="bg-blue text-white hover:bg-blue2 text-sm font-semibold px-3.5 py-2 rounded-lg whitespace-nowrap">+ Tambah Pengguna</button>':'')}<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">${Object.entries(ROLES).map(([k,r])=>`<div class="bg-paper border border-line rounded-xl p-3 flex gap-3"><div class="w-8 h-8 rounded-full ${r.c} shrink-0"></div><div><div class="font-semibold text-sm">${r.t} <span class="text-xs text-slate">(${S.users.filter(u=>u.role===k).length})</span></div><div class="text-xs text-slate">${r.d}</div></div></div>`).join('')}</div>
  ${table(['Nama','Username','Peran',''],S.users.map(u=>`<tr class="border-b border-line last:border-0">${td(esc(u.nama)+(NONAKTIF.has(u.id)?' <span class="text-[11px] font-semibold text-bad bg-bad/10 rounded px-1.5 py-0.5">Nonaktif</span>':''),'font-medium')}${td(esc(u.user),'font-mono text-xs')}${td(ROLES[u.role].t)}${td(`<div class="flex flex-wrap gap-1 justify-end">${S.me.role==='owner'?`<button data-call="pwUser" data-arg="${esc(u.id)}" class="text-xs font-semibold border border-line text-ink hover:bg-cream rounded-md px-2.5 py-1 whitespace-nowrap">${u.id===S.me.id?'Ganti password':'Buat password baru'}</button>${u.id===S.me.id?'':`<button data-call="userStatus" data-arg="${esc(u.id)}" class="text-xs font-semibold border border-line text-ink hover:bg-cream rounded-md px-2.5 py-1 whitespace-nowrap">${NONAKTIF.has(u.id)?'Aktifkan':'Nonaktifkan'}</button><button data-call="userDelete" data-arg="${esc(u.id)}" class="text-xs font-semibold border border-bad/30 text-bad hover:bg-cream rounded-md px-2.5 py-1 whitespace-nowrap">Hapus</button>`}`:''}</div>`,'text-right')}</tr>`).join(''))}`;}
function pwField(id,label,auto){return `<div class="mb-3"><label for="${id}" class="text-xs font-semibold text-slate block mb-1">${label}</label><input id="${id}" type="password" autocomplete="${auto}" class="w-full rounded-lg border border-line bg-cream px-3 py-2 text-sm"></div>`;}
function pwForm(crmId){
  const other=crmId&&crmId!==S.me.id?S.users.find(u=>u.id===crmId):null;
  if(other){pwReset(other);return;}
  modal('Ganti password',`<form id="pw-form" novalidate>
    ${pwField('pw-cur','Password saat ini','current-password')}
    ${pwField('pw-new','Password baru (minimal 8 karakter)','new-password')}
    ${pwField('pw-new2','Ulangi password baru','new-password')}
    <label class="flex items-center gap-2 text-xs text-slate mb-3"><input id="pw-show" type="checkbox"> Tampilkan password</label>
    <div id="pw-err" role="alert" class="text-xs text-bad min-h-[1rem] mb-2"></div>
    <div class="flex gap-2"><button type="button" data-call="close" class="flex-1 border border-line rounded-lg py-2.5 font-semibold">Batal</button><button type="submit" class="flex-1 bg-navy text-white rounded-lg py-2.5 font-semibold">Simpan password</button></div></form>`);
  $('#pw-show').onchange=e=>['pw-cur','pw-new','pw-new2'].forEach(i=>{const el=document.getElementById(i);if(el)el.type=e.target.checked?'text':'password';});
  $('#pw-form').onsubmit=e=>{e.preventDefault();pwSave(e.target.querySelector('button[type=submit]')).catch(logError);};
  $('#pw-cur').focus();
}
function pwShown(title,username,password){
  modal(title,`<p class="text-sm text-slate mb-3">Catat atau kirim sekarang. Setelah ditutup, password ini tidak bisa dilihat lagi.</p>
    <div class="text-xs text-slate">Username</div><div class="font-mono mb-2">${esc(username)}</div>
    <div class="text-xs text-slate">Password</div><div class="font-mono text-xl select-all break-all bg-cream border border-line rounded-lg px-3 py-2 mb-4">${esc(password)}</div>
    <button type="button" data-call="close" class="w-full bg-navy text-white rounded-lg py-2.5 font-semibold">Selesai</button>`);
}
/* Owner menambah akun anggota tim; password dibuat server dan tampil satu kali. */
function userForm(){
  const box='w-full rounded-lg border border-line bg-cream px-3 py-2 text-sm';
  modal('Tambah Pengguna',`<form id="user-form" novalidate>
    ${fld('Nama',`<input id="us-name" maxlength="100" autocomplete="off" class="${box}">`)}
    ${fld('Username (untuk login)',`<input id="us-user" maxlength="30" autocomplete="off" autocapitalize="none" placeholder="mis. sari" class="${box}">`)}
    ${fld('Peran',`<select id="us-role" class="${box}">${Object.entries(ROLES).map(([k,r])=>`<option value="${k}" ${k==='sales'?'selected':''}>${r.t} · ${r.d}</option>`).join('')}</select>`)}
    ${pwField('pw-cur','Password Anda','current-password')}
    <div id="pw-err" role="alert" class="text-xs text-bad min-h-[1rem] mb-2"></div>
    <div class="flex gap-2"><button type="button" data-call="close" class="flex-1 border border-line rounded-lg py-2.5 font-semibold">Batal</button><button type="submit" class="flex-1 bg-navy text-white rounded-lg py-2.5 font-semibold">Buat akun</button></div></form>`);
  $('#user-form').onsubmit=async e=>{
    e.preventDefault();
    const button=e.target.querySelector('button[type=submit]'),err=$('#pw-err');
    const body={name:$('#us-name').value.trim(),username:$('#us-user').value.trim().toLowerCase(),role:$('#us-role').value,current_password:$('#pw-cur').value};
    if(!body.name||!body.username||!body.current_password){err.textContent='Isi nama, username, dan password Anda.';return;}
    button.disabled=true;err.textContent='';
    try{
      const result=await demoRequest('/demo/users',{method:'POST',body:JSON.stringify(body)});
      S.users.push(result.user);renderModule();
      pwShown(`Akun ${esc(result.user.nama)} dibuat`,result.user.user,result.password);
    }catch(error){err.textContent=error.message;button.disabled=false;}
  };
  $('#us-name').focus();
}
/* Nonaktifkan, aktifkan, atau hapus akun; selalu minta password Owner. */
function userChange(id,remove){
  const user=S.users.find(u=>u.id===id),activate=NONAKTIF.has(id);
  const [label,note]=remove?['Hapus akun','Akun dihapus permanen. Hanya bisa untuk akun yang belum punya data apa pun.']
    :activate?['Aktifkan','Akun ini bisa login lagi.']
    :['Nonaktifkan','Akun langsung keluar dan tidak bisa login. Nama dan riwayatnya tetap ada, dan bisa diaktifkan lagi. Pelanggannya tetap atas nama akun ini sampai dipindahkan.'];
  modal(`${label} · ${esc(user.nama)}`,`<form id="user-form" novalidate><p class="text-sm text-slate mb-3">${note}</p>
    ${pwField('pw-cur','Password Anda','current-password')}
    <div id="pw-err" role="alert" class="text-xs text-bad min-h-[1rem] mb-2"></div>
    <div class="flex gap-2"><button type="button" data-call="close" class="flex-1 border border-line rounded-lg py-2.5 font-semibold">Batal</button><button type="submit" class="flex-1 ${remove||!activate?'bg-red':'bg-navy'} text-white rounded-lg py-2.5 font-semibold">${label}</button></div></form>`);
  $('#user-form').onsubmit=async e=>{
    e.preventDefault();
    const button=e.target.querySelector('button[type=submit]'),err=$('#pw-err'),mine=$('#pw-cur').value;
    if(!mine){err.textContent='Isi password Anda.';return;}
    button.disabled=true;err.textContent='';
    try{
      const url=`/demo/users/${encodeURIComponent(id)}`;
      await demoRequest(remove?url:url+'/status',{method:remove?'DELETE':'PUT',body:JSON.stringify(remove?{current_password:mine}:{current_password:mine,active:activate})});
      if(remove)S.users=S.users.filter(u=>u.id!==id);
      else if(activate)NONAKTIF.delete(id);
      else NONAKTIF.add(id);
      closeModal();renderModule();toast(remove?'Akun dihapus':activate?'Akun diaktifkan':'Akun dinonaktifkan');
    }catch(error){err.textContent=error.message;button.disabled=false;}
  };
  $('#pw-cur').focus();
}
/* Owner membuatkan password baru untuk anggota tim: wajib password Owner, hasilnya tampil satu kali. */
function pwReset(user){
  modal(`Password baru ${esc(user.nama)}`,`<form id="pw-form" novalidate>
    <p class="text-sm text-slate mb-3">Sistem membuat password baru untuk <b>${esc(user.nama)}</b> (${esc(user.user)}) dan menampilkannya satu kali. Password lamanya tidak berlaku lagi dan akunnya dikeluarkan.</p>
    ${pwField('pw-cur','Password Anda','current-password')}
    <div id="pw-err" role="alert" class="text-xs text-bad min-h-[1rem] mb-2"></div>
    <div class="flex gap-2"><button type="button" data-call="close" class="flex-1 border border-line rounded-lg py-2.5 font-semibold">Batal</button><button type="submit" class="flex-1 bg-navy text-white rounded-lg py-2.5 font-semibold">Buat password</button></div></form>`);
  $('#pw-form').onsubmit=async e=>{
    e.preventDefault();
    const button=e.target.querySelector('button[type=submit]'),err=$('#pw-err'),mine=$('#pw-cur').value;
    if(!mine){err.textContent='Isi password Anda.';return;}
    button.disabled=true;err.textContent='';
    try{
      const result=await demoRequest(`/demo/users/${encodeURIComponent(user.id)}/password`,{method:'POST',body:JSON.stringify({current_password:mine})});
      pwShown(`Password baru ${esc(user.nama)}`,user.user,result.password);
    }catch(error){err.textContent=error.message;button.disabled=false;}
  };
  $('#pw-cur').focus();
}
async function pwSave(button){
  const err=$('#pw-err');
  const cur=document.getElementById('pw-cur'),pw=$('#pw-new').value,pw2=$('#pw-new2').value;
  err.textContent='';
  if(!cur.value){err.textContent='Isi password saat ini.';return;}
  if(pw.length<8){err.textContent='Password baru minimal 8 karakter.';return;}
  if(pw!==pw2){err.textContent='Ulangi password baru dengan sama persis.';return;}
  button.disabled=true;
  try{
    await demoRequest('/demo/password',{method:'POST',body:JSON.stringify({current_password:cur.value,password:pw,password_confirmation:pw2})});
    closeModal();toast('Password Anda diganti');
  }catch(error){err.textContent=error.message;button.disabled=false;}
}
function setMobil(){return `${sTitle('Armada',btn('+ Tambah Mobil','veh-new',BP))}<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">${S.vehicles.map(v=>`<div class="bg-paper border border-line rounded-xl p-4"><div class="flex justify-between items-start gap-3"><div><div class="font-semibold font-mono">${esc(v.plat)}</div><div class="text-xs text-slate">${esc(v.jenis)} · ${esc(v.kapasitas||'-')}</div></div><span class="text-xs px-2 py-0.5 rounded ${v.status==='tersedia'?'bg-ok/15 text-ok':'bg-warn/15 text-warn'}">${v.status}</span></div><div class="flex gap-2 mt-3">${sbtn('Edit','veh-edit:'+v.id)}${sbtn(v.status==='tersedia'?'Set dipakai':'Set tersedia','veh-toggle:'+v.id)}${sbtn('Hapus','veh-del:'+v.id,'text-bad border border-bad/30')}</div></div>`).join('')}</div>`;}
function setTarget(){return `${sTitle('Target Sales Bulanan')}${table(['Sales','>Target omzet (DPP)','>Target tagihan',''],S.users.filter(u=>u.role==='sales').map(u=>{const t=S.targets.find(x=>x.sales===u.id)||{omzet:0,tagihan:0};return `<tr class="border-b border-line last:border-0">${td(esc(u.nama),'font-medium')}${td(rp(t.omzet),'text-right tabular')}${td(rp(t.tagihan),'text-right tabular')}${td(sbtn('Edit','target-edit:'+u.id),'text-right')}</tr>`;}).join(''))}`;}
function setLain(){const chips=(arr,del,fmt=x=>x)=>arr.map(t=>`<span class="bg-cream border border-line rounded-lg px-3 py-1.5 text-sm flex items-center gap-2">${esc(fmt(t))}<button data-act="${del}:${encodeURIComponent(t)}" class="text-bad text-xs">✕</button></span>`).join('');
  return `<div class="grid lg:grid-cols-2 gap-4">${panel('Opsi TOP (hari)',`<div class="flex flex-wrap gap-2 mb-3">${chips(S.settings.topOptions,'top-del',t=>t==0?'Cash':t+' hari')}</div><div class="flex gap-2"><input id="top-new" type="number" placeholder="mis. 120" class="w-28 rounded-lg border border-line bg-cream px-3 py-1.5 text-sm"><button data-act="top-add" class="bg-navy text-white text-sm font-semibold px-3 rounded-lg">+ Tambah</button></div>`)}
  ${panel('Area / rute pengiriman',`<div class="flex flex-wrap gap-2 mb-3">${chips(S.settings.area,'area-del')}</div><div class="flex gap-2"><input id="area-new" placeholder="mis. Bangkinang" class="flex-1 rounded-lg border border-line bg-cream px-3 py-1.5 text-sm"><button data-act="area-add" class="bg-navy text-white text-sm font-semibold px-3 rounded-lg">+ Tambah</button></div>`)}
  ${panel('Tipe pelanggan',`<div class="flex flex-wrap gap-2 mb-3">${chips(S.settings.tipeCust,'tipe-del')}</div><div class="flex gap-2"><input id="tipe-new" placeholder="mis. Instansi Pemerintah" class="flex-1 rounded-lg border border-line bg-cream px-3 py-1.5 text-sm"><button data-act="tipe-add" class="bg-navy text-white text-sm font-semibold px-3 rounded-lg">+ Tambah</button></div>`)}
  ${panel('Jenis proyek',`<div class="flex flex-wrap gap-2 mb-3">${chips(S.settings.jenisProyek,'jp-del')}</div><div class="flex gap-2"><input id="jp-new" placeholder="mis. Bandara" class="flex-1 rounded-lg border border-line bg-cream px-3 py-1.5 text-sm"><button data-act="jp-add" class="bg-navy text-white text-sm font-semibold px-3 rounded-lg">+ Tambah</button></div>`)}</div>`;}
/* ===== ACTIONS ===== */
﻿const tablePages = new WeakMap();
const TABLE_PAGE_SIZE = 20;

function paginationControls(page, lastPage, total, first, last) {
    const button = (label, target, disabled) => `<button type="button" data-page="${target}" ${disabled ? 'disabled' : ''} class="rounded-lg border border-line px-3 py-1.5 font-semibold disabled:opacity-40">${label}</button>`;
    return `<span>${total ? `${first}–${last} dari ${total}` : '0 hasil'}</span>
        <div class="flex items-center gap-2">${button('Sebelumnya', page - 1, page <= 1)}
        <span>Halaman ${page} dari ${lastPage}</span>
        ${button('Berikutnya', page + 1, page >= lastPage)}</div>`;
}

function paginateTables() {
    for (const table of document.querySelectorAll('table[data-paginate]')) {
        const rows = Array.from(table.tBodies[0].rows);
        const existing = tablePages.get(table);
        if (existing?.firstRow === rows[0] && existing?.length === rows.length) continue;
        existing?.controls.remove();
        if (rows.length <= TABLE_PAGE_SIZE) continue;

        const controls = document.createElement('nav');
        controls.className = 'flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 py-2 text-sm text-slate';
        controls.setAttribute('aria-label', 'Halaman tabel');
        table.parentElement.after(controls);
        const last = Math.ceil(rows.length / TABLE_PAGE_SIZE);
        const show = page => {
            const start = (page - 1) * TABLE_PAGE_SIZE;
            rows.forEach((row, index) => { row.hidden = index < start || index >= start + TABLE_PAGE_SIZE; });
            controls.innerHTML = paginationControls(page, last, rows.length, start + 1, Math.min(start + TABLE_PAGE_SIZE, rows.length));
        };
        controls.onclick = event => {
            const button = event.target.closest('button[data-page]');
            if (button && !button.disabled) show(Number(button.dataset.page));
        };
        tablePages.set(table, {firstRow: rows[0], length: rows.length, controls});
        show(1);
    }
}


/* Di ponsel tabel daftar tampil sebagai kartu; tiap sel diberi label dari judul kolomnya. */
function labelTables(){$$('table.rtable').forEach(t=>{const h=[...t.querySelectorAll('thead th')].map(th=>th.textContent.trim());t.querySelectorAll('tbody tr').forEach(tr=>{let i=0;[...tr.children].forEach(c=>{if(!c.hasAttribute('data-label'))c.setAttribute('data-label',h[i]||'');i+=+(c.getAttribute('colspan')||1);});});});}
function bindActions(){labelTables();paginateTables();$$('[data-act]').forEach(b=>{const c=b.dataset.act.split(':')[0];if(!actAllowed(c)){if(b.tagName==='INPUT'||b.tagName==='SELECT')b.disabled=true;else if(b.tagName==='BUTTON')b.hidden=true;}if(b.type==='checkbox'){b.onchange=e=>{e.stopPropagation();handleAct(b.dataset.act);};}else{b.onclick=e=>{e.stopPropagation();handleAct(b.dataset.act);};}});$$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;renderModule();});}
const reR=(m,t='ok')=>{save();closeModal();if(m)toast(m,t);render();};
function chipAdd(key,inputId,num){const raw=$('#'+inputId).value.trim();const v=num?+raw:raw;if((num&&v>0||!num&&v)&&!S.settings[key].includes(v)){S.settings[key].push(v);if(num)S.settings[key].sort((a,b)=>a-b);save();render();}}
function chipDel(key,arg,num){const v=num?+decodeURIComponent(arg):decodeURIComponent(arg);S.settings[key]=S.settings[key].filter(x=>x!==v);save();render();}
/* Data yang dibaca sebuah aksi; diambil dulu bila belum ada. */
function actionNeeds(cmd,arg){const sjOrder=()=>({orders:[sjById(arg).order]});
  switch(cmd){
    case 'penjualan-new':case 'order-new':case 'quote-new':case 'quote-edit':case 'quote-order':case 'stok-card':case 'trip-new':case 'plan-new':case 'visit-end':return {active:true};
    case 'cust-view':return {active:true,customer:arg};
    case 'order-view':return {active:true,orders:[arg]};
    case 'order-approve':case 'order-cancel':case 'sj-create':case 'faktur':return {orders:[arg]};
    case 'sj-print':case 'kirim-selesai':return sjOrder();
    case 'muat-cek':case 'trip-kirim':return {orders:groupOf(arg).map(s=>s.order)};
    case 'quote-view':return {orders:[quoteById(arg).orderId]};
    case 'pay':case 'wa':return {invoices:[arg]};
    case 'kas-approve':case 'kas-reject':return {payments:[arg]};
    case 'visit-view':{const v=S.visits.find(x=>x.id===arg);return v?{active:true,visit:arg,orders:[v.orderId]}:null;}
    case 'sn-find':{const sn=$('#snQ').value.trim().toLowerCase();const u=S.units.find(x=>x.sn.toLowerCase()===sn);return u?{orders:[sjById(u.sj).order]}:null;}
  }
  return null;}
function withRecords(needs,action){
  if(recordsReady(needs)){action();return;}
  modal('Memuat data',`<div id="recordsLoading">${loadingBox('Memuat data...')}</div>`);const box=$('#recordsLoading');
  // Bila dialog ditutup sebelum data datang, aksinya dibatalkan.
  ensureRecords(needs).then(()=>{if(!box.isConnected)return;closeModal();action();},error=>{if(box.isConnected)showRetry(box,error,()=>{closeModal();withRecords(needs,action);});});}
function handleAct(a){const i=a.indexOf(':');const cmd=i<0?a:a.slice(0,i),arg=i<0?'':a.slice(i+1);
  if(!actAllowed(cmd)){toast('Akses Anda di halaman ini hanya lihat.','warn');return;}
  withRecords(actionNeeds(cmd,arg),()=>runAct(cmd,arg));}
function runAct(cmd,arg){
  if(visitAct(cmd,arg))return;
  switch(cmd){
    case 'go':if(!can(arg))return;route=arg;tab='';closeModal();render();return;
    case 'penjualan-new':return orderForm(null);
    case 'quote-new':return quoteForm(null);
    case 'cust-new':return custForm(null);
    case 'cust-edit':return custForm(arg);
    case 'cust-view':return custView(arg);
    case 'cust-approve':{const c=cust(arg);c.status='aktif';reR('Pelanggan '+c.nama+' disetujui aktif');return;}
    case 'order-new':return orderForm(arg||null);
    case 'order-view':return orderView(arg);
    case 'order-approve':{const o=ordById(arg);o.status='disetujui';o.approvedBy=S.me.id;reR('Order '+o.no+' disetujui → admin buat surat jalan');return;}
    case 'order-cancel':{const o=ordById(arg);ask('Batalkan order '+o.no+'?',()=>{o.status='batal';reR('Order dibatalkan','warn');});return;}
    case 'sofilter':soFilter=arg;renderModule();return;
    case 'sj-create':return sjCreate(arg);
    case 'sj-print':return sjPrint(arg);
    case 'sj-edit':return sjEdit(arg);
    case 'trip-new':return tripForm();
    case 'trip-kirim':return tripKirim(arg);
    case 'muat-cek':return muatCek(arg);
    case 'kirim-foto':{const s=sjById(arg);fakeFoto('Foto tiba di lokasi',n=>{(s.foto=s.foto||[]).push({name:n,ts:nowTS()});reR('Foto pengantaran tersimpan');});return;}
    case 'kirim-selesai':return serahTerima(arg);
    case 'faktur':return fakturPrint(arg);
    case 'pay':return payForm(arg);
    case 'wa':return waForm(arg);
    case 'kas-approve':{const p=S.payments.find(x=>x.id===arg);p.status='verified';p.verifiedBy=S.me.id;recalcInvoices();reR('Pembayaran diverifikasi — piutang diperbarui');return;}
    case 'kas-reject':{ask('Tolak & hapus input pembayaran ini?',()=>{S.payments=S.payments.filter(x=>x.id!==arg);recalcInvoices();reR('Pembayaran ditolak','warn');});return;}
    case 'prod-new':return prodForm(null);
    case 'prod-edit':return prodForm(arg);
    case 'stok-card':return stokCard(arg);
    case 'opname':return opnameForm(arg);
    case 'kat-brand':katF={q:'',brand:arg,kat:'',jenis:''};tab='produk';renderModule();return;
    case 'kat-new':return katForm(null);
    case 'kat-edit':return katForm(arg);
    case 'csv-import':return csvImport();
    case 'csv-export':return csvExport();
    case 'stok-low':stokF.low=!stokF.low;renderModule();return;
    case 'grn-new':return grnForm();
    case 'grn-check':return grnCheck(arg);
    case 'sn-find':{const v=$('#snQ').value.trim();if(v){$('#snRes').innerHTML=snCard(v);bindActions();}return;}
    case 'sn-try':{$('#snQ').value=arg;handleAct('sn-find');return;}
    case 'claim-new':return claimForm(arg||'');
    case 'claim-upd':return claimUpd(arg);
    case 'quote-view':return quoteView(arg);
    case 'quote-edit':return quoteForm(arg);
    case 'quote-print':return quotePrint(arg);
    case 'quote-approve':{const q=quoteById(arg);q.hargaOk=true;q.approvedBy=S.me.id;reR('Harga '+q.no+' disetujui — sales bisa kirim penawaran');return;}
    case 'quote-status':{const[id,st]=arg.split('|');const q=quoteById(id);if(st==='kalah'){return lostForm(id);}q.status=st;reR(q.no+' → '+STAT[st].t);return;}
    case 'quote-order':{const q=quoteById(arg);closeModal();return orderForm(q.cust,q.id);}
    case 'promo-new':return promoForm();
    case 'promo-toggle':{const p=S.promos.find(x=>x.id===arg);p.aktif=!p.aktif;reR('Program '+(p.aktif?'diaktifkan':'dinonaktifkan'));return;}
    case 'promo-del':{ask('Hapus program ini?',()=>{S.promos=S.promos.filter(p=>p.id!==arg);reR('Program dihapus','warn');});return;}
    case 'set-umum':{const g=i=>$('#'+i).value;Object.assign(S.settings,{perusahaan:g('st-nama'),alamatUsaha:g('st-alamat'),telpUsaha:g('st-telp'),email:g('st-email'),bank:g('st-bank'),npwp:g('st-npwp')});save();toast('Identitas perusahaan disimpan');return;}
    case 'set-pajak':{S.settings.ppn=+$('#st-ppn').value||0;S.settings.kreditWajibApproval=$('#st-kwa').checked;save();toast('Pengaturan pajak & approval disimpan');return;}
    case 'set-grup':{$$('[data-gd]').forEach(e=>{const[g,b]=e.dataset.gd.split('|');S.settings.grup.find(x=>x.id===g).disc[b]=+e.value||0;});save();toast('Diskon grup harga disimpan');render();return;}
    case 'prole-toggle':{const set=new Set(S.settings.priceRoles);if(set.has(arg))set.delete(arg);else set.add(arg);S.settings.priceRoles=[...set];save();toast('Hak ubah harga diperbarui');return;}
    case 'veh-new':return vehForm(null);
    case 'veh-edit':return vehForm(arg);
    case 'veh-toggle':{const v=S.vehicles.find(x=>x.id===arg);v.status=v.status==='tersedia'?'dipakai':'tersedia';save();render();return;}
    case 'veh-del':{ask('Hapus mobil ini?',()=>{S.vehicles=S.vehicles.filter(v=>v.id!==arg);reR('Mobil dihapus','warn');});return;}
                case 'target-edit':return targetForm(arg);
    case 'top-add':return chipAdd('topOptions','top-new',true);
    case 'top-del':return chipDel('topOptions',arg,true);
    case 'area-add':return chipAdd('area','area-new');
    case 'area-del':return chipDel('area',arg);
    case 'tipe-add':return chipAdd('tipeCust','tipe-new');
    case 'tipe-del':return chipDel('tipeCust',arg);
    case 'jp-add':return chipAdd('jenisProyek','jp-new');
    case 'jp-del':return chipDel('jenisProyek',arg);
  }
}

/* ---- Pelanggan ---- */
let custKtp=null,custNpwp=null;
function custForm(id){window.__visitCust=null;const c=id?cust(id):null;custKtp=c&&c.ktpFoto?c.ktpFoto.name:null;custNpwp=c&&c.npwpFoto?c.npwpFoto.name:null;
  const so=S.users.filter(u=>u.role==='sales'&&(!NONAKTIF.has(u.id)||u.id===c?.pic)).map(u=>[u.id,u.nama]);const v=k=>c?esc(c[k]||''):'';
  modal(id?'Edit Pelanggan':'Daftar Pelanggan Baru',`<div class="bg-skysoft text-blue2 text-xs rounded-lg p-2.5 mb-4">Wajib foto <b>KTP pemilik</b> atau <b>NPWP perusahaan</b> (untuk faktur pajak & verifikasi kredit). Limit & TOP diusulkan sales lalu disetujui Owner.</div>
    ${fld('Nama toko / perusahaan',inp('f-nama','value="'+v('nama')+'"'))}
    <div class="grid sm:grid-cols-3 gap-3">${fld('Tipe',sel('f-tipe',S.settings.tipeCust.map(k=>[k,k]),c?c.tipe:S.settings.tipeCust[0]))}${fld('Grup harga',sel('f-grup',S.settings.grup.map(g=>[g.id,g.nama]),c?c.grup:'dealer'))}${fld('Area',sel('f-area',S.settings.area.map(k=>[k,k]),c?c.area:''))}</div>
    ${fld('Alamat',inp('f-alamat','value="'+v('alamat')+'"'))}
    <div class="grid sm:grid-cols-3 gap-3">${fld('Nama kontak / PIC',inp('f-kontak','value="'+v('kontak')+'"'))}${fld('No. HP / WA',inp('f-hp','value="'+v('hp')+'"'))}${fld('Email',inp('f-email','value="'+v('email')+'"'))}</div>
    <div class="grid sm:grid-cols-3 gap-3">${fld('Sales PIC',sel('f-pic',so,c?c.pic:(S.me.role==='sales'?S.me.id:so[0][0])))}${fld('No. NPWP',inp('f-npwp','value="'+v('npwp')+'"'))}${fld('No. KTP pemilik',inp('f-ktp','value="'+v('ktp')+'"'))}</div>
    <div class="grid grid-cols-2 gap-3">${uploadBox('f-ktpfoto','Foto KTP',custKtp)}${uploadBox('f-npwpfoto','Foto NPWP',custNpwp)}</div>
    <div class="grid grid-cols-2 gap-3">${fld('Usul limit kredit (Rp)',inp('f-limit','type=number value='+(c?c.limit:0)))}${fld('Usul TOP',sel('f-top',S.settings.topOptions.map(t=>[t,t==0?'Cash':t+' hari']),c?c.top:0))}</div>
    ${id?'':`<div class="text-xs font-semibold text-slate mb-1">Piala follow-up</div>${tierPicker('f-tier','gold',Object.assign({platinum:1,gold:7,silver:14,bronze:30},S.settings.piala))}`}
    <button data-call="saveCust" data-arg="${id||''}" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg mt-1">${id?'Simpan Perubahan':'Daftarkan'}</button>`,{wide:true});
  $('#f-ktpfoto').onchange=e=>{if(e.target.files[0]){custKtp=e.target.files[0].name;$('#f-ktpfoto-n').textContent='✓ '+custKtp;}};
  $('#f-npwpfoto').onchange=e=>{if(e.target.files[0]){custNpwp=e.target.files[0].name;$('#f-npwpfoto-n').textContent='✓ '+custNpwp;}};}
function saveCust(id){const g=i=>$('#'+i).value.trim();if(!g('f-nama')){toast('Nama wajib diisi','warn');return;}if(!custKtp&&!custNpwp){toast('Upload foto KTP atau NPWP','warn');return;}
  const data={nama:g('f-nama'),tipe:g('f-tipe'),grup:g('f-grup'),area:g('f-area'),alamat:g('f-alamat'),kontak:g('f-kontak'),hp:g('f-hp'),email:g('f-email'),pic:g('f-pic'),npwp:g('f-npwp')||'-',ktp:g('f-ktp')||'-',ktpFoto:custKtp?{name:custKtp,ts:nowTS()}:null,npwpFoto:custNpwp?{name:custNpwp,ts:nowTS()}:null,limit:+g('f-limit')||0,top:+g('f-top')||0};
  if(id){Object.assign(cust(id),data);reR('Pelanggan diperbarui');return;}
  const own=S.me.role==='owner',tier=document.querySelector('input[name=f-tier]:checked').value;const nc=Object.assign({id:uid('c'),status:own?'aktif':'prospek',last:null},data);S.customers.unshift(nc);if(window.__visitCust){const v=S.visits.find(x=>x.id===window.__visitCust);if(v){v.cust=nc.id;nc.lastVisit=v.tgl;if(v.cin&&v.cin.lok)nc.lok=v.cin.lok;}window.__visitCust=null;}
  reR(own?'Pelanggan aktif & siap order':'Terdaftar — menunggu persetujuan Owner',own?'ok':'info');tierPut(nc.id,tier,'').catch(logError);}
function custView(id){const c=cust(id),his=S.orders.filter(o=>o.cust===id).sort((a,b)=>b.tgl.localeCompare(a.tgl)),qs=S.quotes.filter(q=>q.cust===id),un=S.units.filter(u=>u.cust===id);
  const I=(l,v)=>`<div><div class="text-xs text-slate">${l}</div><div>${v}</div></div>`;
  modal(esc(c.nama),`<div class="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm mb-4">${I('Tipe · area',esc(c.tipe)+' · '+esc(c.area))}${I('Grup harga',esc(grupOf(c).nama))}${I('Sales PIC',uName(c.pic))}${I('Kontak',esc(c.kontak||'-')+'<br>'+esc(c.hp||'')+(c.email?'<br>'+esc(c.email):''))}${I('Limit / TOP',(c.limit?rp(c.limit):'—')+' · '+(c.top?c.top+' hari':'Cash'))}${I('Piutang',`<b class="${custOverdue(id)?'text-bad':custPiutang(id)>0?'text-warn':'text-ok'}">${rp(custPiutang(id))}</b>`)}${I('NPWP / KTP',esc(c.npwp||'-')+'<br>'+esc(c.ktp||'-'))}${I('Dokumen',(c.ktpFoto?'🪪 KTP ✓ ':'')+(c.npwpFoto?'📄 NPWP ✓':''))}${I('Unit ber-SN terpasang',un.length+' unit')}</div>
    <div class="grid sm:grid-cols-2 gap-4"><div><h4 class="font-semibold text-sm mb-2">Riwayat order (${his.length})</h4><div class="max-h-48 overflow-y-auto text-sm">${his.map(o=>`<div class="flex justify-between py-1.5 border-b border-line gap-2"><span class="font-mono text-xs">${o.no} · ${dShort(o.tgl)}</span><span class="tabular text-xs">${rp(oTotal(o))} ${badge(o.status)}</span></div>`).join('')||'<div class="text-slate">Belum ada.</div>'}</div></div>
    <div><h4 class="font-semibold text-sm mb-2">Penawaran (${qs.length})</h4><div class="max-h-48 overflow-y-auto text-sm">${qs.map(q=>`<div class="flex justify-between py-1.5 border-b border-line gap-2"><span class="text-xs"><span class="font-mono">${q.no}</span> · ${esc(q.proyek)}</span>${badge(q.status)}</div>`).join('')||'<div class="text-slate">Belum ada.</div>'}</div></div></div>
    <div id="fuCust" class="mt-4 border-t border-line pt-4">${loadingBox('Memuat follow-up...')}</div>
    <div class="flex gap-2 mt-4 flex-wrap">${c.status==='prospek'&&S.me.role==='owner'?`<button data-call="act" data-arg="cust-approve:${id}" class="flex-1 bg-ok text-white font-semibold py-2.5 rounded-lg">Setujui pelanggan</button>`:''}${['sales','admin','owner'].includes(S.me.role)&&c.status==='aktif'?`<button data-call="closeAct" data-arg="order-new:${id}" class="flex-1 bg-blue text-white font-semibold py-2.5 rounded-lg">+ Sales Order</button><button data-call="quoteFor" data-arg="${id}" class="flex-1 bg-navy text-white font-semibold py-2.5 rounded-lg">+ Penawaran</button>`:''}${c.hp?`<a target="_blank" rel="noopener" href="https://wa.me/${waNum(c.hp)}" class="flex-1 text-center border border-ok/40 text-ok font-semibold py-2.5 rounded-lg">WhatsApp</a>`:''}</div>`,{wide:true});fuCustomer(id).catch(logError);}
const waNum=h=>{let d=String(h||'').replace(/\D/g,'');if(d.startsWith('0'))d='62'+d.slice(1);return d;};

/* ---- Editor item (dipakai SO & penawaran) ---- */
let ED={items:[],cust:null,mode:'order',quote:null};
const allowDisc=it=>{let d=ED.cust?stdDisc(ED.cust,it.brand):0;if(ED.quote){const q=quoteById(ED.quote);if(q.hargaOk!==false){const qi=(q.items||[]).find(x=>x.pid===it.pid);if(qi)d=Math.max(d,qi.d);}}return d;};
function edRender(){const box=$('#itemBox');if(!box)return;const lockH=!canPrice();
  box.innerHTML=ED.items.map((it,i)=>{const p=prod(it.pid);const av=it.pid?avail(it.pid):0;const over=it.pid&&it.d>allowDisc(it)+0.001;const shortS=ED.mode==='order'&&it.pid&&it.q>av;
    return `<div class="border border-line rounded-lg p-2.5 mb-2 bg-paper"><div class="grid grid-cols-12 gap-2 items-end"><input data-row-sku="${i}" aria-label="Barang atau SKU" list="skuList" value="${esc(it.sku || '')}" placeholder="Ketik nama atau SKU" class="col-span-12 sm:col-span-6 min-w-0 rounded-lg border border-line bg-cream px-2 py-1.5 text-sm">
      <label class="col-span-4 sm:col-span-2 text-xs text-slate">Jumlah<input type="number" min="0" value="${it.q}" data-call="edSet" data-on="input" data-i="${i}" data-k="q" class="w-full rounded-lg border border-line bg-cream px-2 py-1.5 text-sm"></label>
      <label class="col-span-3 sm:col-span-1 text-xs text-slate">Diskon (%)<input type="number" step="0.5" value="${+(+it.d).toFixed(2)}" data-call="edSet" data-on="input" data-i="${i}" data-k="d" class="w-full rounded-lg border ${over?'border-warn bg-warn/10':'border-line bg-cream'} px-2 py-1.5 text-sm"></label>
      <label class="col-span-4 sm:col-span-2 text-xs text-slate">Harga net<input type="number" value="${it.h}" ${lockH?'readonly':''} data-call="edSet" data-on="change" data-i="${i}" data-k="h" class="w-full rounded-lg border ${lockH?'border-line bg-line/40 text-slate':'border-blue bg-cream'} px-2 py-1.5 text-sm"></label>
      <button type="button" aria-label="Hapus baris barang" data-call="edDel" data-i="${i}" class="col-span-1 text-bad text-lg min-h-8">✕</button></div>
      ${it.pid?`<div class="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] mt-1.5 text-slate"><span>${bchip(p.brand)}</span><span>Pricelist ${rp(it.list)}/${p.satuan}</span><span>Std grup ${allowDisc(it)}%</span>${ED.mode==='order'?`<span class="${shortS?'text-bad font-semibold':'text-ok'}">Stok tersedia ${av}</span>`:''}<span class="ml-auto font-semibold text-ink">Subtotal ${rp(it.q*it.h)}</span></div>${over?'<div class="text-[11px] text-warn mt-0.5">⚠ Diskon di atas standar → butuh approval Owner</div>':''}${shortS?'<div class="text-[11px] text-bad mt-0.5">⚠ Stok kurang — order tetap bisa masuk (inden), SJ menunggu barang datang</div>':''}`:''}</div>`;}).join('')||'<div class="text-sm text-slate p-3 border border-dashed border-line rounded-lg mb-2">Belum ada barang. Ketik SKU di atas atau klik "+ Tambah baris".</div>';
  box.querySelectorAll('[data-row-sku]').forEach(input=>bindSkuInput(input,p=>edPick(Number(input.dataset.rowSku),p)));
  edTot();}
function edPick(i,p){const it=ED.items[i];it.pid=p.id;it.sku=p.sku;it.n=p.nama;it.brand=p.brand;it.kat=p.kat;it.list=p.harga;it.d=ED.cust?stdDisc(ED.cust,p.brand):0;it.h=Math.round(p.harga*(1-it.d/100));edRender();}
function edSet(i,k,v){const it=ED.items[i];v=+v||0;if(k==='q')it.q=v;if(k==='d'){it.d=v;it.h=Math.round(it.list*(1-v/100));}if(k==='h'){it.h=v;it.d=it.list?+((1-v/it.list)*100).toFixed(2):0;}
  if(k==='q'){edTot();const r=$('#itemBox').children[i];if(r){const s=r.querySelector('.ml-auto');if(s)s.textContent='Subtotal '+rp(it.q*it.h);}return;}
  if(k==='d'){const r=$('#itemBox').children[i];if(r){r.querySelectorAll('input')[2].value=it.h;const s=r.querySelector('.ml-auto');if(s)s.textContent='Subtotal '+rp(it.q*it.h);}edTot();return;}edRender();}
function edAddSku(p){const existing=ED.items.find(item=>item.pid===p.id);if(existing){existing.q+=1;edRender();}else{ED.items=ED.items.filter(item=>item.pid);ED.items.push({pid:'',q:1,d:0,h:0,list:0});edPick(ED.items.length-1,p);}$('#ed-sku').value='';$('#ed-sku').focus();}
function edCust(cid){ED.cust=cid;ED.items.forEach(it=>{if(it.pid){it.d=stdDisc(cid,it.brand);it.h=Math.round(it.list*(1-it.d/100));}});edRender();}
function edTot(){const items=ED.items.filter(i=>i.pid);const sub=items.reduce((s,i)=>s+(i.q||0)*(i.h||0),0);const ppnOn=$('#ed-ppn')?$('#ed-ppn').checked:true;const ppn=ppnOn?Math.round(sub*S.settings.ppn/100):0;
  const e=$('#ed-tot');if(e)e.innerHTML=`<div class="flex justify-between text-sm gap-3"><span class="text-slate">Subtotal (DPP)</span><span class="tabular">${rp(sub)}</span></div><div class="flex justify-between text-sm gap-3"><span class="text-slate">PPN ${ppnOn?S.settings.ppn+'%':'(tidak dikenakan)'}</span><span class="tabular">${rp(ppn)}</span></div><div class="flex justify-between font-display font-extrabold text-lg mt-1 gap-3"><span>Total</span><span class="tabular">${rp(sub+ppn)}</span></div>`;
  const pr=matchPromo(items,sub);const pe=$('#ed-promo');if(pe)pe.innerHTML=pr?`<div class="bg-red/5 border border-red/20 rounded-lg p-2 text-sm text-reddim mb-2">🎁 ${esc(pr.nama)}: ${esc(pr.text)}</div>`:'';}
function edBlock(){return `<div class="flex items-center justify-between mb-1 gap-2 flex-wrap"><div class="text-xs font-semibold text-slate">Barang</div><div class="flex gap-2 items-center"><input id="ed-sku" aria-label="Cari atau pindai SKU" list="skuList" placeholder="Scan / ketik SKU + Enter" class="w-60 max-w-full rounded-lg border border-line bg-cream px-2.5 py-1.5 text-xs font-mono"><datalist id="skuList"></datalist></div></div><p id="ed-sku-status" role="status" class="mb-1 text-xs text-slate"></p><div id="itemBox" class="mb-2"></div><button type="button" data-call="edAdd" class="text-xs font-semibold text-blue mb-3">+ Tambah baris</button>`;}
function bindSkuInput(input, onPick) {
    let timer;
    let suggestions;
    let sequence = 0;
    let picking = false;
    const list = $('#skuList');
    const status = $('#ed-sku-status');

    input.onfocus = () => { list.replaceChildren(); };
    input.oninput = () => {
        const term = input.value.trim();
        const request = ++sequence;
        clearTimeout(timer);
        suggestions?.abort();
        list.replaceChildren();
        status.textContent = '';
        if (term.length < 2) return;

        timer = setTimeout(async () => {
            if (!input.isConnected || document.activeElement !== input) return;
            suggestions = new AbortController();
            status.textContent = 'Mencari barang?';
            try {
                const result = await demoRequest('/demo/catalog/lookup?' + new URLSearchParams({q: term}), {signal: suggestions.signal});
                if (!input.isConnected || request !== sequence || document.activeElement !== input) return;
                list.innerHTML = result.data.map(p => `<option value="${esc(p.sku)}">${esc(p.nama)}</option>`).join('');
                status.textContent = result.data.length ? '' : 'Barang tidak ditemukan.';
            } catch (error) {
                if (input.isConnected && request === sequence && error.name !== 'AbortError') status.textContent = error.message;
            }
        }, 250);
    };

    const pick = async () => {
        const sku = input.value.trim();
        if (!sku || picking) return;
        picking = true;
        clearTimeout(timer);
        suggestions?.abort();
        const request = ++sequence;
        status.textContent = 'Memeriksa SKU?';
        try {
            await saves;
            const result = await demoRequest('/demo/catalog/lookup?' + new URLSearchParams({sku}));
            if (!input.isConnected || request !== sequence) return;
            if (!result.data) {
                status.textContent = 'SKU tidak ditemukan.';
                return;
            }
            if (!prod(result.data.id).id) {
                status.textContent = 'SKU baru tersedia. Muat ulang CRM untuk memperbarui data.';
                return;
            }
            status.textContent = '';
            list.replaceChildren();
            onPick(result.data);
        } catch (error) {
            if (input.isConnected && request === sequence) status.textContent = error.message;
        } finally {
            picking = false;
        }
    };
    input.onkeydown = event => {
        if (event.key === 'Enter') {
            event.preventDefault();
            pick().catch(logError);
        }
    };
    input.onchange = () => {
        if (Array.from(list.options).some(option => option.value === input.value)) pick().catch(logError);
    };
}

function edBind(){bindSkuInput($('#ed-sku'),edAddSku);const pp=$('#ed-ppn');if(pp)pp.onchange=edTot;edRender();}
function matchPromo(items,total){for(const p of S.promos.filter(x=>x.aktif)){const inScope=i=>p.scope==='Semua'||i.brand===p.scope||i.kat===p.scope;const base=items.filter(inScope).reduce((s,i)=>s+i.q*i.h,0);if(base>0&&base>=p.min){if(p.tipe==='cashback')return{nama:p.nama,text:'Cashback '+rp(base*p.nilai/100),val:base*p.nilai/100,tipe:p.tipe};if(p.tipe==='diskon')return{nama:p.nama,text:'Diskon '+rp(base*p.nilai/100)+' (dipotong di invoice)',val:base*p.nilai/100,tipe:p.tipe};return{nama:p.nama,text:p.ket||'Hadiah',val:0,tipe:p.tipe};}}return null;}

/* ---- Sales Order ---- */
function orderForm(cid,qid){window.__visitOrder=null;const q=qid?quoteById(qid):null;
  const co=S.customers.filter(c=>c.status==='aktif'&&(S.me.role!=='sales'||c.pic===S.me.id)).map(c=>[c.id,c.nama]);if(!co.length){toast('Belum ada pelanggan aktif','warn');return;}
  cid=cid||co[0][0];const c=cust(cid);
  ED={items:q?JSON.parse(JSON.stringify(q.items)):[],cust:cid,mode:'order',quote:qid||null};
  modal(q?'Sales Order dari '+q.no:'Sales Order Baru',`${q?`<div class="bg-ok/10 text-ok text-xs rounded-lg p-2.5 mb-3">Item & harga diambil dari penawaran <b>${q.no}</b> (${esc(q.proyek)}). ${q.hargaOk!==false?'Harga sudah disetujui.':''}</div>`:''}
    <div class="grid sm:grid-cols-2 gap-3">${fld('Pelanggan',sel('o-cust',co,cid,q?'disabled':''))}${fld('Nama proyek / referensi PO',inp('o-proyek','value="'+esc(q?q.proyek:'')+'" placeholder="opsional"'))}</div>
    <div id="o-info" class="text-xs text-slate -mt-1 mb-3"></div>
    ${edBlock()}
    <div class="grid sm:grid-cols-3 gap-3">${fld('Pembayaran',sel('o-bayar',[['kredit','Kredit (TOP)'],['transfer','Transfer'],['cash','Cash'],['cod','COD (bayar saat terima)']],c.top?'kredit':'transfer'))}${fld('Tgl minta kirim',inp('o-kirim','type=date value='+addDays(today(),1)))}${fld('No. PO pelanggan',inp('o-po','placeholder="opsional"'))}</div>
    ${fld('Alamat pengiriman',inp('o-alamat','value="'+esc(c.alamat||'')+'"'))}
    <div class="grid grid-cols-2 gap-3">${fld('Penerima',inp('o-penerima','value="'+esc(c.kontak||c.nama||'')+'"'))}${fld('HP penerima',inp('o-hp','value="'+esc(c.hp||'')+'"'))}</div>
    <label class="flex items-center gap-2 text-sm mb-2"><input id="ed-ppn" type="checkbox" ${q&&q.ppn===false?'':'checked'} class="w-4 h-4"> Kenakan PPN ${S.settings.ppn}%</label>
    <div id="ed-promo"></div><div id="ed-tot" class="bg-cream rounded-lg p-3 mb-3"></div>
    <button data-call="saveOrder" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Simpan Sales Order</button>`,{xl:true});
  const info=()=>{const cc=cust($('#o-cust').value);$('#o-info').innerHTML=`Grup harga <b>${esc(grupOf(cc).nama)}</b> · Limit ${cc.limit?rp(cc.limit):'—'} · TOP ${cc.top?cc.top+' hari':'Cash'} · Piutang <b class="${custOverdue(cc.id)?'text-bad':''}">${rp(custPiutang(cc.id))}</b>${custOverdue(cc.id)?' <span class="text-bad">(ada yang telat)</span>':''}`;};
  $('#o-cust').onchange=e=>{const cc=cust(e.target.value);edCust(cc.id);$('#o-alamat').value=cc.alamat||'';$('#o-penerima').value=cc.kontak||cc.nama;$('#o-hp').value=cc.hp||'';$('#o-bayar').value=cc.top?'kredit':'transfer';info();};
  info();edBind();if(!ED.items.length){ED.items.push({pid:'',q:1,d:0,h:0,list:0});edRender();}}
function approvalReasons(c,items,bayar,total){const r=[];
  if(bayar==='kredit'){if(!c.top)r.push('Pelanggan belum punya TOP kredit');if(c.limit&&custPiutang(c.id)+total>c.limit)r.push(`Melebihi limit kredit (${rp(custPiutang(c.id)+total)} > ${rp(c.limit)})`);if(custOverdue(c.id))r.push('Ada piutang lewat jatuh tempo');if(S.settings.kreditWajibApproval)r.push('Kebijakan: order kredit wajib approval');}
  if(!canPrice()&&items.some(it=>it.d>allowDisc(it)+0.001))r.push('Harga di bawah standar grup (diskon tambahan)');
  return r;}
function saveOrder(){const g=i=>$('#'+i).value;const cid=g('o-cust');const c=cust(cid);const items=ED.items.filter(i=>i.pid&&i.q>0).map(i=>({pid:i.pid,sku:i.sku,n:i.n,brand:i.brand,kat:i.kat,q:i.q,list:i.list,d:i.d,h:i.h}));if(!items.length){toast('Pilih minimal 1 barang','warn');return;}
  const ppn=$('#ed-ppn').checked;const sub=items.reduce((s,i)=>s+i.q*i.h,0);const total=sub+(ppn?Math.round(sub*S.settings.ppn/100):0);const bayar=g('o-bayar');
  const reasons=S.me.role==='owner'?[]:approvalReasons(c,items,bayar,total);const pr=matchPromo(items,sub);
  const o={id:uid('o'),no:'SO-'+(S.seq.so++),cust:cid,sales:c.pic||S.me.id,tgl:today(),status:reasons.length?'baru':'disetujui',bayar,items,proyek:g('o-proyek'),po:g('o-po'),alamat:g('o-alamat'),penerima:g('o-penerima'),hp:g('o-hp'),kirim:g('o-kirim'),foto:[],retur:[],approval:reasons,approvedBy:reasons.length?null:S.me.id,sjId:null,promo:pr?{nama:pr.nama,val:pr.val,tipe:pr.tipe}:null,faktur:null,ppn,ppnRate:S.settings.ppn,quote:ED.quote};
  if(ED.quote){const q=quoteById(ED.quote);q.status='menang';q.orderId=o.id;}if(window.__visitOrder){const v=S.visits.find(x=>x.id===window.__visitOrder);if(v){o.visit=v.id;v.orderId=o.id;if(v.hasil!=='deal')v.hasil='deal';}window.__visitOrder=null;}
  S.orders.unshift(o);c.last=today();route='penjualan';soFilter='semua';
  reR(reasons.length?`${o.no} masuk — perlu approval Owner (${reasons.length} alasan)`:`${o.no} disetujui otomatis — siap dibuatkan surat jalan`,reasons.length?'warn':'ok');}
function itemsTable(items,showStock){return `<div class="overflow-x-auto"><table class="w-full text-sm mb-3"><thead><tr class="text-[11px] uppercase text-slate border-b border-line"><th class="text-left py-1.5 pr-3">Barang</th><th class="text-right px-2 whitespace-nowrap">Qty</th><th class="text-right px-2 whitespace-nowrap">Pricelist</th><th class="text-right px-2 whitespace-nowrap">Disk</th><th class="text-right px-2 whitespace-nowrap">Harga net</th><th class="text-right pl-2 whitespace-nowrap">Subtotal</th></tr></thead><tbody>${items.map(i=>{const p=prod(i.pid);return `<tr class="border-b border-line align-top"><td class="py-1.5 pr-3 min-w-[10rem]"><div>${esc(i.n)}</div><div class="text-[11px] text-slate"><span class="font-mono">${esc(i.sku||'')}</span> · ${esc(i.kat||'')}${showStock?` · <span class="${avail(i.pid)+i.q<i.q||p.stok<i.q?'text-bad':'text-ok'}">stok ${p.stok}</span>`:''}</div></td><td class="text-right tabular py-1.5 px-2 whitespace-nowrap">${i.q} ${p.satuan||''}</td><td class="text-right tabular text-slate px-2 whitespace-nowrap">${rp(i.list)}</td><td class="text-right tabular px-2 whitespace-nowrap ${i.d>stdDiscFor(i)+0.001?'text-warn font-semibold':'text-slate'}">${(+i.d).toFixed(1)}%</td><td class="text-right tabular px-2 whitespace-nowrap">${rp(i.h)}</td><td class="text-right tabular font-semibold pl-2 whitespace-nowrap">${rp(i.q*i.h)}</td></tr>`;}).join('')}</tbody></table></div>`;}
let _stdC=null;const stdDiscFor=i=>_stdC?stdDisc(_stdC,i.brand):0;
const totBox=o=>`<div class="ml-auto w-full sm:max-w-xs text-sm space-y-1"><div class="flex justify-between gap-3"><span class="text-slate">Subtotal (DPP)</span><span class="tabular">${rp(oSub(o))}</span></div><div class="flex justify-between gap-3"><span class="text-slate">PPN ${o.ppn?(o.ppnRate||S.settings.ppn)+'%':'—'}</span><span class="tabular">${rp(oPPN(o))}</span></div><div class="flex justify-between font-display font-extrabold text-lg gap-3"><span>Total</span><span class="tabular">${rp(oTotal(o))}</span></div></div>`;
function orderView(id){const o=ordById(id),c=cust(o.cust),r=S.me.role;_stdC=o.cust;
  modal(o.no+' · '+esc(c.nama),`<div class="flex justify-between items-center mb-3 flex-wrap gap-2"><div>${badge(o.status)} <span class="text-xs text-slate">${dID(o.tgl)} · sales ${uName(o.sales)}</span>${o.faktur?` · <span class="font-mono text-xs">${o.faktur}</span>`:''}${o.quote?` · <span class="text-xs text-slate">dari ${quoteById(o.quote).no}</span>`:''}</div><div class="text-xs uppercase font-semibold ${o.bayar==='kredit'?'text-warn':'text-ok'}">${o.bayar}${o.bayar==='kredit'?' · TOP '+(c.top||0)+' hari':''}</div></div>
    ${o.status==='baru'&&o.approval&&o.approval.length?`<div class="bg-warn/10 border border-warn/30 rounded-lg p-3 mb-3 text-sm"><div class="font-semibold text-warn mb-1">Butuh approval Owner karena:</div><ul class="list-disc ml-5 text-ink">${o.approval.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
    ${itemsTable(o.items,['baru','disetujui','surat_jalan'].includes(o.status))}<div class="flex">${totBox(o)}</div>
    ${o.promo?`<div class="bg-red/5 border border-red/20 rounded-lg p-2 text-sm text-reddim my-3">🎁 ${esc(o.promo.nama)}${o.promo.val?': '+rp(o.promo.val):''}</div>`:''}
    <div class="grid sm:grid-cols-2 gap-2 text-sm bg-cream rounded-lg p-3 mt-3"><div><div class="text-xs text-slate">Proyek / PO</div>${esc(o.proyek||'-')}${o.po?' · PO '+esc(o.po):''}</div><div><div class="text-xs text-slate">Kirim ke</div>${esc(o.alamat||'-')}</div><div><div class="text-xs text-slate">Penerima</div>${esc(o.penerima||'-')} · ${esc(o.hp||'')}</div><div><div class="text-xs text-slate">Minta kirim · Surat jalan</div>${dID(o.kirim)} · ${o.sjId?sjById(o.sjId).no:'-'}</div></div>
    <div class="flex gap-2 mt-4 flex-wrap">${o.status==='baru'&&r==='owner'?`<button data-call="closeAct" data-arg="order-approve:${id}" class="flex-1 bg-ok text-white font-semibold py-2.5 rounded-lg">✓ Setujui</button>`:''}${o.status==='disetujui'&&['admin','owner'].includes(r)?`<button data-call="closeAct" data-arg="sj-create:${id}" class="flex-1 bg-navy text-white font-semibold py-2.5 rounded-lg">Buat Surat Jalan</button>`:''}${['admin','owner'].includes(r)&&o.status!=='batal'?`<button data-call="closeAct" data-arg="faktur:${id}" class="flex-1 border border-line font-semibold py-2.5 rounded-lg">${SHIPPED.includes(o.status)?'Cetak Invoice':'Cetak Proforma'}</button>`:''}${['baru','disetujui'].includes(o.status)&&['admin','owner'].includes(r)?`<button data-call="closeAct" data-arg="order-cancel:${id}" class="border border-bad/30 text-bad font-semibold py-2.5 px-4 rounded-lg">${o.status==='baru'&&r==='owner'?'Tolak':'Batalkan'}</button>`:''}</div>`,{wide:true});}

/* ---- Penawaran ---- */
function quoteForm(id,cid){const q=id?quoteById(id):null;const co=S.customers.filter(c=>c.status!=='nonaktif'&&(S.me.role!=='sales'||c.pic===S.me.id)).map(c=>[c.id,c.nama+(c.status==='prospek'?' (prospek)':'')]);if(!co.length){toast('Belum ada pelanggan','warn');return;}
  cid=q?q.cust:(cid||co[0][0]);ED={items:q?JSON.parse(JSON.stringify(q.items)):[],cust:cid,mode:'quote',quote:null};
  modal(q?'Edit Penawaran '+q.no:'Penawaran Harga Proyek',`<div class="grid sm:grid-cols-2 gap-3">${fld('Pelanggan',sel('q-cust',co,cid))}${fld('Nama proyek',inp('q-proyek','value="'+esc(q?q.proyek:'')+'" placeholder="mis. Ruko 3 lantai Batam Centre"'))}</div>
    <div class="grid sm:grid-cols-3 gap-3">${fld('Jenis proyek',sel('q-jenis',S.settings.jenisProyek.map(x=>[x,x]),q?q.jenisProyek:''))}${fld('Berlaku sampai',inp('q-berlaku','type=date value='+(q?q.berlaku:addDays(today(),14))))}${fld('Kenakan PPN',`<label class="flex items-center gap-2 text-sm py-2"><input id="ed-ppn" type="checkbox" ${q&&q.ppn===false?'':'checked'} class="w-4 h-4"> PPN ${S.settings.ppn}%</label>`)}</div>
    ${edBlock()}${fld('Catatan / syarat khusus',inp('q-cat','value="'+esc(q?q.catatan:'')+'" placeholder="mis. franco site, termin 30-70, dsb."'))}
    <div id="ed-promo"></div><div id="ed-tot" class="bg-cream rounded-lg p-3 mb-3"></div>
    <button data-call="saveQuote" data-arg="${id||''}" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Simpan Penawaran</button>`,{xl:true});
  $('#q-cust').onchange=e=>edCust(e.target.value);edBind();if(!ED.items.length){ED.items.push({pid:'',q:1,d:0,h:0,list:0});edRender();}}
function saveQuote(id){const g=i=>$('#'+i).value;const items=ED.items.filter(i=>i.pid&&i.q>0).map(i=>({pid:i.pid,sku:i.sku,n:i.n,brand:i.brand,kat:i.kat,q:i.q,list:i.list,d:i.d,h:i.h}));if(!items.length){toast('Pilih minimal 1 barang','warn');return;}if(!g('q-proyek')){toast('Isi nama proyek','warn');return;}
  const cid=g('q-cust');const extra=items.some(it=>it.d>stdDisc(cid,it.brand)+0.001);const hargaOk=canPrice()||!extra;
  const data={cust:cid,proyek:g('q-proyek'),jenisProyek:g('q-jenis'),berlaku:g('q-berlaku'),items,ppn:$('#ed-ppn').checked,catatan:g('q-cat'),hargaOk};
  if(id){Object.assign(quoteById(id),data);}else S.quotes.unshift(Object.assign({id:uid('q'),no:'QT-'+(S.seq.qt++),sales:cust(cid).pic||S.me.id,tgl:today(),status:'draft',orderId:null},data));
  route='penawaran';reR(hargaOk?'Penawaran disimpan — siap dicetak & dikirim':'Penawaran disimpan — diskon tambahan menunggu approval Owner',hargaOk?'ok':'warn');}
function quoteView(id){const q=quoteById(id),c=cust(q.cust),r=S.me.role;_stdC=q.cust;const open=['draft','terkirim','nego'].includes(q.status);const qo=Object.assign({ppnRate:S.settings.ppn},q);
  const B=(t,a,c)=>`<button data-call="closeAct" data-arg="${a}" class="flex-1 min-w-[140px] ${c} font-semibold py-2.5 rounded-lg text-sm">${t}</button>`;
  modal(q.no+' · '+esc(c.nama),`<div class="flex justify-between items-start mb-3 flex-wrap gap-2"><div><div class="font-semibold">${esc(q.proyek)}</div><div class="text-xs text-slate">${esc(q.jenisProyek||'')} · ${dID(q.tgl)} · berlaku s/d ${dID(q.berlaku)} · sales ${uName(q.sales)}</div></div>${badge(q.status)}</div>
    ${q.hargaOk===false?`<div class="bg-warn/10 border border-warn/30 rounded-lg p-3 mb-3 text-sm text-warn">Ada diskon di atas standar grup <b>${esc(grupOf(c).nama)}</b> (kolom Disk berwarna oranye). Menunggu approval Owner sebelum bisa dicetak/dikirim.</div>`:''}
    ${itemsTable(q.items,false)}<div class="flex">${totBox(qo)}</div>
    ${q.catatan?`<div class="text-sm bg-cream rounded-lg p-3 mt-3"><span class="text-xs text-slate">Catatan:</span> ${esc(q.catatan)}</div>`:''}${q.alasan?`<div class="text-sm text-bad mt-2">Alasan kalah: ${esc(q.alasan)}</div>`:''}${q.orderId?`<div class="text-sm text-ok mt-2">✓ Jadi Sales Order ${ordById(q.orderId).no}</div>`:''}
    <div class="flex gap-2 mt-4 flex-wrap">${q.hargaOk===false&&r==='owner'?B('✓ Setujui harga','quote-approve:'+id,'bg-ok text-white'):''}${q.hargaOk!==false?B('🖨 Cetak / PDF','quote-print:'+id,'bg-navy text-white'):''}${open?B('Edit','quote-edit:'+id,'border border-line'):''}${q.status==='draft'&&q.hargaOk!==false?B('Tandai terkirim','quote-status:'+id+'|terkirim','border border-line'):''}${q.status==='terkirim'?B('Masuk negosiasi','quote-status:'+id+'|nego','border border-line'):''}${open&&q.hargaOk!==false&&c.status==='aktif'?B('🏆 Menang → Sales Order','quote-order:'+id,'bg-ok text-white'):''}${open?B('Kalah','quote-status:'+id+'|kalah','border border-bad/30 text-bad'):''}</div>${open&&c.status!=='aktif'?'<p class="text-xs text-warn mt-2">Pelanggan masih prospek — minta Owner setujui pelanggan sebelum jadi Sales Order.</p>':''}`,{wide:true});}
function lostForm(id){modal('Tandai Kalah',`${fld('Alasan kalah',sel('l-alasan',['Kalah harga','Pelanggan pilih merek lain','Proyek ditunda / batal','Stok / waktu kirim tidak sesuai','Lainnya'].map(x=>[x,x])))}${fld('Keterangan',inp('l-ket','placeholder="mis. kompetitor 5% lebih murah"'))}<button data-call="lostSave" data-arg="${id}" class="w-full bg-bad text-white font-semibold py-2.5 rounded-lg">Simpan</button>`);}

/* ---- Katalog ---- */
function prodForm(id){const p=id?prod(id):null;const b0=p?p.brand:S.brands[0].nama;
  modal(p?'Ubah SKU':'Tambah SKU',`<div class="grid grid-cols-2 gap-3">${fld('Kode SKU',inp('p-sku','value="'+esc(p?p.sku:'')+'" placeholder="mis. HIS-SW-INV-100"'))}${fld('Brand',sel('p-brand',S.brands.map(b=>[b.nama,b.nama]),b0))}</div>${fld('Nama barang',inp('p-nama','value="'+esc(p?p.nama:'')+'"'))}<div class="grid grid-cols-2 gap-3"><div id="p-katbox"></div><div id="p-jenbox"></div></div>${fld('Spesifikasi singkat',inp('p-spek','value="'+esc(p?p.spek:'')+'" placeholder="mis. 9.000 BTU/h · R32"'))}<div class="grid grid-cols-3 gap-3">${fld('Satuan',inp('p-sat','value="'+esc(p?p.satuan:'')+'"'))}${fld('Pricelist (Rp, excl PPN)',inp('p-harga','type=number value='+(p?p.harga:0)))}${fld('Stok minimum',inp('p-min','type=number value='+(p?p.min:5)))}</div>${p?'':fld('Stok awal',inp('p-stok','type=number value=0'))}<button data-call="saveProd" data-arg="${id||''}" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Simpan</button>`);
  const fillKat=(b,kv)=>{const ks=S.kats.filter(k=>k.brand===b);$('#p-katbox').innerHTML=fld('Kategori',sel('p-kat',ks.map(k=>[k.nama,k.nama]),kv));const fj=jv=>{const k=S.kats.find(x=>x.nama===$('#p-kat').value)||{jenis:[]};$('#p-jenbox').innerHTML=fld('Jenis',sel('p-jen',k.jenis.map(j=>[j,j]),jv));if(!p||!$('#p-sat').value)$('#p-sat').value=k.satuan||'';};fj(p?p.jenis:'');$('#p-kat').onchange=()=>fj('');};
  fillKat(b0,p?p.kat:'');$('#p-brand').onchange=e=>fillKat(e.target.value,'');}
function saveProd(id){const g=i=>($('#'+i)||{}).value||'';const sku=g('p-sku').trim().toUpperCase();if(!sku||!g('p-nama')){toast('SKU & nama wajib','warn');return;}if(S.products.some(p=>p.sku===sku&&p.id!==id)){toast('SKU sudah dipakai','warn');return;}
  const d={sku,nama:g('p-nama'),brand:g('p-brand'),kat:g('p-kat'),jenis:g('p-jen'),spek:g('p-spek'),satuan:g('p-sat')||'pcs',harga:+g('p-harga')||0,min:+g('p-min')||0};
  if(id)Object.assign(prod(id),d);else{const np=Object.assign({id:uid('pr'),stok:+g('p-stok')||0},d);S.products.push(np);if(np.stok)S.moves.push({id:uid('mv'),tgl:today(),pid:np.id,q:np.stok,ref:'SALDO-AWAL',ket:'Stok awal SKU baru',by:S.me.id});}reR('SKU disimpan');}
function katForm(id){const k=id?S.kats.find(x=>x.id===id):null;modal(k?'Edit Kategori':'Tambah Kategori',`<div class="grid grid-cols-2 gap-3">${fld('Brand',sel('k-brand',S.brands.map(b=>[b.nama,b.nama]),k?k.brand:''))}${fld('Nama kategori',inp('k-nama','value="'+esc(k?k.nama:'')+'"'))}</div>${fld('Jenis (pisahkan koma)',inp('k-jenis','value="'+esc(k?k.jenis.join(', '):'')+'" placeholder="mis. Standard, Inverter"'))}<div class="grid grid-cols-2 gap-3">${fld('Satuan default',inp('k-sat','value="'+esc(k?k.satuan:'pcs')+'"'))}${fld('Masa garansi (bulan)',inp('k-gar','type=number value='+(k?k.garansi:12)))}</div><label class="flex items-center gap-2 text-sm mb-4"><input id="k-sn" type="checkbox" ${k&&k.sn?'checked':''} class="w-4 h-4"> Wajib input serial number (barang masuk & muat)</label><button data-call="saveKat" data-arg="${id||''}" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Simpan</button>`);}
function saveKat(id){const g=i=>$('#'+i).value.trim();if(!g('k-nama')){toast('Nama wajib','warn');return;}const d={brand:g('k-brand'),nama:g('k-nama'),jenis:g('k-jenis').split(',').map(x=>x.trim()).filter(Boolean),satuan:g('k-sat')||'pcs',garansi:+g('k-gar')||12,sn:$('#k-sn').checked};if(!d.jenis.length)d.jenis=['Umum'];
  if(id){const k=S.kats.find(x=>x.id===id);if(k.nama!==d.nama)S.products.filter(p=>p.kat===k.nama).forEach(p=>p.kat=d.nama);Object.assign(k,d);}else{if(S.kats.some(k=>k.nama===d.nama)){toast('Kategori sudah ada','warn');return;}S.kats.push(Object.assign({id:uid('k')},d));}reR('Kategori disimpan');}
const CSVH=['sku','nama','brand','kategori','jenis','spek','satuan','harga','stok','min'];
function csvExport(){const q=v=>{v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};const csv=[CSVH.join(','),...S.products.map(p=>[p.sku,p.nama,p.brand,p.kat,p.jenis,p.spek,p.satuan,p.harga,p.stok,p.min].map(q).join(','))].join('\n');
  let url='';try{url=URL.createObjectURL(new Blob(['﻿'+csv],{type:'text/csv'}));}catch(e){}
  modal('Export SKU (CSV)',`<p class="text-sm text-slate mb-2">${S.products.length} SKU. Buka di Excel / Google Sheets, edit harga massal, lalu import kembali.</p>${url?`<a href="${url}" download="ALTECH_SKU_${today()}.csv" class="block text-center bg-blue text-white font-semibold py-2.5 rounded-lg mb-3">⬇ Download CSV</a>`:''}${txa('csv-out',csv,'rows=10 readonly')}<button data-call="csvCopy" class="mt-2 text-sm font-semibold border border-line rounded-lg px-3 py-2">Salin teks</button>`,{wide:true});}
function parseCSV(t){const rows=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'&&t[i+1]==='"'){f+='"';i++;}else if(c==='"')q=false;else f+=c;}else if(c==='"')q=true;else if(c===','||c===';'){row.push(f);f='';}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f='';}else f+=c;}if(f||row.length){row.push(f);rows.push(row);}return rows.filter(r=>r.some(x=>x.trim()));}
function csvImport(){modal('Import / update SKU massal',`<p class="text-sm text-slate mb-2">Tempel CSV dengan header: <code class="text-xs bg-cream px-1">${CSVH.join(',')}</code>. SKU yang sudah ada akan di-update (harga, nama, dsb.), SKU baru ditambahkan. Kategori baru otomatis dibuat di bawah brand-nya. Kolom stok hanya dipakai untuk SKU baru.</p><input id="csv-file" type="file" accept=".csv,text/csv" class="text-sm mb-2">${txa('csv-in','sku,nama,brand,kategori,jenis,spek,satuan,harga,stok,min\nHIS-SW-INV-100,Hisense AC Split 1 PK Inverter,Hisense,AC Split Wall,Inverter,9.000 BTU/h,unit,4250000,0,8','rows=8')}<div id="csv-prev" class="text-xs text-slate my-2"></div><button data-call="doImport" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Import</button>`,{wide:true});
  $('#csv-file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{$('#csv-in').value=String(r.result).replace(/^﻿/,'');};r.readAsText(f);};}
function doImport(){const rows=parseCSV($('#csv-in').value);if(rows.length<2){toast('CSV kosong','warn');return;}const h=rows[0].map(x=>x.trim().toLowerCase());const ix=k=>h.indexOf(k);if(ix('sku')<0||ix('brand')<0){toast('Header wajib ada sku & brand','warn');return;}
  let add=0,upd=0,skip=0;rows.slice(1).forEach(r=>{const v=k=>ix(k)>=0?(r[ix(k)]||'').trim():'';const sku=v('sku').toUpperCase(),brand=v('brand');if(!sku||!S.brands.some(b=>b.nama.toLowerCase()===brand.toLowerCase())){skip++;return;}
    const bn=S.brands.find(b=>b.nama.toLowerCase()===brand.toLowerCase()).nama;let kat=v('kategori')||'Lainnya';let k=S.kats.find(x=>x.nama.toLowerCase()===kat.toLowerCase());if(!k){k={id:uid('k'),brand:bn,nama:kat,jenis:[v('jenis')||'Umum'],satuan:v('satuan')||'pcs',garansi:12,sn:false};S.kats.push(k);}const jen=v('jenis')||k.jenis[0];if(!k.jenis.includes(jen))k.jenis.push(jen);
    const d={sku,brand:bn,kat:k.nama,jenis:jen};if(v('nama'))d.nama=v('nama');if(v('spek'))d.spek=v('spek');if(v('satuan'))d.satuan=v('satuan');if(v('harga'))d.harga=+v('harga').replace(/[^\d.]/g,'')||0;if(v('min'))d.min=+v('min')||0;
    const ex=S.products.find(p=>p.sku===sku);if(ex){Object.assign(ex,d);upd++;}else{S.products.push(Object.assign({id:uid('pr'),nama:sku,spek:'',satuan:k.satuan,harga:0,min:0,stok:+v('stok')||0},d));add++;}});
  reR(`Import selesai: ${add} SKU baru, ${upd} diupdate${skip?', '+skip+' dilewati (brand tidak dikenal)':''}`);}

/* ---- Stok ---- */
function stokCard(pid){const p=prod(pid);const mv=S.moves.filter(m=>m.pid===pid).sort((a,b)=>b.tgl.localeCompare(a.tgl)).slice(0,30);const ro=S.orders.filter(o=>['disetujui','surat_jalan'].includes(o.status)&&o.items.some(i=>i.pid===pid));
  modal('Kartu Stok · '+esc(p.sku),`<div class="font-semibold">${esc(p.nama)}</div><div class="text-xs text-slate mb-3">${esc(p.brand)} · ${esc(p.kat)} · ${esc(p.jenis)} · ${esc(p.spek)}</div><div class="grid grid-cols-4 gap-2 mb-4 text-center">${[['Fisik',p.stok],['Dipesan',reserved(pid)],['Tersedia',avail(pid)],['Minimum',p.min]].map(x=>`<div class="bg-cream rounded-lg p-2"><div class="font-display font-extrabold text-lg">${x[1]}</div><div class="text-[11px] text-slate">${x[0]}</div></div>`).join('')}</div>
  ${ro.length?`<div class="text-xs font-semibold text-slate mb-1">Dipesan oleh</div><div class="mb-3 text-sm">${ro.map(o=>`<div class="flex justify-between border-b border-line py-1 gap-3"><span>${o.no} · ${esc(cust(o.cust).nama)}</span><b>${o.items.filter(i=>i.pid===pid).reduce((a,i)=>a+i.q,0)}</b></div>`).join('')}</div>`:''}
  <div class="text-xs font-semibold text-slate mb-1">Mutasi terakhir</div><div class="text-sm max-h-60 overflow-y-auto">${mv.map(m=>`<div class="flex justify-between border-b border-line py-1.5 gap-2"><span>${dShort(m.tgl)} · <span class="font-mono text-xs">${esc(m.ref)}</span> <span class="text-xs text-slate">${esc(m.ket)}</span></span><b class="${m.q<0?'text-bad':'text-ok'}">${m.q>0?'+':''}${m.q}</b></div>`).join('')||'<div class="text-slate">Belum ada mutasi tercatat.</div>'}</div>`,{wide:true});}
function opnameForm(pid){const p=prod(pid);modal('Stock Opname · '+esc(p.sku),`<div class="text-sm mb-3">${esc(p.nama)} — stok sistem <b>${p.stok} ${p.satuan}</b></div>${fld('Stok fisik hasil hitung',inp('op-q','type=number value='+p.stok))}${fld('Alasan selisih',sel('op-r',['Hitung ulang / opname rutin','Barang rusak','Barang hilang','Salah input sebelumnya'].map(x=>[x,x])))}<button data-call="doOpname" data-arg="${pid}" class="w-full bg-navy text-white font-semibold py-2.5 rounded-lg">Simpan penyesuaian</button>`);}
function doOpname(pid){const p=prod(pid);const n=+$('#op-q').value;if(Number.isNaN(n)||n<0){toast('Isi angka valid','warn');return;}const d=n-p.stok;if(!d){closeModal();return;}p.stok=n;S.moves.push({id:uid('mv'),tgl:today(),pid,q:d,ref:'OPNAME',ket:$('#op-r').value,by:S.me.id});reR(`Stok ${p.sku} disesuaikan (${d>0?'+':''}${d})`);}
let GR=[];
function grnForm(){GR=[{pid:'',q:1,sn:''}];modal('Barang Masuk dari Principal (GRN)',`<div class="grid sm:grid-cols-3 gap-3">${fld('Principal / brand',sel('g-brand',S.brands.map(b=>[b.nama,b.nama])))}${fld('No. DO / surat jalan principal',inp('g-ref','placeholder="mis. DO/HSI/26/11/0901"'))}${fld('Tanggal datang',inp('g-tgl','type=date value='+today()))}</div><div class="text-xs font-semibold text-slate mb-1">Barang (sesuai DO)</div><div id="grBox"></div><button type="button" data-call="grAdd" class="text-xs font-semibold text-blue mb-3">+ Tambah baris</button>${fld('Catatan kondisi',inp('g-cat','placeholder="mis. 2 dus penyok"'))}<div class="bg-skysoft text-blue2 text-xs rounded-lg p-2.5 mb-3">Setelah disimpan, <b>checker</b> menghitung fisik & verifikasi serial number. Stok bertambah setelah checker konfirmasi.</div><button data-call="saveGrn" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Simpan & kirim ke checker</button>`,{wide:true});
  $('#g-brand').onchange=()=>{GR=[{pid:'',q:1,sn:''}];grRender();};grRender();}
function grRender(){const b=$('#g-brand').value;const ps=S.products.filter(p=>p.brand===b);$('#grBox').innerHTML=GR.map((r,i)=>`<div class="border border-line rounded-lg p-2 mb-2"><div class="grid grid-cols-12 gap-2"><select data-call="grPid" data-on="change" data-i="${i}" class="col-span-8 rounded-lg border border-line bg-cream px-2 py-1.5 text-sm"><option value="">— pilih SKU —</option>${ps.map(p=>`<option value="${p.id}" ${p.id===r.pid?'selected':''}>${esc(p.sku)} — ${esc(p.nama)}</option>`).join('')}</select><input type="number" min="1" value="${r.q}" data-call="grQ" data-on="input" data-i="${i}" class="col-span-3 rounded-lg border border-line bg-cream px-2 py-1.5 text-sm"><button data-call="grDel" data-i="${i}" class="col-span-1 text-bad">✕</button></div>${r.pid&&needSN(r.pid)?`<textarea data-call="grSn" data-on="input" data-i="${i}" rows="2" placeholder="Serial number dari packing list (1 per baris) — boleh dikosongkan, diisi checker" class="w-full mt-2 rounded-lg border border-line bg-cream px-2 py-1.5 text-xs font-mono">${esc(r.sn)}</textarea>`:''}</div>`).join('');}
function saveGrn(){const items=GR.filter(r=>r.pid&&r.q>0).map(r=>({pid:r.pid,q:r.q,sn:String(r.sn||'').split(/[\s,;]+/).map(x=>x.trim()).filter(Boolean)}));if(!items.length){toast('Isi minimal 1 barang','warn');return;}if(!$('#g-ref').value){toast('Isi no. DO principal','warn');return;}
  S.grns.unshift({id:uid('g'),no:'GRN-'+String(S.seq.grn++).padStart(4,'0'),tgl:$('#g-tgl').value,brand:$('#g-brand').value,ref:$('#g-ref').value,items,status:'menunggu_cek',by:S.me.id,checker:null,catatan:$('#g-cat').value});route='stok';tab='masuk';reR('GRN dibuat — menunggu cek checker','info');}
function grnCheck(id){const g=S.grns.find(x=>x.id===id);const can=g.status==='menunggu_cek'&&['checker','gudang','owner'].includes(S.me.role);
  modal(g.no+' · '+esc(g.brand),`<div class="text-xs text-slate mb-3">DO ${esc(g.ref)} · ${dID(g.tgl)} · input ${uName(g.by)}${g.catatan?' · '+esc(g.catatan):''}</div>
  ${g.items.map((it,i)=>{const p=prod(it.pid);const sn=needSN(it.pid);return `<div class="border border-line rounded-lg p-3 mb-2"><div class="flex justify-between items-start gap-2"><div><div class="font-medium text-sm">${esc(p.nama)}</div><div class="text-[11px] text-slate font-mono">${p.sku}${sn?' · <span class="text-red">wajib SN</span>':''}</div></div><label class="text-[11px] text-slate">Qty DO <b>${it.q}</b> · diterima<input id="gq-${i}" type="number" value="${it.qr!=null?it.qr:it.q}" ${can?'':'disabled'} class="w-20 ml-1 rounded border border-line bg-cream px-2 py-1 text-sm"></label></div>${sn?`<textarea id="gs-${i}" rows="3" ${can?'':'disabled'} placeholder="Scan SN satu per baris" class="w-full mt-2 rounded-lg border border-line bg-cream px-2 py-1.5 text-xs font-mono">${esc(it.sn.join('\n'))}</textarea><div class="text-[11px] text-slate">${it.sn.length} SN terisi</div>`:''}</div>`;}).join('')}
  ${can?`${fld('Catatan checker',inp('g-ck','placeholder="mis. 1 unit dus sobek, unit OK"'))}<button data-call="doGrn" data-arg="${id}" class="w-full bg-ok text-white font-semibold py-2.5 rounded-lg">✓ Konfirmasi diterima — tambah stok</button>`:`<div class="text-sm text-ok mt-2">${g.status==='diterima'?'✓ Diterima & dicek oleh '+uName(g.checker):'Menunggu checker.'}</div>`}`,{wide:true});}
function doGrn(id){const g=S.grns.find(x=>x.id===id);const errs=[];const all=new Set(S.units.map(u=>u.sn));const seen=new Set();
  g.items.forEach((it,i)=>{it.qr=+$('#gq-'+i).value||0;if(needSN(it.pid)){const sns=$('#gs-'+i).value.split(/[\s,;]+/).map(x=>x.trim()).filter(Boolean);if(sns.length!==it.qr)errs.push(`${prod(it.pid).sku}: SN ${sns.length}, qty ${it.qr}`);sns.forEach(s=>{if(all.has(s)||seen.has(s))errs.push('SN duplikat '+s);seen.add(s);});it.sn=sns;}});
  if(errs.length){toast(errs.slice(0,2).join(' · '),'bad');return;}
  g.items.forEach(it=>{const p=prod(it.pid);p.stok+=it.qr;S.moves.push({id:uid('mv'),tgl:today(),pid:p.id,q:it.qr,ref:g.no,ket:'Masuk dari '+g.brand+(it.qr!==it.q?` (DO ${it.q})`:''),by:S.me.id});(it.sn||[]).forEach(sn=>S.units.push({sn,pid:p.id,status:'gudang',grn:g.no,sj:null,cust:null,tgl:null}));});
  g.status='diterima';g.checker=S.me.id;g.catatanCek=($('#g-ck')||{}).value||'';reR(g.no+' diterima — stok bertambah');}

/* ---- Garansi ---- */
function claimForm(sn){const u=sn?S.units.find(x=>x.sn===sn):null;const co=S.customers.filter(c=>c.status==='aktif').map(c=>[c.id,c.nama]);
  modal('Ajukan Klaim Garansi',`${fld('Serial number (bila ada)',inp('k-sn','value="'+esc(sn||'')+'" placeholder="wajib untuk AC / MCCB"'))}<div id="k-info" class="mb-3"></div><div class="grid sm:grid-cols-2 gap-3">${fld('Pelanggan',sel('k-cust',co,u?u.cust:''))}${fld('Barang',sel('k-pid',S.products.map(p=>[p.id,p.sku+' — '+p.nama]),u?u.pid:''))}</div>${fld('Qty',inp('k-qty','type=number value=1'))}${fld('Keluhan',inp('k-kel','placeholder="mis. error code E5, tidak dingin"'))}<button data-call="saveClaim" class="w-full bg-red text-white font-semibold py-2.5 rounded-lg">Ajukan klaim</button>`,{wide:true});
  const chk=()=>{const v=$('#k-sn').value.trim();if(!v){$('#k-info').innerHTML='';return;}const uu=S.units.find(x=>x.sn===v);if(uu){$('#k-cust').value=uu.cust||'';$('#k-pid').value=uu.pid;const e=warrantyEnd(uu);$('#k-info').innerHTML=`<div class="text-xs ${e&&daysTo(e)>=0?'text-ok':'text-bad'}">${e?'Garansi s/d '+dID(e)+(daysTo(e)>=0?' — masih aktif':' — sudah habis'):'Unit belum diserahterimakan'}</div>`;}else $('#k-info').innerHTML='<div class="text-xs text-bad">SN tidak ditemukan.</div>';};
  $('#k-sn').onchange=chk;chk();}
function saveClaim(){const g=i=>$('#'+i).value.trim();if(!g('k-kel')){toast('Isi keluhan','warn');return;}if(needSN(g('k-pid'))&&!g('k-sn')){toast('Barang ini wajib SN','warn');return;}S.claims.unshift({id:uid('k'),no:'KLM-'+String(S.seq.klm++).padStart(3,'0'),tgl:today(),cust:g('k-cust'),pid:g('k-pid'),sn:g('k-sn'),qty:+g('k-qty')||1,keluhan:g('k-kel'),status:'diajukan',hasil:'',by:S.me.id});route='garansi';reR('Klaim diajukan — admin proses ke principal');}
function claimUpd(id){const k=S.claims.find(x=>x.id===id);modal('Update '+k.no,`${fld('Status',sel('ku-st',[['diajukan','Diajukan'],['dikirim_principal','Diteruskan ke principal'],['klaim_selesai','Selesai (diganti / diperbaiki)'],['ditolak','Ditolak']],k.status))}${fld('Hasil / tindak lanjut',inp('ku-h','value="'+esc(k.hasil||'')+'"'))}<button data-call="claimSave" data-arg="${id}" class="w-full bg-navy text-white font-semibold py-2.5 rounded-lg">Simpan</button>`);}

/* ---- Promo & settings forms ---- */
function promoForm(){modal('Tambah Program / Promo',`${fld('Nama program',inp('pm-nama'))}<div class="grid grid-cols-2 gap-3">${fld('Jenis',sel('pm-tipe',[['cashback','Cashback'],['diskon','Diskon'],['hadiah','Hadiah']]))}${fld('Nilai (%)',inp('pm-nilai','type=number value=1'))}</div><div class="grid grid-cols-2 gap-3">${fld('Min. pembelian (Rp)',inp('pm-min','type=number value=10000000'))}${fld('Berlaku untuk',sel('pm-scope',[['Semua','Semua barang'],...S.brands.map(b=>[b.nama,'Brand '+b.nama]),...S.kats.map(k=>[k.nama,'Kategori '+k.nama])]))}</div>${fld('Keterangan',inp('pm-ket'))}<button data-call="savePromo" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Simpan</button>`);}
function savePromo(){const g=i=>$('#'+i).value;if(!g('pm-nama')){toast('Nama wajib','warn');return;}S.promos.unshift({id:uid('pm'),nama:g('pm-nama'),tipe:g('pm-tipe'),nilai:+g('pm-nilai')||0,min:+g('pm-min')||0,scope:g('pm-scope'),ket:g('pm-ket'),aktif:true});reR('Program ditambahkan');}
function vehForm(id){const v=id?S.vehicles.find(x=>x.id===id):null;modal(v?'Edit Mobil':'Tambah Mobil',`${fld('Plat nomor',inp('veh-plat','value="'+esc(v?v.plat:'')+'"'))}<div class="grid grid-cols-2 gap-3">${fld('Jenis',inp('veh-jenis','value="'+esc(v?v.jenis:'')+'" placeholder="Pickup / CDD / Blind van"'))}${fld('Kapasitas',inp('veh-kap','value="'+esc(v?v.kapasitas||'':'')+'"'))}</div>${fld('Status',sel('veh-status',[['tersedia','Tersedia'],['dipakai','Dipakai'],['servis','Servis']],v?v.status:'tersedia'))}<button data-call="saveVeh" data-arg="${id||''}" class="w-full bg-navy text-white font-semibold py-2.5 rounded-lg">Simpan</button>`);}
function saveVeh(id){const g=i=>$('#'+i).value;if(!g('veh-plat')){toast('Plat wajib','warn');return;}const d={plat:g('veh-plat'),jenis:g('veh-jenis'),kapasitas:g('veh-kap'),status:g('veh-status')};if(id)Object.assign(S.vehicles.find(x=>x.id===id),d);else S.vehicles.push(Object.assign({id:uid('v')},d));reR('Mobil disimpan');}
function targetForm(sid){const t=S.targets.find(x=>x.sales===sid)||{omzet:0,tagihan:0};modal('Target '+uName(sid),`<div class="grid grid-cols-2 gap-3">${fld('Target omzet DPP (Rp)',inp('tg-omzet','type=number value='+t.omzet))}${fld('Target tagihan (Rp)',inp('tg-tagih','type=number value='+t.tagihan))}</div><button data-call="saveTarget" data-arg="${sid}" class="w-full bg-navy text-white font-semibold py-2.5 rounded-lg">Simpan</button>`);}
function saveTarget(sid){let t=S.targets.find(x=>x.sales===sid);if(!t){t={sales:sid,bulan:ymNow()};S.targets.push(t);}t.omzet=+$('#tg-omzet').value||0;t.tagihan=+$('#tg-tagih').value||0;reR('Target disimpan');}
/* =====================================================================
   KUNJUNGAN SALES (detail): rencana rute · check-in foto+GPS · laporan
   check-out · tagihan lapangan → setoran admin · monitor & analisa owner
   ===================================================================== */
const AGENDA=['Ambil order','Penagihan','Follow up penawaran','Presentasi produk','Survey proyek','Aktivasi / repeat order','Cek stok & display','Komplain / garansi','Perkenalan toko baru'];
const HASIL={deal:{t:'Order / deal',c:'bg-ok/15 text-ok',col:'#2F9E6B'},janji:{t:'Janji order',c:'bg-info/15 text-info',col:'#2563EB'},panas:{t:'Prospek panas',c:'bg-red/15 text-red',col:'#CF364C'},hangat:{t:'Prospek hangat',c:'bg-warn/15 text-warn',col:'#D08A1E'},dingin:{t:'Belum tertarik',c:'bg-slate/15 text-slate',col:'#8A94A6'},tidak:{t:'Tidak bertemu PIC',c:'bg-bad/10 text-bad',col:'#62656E'}};
const hasilChip=h=>HASIL[h]?`<span class="inline-block px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap ${HASIL[h].c}">${HASIL[h].t}</span>`:'';
const JABATAN=['Pemilik','Purchasing','Teknisi / Engineering','Kepala toko','Karyawan toko','Tidak bertemu'];
const AREA_LL={'Batam · Batam Kota':[1.1280,104.0530],'Batam · Lubuk Baja':[1.1450,104.0050],'Batam · Batu Ampar':[1.1700,104.0120],'Batam · Sekupang':[1.1100,103.9600],'Batam · Bengkong':[1.1500,104.0420],'Batam · Batu Aji':[1.0500,103.9800],'Batam · Nongsa':[1.1700,104.1200],'Batam · Sagulung':[1.0400,104.0200],'Batam · Tanjung Uncang':[1.0600,103.9300],'Bintan / Tanjungpinang':[0.9200,104.4500],'Karimun':[1.0500,103.3800],'Luar Kepri (ekspedisi)':[1.1280,104.0530]};
const fmtT=ms=>ms?new Date(ms).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}):'-';
const vName=v=>v.cust?cust(v.cust).nama:((v.baru&&v.baru.nama)||'-');
const vDur=v=>v.cout&&v.cin?Math.max(0,Math.round((v.cout.ms-v.cin.ms)/60000)):null;
const pLL=s=>{if(!s)return null;const a=String(s).split(',').map(x=>+x.trim());return a.length===2&&!Number.isNaN(a[0])&&!Number.isNaN(a[1])?a:null;};
function distKm(a,b){if(!a||!b)return null;const R=6371,dl=(b[0]-a[0])*Math.PI/180,dg=(b[1]-a[1])*Math.PI/180;const x=Math.sin(dl/2)**2+Math.cos(a[0]*Math.PI/180)*Math.cos(b[0]*Math.PI/180)*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(x));}
const planStatus=p=>{if(p.status==='batal')return 'batal';if(p.visit){const v=S.visits.find(x=>x.id===p.visit);return v&&v.status==='berlangsung'?'berlangsung':'dikunjungi';}return p.tgl<today()?'terlewat':'rencana';};
const PST={rencana:'bg-info/15 text-info',dikunjungi:'bg-ok/15 text-ok',berlangsung:'bg-red text-white',terlewat:'bg-bad/15 text-bad',batal:'bg-slate/15 text-slate'};
const pChip=p=>{const s=planStatus(p);return `<span class="inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${PST[s]}">${{rencana:'Rencana',dikunjungi:'Dikunjungi',berlangsung:'● Sedang di lokasi',terlewat:'Terlewat',batal:'Batal'}[s]}</span>`;};
const pName=p=>p.cust?cust(p.cust).nama:((p.baru&&p.baru.nama)||'-');
const activeVisit=sid=>S.visits.find(v=>v.sales===sid&&v.status==='berlangsung');
const salesList=()=>S.users.filter(u=>u.role==='sales');
/* Untuk pilihan penugasan baru: akun nonaktif tidak ditawarkan. */
const activeSales=()=>salesList().filter(u=>!NONAKTIF.has(u.id));
function visitFlags(v){const f=[];const d=vDur(v);if(d!=null&&d<5)f.push('Durasi < 5 menit');if(v.cin&&!v.cin.lok)f.push('Tanpa GPS');if(v.cin&&v.cin.fotoAge)f.push('Foto bukan diambil saat itu ('+v.cin.fotoAge+')');const c=v.cust?cust(v.cust):null;if(c&&c.lok&&v.cin&&v.cin.lok){const k=distKm(pLL(c.lok),pLL(v.cin.lok));if(k!=null&&k>1)f.push(`Lokasi ${k.toFixed(1)} km dari toko`);}if(v.cin&&!v.cin.foto&&!v.cin.fotoName)f.push('Tanpa foto');return f;}


/* ---------- STATE UI ---------- */
let KV={sales:'',date:'',range:14,hasil:'',tab:''};
const kvSales=()=>S.me.role==='sales'?S.me.id:KV.sales;

/* ---------- MODULE ---------- */
function visitNeeds(){const from=addDays(today(),-(KV.range-1)),day=KV.date||today(),sid=kvSales();
  const needs={active:true,orders:S.visits.filter(v=>v.orderId&&(v.tgl>=from||v.tgl===day||v.tgl===today())).map(v=>v.orderId)};
  // Tab setoran mencocokkan janji bayar dengan pembayaran sejak tanggal kunjungannya.
  if(tab==='setoran')needs.since=[from,...S.visits.filter(v=>v.janji&&v.janji.tgl&&(!sid||v.sales===sid)).map(v=>v.tgl)].sort((a,b)=>a.localeCompare(b))[0];
  return needs;}
function mKunjungan(role){if(!KV.date)KV.date=today();
  const T=role==='sales'?[['hari','Hari Ini'],['rencana','Rencana Kunjungan'],['riwayat','Riwayat Laporan'],['setoran','Tagihan & Setoran']]:[['monitor','Monitor Sales'],['rencana','Rencana Kunjungan'],['riwayat','Riwayat Laporan'],['setoran','Tagihan & Setoran'],...(role==='owner'?[['analisa','Analisa Kunjungan']]:[])];
  if(!T.some(t=>t[0]===tab))tab=T[0][0];
  const head=role==='sales'?'':`<div class="flex gap-2 flex-wrap items-center mb-4"><span class="text-xs text-slate">Sales:</span><select id="kvS" class="rounded-lg border border-line bg-paper px-3 py-1.5 text-sm"><option value="">Semua sales</option>${salesList().map(u=>`<option value="${u.id}" ${KV.sales===u.id?'selected':''}>${esc(u.nama)}</option>`).join('')}</select>${['monitor','rencana'].includes(tab)?`<span class="text-xs text-slate ml-2">Tanggal:</span><input id="kvD" type="date" value="${KV.date}" class="rounded-lg border border-line bg-paper px-3 py-1.5 text-sm">`:''}${['riwayat','analisa','setoran'].includes(tab)?`<span class="text-xs text-slate ml-2">Periode:</span><select id="kvR" class="rounded-lg border border-line bg-paper px-3 py-1.5 text-sm">${[[7,'7 hari'],[14,'14 hari'],[30,'30 hari']].map(x=>`<option value="${x[0]}" ${KV.range==x[0]?'selected':''}>${x[1]}</option>`).join('')}</select>`:''}</div>`;
  window.__after=()=>{const s=$('#kvS');if(s)s.onchange=()=>{KV.sales=s.value;renderModule();};const d=$('#kvD');if(d)d.onchange=()=>{KV.date=d.value||today();renderModule();};const r=$('#kvR');if(r)r.onchange=()=>{KV.range=+r.value;renderModule();};const h=$('#kvH');if(h)h.onchange=()=>{KV.hasil=h.value;renderModule();};};
  const body={hari:kvHari,monitor:kvMonitor,rencana:kvRencana,riwayat:kvRiwayat,setoran:kvSetoran,analisa:kvAnalisa}[tab]();
  return `${sTitle('Kunjungan Sales',role==='sales'?btn('📍 Check-in kunjungan','visit-new',BP)+btn('+ Rencana','plan-new:'+today(),BO):btn('+ Rencana untuk sales','plan-new:'+KV.date,BP))}${tabs(T,tab)}${head}${body}`;}

/* Hari ini (sales) */
function kvHari(){const sid=S.me.id,T=today();const av=activeVisit(sid);
  const plans=S.plans.filter(p=>p.sales===sid&&p.tgl===T).sort((a,b)=>a.urut-b.urut);const vis=S.visits.filter(v=>v.sales===sid&&v.tgl===T);
  const ord=vis.filter(v=>v.orderId).reduce((s,v)=>s+oTotal(ordById(v.orderId)),0);const tg=vis.reduce((s,v)=>s+(v.tagih?v.tagih.jumlah:0),0);
  const done=plans.filter(p=>['dikunjungi','berlangsung'].includes(planStatus(p))).length;const act=plans.filter(p=>p.status!=='batal').length;
  return `${av?activeBanner(av):''}
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">${stat('Realisasi rencana',`${done}/${act}`,act?Math.round(done/act*100)+'% dari rute hari ini':'belum ada rencana',done>=act&&act?'ok':'ink')}${stat('Total check-in',vis.length,vis.filter(v=>!v.plan).length+' di luar rencana')}${stat('Order dari kunjungan',rp(ord),vis.filter(v=>v.hasil==='deal').length+' deal','blue')}${stat('Uang ditagih',rp(tg),'wajib setor ke admin','warn')}</div>
  <div class="grid lg:grid-cols-3 gap-4"><div class="lg:col-span-2">${sTitle('Rute hari ini · '+dID(T),btn('+ Tambah ke rute','plan-new:'+T,BO))}
  <div class="space-y-2">${plans.map(p=>planRow(p,true)).join('')||empty('Belum ada rencana hari ini. Ambil dari saran kunjungan di samping →')}</div>
  ${vis.filter(v=>!v.plan).length?`<div class="mt-4">${sTitle('Kunjungan di luar rencana')}<div class="space-y-2">${vis.filter(v=>!v.plan).map(v=>visitRow(v)).join('')}</div></div>`:''}</div>
  <div>${sTitle('Saran kunjungan')}${saranPanel(sid,T)}</div></div>`;}
function activeBanner(v){const m=Math.max(0,Math.round((Date.now()-v.cin.ms)/60000));return `<div class="bg-navy text-white rounded-xl p-4 mb-5 flex items-center justify-between gap-3 flex-wrap"><div class="flex items-center gap-3"><span class="relative flex w-3 h-3"><span class="absolute inline-flex h-full w-full rounded-full bg-red opacity-75 animate-ping"></span><span class="relative inline-flex rounded-full w-3 h-3 bg-red"></span></span><div><div class="font-display font-bold">Sedang berkunjung: ${esc(vName(v))}</div><div class="text-xs text-sky">Check-in ${fmtT(v.cin.ms)} · ${m} menit di lokasi · ${esc(v.agenda.join(', '))}</div></div></div>${S.me.id===v.sales?`<button data-act="visit-end:${v.id}" class="bg-red text-white font-semibold text-sm px-4 py-2 rounded-lg">Check-out & isi laporan →</button>`:`<button data-act="visit-view:${v.id}" class="bg-white/10 text-white font-semibold text-sm px-4 py-2 rounded-lg">Detail</button>`}</div>`;}
function planRow(p,canAct){const st=planStatus(p);const v=p.visit?S.visits.find(x=>x.id===p.visit):null;const c=p.cust?cust(p.cust):null;const pi=c?custPiutang(c.id):0;const mine=S.me.id===p.sales;
  return `<div class="bg-paper border ${st==='berlangsung'?'border-red':'border-line'} rounded-xl p-3 flex gap-3 items-start"><div class="w-7 h-7 rounded-full ${st==='dikunjungi'?'bg-ok text-white':st==='berlangsung'?'bg-red text-white':'bg-cream text-ink border border-line'} grid place-items-center text-xs font-bold shrink-0">${st==='dikunjungi'?'✓':p.urut}</div>
    <div class="flex-1 min-w-0"><div class="flex items-center gap-2 flex-wrap"><b class="text-ink">${esc(pName(p))}</b>${c?(c.status==='prospek'?'<span class="text-[10px] bg-warn/15 text-warn rounded px-1.5 font-semibold">Prospek terdaftar</span>':'<span class="text-[10px] bg-cream border border-line rounded px-1.5">Toko lama</span>'):'<span class="text-[10px] bg-red/10 text-red rounded px-1.5 font-semibold">Toko baru</span>'}${pChip(p)}${KV.sales===''&&S.me.role!=='sales'?`<span class="text-[11px] text-slate">· ${uName(p.sales)}</span>`:''}</div>
    <div class="text-xs text-slate mt-0.5">${esc(c?c.area:(p.baru&&p.baru.area)||'')}${c&&c.alamat?' · '+esc(c.alamat):''}</div>
    <div class="flex flex-wrap gap-1 mt-1.5">${p.agenda.map(a=>`<span class="text-[11px] bg-skysoft text-blue2 rounded px-1.5 py-0.5">${esc(a)}</span>`).join('')}${p.tOrder?`<span class="text-[11px] text-slate">· target order ${rp(p.tOrder)}</span>`:''}${p.tTagih||pi?`<span class="text-[11px] ${custOverdue(p.cust)?'text-bad font-semibold':'text-slate'}">· tagih ${rp(p.tTagih||pi)}</span>`:''}</div>
    ${p.catatan?`<div class="text-[11px] text-slate italic mt-1">${esc(p.catatan)}</div>`:''}${p.status==='batal'?`<div class="text-[11px] text-bad mt-1">Batal: ${esc(p.alasan)}</div>`:''}
    ${v&&v.status==='selesai'?`<div class="text-xs mt-1.5 flex flex-wrap gap-2 items-center">${hasilChip(v.hasil)}<span class="text-slate">${fmtT(v.cin.ms)}–${fmtT(v.cout.ms)} (${vDur(v)} mnt)</span>${v.orderId?`<span class="text-ok font-semibold">Order ${rp(oTotal(ordById(v.orderId)))}</span>`:''}${v.tagih?`<span class="text-warn font-semibold">Tagih ${rp(v.tagih.jumlah)}</span>`:''}</div>`:''}</div>
    <div class="flex flex-col gap-1 shrink-0">${canAct&&mine&&st==='rencana'&&p.tgl===today()&&!activeVisit(S.me.id)?sbtn('📍 Check-in','visit-start:'+p.id,'bg-blue text-white'):''}${st==='berlangsung'&&mine?sbtn('Check-out','visit-end:'+p.visit,'bg-red text-white'):''}${v?sbtn('Laporan','visit-view:'+v.id):''}${['rencana','terlewat'].includes(st)&&(mine||S.me.role!=='sales')?sbtn('Batal','plan-cancel:'+p.id,'text-slate border border-line'):''}</div></div>`;}
function visitRow(v){const f=visitFlags(v);return `<div class="bg-paper border border-line rounded-xl p-3 flex gap-3 items-start cursor-pointer hover:bg-cream" data-act="visit-view:${v.id}"><div class="text-xs text-slate w-12 shrink-0 tabular">${fmtT(v.cin.ms)}</div><div class="flex-1 min-w-0"><div class="flex gap-2 items-center flex-wrap"><b>${esc(vName(v))}</b>${v.tipe==='baru'?'<span class="text-[10px] bg-red/10 text-red rounded px-1.5 font-semibold">Toko baru</span>':''}${v.status==='berlangsung'?'<span class="text-[11px] bg-red text-white rounded px-1.5">● di lokasi</span>':hasilChip(v.hasil)}</div><div class="text-xs text-slate">${esc(v.agenda.join(', '))}${vDur(v)!=null?' · '+vDur(v)+' mnt':''}</div>${f.length?`<div class="text-[11px] text-warn mt-0.5">⚠ ${esc(f.join(' · '))}</div>`:''}</div></div>`;}

/* Saran kunjungan */
function saranList(sid,tgl){const out=[];const planned=new Set(S.plans.filter(p=>p.sales===sid&&p.tgl===tgl&&p.status!=='batal').map(p=>p.cust));
  const mine=S.customers.filter(c=>c.pic===sid&&!planned.has(c.id));
  mine.forEach(c=>{const inv=S.invoices.filter(i=>i.cust===c.id&&i.sisa>0);const od=inv.filter(i=>daysTo(i.jto)<0),soon=inv.filter(i=>daysTo(i.jto)>=0&&daysTo(i.jto)<=3);
    if(od.length)out.push({c,ag:['Penagihan'],why:`Piutang telat ${rp(od.reduce((s,i)=>s+i.sisa,0))}`,pr:0,tTagih:od.reduce((s,i)=>s+i.sisa,0)});
    else if(soon.length)out.push({c,ag:['Penagihan'],why:`JTO ${dShort(soon[0].jto)} · ${rp(soon[0].sisa)}`,pr:1,tTagih:soon[0].sisa});
    const q=S.quotes.find(x=>x.cust===c.id&&['terkirim','nego'].includes(x.status));if(q)out.push({c,ag:['Follow up penawaran'],why:`${q.no} ${rp(oSub(q))} · berlaku ${daysTo(q.berlaku)} hari`,pr:1,tOrder:oSub(q)});
    if(c.status==='prospek')out.push({c,ag:['Perkenalan toko baru','Presentasi produk'],why:'Prospek belum aktif',pr:2});
    else if(c.last&&daysTo(c.last)<-30)out.push({c,ag:['Aktivasi / repeat order'],why:`Tidak order ${-daysTo(c.last)} hari`,pr:2});
    if(!c.lastVisit||daysTo(c.lastVisit)<-14)out.push({c,ag:['Cek stok & display'],why:c.lastVisit?`Tidak dikunjungi ${-daysTo(c.lastVisit)} hari`:'Belum pernah dikunjungi',pr:3});});
  const seen=new Set();return out.sort((a,b)=>a.pr-b.pr).filter(x=>{if(seen.has(x.c.id))return false;seen.add(x.c.id);return true;});}
function saranPanel(sid,tgl){const l=saranList(sid,tgl).slice(0,8);return card(l.length?l.map(x=>`<div class="p-3 border-b border-line last:border-0 flex gap-2 items-start"><span class="w-2 h-2 rounded-full mt-1.5 shrink-0 ${x.pr===0?'bg-bad':x.pr===1?'bg-warn':'bg-info'}"></span><div class="flex-1 min-w-0 text-sm"><div class="font-medium">${esc(x.c.nama)}</div><div class="text-xs text-slate">${esc(x.why)}</div><div class="text-[11px] text-blue2">${esc(x.ag.join(', '))}</div></div><button data-act="plan-saran:${encodeURIComponent(JSON.stringify({s:sid,t:tgl,c:x.c.id,a:x.ag,o:x.tOrder||0,g:x.tTagih||0}))}" class="text-xs font-semibold text-blue whitespace-nowrap">+ Rute</button></div>`).join(''):'<div class="p-5 text-sm text-slate text-center">Semua pelanggan sudah terjadwal. 👍</div>','overflow-hidden');}

/* Monitor (owner/admin) */
function kvMonitor(){const D=KV.date;const sl=salesList().filter(u=>!KV.sales||u.id===KV.sales);
  const allV=S.visits.filter(v=>v.tgl===D&&sl.some(u=>u.id===v.sales));const allP=S.plans.filter(p=>p.tgl===D&&p.status!=='batal'&&sl.some(u=>u.id===p.sales));
  const fl=allV.filter(v=>visitFlags(v).length);
  return `<div class="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-5">${stat('Check-in',allV.length,dID(D))}${stat('Realisasi rencana',allP.length?Math.round(allP.filter(p=>p.visit).length/allP.length*100)+'%':'-',`${allP.filter(p=>p.visit).length}/${allP.length} rencana`,'blue')}${stat('Order dari kunjungan',rp(allV.filter(v=>v.orderId).reduce((s,v)=>s+oTotal(ordById(v.orderId)),0)),allV.filter(v=>v.hasil==='deal').length+' deal','ok')}${stat('Uang ditagih',rp(allV.reduce((s,v)=>s+(v.tagih?v.tagih.jumlah:0),0)),'cek setoran','warn')}${stat('Perlu dicek',fl.length,'durasi/GPS/foto','bad')}</div>
  <div class="grid xl:grid-cols-${Math.min(3,sl.length)} lg:grid-cols-2 gap-4">${sl.map(u=>salesDayCard(u,D)).join('')}</div>`;}
function salesDayCard(u,D){const vs=S.visits.filter(v=>v.sales===u.id&&v.tgl===D).sort((a,b)=>a.cin.ms-b.cin.ms);const ps=S.plans.filter(p=>p.sales===u.id&&p.tgl===D&&p.status!=='batal');const done=ps.filter(p=>p.visit).length;const av=vs.find(v=>v.status==='berlangsung');
  const pct=ps.length?Math.round(done/ps.length*100):0;const first=vs[0];const last=vs[vs.length-1];const onsite=vs.reduce((s,v)=>s+(vDur(v)||0),0);
  const pending=ps.filter(p=>!p.visit);
  return card(`<div class="p-4 border-b border-line"><div class="flex justify-between items-start gap-2"><div><div class="font-display font-bold text-ink text-lg">${esc(u.nama)}</div><div class="text-xs text-slate">${first?`Mulai ${fmtT(first.cin.ms)} · terakhir ${fmtT((last.cout||last.cin).ms)} · ${onsite} mnt di lokasi`:'<span class="text-bad font-semibold">Belum check-in</span>'}</div></div><div class="text-right"><div class="font-display font-extrabold text-xl tabular ${pct>=80?'text-ok':pct>=50?'text-warn':'text-bad'}">${pct}%</div><div class="text-[10px] text-slate">${done}/${ps.length} rencana</div></div></div>
    <div class="h-2 rounded-full bg-cream overflow-hidden mt-2"><div class="h-full ${pct>=80?'bg-ok':pct>=50?'bg-warn':'bg-bad'}" style="width:${pct}%"></div></div>
    ${av?`<div class="mt-3 text-xs bg-red/10 text-red rounded-lg px-2.5 py-1.5 font-semibold">● Sedang di ${esc(vName(av))} sejak ${fmtT(av.cin.ms)} (${Math.max(0,Math.round((Date.now()-av.cin.ms)/60000))} mnt)</div>`:''}</div>
    ${routeSvg(vs)}
    <div class="p-3 space-y-1.5 max-h-96 overflow-y-auto">${vs.map(v=>visitRow(v)).join('')||'<div class="text-sm text-slate text-center py-3">Belum ada kunjungan.</div>'}
    ${pending.length?`<div class="text-[11px] font-semibold text-slate pt-2">Belum dikunjungi (${pending.length})</div>${pending.map(p=>`<div class="text-xs text-slate flex justify-between border border-dashed border-line rounded-lg px-2.5 py-1.5 gap-3"><span>${p.urut}. ${esc(pName(p))}</span><span>${esc(p.agenda[0])}</span></div>`).join('')}`:''}</div>`,'overflow-hidden');}
function routeSvg(vs){const pts=vs.map(v=>({v,ll:pLL(v.cin&&v.cin.lok)})).filter(x=>x.ll);if(pts.length<2)return '';const W=320,H=150,P=18;
  const la=pts.map(p=>p.ll[0]),lo=pts.map(p=>p.ll[1]);const mnA=Math.min(...la),mxA=Math.max(...la),mnO=Math.min(...lo),mxO=Math.max(...lo);const sx=(W-2*P)/Math.max(.002,mxO-mnO),sy=(H-2*P)/Math.max(.002,mxA-mnA);const s=Math.min(sx,sy);
  const xy=ll=>[P+(ll[1]-mnO)*s+((W-2*P)-(mxO-mnO)*s)/2,H-P-(ll[0]-mnA)*s-((H-2*P)-(mxA-mnA)*s)/2];const xs=pts.map(p=>xy(p.ll));
  let km=0;for(let i=1;i<pts.length;i++)km+=distKm(pts[i-1].ll,pts[i].ll);
  return `<div class="px-4 pt-3"><div class="flex justify-between text-[11px] text-slate mb-1 gap-3"><span class="u-label">Rute GPS check-in</span><span>± ${km.toFixed(1)} km garis lurus</span></div><svg viewBox="0 0 ${W} ${H}" width="100%" class="bg-cream rounded-lg grid-bg" style="background-color:#F5F5F7"><polyline points="${xs.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#D92E35" stroke-width="2" stroke-dasharray="5 4"/>${xs.map((p,i)=>`<g><circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${pts[i].v.status==='berlangsung'?'#CF364C':HASIL[pts[i].v.hasil]?HASIL[pts[i].v.hasil].col:'#24272E'}"/><text x="${p[0]}" y="${p[1]+3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${i+1}</text></g>`).join('')}</svg></div>`;}

/* Rencana mingguan */
function kvRencana(){const role=S.me.role;const base=new Date(KV.date+'T00:00:00');const dow=(base.getDay()+6)%7;const mon=addDays(KV.date,-dow);const days=[...Array(7)].map((_,i)=>addDays(mon,i));const sid=kvSales();
  const ps=S.plans.filter(p=>days.includes(p.tgl)&&(!sid||p.sales===sid));
  return `<div class="flex items-center gap-2 mb-3 flex-wrap"><button data-act="kv-week:-7" class="border border-line bg-paper rounded-lg px-3 py-1.5 text-sm">‹ Minggu lalu</button><div class="font-semibold text-sm">${dID(days[0])} – ${dID(days[6])}</div><button data-act="kv-week:7" class="border border-line bg-paper rounded-lg px-3 py-1.5 text-sm">Minggu depan ›</button><button data-act="kv-week:0" class="text-xs text-blue font-semibold ml-1">Minggu ini</button>
    <span class="ml-auto text-xs text-slate">${ps.filter(p=>p.status!=='batal').length} rencana · ${ps.filter(p=>p.visit).length} terealisasi · ${ps.filter(p=>planStatus(p)==='terlewat').length} terlewat</span></div>
  <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-3">${days.map(d=>{const dp=ps.filter(p=>p.tgl===d).sort((a,b)=>(a.sales+a.urut).localeCompare(b.sales+b.urut)||a.urut-b.urut);const isT=d===today();const sun=new Date(d+'T00:00:00').getDay()===0;
    return `<div class="bg-paper border ${isT?'border-blue':'border-line'} rounded-xl overflow-hidden"><div class="px-3 py-2 ${isT?'bg-blue text-white':'bg-cream'} flex justify-between items-center"><div class="text-sm font-semibold">${new Date(d+'T00:00:00').toLocaleDateString('id-ID',{weekday:'long',day:'2-digit',month:'short'})}${isT?' · hari ini':''}</div>${d>=today()&&!sun?`<button data-act="plan-new:${d}" class="text-xs font-semibold ${isT?'text-white':'text-blue'}">+ Rencana</button>`:''}</div>
    <div class="p-2 space-y-1.5">${dp.map(p=>`<div class="text-xs border border-line rounded-lg px-2.5 py-1.5 ${p.status==='batal'?'opacity-50 line-through':''}"><div class="flex justify-between gap-2 items-start"><span><b>${p.urut}.</b> ${esc(pName(p))}${p.cust?'':' <span class="text-red">(baru)</span>'}</span>${pChip(p)}</div><div class="text-slate mt-0.5">${!sid?`<b class="text-ink">${uName(p.sales)}</b> · `:''}${esc(p.agenda.join(', '))}${p.tOrder?' · target '+rp(p.tOrder):''}${p.tTagih?' · tagih '+rp(p.tTagih):''}</div>${p.visit?`<button data-act="visit-view:${p.visit}" class="text-blue font-semibold mt-0.5">Lihat laporan →</button>`:''}</div>`).join('')||`<div class="text-xs text-slate text-center py-3">${sun?'Libur':'Belum ada rencana'}</div>`}</div></div>`;}).join('')}</div>
  <p class="text-xs text-slate mt-3">Rencana dibuat sales (atau ditugaskan owner/admin). Rencana yang lewat tanggal tanpa check-in otomatis tercatat <b>Terlewat</b> — dihitung dalam kepatuhan rencana di Analisa.</p>`;}

/* Riwayat */
function kvRiwayat(){const sid=kvSales();const from=addDays(today(),-(KV.range-1));let vs=S.visits.filter(v=>v.tgl>=from&&(!sid||v.sales===sid)&&(!KV.hasil||v.hasil===KV.hasil)).sort((a,b)=>b.cin.ms-a.cin.ms);
  const rows=vs.map(v=>{const f=visitFlags(v);return `<tr class="border-b border-line last:border-0 hover:bg-cream cursor-pointer" data-act="visit-view:${v.id}">${td(`<div class="whitespace-nowrap">${dShort(v.tgl)}</div><div class="text-[11px] text-slate tabular">${fmtT(v.cin.ms)}${v.cout?'–'+fmtT(v.cout.ms):''}</div>`)}${S.me.role!=='sales'?td(uName(v.sales),'text-slate'):''}${td(`<div class="font-medium">${esc(vName(v))}</div><div class="text-[11px] ${v.tipe==='baru'?'text-red font-semibold':'text-slate'}">${v.tipe==='baru'?'Toko baru':'Toko lama'}${v.bertemu?' · '+esc(v.bertemu):''}</div>`)}${td(`<div class="text-xs max-w-[180px]">${esc(v.agenda.join(', '))}</div>`)}${td(v.status==='berlangsung'?'<span class="text-[11px] bg-red text-white rounded px-1.5">● di lokasi</span>':hasilChip(v.hasil))}${td(v.orderId?`<span class="text-ok font-semibold">${rp(oTotal(ordById(v.orderId)))}</span>`:v.potensi?`<span class="text-slate">potensi ${rp(v.potensi)}</span>`:'-','text-right tabular text-xs')}${td(v.tagih?rp(v.tagih.jumlah):'-','text-right tabular text-xs')}${td(vDur(v)!=null?vDur(v)+' mnt':'-','text-right text-xs')}${td(f.length?`<span title="${esc(f.join(' · '))}" class="text-warn text-xs font-semibold">⚠ ${f.length}</span>`:'<span class="text-ok text-xs">✓</span>','text-center')}</tr>`;}).join('');
  return `<div class="flex gap-2 mb-3 items-center flex-wrap">${S.me.role==='sales'?`<span class="text-xs text-slate">Periode:</span><select id="kvR" class="rounded-lg border border-line bg-paper px-3 py-1.5 text-sm">${[[7,'7 hari'],[14,'14 hari'],[30,'30 hari']].map(x=>`<option value="${x[0]}" ${KV.range==x[0]?'selected':''}>${x[1]}</option>`).join('')}</select>`:''}<span class="text-xs text-slate">Hasil:</span><select id="kvH" class="rounded-lg border border-line bg-paper px-3 py-1.5 text-sm"><option value="">Semua</option>${Object.entries(HASIL).map(([k,h])=>`<option value="${k}" ${KV.hasil===k?'selected':''}>${h.t}</option>`).join('')}</select><span class="text-xs text-slate ml-auto">${vs.length} laporan</span></div>
  ${table(['Tanggal / jam',...(S.me.role!=='sales'?['Sales']:[]),'Toko','Agenda','Hasil','>Order','>Tagih','>Durasi','Cek'],rows,'Belum ada laporan kunjungan.')}`;}

/* Setoran */
function kvSetoran(){const sid=kvSales();const from=addDays(today(),-(KV.range-1));const role=S.me.role;
  const pays=S.payments.filter(p=>p.visit&&p.tgl>=from&&(!sid||p.diterima===sid)).sort((a,b)=>b.tgl.localeCompare(a.tgl));
  const sumBy=(arr,f)=>arr.filter(f).reduce((s,p)=>s+p.jumlah,0);
  const per=salesList().filter(u=>!sid||u.id===sid).map(u=>{const mine=S.payments.filter(p=>p.visit&&p.diterima===u.id);return {u,tot:sumBy(mine,p=>p.tgl>=from),ver:sumBy(mine,p=>p.tgl>=from&&p.status==='verified'),cashHand:sumBy(mine,p=>p.status==='pending'&&p.metode==='cash'),pend:sumBy(mine,p=>p.status==='pending')};});
  const janji=S.visits.filter(v=>v.janji&&v.janji.tgl&&(!sid||v.sales===sid)).map(v=>{const paid=S.payments.some(p=>p.cust===v.cust&&p.tgl>=v.tgl&&p.tgl<=v.janji.tgl&&p.id!==((v.tagih||{}).pid));return {v,paid};}).sort((a,b)=>a.v.janji.tgl.localeCompare(b.v.janji.tgl));
  return `<div class="grid md:grid-cols-${Math.min(3,per.length)} gap-3 mb-5">${per.map(r=>`<div class="bg-paper border ${r.cashHand>0?'border-warn/50':'border-line'} rounded-xl p-4"><div class="font-display font-bold text-ink">${esc(r.u.nama)}</div><div class="grid grid-cols-2 gap-2 mt-3 text-xs"><div><div class="text-slate">Ditagih di lapangan</div><div class="font-display font-extrabold text-lg tabular">${rp(r.tot)}</div></div><div><div class="text-slate">Sudah diverifikasi admin</div><div class="font-display font-extrabold text-lg tabular text-ok">${rp(r.ver)}</div></div><div><div class="text-slate">Belum diverifikasi</div><div class="font-semibold tabular text-warn">${rp(r.pend)}</div></div><div><div class="text-slate">Uang tunai di tangan sales</div><div class="font-semibold tabular ${r.cashHand?'text-bad':'text-ok'}">${rp(r.cashHand)}</div></div></div>${r.cashHand?'<div class="text-[11px] text-bad mt-2">⚠ Wajib disetor ke admin hari ini</div>':'<div class="text-[11px] text-ok mt-2">✓ Balance</div>'}</div>`).join('')}</div>
  ${sTitle('Tagihan dari kunjungan')}${table(['Tanggal','Sales','Pelanggan','Invoice','Metode','>Jumlah','Status',''],pays.map(p=>{const inv=S.invoices.find(i=>i.id===p.inv);return `<tr class="border-b border-line last:border-0">${td(dShort(p.tgl),'whitespace-nowrap')}${td(uName(p.diterima),'text-slate')}${td(`<div class="font-medium">${esc(cust(p.cust).nama)}</div>`)}${td(inv?(ordById(inv.order).faktur||'-'):'-','font-mono text-xs')}${td(`<span class="capitalize">${p.metode}</span>${p.buktiImg||p.bukti?' <span class="text-[11px] text-ok">📎</span>':''}`)}${td(rp(p.jumlah),'text-right tabular font-semibold')}${td(p.status==='verified'?`<span class="text-[11px] bg-ok/15 text-ok rounded px-2 py-0.5 font-semibold">✓ ${uName(p.verifiedBy)}</span>`:'<span class="text-[11px] bg-warn/15 text-warn rounded px-2 py-0.5 font-semibold">Belum disetor</span>')}${td(`<div class="flex gap-1 justify-end">${p.status==='pending'&&['admin','owner'].includes(role)?sbtn('✓ Uang diterima','kas-approve:'+p.id,'bg-ok text-white'):''}${sbtn('Kunjungan','visit-view:'+p.visit)}</div>`,'text-right')}</tr>`;}).join(''),'Belum ada tagihan dari kunjungan di periode ini.')}
  <div class="mt-5">${sTitle('Janji bayar dari kunjungan')}${table(['Janji tgl','Sales','Pelanggan','>Nominal','Status'],janji.map(x=>{const d=daysTo(x.v.janji.tgl);return `<tr class="border-b border-line last:border-0">${td(dID(x.v.janji.tgl),'whitespace-nowrap')}${td(uName(x.v.sales),'text-slate')}${td(esc(vName(x.v)),'font-medium')}${td(rp(x.v.janji.jumlah),'text-right tabular')}${td(x.paid?'<span class="text-ok text-xs font-semibold">✓ Sudah bayar</span>':d<0?`<span class="text-bad text-xs font-semibold">Ingkar ${-d} hari</span>`:`<span class="text-warn text-xs font-semibold">${d} hari lagi</span>`)}</tr>`;}).join(''),'Belum ada janji bayar tercatat.')}</div>
  <p class="text-xs text-slate mt-3">Setiap uang yang ditagih sales di kunjungan otomatis tercatat sebagai pembayaran <b>belum diverifikasi</b>. Admin klik "Uang diterima" saat uang tunai disetor / transfer masuk rekening — saat itu piutang pelanggan berkurang. Selisih = uang yang masih dipegang sales.</p>`;}

/* Analisa (owner) */
function kvAnalisa(){const sid=kvSales();const N=KV.range;const from=addDays(today(),-(N-1));const T=today();
  const vs=S.visits.filter(v=>v.tgl>=from&&v.status==='selesai'&&(!sid||v.sales===sid));
  const rows=salesList().filter(u=>!sid||u.id===sid).map(u=>{const mv=vs.filter(v=>v.sales===u.id);const ps=S.plans.filter(p=>p.sales===u.id&&p.tgl>=from&&p.tgl<=T&&p.status!=='batal');const days=new Set(mv.map(v=>v.tgl)).size;
    const ord=mv.filter(v=>v.orderId).reduce((s,v)=>s+oSub(ordById(v.orderId)),0);const tg=mv.reduce((s,v)=>s+(v.tagih?v.tagih.jumlah:0),0);const dur=mv.map(vDur).filter(x=>x!=null);
    const mc=S.customers.filter(c=>c.pic===u.id&&c.status==='aktif');const cov=mc.filter(c=>c.lastVisit&&c.lastVisit>=from).length;
    return {u,n:mv.length,ps:ps.length,real:ps.filter(p=>p.visit).length,days,perDay:days?mv.length/days:0,baru:mv.filter(v=>v.tipe==='baru').length,deal:mv.filter(v=>v.hasil==='deal').length,ord,tg,pot:mv.filter(v=>['panas','janji'].includes(v.hasil)).reduce((s,v)=>s+(v.potensi||0),0),avgDur:dur.length?Math.round(dur.reduce((a,b)=>a+b,0)/dur.length):0,flags:mv.filter(v=>visitFlags(v).length).length,cov,mc:mc.length,unplanned:mv.filter(v=>!v.plan).length};});
  const days=[...Array(Math.min(N,14))].map((_,i)=>addDays(T,-(Math.min(N,14)-1-i)));
  const daily=days.map(d=>[new Date(d+'T00:00:00').toLocaleDateString('id-ID',{day:'2-digit'}),vs.filter(v=>v.tgl===d).length]);
  const hasilD=Object.entries(HASIL).map(([k,h])=>({l:h.t,v:vs.filter(v=>v.hasil===k).length,c:h.col})).filter(x=>x.v);
  const agD={};vs.forEach(v=>v.agenda.forEach(a=>agD[a]=(agD[a]||0)+1));
  const minat={};vs.forEach(v=>(v.minat||[]).forEach(m=>minat[m]=(minat[m]||0)+1));
  const komp={};vs.forEach(v=>String(v.kompetitor||'').split(',').map(x=>x.trim()).filter(Boolean).forEach(m=>komp[m]=(komp[m]||0)+1));
  const notVis=S.customers.filter(c=>c.status==='aktif'&&(!sid||c.pic===sid)&&(!c.lastVisit||daysTo(c.lastVisit)<-21)).sort((a,b)=>(a.lastVisit||'').localeCompare(b.lastVisit||''));
  const pct=(a,b)=>b?Math.round(a/b*100)+'%':'-';
  const intel=vs.filter(v=>v.kompetitor||v.hargaKomp).slice(-8).reverse();
  return `<div class="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-5">${stat('Total kunjungan',vs.length,N+' hari terakhir')}${stat('Kepatuhan rencana',pct(rows.reduce((s,r)=>s+r.real,0),rows.reduce((s,r)=>s+r.ps,0)),'check-in sesuai rencana','blue')}${stat('Konversi ke order',pct(vs.filter(v=>v.hasil==='deal').length,vs.length),'kunjungan → deal','ok')}${stat('Order dari kunjungan',rp(rows.reduce((s,r)=>s+r.ord,0)),'DPP')}${stat('Pipeline panas/janji',rp(rows.reduce((s,r)=>s+r.pot,0)),'estimasi sales','warn')}</div>
  ${sTitle('Produktivitas per sales')}${table(['Sales','>Kunjungan','>Per hari aktif','Kepatuhan rencana','>Di luar rencana','>Toko baru','>Deal','>Order (DPP)','>Ditagih','>Rata² durasi','Cakupan pelanggan','>Perlu dicek'],rows.map(r=>`<tr class="border-b border-line last:border-0">${td(esc(r.u.nama),'font-medium')}${td(r.n,'text-right tabular')}${td(r.perDay.toFixed(1),'text-right tabular')}${td(`<div class="flex items-center gap-2"><div class="w-16 h-1.5 bg-cream rounded-full overflow-hidden"><div class="h-full ${r.ps&&r.real/r.ps>=.8?'bg-ok':'bg-warn'}" style="width:${r.ps?r.real/r.ps*100:0}%"></div></div><span class="text-xs tabular">${pct(r.real,r.ps)}</span></div>`)}${td(r.unplanned,'text-right tabular')}${td(r.baru,'text-right tabular')}${td(`${r.deal} <span class="text-[11px] text-slate">(${pct(r.deal,r.n)})</span>`,'text-right tabular')}${td(rp(r.ord),'text-right tabular text-ok font-semibold')}${td(rp(r.tg),'text-right tabular')}${td(r.avgDur+' mnt','text-right tabular')}${td(`<span class="text-xs">${r.cov}/${r.mc} (${pct(r.cov,r.mc)})</span>`)}${td(r.flags?`<span class="text-warn font-semibold">${r.flags}</span>`:'0','text-right')}</tr>`).join(''))}
  <div class="grid lg:grid-cols-2 gap-4 mt-4">${panel('Jumlah kunjungan per hari',vbars(daily,'#D92E35').replace(/Rp /g,''))}${panel('Hasil kunjungan',donut(hasilD).replace(/Rp [\d.,]+ (jt|rb|M)?/g,'').replace(/<span class="text-xs text-slate">[^<]*<\/span>/g,''))}</div>
  <div class="grid lg:grid-cols-3 gap-4 mt-4">${panel('Agenda kunjungan',hbars(Object.entries(agD).sort((a,b)=>b[1]-a[1]),'#24272E',v=>v+'x'))}${panel('Produk paling diminati',hbars(Object.entries(minat).sort((a,b)=>b[1]-a[1]).slice(0,8),'#CF364C',v=>v+'x'))}${panel('Merek kompetitor di toko',hbars(Object.entries(komp).sort((a,b)=>b[1]-a[1]).slice(0,8),'#62656E',v=>v+'x'))}</div>
  <div class="grid lg:grid-cols-2 gap-4 mt-4">${panel('Pelanggan aktif tidak dikunjungi > 21 hari',notVis.length?notVis.slice(0,12).map(c=>`<div class="flex justify-between py-1.5 border-b border-line last:border-0 text-sm gap-3"><span>${esc(c.nama)} <span class="text-xs text-slate">· ${uName(c.pic)}</span></span><span class="text-xs ${c.lastVisit?'text-warn':'text-bad'}">${c.lastVisit?-daysTo(c.lastVisit)+' hari':'belum pernah'}</span></div>`).join(''):'<div class="text-sm text-ok">Semua pelanggan terkunjungi. 👍</div>')}
  ${panel('Info pasar dari lapangan (terbaru)',intel.length?intel.map(v=>`<div class="py-2 border-b border-line last:border-0 text-sm"><div><b>${esc(vName(v))}</b> <span class="text-xs text-slate">· ${uName(v.sales)} · ${dShort(v.tgl)}</span></div><div class="text-xs text-slate">Kompetitor: ${esc(v.kompetitor||'-')}${v.hargaKomp?' · '+esc(v.hargaKomp):''}</div></div>`).join(''):'<div class="text-sm text-slate">Belum ada.</div>')}</div>`;}

/* ---------- FORMS ---------- */
let VF={foto:null,fotoName:'',fotoAge:'',lok:'',bukti:null};
function getGPS(cb){try{if(!navigator.geolocation){cb('');return;}let done=false;const t=setTimeout(()=>{if(!done){done=true;cb('');}},9000);navigator.geolocation.getCurrentPosition(p=>{if(done)return;done=true;clearTimeout(t);cb(p.coords.latitude.toFixed(5)+', '+p.coords.longitude.toFixed(5));},()=>{if(done)return;done=true;clearTimeout(t);cb('');},{enableHighAccuracy:true,timeout:8000});}catch(e){cb('');}}
function stampPhoto(file,lines){return new Promise((res,rej)=>{let url;try{url=URL.createObjectURL(file);}catch(e){rej(e);return;}const img=new Image();img.onload=()=>{try{const W=Math.min(560,img.width),H=Math.round(img.height*W/img.width);const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(img,0,0,W,H);const lh=Math.max(15,Math.round(W/32)),pad=10,bh=lines.length*lh+pad*2;const g=x.createLinearGradient(0,H-bh-24,0,H);g.addColorStop(0,'rgba(4,19,46,0)');g.addColorStop(.35,'rgba(4,19,46,.7)');g.addColorStop(1,'rgba(4,19,46,.88)');x.fillStyle=g;x.fillRect(0,H-bh-24,W,bh+24);x.fillStyle='#CF364C';x.fillRect(pad,H-bh+2,3,bh-pad-2);x.fillStyle='#fff';lines.forEach((l,i)=>{x.font=`${i===0?700:500} ${lh-3}px Inter,Arial,sans-serif`;x.fillText(l,pad+10,H-bh+pad+(i+1)*lh-5);});x.font=`700 ${lh-4}px Inter,Arial,sans-serif`;x.textAlign='right';x.fillText('ALTECH',W-pad,H-pad-2);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.6));}catch(e){rej(e);}};img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('img'));};img.src=url;});}
const tsLong=()=>new Date().toLocaleString('id-ID',{weekday:'short',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
function photoBox(id,label){return `<div class="mb-3"><span class="text-xs font-semibold text-slate block mb-1">${label}</span><input id="${id}" type="file" accept="image/*" capture="environment" class="hidden"><button type="button" data-call="pick" data-arg="${id}" class="w-full border-2 border-dashed border-line rounded-lg py-3 text-sm text-slate hover:border-blue">📷 Ambil foto (kamera)</button><div id="${id}-prev" class="mt-2"></div></div>`;}
function bindPhoto(id,linesFn,onDone){const el=$('#'+id);if(!el)return;el.onchange=async e=>{const f=e.target.files[0];if(!f)return;const age=Date.now()-(f.lastModified||Date.now());const ageTxt=age>15*60000?'dibuat '+new Date(f.lastModified).toLocaleString('id-ID',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'';
  $('#'+id+'-prev').innerHTML='<div class="text-xs text-slate">Memproses foto…</div>';
  try{const d=await stampPhoto(f,linesFn());onDone({foto:d,fotoName:f.name,fotoAge:ageTxt});$('#'+id+'-prev').innerHTML=`<img src="${d}" class="rounded-lg w-full max-h-64 object-cover border border-line">${ageTxt?`<div class="text-[11px] text-warn mt-1">⚠ Foto ini ${ageTxt} — bukan diambil sekarang. Akan ditandai untuk dicek owner.</div>`:'<div class="text-[11px] text-ok mt-1">✓ Timestamp & lokasi tercetak di foto</div>'}`;}
  catch(err){onDone({foto:null,fotoName:f.name,fotoAge:ageTxt});$('#'+id+'-prev').innerHTML=`<div class="text-xs text-ok">✓ ${esc(f.name)}</div>`;}};}
function visitStart(planId){const sid=S.me.id;if(activeVisit(sid)){toast('Selesaikan (check-out) kunjungan yang sedang berjalan dulu','warn');return visitEnd(activeVisit(sid).id);}
  const p=planId?S.plans.find(x=>x.id===planId):null;VF={foto:null,fotoName:'',fotoAge:'',lok:'',bukti:null};
  const mine=S.customers.filter(c=>c.pic===sid||S.me.role!=='sales');const lama=p?!!p.cust:true;
  modal('📍 Check-in Kunjungan',`<div class="bg-skysoft text-blue2 text-xs rounded-lg p-2.5 mb-4">Check-in saat <b>sudah tiba di lokasi</b>. Foto wajib dari kamera — jam, tanggal, nama toko & GPS otomatis tercetak di foto.</div>
    ${p?`<div class="bg-cream rounded-lg p-3 mb-3 text-sm">Dari rencana #${p.urut}: <b>${esc(pName(p))}</b> · ${esc(p.agenda.join(', '))}</div>`:''}
    <div class="flex gap-2 mb-3"><label class="flex-1 border border-line rounded-lg p-2.5 text-sm flex items-center gap-2 cursor-pointer"><input type="radio" name="vt" value="lama" ${lama?'checked':''}> <span><b>Toko lama</b><div class="text-[11px] text-slate">sudah jadi pelanggan</div></span></label><label class="flex-1 border border-line rounded-lg p-2.5 text-sm flex items-center gap-2 cursor-pointer"><input type="radio" name="vt" value="baru" ${lama?'':'checked'}> <span><b>Toko baru</b><div class="text-[11px] text-slate">prospek / belum terdaftar</div></span></label></div>
    <div id="vs-lama">${fld('Pelanggan',sel('vs-cust',mine.map(c=>[c.id,c.nama+' · '+c.area]),p&&p.cust?p.cust:''))}</div>
    <div id="vs-baru" class="hidden"><div class="grid grid-cols-2 gap-3">${fld('Nama toko',inp('vs-nama','value="'+esc(p&&p.baru?p.baru.nama:'')+'"'))}${fld('Area',sel('vs-area',S.settings.area.map(a=>[a,a]),p&&p.baru?p.baru.area:''))}</div><div class="grid grid-cols-3 gap-3">${fld('Alamat',inp('vs-alamat'))}${fld('Nama pemilik / PIC',inp('vs-kontak'))}${fld('No. HP',inp('vs-hp'))}</div></div>
    ${fld('Agenda kunjungan',`<div class="flex flex-wrap gap-1.5">${AGENDA.map(a=>`<label class="text-xs border border-line rounded-full px-2.5 py-1 flex items-center gap-1 cursor-pointer"><input type="checkbox" class="vs-ag" value="${esc(a)}" ${p&&p.agenda.includes(a)?'checked':''}> ${esc(a)}</label>`).join('')}</div>`)}
    <div id="vs-gps" class="text-xs text-slate mb-2">📡 Mengambil lokasi GPS…</div>
    ${photoBox('vs-foto','Foto check-in (tampak depan toko / bersama PIC) — wajib')}
    <button data-call="saveVisitStart" data-arg="${planId||''}" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Check-in sekarang</button>`,{wide:true});
  const tg=()=>{const b=document.querySelector('input[name=vt]:checked').value==='baru';$('#vs-lama').classList.toggle('hidden',b);$('#vs-baru').classList.toggle('hidden',!b);};$$('input[name=vt]').forEach(r=>r.onchange=tg);tg();
  getGPS(l=>{VF.lok=l;const e=$('#vs-gps');if(e)e.innerHTML=l?`<span class="text-ok">✓ GPS ${l}</span>`:'<span class="text-warn">⚠ GPS tidak tersedia / tidak diizinkan — kunjungan akan ditandai "Tanpa GPS".</span>';});
  bindPhoto('vs-foto',()=>{const b=document.querySelector('input[name=vt]:checked').value==='baru';const nm=b?($('#vs-nama').value||'Toko baru'):cust($('#vs-cust').value).nama;return [nm,tsLong()+' WIB',S.me.nama+' · Sales '+'PT WIC',VF.lok?'GPS '+VF.lok:'GPS tidak tersedia'];},r=>Object.assign(VF,r));}
function saveVisitStart(planId){const baru=document.querySelector('input[name=vt]:checked').value==='baru';const ag=$$('.vs-ag:checked').map(x=>x.value);
  if(baru&&!$('#vs-nama').value.trim()){toast('Isi nama toko baru','warn');return;}if(!ag.length){toast('Pilih minimal 1 agenda','warn');return;}if(!VF.foto&&!VF.fotoName){toast('Foto check-in wajib','warn');return;}
  const v={id:uid('vs'),sales:S.me.id,tgl:today(),plan:planId||null,cust:baru?null:$('#vs-cust').value,baru:baru?{nama:$('#vs-nama').value.trim(),area:$('#vs-area').value,alamat:$('#vs-alamat').value,kontak:$('#vs-kontak').value,hp:$('#vs-hp').value}:null,tipe:baru?'baru':'lama',status:'berlangsung',cin:{ms:Date.now(),lok:VF.lok,foto:VF.foto,fotoName:VF.fotoName,fotoAge:VF.fotoAge},cout:null,agenda:ag,bertemu:'',jabatan:'',hasil:'',potensi:0,orderId:null,tagih:null,janji:null,minat:[],kompetitor:'',hargaKomp:'',next:null,catatan:''};
  if(!planId){const same=S.plans.find(p=>p.sales===v.sales&&p.tgl===v.tgl&&!p.visit&&p.status!=='batal'&&p.cust&&p.cust===v.cust);if(same)v.plan=same.id;}
  if(v.plan){const p=S.plans.find(x=>x.id===v.plan);if(p)p.visit=v.id;}
  if(v.cust){const c=cust(v.cust);if(c&&!c.lok&&v.cin.lok)c.lok=v.cin.lok;}
  S.visits.unshift(v);route='kunjungan';tab='hari';reR('Check-in '+fmtT(v.cin.ms)+' di '+vName(v)+' — jangan lupa check-out & isi laporan');}
function visitEnd(id){const v=S.visits.find(x=>x.id===id);const c=v.cust?cust(v.cust):null;const inv=c?S.invoices.filter(i=>i.cust===c.id&&i.sisa>0).sort((a,b)=>a.jto.localeCompare(b.jto)):[];const m=Math.max(0,Math.round((Date.now()-v.cin.ms)/60000));VF.bukti=null;
  const kats=S.kats;
  modal('Check-out & Laporan · '+esc(vName(v)),`<div class="flex justify-between text-xs bg-cream rounded-lg p-2.5 mb-4 gap-3"><span>Check-in ${fmtT(v.cin.ms)} · ${m} menit di lokasi</span><span>${v.tipe==='baru'?'<b class="text-red">Toko baru</b>':'Toko lama'}</span></div>
    <div class="u-label text-[10px] text-slate mb-2">1 · Agenda & pertemuan</div>
    ${fld('Agenda / tujuan',`<div class="flex flex-wrap gap-1.5">${AGENDA.map(a=>`<label class="text-xs border border-line rounded-full px-2.5 py-1 flex items-center gap-1 cursor-pointer"><input type="checkbox" class="ve-ag" value="${esc(a)}" ${v.agenda.includes(a)?'checked':''}> ${esc(a)}</label>`).join('')}</div>`)}
    <div class="grid grid-cols-2 gap-3">${fld('Bertemu dengan (nama)',inp('ve-temu','value="'+esc(c?c.kontak:(v.baru&&v.baru.kontak)||'')+'"'))}${fld('Jabatan',sel('ve-jab',JABATAN.map(x=>[x,x]),'Pemilik'))}</div>
    <div class="u-label text-[10px] text-slate mb-2 mt-2">2 · Hasil</div>
    ${fld('Hasil kunjungan',sel('ve-hasil',Object.entries(HASIL).map(([k,h])=>[k,h.t]),'hangat'))}
    <div class="grid grid-cols-2 gap-3">${fld('Estimasi potensi order (Rp)',inp('ve-pot','type=number value=0'))}${c&&c.status==='aktif'?fld('Order hari ini',`<label class="flex items-center gap-2 text-sm py-2"><input id="ve-so" type="checkbox" class="w-4 h-4"> Buat Sales Order setelah simpan</label>`):fld('Order hari ini','<div class="text-xs text-slate py-2">Toko baru → daftarkan jadi pelanggan dulu (tombol di laporan)</div>')}</div>
    ${fld('Produk / kategori diminati',`<div class="flex flex-wrap gap-1.5">${kats.map(k=>`<label class="text-[11px] border border-line rounded-full px-2 py-0.5 flex items-center gap-1 cursor-pointer"><input type="checkbox" class="ve-min" value="${esc(k.nama)}"> <span style="color:${bcol(k.brand)}">●</span>${esc(k.nama)}</label>`).join('')}</div>`)}
    <div class="u-label text-[10px] text-slate mb-2 mt-2">3 · Tagihan (uang yang diterima sales)</div>
    ${inv.length?`<div class="border border-line rounded-lg p-2 mb-2">${inv.map(i=>`<label class="flex items-center gap-2 text-sm py-1"><input type="checkbox" class="ve-inv w-4 h-4" value="${i.id}" data-s="${i.sisa}"> <span class="font-mono text-xs">${ordById(i.order).faktur||'-'}</span> <span class="flex-1 text-xs ${daysTo(i.jto)<0?'text-bad':'text-slate'}">JTO ${dShort(i.jto)}${daysTo(i.jto)<0?' (telat '+(-daysTo(i.jto))+' hr)':''}</span><b class="tabular text-sm">${rp(i.sisa)}</b></label>`).join('')}</div>
    <div class="grid grid-cols-3 gap-3">${fld('Uang diterima (Rp)',inp('ve-tg','type=number value=0'))}${fld('Metode',sel('ve-met',[['cash','Cash (dibawa sales)'],['transfer','Transfer (bukti)'],['giro','Giro']]))}${fld('Tgl giro cair',inp('ve-giro','type=date'))}</div>
    ${photoBox('ve-bukti','Foto bukti (uang / bukti transfer / giro)')}
    <div class="grid grid-cols-2 gap-3">${fld('Bila belum bayar: janji bayar tgl',inp('ve-jtgl','type=date'))}${fld('Nominal janji (Rp)',inp('ve-jjml','type=number value=0'))}</div>`:'<div class="text-xs text-slate mb-3">Tidak ada invoice terbuka untuk toko ini.</div>'}
    <div class="u-label text-[10px] text-slate mb-2 mt-2">4 · Info pasar & tindak lanjut</div>
    <div class="grid grid-cols-2 gap-3">${fld('Merek kompetitor yang dijual toko',inp('ve-komp','placeholder="mis. Daikin, Chint, Osram"'))}${fld('Info harga kompetitor',inp('ve-hk','placeholder="mis. MCB Chint 16A Rp 38rb"'))}</div>
    <div class="grid grid-cols-3 gap-3"><div class="col-span-2">${fld('Tindak lanjut',inp('ve-next','placeholder="mis. kirim penawaran revisi"'))}</div>${fld('Tanggal (otomatis jadi rencana)',inp('ve-ntgl','type=date'))}</div>
    ${fld('Catatan kunjungan',`<textarea id="ve-cat" rows="3" class="w-full rounded-lg border border-line bg-cream px-3 py-2 text-sm" placeholder="Apa yang dibahas, kebutuhan toko, keluhan, kondisi display…"></textarea>`)}
    <button data-call="saveVisitEnd" data-arg="${id}" class="w-full bg-red text-white font-semibold py-2.5 rounded-lg">Check-out & simpan laporan</button>`,{wide:true});
  $$('.ve-inv').forEach(x=>x.onchange=()=>{$('#ve-tg').value=$$('.ve-inv:checked').reduce((s,e)=>s+(+e.dataset.s),0);});
  bindPhoto('ve-bukti',()=>[vName(v)+' · bukti bayar',tsLong()+' WIB',S.me.nama+' · '+rp(+($('#ve-tg')||{}).value||0)],r=>{VF.bukti=r;});}
function saveVisitEnd(id){const v=S.visits.find(x=>x.id===id);const g=k=>{const e=$('#'+k);return e?e.value:'';};const ag=$$('.ve-ag:checked').map(x=>x.value);if(!ag.length){toast('Pilih agenda','warn');return;}
  const tg=+g('ve-tg')||0;const invSel=$$('.ve-inv:checked').map(x=>x.value);if(tg>0&&!invSel.length){toast('Pilih invoice yang dibayar','warn');return;}if(tg>0&&g('ve-met')==='giro'&&!g('ve-giro')){toast('Isi tanggal giro cair','warn');return;}
  Object.assign(v,{status:'selesai',cout:{ms:Date.now()},agenda:ag,bertemu:g('ve-temu'),jabatan:g('ve-jab'),hasil:g('ve-hasil'),potensi:+g('ve-pot')||0,minat:$$('.ve-min:checked').map(x=>x.value),kompetitor:g('ve-komp'),hargaKomp:g('ve-hk'),catatan:g('ve-cat')});
  if(tg>0){let left=tg;const invs=invSel.map(i=>S.invoices.find(x=>x.id===i)).sort((a,b)=>a.jto.localeCompare(b.jto));v.tagih={jumlah:tg,metode:g('ve-met'),inv:invSel};
    invs.forEach((i,ix)=>{if(left<=0)return;const amt=ix===invs.length-1?left:Math.min(left,i.sisa);left-=amt;const p={id:uid('p'),cust:v.cust,inv:i.id,tgl:today(),jumlah:amt,metode:g('ve-met'),diterima:v.sales,status:'pending',visit:v.id,bukti:VF.bukti?VF.bukti.fotoName:'',buktiImg:VF.bukti?VF.bukti.foto:null};if(g('ve-met')==='giro'){p.giroCair=g('ve-giro');i.giro=p.giroCair;}S.payments.unshift(p);});recalcInvoices();}
  if(g('ve-jtgl'))v.janji={tgl:g('ve-jtgl'),jumlah:+g('ve-jjml')||0};
  if(g('ve-next')&&g('ve-ntgl')){const p={id:uid('pl'),sales:v.sales,tgl:g('ve-ntgl'),urut:S.plans.filter(x=>x.sales===v.sales&&x.tgl===g('ve-ntgl')).length+1,cust:v.cust,baru:v.baru?{nama:v.baru.nama,area:v.baru.area}:null,agenda:['Follow up penawaran'],tOrder:v.potensi||0,tTagih:0,catatan:g('ve-next'),status:'rencana',alasan:'',by:v.sales,visit:null};S.plans.push(p);v.next={ket:g('ve-next'),tgl:g('ve-ntgl'),plan:p.id};}
  else if(g('ve-next'))v.next={ket:g('ve-next'),tgl:''};
  if(v.cust){const c=cust(v.cust);c.lastVisit=today();}
  const mkSO=$('#ve-so')&&$('#ve-so').checked;const d=vDur(v);
  reR(`Check-out ${fmtT(v.cout.ms)} · ${d} menit${tg>0?' · tagihan '+rp(tg)+' menunggu verifikasi admin':''}`,'ok');
  if(mkSO){orderForm(v.cust);window.__visitOrder=v.id;}}
function visitView(id){const v=S.visits.find(x=>x.id===id);if(!v)return;const c=v.cust?cust(v.cust):null;const f=visitFlags(v);const o=v.orderId?ordById(v.orderId):null;const pays=S.payments.filter(p=>p.visit===v.id);
  const I=(l,x)=>`<div><div class="text-[11px] text-slate">${l}</div><div class="text-sm">${x}</div></div>`;
  modal('Laporan Kunjungan · '+esc(vName(v)),`<div class="grid sm:grid-cols-5 gap-4"><div class="sm:col-span-2">${v.cin.foto?`<img src="${v.cin.foto}" class="rounded-lg w-full border border-line">`:`<div class="aspect-[4/3] rounded-lg bg-deep grid-bg text-white/80 grid place-items-center text-center text-xs p-3"><div><div class="text-2xl mb-1">📷</div>${esc(v.cin.fotoName||'tanpa foto')}<div class="text-[10px] text-sky mt-1">${dID(v.tgl)} ${fmtT(v.cin.ms)}</div></div></div>`}
    <div class="text-[11px] text-slate mt-1">📍 ${v.cin.lok?esc(v.cin.lok)+(c&&c.lok?` · ${(distKm(pLL(c.lok),pLL(v.cin.lok))||0).toFixed(2)} km dari titik toko`:''):'GPS tidak tersedia'}</div>
    ${v.cin.lok?`<a href="https://www.google.com/maps?q=${encodeURIComponent(v.cin.lok)}" target="_blank" rel="noopener" class="text-[11px] text-blue font-semibold">Buka di Google Maps →</a>`:''}
    ${pays.filter(p=>p.buktiImg).map(p=>`<img src="${p.buktiImg}" class="rounded-lg w-full border border-line mt-2">`).join('')}</div>
    <div class="sm:col-span-3"><div class="flex gap-2 flex-wrap items-center mb-3">${v.status==='berlangsung'?'<span class="text-[11px] bg-red text-white rounded px-1.5 py-0.5">● Sedang di lokasi</span>':hasilChip(v.hasil)}${v.tipe==='baru'?'<span class="text-[11px] bg-red/10 text-red rounded px-1.5 py-0.5 font-semibold">Toko baru</span>':'<span class="text-[11px] bg-cream border border-line rounded px-1.5 py-0.5">Toko lama</span>'}${v.plan?'<span class="text-[11px] text-ok">✓ sesuai rencana</span>':'<span class="text-[11px] text-warn">di luar rencana</span>'}</div>
    <div class="grid grid-cols-2 gap-3 mb-3">${I('Sales',uName(v.sales))}${I('Waktu',`${dID(v.tgl)}<br>${fmtT(v.cin.ms)} – ${v.cout?fmtT(v.cout.ms)+' ('+vDur(v)+' mnt)':'…'}`)}${I('Bertemu',esc([v.bertemu,v.jabatan].filter(Boolean).join(' · ')||'-'))}${I('Area / alamat',esc(c?c.area+' · '+(c.alamat||''):(v.baru?v.baru.area+' · '+(v.baru.alamat||''):'-')))}</div>
    ${I('Agenda',`<div class="flex flex-wrap gap-1 mt-0.5">${v.agenda.map(a=>`<span class="text-[11px] bg-skysoft text-blue2 rounded px-1.5 py-0.5">${esc(a)}</span>`).join('')}</div>`)}
    <div class="grid grid-cols-2 gap-3 my-3">${I('Order',o?`<b class="text-ok">${o.no} · ${rp(oTotal(o))}</b>`:v.potensi?'Potensi '+rp(v.potensi):'-')}${I('Tagihan',v.tagih?`<b>${rp(v.tagih.jumlah)}</b> · ${v.tagih.metode}<br>${pays.map(p=>p.status==='verified'?'<span class="text-ok text-xs">✓ diverifikasi '+uName(p.verifiedBy)+'</span>':'<span class="text-warn text-xs">belum disetor / diverifikasi</span>').slice(0,1).join('')}`:'-')}${I('Janji bayar',v.janji?dID(v.janji.tgl)+' · '+rp(v.janji.jumlah):'-')}${I('Tindak lanjut',v.next?esc(v.next.ket)+(v.next.tgl?' · '+dShort(v.next.tgl):''):'-')}</div>
    ${v.minat&&v.minat.length?I('Produk diminati',esc(v.minat.join(', '))):''}${v.kompetitor||v.hargaKomp?`<div class="mt-2">${I('Info kompetitor',esc(v.kompetitor||'-')+(v.hargaKomp?' · '+esc(v.hargaKomp):''))}</div>`:''}
    ${v.catatan?`<div class="mt-3 bg-cream rounded-lg p-3 text-sm">${esc(v.catatan)}</div>`:''}
    ${f.length?`<div class="mt-3 bg-warn/10 border border-warn/30 rounded-lg p-2.5 text-xs text-warn"><b>Perlu dicek:</b> ${esc(f.join(' · '))}</div>`:''}
    <div class="flex gap-2 mt-4 flex-wrap">${v.status==='berlangsung'&&S.me.id===v.sales?`<button data-call="visitEnd" data-arg="${v.id}" class="flex-1 bg-red text-white font-semibold py-2 rounded-lg text-sm">Check-out</button>`:''}${v.tipe==='baru'&&!v.cust&&['sales','admin','owner'].includes(S.me.role)?`<button data-call="regFromVisit" data-arg="${v.id}" class="flex-1 bg-navy text-white font-semibold py-2 rounded-lg text-sm">Daftarkan jadi pelanggan</button>`:''}${c&&c.status==='aktif'&&!o&&S.me.role!=='admin'&&v.status==='selesai'?`<button data-call="visitOrder" data-arg="${c.id}" data-visit="${v.id}" class="flex-1 border border-line font-semibold py-2 rounded-lg text-sm">+ Sales Order dari kunjungan ini</button>`:''}</div></div></div>`,{xl:true});}
function regFromVisit(id){const v=S.visits.find(x=>x.id===id);closeModal();custForm(null);window.__visitCust=id;const b=v.baru||{};const set=(k,x)=>{const e=$('#'+k);if(e&&x)e.value=x;};set('f-nama',b.nama);set('f-alamat',b.alamat);set('f-kontak',b.kontak);set('f-hp',b.hp);set('f-area',b.area);set('f-pic',v.sales);}
function planForm(tgl,o){o=o||{};const role=S.me.role;const sid=o.s||(role==='sales'?S.me.id:(KV.sales||activeSales()[0]?.id));
  modal('Rencana Kunjungan',`<div class="grid grid-cols-2 gap-3">${role==='sales'?'':fld('Sales',sel('pl-s',activeSales().map(u=>[u.id,u.nama]),sid))}${fld('Tanggal',inp('pl-t','type=date value='+(tgl||today())))}</div>
    <div class="flex gap-2 mb-3"><label class="flex-1 border border-line rounded-lg p-2 text-sm flex items-center gap-2"><input type="radio" name="pt" value="lama" checked> Toko lama</label><label class="flex-1 border border-line rounded-lg p-2 text-sm flex items-center gap-2"><input type="radio" name="pt" value="baru"> Toko baru / prospek</label></div>
    <div id="pl-lama">${fld('Pelanggan',`<select id="pl-c" class="w-full rounded-lg border border-line bg-cream px-3 py-2 text-sm"></select>`)}<div id="pl-ci" class="text-xs text-slate -mt-2 mb-3"></div></div>
    <div id="pl-baru" class="hidden grid grid-cols-2 gap-3">${fld('Nama toko',inp('pl-n'))}${fld('Area',sel('pl-a',S.settings.area.map(a=>[a,a])))}</div>
    ${fld('Agenda',`<div class="flex flex-wrap gap-1.5">${AGENDA.map(a=>`<label class="text-xs border border-line rounded-full px-2.5 py-1 flex items-center gap-1 cursor-pointer"><input type="checkbox" class="pl-ag" value="${esc(a)}" ${(o.a||[]).includes(a)?'checked':''}> ${esc(a)}</label>`).join('')}</div>`)}
    <div class="grid grid-cols-2 gap-3">${fld('Target order (Rp)',inp('pl-o','type=number value='+(o.o||0)))}${fld('Target tagih (Rp)',inp('pl-g','type=number value='+(o.g||0)))}</div>${fld('Catatan / brief',inp('pl-cat'))}
    <button data-call="savePlan" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Simpan rencana</button>`,{wide:true});
  const fillC=()=>{const s=$('#pl-s')?$('#pl-s').value:S.me.id;const cs=S.customers.filter(c=>c.pic===s&&c.status!=='nonaktif');$('#pl-c').innerHTML=cs.map(c=>`<option value="${c.id}" ${o.c===c.id?'selected':''}>${esc(c.nama)} · ${esc(c.area)}</option>`).join('');info();};
  const info=()=>{const c=cust($('#pl-c').value);if(!c.id){$('#pl-ci').innerHTML='';return;}const pi=custPiutang(c.id);$('#pl-ci').innerHTML=`Piutang <b class="${custOverdue(c.id)?'text-bad':''}">${rp(pi)}</b> · order terakhir ${c.last?dShort(c.last):'-'} · kunjungan terakhir ${c.lastVisit?dShort(c.lastVisit):'-'}`;if(!o.g&&pi&&+$('#pl-g').value===0)$('#pl-g').value=pi;};
  if($('#pl-s'))$('#pl-s').onchange=fillC;$('#pl-c').onchange=info;fillC();
  const tg=()=>{const b=document.querySelector('input[name=pt]:checked').value==='baru';$('#pl-lama').classList.toggle('hidden',b);$('#pl-baru').classList.toggle('hidden',!b);};$$('input[name=pt]').forEach(r=>r.onchange=tg);}
function savePlan(){const s=$('#pl-s')?$('#pl-s').value:S.me.id;const t=$('#pl-t').value;const baru=document.querySelector('input[name=pt]:checked').value==='baru';const ag=$$('.pl-ag:checked').map(x=>x.value);
  if(!t){toast('Isi tanggal','warn');return;}if(t<today()){toast('Tanggal sudah lewat','warn');return;}if(!ag.length){toast('Pilih agenda','warn');return;}if(baru&&!$('#pl-n').value.trim()){toast('Isi nama toko','warn');return;}if(!baru&&!$('#pl-c').value){toast('Pilih pelanggan','warn');return;}
  S.plans.push({id:uid('pl'),sales:s,tgl:t,urut:S.plans.filter(p=>p.sales===s&&p.tgl===t).length+1,cust:baru?null:$('#pl-c').value,baru:baru?{nama:$('#pl-n').value.trim(),area:$('#pl-a').value}:null,agenda:ag,tOrder:+$('#pl-o').value||0,tTagih:+$('#pl-g').value||0,catatan:$('#pl-cat').value,status:'rencana',alasan:'',by:S.me.id,visit:null});
  route='kunjungan';reR('Rencana ditambahkan untuk '+uName(s)+' · '+dShort(t)+(S.me.id!==s?' (ditugaskan)':''));}
function planCancel(id){const p=S.plans.find(x=>x.id===id);modal('Batalkan rencana · '+esc(pName(p)),`${fld('Alasan',sel('pc-a',['Toko tutup','PIC tidak ada / minta reschedule','Waktu tidak cukup','Dialihkan ke sales lain','Lainnya'].map(x=>[x,x])))}${fld('Pindah ke tanggal (opsional)',inp('pc-t','type=date'))}<button data-call="doPlanCancel" data-arg="${id}" class="w-full bg-navy text-white font-semibold py-2.5 rounded-lg">Simpan</button>`);}
function doPlanCancel(id){const p=S.plans.find(x=>x.id===id);const nt=$('#pc-t').value;p.status='batal';p.alasan=$('#pc-a').value+(nt?' → dijadwalkan ulang '+dShort(nt):'');if(nt)S.plans.push(Object.assign({},p,{id:uid('pl'),tgl:nt,status:'rencana',alasan:'',visit:null,urut:S.plans.filter(x=>x.sales===p.sales&&x.tgl===nt).length+1}));reR('Rencana dibatalkan'+(nt?' & dijadwalkan ulang':''),'info');}

/* ---------- ACTION HOOK ---------- */
function visitAct(cmd,arg){switch(cmd){
  case 'visit-new':visitStart(null);return true;
  case 'visit-start':visitStart(arg);return true;
  case 'visit-end':visitEnd(arg);return true;
  case 'visit-view':visitView(arg);return true;
  case 'plan-new':planForm(arg);return true;
  case 'plan-cancel':planCancel(arg);return true;
  case 'plan-saran':{const o=JSON.parse(decodeURIComponent(arg));S.plans.push({id:uid('pl'),sales:o.s,tgl:o.t,urut:S.plans.filter(p=>p.sales===o.s&&p.tgl===o.t).length+1,cust:o.c,baru:null,agenda:o.a,tOrder:o.o,tTagih:o.g,catatan:'',status:'rencana',alasan:'',by:S.me.id,visit:null});save();toast('Ditambahkan ke rute '+dShort(o.t));render();return true;}
  case 'kv-week':KV.date=+arg===0?today():addDays(KV.date||today(),+arg);renderModule();return true;}
  return false;}

/* ---------- REMINDER TAMBAHAN ---------- */
const _reminders=reminders;
reminders=function(role){const out=_reminders(role);const T=today();
  const fc=ALERTS?.counts||{};if(role==='sales'&&fc.followup_due)out.unshift({t:`${fc.followup_due} pelanggan perlu di-follow-up`,s:fc.followup_late?`${fc.followup_late} terlambat`:'Jadwal hari ini',tone:fc.followup_late?'bad':'warn',act:'go:followup',actTxt:'Buka jadwal'});
  if(['owner','admin'].includes(role)&&fc.followup_late)out.unshift({t:`${fc.followup_late} follow-up tim terlambat`,s:'Lihat sales dan pelanggannya',tone:'warn',act:'go:followup',actTxt:'Buka'});
  if(role==='sales'){const av=activeVisit(S.me.id);if(av)out.unshift({t:`Belum check-out: ${vName(av)}`,s:`Check-in ${fmtT(av.cin.ms)} — isi laporan kunjungan`,tone:'bad',act:'visit-end:'+av.id,actTxt:'Check-out'});
    const pend=S.plans.filter(p=>p.sales===S.me.id&&p.tgl===T&&!p.visit&&p.status!=='batal').sort((a,b)=>a.urut-b.urut);if(pend.length)out.unshift({t:`${pend.length} toko belum dikunjungi hari ini`,s:'Berikutnya: '+pend[0].urut+'. '+pName(pend[0])+' — '+pend[0].agenda.join(', '),tone:'warn',act:'go:kunjungan',actTxt:'Buka rute'});
    const cash=ALERTS?.visit_cash||0;if(cash)out.unshift({t:`Setor uang tagihan ${rp(cash)}`,s:'Uang tunai dari kunjungan belum diverifikasi admin',tone:'bad',act:'go:kunjungan',actTxt:'Lihat'});}
  if(['owner','admin'].includes(role)){salesList().forEach(u=>{const ps=S.plans.filter(p=>p.sales===u.id&&p.tgl===T&&p.status!=='batal');const vs=S.visits.filter(v=>v.sales===u.id&&v.tgl===T);if(ps.length&&!vs.length&&new Date().getHours()>=10)out.push({t:`${u.nama} belum check-in hari ini`,s:`${ps.length} kunjungan direncanakan`,tone:'warn',act:'go:kunjungan',actTxt:'Monitor'});});
    const fl=S.visits.filter(v=>v.tgl>=addDays(T,-1)&&visitFlags(v).length);if(fl.length&&role==='owner')out.push({t:`${fl.length} kunjungan perlu dicek`,s:'Durasi singkat / tanpa GPS / foto lama / lokasi jauh',tone:'warn',act:'go:kunjungan',actTxt:'Cek'});}
  return out.slice(0,10);};
/* ---- Surat Jalan / Trip / Muat ---- */
function sjCreate(oid){const o=ordById(oid),c=cust(o.cust);const short=o.items.filter(i=>prod(i.pid).stok<i.q);
  if(short.length){toast('Stok fisik kurang: '+short.map(i=>i.sku+' ('+prod(i.pid).stok+'/'+i.q+')').join(', ')+'. Tunggu barang masuk.','bad');return;}
  const g=S.users.find(u=>u.role==='gudang');const luar=/luar|karimun|bintan|tanjungpinang/i.test(c.area||'');
  const sj={id:uid('sj'),no:'SJ-'+(S.seq.sj++),order:oid,tgl:today(),mode:'armada',mobil:null,supir:null,checker:null,rute:c.area,status:'perlu_assign',fotoMuat:null,cek:null,sn:{},foto:[],trip:null,gudang:g?g.id:null};
  S.sjs.unshift(sj);o.status='surat_jalan';o.sjId=sj.id;reR(`${sj.no} dibuat → kepala gudang atur ${luar?'trip / ekspedisi':'trip'}`);}
function sjEdit(id){const s=sjById(id);const opt=(arr,blank)=>[['',blank],...arr];
  const mob=opt(S.vehicles.map(v=>[v.id,v.plat+' · '+v.jenis]),'— belum —'),sup=opt(S.users.filter(u=>u.role==='supir').map(u=>[u.id,u.nama]),'— belum —'),chk=opt(S.users.filter(u=>u.role==='checker').map(u=>[u.id,u.nama]),'— belum —');
  const trips=opt([...new Set(S.sjs.filter(x=>x.trip&&x.status==='siap_muat').map(x=>x.trip))].map(t=>[t,t]),'— trip baru / sendiri —');
  modal('Atur Surat Jalan · '+s.no,`${fld('Kirim via',sel('e-mode',[['armada','Armada Altech (mobil + supir)'],['ekspedisi','Ekspedisi / cargo (luar kota)']],s.mode||'armada'))}
    <div id="e-arm">${fld('Mobil',sel('e-mobil',mob,s.mobil||''))}<div class="grid grid-cols-2 gap-3">${fld('Supir',sel('e-supir',sup,s.supir||''))}${fld('Gabung ke trip',sel('e-trip',trips,s.trip||''))}</div></div>
    <div id="e-eks" class="hidden"><div class="grid grid-cols-2 gap-3">${fld('Nama ekspedisi',inp('e-ekspedisi','value="'+esc(s.ekspedisi||'')+'" placeholder="mis. Kapal cargo Batam–Karimun"'))}${fld('No. resi (bisa diisi nanti)',inp('e-resi','value="'+esc(s.resi||'')+'"'))}</div></div>
    <div class="grid grid-cols-2 gap-3">${fld('Checker',sel('e-checker',chk,s.checker||''))}${fld('Rute / area',sel('e-rute',S.settings.area.map(k=>[k,k]),s.rute))}</div>
    <button data-call="saveSjEdit" data-arg="${id}" class="w-full bg-navy text-white font-semibold py-2.5 rounded-lg">Simpan</button>`);
  const tg=()=>{const e=$('#e-mode').value==='ekspedisi';$('#e-arm').classList.toggle('hidden',e);$('#e-eks').classList.toggle('hidden',!e);};$('#e-mode').onchange=tg;tg();}
function saveSjEdit(id){const s=sjById(id);const g=i=>$('#'+i).value;s.mode=g('e-mode');s.checker=g('e-checker')||null;s.rute=g('e-rute');
  if(s.mode==='ekspedisi'){s.ekspedisi=g('e-ekspedisi');s.resi=g('e-resi');s.mobil=null;s.supir=null;s.trip=null;if(s.ekspedisi&&s.checker&&s.status==='perlu_assign')s.status='siap_muat';}
  else{s.mobil=g('e-mobil')||null;s.supir=g('e-supir')||null;let t=g('e-trip')||null;if(!t&&s.mobil&&s.supir&&!s.trip)t='TRIP-'+(S.seq.trip++);if(t){s.trip=t;const m=S.sjs.find(x=>x.trip===t&&x.id!==s.id);if(m){s.mobil=m.mobil;s.supir=m.supir;s.checker=s.checker||m.checker;}}
    if(s.mobil&&s.supir&&s.checker&&s.status==='perlu_assign')s.status='siap_muat';const v=S.vehicles.find(x=>x.id===s.mobil);if(v)v.status='dipakai';}
  reR(s.status==='siap_muat'?s.no+' siap dimuat — menunggu checker':'Disimpan (lengkapi mobil/supir/checker agar siap muat)',s.status==='siap_muat'?'ok':'info');}
function tripForm(){const pend=S.sjs.filter(s=>s.status==='perlu_assign');const mob=S.vehicles.filter(v=>v.status==='tersedia').map(v=>[v.id,v.plat+' · '+v.jenis+' ('+(v.kapasitas||'')+')']);const sup=S.users.filter(u=>u.role==='supir').map(u=>[u.id,u.nama]);const chk=S.users.filter(u=>u.role==='checker').map(u=>[u.id,u.nama]);
  if(!pend.length){toast('Tidak ada surat jalan menunggu','info');return;}
  modal('Buat Trip — gabungkan surat jalan',`<div class="bg-skysoft text-blue2 text-xs rounded-lg p-2.5 mb-4">Centang SJ yang searah untuk 1 mobil. Untuk luar kota, pakai "Ekspedisi / edit" di masing-masing SJ.</div>
    <div class="border border-line rounded-lg p-2 mb-3 max-h-56 overflow-y-auto">${pend.map(s=>{const o=ordById(s.order);return `<label class="flex items-center gap-2 py-1.5 text-sm border-b border-line last:border-0"><input type="checkbox" class="trip-sj w-4 h-4" value="${s.id}"> <span class="font-mono text-xs text-slate">${s.no}</span> <b>${esc(cust(o.cust).nama)}</b> <span class="text-xs text-slate">· ${esc(s.rute)} · ${o.items.reduce((a,i)=>a+i.q,0)} qty</span></label>`;}).join('')}</div>
    ${mob.length?fld('Mobil',sel('t-mobil',mob)):'<div class="text-sm text-bad mb-3">Tidak ada mobil tersedia — ubah status di Pengaturan → Armada.</div>'}<div class="grid grid-cols-2 gap-3">${fld('Supir',sel('t-supir',sup))}${fld('Checker',sel('t-checker',chk))}</div>
    <button data-call="saveTrip" class="w-full bg-navy text-white font-semibold py-2.5 rounded-lg">Buat Trip</button>`,{wide:true});}
function saveTrip(){const ids=$$('.trip-sj:checked').map(c=>c.value);if(!ids.length){toast('Pilih minimal 1 surat jalan','warn');return;}const m=$('#t-mobil');if(!m){toast('Tidak ada mobil','warn');return;}const mob=m.value,sup=$('#t-supir').value,chk=$('#t-checker').value;const no='TRIP-'+(S.seq.trip++);
  ids.forEach(id=>{const s=sjById(id);Object.assign(s,{trip:no,mode:'armada',mobil:mob,supir:sup,checker:chk,status:'siap_muat'});});const v=S.vehicles.find(x=>x.id===mob);if(v)v.status='dipakai';route='gudang';reR(`${no} dibuat — ${ids.length} tujuan, ${vehName(mob)}`);}
const groupOf=key=>key.startsWith('solo-')?[sjById(key.slice(5))].filter(s=>s.id):S.sjs.filter(s=>s.trip===key&&s.status==='siap_muat');
let muatFoto=null;
function muatCek(key){const list=groupOf(key);if(!list.length)return;const can=['checker','gudang','owner'].includes(S.me.role);const done=list.every(s=>s.cek);muatFoto=list[0].fotoMuat?list[0].fotoMuat.name:null;
  modal('Cek Muatan · '+(list[0].trip||list[0].no),`<div class="bg-skysoft text-blue2 text-xs rounded-lg p-2.5 mb-4">Hitung fisik tiap item, centang bila sesuai SJ. Unit bergaransi (AC/MCCB) wajib scan serial number — dipakai untuk klaim garansi pelanggan.</div>
    ${list.map(s=>{const o=ordById(s.order);return `<div class="border border-line rounded-xl p-3 mb-3"><div class="font-semibold text-sm mb-2">${s.no} · ${esc(cust(o.cust).nama)}</div>${o.items.map(it=>{const sn=needSN(it.pid);const cur=(s.sn&&s.sn[it.pid])||[];return `<div class="py-2 border-t border-line first:border-0"><label class="flex items-center gap-2 text-sm"><input type="checkbox" class="mc-ok w-4 h-4" ${s.cek||done?'checked':''} ${can&&!s.cek?'':'disabled'}> <span class="flex-1">${esc(it.n)} <span class="text-[11px] text-slate font-mono">${it.sku}</span></span><b class="tabular">${it.q} ${prod(it.pid).satuan}</b></label>${sn?`<div class="mt-1.5"><textarea data-sj="${s.id}" data-pid="${it.pid}" data-q="${it.q}" rows="2" ${can&&!s.cek?'':'disabled'} placeholder="Scan ${it.q} serial number (1 per baris)" class="mc-sn w-full rounded-lg border border-line bg-cream px-2 py-1.5 text-xs font-mono">${esc(cur.join('\n'))}</textarea>${can&&!s.cek?`<button type="button" data-call="fifo" class="text-[11px] font-semibold text-blue">⚡ Isi otomatis dari stok gudang (FIFO) — demo scan</button>`:''}</div>`:''}</div>`;}).join('')}</div>`;}).join('')}
    ${can&&!done?`${uploadBox('mc-foto','Foto muatan di bak / box mobil (wajib)',muatFoto)}<button data-call="saveMuatCek" data-arg="${key}" class="w-full bg-ok text-white font-semibold py-2.5 rounded-lg">✓ Muatan sesuai — simpan</button>`:`<div class="text-sm text-ok">✓ Dicek ${uName(list[0].cek&&list[0].cek.by)} · ${esc(list[0].cek&&list[0].cek.ts||'')} · foto ${esc(muatFoto||'-')}</div>`}`,{wide:true});
  const f=$('#mc-foto');if(f)f.onchange=e=>{if(e.target.files[0]){muatFoto=e.target.files[0].name;$('#mc-foto-n').textContent='✓ '+muatFoto;}};}
function fifoSN(b){const ta=b.previousElementSibling;const pid=ta.dataset.pid,q=+ta.dataset.q;const used=new Set($$('.mc-sn').filter(x=>x!==ta).flatMap(x=>x.value.split(/\s+/)));S.sjs.filter(s=>s.cek&&s.status==='siap_muat').forEach(s=>Object.values(s.sn||{}).flat().forEach(x=>used.add(x)));
  const a=S.units.filter(u=>u.pid===pid&&u.status==='gudang'&&!used.has(u.sn)).slice(0,q).map(u=>u.sn);ta.value=a.join('\n');if(a.length<q)toast(`Hanya ${a.length} SN tersedia di gudang`,'warn');}
function saveMuatCek(key){const list=groupOf(key);if($$('.mc-ok').some(c=>!c.checked)){toast('Centang semua item yang sudah dihitung','warn');return;}if(!muatFoto){toast('Foto muatan wajib','warn');return;}
  const errs=[],seen=new Set();const reservedSN=new Set();S.sjs.filter(s=>s.cek&&s.status==='siap_muat').forEach(s=>Object.values(s.sn||{}).flat().forEach(x=>reservedSN.add(x)));
  const plan={};$$('.mc-sn').forEach(ta=>{const sns=ta.value.split(/[\s,;]+/).map(x=>x.trim()).filter(Boolean);const pid=ta.dataset.pid,q=+ta.dataset.q;if(sns.length!==q)errs.push(`${prod(pid).sku}: ${sns.length}/${q} SN`);
    sns.forEach(sn=>{const u=S.units.find(x=>x.sn===sn);if(!u)errs.push('SN tidak dikenal '+sn);else if(u.pid!==pid)errs.push(sn+' bukan '+prod(pid).sku);else if(u.status!=='gudang'||reservedSN.has(sn))errs.push(sn+' sudah keluar/dipakai');if(seen.has(sn))errs.push('SN dobel '+sn);seen.add(sn);});
    (plan[ta.dataset.sj]=plan[ta.dataset.sj]||{})[pid]=sns;});
  if(errs.length){toast(errs.slice(0,2).join(' · '),'bad');return;}
  list.forEach(s=>{s.sn=plan[s.id]||{};s.cek={by:S.me.id,ts:nowTS()};s.fotoMuat={name:muatFoto,ts:nowTS()};});reR('Muatan dicek & SN tercatat — siap berangkat');}
function tripKirim(key){const list=groupOf(key);if(!list.length)return;if(!list.every(s=>s.cek)){toast('Checker belum cek muatan + foto','warn');return;}
  const need={};list.forEach(s=>ordById(s.order).items.forEach(i=>need[i.pid]=(need[i.pid]||0)+i.q));const short=Object.entries(need).filter(([p,q])=>prod(p).stok<q);if(short.length){toast('Stok fisik kurang: '+short.map(([p])=>prod(p).sku).join(', '),'bad');return;}
  list.forEach(s=>{const o=ordById(s.order);s.status='dikirim';s.berangkat=nowTS();o.status='dikirim';o.items.forEach(i=>{const p=prod(i.pid);p.stok-=i.q;S.moves.push({id:uid('mv'),tgl:today(),pid:p.id,q:-i.q,ref:o.no+' / '+s.no,ket:'Keluar · '+(s.mode==='ekspedisi'?'ekspedisi':s.trip||'kirim'),by:S.me.id});});
    Object.values(s.sn||{}).flat().forEach(sn=>{const u=S.units.find(x=>x.sn===sn);if(u){u.status='terkirim';u.sj=s.id;u.cust=o.cust;}});});
  reR(list[0].mode==='ekspedisi'?'Diserahkan ke ekspedisi — stok berkurang':'Trip berangkat — stok berkurang, supir menuju lokasi');}
let serahFoto=null;
function serahTerima(id){const s=sjById(id),o=ordById(s.order),c=cust(o.cust);serahFoto=null;const eks=s.mode==='ekspedisi';
  modal((eks?'Konfirmasi Diterima · ':'Serah Terima · ')+s.no,`<div class="bg-skysoft text-blue2 text-xs rounded-lg p-2.5 mb-4">${eks?'Isi berdasarkan konfirmasi pelanggan / bukti terima ekspedisi.':'Wajib foto bongkar & nama penerima. Catat bila ada retur/kurang/rusak.'} Tanggal ini = mulai garansi unit ber-SN.</div>
    ${fld('Nama penerima (TTD)',inp('st-ttd','value="'+esc(o.penerima||'')+'"'))}${uploadBox('st-foto',eks?'Foto bukti terima / POD (wajib)':'Foto bongkar + TTD (wajib)',null)}
    ${fld('Retur / kurang / rusak',inp('st-retur','placeholder="kosongkan bila tidak ada"'))}${fld('Kendala di lapangan',inp('st-kendala'))}
    ${['cod','cash'].includes(o.bayar)&&!eks?fld('Uang diterima supir (Rp) — setor ke admin',inp('st-uang','type=number value='+oTotal(o))):`<div class="text-xs text-slate mb-3">Pembayaran <b>${o.bayar}</b> — invoice dibuat otomatis${o.bayar==='kredit'?' (TOP '+(c.top||0)+' hari)':''}.</div>`}
    <button data-call="doSerah" data-arg="${id}" class="w-full bg-ok text-white font-semibold py-2.5 rounded-lg">Selesaikan</button>`);
  $('#st-foto').onchange=e=>{if(e.target.files[0]){serahFoto=e.target.files[0].name;$('#st-foto-n').textContent='✓ '+serahFoto;}};}
function doSerah(id){if(!serahFoto){toast('Foto wajib','warn');return;}const s=sjById(id),o=ordById(s.order),c=cust(o.cust);const g=i=>{const e=$('#'+i);return e?e.value:'';};
  s.status='selesai';o.status='selesai';o.ttd=g('st-ttd');s.foto=(s.foto||[]).concat([{name:serahFoto,ts:nowTS()}]);const ret=g('st-retur');if(ret)o.retur=[{ket:ret,ts:nowTS()}];o.kendala=g('st-kendala');
  Object.values(s.sn||{}).flat().forEach(sn=>{const u=S.units.find(x=>x.sn===sn);if(u)u.tgl=today();});
  if(!o.faktur)o.faktur='INV-'+(S.seq.inv++);const top=o.bayar==='kredit'?(c.top||0):0;const inv={id:uid('inv'),order:o.id,cust:o.cust,jumlah:oTotal(o),sisa:oTotal(o),jto:addDays(today(),top),giro:null,status:'belum',fp:''};S.invoices.unshift(inv);
  const uang=+g('st-uang');if(uang>0)S.payments.unshift({id:uid('p'),cust:o.cust,inv:inv.id,tgl:today(),jumlah:uang,metode:o.bayar,diterima:s.supir||S.me.id,status:'pending'});
  if(s.mobil&&!S.sjs.some(x=>x.mobil===s.mobil&&x.status!=='selesai')){const v=S.vehicles.find(x=>x.id===s.mobil);if(v)v.status='tersedia';}
  recalcInvoices();reR(o.bayar==='kredit'?`Selesai — ${o.faktur} terbit, JTO ${dShort(inv.jto)}`:uang>0?'Selesai — uang disetor, menunggu verifikasi admin':`Selesai — ${o.faktur} terbit, menunggu pembayaran`);}

/* ---- Pembayaran ---- */
let payBukti=null;
function payForm(id){const i=S.invoices.find(x=>x.id===id),c=cust(i.cust);payBukti=null;modal('Catat Pembayaran · '+esc(c.nama),`<div class="bg-cream rounded-lg p-3 text-sm mb-4 flex justify-between gap-3"><span>Sisa ${esc(ordById(i.order).faktur||'')}</span><b class="text-bad">${rp(i.sisa)}</b></div>${fld('Jumlah bayar (Rp)',inp('pay-jml','type=number value='+i.sisa))}${fld('Metode',sel('pay-metode',[['transfer','Transfer bank'],['cash','Cash (via sales/admin)'],['giro','Giro / cek mundur']]))}<div id="giroBox" class="hidden">${fld('Tanggal giro cair',inp('pay-giro','type=date value='+addDays(today(),7)))}</div>${uploadBox('pay-bukti','Bukti transfer / foto giro',null)}<button data-call="savePay" data-arg="${id}" class="w-full bg-ok text-white font-semibold py-2.5 rounded-lg">Simpan — menunggu verifikasi admin</button>`);
  $('#pay-metode').onchange=e=>$('#giroBox').classList.toggle('hidden',e.target.value!=='giro');$('#pay-bukti').onchange=e=>{if(e.target.files[0]){payBukti=e.target.files[0].name;$('#pay-bukti-n').textContent='✓ '+payBukti;}};}
function savePay(id){const i=S.invoices.find(x=>x.id===id),g=k=>$('#'+k).value,jml=+g('pay-jml')||0,met=g('pay-metode');if(jml<=0){toast('Isi jumlah','warn');return;}const p={id:uid('p'),cust:i.cust,inv:i.id,tgl:today(),jumlah:jml,metode:met,diterima:S.me.id,status:'pending',bukti:payBukti};if(met==='giro'){p.giroCair=g('pay-giro');i.giro=p.giroCair;}S.payments.unshift(p);recalcInvoices();reR('Pembayaran diinput — menunggu verifikasi','info');}
function waForm(id){const i=S.invoices.find(x=>x.id===id),c=cust(i.cust),o=ordById(i.order),d=daysTo(i.jto);
  const msg=`Selamat ${new Date().getHours()<11?'pagi':new Date().getHours()<15?'siang':'sore'} ${c.kontak||'Bapak/Ibu'},\n\nKami dari ${S.settings.perusahaan} ingin mengingatkan tagihan invoice ${o.faktur||o.no} sebesar ${rp(i.sisa)} yang ${d<0?'telah jatuh tempo pada '+dID(i.jto):'jatuh tempo pada '+dID(i.jto)}.\n\nPembayaran dapat ditransfer ke ${S.settings.bank}.\n\nTerima kasih atas kerja samanya.\n${S.me.nama} — ${S.settings.perusahaan}`;
  modal('Reminder WhatsApp · '+esc(c.nama),`${txa('wa-msg',msg,'rows=10 style="font-family:Inter"')}<a id="wa-go" target="_blank" rel="noopener" href="#" class="block text-center bg-ok text-white font-semibold py-2.5 rounded-lg mt-3">Buka WhatsApp ke ${esc(c.hp||'-')}</a>`);
  const up=()=>{$('#wa-go').href='https://wa.me/'+waNum(c.hp)+'?text='+encodeURIComponent($('#wa-msg').value);};$('#wa-msg').oninput=up;up();}

/* ---- Cetak ---- */
function terbilang(n){n=Math.floor(Math.abs(n||0));const h=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
  const f=x=>x<12?h[x]:x<20?f(x-10)+' belas':x<100?f(Math.floor(x/10))+' puluh '+f(x%10):x<200?'seratus '+f(x-100):x<1000?f(Math.floor(x/100))+' ratus '+f(x%100):x<2000?'seribu '+f(x-1000):x<1e6?f(Math.floor(x/1000))+' ribu '+f(x%1000):x<1e9?f(Math.floor(x/1e6))+' juta '+f(x%1e6):x<1e12?f(Math.floor(x/1e9))+' miliar '+f(x%1e9):f(Math.floor(x/1e12))+' triliun '+f(x%1e12);
  const s=(f(n)||'nol').replace(/\s+/g,' ').trim();return s.charAt(0).toUpperCase()+s.slice(1)+' rupiah';}
const PS={th:'padding:7px;text-align:left;font-size:11px;letter-spacing:.04em;text-transform:uppercase',td:'padding:7px;border-bottom:1px solid #E6E6EA;vertical-align:top'};
function printHead(title,no,date){const s=S.settings;return `<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #24272E;padding-bottom:12px;margin-bottom:16px"><div style="display:flex;gap:14px;align-items:center"><img src="${LOGO}" style="height:54px"><div style="font-size:11px;color:#62656E;line-height:1.5"><b style="color:#24272E;font-size:13px">${esc(s.perusahaan)}</b><br>${esc(s.alamatUsaha)}<br>${esc(s.telpUsaha)}${s.email?' · '+esc(s.email):''}<br>Dealer resmi Hisense · Philips · Siemens · Cabang Batam</div></div><div style="text-align:right"><div style="font-size:22px;font-weight:800;letter-spacing:.02em">${title}</div><div style="font-family:monospace;font-size:13px">${esc(no)}</div><div style="font-size:12px;color:#62656E">${dID(date)}</div></div></div>`;}
function doPrint(html){const doc=`<div style="font-family:Inter,Arial,sans-serif;color:#16181D;max-width:760px">${html}<div style="font-size:9px;color:#9aa3b2;margin-top:18px">Dicetak dari ALTECH CRM · ${nowTS()}</div></div>`;$('#printArea').innerHTML=doc;
  modal('Pratinjau dokumen',`<div class="flex gap-2 mb-3 flex-wrap"><button data-call="tryPrint" class="bg-navy text-white font-semibold px-4 py-2 rounded-lg text-sm">🖨 Cetak / Simpan PDF</button><span id="pr-note" class="text-xs text-slate self-center">Pilih "Save as PDF" di dialog cetak untuk kirim ke pelanggan.</span></div><div class="border border-line rounded-lg p-5 bg-white overflow-x-auto">${doc}</div>`,{wide:true});}
function tryPrint(){let ok=true;try{window.print();}catch(e){ok=false;}setTimeout(()=>{const n=$('#pr-note');if(n)n.innerHTML='Jika dialog cetak tidak muncul (mode pratinjau di Claude), buka file <b>ALTECH_CRM.html</b> langsung di Chrome — tombol cetak berfungsi normal di sana.';},700);}
function itemsPrint(items,o,withPrice=true){const sat=i=>prod(i.pid).satuan||'';return `<table style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr style="background:#24272E;color:#fff"><th style="${PS.th}">No</th><th style="${PS.th}">Barang</th><th style="${PS.th};text-align:right">Qty</th>${withPrice?`<th style="${PS.th};text-align:right">Harga</th><th style="${PS.th};text-align:right">Jumlah</th>`:''}</tr></thead><tbody>${items.map((it,ix)=>`<tr><td style="${PS.td}">${ix+1}</td><td style="${PS.td}">${esc(it.n)}<div style="font-size:10px;color:#62656E;font-family:monospace">${esc(it.sku||'')}</div>${it._sn?`<div style="font-size:10px;color:#62656E">SN: ${esc(it._sn.join(', '))}</div>`:''}</td><td style="${PS.td};text-align:right;white-space:nowrap">${it.q} ${sat(it)}</td>${withPrice?`<td style="${PS.td};text-align:right;white-space:nowrap">${rp(it.h)}</td><td style="${PS.td};text-align:right;white-space:nowrap">${rp(it.q*it.h)}</td>`:''}</tr>`).join('')}</tbody>${withPrice?`<tfoot><tr><td colspan="4" style="padding:6px 7px;text-align:right">Subtotal (DPP)</td><td style="padding:6px 7px;text-align:right">${rp(oSub(o))}</td></tr><tr><td colspan="4" style="padding:2px 7px;text-align:right">PPN ${o.ppn?(o.ppnRate||S.settings.ppn)+'%':'—'}</td><td style="padding:2px 7px;text-align:right">${rp(oPPN(o))}</td></tr><tr><td colspan="4" style="padding:7px;text-align:right;font-weight:800">TOTAL</td><td style="padding:7px;text-align:right;font-weight:800;font-size:14px;border-top:2px solid #24272E">${rp(oTotal(o))}</td></tr></tfoot>`:''}</table>${withPrice?`<div style="font-size:11px;font-style:italic;margin-top:6px">Terbilang: ${terbilang(oTotal(o))}</div>`:''}`;}
const sign=arr=>`<table style="width:100%;margin-top:36px;font-size:12px;text-align:center"><tr>${arr.map(a=>`<td>${a[0]}<br><br><br><br>( ${esc(a[1])} )</td>`).join('')}</tr></table>`;
function fakturPrint(oid){const o=ordById(oid),c=cust(o.cust);const ship=SHIPPED.includes(o.status);if(ship&&!o.faktur){o.faktur='INV-'+(S.seq.inv++);save();}const inv=S.invoices.find(x=>x.order===oid);const s=S.settings;
  doPrint(`${printHead(ship?'INVOICE':'PROFORMA',ship?o.faktur:'PRO-'+o.no,today())}<table style="width:100%;font-size:12px;margin-bottom:12px"><tr><td style="vertical-align:top;width:55%"><b>Kepada Yth.</b><br>${esc(c.nama)}<br>${esc(c.alamat||'')}<br>${esc(c.kontak||'')} ${esc(c.hp||'')}${c.npwp&&c.npwp!=='-'?'<br>NPWP: '+esc(c.npwp):''}</td><td style="vertical-align:top;text-align:right">No. SO: <b>${o.no}</b>${o.po?'<br>PO: '+esc(o.po):''}${o.proyek?'<br>Proyek: '+esc(o.proyek):''}<br>Pembayaran: <b>${o.bayar.toUpperCase()}</b>${o.bayar==='kredit'?'<br>Jatuh tempo: <b>'+dID(inv?inv.jto:addDays(today(),c.top||0))+'</b>':''}</td></tr></table>${itemsPrint(o.items,o)}
    ${inv&&inv.sisa<inv.jumlah?`<div style="text-align:right;font-size:12px;margin-top:6px">Sudah dibayar ${rp(inv.jumlah-inv.sisa)} · <b style="color:#CF364C">Sisa ${rp(inv.sisa)}</b></div>`:''}${o.promo&&o.promo.val?`<div style="font-size:11px;margin-top:6px">Program: ${esc(o.promo.nama)} — ${rp(o.promo.val)}</div>`:''}
    <div style="margin-top:14px;font-size:12px;background:#F5F5F7;padding:10px;border-radius:6px"><b>Pembayaran ke:</b> ${esc(s.bank)}<br>Mohon cantumkan no. invoice pada berita transfer. NPWP penjual: ${esc(s.npwp)}</div>${sign([['Hormat kami,',s.perusahaan],['Diterima oleh,',c.nama]])}`);}
function quotePrint(qid){const q=quoteById(qid),c=cust(q.cust),s=S.settings;const qo=Object.assign({ppnRate:S.settings.ppn},q);
  doPrint(`${printHead('PENAWARAN HARGA',q.no,q.tgl)}<div style="font-size:12px;margin-bottom:12px"><b>Kepada Yth.</b><br>${esc(c.nama)}<br>${esc(c.kontak?'Up. '+c.kontak:'')}<br>${esc(c.alamat||'')}</div><div style="font-size:12px;margin-bottom:10px">Perihal: <b>Penawaran harga — ${esc(q.proyek)}</b></div><p style="font-size:12px;margin-bottom:10px">Dengan hormat, bersama ini kami sampaikan penawaran harga produk resmi untuk kebutuhan proyek Bapak/Ibu sebagai berikut:</p>
    ${itemsPrint(q.items,qo)}<div style="font-size:11.5px;margin-top:14px;line-height:1.7"><b>Syarat & ketentuan</b><br>1. Penawaran berlaku sampai <b>${dID(q.berlaku)}</b>.<br>2. Harga ${q.ppn?'belum termasuk PPN (PPN dirinci terpisah di atas)':'tidak termasuk PPN'}.<br>3. Pembayaran: ${c.top?'tempo '+c.top+' hari setelah barang diterima':'cash / transfer sebelum pengiriman'}.<br>4. Barang original, bergaransi resmi principal (Hisense / Philips / Siemens).<br>5. Pengiriman dari gudang Batam; luar kota via ekspedisi.${q.catatan?'<br>6. '+esc(q.catatan):''}</div>
    <p style="font-size:12px;margin-top:10px">Demikian penawaran ini kami sampaikan. Atas perhatian dan kerja samanya kami ucapkan terima kasih.</p>${sign([['Hormat kami,',uName(q.sales)+' — '+s.perusahaan],['Disetujui,',c.nama]])}`);}
function sjPrint(sid){const sj=sjById(sid),o=ordById(sj.order),c=cust(o.cust);const items=o.items.map(i=>Object.assign({},i,{_sn:(sj.sn||{})[i.pid]}));
  doPrint(`${printHead('SURAT JALAN',sj.no,sj.tgl)}<table style="width:100%;font-size:12px;margin-bottom:12px"><tr><td style="vertical-align:top;width:55%"><b>Kirim ke:</b><br>${esc(c.nama)}<br>${esc(o.alamat||c.alamat||'')}<br>Penerima: ${esc(o.penerima||'')} ${esc(o.hp||'')}</td><td style="vertical-align:top;text-align:right">No. SO: <b>${o.no}</b>${o.po?'<br>PO: '+esc(o.po):''}<br>${sj.mode==='ekspedisi'?'Ekspedisi: '+esc(sj.ekspedisi||'')+(sj.resi?'<br>Resi: '+esc(sj.resi):''):'Mobil: '+vehName(sj.mobil)+'<br>Supir: '+uName(sj.supir)+(sj.trip?'<br>'+sj.trip:'')}</td></tr></table>${itemsPrint(items,o,false)}
    <div style="font-size:11px;margin-top:10px">Barang telah diterima dalam keadaan baik & jumlah sesuai. Simpan surat jalan ini sebagai bukti garansi unit (SN).</div>${sign([['Kepala Gudang',uName(sj.gudang||(S.users.find(u=>u.role==='gudang')||{}).id)],['Checker',uName(sj.checker)],[sj.mode==='ekspedisi'?'Ekspedisi':'Supir',sj.mode==='ekspedisi'?(sj.ekspedisi||''):uName(sj.supir)],['Penerima',o.penerima||c.nama]])}`);}
function fakeFoto(label,cb){modal(label,`<div class="border-2 border-dashed border-line rounded-xl p-8 text-center text-slate"><div class="text-4xl mb-2">📷</div><div class="text-sm">Ambil / pilih foto</div><input id="ff" type="file" accept="image/*" capture="environment" class="hidden"><button data-call="pick" data-arg="ff" class="mt-3 text-xs font-semibold bg-navy text-white rounded-lg px-3 py-2">Pilih foto</button><div id="ffn" class="text-xs text-ok mt-2"></div></div><button data-call="ffSave" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg mt-4">Simpan (timestamp otomatis)</button>`);let fn='foto_'+Date.now()+'.jpg';$('#ff').onchange=e=>{if(e.target.files[0]){fn=e.target.files[0].name;$('#ffn').textContent='✓ '+fn;}};window.__ffcb=()=>{window.__ffcb=null;cb(fn);};}

/* ===== ORDER, INVOICE, PEMBAYARAN ===== */
/* Tidak ikut data login: diambil saat sebuah layar membutuhkannya, lalu digabung ke S. */
const RECORD_TYPES = ['orders', 'invoices', 'payments'];
const TOKENS_PER_REQUEST = 200;
let savedRecords;    // per jenis: Map id → isi yang sudah ada di server
let recordRequests;  // kebutuhan yang sedang/sudah diambil sejak pindah menu
let readyRecords;    // kebutuhan yang datanya sudah ada di S
let recordsGeneration = 0;
let saveCount = 0;

/* Dipanggil saat masuk dan pindah menu, supaya layar selalu memakai data terbaru. */
function resetRecords() {
    recordsGeneration++;
    RECORD_TYPES.forEach(type => { S[type] = []; });
    savedRecords = Object.fromEntries(RECORD_TYPES.map(type => [type, new Map()]));
    recordRequests = new Map();
    readyRecords = new Set();
}

/* needs: {active, customer, visit, since, orders: [], invoices: [], payments: []} */
function recordTokens(needs) {
    const tokens = [];
    if (needs.active) tokens.push(['active', '1']);
    ['customer', 'visit', 'since'].forEach(key => { if (needs[key]) tokens.push([key, needs[key]]); });
    RECORD_TYPES.forEach(type => new Set((needs[type] || []).filter(Boolean)).forEach(id => tokens.push([type, id])));
    return tokens;
}

const tokenName = ([key, value]) => key + ':' + value;
const recordsReady = needs => !needs || recordTokens(needs).every(token => readyRecords.has(tokenName(token)));

function ensureRecords(needs) {
    const tokens = recordTokens(needs);
    const requests = recordRequests;
    const ready = readyRecords;
    const missing = tokens.filter(token => !requests.has(tokenName(token)));

    for (let start = 0; start < missing.length; start += TOKENS_PER_REQUEST) {
        const batch = missing.slice(start, start + TOKENS_PER_REQUEST);
        const request = fetchRecords(batch).then(
            () => batch.forEach(token => ready.add(tokenName(token))),
            error => {
                batch.forEach(token => requests.delete(tokenName(token)));
                throw error;
            });
        batch.forEach(token => requests.set(tokenName(token), request));
    }

    return Promise.all(tokens.map(token => requests.get(tokenName(token))));
}

async function fetchRecords(tokens) {
    const generation = recordsGeneration;
    const params = new URLSearchParams(tokens.map(([key, value]) => [RECORD_TYPES.includes(key) ? key + '[]' : key, value]));

    for (;;) {
        await saves;
        const before = saveCount;
        const data = await demoRequest('/demo/records?' + params);
        if (generation !== recordsGeneration) return;
        // Ada penyimpanan saat menunggu: jawaban ini bisa sudah basi, ambil ulang.
        if (before === saveCount) return mergeRecords(data);
    }
}

function mergeRecords(data) {
    RECORD_TYPES.forEach(type => {
        const local = new Map(S[type].map(record => [record.id, record]));
        data[type].forEach(record => {
            savedRecords[type].set(record.id, JSON.stringify(record));
            const existing = local.get(record.id);
            if (!existing) {
                S[type].push(record);
                return;
            }
            Object.keys(existing).forEach(key => delete existing[key]);
            Object.assign(existing, record);
        });
    });
}

/* Hanya yang berubah yang dikirim. "remove" hanya berisi data yang pernah dimuat lalu dihapus di sini. */
function recordChanges() {
    const changes = {};
    RECORD_TYPES.forEach(type => {
        const saved = savedRecords[type];
        const removed = new Set(saved.keys());
        const put = [];
        S[type].forEach(record => {
            removed.delete(record.id);
            const json = JSON.stringify(record);
            if (saved.get(record.id) === json) return;
            saved.set(record.id, json);
            readyRecords.add(tokenName([type, record.id]));
            put.push(JSON.parse(json));
        });
        removed.forEach(id => saved.delete(id));
        if (put.length || removed.size) changes[type] = {put, remove: [...removed]};
    });
    return changes;
}

let version = 0;
let NONAKTIF = new Set();
let savedProducts;
let savedCustomers;
let saves = Promise.resolve();
let saveFailed = false;

async function demoRequest(path, options = {}) {
    const response = await fetch(path, {
        ...options,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
        },
    });

    // Sesi habis (HP lama tidak dipakai, atau password diganti): kembali ke halaman login.
    if ([401, 419].includes(response.status) && S?.me) {
        S.me = null;
        location.reload();
    }

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || 'Server demo gagal merespons.');
    }

    return response.status === 204 ? null : response.json();
}

async function load() {
    const result = await demoRequest('/demo');
    S = result.state || {};
    S.me = result.me || null;
    version = result.version || 0;
    NONAKTIF = new Set(result.nonaktif || []);
    savedProducts = JSON.stringify(S.products);
    savedCustomers = JSON.stringify(S.customers);
    resetRecords();
    render();
    if (S.me) followupStart().catch(logError);
}

function showLoadError(error) {
    document.querySelector('#app').textContent = error.message;
}

async function doLogin() {
    const username = $('#lg-user').value.trim().toLowerCase();
    const password = $('#lg-pass').value;

    try {
        await demoRequest('/demo/login', {
            method: 'POST',
            body: JSON.stringify({username, password}),
        });
        await load();
    } catch (error) {
        $('#lg-err').textContent = error.message;
    }
}

function save() {
    catalogBuffer = null;
    saveCount++;
    const {products, customers, orders, invoices, payments, ...state} = S;
    const snapshot = JSON.stringify({...state, me: null});
    const productSnapshot = JSON.stringify(products);
    const customerSnapshot = JSON.stringify(customers);
    const changes = recordChanges();
    saves = saves.then(async () => {
        if (saveFailed) return;

        try {
            const state = JSON.parse(snapshot);
            if (productSnapshot !== savedProducts) state.products = JSON.parse(productSnapshot);
            if (customerSnapshot !== savedCustomers) state.customers = JSON.parse(customerSnapshot);
            const result = await demoRequest('/demo', {
                method: 'PUT',
                body: JSON.stringify({version, state, changes}),
            });
            version = result.version;
            savedProducts = productSnapshot;
            savedCustomers = customerSnapshot;
        } catch (error) {
            saveFailed = true;
            toast('Perubahan belum tersimpan. ' + error.message, 'bad');
        }
    });
    refreshAlerts().catch(logError);
}

async function logout() {
    await saves;

    try {
        await demoRequest('/demo/logout', {method: 'POST'});
        window.location.reload();
    } catch (error) {
        toast(error.message, 'bad');
    }
}

/* ===== INIT ===== */
load().catch(showLoadError);

/* Aplikasi bisa dipasang (PWA). Service worker hanya menyimpan aset statis, bukan data CRM. */
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
