/* =====================================================
   APPLY - مرور آیپدها به تفکیک مدل (Pro / Air / mini / iPad)
   داده‌ها در ipad-years-data.js هستند؛ این فایل را عوض نکن.
===================================================== */
(function () {
    "use strict";

    const root = document.getElementById("yearsBrowser");
    const data = window.IPAD_YEARS;
    if (!root || !Array.isArray(data) || !data.length) return;

    const nav = root.querySelector(".ip-ynav");
    const panel = root.querySelector(".ip-ypanel");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const fa = (n) => Number(n).toLocaleString("fa-IR", { useGrouping: false });
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    /* خانواده‌ها به ترتیب نمایش در ستون کناری */
    const LINES = [
        { id: "pro",  title: "iPad Pro",  sub: "حرفه‌ای و قدرتمند",    test: (n) => /\bPro\b/.test(n) },
        { id: "air",  title: "iPad Air",  sub: "سبک و قدرتمند",        test: (n) => /\bAir\b/.test(n) },
        { id: "mini", title: "iPad mini", sub: "کوچک و قابل‌حمل",      test: (n) => /\bmini\b/.test(n) },
        { id: "base", title: "iPad",      sub: "اقتصادی و روزمره",     test: () => true }
    ];

    /* فهرست تخت همه آیپدها، با سال و تاریخ مرتب‌سازی */
    const all = [];
    data.forEach((y) => y.devices.forEach((d) => {
        const line = LINES.find((l) => l.test(d.name));
        all.push(Object.assign({}, d, {
            year: y.year, note: y.note, line: line.id,
            ts: d.ts || (y.year + "-01-01"),
            key: line.id + "-" + d.chip.toLowerCase().replace(/[^a-z0-9]+/g, "") + "-" + y.year
        }));
    }));
    all.sort((a, b) => (a.ts < b.ts ? 1 : -1));

    const newest = all[0];
    const newestOfLine = {};
    all.forEach((d) => { if (!newestOfLine[d.line]) newestOfLine[d.line] = d; });

    let current = newest.key;

    function fromHash() {
        const k = decodeURIComponent(location.hash.replace(/^#/, ""));
        if (all.some((d) => d.key === k)) current = k;
    }

    function renderNav() {
        nav.innerHTML = LINES.map(function (l) {
            const list = all.filter((d) => d.line === l.id);
            if (!list.length) return "";
            return '<div class="ip-ngrp" role="group" aria-label="' + esc(l.title) + '">' +
                '<h4><b dir="ltr">' + esc(l.title) + "</b><small>" + esc(l.sub) + "</small></h4>" +
                list.map(function (d) {
                    const sel = d.key === current;
                    return '<button type="button" role="tab" class="ip-ybtn ip-ydevbtn" data-k="' + esc(d.key) + '"' +
                        ' aria-selected="' + sel + '" tabindex="' + (sel ? 0 : -1) + '">' +
                        '<span class="ip-yb-main"><b dir="ltr">' + esc(d.chip) + "</b>" +
                        (d === newest ? '<i class="ip-hot">جدیدترین</i>' : (newestOfLine[l.id] === d ? '<i class="ip-last">آخرین نسل</i>' : "")) +
                        "</span><small>سال عرضه: " + fa(d.year) + "</small></button>";
                }).join("") + "</div>";
        }).join("");
    }

    function device(d) {
        const art = d.img
            ? '<img src="' + esc(d.img) + '" alt="' + esc(d.name + " " + d.chip) + '">'
            : '<span class="ip-yfake" aria-hidden="true"><i>' + esc(d.chip) + "</i></span>";
        const badge = d === newest ? '<span class="ip-model-badge">جدیدترین آیپد اپل</span>'
            : (newestOfLine[d.line] === d ? '<span class="ip-model-badge ip-model-badge-pro">آخرین نسل این مدل</span>' : "");
        return '<article class="ip-ydev has-specs">' +
            '<div class="ip-yart">' + art + '<span class="ip-yyear"><small>سال عرضه</small><b>' + fa(d.year) + "</b></span></div>" +
            '<div class="ip-ybody">' + badge +
            '<h3 dir="ltr">' + esc(d.name) + " <em>" + esc(d.chip) + "</em></h3>" +
            (d.date ? '<p class="ip-ydate">معرفی: ' + esc(d.date) + "</p>" : "") +
            (d.blurb ? "<p>" + esc(d.blurb) + "</p>" : "") +
            (d.stats && d.stats.length
                ? '<dl class="ip-ystats">' + d.stats.map(function (s) {
                    return "<div><dt>" + esc(s[0]) + "</dt><dd>" + esc(s[1]) + "</dd></div>";
                }).join("") + "</dl>" : "") +
            (d.tags && d.tags.length
                ? '<ul class="ip-tags">' + d.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
            (d.specs && d.specs.length
                ? '<div class="ip-yspecs"><h4>مشخصات کامل</h4>' + d.specs.map(function (g) {
                    return '<section class="ip-ygroup"><h5>' + esc(g[0]) + "</h5><dl>" + g[1].map(function (r) {
                        return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
                    }).join("") + "</dl></section>";
                }).join("") + "</div>" : "") +
            (d.note ? '<p class="ip-note">' + esc(d.note) + "</p>" : "") +
            "</div></article>";
    }

    function renderPanel(animate) {
        const d = all.find((x) => x.key === current);
        const line = LINES.find((l) => l.id === d.line);
        panel.setAttribute("aria-label", d.name + " " + d.chip);
        panel.innerHTML =
            '<header class="ip-yhead"><h3>' + esc(line.title) + " <span>" + esc(d.chip) + "</span></h3>" +
            "<p>سال عرضه: " + fa(d.year) + "</p></header>" +
            '<div class="ip-ygrid">' + device(d) + "</div>";
        if (animate && !reduce) {
            panel.classList.remove("swap");
            void panel.offsetWidth;
            panel.classList.add("swap");
        }
    }

    function select(key, focus) {
        current = key;
        renderNav();
        renderPanel(true);
        if (focus) nav.querySelector('[data-k="' + key + '"]').focus();
        if (history.replaceState) history.replaceState(null, "", "#" + encodeURIComponent(key));
    }

    nav.addEventListener("click", function (e) {
        const b = e.target.closest("button[data-k]");
        if (b) select(b.dataset.k, false);
    });

    nav.addEventListener("keydown", function (e) {
        const keys = { ArrowDown: 1, ArrowRight: -1, ArrowUp: -1, ArrowLeft: 1 };
        if (!(e.key in keys)) return;
        e.preventDefault();
        const order = Array.from(nav.querySelectorAll("button[data-k]")).map((b) => b.dataset.k);
        const i = order.indexOf(current);
        const n = Math.min(Math.max(i + keys[e.key], 0), order.length - 1);
        select(order[n], true);
    });

    window.addEventListener("hashchange", function () {
        const before = current;
        fromHash();
        if (current !== before) { renderNav(); renderPanel(true); }
    });

    fromHash();
    renderNav();
    renderPanel(false);
})();
