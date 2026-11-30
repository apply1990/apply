/* =====================================================
   APPLY - آرشیو آیپدها به تفکیک سال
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

    const years = data.slice().sort((a, b) => b.year - a.year);
    let current = years[0].year;

    function fromHash() {
        const m = /^#year-(\d{4})$/.exec(location.hash);
        if (m && years.some((y) => y.year === +m[1])) current = +m[1];
    }

    function renderNav() {
        nav.innerHTML = years.map(function (y) {
            const n = y.devices.length;
            const sel = y.year === current;
            return '<button type="button" role="tab" class="ip-ybtn" data-y="' + y.year + '"' +
                ' aria-selected="' + sel + '" tabindex="' + (sel ? 0 : -1) + '">' +
                '<b>' + fa(y.year) + "</b>" +
                "<small>" + (n ? fa(n) + " آیپد" : "بدون محصول جدید") + "</small></button>";
        }).join("");
    }

    function device(d) {
        const art = d.img
            ? '<img src="' + esc(d.img) + '" alt="' + esc(d.name + " " + d.chip) + '" loading="lazy">'
            : '<span class="ip-yfake" aria-hidden="true"><i>' + esc(d.chip) + "</i></span>";
        return '<article class="ip-ydev' + (d.specs ? " has-specs" : "") + '">' +
            '<div class="ip-yart">' + art + "</div>" +
            '<div class="ip-ybody">' +
            (d.badge ? '<span class="ip-model-badge">' + esc(d.badge) + "</span>" : "") +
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
            (d.link ? '<a class="ip-ylink" href="' + esc(d.link) + '">مشاهده مشخصات کامل ←</a>' : "") +
            "</div></article>";
    }

    function renderPanel(animate) {
        const y = years.find((x) => x.year === current);
        panel.setAttribute("aria-label", "آیپدهای سال " + fa(y.year));
        panel.innerHTML =
            '<header class="ip-yhead"><h3>آیپدهای <span>' + fa(y.year) + "</span></h3>" +
            (y.devices.length ? "<p>" + fa(y.devices.length) + " مدل در این سال معرفی شد</p>" : "") + "</header>" +
            (y.devices.length
                ? '<div class="ip-ygrid">' + y.devices.map(device).join("") + "</div>"
                : '<p class="ip-yempty">' + esc(y.empty || "در این سال آیپد جدیدی معرفی نشد.") + "</p>") +
            (y.note ? '<p class="ip-note">' + esc(y.note) + "</p>" : "");
        if (animate && !reduce) {
            panel.classList.remove("swap");
            void panel.offsetWidth;
            panel.classList.add("swap");
        }
    }

    function select(year, focus) {
        current = year;
        renderNav();
        renderPanel(true);
        if (focus) nav.querySelector('[data-y="' + year + '"]').focus();
        if (history.replaceState) history.replaceState(null, "", "#year-" + year);
    }

    nav.addEventListener("click", function (e) {
        const b = e.target.closest("button");
        if (b) select(+b.dataset.y, false);
    });

    /* جهت‌های صفحه‌کلید: بالا/پایین در دسکتاپ، چپ/راست در موبایل */
    nav.addEventListener("keydown", function (e) {
        const keys = { ArrowDown: 1, ArrowRight: -1, ArrowUp: -1, ArrowLeft: 1 };
        if (!(e.key in keys)) return;
        e.preventDefault();
        const i = years.findIndex((y) => y.year === current);
        const n = Math.min(Math.max(i + keys[e.key], 0), years.length - 1);
        select(years[n].year, true);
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
