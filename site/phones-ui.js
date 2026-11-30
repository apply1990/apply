/* منطق کرکره‌ها و مقایسه در صفحه «مقایسه آیفون‌ها و آیپدها»
   دو پنل مستقل: سمت راست آیفون‌ها (phones.js)، سمت چپ آیپدهای ۲۰۲۶ (ipad-compare-data.js).
   هر پنل دو کرکره + مقایسه وسط + کارت مشخصات دارد. */
(function () {
    const PLACEHOLDER = '—';
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const other = side => (side === 'right' ? 'left' : 'right');


    /* ---------- تشخیص «قوی‌تر» در هر ردیف مقایسه ----------
       برای هر عنوان یک امتیاز از روی متن مشخصات حساب می‌شود؛ هر کدام امتیاز بیشتری داشت برنده است
       (زرد و بولد). اگر مساوی بودند یا عنوان قابل مقایسه نبود، هیچ‌کدام برجسته نمی‌شود. */
    const FA = '۰۱۲۳۴۵۶۷۸۹', AR = '٠١٢٣٤٥٦٧٨٩';
    const norm = t => String(t).replace(/[۰-۹]/g, d => FA.indexOf(d)).replace(/[٠-٩]/g, d => AR.indexOf(d))
        .replace(/[٫]/g, '.').replace(/[٬,]/g, '');
    const nums = t => (norm(t).match(/\d+(?:\.\d+)?/g) || []).map(Number);
    const first = t => { const n = nums(t); return n.length ? n[0] : null; };
    const maxNum = t => { const n = nums(t); return n.length ? Math.max.apply(null, n) : null; };
    const has = (t, re) => re.test(norm(t));
    /* قدرت تراشه‌ها: عدد بزرگ‌تر = قوی‌تر. تراشه‌ی جدید در این جدول اضافه شود */
    const CHIPS = [[/A16\b/i, 16], [/A19\s*Pro/i, 26], [/A20\s*Pro/i, 31], [/\bM4\b/i, 30], [/\bM5\b/i, 40]];
    const chipScore = t => { for (const c of CHIPS) if (c[0].test(t)) return c[1]; return null; };
    const capMax = t => {
        const n = norm(t); let best = null;
        (n.match(/\d+(?:\.\d+)?\s*(?:ترابایت|گیگابایت)/g) || []).forEach(m => {
            const v = parseFloat(m) * (/ترابایت/.test(m) ? 1000 : 1);
            if (best === null || v > best) best = v;
        });
        return best;
    };
    const pick = (list, t) => { for (const e of list) if (e[0].test(norm(t))) return e[1]; return null; };
    /* هر قانون: متن را به امتیاز تبدیل می‌کند (بزرگ‌تر = قوی‌تر) یا null */
    const RULES = {
        'نمایشگر': t => {
            const tech = has(t, /Tandem/i) ? 3 : has(t, /OLED/i) ? 2 : has(t, /Liquid Retina/i) ? 1 : 0;
            return [tech, maxNum(t) || 0];
        },
        'تراشه': chipScore,
        'پردازنده و گرافیک': t => { const g = norm(t).match(/(\d+)\s*هسته\s*GPU/i); return g ? g[1] * 1 : null; },   /* تعداد هسته‌های گرافیکی */
        'دوربین': t => {
            const lens = pick([[/سه‌گانه/, 3], [/دوگانه/, 2]], t) || 0;
            const extras = (has(t, /LiDAR/i) ? 1 : 0) + (has(t, /ProRes/i) ? 1 : 0) + (has(t, /4K/i) ? 1 : 0) + (has(t, /Center Stage/i) ? 1 : 0);
            return [first(t) || 0, lens, extras];
        },
        'تله‌فوتو': t => has(t, /^\s*ندارد/) ? [0, 0] : [1, (norm(t).match(/زوم اپتیکال\s*(\d+)/) || [0, 0])[1] * 1 || 0, first(t) || 0],
        'دوربین سلفی': t => [first(t) || 0, has(t, /Center Stage/i) ? 1 : 0],
        'باتری': t => first(t),
        'شارژ سریع': t => {
            const w = (norm(t).match(/(\d+)\s*وات/) || [0, null])[1];
            const m = (norm(t).match(/(\d+)\s*دقیقه/) || [0, null])[1];
            return w === null ? null : [w * 1, m === null ? 0 : -m];
        },
        'جنس بدنه': t => pick([[/تیتانیوم/, 2], [/آلومینیوم/, 1]], t),
        'وزن': t => { const g = first(t); return g === null ? null : -g; },        /* سبک‌تر = بهتر */
        'حافظه داخلی': capMax,
        'ظرفیت': capMax,
        'سیستم‌عامل': t => first(t),
        'امنیت': t => has(t, /Face ID/i) && !has(t, /بدون Face ID/) ? 2 : has(t, /Touch ID/i) ? 1 : null,
        'اندازه‌های موجود': t => [maxNum(t) || 0, nums(t).length],
        'Apple Intelligence': t => has(t, /نمی‌شود/) ? 0 : has(t, /پشتیبانی می‌شود/) ? 1 : null,
        'قلم': t => has(t, /Pro/) ? 2 : has(t, /Pencil/i) ? 1 : null,
        'اتصال': t => (has(t, /Thunderbolt/i) ? 5 : 0) + (has(t, /Wi-Fi\s*7/i) ? 3 : 0) + (has(t, /Bluetooth\s*6/i) ? 1 : 0) +
            (has(t, /N1/) ? 1 : 0) + (has(t, /6K/) ? 1 : 0) + (has(t, /USB/i) ? 1 : 0)
    };
    const cmpScore = (x, y) => {
        const a = [].concat(x), b = [].concat(y);
        for (let i = 0; i < Math.max(a.length, b.length); i++) {
            const p = a[i] || 0, q = b[i] || 0;
            if (p !== q) return p > q ? 1 : -1;
        }
        return 0;
    };
    /* خروجی: 1 = ستون راست قوی‌تر، -1 = ستون چپ قوی‌تر، 0 = مساوی یا نامعلوم */
    function stronger(label, va, vb) {
        const rule = RULES[label];
        if (!rule || !va || !vb || va === vb) return 0;
        const x = rule(va), y = rule(vb);
        if (x === null || y === null || x === undefined || y === undefined) return 0;
        return cmpScore(x, y);
    }

    /* ---------- عکس‌ها: اگر فایل پیدا نشد، اول عکس جایگزین و بعد طرح ساده ---------- */
    function wireImages(root) {
        root.querySelectorAll('.media-box img').forEach(img => {
            const fail = () => {
                const fb = img.dataset.fb;
                if (fb && img.dataset.fbTried !== '1') { img.dataset.fbTried = '1'; img.src = fb; return; }
                img.parentElement.classList.add('no-img');
            };
            img.addEventListener('error', fail);
            if (img.complete && img.naturalWidth === 0) fail();
        });
    }
    function imgBox(p, cls, src, emoji) {
        return '<span class="' + cls + ' media-box" data-label="' + (emoji || '📱') + '"><img src="' + esc(src || p.img) + '" alt="' + esc(p.name) + '"' +
            (p.fallback ? ' data-fb="' + esc(p.fallback) + '"' : '') + '></span>';
    }

    function closeAll(except) {
        document.querySelectorAll('.dd.open').forEach(dd => {
            if (dd !== except) { dd.classList.remove('open'); dd.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); }
        });
    }

    /* ---------- سازنده یک پنل مقایسه ---------- */
    function createComparer(cfg) {
        const root = document.querySelector('.cmp-panel[data-cmp="' + cfg.key + '"]');
        if (!root || !cfg.items.length) { if (root) root.hidden = true; return null; }

        const items = cfg.items;
        const byId = id => items.find(p => p.id === id);
        const sel = { right: cfg.defaults.right, left: cfg.defaults.left };
        const colorSel = { right: null, left: null };
        const forSide = side => (cfg.sideFilter ? items.filter(p => cfg.sideFilter(p, side)) : items);
        const LABELS = cfg.labels;

        const col = side =>
            '<div class="cmp-col" data-side="' + side + '">' +
            '<div class="dd" data-side="' + side + '">' +
            '<button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="' + esc(cfg.ddLabel[side]) + '">' +
            '<span class="dd-label"></span><span class="dd-arrow" aria-hidden="true"></span></button>' +
            '<div class="dd-panel" role="listbox"></div></div>' +
            '<div class="colors" data-side="' + side + '" hidden></div></div>';

        root.innerHTML =
            '<header class="cmp-panel-head"><span class="cmp-panel-eyebrow">' + esc(cfg.eyebrow) + '</span><h2>' + esc(cfg.title) + '</h2></header>' +
            '<div class="cmp-pair">' +
            '<div class="cmp-selects">' + col('right') + col('left') + '</div>' +
            '<div class="cmp-mid-wrap"><div class="cmp-mid" aria-live="polite"></div></div>' +
            '</div>';

        const q = (sel_, side) => root.querySelector(sel_ + '[data-side="' + side + '"]');

        function renderDropdown(side) {
            const dd = q('.dd', side);
            const cur = byId(sel[side]);
            dd.querySelector('.dd-label').innerHTML = imgBox(cur, 'dd-icon', cur.icon, cfg.emoji) + '<span>' + esc(cur.name) + '</span>';
            dd.querySelector('.dd-panel').innerHTML = forSide(side).map(p => {
                const taken = sel[other(side)] === p.id;
                return '<button type="button" role="option" class="dd-item' + (p.id === sel[side] ? ' is-selected' : '') + '"' +
                    ' data-id="' + esc(p.id) + '"' + (taken ? ' disabled' : '') + ' aria-selected="' + (p.id === sel[side]) + '">' +
                    imgBox(p, 'dd-icon', p.icon, cfg.emoji) + '<span class="dd-name">' + esc(p.name) + '</span>' +
                    (taken ? '<small>سمت دیگر انتخاب شده</small>' : '') + '</button>';
            }).join('');
            wireImages(dd);
        }

        function pickedColor(side) {
            const p = byId(sel[side]);
            return (p.colors || []).find(c => c.id === colorSel[side]) || null;
        }

        function renderColors(side) {
            const box = q('.colors', side);
            const p = byId(sel[side]);
            if (!p.colors || !p.colors.length) { box.hidden = true; box.innerHTML = ''; return; }
            box.hidden = false;
            box.innerHTML = '<span class="colors-label">رنگ‌ها</span>' + p.colors.map(c =>
                '<button type="button" class="swatch' + (c.id === colorSel[side] ? ' is-on' : '') + '" data-id="' + esc(c.id) + '"' +
                ' style="--c:' + esc(c.hex) + '" title="' + esc(c.name) + '" aria-label="' + esc(c.name) + '"' +
                ' aria-pressed="' + (c.id === colorSel[side]) + '"></button>').join('');
        }

        function featCol(p) {
            const hl = (p.details && p.details.highlights) || [];
            return '<div class="cmp-feat-col"><h4>ویژگی‌های ' + esc(p.name) + '</h4><ul>' +
                hl.map(h => '<li>' + esc(h) + '</li>').join('') + '</ul></div>';
        }
        function diffBox(a, b) {
            const diffs = LABELS.filter(l => a.specs[l] && b.specs[l] && a.specs[l] !== b.specs[l]);
            const same = LABELS.filter(l => a.specs[l] && b.specs[l] && a.specs[l] === b.specs[l]);
            return '<div class="cmp-stats"><span><b>' + diffs.length + '</b> تفاوت</span><span><b>' + same.length + '</b> مشابه</span></div>' +
                (diffs.length ? '<p class="cmp-diff-l">تفاوت در: ' + diffs.map(esc).join('، ') + '</p>' : '');
        }

        function renderCompare(animSide) {
            const a = byId(sel.right), b = byId(sel.left);
            const rows = LABELS.map(l => {
                const va = a.specs[l] || PLACEHOLDER, vb = b.specs[l] || PLACEHOLDER;
                const known = va !== PLACEHOLDER && vb !== PLACEHOLDER;
                const cls = known ? (va === vb ? ' same' : ' diff') : '';
                const w = known ? stronger(l, va, vb) : 0;   /* 1: راست قوی‌تر، -1: چپ قوی‌تر */
                const ca = w === 1 ? ' win' : w === -1 ? ' lose' : '', cb = w === -1 ? ' win' : w === 1 ? ' lose' : '';
                return '<div class="cmp-row' + cls + '"><span class="v' + ca + '">' + esc(va) + '</span><span class="l">' + esc(l) +
                    '</span><span class="v' + cb + '">' + esc(vb) + '</span></div>';
            }).join('');
            const note = (cfg.notes || {})[[a.id, b.id].sort().join('|')] || 'جمع‌بندی این مقایسه را اینجا می‌نویسیم.';
            const head = (side, p) => {
                const c = pickedColor(side);
                return '<div class="hd"><span role="button" tabindex="0" data-zoom="' + side + '" aria-label="مشاهده مشخصات کامل ' + esc(p.name) + '" class="cmp-thumb zoomable media-box' + (animSide === side ? ' pop' : '') + '" data-label="' + (cfg.emoji || '📱') + '">' +
                    '<img src="' + esc(c ? c.img : p.img) + '" alt="' + esc(p.name + (c ? ' ' + c.name : '')) + '"' + (p.fallback ? ' data-fb="' + esc(p.fallback) + '"' : '') + '></span>' +
                    '<span class="hd-name">' + esc(p.name) + '</span>' +
                    (c ? '<small class="hd-color">' + esc(c.name) + '</small>' : '') + '</div>';
            };
            const mid = root.querySelector('.cmp-mid');
            mid.innerHTML = '<p class="cmp-caption">' + esc(cfg.caption) + '</p><div class="cmp-head">' + head('right', a) + '<b class="vs">VS</b>' + head('left', b) + '</div>' +
                rows +
                '<div class="cmp-feat">' +
                featCol(a) +
                '<div class="cmp-vs-box"><h4>مقایسه این دو</h4><p>' + esc(note) + '</p>' + diffBox(a, b) + '</div>' +
                featCol(b) + '</div>';
            wireImages(mid);
        }

        function renderAll(animSide) {
            ['right', 'left'].forEach(s => { renderDropdown(s); renderColors(s); });
            renderCompare(animSide);
        }

        root.querySelectorAll('.dd').forEach(dd => {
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
                colorSel[side] = null;
                renderAll(side);
                closeAll(null);
                root.querySelector('.dd[data-side="' + side + '"] .dd-btn').focus();
            });
        });
        root.querySelectorAll('.colors').forEach(box => {
            const side = box.dataset.side;
            box.addEventListener('click', e => {
                const sw = e.target.closest('.swatch');
                if (!sw) return;
                colorSel[side] = colorSel[side] === sw.dataset.id ? null : sw.dataset.id;
                renderColors(side);
                renderCompare(side);
            });
        });

        /* کلیک/Enter روی عکس: پاپ‌آپ مشخصات کامل */
        const zoomTarget = e => {
            const el = e.target.closest('.zoomable');
            if (!el) return null;
            return el.dataset.zoom;
        };
        const openFor = side => openModal(byId(sel[side]), pickedColor(side), LABELS, cfg.emoji);
        ['.cmp-mid'].forEach(s => {
            const box = root.querySelector(s);
            box.addEventListener('click', e => { const sd = zoomTarget(e); if (sd) openFor(sd); });
            box.addEventListener('keydown', e => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                const sd = zoomTarget(e);
                if (sd) { e.preventDefault(); openFor(sd); }
            });
        });

        renderAll();
        return { root };
    }

    /* ---------- پاپ‌آپ مشخصات کامل: انیمیشن «دو نیمه» ---------- */
    let lastFocus = null, joinTimer = null, closeTimer = null;
    const JOIN_MS = 1050, LEAVE_MS = 1000;
    function getModal() {
        let m = document.getElementById('pm');
        if (m) return m;
        m = document.createElement('div');
        m.id = 'pm';
        m.className = 'pm';
        m.hidden = true;
        m.innerHTML = '<div class="pm-dialog" role="dialog" aria-modal="true" aria-labelledby="pm-title" tabindex="-1">' +
            '<div class="pm-clip">' +
            '<button type="button" class="pm-close" aria-label="بستن">✕</button>' +
            '<div class="pm-scroll"></div></div>' +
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
            h.setAttribute('aria-hidden', 'true');
            h.setAttribute('inert', '');
            const c = real.cloneNode(true);
            c.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
            c.querySelectorAll('button').forEach(n => n.tabIndex = -1);
            h.appendChild(c);
            dlg.appendChild(h);
            c.querySelector('.pm-scroll').scrollTop = real.querySelector('.pm-scroll').scrollTop;
        });
    }
    function removeHalves(dlg) { dlg.querySelectorAll('.pm-half').forEach(n => n.remove()); }

    function openModal(p, color, labels, emoji) {
        const m = getModal();
        const dlg = m.querySelector('.pm-dialog');
        clearTimeout(joinTimer); clearTimeout(closeTimer);
        const rows = labels.map(l => '<div><dt>' + esc(l) + '</dt><dd>' + esc(p.specs[l] || PLACEHOLDER) + '</dd></div>').join('');
        const sections = (p.details.sections || []).map(section =>
            '<section class="pm-section"><h3>' + esc(section.title) + '</h3><dl>' +
            section.items.map(item => '<div><dt>' + esc(item[0]) + '</dt><dd>' + esc(item[1]) + '</dd></div>').join('') +
            '</dl></section>').join('');
        m.querySelector('.pm-scroll').innerHTML =
            '<div class="pm-hero"><div class="pm-float">' + imgBox(p, 'pm-img', color ? color.img : p.img, emoji) + '</div></div>' +
            '<h2 id="pm-title" class="pm-title">' + esc(p.name) + (color ? ' <small>' + esc(color.name) + '</small>' : '') + '</h2>' +
            '<p class="pm-intro">' + esc(p.details.intro) + '</p>' +
            '<h3 class="pm-h">مشخصات کلیدی</h3><dl class="pm-specs">' + rows + '</dl>' +
            '<h3 class="pm-h">ویژگی‌های مهم</h3><ul class="pm-hl">' + (p.details.highlights || []).map(h => '<li>' + esc(h) + '</li>').join('') + '</ul>' +
            (sections ? '<h3 class="pm-h">مشخصات فنی کامل</h3>' + sections : '');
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
                dlg.classList.remove('phase-split');
                removeHalves(dlg);
                m.classList.add('is-joined');
                dlg.focus({ preventScroll: true });
            }, JOIN_MS);
        });
    }
    function closeModal() {
        const m = document.getElementById('pm');
        if (!m || m.hidden || !m.classList.contains('is-open')) return;
        const dlg = m.querySelector('.pm-dialog');
        clearTimeout(joinTimer);
        if (!dlg.classList.contains('phase-split')) {
            dlg.classList.add('phase-split');
            buildHalves(dlg);
            void dlg.offsetWidth;
        }
        m.classList.remove('is-open', 'is-joined');
        document.documentElement.classList.remove('pm-lock');
        closeTimer = setTimeout(() => { m.hidden = true; removeHalves(dlg); dlg.classList.remove('phase-split'); }, LEAVE_MS);
        if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    document.addEventListener('click', () => closeAll(null));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(null); closeModal(); } });

    /* ---------- ساخت دو پنل ---------- */
    createComparer({
        key: 'phone', eyebrow: 'iPhone', title: 'آیفون‌ها', emoji: '📱',
        items: PHONES, labels: SPEC_LABELS, notes: PAIR_NOTES, defaults: DEFAULT_SELECTION,
        caption: 'فقط دو مدل آخر آیفون را با هم مقایسه می‌کنیم',
        ddLabel: { right: 'انتخاب آیفون سمت راست', left: 'انتخاب آیفون سمت چپ' },
        /* کرکره راست فقط نسل ۱۸ و Duo، کرکره چپ فقط نسل ۱۷ */
        sideFilter: (p, side) => side === 'right' ? (p.id.startsWith('18-') || p.id === 'duo') : p.id.startsWith('17-')
    });
    const ipc = window.IPAD_COMPARE;
    const faYear = ipc ? ipc.year : '';
    if (ipc) createComparer({
        key: 'pad', eyebrow: 'iPad', title: 'آیپدها', emoji: '📲',
        items: ipc.items, labels: ipc.labels, notes: ipc.notes, defaults: ipc.defaults,
        caption: 'آیپدهای جدید اپل را با هم مقایسه می‌کنیم',
        ddLabel: { right: 'انتخاب آیپد سمت راست', left: 'انتخاب آیپد سمت چپ' }
    });

    /* ورود انیمیشنی دو نیمه: پس از بارگذاری کلاس is-split اضافه می‌شود */
    const stage = document.getElementById('splitStage');
    if (stage) requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add('is-split')));
})();
