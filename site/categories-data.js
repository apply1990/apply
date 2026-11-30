/* =====================================================================
   APPLY - داده‌ی دسته‌های «جدیدترین محصولات»
   صفحه‌ی new-products.html و category.html هر دو از همین فایل ساخته می‌شوند.

   برای تغییر یک کارت، فقط همین‌جا را ویرایش کن:
     id      : شناسه (در آدرس صفحه‌ی دسته استفاده می‌شود)
     en      : عنوان انگلیسی کوچک بالای کارت
     title   : عنوان فارسی بزرگ
     text    : توضیح کوتاه
     chips   : برچسب‌های کوچک (محصولات داخل دسته)
     href    : لینک کارت (اگر نباشد، به category.html?c=id می‌رود)
     imgs    : عکس‌های روی کارت (یک یا دو عکس از پوشه‌ی images)
     items   : محصولات داخل صفحه‌ی همان دسته: { name, text, img, href(اختیاری) }
   برای اضافه کردن محصول جدید به یک دسته، یک خط به items اضافه کن.
   ===================================================================== */
window.APPLY_CATS = [
    {
        id: "iphone", en: "iPhone", title: "آیفون‌ها",
        text: "جدیدترین آیفون‌ها؛ دو مدل را از کرکره‌ها انتخاب کن و قیمت، سال عرضه و ویژگی‌هایشان را با هم مقایسه کن.",
        chips: ["آیفون ۱۸ پرو مکس", "آیفون ۱۸ پرو", "آیفون Duo", "آیفون ۱۷ پرو"], href: "iphone.html",
        imgs: ["images/iphone-18-pro-max.png", "images/iphone-duo.png"]
    },
    {
        id: "ipad", en: "iPad", title: "جدیدترین آیپد",
        text: "جدیدترین آیپدها؛ دو مدل را از کرکره‌ها انتخاب کن و با هم مقایسه کن، یا مشخصات کامل همه آیپدها را ببین.",
        chips: ["iPad mini", "iPad Air", "iPad Pro", "iPad"], href: "ipad-compare.html",
        imgs: ["images/ipads/air-m4/hero.png", "images/ipads/pro-m5/front.png"]
    },
    {
        id: "mac", en: "Mac & MacBook", title: "مک و مک‌بوک",
        text: "لپ‌تاپ‌ها و رایانه‌های اپل با چیپ‌های Apple Silicon؛ قدرت و سرعت برای کار و خلاقیت.",
        chips: ["Mac", "MacBook"],
        imgs: ["images/mac.png"],
        items: [
            { name: "Mac", text: "قدرت و سرعت با چیپ‌های Apple Silicon", img: "images/mac.png" }
        ]
    },
    {
        id: "audio", en: "AirPods & Audio", title: "ایرپاد و تجهیزات صوتی",
        text: "ایرپاد و هدفون‌های اپل؛ صدای بی‌سیم، فضایی و بدون دردسر.",
        chips: ["AirPods", "هدفون"],
        imgs: ["images/airpods.png"],
        items: [
            { name: "AirPods", text: "صدای بی‌سیم، فضایی و بدون دردسر", img: "images/airpods.png" }
        ]
    },
    {
        id: "watch", en: "Apple Watch & Wearables", title: "اپل واچ و تجهیزات پوشیدنی",
        text: "ساعت‌های هوشمند اپل برای سلامتی، ورزش و اعلان‌ها، همیشه روی مچ تو.",
        chips: ["Apple Watch", "پوشیدنی"],
        imgs: ["images/apple-watch-S12.png"],
        items: [
            { name: "Apple Watch Series 12", text: "ساعت هوشمند اپل برای سلامتی و ورزش", img: "images/apple-watch-S12.png" }
        ]
    },
    {
        id: "home", en: "Smart Home & Apple TV", title: "خانه هوشمند و اپل تی‌وی",
        text: "Apple TV و HomePod؛ سرگرمی و صدای فضایی برای خانه‌ی هوشمند.",
        chips: ["Apple TV", "HomePod"],
        imgs: ["images/apple-tv.png", "images/homepod-clean.png"],
        items: [
            { name: "Apple TV", text: "پخش‌کننده تلویزیونی اپل", img: "images/apple-tv.png" },
            { name: "HomePod", text: "بلندگوی هوشمند با صدای فضایی", img: "images/homepod-clean.png" }
        ]
    },
    {
        id: "vision", en: "Apple Vision & Software", title: "اپل ویژن و نرم‌افزارهای اپل",
        text: "Apple Vision و سیستم‌عامل‌های اپل مثل visionOS و macOS.",
        chips: ["Apple Vision", "visionOS", "macOS"],
        imgs: ["images/visionos.png", "images/macos.png"],
        items: [
            { name: "visionOS", text: "سیستم‌عامل Apple Vision Pro", img: "images/visionos.png" },
            { name: "macOS", text: "سیستم‌عامل رایانه‌های مک", img: "images/macos.png" }
        ]
    }
];
