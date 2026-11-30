/* =====================================================
   APPLY - صفحه آیپدها
===================================================== */
(function () {
    "use strict";

    const $  = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fa = (n, dec) => Number(n).toLocaleString("fa-IR", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });

    /* ---------- داده‌ها ---------- */
    const SPECS = {
        mini: [
            { id: "gen", title: "کلیات", rows: [
                ["نام", "iPad mini 2026"],
                ["معرفی", "۲۶ اکتبر ۲۰۲۶", 1],
                ["ورود به بازار", "۶ نوامبر ۲۰۲۶", 1],
                ["سیستم‌عامل", "iPadOS 27"],
                ["حافظه ذخیره‌سازی", "128 / 256 / 512 GB"],
                ["رنگ‌ها", "Midnight, Starlight"]
            ], note: "آیپد مینی جدید حدود یک ماه و نیم بعد از آیفون Duo معرفی شد و هم‌زمان با آیفون 18 پرو مکس و Duo معرفی نشده است." },
            { id: "disp", title: "نمایشگر", rows: [
                ["اندازه و فناوری", "8.5\" OLED"],
                ["نام نمایشگر", "Super Retina XDR"],
                ["روشنایی حداکثری", "1200 nits"],
                ["روشنایی تمام‌صفحه", "600 nits"],
                ["نسبت کنتراست", "2,000,000 : 1"],
                ["گستره رنگی", "P3"],
                ["حداقل روشنایی", "1 nit"],
                ["حاشیه‌ها", "۲۴ درصد باریک‌تر", 1],
                ["پوشش اختیاری", "Nano-texture (کاهش بازتاب نور)"]
            ], note: "نسبت به نسل قبلی، مشکی عمیق‌تر، کنتراست بالاتر و روشنایی بیشتری دارد." },
            { id: "chip", title: "تراشه A20 Pro", rows: [
                ["ساخت", "2 nm"],
                ["پردازنده مرکزی", "تا ۶ هسته", 1],
                ["پردازنده گرافیکی", "۷ هسته", 1],
                ["شتاب‌دهنده هوش مصنوعی", "در هسته‌های GPU", 1],
                ["موتور عصبی", "دوگانه ۱۶ هسته‌ای (نسخه 512GB)", 1],
                ["CPU چندهسته‌ای", "تا ۶۰٪ سریع‌تر از نسل قبل", 1],
                ["هوش مصنوعی", "تا ۴٫۵ برابر بهتر", 1],
                ["گرافیک", "تا ۲٫۷ برابر بیشتر", 1]
            ], note: "این اعداد مقایسه با نسل قبلی iPad mini هستند، نه با تمام تبلت‌های بازار." },
            { id: "cam", title: "دوربین", rows: [
                ["دوربین اصلی پشت", "12MP Wide"],
                ["دوربین سلفی", "12MP Center Stage"],
                ["فیلم‌برداری", "4K تا 60fps"],
                ["پردازش تصویر", "Smart HDR 4"],
                ["فلاش", "Adaptive True Tone"]
            ], note: "دوربین سلفی در لبه افقی دستگاه قرار گرفته تا تماس تصویری طبیعی‌تر باشد و Center Stage سوژه را در کادر نگه می‌دارد." },
            { id: "snd", title: "صدا", rows: [
                ["فناوری", "Acoustic Display"],
                ["ووفرها", "صدای بم قوی‌تر", 1],
                ["توییترها", "مخفی، برای صدای زیر واضح‌تر", 1],
                ["محفظه صوتی", "آب‌بندی‌شده؛ کمک به مقاومت IP67", 1]
            ], note: "صدای بلندتر و شفاف‌تر هنگام بازی و تماشای فیلم." },
            { id: "net", title: "ارتباطات", rows: [
                ["Wi-Fi", "Wi-Fi 7"],
                ["بلوتوث", "Bluetooth 6"],
                ["شبکه هوشمند", "Thread"],
                ["تراشه ارتباطی", "N1"],
                ["مودم سیم‌کارتی", "C2"],
                ["سیم‌کارت", "eSIM"],
                ["AirDrop / AirPlay", "پشتیبانی", 1]
            ], note: "نسخه Cellular از مودم C2 استفاده می‌کند که طبق اعلام اپل تا ۵۰ درصد سرعت داده سلولی بیشتری نسبت به نسل قبلی دارد." },
            { id: "sw", title: "نرم‌افزار و AI", rows: [
                ["Apple Intelligence", "قابلیت‌های هوش مصنوعی اپل", 1],
                ["Siri AI", "درک بهتر درخواست‌ها و اطلاعات شخصی", 1],
                ["Onscreen Awareness", "درک محتوای روی صفحه", 1],
                ["Image Playground", "تولید تصاویر فوتورئال", 1],
                ["Clean Up", "حذف عناصر ناخواسته از تصاویر", 1],
                ["Spatial Reframing / Extend", "تغییر کادر و گسترش تصویر", 1],
                ["Notify Me در Safari", "اطلاع از تغییرات صفحات وب", 1],
                ["Multitasking", "پنجره‌های قابل تغییر اندازه", 1],
                ["نمایشگر خارجی", "Extended Display در iPadOS 27.2", 1]
            ], note: "برخی قابلیت‌های Apple Intelligence و Siri AI به زبان و منطقه جغرافیایی وابسته‌اند. اپل اعلام کرده Siri AI در اتحادیه اروپا فعلاً در دسترس نیست." },
            { id: "pen", title: "قلم و لوازم", rows: [
                ["قلم‌های پشتیبانی‌شده", "Apple Pencil Pro, Apple Pencil USB-C"],
                ["Squeeze", "دستورات سریع", 1],
                ["Barrel Roll", "کنترل چرخش قلم", 1],
                ["Find My", "پیدا کردن قلم", 1],
                ["قاب", "Smart Folio دوتکه و مغناطیسی", 1]
            ] },
            { id: "body", title: "باتری و بدنه", rows: [
                ["شارژ", "پشتیبانی از شارژ سریع", 1],
                ["ضخامت", "5.4 mm"],
                ["وزن", "255 g"],
                ["مقاومت", "IP67"],
                ["غوطه‌وری آزمایشگاهی", "تا عمق ۱ متر، حداکثر ۳۰ دقیقه", 1]
            ], note: "اپل در اطلاعیه معرفی، ظرفیت باتری (mAh) یا زمان دقیق شارژدهی را اعلام نکرده است. IP67 به معنی ضدآب بودن دائمی نیست و آسیب ناشی از مایعات تحت پوشش ضمانت عادی قرار نمی‌گیرد." },
            { id: "price", title: "قیمت", rows: [
                ["128GB Wi-Fi", "$699"],
                ["128GB Cellular", "$849"],
                ["256GB و 512GB", "وابسته به نسخه", 1]
            ], note: "قیمت‌های پایه رسمی آمریکا طبق اعلام اپل است. قیمت دقیق ظرفیت‌های بالاتر باید از فروشگاه رسمی بررسی شود." }
        ],
        pro: [
            { id: "disp", title: "نمایشگر", rows: [
                ["اندازه", "11\" و 13\""],
                ["فناوری", "Tandem OLED"],
                ["نرخ نوسازی", "ProMotion تا 120Hz"],
                ["کیفیت رنگ", "P3"],
                ["کاربرد", "طراحی و تدوین", 1]
            ], note: "برای طراحی با قلم، تدوین ویدئو و کار با تصاویر، نمایشگر بزرگ‌تر و نرخ نوسازی ۱۲۰ هرتز مزیت مهمی است." },
            { id: "chip", title: "تراشه M5", rows: [
                ["خانواده", "سری M، پردازش حرفه‌ای", 1],
                ["پردازنده گرافیکی", "تا ۱۰ هسته", 1],
                ["شتاب‌دهنده هوش مصنوعی", "دارد", 1],
                ["حافظه یکپارچه", "12 یا 16 GB"]
            ], note: "M5 برای پردازش‌های سنگین‌تر، پروژه‌های گرافیکی، تدوین و چندوظیفگی حرفه‌ای مناسب‌تر است." },
            { id: "cam", title: "دوربین", rows: [
                ["دوربین اصلی", "12MP"],
                ["دوربین سلفی", "12MP"],
                ["فیلم‌برداری 4K", "دارد", 1],
                ["فیلم‌برداری ProRes", "دارد"],
                ["اسکنر LiDAR", "در مدل‌های Pro", 1]
            ], note: "برای فیلم‌برداری حرفه‌ای و تولید محتوا، آیپد پرو امکانات بیشتری دارد." },
            { id: "mem", title: "حافظه و اتصال", rows: [
                ["حافظه ذخیره‌سازی", "256GB تا 2TB"],
                ["پورت", "Thunderbolt / USB 4"],
                ["نمایشگر خارجی", "تا 6K با 60Hz"],
                ["اسپیکر", "چهار بلندگو", 1]
            ] },
            { id: "size", title: "اندازه و وزن", rows: [
                ["مدل ۱۱ اینچی", "حدود 444 g"],
                ["مدل ۱۳ اینچی", "حدود 579 g"]
            ], note: "برای کار روی میز و پروژه‌های بزرگ، پرو انتخاب مناسب‌تری است." }
        ]
    };

    const CATS = [
        ["all", "همه"], ["display", "نمایشگر"], ["power", "عملکرد"],
        ["design", "طراحی و وزن"], ["camera", "دوربین"], ["connect", "اتصالات"]
    ];

    /* [دسته، عنوان، مینی، پرو، برنده: m / p / t(مساوی) / n(بدون برتری)] */
    const CMP = [
        ["display", "اندازه نمایشگر", "۸٫۵ اینچ", "۱۱ و ۱۳ اینچ", "p"],
        ["display", "فناوری نمایشگر", "OLED", "Tandem OLED", "p"],
        ["display", "نرخ نوسازی", "۶۰ هرتز", "ProMotion تا ۱۲۰ هرتز", "p"],
        ["display", "کیفیت رنگ", "P3", "P3", "t"],
        ["display", "کاربرد اصلی", "مطالعه و استفاده روزانه", "طراحی و تدوین", "n"],
        ["power", "تراشه", "A20 Pro", "M5", "p"],
        ["power", "پردازنده گرافیکی", "۷ هسته", "تا ۱۰ هسته", "p"],
        ["power", "شتاب‌دهنده هوش مصنوعی", "دارد", "دارد", "t"],
        ["power", "حافظه یکپارچه", "وابسته به نسخه", "۱۲ یا ۱۶ گیگابایت", "n"],
        ["power", "حافظه ذخیره‌سازی", "۱۲۸ تا ۵۱۲ گیگابایت", "۲۵۶ گیگ تا ۲ ترابایت", "p"],
        ["design", "وزن", "۲۵۵ گرم", "۴۴۴ گرم (۱۱″) / ۵۷۹ گرم (۱۳″)", "m"],
        ["camera", "دوربین اصلی", "۱۲ مگاپیکسل", "۱۲ مگاپیکسل", "t"],
        ["camera", "دوربین سلفی", "۱۲ مگاپیکسل", "۱۲ مگاپیکسل", "t"],
        ["camera", "فیلم‌برداری 4K", "دارد", "دارد", "t"],
        ["camera", "فیلم‌برداری ProRes", "ندارد", "دارد", "p"],
        ["camera", "اسکنر LiDAR", "ندارد", "در مدل‌های Pro", "p"],
        ["connect", "پورت", "USB-C", "Thunderbolt / USB 4", "p"],
        ["connect", "نمایشگر خارجی", "تا 4K با ۶۰ هرتز", "تا 6K با ۶۰ هرتز", "p"],
        ["connect", "اسپیکر", "استریو", "چهار بلندگو", "p"]
    ];

    /* ---------- کلمه به کلمه کردن عنوان‌ها ---------- */
    $$(".split").forEach(function (h) {
        const raw = h.textContent.trim();
        const units = [];
        raw.split(/\s+/).forEach(function (t) {
            const latin = /[A-Za-z0-9]/.test(t) && !/[\u0600-\u06FF]/.test(t);
            const last = units[units.length - 1];
            if (latin && last && last.latin) last.text += " " + t;
            else units.push({ text: t, latin: latin });
        });
        h.setAttribute("aria-label", raw);
        h.innerHTML = units.map(function (u, i) {
            return '<span class="w" aria-hidden="true" style="--wi:' + i + '"><span' + (u.latin ? ' dir="ltr" style="unicode-bidi:isolate"' : '') + ">" + u.text + "</span></span>";
        }).join(" ");
    });

    const heroTitle = $(".ip-title");
    if (heroTitle) {
        heroTitle.style.setProperty("--d0", ".35s");
        requestAnimationFrame(function () { heroTitle.classList.add("go"); });
    }

    /* ---------- ورود هنگام اسکرول ---------- */
    const io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.add("in");
            $$(".split", e.target).forEach(function (s) { s.classList.add("in"); });
            if (e.target.classList.contains("split")) e.target.classList.add("in");
            countUp(e.target);
            io.unobserve(e.target);
        });
    }, { threshold: 0, rootMargin: "0px 0px -10% 0px" }) : null;

    $$(".rv, .ip-head .split").forEach(function (el) {
        if (io && !reduce) io.observe(el);
        else { el.classList.add("in"); }
    });

    /* ---------- شمارنده اعداد ---------- */
    function countUp(root) {
        $$("[data-count]", root).forEach(function (el) {
            if (el.dataset.done) return;
            el.dataset.done = "1";
            const target = parseFloat(el.dataset.count);
            const dec = parseInt(el.dataset.dec || "0", 10);
            const pre = el.dataset.pre || "";
            if (reduce) return;
            const t0 = performance.now();
            const dur = 1600;
            (function tick(now) {
                const p = Math.min((now - t0) / dur, 1);
                const e = 1 - Math.pow(1 - p, 4);
                el.textContent = pre + fa(target * e, dec);
                if (p < 1) requestAnimationFrame(tick);
                else el.textContent = pre + fa(target, dec);
            })(t0);
        });
    }

    /* ---------- نور دنبال موس روی کارت‌ها ---------- */
    $$(".spot").forEach(function (c) {
        c.addEventListener("pointermove", function (e) {
            const r = c.getBoundingClientRect();
            c.style.setProperty("--mx", (e.clientX - r.left) + "px");
            c.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
    });

    /* ---------- کج شدن سه‌بعدی دستگاه‌های قهرمان ---------- */
    const stage = $("#stage");
    if (stage && !reduce) {
        stage.addEventListener("pointermove", function (e) {
            if (e.pointerType === "touch") return;
            const r = stage.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            $$(".ip-dev", stage).forEach(function (d, i) {
                const k = i === 0 ? 1 : 0.7;
                d.style.setProperty("--ry", (x * 16 * k).toFixed(2) + "deg");
                d.style.setProperty("--rx", (-y * 10 * k).toFixed(2) + "deg");
            });
        });
        stage.addEventListener("pointerleave", function () {
            $$(".ip-dev", stage).forEach(function (d) {
                d.style.setProperty("--ry", "0deg");
                d.style.setProperty("--rx", "0deg");
            });
        });
    }

    /* ---------- گرد و غبار طلایی در قهرمان ---------- */
    (function dust() {
        const cv = $(".ip-dust");
        if (!cv || reduce) return;
        const ctx = cv.getContext("2d");
        let w = 0, h = 0, run = true;
        const P = [];

        function size() {
            const r = cv.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = r.width; h = r.height;
            cv.width = w * dpr; cv.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function spawn(initial) {
            return {
                x: Math.random() * w,
                y: initial ? Math.random() * h : h + 10,
                r: Math.random() * 1.6 + 0.4,
                v: Math.random() * 0.35 + 0.12,
                a: Math.random() * 0.6 + 0.2,
                s: Math.random() * Math.PI * 2
            };
        }

        size();
        for (let i = 0; i < 46; i++) P.push(spawn(true));
        window.addEventListener("resize", size);

        new IntersectionObserver(function (en) { run = en[0].isIntersecting; if (run) frame(); }).observe(cv);

        function frame() {
            if (!run) return;
            ctx.clearRect(0, 0, w, h);
            P.forEach(function (p, i) {
                p.y -= p.v;
                p.s += 0.02;
                p.x += Math.sin(p.s) * 0.25;
                if (p.y < -10) P[i] = spawn(false);
                const tw = 0.5 + 0.5 * Math.sin(p.s * 1.7);
                ctx.beginPath();
                ctx.fillStyle = "rgba(243, 215, 126, " + (p.a * tw).toFixed(3) + ")";
                ctx.shadowColor = "rgba(232, 205, 121, .9)";
                ctx.shadowBlur = 8;
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });
            requestAnimationFrame(frame);
        }
        frame();
    })();

    /* ---------- لغزنده سه‌حالته ---------- */
    function seg(root, onPick) {
        const btns = $$("button", root);
        btns.forEach(function (b, i) {
            b.addEventListener("click", function () {
                btns.forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
                root.dataset.pos = String(i);
                onPick(b);
            });
        });
        root.dataset.pos = "0";
    }

    /* ---------- اندازه و وزن ---------- */
    const sizeSeg = $(".ip-size .ip-seg");
    if (sizeSeg) {
        const scr = $("#scrPro"), lbl = $("#scrProLbl"), wPro = $("#wPro"),
              wProV = $("#wProV"), wName = $("#wProName"), wMini = $("#wMini"), wMiniV = $("#wMiniV");

        function setPro(d) {
            const g = d === "13" ? 579 : 444;
            scr.style.setProperty("--dia", d);
            lbl.textContent = fa(d) + "″";
            wName.textContent = "iPad Pro " + fa(d) + "″";
            wPro.style.setProperty("--w", g);
            wProV.textContent = fa(g) + " گرم";
        }

        seg(sizeSeg, function (b) { setPro(b.dataset.pro); });

        /* میله وزن مینی را با ورود به صفحه پر می‌کنیم */
        wMini.style.setProperty("--w", 0);
        wPro.style.setProperty("--w", 0);
        new IntersectionObserver(function (en, o) {
            if (!en[0].isIntersecting) return;
            wMini.style.setProperty("--w", 255);
            wPro.style.setProperty("--w", 444);
            o.disconnect();
        }, { threshold: 0.4 }).observe($(".ip-weights"));
    }

    /* ---------- مشخصات ---------- */
    (function specs() {
        const root = $(".ip-specs");
        if (!root) return;
        const modelSeg = $(".ip-seg", root);
        const tabs = $("#specTabs"), panel = $("#specPanel");
        let model = "mini", idx = 0;

        function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

        function renderTabs() {
            tabs.innerHTML = SPECS[model].map(function (t, i) {
                return '<button type="button" role="tab" aria-selected="' + (i === idx) + '" data-i="' + i + '">' + esc(t.title) + "</button>";
            }).join("");
        }

        function renderPanel(animate) {
            const t = SPECS[model][idx];
            panel.innerHTML =
                "<h3>" + esc(t.title) + "</h3>" +
                '<dl class="ip-kv">' + t.rows.map(function (r, i) {
                    return '<div style="--r:' + i + '"><dt>' + esc(r[0]) + "</dt><dd" + (r[2] ? ' class="fa"' : "") + ">" + esc(r[1]) + "</dd></div>";
                }).join("") + "</dl>" +
                (t.note ? '<p class="ip-note">' + esc(t.note) + "</p>" : "");
            if (animate && !reduce) {
                panel.classList.remove("swap");
                void panel.offsetWidth;
                panel.classList.add("swap");
            }
        }

        tabs.addEventListener("click", function (e) {
            const b = e.target.closest("button");
            if (!b) return;
            idx = +b.dataset.i;
            $$("button", tabs).forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
            renderPanel(true);
        });

        seg(modelSeg, function (b) {
            model = b.dataset.model;
            idx = 0;
            renderTabs();
            renderPanel(true);
        });

        renderTabs();
        renderPanel(false);
    })();

    /* ---------- جدول مقایسه ---------- */
    (function compare() {
        const filters = $("#cmpFilters"), body = $("#cmpBody");
        if (!filters) return;
        let cat = "all";

        filters.innerHTML = CATS.map(function (c) {
            return '<button type="button" role="tab" aria-selected="' + (c[0] === cat) + '" data-c="' + c[0] + '">' + c[1] + "</button>";
        }).join("");

        function render() {
            const rows = CMP.filter(function (r) { return cat === "all" || r[0] === cat; });
            body.innerHTML = rows.map(function (r, i) {
                const m = r[4] === "m" ? " win" : "", p = r[4] === "p" ? " win" : "";
                return '<div class="ip-row" style="--r:' + i + '"><span>' + r[1] + '</span><div class="' + m.trim() + '">' + r[2] + '</div><div class="' + p.trim() + '">' + r[3] + "</div></div>";
            }).join("");
        }

        filters.addEventListener("click", function (e) {
            const b = e.target.closest("button");
            if (!b) return;
            cat = b.dataset.c;
            $$("button", filters).forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
            render();
        });

        render();
    })();
})();
