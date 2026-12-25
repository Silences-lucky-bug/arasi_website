import React, { useState } from 'react';
import { Check, Expand, Sparkles, X } from 'lucide-react';
import { IMAGES, LIPSTICK_SWATCHES } from '../data/proposalData';

interface LightboxItem {
  src: string;
  title: string;
  subtitle: string;
  level: string;
}

export const VisualShowcase: React.FC = () => {
  const [activeSwatchId, setActiveSwatchId] = useState<string>(LIPSTICK_SWATCHES[0].id);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  const activeSwatch =
    LIPSTICK_SWATCHES.find((s) => s.id === activeSwatchId) ?? LIPSTICK_SWATCHES[0];

  return (
    <section aria-labelledby="visual-showcase-heading" className="space-y-6">
      <div className="space-y-2 text-center">
        <div className="editorial-divider">
          <h2
            id="visual-showcase-heading"
            className="whitespace-nowrap text-lg font-extrabold text-[#F7EFE5] sm:text-xl"
          >
            نمونه سبک تصاویر AI
          </h2>
        </div>
        <p className="mx-auto max-w-xl text-xs leading-relaxed text-[#C7B3A1] sm:text-[13px]">
          کیفیت خروجی ادیت استودیویی و تبلیغاتی برای کاتالوگ وبسایت؛ روی هر تصویر بزنید تا بزرگ‌تر دیده شود.
        </p>
      </div>

      {/* Contrasting Light Studio Card + Dark Editorial Campaign Card */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Level 1: High-Contrast Crisp Alabaster Studio Card */}
        <article className="card-luxury-ivory card-lift group flex flex-col overflow-hidden rounded-[22px]">
          <button
            type="button"
            onClick={() =>
              setLightbox({
                src: IMAGES.studioSerum,
                level: 'سطح ۱ · ادیت استودیویی',
                title: 'عکاسی تمیز محصول برای صفحه فروشگاه',
                subtitle: 'حذف پس‌زمینه مزاحم، حفظ دقیق لیبل و نورپردازی کریستالی روی زمینه روشن و یکدست.',
              })
            }
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F3EF] text-right focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6B1F27]"
          >
            <img
              src={IMAGES.studioSerum}
              alt="نمونه ادیت استودیویی سطح ۱ برای سرم شیشه‌ای آلبالویی روی زمینه روشن"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#24140D]/65 via-[#24140D]/20 to-transparent" />
            <span className="absolute right-3.5 bottom-3 text-xs font-bold text-[#F7EFE5]">
              سطح ۱ · استودیویی
            </span>
            <span
              aria-hidden="true"
              className="absolute left-3.5 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#24140D]/72 text-[#F7EFE5] backdrop-blur-sm"
            >
              <Expand className="h-4 w-4" />
            </span>
          </button>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h3 className="text-base font-extrabold text-[#2D1811]">ادیت استودیویی تمیز</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C3D28]">
                حذف پس‌زمینه، حفظ دقیق لیبل و نورپردازی یکدست برای نمایش حرفه‌ای تمام محصولات در کاتالوگ سایت.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-[#3B2419]/12 pt-3 text-xs font-semibold text-[#6B1F27]">
              <span>مناسب کاتالوگ اصلی</span>
              <span aria-hidden="true">·</span>
              <span>اقتصادی تا VIP</span>
            </div>
          </div>
        </article>

        {/* Level 2: Moody Dark Walnut & Burgundy Campaign Card */}
        <article className="card-luxury-burgundy card-lift group flex flex-col overflow-hidden rounded-[22px]">
          <button
            type="button"
            onClick={() =>
              setLightbox({
                src: IMAGES.campaignScene,
                level: 'سطح ۲ · صحنه‌سازی تبلیغاتی AI',
                title: 'تصویر کمپین لوکس با سنگ مرمر و نورپردازی سینمایی',
                subtitle: 'ترکیب چوب گردویی، سنگ مرمر رگه‌دار و پارچه مخمل آلبالویی برای بنرهای اصلی و اینستاگرام.',
              })
            }
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#160D0A] text-right focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F3E8DA]"
          >
            <img
              src={IMAGES.campaignScene}
              alt="نمونه تصویر تبلیغاتی سطح ۲ با سرم و کرم و رژلب روی چوب گردویی و مخمل آلبالویی"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1D0C0E]/92 via-[#1D0C0E]/32 to-transparent" />
            <span className="absolute right-3.5 bottom-3 flex items-center gap-1.5 text-xs font-bold text-[#F7EFE5]">
              <Sparkles className="h-3.5 w-3.5 text-[#B08A4D]" />
              سطح ۲ · صحنه‌سازی تبلیغاتی AI
            </span>
            <span
              aria-hidden="true"
              className="absolute left-3.5 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#1D0C0E]/75 text-[#F7EFE5] ring-1 ring-[#F3E8DA]/30 backdrop-blur-sm"
            >
              <Expand className="h-4 w-4" />
            </span>
          </button>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h3 className="text-base font-extrabold text-[#F7EFE5]">تصویر تبلیغاتی و ادیتوریال</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#E3D3C3]">
                صحنه‌سازی سه‌بعدی روی سنگ مرمر و چوب گردویی تیره با نورپردازی دراماتیک و بافت مخمل لوکس.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-[#F3E8DA]/18 pt-3 text-xs font-semibold text-[#F3E8DA]/90">
              <span>مناسب بنر و اسلایدر</span>
              <span aria-hidden="true">·</span>
              <span>ایده‌آل اینستاگرام</span>
            </div>
          </div>
        </article>
      </div>

      {/* Interactive Dark-Slate Macro Swatch Showcase */}
      <div className="card-luxury-dark overflow-hidden rounded-[24px] p-4 sm:p-6">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Brand-new Dark Slate Swatch Texture */}
          <div className="relative overflow-hidden rounded-[18px] bg-[#140D0B] ring-1 ring-[#F3E8DA]/12 lg:col-span-5">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={IMAGES.swatchMacro}
                alt="نمای نزدیک بافت کرمی سه رنگ رژلب آلبالویی، موکا رز و نود گرم روی سنگ تیره"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-0 opacity-20 mix-blend-screen transition-colors duration-300"
              style={{
                background: `radial-gradient(circle at 35% 50%, ${activeSwatch.hex}, transparent 65%)`,
              }}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#120B09]/92 via-[#120B09]/35 to-transparent px-4 py-3 text-[#F7EFE5]">
              <span className="text-xs font-semibold">بافت واقعی رنگ‌دانه‌ها</span>
              <span className="text-xs text-[#D8C7B7]">{activeSwatch.finish}</span>
            </div>
          </div>

          {/* Interactive Swatch Buttons (Minimum 44px mobile touch target!) */}
          <div className="space-y-4 lg:col-span-4">
            <div>
              <p className="text-xs font-semibold text-[#B08A4D]">
                پیش‌نمایش انتخاب رنگ در سایت
              </p>
              <h3 className="mt-1 text-lg font-extrabold text-[#F7EFE5]">
                رژلب مخملی آراسی · کد {activeSwatch.code}
              </h3>
              <p className="mt-1 text-sm text-[#D8C7B7]">
                {activeSwatch.name} — <span className="text-[#AC9785]">{activeSwatch.note}</span>
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#A5B893]">
                {activeSwatch.stock}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-2.5" role="radiogroup" aria-label="انتخاب رنگ رژلب">
              {LIPSTICK_SWATCHES.map((swatch) => {
                const isActive = swatch.id === activeSwatchId;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => setActiveSwatchId(swatch.id)}
                    className={`flex min-h-[46px] flex-col items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-center transition-all duration-200 sm:flex-row sm:gap-2 sm:px-3.5 ${
                      isActive
                        ? 'bg-[#F3E8DA] text-[#2A140F] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.65)]'
                        : 'bg-[#19100D] text-[#E8DDD2] ring-1 ring-[#F3E8DA]/16 hover:ring-[#F3E8DA]/35'
                    }`}
                  >
                    <span
                      className="h-5 w-5 shrink-0 rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),inset_0_-2px_4px_rgba(0,0,0,0.4)] ring-1 ring-white/50"
                      style={{
                        background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.38), ${swatch.hex} 46%, ${swatch.edge} 100%)`,
                      }}
                    />
                    <span className="whitespace-nowrap text-[11px] font-bold sm:text-xs">
                      {swatch.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Storefront Features */}
          <div className="border-t border-[#F3E8DA]/12 pt-4 lg:col-span-3 lg:border-r lg:border-t-0 lg:pr-6 lg:pt-0">
            <p className="text-xs font-bold text-[#F7EFE5]">امکانات صفحه محصول</p>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#D8C7B7]">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#556149]/35 text-[#A5B893]">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>تغییر لحظه‌ای عکس، قیمت و موجودی با انتخاب هر شید</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#556149]/35 text-[#A5B893]">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>فیلتر دقیق بر اساس تناژ، بافت و نوع پوست</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#556149]/35 text-[#A5B893]">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>نمایش شفاف کد رنگ داخل سبد خرید</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/86 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card-luxury-dark relative w-full max-w-2xl overflow-hidden rounded-[24px]"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="بستن پیش‌نمایش"
              className="absolute left-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#160D0A]/85 text-[#F7EFE5] ring-1 ring-[#F3E8DA]/30"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#120B09]">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold text-[#B08A4D]">{lightbox.level}</p>
              <h3 className="mt-1 text-lg font-bold text-[#F7EFE5]">{lightbox.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D8C7B7]">{lightbox.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
