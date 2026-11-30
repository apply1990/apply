/* منطق صفحه «آپدیت‌های iOS»؛ داده‌ها در ios.js و ios-timeline-data.js */
(function () {
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const byId = id => IOS.find(p => p.id === id);
    const stage = document.getElementById('tl-stage');
    const rail = document.getElementById('tl-rail');
    const betasEl = document.getElementById('tl-betas');
    const detailEl = document.getElementById('tl-detail');
    const bg = document.getElementById('tl-bg');
    const TYPE = { beta: 'بتا توسعه‌دهندگان', public: 'بتای عمومی', rc: 'نسخه‌ی کاندیدای انتشار', release: 'انتشار رسمی' };
    let current = null;

    const img = (p, alt) => '<img src="' + esc(p.img) + '" alt="' + esc(alt || '') + '" onerror="this.remove()">';

    rail.innerHTML = TIMELINE_ORDER.map((id, i) => {
        const p = byId(id); if (!p) return '';
        return '<button type="button" class="tl-ver" style="--i:' + i + '" data-id="' + id + '" aria-pressed="false">' +
            '<span class="tl-thumb" style="--g:' + p.grad + '">' + img({ img: p.thumb || p.img }, '') + '</span>' +
            '<span><b>' + esc(p.name) + (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') + '</b><small>' + esc(p.year) + '</small></span></button>';
    }).join('');

    function betaItem(b, i) {
        const det = b.detail && typeof BETA_DETAILS !== 'undefined' && BETA_DETAILS[b.detail];
        return '<li class="tl-item ' + esc(b.type || 'beta') + (det ? ' is-clickable' : '') + '" style="--i:' + Math.min(i, 14) + '"' +
            (det ? ' role="button" tabindex="0" data-detail="' + esc(b.detail) + '" aria-label="مشاهده تغییرات ' + esc(b.n) + '"' : '') + '><div class="tl-row"><b>' + esc(b.n) + '</b>' + (b.date ? '<time>' + esc(b.date) + '</time>' : '') + '</div>' +
            '<p>' + esc(TYPE[b.type] || '') + (b.note ? ' — ' + esc(b.note) : '') + (b.build ? ' <code>' + esc(b.build) + '</code>' : '') + '</p>' +
            (det ? '<span class="tl-more">مشاهده تغییرات ←</span>' : '') + '</li>';
    }

    function renderBetas(p) {
        const list = (BETAS[p.id] || []);
        let body;
        if (!list.length) {
            body = '<p>هنوز بتایی برای این نسخه ثبت نشده است.</p>';
        } else if (list.some(b => b.c)) {
            const groups = [];
            list.forEach(b => {
                let g = groups[groups.length - 1];
                if (!g || g.c !== (b.c || '')) { g = { c: b.c || '', items: [] }; groups.push(g); }
                g.items.push(b);
            });
            let k = 0;
            body = groups.map(g => (g.c ? '<h4 class="tl-cycle">چرخه‌ی ' + esc(g.c) + '</h4>' : '') +
                '<ol class="tl-list">' + g.items.map(b => betaItem(b, k++)).join('') + '</ol>').join('');
        } else {
            body = '<ol class="tl-list">' + list.map(betaItem).join('') + '</ol>';
        }
        const note = (typeof BETA_NOTES !== 'undefined' && BETA_NOTES[p.id]) ? '<p class="tl-foot">' + esc(BETA_NOTES[p.id]) + '</p>' : '';
        betasEl.innerHTML = '<h3>بتاهای ' + esc(p.name) + '</h3>' + body + note;
    }

    function renderDetail(p) {
        const specs = IOS_LABELS.map(l => '<div><dt>' + esc(l) + '</dt><dd>' + esc(p.specs[l] || '—') + '</dd></div>').join('');
        const secs = p.sections.map(s => '<section class="tl-sec"><h4>' + esc(s.title) + '</h4><ul>' +
            s.items.map((it, i) => '<li style="--i:' + i + '"><strong>' + esc(it[0]) + '</strong><span>' + esc(it[1]) + '</span></li>').join('') + '</ul></section>').join('');
        const rel = (p.releases && p.releases.length) ? '<section class="tl-sec"><h4>' + esc(p.releasesTitle || 'نسخه‌های نهایی') + '</h4>' +
            '<div class="tl-table-wrap"><table class="tl-table"><thead><tr><th>نسخه</th><th>تاریخ انتشار</th><th>شماره Build</th></tr></thead><tbody>' +
            p.releases.map(r => '<tr><td dir="ltr">' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td dir="ltr">' + (r[2] ? '<code>' + esc(r[2]) + '</code>' : '<span class="tl-pending">در انتظار تأیید</span>') + '</td></tr>').join('') +
            '</tbody></table></div>' + (p.releasesFoot ? '<p class="tl-foot">' + esc(p.releasesFoot) + '</p>' : '') + '</section>' : '';
        const notes = (p.notes && p.notes.length) ? '<section class="tl-sec"><h4>' + esc(p.notesTitle || 'توضیحات نسخه‌های مهم') + '</h4><div class="tl-notes">' +
            p.notes.map(n => '<div class="tl-note"><h5 dir="ltr">' + esc(n[0]) + '</h5><ul>' + n[1].map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></div>').join('') +
            '</div>' + (p.notesFoot ? '<p class="tl-foot">' + esc(p.notesFoot) + '</p>' : '') + '</section>' : '';
        detailEl.innerHTML = '<div class="tl-hero"><span class="tl-banner" style="--g:' + p.grad + '">' + img(p, 'تصویر ' + p.name) + '</span>' +
            '<div><h2>مشخصات ' + esc(p.name) + '</h2><p>' + esc(p.intro) + '</p></div></div>' +
            '<dl class="tl-specs">' + specs + '</dl>' + secs + rel + notes;
    }

    function doSelect(id) {
        if (id === current) return;
        const p = byId(id); if (!p) return;
        current = id;
        rail.querySelectorAll('.tl-ver').forEach(b => {
            const on = b.dataset.id === id; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on);
        });
        renderBetas(p); renderDetail(p);
        stage.classList.add('has-sel'); document.body.classList.add('tl-on');
        bg.innerHTML = '<i style="background-image:url(\'' + (p.thumb || p.img) + '\'),' + p.grad + '"></i>';
        [betasEl, detailEl].forEach(el => { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); });
        try { history.replaceState(null, '', '#' + id); } catch (e) {}
        if (window.matchMedia('(max-width:720px)').matches) betasEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }


    /* اولین انتخاب: ابتدا iOS وسط صفحه به بالا می‌رود و محو می‌شود، بعد پنل‌ها باز می‌شوند */
    const welcomeEl = document.getElementById('tl-welcome');
    let pendingSel = null;
    function select(id) {
        if (id === current || !byId(id)) return;
        const first = !stage.classList.contains('has-sel');
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!first || !welcomeEl || reduce) { doSelect(id); return; }
        rail.querySelectorAll('.tl-ver').forEach(b => { const on = b.dataset.id === id; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
        if (pendingSel) { pendingSel = id; return; }
        pendingSel = id;
        welcomeEl.classList.add('leaving');
        setTimeout(() => { const t = pendingSel; pendingSel = null; doSelect(t); }, 380);
    }

    /* ---------- پاپ‌آپ جزئیات بتا (همان ظاهر و انیمیشن پاپ‌آپ صفحه گوشی‌ها) ---------- */
    let lastFocus = null, joinTimer = null, closeTimer = null;
    const JOIN_MS = 1050, LEAVE_MS = 1000;
    function getModal() {
        let m = document.getElementById('pm');
        if (m) return m;
        m = document.createElement('div');
        m.id = 'pm'; m.className = 'pm'; m.hidden = true;
        m.innerHTML = '<div class="pm-dialog pm-wide" role="dialog" aria-modal="true" aria-labelledby="pm-title" tabindex="-1">' +
            '<div class="pm-clip"><button type="button" class="pm-close" aria-label="بستن">✕</button><div class="pm-scroll"></div></div>' +
            '<i class="pm-seam" aria-hidden="true"></i></div>';
        document.body.appendChild(m);
        m.addEventListener('click', e => { if (e.target === m || e.target.closest('.pm-close')) closeModal(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
        return m;
    }
    function buildHalves(dlg) {
        removeHalves(dlg);
        const real = dlg.querySelector('.pm-clip');
        ['l', 'r'].forEach(k => {
            const h = document.createElement('div');
            h.className = 'pm-half pm-half-' + k;
            h.setAttribute('aria-hidden', 'true'); h.setAttribute('inert', '');
            const c = real.cloneNode(true);
            c.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
            c.querySelectorAll('button').forEach(n => n.tabIndex = -1);
            h.appendChild(c); dlg.appendChild(h);
            c.querySelector('.pm-scroll').scrollTop = real.querySelector('.pm-scroll').scrollTop;
        });
    }
    function removeHalves(dlg) { dlg.querySelectorAll('.pm-half').forEach(n => n.remove()); }

    function detailHtml(d) {
        const steps = d.steps.map((s, i) =>
            '<section class="pm-step"><h3 class="pm-h"><span class="pm-num">' + (i + 1) + '</span>' + esc(s.title) + '</h3>' +
            '<div class="pm-figs">' + s.images.map(im =>
                '<figure class="pm-fig" style="background:' + esc(im.bg || '#000') + '"><img src="' + esc(im.src) + '" alt="' + esc(im.alt || '') + '" loading="lazy" onerror="this.closest(\'figure\').remove()">' +
                (im.cap ? '<figcaption>' + esc(im.cap) + '</figcaption>' : '') + '</figure>').join('') + '</div>' +
            '<p class="pm-intro">' + esc(s.text) + '</p>' +
            (s.points ? '<ul class="pm-points">' + s.points.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '') +
            (s.note ? '<p class="pm-note">' + esc(s.note) + '</p>' : '') + '</section>').join('');
        const more = (d.more && d.more.length) ? '<section class="pm-step"><h3 class="pm-h">' + esc(d.moreTitle || 'تغییرات دیگر') + '</h3><ul class="pm-points pm-more-list">' +
            d.more.map(r => '<li><strong dir="ltr">' + esc(r[0]) + '</strong> ' + esc(r[1]) + '</li>').join('') + '</ul></section>' : '';
        return '<h2 id="pm-title" class="pm-title" dir="ltr">' + esc(d.title) + '</h2>' +
            '<p class="pm-sub">' + esc(d.sub || '') + '</p>' +
            '<div class="pm-meta">' + (d.meta || []).map(r => '<span><small>' + esc(r[0]) + '</small><b dir="auto">' + esc(r[1]) + '</b></span>').join('') + '</div>' +
            (d.notice ? '<p class="pm-notice">' + esc(d.notice) + '</p>' : '') +
            (d.lead ? '<p class="pm-intro">' + esc(d.lead) + '</p>' : '') + steps + more;
    }

    function openDetail(key) {
        const d = typeof BETA_DETAILS !== 'undefined' && BETA_DETAILS[key]; if (!d) return;
        const m = getModal(), dlg = m.querySelector('.pm-dialog');
        clearTimeout(joinTimer); clearTimeout(closeTimer);
        m.querySelector('.pm-scroll').innerHTML = detailHtml(d);
        m.querySelector('.pm-scroll').scrollTop = 0;
        lastFocus = document.activeElement;
        m.classList.remove('is-open', 'is-joined');
        m.hidden = false;
        document.documentElement.classList.add('pm-lock');
        dlg.classList.add('phase-split');
        buildHalves(dlg);
        void dlg.offsetWidth;
        requestAnimationFrame(() => {
            m.classList.add('is-open');
            joinTimer = setTimeout(() => {
                dlg.classList.remove('phase-split'); removeHalves(dlg);
                m.classList.add('is-joined'); dlg.focus({ preventScroll: true });
            }, JOIN_MS);
        });
    }
    function closeModal() {
        const m = document.getElementById('pm');
        if (!m || m.hidden || !m.classList.contains('is-open')) return;
        const dlg = m.querySelector('.pm-dialog');
        clearTimeout(joinTimer);
        if (!dlg.classList.contains('phase-split')) { dlg.classList.add('phase-split'); buildHalves(dlg); void dlg.offsetWidth; }
        m.classList.remove('is-open', 'is-joined');
        document.documentElement.classList.remove('pm-lock');
        closeTimer = setTimeout(() => { m.hidden = true; removeHalves(dlg); dlg.classList.remove('phase-split'); }, LEAVE_MS);
        if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    betasEl.addEventListener('click', e => { const it = e.target.closest('[data-detail]'); if (it) openDetail(it.dataset.detail); });
    betasEl.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const it = e.target.closest('[data-detail]'); if (it) { e.preventDefault(); openDetail(it.dataset.detail); }
    });

    rail.addEventListener('click', e => { const b = e.target.closest('.tl-ver'); if (b) select(b.dataset.id); });
    const h = location.hash.slice(1);
    if (TIMELINE_ORDER.includes(h)) doSelect(h);
})();
