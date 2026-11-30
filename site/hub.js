/* APPLY - صفحه‌ی دسته‌ها (new-products.html) و صفحه‌ی هر دسته (category.html)
   داده‌ها در categories-data.js هستند؛ این فایل را عوض نکن. */
(function () {
    "use strict";
    const cats = window.APPLY_CATS || [];
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const fa = (n) => Number(n).toLocaleString("fa-IR", { useGrouping: false });
    const hrefOf = (c) => c.href || "category.html?c=" + encodeURIComponent(c.id);

    const imgTag = (src, alt, cls) =>
        '<img class="' + cls + '" src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" onerror="this.remove()">';

    /* ---------------- صفحه‌ی کارت‌های بزرگ ---------------- */
    const hub = document.getElementById("hub");
    if (hub) {
        hub.innerHTML = cats.map(function (c, i) {
            return '<div class="hub-row" style="--i:' + i + '"><span class="hub-num" aria-hidden="true">' + fa(i + 1).padStart(2, "۰") + "</span>" +
                '<a class="hub-card" href="' + esc(hrefOf(c)) + '" style="--i:' + i + '" aria-label="' + esc(c.title) + '">' +
                '<div class="hub-text">' +
                '<span class="hub-en" dir="ltr">' + esc(c.en) + "</span>" +
                "<h3>" + esc(c.title) + "</h3>" +
                "<p>" + esc(c.text) + "</p>" +
                '<ul class="hub-chips">' + (c.chips || []).map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>" +
                '<span class="hub-cta">مشاهده<i aria-hidden="true">←</i></span>' +
                "</div>" +
                '<div class="hub-vis" aria-hidden="true"><span class="hub-halo"></span>' +
                '<div class="hub-imgs n' + (c.imgs || []).length + '">' +
                (c.imgs || []).map((s, k) => imgTag(s, "", "hub-img k" + k)).join("") +
                "</div></div></a></div>";
        }).join("");

        const cards = Array.from(hub.querySelectorAll(".hub-card"));

        /* ورود پله‌ای هنگام دیده شدن */
        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
                });
            }, { threshold: 0.15 });
            cards.forEach((c) => io.observe(c));
        } else { cards.forEach((c) => c.classList.add("in")); }

        /* نور دنبال‌کننده‌ی موس و کج شدن سه‌بعدی */
        cards.forEach(function (card) {
            const vis = card.querySelector(".hub-vis");
            card.addEventListener("pointermove", function (e) {
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
                card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
                vis.style.setProperty("--ry", ((x - 0.5) * 14).toFixed(2) + "deg");
                vis.style.setProperty("--rx", ((0.5 - y) * 10).toFixed(2) + "deg");
            });
            card.addEventListener("pointerleave", function () {
                vis.style.setProperty("--ry", "0deg");
                vis.style.setProperty("--rx", "0deg");
            });
        });
    }

    /* ---------------- صفحه‌ی یک دسته ---------------- */
    const grid = document.getElementById("cat");
    if (grid) {
        const id = new URLSearchParams(location.search).get("c");
        const cat = cats.find((c) => c.id === id) || cats[1];
        document.title = cat.title + " | Apply";

        document.getElementById("cat-title").innerHTML =
            '<span class="hub-eyebrow" dir="ltr">' + esc(cat.en) + "</span><h2>" + esc(cat.title) + "</h2><p>" + esc(cat.text) +
            '</p><span class="hub-line" aria-hidden="true"></span>';

        const items = cat.items || [];
        grid.innerHTML = items.length
            ? items.map(function (it, i) {
                const tag = it.href ? "a" : "article";
                return "<" + tag + ' class="cat-item"' + (it.href ? ' href="' + esc(it.href) + '"' : "") + ' style="--i:' + i + '">' +
                    '<span class="cat-art"><span class="hub-halo"></span>' + imgTag(it.img, it.name, "cat-img") + "</span>" +
                    "<h3>" + esc(it.name) + "</h3><p>" + esc(it.text || "") + "</p></" + tag + ">";
            }).join("")
            : '<p class="cat-empty"><span aria-hidden="true">✨</span>محصولات این دسته به‌زودی اضافه می‌شوند.</p>';

        const els = Array.from(grid.querySelectorAll(".cat-item"));
        if ("IntersectionObserver" in window) {
            const io2 = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io2.unobserve(en.target); } });
            }, { threshold: 0.15 });
            els.forEach((c) => io2.observe(c));
        } else { els.forEach((c) => c.classList.add("in")); }
    }
})();
