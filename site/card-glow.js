/* نور چرخان دور کارت‌ها (مثل کارت «ارتباط با مدیر سایت»)
   روی همه‌ی کارت‌های سایت، حتی کارت‌هایی که بعدا با جاوااسکریپت ساخته می‌شوند، یک نور واحد دور لبه می‌چرخد.
   نور یک گرادیانت نرم و پیوسته است (نه تکه‌تکه و بدون سایه): دم آبی نئونی، وسط سفید، سر زرد.
   هر فریم، جای دم و سر نور روی محیط کارت حساب می‌شود و به زاویه‌ی گرادیانت تبدیل می‌شود تا طول نور
   روی کارت‌های کشیده هم ثابت بماند. برای کارت تازه، انتخاب‌گرش را به SELECTORS اضافه کن. */
(function () {
    "use strict";
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const SELECTORS = [
        ".product-card", ".feature-card", ".side-box", ".why-item", ".tip", ".hero", ".ios-world",
        ".cards-grid article", ".article-view", ".news-list a", ".promo-img",
        ".hub-card", ".cat-item", ".cat-nav a",
        ".cmp-mid", ".cmp-feat-col", ".cmp-vs-box", ".mc", ".phone-detail-section",
        ".tl-panel", ".tl-item", ".tl-welcome", ".tl-note",
        ".ip-panel", ".ip-fam", ".ip-ydev", ".ip-stats > div", ".ip-ystats > div", ".spot"
    ].join(",");
    const rnd = (a, b) => a + Math.random() * (b - a);
    const TAU = 360;

    /* رنگ‌ها از دم تا سر، با درصد از طول نور (آخرش کاملا شفاف تا هر دو سر تیز باشند) */
    const STOPS = [
        ["rgba(30,144,255,0)", 0], ["#1E90FF", 16], ["#4FD0FF", 34], ["#FFFFFF", 54],
        ["#FFE866", 76], ["#FFC21A", 90], ["rgba(255,194,26,0)", 100]
    ];

    const active = new Set();
    const cards = [];

    const ro = "ResizeObserver" in window
        ? new ResizeObserver(function (entries) {
            entries.forEach(function (en) {
                const c = en.target.__cgState;
                if (c) measure(c);
            });
        })
        : null;

    const io = "IntersectionObserver" in window
        ? new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                const c = e.target.__cgState;
                if (!c) return;
                if (e.isIntersecting) { measure(c); active.add(c); } else active.delete(c);
            });
            kick();
        }, { rootMargin: "60px" })
        : null;

    function measure(c) {
        c.w = c.host.offsetWidth; c.h = c.host.offsetHeight;
        c.P = 2 * (c.w + c.h);
        const r = getComputedStyle(c.host).borderTopLeftRadius || "0px";
        const rad = r.indexOf("%") > -1 ? parseFloat(r) / 100 * Math.min(c.w, c.h) : parseFloat(r) || 0;
        c.el.style.borderRadius = Math.min(rad, c.w / 2, c.h / 2).toFixed(1) + "px";
    }

    /* نقطه‌ی s روی محیط (ساعت‌گرد از گوشه‌ی بالا-چپ) به زاویه‌ی conic (۰ = بالا، ساعت‌گرد) */
    function angleAt(c, s) {
        const w = c.w, h = c.h;
        s = ((s % c.P) + c.P) % c.P;
        let x, y;
        if (s < w) { x = s; y = 0; }
        else if (s < w + h) { x = w; y = s - w; }
        else if (s < 2 * w + h) { x = w - (s - w - h); y = h; }
        else { x = 0; y = h - (s - 2 * w - h); }
        let a = Math.atan2(x - w / 2, -(y - h / 2)) * 180 / Math.PI;
        if (a < 0) a += TAU;
        return a;
    }

    function paint(c) {
        if (!c.P || c.w < 8 || c.h < 8) return;
        const L = Math.min(c.len, c.P * 0.45);
        const a0 = angleAt(c, c.s - L), a1 = angleAt(c, c.s);
        let span = a1 - a0; if (span <= 0) span += TAU;
        const parts = STOPS.map(function (st) { return st[0] + " " + (span * st[1] / 100).toFixed(2) + "deg"; });
        c.el.style.backgroundImage =
            "conic-gradient(from " + a0.toFixed(2) + "deg, " + parts.join(", ") + ", rgba(255,194,26,0) " + span.toFixed(2) + "deg 360deg)";
    }

    let running = false, last = 0;
    function frame(now) {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        active.forEach(function (c) { c.s += c.v * dt; paint(c); });
        if (active.size) requestAnimationFrame(frame); else running = false;
    }
    function kick() {
        if (running || !active.size) return;
        running = true; last = performance.now(); requestAnimationFrame(frame);
    }

    function decorate(host) {
        if (host.__cgState) return;
        const cs = getComputedStyle(host);
        if (cs.display === "inline") return;
        if (cs.position === "static") host.classList.add("cg-host");
        const el = document.createElement("span");
        el.className = "cg";
        el.setAttribute("aria-hidden", "true");
        el.style.setProperty("--cg-flick", rnd(2.6, 4.4).toFixed(2) + "s");
        el.style.setProperty("--cg-flick-delay", "-" + rnd(0, 4).toFixed(2) + "s");
        host.appendChild(el);
        const c = { host: host, el: el, w: 0, h: 0, P: 0,
                    s: rnd(0, 2000),              /* جای شروع تصادفی */
                    v: rnd(70, 140),              /* سرعت (پیکسل بر ثانیه) برای هر کارت متفاوت است */
                    len: rnd(105, 145) };         /* طول نور (پیکسل) */
        host.__cgState = c;
        cards.push(c);
        measure(c);
        if (ro) ro.observe(host);
        if (io) io.observe(host); else { active.add(c); kick(); }
    }

    function scan(root) {
        if (root.nodeType !== 1) return;
        if (root.matches && root.matches(SELECTORS)) decorate(root);
        if (root.querySelectorAll) root.querySelectorAll(SELECTORS).forEach(decorate);
    }

    let queued = false;
    function schedule() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () { queued = false; scan(document.body); });
    }

    function start() {
        scan(document.body);
        new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
    window.addEventListener("load", schedule);
})();
