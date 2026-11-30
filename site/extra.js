/* =====================================================
   APPLY - EXTRA.JS
===================================================== */
(function () {
    "use strict";

    const $  = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const root = document.documentElement;

    /* حالت روشن / تیره */
    function applyTheme(t) {
        if (t === "light") root.setAttribute("data-theme", "light");
        else root.removeAttribute("data-theme");
    }
    try { applyTheme(localStorage.getItem("apply-theme")); } catch (e) {}

    document.addEventListener("DOMContentLoaded", function () {

        /* منوی همبرگری موبایل */
        const header = $(".site-header");
        const nav = $(".site-header nav");
        if (header && nav) {
            const toggle = document.createElement("button");
            toggle.type = "button";
            toggle.className = "menu-toggle";
            toggle.setAttribute("aria-label", "باز و بسته کردن منو");
            toggle.setAttribute("aria-expanded", "false");
            toggle.innerHTML = '<span class="bars"></span><span>منو</span>';
            header.insertBefore(toggle, nav);

            const setMenu = function (open) {
                nav.classList.toggle("open", open);
                toggle.setAttribute("aria-expanded", open ? "true" : "false");
            };
            toggle.addEventListener("click", function () {
                setMenu(!nav.classList.contains("open"));
            });
            nav.addEventListener("click", function (e) {
                if (e.target.closest("a")) setMenu(false);
            });
            document.addEventListener("keydown", function (e) {
                if (e.key === "Escape") setMenu(false);
            });
            window.addEventListener("resize", function () {
                if (window.innerWidth > 600) setMenu(false);
            });
        }

        /* دکمه‌های شناور: تم و برگشت به بالا */
        const tools = document.createElement("div");
        tools.className = "float-tools";

        const top = document.createElement("button");
        top.type = "button";
        top.id = "back-to-top";
        top.className = "float-btn";
        top.setAttribute("aria-label", "برگشت به بالا");
        top.textContent = "↑";

        const theme = document.createElement("button");
        theme.type = "button";
        theme.className = "float-btn";
        theme.setAttribute("aria-label", "تغییر حالت روشن و تیره");

        const paintTheme = function () {
            theme.textContent = root.getAttribute("data-theme") === "light" ? "🌙" : "☀️";
        };
        paintTheme();

        theme.addEventListener("click", function () {
            const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
            applyTheme(next);
            try { localStorage.setItem("apply-theme", next); } catch (e) {}
            paintTheme();
        });

        let climb = 0;
        top.addEventListener("click", function () {
            const startY = window.pageYOffset || document.documentElement.scrollTop || 0;
            if (startY < 2) return;
            const duration = Math.min(1800, Math.max(1200, startY * 0.7));
            const startTime = performance.now();
            const token = ++climb;
            root.classList.add("is-climbing");
            const step = function (now) {
                if (token !== climb) return;
                const t = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - t, 3);
                const y = Math.round(startY * (1 - eased));
                window.scrollTo({ top: y, left: 0, behavior: "instant" });
                if (t < 1) requestAnimationFrame(step);
                else root.classList.remove("is-climbing");
            };
            requestAnimationFrame(step);
        });

        tools.appendChild(top);
        tools.appendChild(theme);
        document.body.appendChild(tools);

        const onScroll = function () {
            top.classList.toggle("show", window.pageYOffset > 400);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();

        /* جستجوی زنده */
        const input = $("#site-search");
        const msg = $("#search-msg");
        if (input) {
            const norm = function (s) {
                return (s || "")
                    .replace(/ي/g, "ی").replace(/ك/g, "ک")
                    .replace(/\u200c/g, " ")
                    .replace(/\s+/g, " ")
                    .toLowerCase().trim();
            };
            const items = $$(".cards-grid article, .product-card, .news-list li");
            const texts = items.map(function (el) { return norm(el.textContent); });

            const clear = $(".search-clear", input.parentElement);
            const paint = function () {
                const q = norm(input.value);
                let found = 0;
                items.forEach(function (el, i) {
                    const hit = !q || texts[i].indexOf(q) !== -1;
                    el.hidden = !hit;
                    if (q && hit) found++;
                });
                if (clear) clear.hidden = !input.value;
                if (!q) msg.textContent = "";
                else msg.textContent = found ? found + " مورد پیدا شد" : "موردی پیدا نشد. کلمه دیگری امتحان کن.";
            };
            input.addEventListener("input", paint);
            if (clear) {
                clear.addEventListener("click", function () {
                    input.value = "";
                    paint();
                    input.focus();
                });
            }
        }

        const navLinks = $$(".site-header nav a").filter(function (a) {
            return (a.getAttribute("href") || "").charAt(0) === "#";
        });
        if (navLinks.length && $("#main")) {
            const spy = function () {
                const line = window.scrollY + 140;
                let current = "main";
                navLinks.forEach(function (a) {
                    const id = a.getAttribute("href").slice(1);
                    const el = id && id !== "main" ? document.getElementById(id) : null;
                    if (el && el.offsetTop <= line) current = id;
                });
                navLinks.forEach(function (a) {
                    const id = a.getAttribute("href").slice(1) || "main";
                    if (id === current) a.setAttribute("aria-current", "page");
                    else a.removeAttribute("aria-current");
                });
            };
            window.addEventListener("scroll", spy, { passive: true });
            spy();
        }

        /* فرم خبرنامه */
        const form = $(".newsletter-form");
        if (form) {
            const email = $("input", form);
            const out = $(".form-msg", form);
            form.addEventListener("submit", function (e) {
                e.preventDefault();
                const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
                out.className = "form-msg " + (ok ? "ok" : "err");
                out.textContent = ok
                    ? "ثبت شد! به‌زودی ترفندهای جدید برایت می‌فرستیم."
                    : "ایمیل واردشده درست نیست.";
                if (ok) form.reset();
            });
        }

        /* انیمیشن ظاهر شدن بخش‌ها */
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if ("IntersectionObserver" in window && !reduceMotion) {
            const targets = $$(".content > section, .search-bar, .side-box, .article-view");
            const io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (en.isIntersecting) {
                        en.target.classList.add("in-view");
                        io.unobserve(en.target);
                    }
                });
            }, { threshold: 0.08 });

            targets.forEach(function (el) {
                el.classList.add("reveal");
                el.addEventListener("animationend", function () {
                    el.classList.remove("reveal", "in-view");
                }, { once: true });
                io.observe(el);
            });
        }
    });
})();



/* =====================================================
   کارت تماس با مدیر سایت (کلیک روی پلاک لوگو)
===================================================== */
(function () {
    "use strict";

    const OWNER_EMAIL = "applya2lass@gmail.com";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function loadFont() {
        if (document.getElementById("ct-font")) return;
        const l = document.createElement("link");
        l.id = "ct-font";
        l.rel = "stylesheet";
        l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,600&display=swap";
        document.head.appendChild(l);
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).then(() => true, () => fallbackCopy(text));
        }
        return Promise.resolve(fallbackCopy(text));
    }

    function fallbackCopy(text) {
        try {
            const t = document.createElement("textarea");
            t.value = text;
            t.setAttribute("readonly", "");
            t.style.cssText = "position:fixed;top:-100px;opacity:0";
            document.body.appendChild(t);
            t.select();
            const ok = document.execCommand("copy");
            t.remove();
            return ok;
        } catch (e) {
            return false;
        }
    }

    function init() {
        const banner = document.querySelector(".site-header .brand-banner");
        if (!banner) return;

        banner.setAttribute("role", "button");
        banner.setAttribute("tabindex", "0");
        banner.setAttribute("aria-haspopup", "dialog");
        banner.setAttribute("aria-label", "ارتباط با مدیر سایت");

        let overlay = null;
        let card, tilt, ring, closeBtn, copyBtn, mailLink, note;
        let opening = false;
        let closing = false;
        let noteTimer = null;

        function build() {
            overlay = document.createElement("div");
            overlay.className = "ct-overlay";
            overlay.hidden = true;
            overlay.innerHTML =
                '<div class="ct-ring"></div>' +
                '<div class="ct-scene">' +
                  '<div class="ct-card" role="dialog" aria-modal="true" aria-labelledby="ct-name">' +
                    '<div class="ct-tilt">' +
                      '<svg class="ct-frame" aria-hidden="true">' +
                        '<defs><linearGradient id="ctGold" x1="0" y1="0" x2="1" y2="1">' +
                          '<stop offset="0" stop-color="#FFF8D9"/><stop offset=".3" stop-color="#E8CD79"/>' +
                          '<stop offset=".55" stop-color="#A77C19"/><stop offset=".8" stop-color="#F9E5A0"/>' +
                          '<stop offset="1" stop-color="#B58A2B"/></linearGradient></defs>' +
                        '<rect class="ct-line" pathLength="1" width="100%" height="100%" rx="24"/>' +
                        '<rect class="ct-comet" pathLength="1" width="100%" height="100%" rx="24"/>' +
                      "</svg>" +
                      '<button type="button" class="ct-close" aria-label="بستن">' +
                        '<svg viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12"/></svg></button>' +
                      '<div class="ct-seal" aria-hidden="true">' +
                        '<svg viewBox="0 0 30 30">' +
                          '<path pathLength="1" d="M4 8.5A2.5 2.5 0 0 1 6.5 6h17A2.5 2.5 0 0 1 26 8.5v13a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 4 21.5z"/>' +
                          '<path class="ct-flap" pathLength="1" d="M4.5 8.5L15 16.5l10.5-8"/>' +
                        "</svg></div>" +
                                                                                        '<h2 class="ct-role" id="ct-name">ارتباط با مدیر سایت</h2>' +
                      '<div class="ct-divider"></div>' +
                      '<div class="ct-row">' +
                        '<a class="ct-mail" href="mailto:' + OWNER_EMAIL + '">' + OWNER_EMAIL + "</a>" +
                        '<button type="button" class="ct-copy" aria-label="کپی آدرس ایمیل">' +
                          '<svg class="ct-ico-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>' +
                          '<svg class="ct-ico-ok" viewBox="0 0 24 24"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg>' +
                          '<span class="ct-copy-label">کپی</span>' +
                        "</button>" +
                      "</div>" +
                      '<p class="ct-note" role="status" aria-live="polite"></p>' +
                      '<p class="ct-order">در صورت سفارش برای طراحی سایت، با ایمیل بالا ارتباط برقرار کنید.</p>' +
                    "</div>" +
                  "</div>" +
                "</div>";

            document.body.appendChild(overlay);

            card     = overlay.querySelector(".ct-card");
            tilt     = overlay.querySelector(".ct-tilt");
            ring     = overlay.querySelector(".ct-ring");
            closeBtn = overlay.querySelector(".ct-close");
            copyBtn  = overlay.querySelector(".ct-copy");
            mailLink = overlay.querySelector(".ct-mail");
            note     = overlay.querySelector(".ct-note");

            closeBtn.addEventListener("click", close);
            overlay.addEventListener("mousedown", function (e) {
                if (!card.contains(e.target)) close();
            });

            copyBtn.addEventListener("click", function () {
                copyText(OWNER_EMAIL).then(function (ok) {
                    const label = copyBtn.querySelector(".ct-copy-label");
                    clearTimeout(noteTimer);
                    if (ok) {
                        copyBtn.classList.add("is-done");
                        label.textContent = "کپی شد";
                        note.textContent = "ایمیل در کلیپ‌بورد شما ذخیره شد";
                    } else {
                        note.textContent = "کپی نشد؛ لطفاً ایمیل را دستی انتخاب و کپی کنید";
                    }
                    noteTimer = setTimeout(function () {
                        copyBtn.classList.remove("is-done");
                        label.textContent = "کپی";
                        note.textContent = "";
                    }, 2200);
                });
            });

            /* کج شدن ظریف سه‌بعدی و برق آینه‌ای دنبال موس */
            if (!reduceMotion) {
                overlay.addEventListener("pointermove", function (e) {
                    if (e.pointerType === "touch") return;
                    const r = tilt.getBoundingClientRect();
                    const px = (e.clientX - r.left) / r.width;
                    const py = (e.clientY - r.top) / r.height;
                    const cx = Math.max(-0.6, Math.min(1.6, px));
                    const cy = Math.max(-0.6, Math.min(1.6, py));
                    tilt.style.setProperty("--rx", ((cx - 0.5) * 9).toFixed(2) + "deg");
                    tilt.style.setProperty("--ry", ((0.5 - cy) * 9).toFixed(2) + "deg");
                    tilt.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
                    tilt.style.setProperty("--my", (py * 100).toFixed(1) + "%");
                });
                overlay.addEventListener("pointerleave", function () {
                    tilt.style.setProperty("--rx", "0deg");
                    tilt.style.setProperty("--ry", "0deg");
                });
            }
        }

        function trapKeys(e) {
            if (!overlay || overlay.hidden) return;
            if (e.key === "Escape") {
                e.preventDefault();
                close();
                return;
            }
            if (e.key !== "Tab") return;
            const items = [closeBtn, mailLink, copyBtn];
            const i = items.indexOf(document.activeElement);
            e.preventDefault();
            const next = e.shiftKey
                ? items[(i <= 0 ? items.length : i) - 1]
                : items[(i + 1) % items.length];
            next.focus();
        }

        /* تبدیل پلاک به کارت (FLIP) */
        function morph(from, to, duration, easing) {
            const b = banner.getBoundingClientRect();
            const c = card.getBoundingClientRect();
            const dx = (b.left + b.width / 2) - (c.left + c.width / 2);
            const dy = (b.top + b.height / 2) - (c.top + c.height / 2);
            const start = "translate(" + dx + "px," + dy + "px) scale(" + (b.width / c.width) + "," + (b.height / c.height) + ")";
            const frames = from === "banner"
                ? [{ transform: start, opacity: 0.2 }, { transform: "none", opacity: 1 }]
                : [{ transform: "none", opacity: 1 }, { transform: start, opacity: 0 }];
            return card.animate(frames, { duration: duration, easing: easing, fill: "both" });
        }

        function open() {
            if (opening || (overlay && !overlay.hidden)) return;
            opening = true;
            loadFont();
            if (!overlay) build();

            overlay.hidden = false;
            document.body.classList.add("ct-lock");

            const b = banner.getBoundingClientRect();
            ring.style.left = (b.left + b.width / 2) + "px";
            ring.style.top  = (b.top + b.height / 2) + "px";

            requestAnimationFrame(function () {
                overlay.classList.add("is-open");
                if (!reduceMotion) {
                    const a = morph("banner", null, 950, "cubic-bezier(0.16, 1, 0.3, 1)");
                    a.onfinish = function () { a.cancel(); };
                }
                setTimeout(function () { opening = false; closeBtn.focus({ preventScroll: true }); }, reduceMotion ? 0 : 700);
            });

            document.addEventListener("keydown", trapKeys);
        }

        function close() {
            if (!overlay || overlay.hidden || closing) return;
            closing = true;
            document.removeEventListener("keydown", trapKeys);

            function done() {
                overlay.hidden = true;
                overlay.classList.remove("is-open");
                document.body.classList.remove("ct-lock");
                closing = false;
                opening = false;
                banner.focus({ preventScroll: true });
            }

            if (reduceMotion) { done(); return; }

            overlay.classList.remove("is-open");
            const a = morph("card", "banner", 620, "cubic-bezier(0.7, 0, 0.3, 1)");
            a.onfinish = function () { a.cancel(); done(); };
        }

        banner.addEventListener("click", open);
        banner.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                open();
            }
        });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
