import hero3D from '../assets/images/hero_3d_floating_luxury_1798211613666.jpg';
import studioSerum from '../assets/images/studio_new_minimal_serum_1798211613056.jpg';
import campaignScene from '../assets/images/campaign_new_dark_marble_1798211613908.jpg';
import swatchMacro from '../assets/images/swatch_new_velvet_texture_1798211613894.jpg';

export const DEVELOPER_USERNAME = 'YOUR_TELEGRAM_USERNAME';

export const IMAGES = {
  hero3D,
  studioSerum,
  campaignScene,
  swatchMacro,
} as const;

export const LIPSTICK_SWATCHES = [
  {
    id: 'burgundy-04',
    code: '۰۴',
    name: 'آلبالویی مخملی',
    finish: 'مات ابریشمی',
    hex: '#6B1F27',
    edge: '#471218',
    note: 'امضای اصلی کلکسیون پاییزی آراسی',
    stock: 'موجود در انبار اصلی',
  },
  {
    id: 'wine-07',
    code: '۰۷',
    name: 'موکا رز',
    finish: 'ساتن غنی',
    hex: '#7C3D39',
    edge: '#522623',
    note: 'پرفروش‌ترین تناژ برای استفاده مجلسی و روزانه',
    stock: 'موجود · ارسال فوری',
  },
  {
    id: 'warm-nude-11',
    code: '۱۱',
    name: 'نود گرم',
    finish: 'کرم مخملی',
    hex: '#B58372',
    edge: '#825B4D',
    note: 'تناژ ملایم روزمره با پوشش نرم و یکدست',
    stock: 'موجود در انبار اصلی',
  },
] as const;

export type PackageKey = 'economic' | 'standard' | 'complete';

export interface PackageAddon {
  id: string;
  type: 'checkbox' | 'radio';
  group?: string;
  defaultChecked?: boolean;
  title: string;
  desc: string;
  price: number;
  isDiscount?: boolean;
}

export interface PackageItem {
  key: PackageKey;
  name: string;
  subtitle: string;
  englishLabel: string;
  basePrice: number;
  millionValue: number;
  supportLabel: string;
  aiEditCount: string;
  highlight?: boolean;
  highlightLabel?: string;
  theme: 'dark' | 'burgundy' | 'ivory';
  features: string[];
  addons: PackageAddon[];
}

export const PACKAGES: Record<PackageKey, PackageItem> = {
  economic: {
    key: 'economic',
    name: 'بسته اقتصادی',
    englishLabel: 'Essential Boutique',
    subtitle: 'شروع سریع، استاندارد و بدون پیچیدگی اضافی',
    basePrice: 90000000,
    millionValue: 90,
    supportLabel: '۱ ماه پشتیبانی',
    aiEditCount: '۱۰ محصول AI',
    theme: 'dark',
    features: [
      'زیرساخت اختصاصی Python / Django و دیتابیس PostgreSQL',
      '۱ درگاه بانکی و آماده‌سازی سبد برای اقساط همراه راهنمای ای‌نماد',
      'ورود با OTP پیامکی، پیامک تایید خرید و جستجوی هوشمند فارسی/عربی',
      'تنوع آرایشی تا ۳ مدل، رزرو ۱۵ دقیقه‌ای موجودی و هشدار پنل',
      'ادیت AI برای ۱۰ محصول، ۲ تصویر تبلیغاتی، ۱ بنر و ۲ گرافیک',
      '۱ ماه پشتیبانی فنی رایگان و تحویل سورس‌کد پس از تسویه',
    ],
    addons: [
      {
        id: 'eco_img35',
        type: 'checkbox',
        title: 'افزایش ادیت AI به ۳۵ محصول',
        desc: 'به‌جای ۱۰ محصول پایه استودیویی',
        price: 3000000,
      },
      {
        id: 'eco_bnpl',
        type: 'checkbox',
        title: 'اتصال کامل ۱ درگاه اقساطی (دیجی‌پی یا اسنپ‌پی)',
        desc: 'به‌جای آماده‌سازی پایه سبد خرید',
        price: 6000000,
      },
      {
        id: 'eco_entry',
        type: 'checkbox',
        title: 'ورود اطلاعات کل ۱۰۰ محصول توسط مجری',
        desc: 'شامل تنوع رنگ، حجم و توضیحات تخصصی',
        price: 5000000,
      },
      {
        id: 'eco_sup3',
        type: 'checkbox',
        title: 'افزایش پشتیبانی فنی به ۳ ماه',
        desc: 'به‌جای ۱ ماه پشتیبانی پایه',
        price: 3000000,
      },
    ],
  },
  standard: {
    key: 'standard',
    name: 'بسته استاندارد',
    englishLabel: 'Signature Edition',
    subtitle: 'انتخاب متعادل و حرفه‌ای برای برندهای جدی آرایشی',
    basePrice: 110000000,
    millionValue: 110,
    supportLabel: '۳ ماه پشتیبانی',
    aiEditCount: '۳۵ محصول AI',
    highlight: true,
    highlightLabel: 'پیشنهاد ویژه',
    theme: 'burgundy',
    features: [
      'طراحی اختصاصی با هویت آلبالویی آراسی، فیلتر نوع پوست و انتخابگر رنگی',
      'درگاه بانکی اصلی و پشتیبان به‌همراه اتصال ۱ سرویس اقساطی',
      'ثبت و پیگیری کامل فنی ای‌نماد، چاپ فاکتور و لیبل پستی آماده',
      'فیلد قیمت خرید، گزارش سود ناخالص و ربات تلگرام اختصاصی مدیر',
      'ادیت AI برای ۳۵ محصول، ۱۰ تصویر تبلیغاتی و بارگذاری ۳۰ محصول',
      '۳ ماه پشتیبانی فنی رایگان و تحویل کامل سورس‌کد پس از تسویه',
    ],
    addons: [
      {
        id: 'std_bnpl_choice_dp',
        type: 'radio',
        group: 'std_bnpl',
        defaultChecked: true,
        title: 'درگاه اقساطی انتخابی: دیجی‌پی',
        desc: 'شامل هزینه پایه بسته استاندارد',
        price: 0,
      },
      {
        id: 'std_bnpl_choice_sp',
        type: 'radio',
        group: 'std_bnpl',
        defaultChecked: false,
        title: 'درگاه اقساطی انتخابی: اسنپ‌پی',
        desc: 'شامل هزینه پایه بسته استاندارد',
        price: 0,
      },
      {
        id: 'std_bnpl_both',
        type: 'checkbox',
        title: 'افزودن دومین درگاه اقساطی (دیجی‌پی + اسنپ‌پی)',
        desc: 'اتصال هم‌زمان هر دو سرویس اعتباری',
        price: 5000000,
      },
      {
        id: 'std_img100',
        type: 'checkbox',
        title: 'ارتقای ادیت AI به کل ۱۰۰ محصول',
        desc: 'به‌جای ۳۵ محصول منتخب پایه',
        price: 6000000,
      },
      {
        id: 'std_entry70',
        type: 'checkbox',
        title: 'بارگذاری ۷۰ محصول باقیمانده توسط مجری',
        desc: 'تکمیل ورود اطلاعات کل ۱۰۰ محصول',
        price: 3500000,
      },
    ],
  },
  complete: {
    key: 'complete',
    name: 'بسته کامل VIP',
    englishLabel: 'Maison Complete',
    subtitle: 'اتوماسیون کامل فروش، انقضا و محتوای بصری ۱۰۰ محصول',
    basePrice: 130000000,
    millionValue: 130,
    supportLabel: '۶ ماه VIP',
    aiEditCount: '۱۰۰ محصول AI',
    theme: 'ivory',
    features: [
      'طراحی لوکس سفارشی، پیشنهاد روتین پوستی و اعلان «موجود شد خبرم کن»',
      'اتصال کامل دیجی‌پی و اسنپ‌پی به‌همراه یکپارچه‌سازی ترب و ایمالز',
      'کنترل هوشمند تاریخ انقضا با هشدار پیامکی و تلگرامی موجودی',
      'اتوماسیون پیامک (سبد رهاشده، تولد، تخفیف خرید دوم و یادآوری ۶۰ روزه)',
      'ادیت AI کل ۱۰۰ محصول، ۲۵ تصویر تبلیغاتی و ورود کامل ۱۰۰ محصول',
      '۶ ماه پشتیبانی VIP، ورود دومرحله‌ای مدیر و بکاپ ابری خودکار',
    ],
    addons: [
      {
        id: 'cmp_120_tier',
        type: 'checkbox',
        title: 'تنظیم بودجه ۱۲۰ میلیونی (کاهش تصاویر AI به ۵۰ محصول + ۱۵ تبلیغاتی)',
        desc: 'تمام امکانات فنی کامل و پشتیبانی VIP حفظ می‌شوند',
        price: -10000000,
        isDiscount: true,
      },
    ],
  },
};

export const PACKAGE_ORDER: PackageKey[] = ['economic', 'standard', 'complete'];

export interface ComparisonRow {
  feature: string;
  economic: string;
  standard: string;
  complete: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  { feature: 'زیرساخت اختصاصی Python / Django', economic: 'کامل', standard: 'کامل', complete: 'کامل' },
  { feature: 'طراحی UI/UX با هویت آلبالویی', economic: 'استاندارد تمیز', standard: 'اختصاصی آراسی', complete: 'اختصاصی لوکس' },
  { feature: 'تنوع آرایشی (رنگ / حجم)', economic: 'تا ۳ مدل ساده', standard: 'انتخابگر رنگی کامل', complete: 'کامل + روتین پوستی' },
  { feature: 'درگاه بانکی', economic: '۱ درگاه', standard: 'اصلی + پشتیبان', complete: '۲ درگاه کامل' },
  { feature: 'دیجی‌پی و اسنپ‌پی', economic: 'آماده (فاز ۲)', standard: 'انتخاب ۱ سرویس', complete: 'هر دو کامل' },
  { feature: 'ای‌نماد (e-Namad)', economic: 'راهنما + فنی', standard: 'پیگیری کامل', complete: 'کامل + ترب و ایمالز' },
  { feature: 'پیامک OTP و بازاریابی', economic: 'OTP + خرید', standard: '+ وضعیت و رهگیری', complete: '+ رهاشده، تولد، ۶۰ روزه' },
  { feature: 'انبارداری، سود و انقضا', economic: 'رزرو ۱۵د + پنل', standard: '+ سود + ربات تلگرام', complete: '+ انقضا + هشدار پیامکی' },
  { feature: 'ادیت تصاویر AI (سطح ۱)', economic: '۱۰ محصول', standard: '۳۵ محصول', complete: '۱۰۰ محصول' },
  { feature: 'تصاویر تبلیغاتی AI (سطح ۲)', economic: '۲ تصویر', standard: '۱۰ محصول', complete: '۲۵ محصول' },
  { feature: 'بنر و گرافیک سایت', economic: '۱ بنر + ۲ گرافیک', standard: '۲ بنر + ۴ گرافیک', complete: '۲ بنر + ۶ گرافیک + کاور' },
  { feature: 'ورود اولیه محصولات', economic: '۵ نمونه + آموزش', standard: '۳۰ محصول', complete: 'کل ۱۰۰ محصول' },
  { feature: 'پشتیبانی فنی مستقیم', economic: '۱ ماه رایگان', standard: '۳ ماه رایگان', complete: '۶ ماه VIP' },
];

export interface FinancialRow {
  label: string;
  economic: number;
  standard: number;
  complete: number;
}

export const FINANCIAL_ROWS: FinancialRow[] = [
  { label: 'تحلیل، دیتابیس، امنیت و کانفیگ سرور', economic: 9, standard: 10, complete: 11 },
  { label: 'طراحی UI/UX و توسعه فرانت‌اند', economic: 24, standard: 28, complete: 32 },
  { label: 'بک‌اند Django، تنوع آرایشی، سبد و جستجو', economic: 29, standard: 32, complete: 34 },
  { label: 'پنل، انبارداری، انقضا، سود و فاکتور', economic: 9, standard: 12, complete: 14 },
  { label: 'درگاه‌ها، دیجی‌پی/اسنپ‌پی و ای‌نماد', economic: 6, standard: 8, complete: 11 },
  { label: 'پیامک OTP، اتوماسیون و ربات تلگرام', economic: 5, standard: 7, complete: 9 },
  { label: 'بنرها، ادیت تصاویر AI و ورود محصول', economic: 4, standard: 8, complete: 13 },
  { label: 'تست نهایی، سئو فنی، استقرار و پشتیبانی', economic: 4, standard: 5, complete: 6 },
];

export interface RoadmapItem {
  title: string;
  summary: string;
  example: string;
  benefits: string[];
}

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    title: 'چت‌بات AI مشاور پوست ۲۴ ساعته',
    summary:
      'یک دستیار تخصصی آموزش‌دیده روی کاتالوگ واقعی فروشگاه آراسی که در تمام ساعات شبانه‌روز به سوالات مشتریان درباره ترکیبات، تداخل مواد فعال، نحوه مصرف و انتخاب شید مناسب پاسخ می‌دهد.',
    example:
      'مثال کاربردی: مشتری درباره حساسیت پوست هنگام استفاده از رتینول و ویتامین C می‌پرسد و مشاور بلافاصله توضیح علمی ساده به‌همراه جایگزین ملایم‌تر موجود در سایت را پیشنهاد می‌دهد.',
    benefits: [
      'کاهش چشمگیر پیام‌های تکراری دایرکت و پشتیبانی تلفنی',
      'پاسخ‌گویی فوری با استناد دقیق به موجودی واقعی انبار آراسی',
    ],
  },
  {
    title: 'ساخت روتین پوستی هوشمند بر اساس توضیحات کاربر',
    summary:
      'مشتری به‌جای گشتن بین ده‌ها محصول، کافی است وضعیت پوست، دغدغه اصلی و بودجه خود را به زبان ساده بنویسد. سیستم به‌صورت خودکار یک پکیج کامل صبح و شب (شوینده، تونر، سرم، مرطوب‌کننده و ضدآفتاب) همراه با دلیل علمی هر انتخاب می‌سازد.',
    example:
      'مثال کاربردی: «من پوستم مختلط هست، روی بینی چربی و روی گونه‌ها خشکی دارم؛ بهترین پکیج روتین پوستی مناسب من چیه؟» ← ساخت سبد خرید آماده با ترتیب دقیق مصرف و امکان افزودن یک‌جای همه اقلام.',
    benefits: [
      'افزایش میانگین مبلغ هر سفارش از طریق فروش پکیجی و مکمل',
      'جلوگیری از خرید اشتباه و افزایش رضایت و وفاداری مشتری',
    ],
  },
  {
    title: 'تست مجازی رنگ رژلب و لوازم آرایشی (AR)',
    summary:
      'فناوری واقعیت افزوده داخل مرورگر موبایل که بدون نیاز به نصب اپلیکیشن جداگانه، به مشتری اجازه می‌دهد پیش از خرید، رنگ‌های مختلف رژلب، رژگونه یا تینت را به‌صورت زنده روی تصویر چهره خودش امتحان کند.',
    example:
      'مثال کاربردی: مقایسه سریع شیدهای «آلبالویی مخملی کد ۰۴» و «موکا رز کد ۰۷» روی لب و تصمیم‌گیری مطمئن در کمتر از چند ثانیه.',
    benefits: [
      'افزایش نرخ تبدیل در صفحات محصولات رنگی و کاهش مرجوعی',
      'ایجاد تجربه مدرن و متمایز از فروشگاه‌های آرایشی معمولی',
    ],
  },
  {
    title: 'جستجوی هوشمند محصول با آپلود تصویر',
    summary:
      'امکان جستجوی بصری برای مشتریانی که عکس یک محصول را در اینستاگرام یا پینترست دیده‌اند اما نام یا کد رنگ دقیق آن را نمی‌دانند. سیستم بافت، رنگ و فرم بسته‌بندی را تحلیل کرده و نزدیک‌ترین محصولات موجود در آراسی را نمایش می‌دهد.',
    example:
      'مثال کاربردی: کاربر اسکرین‌شات یک رژلب آلبالویی را بارگذاری می‌کند و سیستم همان مدل یا نزدیک‌ترین هم‌رنگ‌های موجود را به ترتیب شباهت نشان می‌دهد.',
    benefits: [
      'تبدیل سریع ایده‌ها و عکس‌های ذخیره‌شده مشتری به سفارش واقعی',
      'کاهش خروج کاربران از سایت هنگام جستجوهای مبهم متنی',
    ],
  },
  {
    title: 'موتور قوانین بدون کد و رقیب‌کاوی هوشمند',
    summary:
      'دو ابزار مدیریتی پیشرفته در پنل ادمین که به صاحب کسب‌وکار اجازه می‌دهد بدون نیاز به برنامه‌نویس، قوانین شرطی («اگر این اتفاق افتاد، این کار را انجام بده») تعریف کند و هم‌زمان قیمت، تخفیف و وضعیت موجودی رقبای بازار را به‌صورت زمان‌بندی‌شده رصد نماید.',
    example:
      'مثال‌های واقعی: «اگر موجودی یک سرم به کمتر از ۵ عدد رسید، پیامک هشدار بده و تخفیف آن را متوقف کن»، «اگر رقیب X قیمت رژلب کد ۰۴ را کاهش داد، فوری در تلگرام گزارش بده»، «اگر سبد خرید بالای ۲ میلیون تومان بود و محصول آرایشی داشت، ارسال رایگان را فعال کن».',
    benefits: [
      'مدیریت کاملاً منعطف کمپین‌ها و حاشیه سود توسط مدیر بدون هزینه فنی مجدد',
      'واکنش سریع به تغییر قیمت رقبا در ترب، ایمالز و فروشگاه‌های مشابه',
      'گزارش هفتگی مقایسه قیمت کالاهای کلیدی در ربات تلگرام مدیریت',
    ],
  },
];

export function toPersianDigits(input: string | number): string {
  const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (digit) => persian[Number(digit)]);
}

export function formatPrice(num: number): string {
  return `${toPersianDigits(num.toLocaleString('en-US'))} تومان`;
}

export function formatShortAddonPrice(num: number): string {
  if (num === 0) return 'شامل بسته';
  const sign = num > 0 ? '+' : '−';
  return `${sign}${toPersianDigits(Math.abs(num).toLocaleString('en-US'))} تومان`;
}
