/* =====================================================================
   FOLLOW-UP PELANGGAN: piala (platinum/gold/silver/bronze) · check-in WA,
   telepon, email, kunjungan · rekomendasi langganan lama · lonceng & notif HP
   Dimuat sebelum crm-demo.js dan memakai fungsi bantu dari sana saat dipanggil.
   ===================================================================== */
const TIER = {
    platinum: {t: 'Platinum', d: 'Hot prospek', c: '#2F7391', bg: '#E1F0F6'},
    gold: {t: 'Gold', d: 'Hangat', c: '#9A6A04', bg: '#FCF1D3'},
    silver: {t: 'Silver', d: 'Dingin', c: '#5F6875', bg: '#ECEEF2'},
    bronze: {t: 'Bronze', d: 'Jaga hubungan', c: '#96552A', bg: '#F7E8DC'},
};
const METHOD = {kunjungan: 'Kunjungan', wa: 'WhatsApp', telp: 'Telepon', email: 'Email'};
const everyDays = n => ({1: 'setiap hari', 7: 'setiap minggu', 14: 'setiap 2 minggu', 30: 'setiap bulan'}[n] || `setiap ${n} hari`);
const trophy = (k, size = 16) => `<svg aria-hidden="true" class="shrink-0" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${TIER[k] ? TIER[k].c : '#B9BCC4'}" fill-rule="evenodd"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.35A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.35 12H8a4 4 0 0 1-4-4V5h3V3Zm0 4H6v1a2 2 0 0 0 1 1.73V7Zm10 0v2.73A2 2 0 0 0 18 8V7h-1Z"/></svg>`;
const tierChip = k => TIER[k]
    ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap" style="color:${TIER[k].c};background:${TIER[k].bg}">${trophy(k, 13)}${TIER[k].t}</span>`
    : '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap bg-slate/10 text-slate">Belum ada piala</span>';
const resultLabel = (k, method) => k === 'tidak' && method !== 'kunjungan' ? 'Tidak merespons' : (HASIL[k] ? HASIL[k].t : '-');
const canFollow = () => can('followup', 'edit');
const canTier = () => can('followup', 'edit') || can('pelanggan', 'edit');

/* ---------- HALAMAN ---------- */
let FU = {data: null, request: 0, q: '', tier: '', sales: ''};

function mFollowup(role) {
    const list = [['today', 'Hari Ini'], ['all', 'Semua Pelanggan'], ['reko', 'Rekomendasi'], ...(role === 'sales' ? [] : [['team', 'Tim Sales']])];
    if (!list.some(t => t[0] === tab)) tab = 'today';
    window.__after = () => {
        if (FU.data) fuDraw();
        else fuReload().catch(logError);
    };
    return `${sTitle('Follow-up Pelanggan')}${tabs(list, tab)}<div id="fuBody">${loadingBox('Memuat jadwal follow-up...')}</div>`;
}

async function fuReload() {
    const request = ++FU.request;
    try {
        await saves;
        const data = await demoRequest('/demo/followups');
        if (request !== FU.request) return;
        FU.data = data;
        fuDraw();
    } catch (error) {
        const box = $('#fuBody');
        if (request === FU.request && box) showRetry(box, error, () => fuReload().catch(logError));
    }
}

function fuDraw() {
    const box = $('#fuBody');
    if (!box || !FU.data) return;
    box.innerHTML = ({all: fuAll, reko: fuReko, team: fuTeam}[tab] || fuToday)();
    const search = $('#fuQ');
    if (search) {
        search.oninput = () => {
            FU.q = search.value;
            fuAllRows();
        };
        $('#fuTierF').onchange = event => {
            FU.tier = event.target.value;
            fuAllRows();
        };
        fuAllRows();
    }
    const sales = $('#fuSales');
    if (sales) {
        sales.onchange = () => {
            FU.sales = sales.value;
            fuDraw();
        };
    }
    bindActions();
}

const fuSalesPick = () => S.me.role === 'sales' ? '' : `<select id="fuSales" aria-label="Pilih sales" class="rounded-lg border border-line bg-paper px-3 py-2 text-sm"><option value="">Semua sales</option>${salesList().map(u => `<option value="${esc(u.id)}" ${FU.sales === u.id ? 'selected' : ''}>${esc(u.nama)}</option>`).join('')}</select>`;
const fuMine = list => FU.sales ? list.filter(c => c.pic === FU.sales) : list;
const lateText = c => {
    if (c.late === null) return '<span class="text-slate">Belum dijadwalkan</span>';
    if (c.late > 0) return `<span class="text-bad font-semibold">Terlambat ${c.late} hari</span>`;
    if (c.late === 0) return '<span class="text-warn font-semibold">Hari ini</span>';
    return `<span class="text-slate">${dID(c.due_on)}</span>`;
};
const lastText = c => c.last_on ? `${METHOD[c.last_method] || '-'} ${dShort(c.last_on)}${c.last_result ? ' · ' + resultLabel(c.last_result, c.last_method) : ''}` : 'Belum pernah di-follow-up';
const checkBtn = id => canFollow() ? `<button data-call="fuCheck" data-arg="${esc(id)}" class="bg-blue text-white hover:bg-blue2 text-sm font-semibold px-3.5 py-2 rounded-lg whitespace-nowrap">Check-in</button>` : '';
const tierBtn = (id, tier) => canTier()
    ? `<button data-call="fuTier" data-arg="${esc(id)}" title="Ubah piala" class="rounded hover:opacity-75">${tierChip(tier)}</button>`
    : tierChip(tier);

function fuToday() {
    const due = fuMine(FU.data.due);
    const without = fuMine(FU.data.customers).filter(c => !c.tier).length;
    const count = tier => due.filter(c => c.tier === tier).length;
    const cards = Object.entries(TIER).map(([k, t]) => `<div class="bg-paper border border-line rounded-xl p-4 flex items-center gap-3 min-w-0">${trophy(k, 30)}<div class="min-w-0"><div class="font-display font-extrabold text-xl leading-tight tabular">${count(k)}</div><div class="text-xs text-slate">${t.t} · ${everyDays(FU.data.days[k])}</div></div></div>`).join('');
    const rows = due.map(c => `<div class="bg-paper border border-line rounded-xl p-3 sm:p-4 flex flex-wrap sm:flex-nowrap gap-3 items-center">
        ${trophy(c.tier, 26)}
        <div class="min-w-0 flex-1 basis-48"><div class="flex flex-wrap items-center gap-2"><button data-act="cust-view:${esc(c.id)}" class="font-semibold text-ink text-left hover:underline">${esc(c.nama)}</button>${tierBtn(c.id, c.tier)}</div>
        <div class="text-xs mt-1">${lateText(c)}${c.promise_on ? ` · janji ${dShort(c.promise_on)}` : ''}${S.me.role === 'sales' ? '' : ` · ${esc(uName(c.pic))}`}</div>
        <div class="text-xs text-slate mt-0.5">${esc(lastText(c))}</div></div>
        ${checkBtn(c.id)}</div>`).join('');
    return `${without ? `<div class="bg-warn/10 border border-warn/30 rounded-xl p-3 mb-4 text-sm flex flex-wrap items-center justify-between gap-2"><span><b>${without} pelanggan</b> belum punya piala, jadi belum muncul di jadwal.</span><button data-call="fuNoTier" class="text-sm font-semibold text-blue">Atur sekarang →</button></div>` : ''}
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">${cards}</div>
    <div class="flex items-center justify-between gap-2 mb-3 flex-wrap"><h3 class="font-display font-bold">${due.length ? `${due.length} pelanggan perlu dihubungi` : 'Jadwal hari ini'}</h3>${fuSalesPick()}</div>
    <div class="space-y-2">${rows || empty('Tidak ada follow-up yang jatuh tempo hari ini.')}</div>`;
}

function fuAll() {
    return `<div class="flex gap-2 mb-4 flex-wrap"><input id="fuQ" value="${esc(FU.q)}" aria-label="Cari pelanggan" placeholder="Cari nama, area, kontak…" class="flex-1 min-w-[200px] rounded-lg border border-line bg-paper px-3 py-2 text-sm">
    <select id="fuTierF" aria-label="Saring piala" class="rounded-lg border border-line bg-paper px-3 py-2 text-sm"><option value="">Semua piala</option>${Object.entries(TIER).map(([k, t]) => `<option value="${k}" ${FU.tier === k ? 'selected' : ''}>${t.t}</option>`).join('')}<option value="none" ${FU.tier === 'none' ? 'selected' : ''}>Belum ada piala</option></select>${fuSalesPick()}</div>
    <div id="fuRows"></div>`;
}

function fuAllRows() {
    const q = FU.q.trim().toLowerCase();
    const list = fuMine(FU.data.customers).filter(c => (!FU.tier || (FU.tier === 'none' ? !c.tier : c.tier === FU.tier))
        && (!q || [c.nama, c.area, c.kontak].join(' ').toLowerCase().includes(q)));
    const sales = S.me.role !== 'sales';
    $('#fuRows').innerHTML = table(['Pelanggan', 'Piala', ...(sales ? ['Sales'] : []), 'Follow-up terakhir', 'Berikutnya', ''], list.map(c => `<tr class="border-b border-line last:border-0">${td(`<button data-act="cust-view:${esc(c.id)}" class="font-medium text-left hover:underline">${esc(c.nama)}</button><div class="text-xs text-slate">${esc(c.area || '')}</div>`)}${td(tierBtn(c.id, c.tier))}${sales ? td(esc(uName(c.pic))) : ''}${td(esc(lastText(c)), 'text-xs')}${td(lateText(c), 'text-xs')}${td(checkBtn(c.id), 'text-right')}</tr>`).join(''), 'Tidak ada pelanggan yang cocok.');
    bindActions();
}

function fuReko() {
    const list = fuMine(FU.data.recommendations);
    return `<div class="flex items-start justify-between gap-3 mb-4 flex-wrap"><p class="text-sm text-slate max-w-2xl">Langganan yang sebaiknya dihubungi, dibaca dari Sales Order di aplikasi. Pola order seorang pelanggan mulai terbaca setelah 3 kali order.</p>${fuSalesPick()}</div>
    <div class="grid lg:grid-cols-2 gap-3">${list.map(c => `<div class="bg-paper border border-line rounded-xl p-4 flex flex-col gap-3"><div class="flex items-start justify-between gap-2"><div class="min-w-0"><button data-act="cust-view:${esc(c.id)}" class="font-semibold text-left hover:underline">${esc(c.nama)}</button><div class="text-xs text-slate">${esc(c.area || '')}${S.me.role === 'sales' ? '' : ' · ' + esc(uName(c.pic))}</div></div>${tierBtn(c.id, c.tier)}</div>
        <ul class="text-sm space-y-1">${c.reasons.map(r => `<li class="flex gap-2"><span aria-hidden="true" class="w-1.5 h-1.5 rounded-full bg-red mt-2 shrink-0"></span>${esc(r)}</li>`).join('')}</ul>
        <div class="flex flex-wrap items-end justify-between gap-3 mt-auto"><div class="text-xs text-slate min-w-0 flex-1 basis-40">${c.offer.length ? `Biasa beli: <span class="text-ink">${c.offer.map(esc).join(', ')}</span>` : ''}</div>${checkBtn(c.id)}</div></div>`).join('')}</div>
    ${list.length ? '' : empty('Belum ada rekomendasi. Daftar ini terisi seiring Sales Order baru masuk.')}`;
}

function fuTeam() {
    const n = (r, k) => (r.methods || {})[k] || 0;
    return `<p class="text-sm text-slate mb-4">Jumlah check-in 30 hari terakhir. Kunjungan punya bukti foto dan GPS; WhatsApp, telepon, dan email berdasarkan laporan sales.</p>
    ${table(['Sales', '>Pelanggan', '>Tanpa piala', '>Perlu hari ini', '>Terlambat', '>Kunjungan', '>WhatsApp', '>Telepon', '>Email', '>Jadi order', 'Notif HP'], FU.data.team.map(r => `<tr class="border-b border-line last:border-0">${td(esc(r.nama), 'font-medium')}${td(r.customers, 'text-right tabular')}${td(r.no_tier, 'text-right tabular')}${td(r.due, 'text-right tabular')}${td(r.late, 'text-right tabular ' + (r.late ? 'text-bad font-semibold' : ''))}${['kunjungan', 'wa', 'telp', 'email'].map(k => td(n(r, k), 'text-right tabular')).join('')}${td(r.deals, 'text-right tabular text-ok font-semibold')}${td(r.devices ? '<span class="text-ok font-semibold">Aktif</span>' : '<span class="text-bad font-semibold">Belum aktif</span>', 'whitespace-nowrap')}</tr>`).join(''))}`;
}

function fuNoTier() {
    FU.tier = 'none';
    tab = 'all';
    renderModule();
}

/* ---------- CHECK-IN ---------- */
function fuCheck(id) {
    const c = cust(id);
    const visit = S.me.role === 'sales' && can('kunjungan', 'edit');
    const methods = Object.entries(METHOD).filter(([k]) => k !== 'kunjungan' || visit);
    const pill = (name, value, label, checked) => `<label class="cursor-pointer"><input type="radio" name="${name}" value="${value}" ${checked ? 'checked' : ''} class="peer sr-only"><span class="block text-center text-sm font-semibold border border-line rounded-lg px-3 py-2.5 peer-checked:bg-navy peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-red">${label}</span></label>`;
    modal('Check-in · ' + esc(c.nama), `<div class="text-xs font-semibold text-slate mb-1">Follow-up lewat</div>
    <div class="grid grid-cols-2 ${visit ? 'sm:grid-cols-4' : 'sm:grid-cols-3'} gap-2 mb-4">${methods.map(([k, t]) => pill('fu-m', k, t, k === 'wa')).join('')}</div>
    <div id="fu-visit" class="hidden"><p class="text-sm text-slate mb-4">Check-in kunjungan memakai foto kamera dan lokasi GPS. Follow-up tercatat setelah Anda check-out dan mengisi laporan.</p><button data-call="fuVisit" data-arg="${esc(id)}" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Lanjut ke check-in kunjungan</button></div>
    <div id="fu-remote"><div id="fu-link" class="mb-4"></div>
    <div class="text-xs font-semibold text-slate mb-1">Hasil</div><div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">${Object.keys(HASIL).map(k => pill('fu-r', k, resultLabel(k, 'wa'), false)).join('')}</div>
    ${fld('Catatan (opsional)', '<textarea id="fu-note" rows="3" maxlength="2000" class="w-full rounded-lg border border-line bg-cream px-3 py-2 text-sm" placeholder="Apa yang dibahas, kebutuhan, keluhan…"></textarea>')}
    ${fld('Janji follow-up berikutnya (opsional, menggantikan jadwal piala)', inp('fu-next', `type="date" min="${addDays(today(), 1)}"`))}
    <button data-call="fuSave" data-arg="${esc(id)}" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Simpan check-in</button></div>`);
    const update = () => {
        const method = document.querySelector('input[name=fu-m]:checked').value;
        $('#fu-visit').classList.toggle('hidden', method !== 'kunjungan');
        $('#fu-remote').classList.toggle('hidden', method === 'kunjungan');
        $('#fu-link').innerHTML = contactLink(c, method);
    };
    $$('input[name=fu-m]').forEach(input => {
        input.onchange = update;
    });
    update();
}

/* Tombol untuk membuka WhatsApp, telepon, atau email langsung dari form. */
function contactLink(c, method) {
    if (method === 'kunjungan') return '';
    const hello = `Halo ${c.kontak || c.nama}, saya ${S.me.nama} dari ${S.settings.perusahaan}.`;
    const phone = waNum(c.hp);
    const href = {
        wa: phone && `https://wa.me/${phone}?text=${encodeURIComponent(hello)}`,
        telp: phone && `tel:+${phone}`,
        email: c.email && `mailto:${encodeURIComponent(c.email)}?body=${encodeURIComponent(hello)}`,
    }[method];
    if (!href) return `<p class="text-sm text-warn">${method === 'email' ? 'Email' : 'Nomor HP'} pelanggan ini belum diisi.</p>`;
    return `<a href="${esc(href)}" ${method === 'wa' ? 'target="_blank" rel="noopener"' : ''} class="block text-center border border-ok/40 text-ok font-semibold py-2.5 rounded-lg">${{wa: 'Buka WhatsApp', telp: 'Telepon', email: 'Tulis email ke'}[method]} ${esc(method === 'email' ? c.email : c.hp)}</a>`;
}

function fuVisit(id) {
    closeModal();
    handleAct('visit-new');
    const select = $('#vs-cust');
    if (select) select.value = id;
}

async function fuSave(id) {
    const button = $('[data-call="fuSave"]');
    const result = document.querySelector('input[name=fu-r]:checked');
    if (!result) {
        toast('Pilih hasil follow-up', 'warn');
        return;
    }
    button.disabled = true;
    try {
        await demoRequest('/demo/followups', {
            method: 'POST',
            body: JSON.stringify({
                cust: id,
                method: document.querySelector('input[name=fu-m]:checked').value,
                result: result.value,
                note: $('#fu-note').value.trim() || null,
                next_on: $('#fu-next').value || null,
            }),
        });
        closeModal();
        toast('Check-in tersimpan');
        fuChanged();
        if (result.value === 'deal' && can('penjualan', 'edit') && cust(id).status === 'aktif') handleAct('order-new:' + id);
    } catch (error) {
        button.disabled = false;
        toast(error.message, 'bad');
    }
}

/* Jadwal, badge, dan daftar pelanggan ikut diperbarui setelah check-in atau ganti piala. */
function fuChanged() {
    FU.data = null;
    if (route === 'followup') fuReload().catch(logError);
    if (route === 'pelanggan') loadCustomers(1).catch(logError);
    refreshAlerts().catch(logError);
}

/* ---------- PIALA ---------- */
const tierPicker = (name, current, days) => `<div class="grid grid-cols-2 gap-2 mb-4">${Object.entries(TIER).map(([k, t]) => `<label class="cursor-pointer"><input type="radio" name="${name}" value="${k}" ${current === k ? 'checked' : ''} class="peer sr-only"><span class="flex items-center gap-2.5 border border-line rounded-lg p-3 peer-checked:border-red peer-checked:bg-skysoft peer-focus-visible:ring-2 peer-focus-visible:ring-red">${trophy(k, 26)}<span class="min-w-0"><b class="block text-sm">${t.t}</b><span class="block text-xs text-slate">${t.d}, ${everyDays(days[k])}</span></span></span></label>`).join('')}</div>`;

async function fuTier(id) {
    modal('Piala · ' + esc(cust(id).nama), `<div id="tierBox">${loadingBox('Memuat...')}</div>`);
    const box = $('#tierBox');
    try {
        const data = await demoRequest('/demo/followups/' + encodeURIComponent(id));
        if (!box.isConnected) return;
        box.innerHTML = `${tierPicker('tier', data.tier, data.days)}${fld('Alasan (opsional)', inp('tier-why', 'maxlength="255" placeholder="mis. minta penawaran proyek"'))}<button data-call="fuTierSave" data-arg="${esc(id)}" class="w-full bg-blue text-white font-semibold py-2.5 rounded-lg">Simpan piala</button>`;
    } catch (error) {
        if (box.isConnected) showRetry(box, error, () => fuTier(id).catch(logError));
    }
}

async function fuTierSave(id) {
    const picked = document.querySelector('input[name=tier]:checked');
    if (!picked) {
        toast('Pilih piala', 'warn');
        return;
    }
    if (await tierPut(id, picked.value, $('#tier-why').value.trim())) {
        closeModal();
        toast('Piala disimpan: ' + TIER[picked.value].t);
    }
}

async function tierPut(id, tier, reason) {
    try {
        // Pelanggan baru harus tersimpan dulu sebelum pialanya bisa dicatat.
        await saves;
        if (saveFailed) return false;
        await demoRequest(`/demo/followups/${encodeURIComponent(id)}/tier`, {method: 'PUT', body: JSON.stringify({tier, reason: reason || null})});
        fuChanged();
        return true;
    } catch (error) {
        toast('Piala belum tersimpan. ' + error.message, 'bad');
        return false;
    }
}

/* Bagian follow-up di dialog detail pelanggan. */
async function fuCustomer(id) {
    const box = $('#fuCust');
    if (!box) return;
    try {
        await saves;
        const data = await demoRequest('/demo/followups/' + encodeURIComponent(id));
        if (!box.isConnected) return;
        const rows = [
            ...data.history.map(h => ({at: h.at, html: `<b>${METHOD[h.method] || esc(h.method)}</b> · ${esc(resultLabel(h.result, h.method))} · ${esc(uName(h.sales))}${h.note ? `<div class="text-slate">${esc(h.note)}</div>` : ''}${h.next_on ? `<div class="text-slate">Janji berikutnya ${dShort(h.next_on.slice(0, 10))}</div>` : ''}`})),
            ...data.tiers.map(t => ({at: t.at, html: `Piala ${t.from ? TIER[t.from].t + ' → ' : ''}<b>${TIER[t.to].t}</b> · ${esc(uName(t.by))}${t.reason ? `<div class="text-slate">${esc(t.reason)}</div>` : ''}`})),
        ].sort((a, b) => b.at.localeCompare(a.at));
        box.innerHTML = `<div class="flex items-center justify-between gap-2 mb-2 flex-wrap"><h4 class="font-semibold text-sm">Follow-up</h4><div class="flex items-center gap-2">${tierBtn(id, data.tier)}${checkBtn(id)}</div></div>
        <div class="max-h-48 overflow-y-auto text-xs">${rows.map(r => `<div class="flex gap-3 py-1.5 border-b border-line last:border-0"><span class="text-slate shrink-0 w-20 tabular">${dShort(r.at.slice(0, 10))} ${r.at.slice(11, 16)}</span><div class="min-w-0">${r.html}</div></div>`).join('') || '<div class="text-sm text-slate">Belum ada follow-up.</div>'}</div>`;
    } catch (error) {
        if (box.isConnected) showRetry(box, error, () => fuCustomer(id).catch(logError));
    }
}

/* Pengaturan → Piala & Notif */
function setPiala() {
    const days = S.settings.piala || {};
    const base = {platinum: 1, gold: 7, silver: 14, bronze: 30};
    return panel('Jarak follow-up per piala', `<p class="text-sm text-slate mb-4">Pelanggan muncul lagi di jadwal dan notifikasi setelah sekian hari sejak check-in terakhir.</p>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">${Object.entries(TIER).map(([k, t]) => `<label class="border border-line rounded-xl p-3 flex items-center gap-3">${trophy(k, 30)}<span class="min-w-0 flex-1"><b class="block text-sm">${t.t}</b><span class="block text-xs text-slate mb-1">${t.d}</span><span class="flex items-center gap-2 text-sm"><input id="pl-${k}" type="number" min="1" max="365" value="${+days[k] || base[k]}" class="w-20 rounded-lg border border-line bg-cream px-2 py-1.5 text-sm"> hari</span></span></label>`).join('')}</div>
    ${can('pengaturan', 'edit') ? '<button data-call="pialaSave" class="mt-4 bg-navy text-white font-semibold py-2.5 px-4 rounded-lg text-sm">Simpan</button>' : ''}`);
}

function pialaSave() {
    const next = {};
    for (const k of Object.keys(TIER)) {
        const value = +$('#pl-' + k).value;
        if (!Number.isInteger(value) || value < 1 || value > 365) {
            toast(`Isi ${TIER[k].t} antara 1 sampai 365 hari`, 'warn');
            return;
        }
        next[k] = value;
    }
    S.settings.piala = next;
    FU.data = null;
    save();
    toast('Jarak follow-up disimpan');
}

/* ---------- LONCENG ---------- */
const BELL = '<svg aria-hidden="true" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
const bellButton = () => `<button data-call="bellOpen" aria-label="Notifikasi" title="Notifikasi" class="relative w-10 h-10 grid place-items-center rounded-lg border border-line text-slate hover:text-ink shrink-0">${BELL}<span data-badge="bell" class="absolute -top-1.5 -right-1.5">${navBadge('bell')}</span></button>`;

async function bellOpen() {
    modal('Notifikasi', `<div id="bellBox">${loadingBox('Memuat notifikasi...')}</div>`);
    const box = $('#bellBox');
    try {
        const data = await demoRequest('/demo/notifications');
        if (!box.isConnected) return;
        box.innerHTML = `${data.items.map(n => `<button data-call="closeAct" data-arg="go:followup" class="w-full text-left flex gap-3 py-3 border-b border-line hover:bg-cream"><span class="w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.read_at ? 'bg-line' : 'bg-red'}"></span><span class="min-w-0"><span class="block text-sm ${n.read_at ? '' : 'font-semibold'}">${esc(n.title)}</span><span class="block text-xs text-slate">${esc(n.body)}</span><span class="block text-xs text-slate mt-0.5">${dID(n.day.slice(0, 10))}</span></span></button>`).join('') || '<p class="text-sm text-slate py-4 text-center">Belum ada notifikasi.</p>'}
        <div id="pushBox" class="mt-4 text-sm"></div>`;
        drawPushBox().catch(logError);
        if (data.unread) {
            await demoRequest('/demo/notifications/read', {method: 'POST'});
            refreshAlerts().catch(logError);
        }
    } catch (error) {
        if (box.isConnected) showRetry(box, error, () => bellOpen().catch(logError));
    }
}

async function drawPushBox() {
    const box = $('#pushBox');
    if (!box) return;
    const on = pushSupported() && Notification.permission === 'granted' && await pushCurrent();
    if (!box.isConnected) return;
    if (on) box.innerHTML = '<div class="flex flex-wrap items-center justify-between gap-2 bg-cream rounded-lg p-3"><span>Notifikasi aktif di perangkat ini.</span><button data-call="pushTest" class="font-semibold text-blue">Kirim percobaan</button></div>';
    else if (pushSupported()) box.innerHTML = '<div class="flex flex-wrap items-center justify-between gap-2 bg-cream rounded-lg p-3"><span>Notifikasi belum aktif di perangkat ini.</span><button data-call="pushEnable" class="font-semibold text-blue">Aktifkan</button></div>';
    else box.innerHTML = `<div class="bg-cream rounded-lg p-3 text-slate">${isIos() ? 'Di iPhone, pasang dulu aplikasi ini ke Layar Utama untuk menerima notifikasi.' : 'Browser ini tidak mendukung notifikasi.'}</div>`;
}

/* ---------- NOTIFIKASI HP ---------- */
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
const isPhone = () => isIos() || /Android/.test(navigator.userAgent);
const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let pushKey = null;

const swReady = () => Promise.race([navigator.serviceWorker.ready, new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Aplikasi belum siap menerima notifikasi. Muat ulang halaman.')), 10000);
})]);

async function pushCurrent() {
    const registration = await navigator.serviceWorker.getRegistration();
    return registration ? registration.pushManager.getSubscription() : null;
}

/* Daftarkan perangkat ini atas nama pengguna yang sedang login. */
async function pushSync() {
    const raw = atob(pushKey.replace(/-/g, '+').replace(/_/g, '/'));
    const wanted = Uint8Array.from(raw, ch => ch.charCodeAt(0));
    const registration = await swReady();
    let subscription = await registration.pushManager.getSubscription();
    const used = subscription && new Uint8Array(subscription.options.applicationServerKey || []);
    if (subscription && used.join() !== wanted.join()) {
        await subscription.unsubscribe();
        subscription = null;
    }
    subscription = subscription || await registration.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: wanted});
    await demoRequest('/demo/push', {method: 'POST', body: JSON.stringify(subscription)});
}

async function pushEnable() {
    try {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
            pushGate();
            if (!$('#pushGate')) toast('Izin notifikasi ditolak. Aktifkan lewat pengaturan browser.', 'warn');
            return;
        }
        if (!pushKey) pushKey = (await demoRequest('/demo/push')).key;
        if (!pushKey) throw new Error('Notifikasi belum siap di server.');
        await pushSync();
        $('#pushGate')?.remove();
        toast('Notifikasi aktif di perangkat ini');
        drawPushBox().catch(logError);
    } catch (error) {
        toast(error.message, 'bad');
        // Izin sudah diberikan tetapi layanan push gagal: jangan sampai sales tidak bisa bekerja.
        const skip = $('#pushSkip');
        if (skip) skip.hidden = false;
    }
}

async function pushTest() {
    try {
        const result = await demoRequest('/demo/push/test', {method: 'POST'});
        toast(result.sent ? 'Notifikasi percobaan dikirim' : 'Notifikasi gagal dikirim ke perangkat ini', result.sent ? 'ok' : 'bad');
    } catch (error) {
        toast(error.message, 'bad');
    }
}

/* Dipanggil sebelum logout supaya pengguna berikutnya di perangkat ini tidak menerima notifikasi orang lain. */
async function pushForget() {
    try {
        const subscription = pushSupported() ? await pushCurrent() : null;
        if (!subscription) return;
        await demoRequest('/demo/push', {method: 'DELETE', body: JSON.stringify({endpoint: subscription.endpoint})});
        await subscription.unsubscribe();
    } catch (error) {
        logError(error);
    }
}

function pushSkip() {
    $('#pushGate')?.remove();
}

/* Sales wajib mengaktifkan notifikasi saat memakai HP. Dilewati bila HP atau servernya memang tidak mendukung. */
function pushGate() {
    $('#pushGate')?.remove();
    if (!S.me || S.me.role !== 'sales' || !isPhone() || !pushKey) return;
    let body;
    if (!pushSupported() && !isIos()) {
        // Biasanya browser di dalam aplikasi lain (WhatsApp, Instagram) yang tidak bisa menerima notifikasi.
        body = `<p class="text-sm text-slate mb-4">Browser ini tidak bisa menerima notifikasi.</p>
        <ol class="text-sm space-y-2 mb-5 list-decimal pl-5"><li>Buka aplikasi <b>Chrome</b> di HP.</li><li>Ketik alamat <b>${esc(location.host)}</b>, lalu login.</li></ol>`;
    } else if (!pushSupported()) {
        const ios = /OS (\d+)_(\d+)/.exec(navigator.userAgent);
        const tooOld = ios && (+ios[1] < 16 || (+ios[1] === 16 && +ios[2] < 4));
        if (isInstalled() || tooOld) return;
        body = `<p class="text-sm text-slate mb-4">Di iPhone, notifikasi hanya bisa masuk kalau aplikasi dipasang di Layar Utama.</p>
        <ol class="text-sm space-y-2 mb-5 list-decimal pl-5"><li>Ketuk tombol <b>Bagikan</b> di browser.</li><li>Pilih <b>Tambahkan ke Layar Utama</b>.</li><li>Buka <b>ALTECH CRM</b> dari Layar Utama, lalu login.</li></ol>`;
    } else if (Notification.permission === 'granted') {
        return;
    } else if (Notification.permission === 'denied') {
        body = `<p class="text-sm text-slate mb-4">Izin notifikasi untuk aplikasi ini sedang diblokir.</p>
        <ol class="text-sm space-y-2 mb-5 list-decimal pl-5"><li>Buka <b>Pengaturan</b> HP, lalu <b>Notifikasi</b>.</li><li>Pilih <b>ALTECH CRM</b> atau browser Anda, lalu izinkan.</li><li>Di Chrome, cek juga ikon di kiri alamat situs → <b>Izin</b> → <b>Notifikasi</b>.</li></ol>
        <button data-call="reloadPage" class="w-full bg-blue text-white font-semibold py-3 rounded-lg">Sudah saya izinkan</button>`;
    } else {
        body = `<p class="text-sm text-slate mb-5">Setiap pagi Anda menerima daftar pelanggan yang perlu di-follow-up. Ketuk tombol di bawah, lalu pilih <b>Izinkan</b>.</p>
        <button data-call="pushEnable" class="w-full bg-blue text-white font-semibold py-3 rounded-lg">Aktifkan notifikasi</button>`;
    }
    const gate = document.createElement('div');
    gate.id = 'pushGate';
    gate.className = 'fixed inset-0 z-[55] bg-deep/80 grid place-items-center p-5';
    gate.innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="pushGateTitle" class="bg-paper rounded-2xl w-full max-w-sm p-6"><div class="w-12 h-12 rounded-full bg-skysoft text-red grid place-items-center mb-4">${BELL}</div><h2 id="pushGateTitle" class="font-display font-bold text-lg mb-2">Notifikasi wajib aktif</h2>${body}
    <button id="pushSkip" data-call="pushSkip" hidden class="w-full mt-2 border border-line font-semibold py-3 rounded-lg text-sm">Lanjut dulu tanpa notifikasi</button>
    <button data-call="logout" class="w-full mt-3 text-sm text-slate py-2">Keluar</button></div>`;
    document.body.append(gate);
}

/* ---------- PASANG APLIKASI ---------- */
/* Spanduk pengingat di bagian atas, tampil di HP selama aplikasi belum dibuka sebagai aplikasi terpasang. */
let installPrompt = null;
let justInstalled = false;

function installDraw() {
    const slot = $('#installBar');
    if (!slot) return;
    if (!isPhone() || isInstalled()) {
        slot.innerHTML = '';
        return;
    }
    const text = justInstalled ? 'Sudah terpasang. Buka dari ikon <b>ALTECH CRM</b> di layar utama.' : '<b>Pasang aplikasi ALTECH CRM</b> di HP ini.';
    slot.innerHTML = `<div class="bg-navy text-white flex items-center justify-between gap-3 px-4 py-2 pt-[calc(env(safe-area-inset-top)+0.5rem)] text-sm"><span class="min-w-0">${text}</span>${justInstalled ? '' : '<button data-call="installApp" class="shrink-0 bg-red text-white font-semibold rounded-lg px-4 py-2">Pasang</button>'}</div>`;
}

/* Pakai dialog pasang bawaan browser bila ada; selain itu tampilkan langkah manual. */
async function installApp() {
    if (installPrompt) {
        const prompt = installPrompt;
        installPrompt = null;
        await prompt.prompt();
        return;
    }
    const steps = isIos()
        ? ['Buka halaman ini di <b>Safari</b>.', 'Ketuk tombol <b>Bagikan</b>.', 'Pilih <b>Tambahkan ke Layar Utama</b>.']
        : ['Buka halaman ini di <b>Chrome</b>.', 'Ketuk menu <b>⋮</b> di kanan atas.', 'Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.'];
    modal('Pasang aplikasi', `<ol class="text-sm space-y-2 list-decimal pl-5">${steps.map(step => `<li>${step}</li>`).join('')}</ol><p class="text-sm text-slate mt-4">Setelah itu buka <b>ALTECH CRM</b> dari layar utama.</p>`);
}

window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
});
window.addEventListener('appinstalled', () => {
    justInstalled = true;
    installDraw();
});

/* ---------- MULAI ---------- */
let bellChecked = 0;

/* Membuat ringkasan hari ini bila belum ada, lalu memperbarui badge. */
async function bellCheck() {
    bellChecked = Date.now();
    await demoRequest('/demo/notifications').catch(logError);
    await refreshAlerts();
}

async function followupStart() {
    FU = {data: null, request: FU.request + 1, q: '', tier: '', sales: ''};
    bellCheck().catch(logError);
    pushKey = (await demoRequest('/demo/push')).key;
    if (!pushKey) return;
    if (pushSupported() && Notification.permission === 'granted') await pushSync();
    else pushGate();
}

function openFollowup() {
    if (!S || !S.me || !can('followup')) return;
    route = 'followup';
    tab = 'today';
    FU.data = null;
    closeModal();
    render();
}

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || !S || !S.me) return;
    // Izin notifikasi bisa dicabut dari pengaturan HP saat aplikasi masih terbuka.
    if (!pushSupported() || Notification.permission !== 'granted') pushGate();
    else $('#pushGate')?.remove();
    if (Date.now() - bellChecked > 300000) bellCheck().catch(logError);
});
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', event => {
        if (!S || !S.me) return;
        if (event.data?.type === 'open') openFollowup();
        else if (event.data?.type === 'push') refreshAlerts().catch(logError);
    });
}
