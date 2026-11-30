/* =====================================================================
   APPLY - کتابخانه‌ی عکس و متن آیپدها
   همه‌ی عکس‌های آیپد در پوشه‌ی images/ipads/ هستند (هر مدل یک پوشه).
   نسخه‌های اصلی و دست‌نخورده در images/ipads/_originals/ نگه‌داری می‌شوند.

   هر مدل این‌ها را دارد:
     id, name, year   : شناسه، نام و سال
     text             : متن‌های معرفی‌شده توسط تو (title, subtitle, bullets, bestFor)
     img              : عکس‌های این مدل. هر کلید یک «نقش» است:
        hero     = عکس اصلی بدون پس‌زمینه (برای کارت‌ها و کرکره‌ها)
        lineup   = عکس چند دستگاه کنار هم (رنگ‌ها / اندازه‌ها)
        front    = فقط یک دستگاه از روبه‌رو
        pencil   = عکس قلم و طراحی
        chip     = عکس تراشه
   استفاده در کد:   APPLY_IPADS.img("air-m4", "hero")
   اگر آن نقش برای آن مدل نبود، عکس بعدی را برمی‌گرداند (hero ← lineup ← front).
   ===================================================================== */
(function () {
    "use strict";
    const B = "images/ipads/";
    const MODELS = {
        "mini-a20-pro": {
            id: "mini-a20-pro", name: "iPad mini A20 Pro", year: 2026,
            text: { title: "iPad mini (A20 Pro)", subtitle: "۲۰۲۶",
                bullets: ["نمایشگر ۸٫۵ اینچی OLED", "تراشه A20 Pro", "حافظه ۱۲۸، ۲۵۶ و ۵۱۲ گیگابایت", "دوربین سلفی ۱۲ مگاپیکسلی Center Stage", "مقاومت IP67 در برابر آب و گردوغبار", "پشتیبانی از Apple Pencil Pro"],
                bestFor: "مطالعه، یادداشت‌برداری، بازی و استفاده در حرکت" },
            img: { lineup: B + "mini-a20-pro/lineup.png", pencil: B + "mini-a20-pro/pencil.jpg", chip: B + "mini-a20-pro/chip.jpg" }
        },
        "mini-a17-pro": {
            id: "mini-a17-pro", name: "iPad mini A17 Pro", year: 2024,
            text: null,
            img: { hero: B + "mini-a17-pro/hero.png", front: B + "mini-a17-pro/hero.png" }
        },
        "pro-m4": {
            id: "pro-m4", name: "iPad Pro M4", year: 2024,
            text: null,
            img: { hero: B + "pro-m4/hero.png", front: B + "pro-m4/hero.png" }
        },
        "air-m3": {
            id: "air-m3", name: "iPad Air M3", year: 2025,
            text: { title: "iPad Air (M3)", subtitle: "۲۰۲۵",
                bullets: ["نمایشگر Liquid Retina در اندازه‌های ۱۱ و ۱۳ اینچ", "پردازنده Apple M3 با پردازنده گرافیکی ۹ هسته‌ای", "حافظه داخلی ۱۲۸ گیگابایت تا ۱ ترابایت", "دوربین سلفی ۱۲ مگاپیکسلی و پشتیبانی از Apple Pencil Pro"], bestFor: "" },
            img: { hero: B + "air-m3/hero.png", lineup: B + "air-m3/hero.png" }
        },
        "air-m2": {
            id: "air-m2", name: "iPad Air M2", year: 2024,
            text: { title: "iPad Air (M2)", subtitle: "۲۰۲۴",
                bullets: ["نمایشگر Liquid Retina در اندازه‌های ۱۱ و ۱۳ اینچ", "پردازنده Apple M2 با CPU هشت‌هسته‌ای", "حافظه داخلی ۱۲۸ گیگابایت تا ۱ ترابایت", "دوربین سلفی ۱۲ مگاپیکسلی و پشتیبانی از Apple Pencil Pro"], bestFor: "" },
            img: { hero: B + "air-m2/hero.png", lineup: B + "air-m2/hero.png" }
        },
        "ipad-10": {
            id: "ipad-10", name: "iPad نسل ۱۰ A14 Bionic", year: 2022,
            text: { title: "iPad نسل دهم (A14 Bionic)", subtitle: "۲۰۲۲",
                bullets: ["نمایشگر Liquid Retina با اندازه ۱۰٫۹ اینچ", "پردازنده A14 Bionic با CPU شش‌هسته‌ای", "حافظه داخلی ۶۴ یا ۲۵۶ گیگابایت", "دوربین اصلی ۱۲ مگاپیکسلی و پشتیبانی از Apple Pencil نسل اول"], bestFor: "" },
            img: { hero: B + "ipad-10/hero.png", lineup: B + "ipad-10/hero.png" }
        },
        "air-m4": {
            id: "air-m4", name: "iPad Air M4", year: 2026,
            text: { title: "iPad Air (M4)", subtitle: "متعادل و قدرتمند",
                bullets: ["در اندازه‌های ۱۱ و ۱۳ اینچ", "تراشه M4", "پشتیبانی از Apple Pencil Pro", "سازگار با Magic Keyboard", "مناسب کار، آموزش، طراحی و سرگرمی"],
                bestFor: "کسانی که قدرت بالا می‌خواهند، اما به تمام امکانات سری Pro نیاز ندارند" },
            img: { hero: B + "air-m4/hero.png", heroAlt: B + "air-m4/hero-alt.png" }
        },
        "pro-m5": {
            id: "pro-m5", name: "iPad Pro M5", year: 2025,
            text: { title: "iPad Pro (M5)", subtitle: "پرچم‌دار حرفه‌ای",
                bullets: ["در اندازه‌های ۱۱ و ۱۳ اینچ", "تراشه قدرتمند M5", "نمایشگر Ultra Retina XDR با فناوری OLED", "قابلیت‌های پیشرفته برای طراحی و تدوین", "پشتیبانی از Apple Pencil Pro و Magic Keyboard"],
                bestFor: "تدوین ویدئو، طراحی حرفه‌ای، کارهای سنگین و تولید محتوا" },
            img: { hero: B + "pro-m5/hero.png", lineup: B + "pro-m5/hero.png", front: B + "pro-m5/front.png", chip: B + "pro-m5/chip.jpg" }
        },
        "a16": {
            id: "a16", name: "iPad A16", year: 2025,
            text: { title: "iPad (A16)", subtitle: "مدل استاندارد",
                bullets: ["نمایشگر ۱۱ اینچی Liquid Retina", "تراشه A16", "ظرفیت‌های ذخیره‌سازی تا ۵۱۲ گیگابایت", "مناسب استفاده روزمره، آموزش، وب‌گردی و تماشای فیلم"],
                bestFor: "استفاده عمومی و خرید اقتصادی‌تر در خانواده آیپد" },
            img: { hero: B + "a16/hero.png" }
        }
    };
    const ORDER = ["hero", "lineup", "front", "pencil", "chip"];
    window.APPLY_IPADS = {
        models: MODELS,
        img: function (id, role) {
            const m = MODELS[id]; if (!m) return "";
            if (m.img[role]) return m.img[role];
            const k = ORDER.slice(ORDER.indexOf(role) + 1).concat(ORDER).find((r) => m.img[r]);
            return k ? m.img[k] : "";
        },
        text: function (id) { return (MODELS[id] || {}).text || null; }
    };
})();
