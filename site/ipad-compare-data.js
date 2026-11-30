/* =====================================================
   داده آیپدهای صفحه «مقایسه آیفون‌ها و آیپدها» (نسخه خلاصه)
   برای اضافه کردن آیپد جدید، یک بلوک به PADS اضافه کن؛ در هر دو کرکره می‌آید.
   اگر فایل عکس پیدا نشود، عکس fallback نمایش داده می‌شود.
===================================================== */
(function () {
    "use strict";
    const LIB = window.APPLY_IPADS;
    const LABELS = ['سال عرضه', 'قیمت پایه', 'نمایشگر', 'اندازه‌های موجود', 'تراشه', 'پردازنده و گرافیک', 'Apple Intelligence', 'ظرفیت', 'دوربین', 'قلم', 'اتصال', 'ویژگی شاخص'];

    const PADS = [
        { id: 'mini-a20-pro', name: 'iPad mini A20 Pro', badge: 'جدیدترین', img: LIB.img('mini-a20-pro', 'lineup'), icon: LIB.img('mini-a20-pro', 'lineup'),
          specs: { 'سال عرضه': 'اکتبر ۲۰۲۶', 'قیمت پایه': '$۶۹۹', 'نمایشگر': '۸٫۵ اینچ OLED', 'تراشه': 'A20 Pro', 'ظرفیت': '۱۲۸ تا ۵۱۲ گیگابایت', 'ویژگی شاخص': 'سبک‌ترین (۲۵۵ گرم)، مقاوم IP67' },
          details: { intro: 'قابل‌حمل‌ترین آیپد با نمایشگر OLED.', highlights: ['بدنه ۵٫۴ میلی‌متری', 'پشتیبانی از Apple Pencil Pro', 'Wi-Fi 7'] } },
        { id: 'air-m4', name: 'iPad Air M4', badge: '', img: LIB.img('air-m4', 'hero'), icon: LIB.img('air-m4', 'hero'),
          specs: { 'سال عرضه': 'مارس ۲۰۲۶', 'قیمت پایه': '$۵۹۹', 'نمایشگر': '۱۱ و ۱۳ اینچ Liquid Retina', 'تراشه': 'Apple M4', 'ظرفیت': '۱۲۸ گیگابایت تا ۱ ترابایت', 'ویژگی شاخص': '۱۲ گیگابایت حافظه یکپارچه' },
          details: { intro: 'تعادل قیمت و قدرت با تراشه M4.', highlights: ['۱۲ گیگابایت حافظه یکپارچه', 'Wi-Fi 7', 'Apple Pencil Pro'] } },
        { id: 'pro-m5', name: 'iPad Pro M5', badge: 'حرفه‌ای', img: LIB.img('pro-m5', 'hero'), icon: LIB.img('pro-m5', 'front'),
          specs: { 'سال عرضه': 'اکتبر ۲۰۲۵', 'قیمت پایه': '$۹۹۹', 'نمایشگر': '۱۱ و ۱۳ اینچ Tandem OLED، ۱۲۰ هرتز', 'تراشه': 'Apple M5', 'ظرفیت': '۲۵۶ گیگابایت تا ۲ ترابایت', 'ویژگی شاخص': 'قوی‌ترین؛ Thunderbolt و ProRes' },
          details: { intro: '', highlights: [] } },
        { id: 'a16', name: 'iPad A16', badge: 'اقتصادی', img: LIB.img('a16', 'hero'), icon: LIB.img('a16', 'hero'),
          specs: { 'سال عرضه': 'مارس ۲۰۲۵', 'قیمت پایه': '$۳۴۹', 'نمایشگر': '۱۱ اینچ Liquid Retina', 'تراشه': 'A16', 'ظرفیت': '۱۲۸ تا ۵۱۲ گیگابایت', 'ویژگی شاخص': 'اقتصادی‌ترین آیپد' },
          details: { intro: '', highlights: [] } }
    ];


    /* مشخصات بیشتر برای جدول مقایسه (از بخش مشخصات کامل همین سایت) */
    const MORE = {
        'mini-a20-pro': { 'اندازه‌های موجود': '۸٫۵ اینچ', 'پردازنده و گرافیک': 'تا ۶ هسته CPU و ۷ هسته GPU، ساخت ۲ نانومتر', 'Apple Intelligence': 'پشتیبانی می‌شود', 'دوربین': '۱۲ مگاپیکسل پشت و Center Stage جلو؛ 4K', 'قلم': 'Apple Pencil Pro و USB-C', 'اتصال': 'Wi-Fi 7، Bluetooth 6، چیپ N1 و مودم C2' },
        'air-m4': { 'اندازه‌های موجود': '۱۱ و ۱۳ اینچ', 'پردازنده و گرافیک': '۸ هسته CPU، ۹ هسته GPU و Neural Engine ۱۶ هسته‌ای', 'Apple Intelligence': 'پشتیبانی می‌شود', 'دوربین': '۱۲ مگاپیکسل', 'قلم': 'Apple Pencil Pro و USB-C', 'اتصال': 'Wi-Fi 7، چیپ N1 و مودم C1X' },
        'pro-m5': { 'اندازه‌های موجود': '۱۱ و ۱۳ اینچ', 'پردازنده و گرافیک': 'تا ۱۰ هسته GPU و شتاب‌دهنده هوش مصنوعی', 'Apple Intelligence': 'پشتیبانی می‌شود', 'دوربین': '۱۲ مگاپیکسل پشت و جلو، LiDAR؛ 4K و ProRes', 'قلم': 'Apple Pencil Pro', 'اتصال': 'Thunderbolt / USB 4، نمایشگر خارجی تا 6K' },
        'a16': { 'اندازه‌های موجود': '۱۱ اینچ', 'پردازنده و گرافیک': 'تراشه A16 برای کارهای روزمره', 'Apple Intelligence': 'پشتیبانی نمی‌شود', 'دوربین': '۱۲ مگاپیکسل', 'قلم': 'Apple Pencil USB-C', 'اتصال': 'USB-C' }
    };
    PADS.forEach(p => Object.assign(p.specs, MORE[p.id] || {}));

    /* مشخصات کامل هر آیپد (برای پاپ‌آپ) از ipad-years-data.js گرفته می‌شود */
    const find = (name, chip) => {
        let hit = null;
        (window.IPAD_YEARS || []).forEach(y => y.devices.forEach(d => { if (d.name === name && d.chip === chip) hit = d; }));
        return hit;
    };
    const FULL = { 'mini-a20-pro': ['iPad mini', 'A20 Pro'], 'air-m4': ['iPad Air', 'M4'], 'pro-m5': ['iPad Pro', 'M5'], 'a16': ['iPad (نسل ۱۱)', 'A16'] };
    PADS.forEach(p => {
        const d = FULL[p.id] && find(FULL[p.id][0], FULL[p.id][1]);
        const t = LIB.text(p.id);
        if (t) {   /* متن‌های کتابخانه آیپدها (فایل‌های تکست خود تو) */
            p.details.intro = t.title + ' — ' + t.subtitle + '. مناسب برای: ' + t.bestFor + '.';
            p.details.highlights = t.bullets.slice();
        }
        if (d) {
            if (!p.details.intro) p.details.intro = d.blurb || '';
            p.details.sections = (d.specs || []).map(g => ({ title: g[0], items: g[1] }));
        }
    });

    const NOTES = {
        'air-m4|mini-a20-pro': 'مینی کوچک‌تر و OLED است؛ ایر با M4، ۱۲ گیگابایت حافظه و نمایشگر بزرگ‌تر برای کار سنگین‌تر بهتر است و ارزان‌تر هم هست.',
        'mini-a20-pro|pro-m5': 'مینی برای حمل آسان و قیمت پایین‌تر است؛ پرو با M5 و Tandem OLED برای کارهای حرفه‌ای ساخته شده است.',
        'a16|mini-a20-pro': 'A16 اقتصادی‌ترین است و نمایشگر ۱۱ اینچی دارد؛ مینی کوچک‌تر، OLED، IP67 و با تراشه A20 Pro جدیدتر است.',
        'a16|air-m4': 'A16 برای استفاده روزمره و خرید اقتصادی است؛ ایر با M4 و پشتیبانی از Apple Pencil Pro برای کار، طراحی و آموزش قوی‌تر است.',
        'a16|pro-m5': 'A16 مدل ساده و ارزان خانواده است؛ پرو با M5 و نمایشگر OLED برای تدوین، طراحی حرفه‌ای و کارهای سنگین ساخته شده است.',
        'air-m4|pro-m5': 'ایر با ۶۰۰ دلار گزینه متعادل است؛ پرو با M5، نمایشگر Tandem OLED و Thunderbolt قوی‌ترین انتخاب است.'
    };

    window.IPAD_COMPARE = { year: '', labels: LABELS, items: PADS, notes: NOTES, defaults: { right: 'mini-a20-pro', left: 'air-m4' } };
})();
