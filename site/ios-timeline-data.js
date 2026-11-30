/* =====================================================================
   داده‌ی صفحه «آپدیت‌های iOS» (لیست بتاها)
   مشخصات کامل هر نسخه از ios.js خوانده می‌شود.

   برای ویرایش: هر بتا یک خط است. فیلدها:
     c     : (اختیاری) چرخه‌ی نسخه، مثلاً '26.1'؛ بتاهای هم‌چرخه زیر یک عنوان جمع می‌شوند
     n     : نام (مثلاً 'Beta 3')
     date  : (اختیاری) تاریخ انتشار
     type  : 'beta' | 'public' | 'rc' | 'release'
     note  : (اختیاری) توضیح کوتاه زیر نام بتا
     build : (اختیاری) شماره‌ی بیلد
   BETA_NOTES: (اختیاری) یادداشتی که زیر لیست بتاهای هر نسخه نمایش داده می‌شود.
   برای افزودن نسخه‌ی تازه (مثلاً iOS 28) یک آیتم هم به IOS در ios.js
   و یک کلید هم همین‌جا اضافه کن، و id آن را در TIMELINE_ORDER بنویس.
   ===================================================================== */

const TIMELINE_ORDER = ['18', '26', '27'];

const BETAS = {
    '18': [
        { n: 'Beta 1', date: '۱۰ ژوئن ۲۰۲۴', type: 'beta', note: 'اولین بتا برای توسعه‌دهندگان، همزمان با WWDC' },
        { n: 'Beta 2', date: '۲۴ ژوئن ۲۰۲۴', type: 'beta' },
        { n: 'Beta 3', date: '۸ ژوئیه ۲۰۲۴', type: 'beta' },
        { n: 'Public Beta', date: '۱۵ ژوئیه ۲۰۲۴', type: 'public', note: 'اولین بتای عمومی' },
        { n: 'Beta 4', date: '۲۳ ژوئیه ۲۰۲۴', type: 'beta' },
        { n: 'Beta 5', date: '۵ اوت ۲۰۲۴', type: 'beta' },
        { n: 'Beta 6', date: '۱۲ اوت ۲۰۲۴', type: 'beta' },
        { n: 'Beta 7', date: '۲۰ اوت ۲۰۲۴', type: 'beta' },
        { n: 'Release Candidate', date: '۹ سپتامبر ۲۰۲۴', type: 'rc', note: 'آخرین نسخه‌ی آزمایشی قبل از انتشار' },
        { n: 'iOS 18.0', date: '۱۶ سپتامبر ۲۰۲۴', type: 'release', note: 'انتشار رسمی', build: '22A3354' }
    ],
    '26': [
        { c: '26.0', n: 'Beta 1', type: 'beta', build: '23A5260n' },
        { c: '26.0', n: 'Beta 2', type: 'beta', build: '23A5276f' },
        { c: '26.0', n: 'Beta 3', type: 'beta', build: '23A5287g' },
        { c: '26.0', n: 'Beta 4', type: 'beta', build: '23A5297i' },
        { c: '26.0', n: 'Beta 5', type: 'beta', build: '23A5308g' },
        { c: '26.0', n: 'Beta 6', type: 'beta', build: '23A5318c' },
        { c: '26.0', n: 'Beta 7', type: 'beta', build: '23A5326a' },
        { c: '26.0', n: 'Beta 8', type: 'beta', build: '23A5330a' },
        { c: '26.0', n: 'Beta 9', type: 'beta', build: '23A5336a' },
        { c: '26.0', n: 'RC', type: 'rc', build: '23A340' },
        { c: '26.1', n: 'Beta 1', type: 'beta', build: '23B5044l' },
        { c: '26.1', n: 'Beta 2', type: 'beta', build: '23B5059e' },
        { c: '26.1', n: 'Beta 3', type: 'beta', build: '23B5064e' },
        { c: '26.1', n: 'Beta 4', type: 'beta', build: '23B5073a' },
        { c: '26.1', n: 'RC', type: 'rc', build: '23B82' },
        { c: '26.2', n: 'Beta 1', type: 'beta', build: '23C5027f' },
        { c: '26.2', n: 'Beta 2', type: 'beta', build: '23C5033h' },
        { c: '26.2', n: 'Beta 3', type: 'beta', build: '23C5044b' },
        { c: '26.2', n: 'RC 1', type: 'rc', build: '23C52' },
        { c: '26.2', n: 'RC 2', type: 'rc', build: '23C54' },
        { c: '26.3', n: 'Beta 1', type: 'beta', build: '23D5089e' },
        { c: '26.3', n: 'Beta 2', type: 'beta', build: '23D5103d' },
        { c: '26.3', n: 'Beta 3', type: 'beta', build: '23D5114d' },
        { c: '26.3', n: 'RC', type: 'rc', build: '23D125' },
        { c: '26.4', n: 'Beta 1', type: 'beta', build: '23E5207q' },
        { c: '26.4', n: 'Beta 2', type: 'beta', build: '23E5218e' },
        { c: '26.4', n: 'Beta 3', type: 'beta', build: '23E5223f' },
        { c: '26.4', n: 'Beta 3 (بیلد دوم)', type: 'beta', build: '23E5223k' },
        { c: '26.4', n: 'Beta 4', type: 'beta', build: '23E5234a' },
        { c: '26.4', n: 'RC', type: 'rc', build: '23E244' },
        { c: '26.5', n: 'Beta 1', type: 'beta', build: '23F5043g' },
        { c: '26.5', n: 'Beta 1 (بیلد دوم)', type: 'beta', build: '23F5043k' },
        { c: '26.5', n: 'Beta 2', type: 'beta', build: '23F5054d / 23F5054h' },
        { c: '26.5', n: 'Beta 3', type: 'beta', build: '23F5059e' },
        { c: '26.5', n: 'Beta 4', type: 'beta', build: '23F5069b' },
        { c: '26.5', n: 'RC', type: 'rc', build: '23F75' },
        { c: '26.6', n: 'Beta 1', type: 'beta', build: '23G5028e' },
        { c: '26.6', n: 'Beta 2', type: 'beta', build: '23G5043d' },
        { c: '26.6', n: 'Beta 3', type: 'beta', build: '23G5052d' },
        { c: '26.6', n: 'Beta 4', type: 'beta', build: '23G5057c' },
        { c: '26.6', n: 'Beta 5', type: 'beta', build: '23G5065a' },
        { c: '26.6.1', n: 'RC', type: 'rc', build: '23G82' }
    ],
    '27': [
        { c: '27.0', n: 'Beta 1', type: 'beta', build: '24A5355q', date: '۸ ژوئن ۲۰۲۶', note: 'اولین بتا برای توسعه‌دهندگان، همزمان با WWDC' },
        { c: '27.0', n: 'Beta 4', type: 'beta', build: '24A5390f', date: '۲۰ ژوئیه ۲۰۲۶' },
        { c: '27.0', n: 'Beta 5', type: 'beta', build: '24A5408d', date: '۱۰ اوت ۲۰۲۶' },
        { c: '27.0', n: 'Beta 6', type: 'beta', build: '24A5418b', date: '۱۷ اوت ۲۰۲۶' },
        { c: '27.0', n: 'Beta 7', type: 'beta', build: '24A5424a', date: '۲۴ اوت ۲۰۲۶' },
        { c: '27.0', n: 'Beta 8', type: 'beta', build: '24A5430a', date: '۳۱ اوت ۲۰۲۶' },
        { c: '27.0', n: 'RC', type: 'rc', build: '24A435', date: '۹ سپتامبر ۲۰۲۶' },
        { c: '27.0', n: 'RC 2', type: 'rc', build: '24A437', date: '۱۱ سپتامبر ۲۰۲۶' },
        { c: '27.2', n: 'Beta 1', type: 'beta', build: '24B5084k', date: '۱۶ سپتامبر ۲۰۲۶' },
        { c: '27.2', n: 'Beta 2', type: 'beta', build: '24B5089g', date: '۲۱ سپتامبر ۲۰۲۶' },
        { c: '27.2', n: 'Beta 3', type: 'beta', build: '24B5099f', date: '۵ اکتبر ۲۰۲۶' },
        { c: '27.2', n: 'Beta 4', type: 'beta', build: '24B5110a', date: '۱۳ اکتبر ۲۰۲۶' },
        { c: '27.2', n: 'RC', type: 'rc', build: '24B115', date: '۱۹ اکتبر ۲۰۲۶' },
        { c: '27.3', n: 'Beta 1', type: 'beta', build: '24C5037i', date: '۳ نوامبر ۲۰۲۶', note: 'آخرین بتای در جریان', detail: '27-3-b1' }
    ]
};

const BETA_NOTES = {
    '26': 'این فهرست شامل بیلدهای قابل مشاهده در کاتالوگ بررسی‌شده است و همه‌ی نسخه‌های عمومی و توسعه‌دهنده‌ای که اپل در طول تاریخ منتشر کرده را شامل نمی‌شود. در بعضی چرخه‌ها یک شماره بتا چند Build متفاوت داشته است.'
};

/* =====================================================================
   جزئیات بتاهای قابل‌کلیک (پاپ‌آپ). کلید = مقدار فیلد detail در BETAS.
   هر مرحله (steps): عنوان، متن، نکته‌ها، یادداشت و عکس‌ها.
   برای بتای جدیدتر: یک آیتم مثل '27-3-b1' بساز و در BETAS به آن detail بده.
   ===================================================================== */
const BETA_DETAILS = {
    '27-3-b1': {
        title: 'iOS 27.3 Beta 1',
        sub: 'نسخه آزمایشی توسعه‌دهندگان',
        meta: [['شماره Build', '24C5037i'], ['تاریخ انتشار', '۳ نوامبر ۲۰۲۶']],
        notice: 'iOS 27.3 Beta 1 در ۳ نوامبر ۲۰۲۶ منتشر شده است؛ اما در ۹ نوامبر نسخه‌ی عمومی iOS 27.2.1 هم منتشر شد. قابلیت‌های زیر مربوط به نسخه‌ی آزمایشی 27.3 هستند، نه نسخه‌ی عمومی فعلی.',
        lead: 'اپل در iOS 27.3 چند تغییر جالب اضافه کرده که بعضی از آن‌ها واقعاً ارزش دیدن دارند.',
        steps: [
            {
                title: 'تغییرات برنامه Health',
                text: 'برنامه Health بازطراحی شده و بخش‌هایی مثل Insights و Longevity به آن اضافه شده است. حتی قابلیتی به اسم Health Age وجود دارد که وضعیت بعضی شاخص‌های بدن را نسبت به سن واقعی بررسی می‌کند.',
                points: ['تب Insights برای جمع‌بندی اطلاعات سلامت', 'تب Longevity برای بررسی شاخص‌های سلامت در بلندمدت', 'قابلیت Health Age برای مقایسه شاخص‌های بدن با سن واقعی'],
                note: 'Health Age از داده‌های سازگار Apple Watch استفاده می‌کند.',
                images: [
                    { src: 'images/27-3-health-1.png', alt: 'تب Insights در برنامه Health', cap: 'تب Insights', bg: 'linear-gradient(160deg,#1b2d52,#0c1930)' },
                    { src: 'images/27-3-health-2.png', alt: 'تب Longevity و Health Age در برنامه Health', cap: 'تب Longevity و Health Age', bg: 'linear-gradient(160deg,#1b2d52,#0c1930)' }
                ]
            },
            {
                title: 'تغییرات Safari',
                text: 'تب‌های مرورگر حالا می‌توانند به شکل عمودی نمایش داده شوند و قابلیت Adaptive Dark Mode هم برای نمایش تاریک‌تر وب‌سایت‌ها اضافه شده است.',
                points: ['Vertical Tabs: نمایش عمودی تب‌ها', 'Adaptive Dark Mode: نمایش تاریک‌تر وب‌سایت‌ها'],
                images: [
                    { src: 'images/27-3-safari-1.jpg', alt: 'تب‌های عمودی در Safari', cap: 'Vertical Tabs', bg: '#0a5fc0' },
                    { src: 'images/27-3-safari-2.jpg', alt: 'حالت Adaptive Dark Mode در Safari', cap: 'Adaptive Dark Mode', bg: '#ffffff' }
                ]
            },
            {
                title: 'تغییرات StandBy',
                text: 'در بخش StandBy امکان شخصی‌سازی بیشتر ساعت‌ها و رنگ‌ها اضافه شده تا ظاهر صفحه هنگام شارژ جذاب‌تر شود.',
                points: ['شخصی‌سازی بیشتر ساعت', 'انتخاب رنگ‌های بیشتر'],
                images: [
                    { src: 'images/27-3-standby.jpg', alt: 'شخصی‌سازی ساعت در StandBy', cap: 'شخصی‌سازی ساعت و رنگ در StandBy', bg: '#000' }
                ]
            }
        ],
        moreTitle: 'تغییرات دیگر این بتا',
        more: [
            ['Siri AI', 'انجام عملیات بیشتر در برنامه‌های اپل'],
            ['Siri AI', 'پشتیبانی از زبان‌های جدید'],
            ['Apple Music', 'تغییرات Auto Mix و صفحات هنرمندان'],
            ['Fitness+', 'برنامه تمرینی Gym Strength'],
            ['Accessibility', 'قابلیت Reachability برای iPhone Duo']
        ]
    }
};
