/* نوار کارت‌های دسته‌ها: همه‌ی ستون‌های «جدیدترین محصولات» بالای هر صفحه، برای رفتن مستقیم از هر صفحه به صفحه‌ی دیگر.
   دسته‌ها از categories-data.js می‌آیند؛ ترتیب مثل صفحه‌ی ستونی (از چپ: آیفون ...).
   صفحه‌ی فعلی از data-current یا از ?c= در آدرس تشخیص داده می‌شود. */
(function () {
    "use strict";
    const nav = document.getElementById("catNav");
    const cats = window.APPLY_CATS;
    if (!nav || !cats) return;
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const cur = nav.dataset.current || new URLSearchParams(location.search).get("c") || "";
    const subHref = nav.dataset.subHref, subText = nav.dataset.subText;
    nav.innerHTML = cats.map(function (c) {
        const href = c.href || "category.html?c=" + encodeURIComponent(c.id);
        const on = c.id === cur;
        const card = '<a href="' + esc(href) + '"' + (on ? ' aria-current="page"' : "") + ">" +
            '<span class="cn-img">' + ((c.imgs || [])[0] ? '<img src="' + esc(c.imgs[0]) + '" alt="" loading="lazy" onerror="this.remove()">' : "") + "</span>" +
            '<span class="cn-title">' + esc(c.title) + "</span></a>";
        /* کارت اضافه‌ی «دیگر آیپدها» دقیقا زیر کارت آیپد، هم‌اندازه‌ی آن */
        if (c.id === "ipad" && subHref && subText) {
            return '<div class="cn-col">' + card +
                '<a class="cn-sub" href="' + esc(subHref) + '"><span class="cn-img" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg></span>' +
                '<span class="cn-title">' + esc(subText) + "</span></a></div>";
        }
        return card;
    }).join("");
    /* انیمیشن رفتن به صفحه بعد: کارت انتخاب‌شده درخشان می‌شود، محتوا با حرکت به سمت مقصد محو می‌شود، بعد صفحه جدید از همان سمت وارد می‌شود */
    const ids = cats.map(function (c) { return c.id; });
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
        const inDir = sessionStorage.getItem("applyNavDir");
        if (inDir && !reduce) { document.documentElement.setAttribute("data-enter", inDir); sessionStorage.removeItem("applyNavDir"); }
    } catch (e) {}
    nav.addEventListener("click", function (e) {
        const a = e.target.closest("a");
        if (!a || a.classList.contains("cn-sub") || a.getAttribute("aria-current") === "page" || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        if (reduce) return;
        e.preventDefault();
        const links = Array.prototype.slice.call(nav.querySelectorAll("a:not(.cn-sub)"));
        const to = links.indexOf(a), from = ids.indexOf(cur);
        const dir = to > from ? "next" : "prev";   /* next = مقصد سمت راست */
        document.documentElement.setAttribute("data-leave", dir);
        try { sessionStorage.setItem("applyNavDir", dir); } catch (err) {}
        setTimeout(function () { location.href = a.href; }, 480);
    });

    /* بازی تصادفی عکس و نوشته‌ی هر کارت داخل خود کارت؛ با رفتن موس روی کارت سرعت بیشتر می‌شود */
    if (!reduce) {
        const rnd = function (a, b) { return a + Math.random() * (b - a); };
        const items = [];
        const setup = function () {
            items.forEach(function (it) {
                const box = it.box, el = it.el;
                it.ax = it.title ? 5 : Math.max(2, (box.clientWidth - el.offsetWidth) / 2 - 2);
                it.ay = it.title ? 3 : Math.max(2, (box.clientHeight - el.offsetHeight) / 2 - 2);
            });
        };
        Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
            const base = Math.exp(rnd(Math.log(.12), Math.log(.45)));   /* سرعت پایه‌ی هر کارت: همه‌شان آرام؛ ولی هر کدام کمی با بقیه فرق دارد */
            const card = { a: a, base: base, speed: base, target: base };
            const box = a.querySelector(".cn-img"), pic = box && box.firstElementChild, title = a.querySelector(".cn-title");
            [[pic, box, false], [title, a, true]].forEach(function (t) {
                if (!t[0]) return;
                items.push({ card: card, el: t[0], box: t[1], title: t[2], ax: 0, ay: 0,
                    fx: rnd(.4, 1.6), fy: rnd(.5, 1.9), fr: rnd(.3, 1.5),
                    px: rnd(0, 6.28), py: rnd(0, 6.28), pr: rnd(0, 6.28), ph: rnd(0, 100),
                    rot: t[2] ? 1.5 : rnd(4, 9) });
                if (t[0].tagName === "IMG") t[0].addEventListener("load", setup);
            });
            const fast = function () { card.target = card.base * 2.8; }, slow = function () { card.target = card.base; };
            a.addEventListener("mouseenter", fast); a.addEventListener("mouseleave", slow);
            a.addEventListener("focus", fast); a.addEventListener("blur", slow);
        });
        setup();
        window.addEventListener("resize", setup);
        window.addEventListener("load", setup);
        let last = performance.now();
        const tick = function (now) {
            const dt = Math.min(.05, (now - last) / 1000); last = now;
            items.forEach(function (it) {
                const c = it.card;
                c.speed += (c.target - c.speed) * Math.min(1, dt * 6);   /* تغییر نرم سرعت */
                it.ph += dt * c.speed;
                const x = Math.sin(it.ph * it.fx + it.px) * it.ax;
                const y = Math.sin(it.ph * it.fy + it.py) * it.ay;
                const r = Math.sin(it.ph * it.fr + it.pr) * it.rot;
                it.el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + r.toFixed(1) + "deg)";
            });
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }

    const active = nav.querySelector('[aria-current="page"]');
    if (active && active.scrollIntoView) active.scrollIntoView({ inline: "center", block: "nearest" });
})();
