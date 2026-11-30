/* منطق کرکره‌ها، مقایسه و پاپ‌آپ در صفحه «آخرین آپدیت» (داده‌ها در ios.js) */
(function () {
    const PLACEHOLDER = '—';
    const sel = { right: IOS_DEFAULT.right, left: IOS_DEFAULT.left };
    const byId = id => IOS.find(p => p.id === id);
    const other = side => (side === 'right' ? 'left' : 'right');
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    /* قاب والپیپر؛ اگر عکس هنوز در پوشه images نباشد، گرادیان همان نسخه نشان داده می‌شود */
    function imgBox(p, cls) {
        return '<span class="' + cls + ' media-box ios-wall" style="--g:' + p.grad + '" data-label="">' +
            '<img src="' + esc(p.img) + '" alt="والپیپر ' + esc(p.name) + '"></span>';
    }
    function wireImages(root) {
        root.querySelectorAll('.media-box img').forEach(img => {
            const fail = () => img.parentElement.classList.add('no-img');
            img.addEventListener('error', fail);
            if (img.complete && img.naturalWidth === 0) fail();
        });
    }

    function renderDropdown(side) {
        const dd = document.getElementById('dd-' + side);
        const cur = byId(sel[side]);
        dd.querySelector('.dd-label').innerHTML = imgBox(cur, 'dd-icon') + '<span>' + esc(cur.name) + '</span>';
        dd.querySelector('.dd-panel').innerHTML = IOS.map(p => {
            const taken = sel[other(side)] === p.id;
            return '<button type="button" role="option" class="dd-item' + (p.id === sel[side] ? ' is-selected' : '') + '"' +
                ' data-id="' + esc(p.id) + '"' + (taken ? ' disabled' : '') + ' aria-selected="' + (p.id === sel[side]) + '">' +
                imgBox(p, 'dd-icon') + '<span class="dd-name">' + esc(p.name) + '</span>' +
                (taken ? '<small>سمت دیگر انتخاب شده</small>' : '') + '</button>';
        }).join('');
        wireImages(dd);
    }

    function renderCard(side) {
        const p = byId(sel[side]);
        const rows = IOS_LABELS.map(l => '<div><dt>' + esc(l) + '</dt><dd>' + esc(p.specs[l] || PLACEHOLDER) + '</dd></div>').join('');
        const sections = p.sections.map(sec =>
            '<section class="phone-detail-section"><h3>' + esc(sec.title) + '</h3><dl>' +
            sec.items.map(i => '<div><dt>' + esc(i[0]) + '</dt><dd>' + esc(i[1]) + '</dd></div>').join('') +
            '</dl></section>').join('');
        document.getElementById('card-' + side).innerHTML =
            imgBox(p, 'phone-media zoomable').replace('<span ', '<span role="button" tabindex="0" aria-label="مشاهده توضیحات کامل ' + esc(p.name) + '" ') +
            '<h2>' + esc(p.name) + (p.badge ? ' <span class="badge">' + esc(p.badge) + '</span>' : '') + '</h2>' +
            '<p class="phone-intro">' + esc(p.intro) + '</p>' +
            '<h3 class="phone-summary-title">مشخصات کلیدی</h3><dl class="specs">' + rows + '</dl>' +
            '<div class="phone-full-specs"><h3 class="phone-full-title">توضیحات کامل ' + esc(p.name) + '</h3>' + sections + '</div>';
        wireImages(document.getElementById('card-' + side));
    }

    function renderCompare(animSide) {
        const a = byId(sel.right), b = byId(sel.left);
        const rows = IOS_LABELS.map(l => {
            const va = a.specs[l] || PLACEHOLDER, vb = b.specs[l] || PLACEHOLDER;
            return '<div class="cmp-row ' + (va === vb ? 'same' : 'diff') + '"><span class="v">' + esc(va) + '</span><span class="l">' + esc(l) +
                '</span><span class="v">' + esc(vb) + '</span></div>';
        }).join('');
        const head = (side, p) =>
            '<div class="hd"><span role="button" tabindex="0" data-zoom="' + side + '" aria-label="مشاهده توضیحات کامل ' + esc(p.name) + '" class="cmp-thumb zoomable media-box ios-wall' + (animSide === side ? ' pop' : '') + '" style="--g:' + p.grad + '">' +
            '<img src="' + esc(p.img) + '" alt="والپیپر ' + esc(p.name) + '"></span>' +
            '<span class="hd-name">' + esc(p.name) + '</span><small class="hd-color">آخرین نسخه: ' + esc(p.latest) + '</small></div>';
        const L = LATEST_RELEASE;
        document.getElementById('cmp-mid').innerHTML =
            '<p class="cmp-caption ios-latest">آخرین آپدیت: <bdi dir="ltr"><b>' + esc(L.beta) + '</b> (' + esc(L.build) + ')</bdi>' +
            '<br><small>آخرین نسخه‌ی پایدار: <bdi dir="ltr">' + esc(L.stable) + '</bdi> — ' + esc(L.stableDate) + '</small></p>' +
            '<div class="cmp-head">' + head('right', a) + '<b class="vs">VS</b>' + head('left', b) + '</div>' + rows +
            '<p class="cmp-note">' + esc(iosPairNote(a, b)) + '</p>';
        wireImages(document.getElementById('cmp-mid'));
    }

    function renderAll(animSide) {
        ['right', 'left'].forEach(s => { renderDropdown(s); renderCard(s); });
        renderCompare(animSide);
    }

    function closeAll(except) {
        document.querySelectorAll('.dd.open').forEach(dd => {
            if (dd !== except) { dd.classList.remove('open'); dd.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); }
        });
    }
    document.querySelectorAll('.dd').forEach(dd => {
        const side = dd.dataset.side, btn = dd.querySelector('.dd-btn');
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const open = !dd.classList.contains('open');
            closeAll(open ? dd : null);
            dd.classList.toggle('open', open);
            btn.setAttribute('aria-expanded', String(open));
        });
        dd.addEventListener('click', e => {
            const item = e.target.closest('.dd-item');
            if (!item || item.disabled) return;
            sel[side] = item.dataset.id;
            renderAll(side);
            closeAll(null);
            btn.focus();
        });
    });

    /* ---------- پاپ‌آپ توضیحات کامل: پس‌زمینه تار می‌شود و دو نیمه‌ی پاپ‌آپ از دو لبه‌ی صفحه می‌آیند و وسط می‌چسبند ---------- */
    let lastFocus = null, joinTimer = null, closeTimer = null;
    const JOIN_MS = 1050, LEAVE_MS = 1000;
    function getModal() {
        let m = document.getElementById('pm');
        if (m) return m;
        m = document.createElement('div');
        m.id = 'pm'; m.className = 'pm'; m.hidden = true;
        m.innerHTML = '<div class="pm-dialog" role="dialog" aria-modal="true" aria-labelledby="pm-title" tabindex="-1">' +
            '<div class="pm-clip"><button type="button" class="pm-close" aria-label="بستن">✕</button><div class="pm-scroll"></div></div>' +
            '<i class="pm-seam" aria-hidden="true"></i></div>';
        document.body.appendChild(m);
        m.addEventListener('click', e => { if (e.target === m || e.target.closest('.pm-close')) closeModal(); });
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
            h.appendChild(c); dlg.appendChild(h); wireImages(h);
            c.querySelector('.pm-scroll').scrollTop = real.querySelector('.pm-scroll').scrollTop;
        });
    }
    function removeHalves(dlg) { dlg.querySelectorAll('.pm-half').forEach(n => n.remove()); }

    function openModal(side) {
        const p = byId(sel[side]);
        const m = getModal(), dlg = m.querySelector('.pm-dialog');
        clearTimeout(joinTimer); clearTimeout(closeTimer);
        const rows = IOS_LABELS.map(l => '<div><dt>' + esc(l) + '</dt><dd>' + esc(p.specs[l] || PLACEHOLDER) + '</dd></div>').join('');
        const sections = p.sections.map(sec =>
            '<section class="pm-section"><h3>' + esc(sec.title) + '</h3><dl>' +
            sec.items.map(i => '<div><dt>' + esc(i[0]) + '</dt><dd>' + esc(i[1]) + '</dd></div>').join('') +
            '</dl></section>').join('');
        m.querySelector('.pm-scroll').innerHTML =
            '<div class="pm-hero"><div class="pm-float">' + imgBox(p, 'pm-img') + '</div></div>' +
            '<h2 id="pm-title" class="pm-title">' + esc(p.name) + '</h2>' +
            '<p class="pm-intro">' + esc(p.intro) + '</p>' +
            '<h3 class="pm-h">مشخصات کلیدی</h3><dl class="pm-specs">' + rows + '</dl>' +
            '<h3 class="pm-h">توضیحات کامل</h3>' + sections;
        wireImages(m);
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
    function zoomTarget(e) {
        const el = e.target.closest('.zoomable');
        if (!el) return null;
        return el.dataset.zoom || (el.closest('#card-left') ? 'left' : 'right');
    }
    ['card-right', 'card-left', 'cmp-mid'].forEach(id => {
        const box = document.getElementById(id);
        box.addEventListener('click', e => { const s = zoomTarget(e); if (s) openModal(s); });
        box.addEventListener('keydown', e => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            const s = zoomTarget(e);
            if (s) { e.preventDefault(); openModal(s); }
        });
    });
    document.addEventListener('click', () => closeAll(null));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(null); closeModal(); } });

    renderAll();
})();
