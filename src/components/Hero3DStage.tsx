import React, { useRef, useState } from 'react';
import { ArrowLeft, Layers, ShieldCheck } from 'lucide-react';
import { IMAGES, toPersianDigits } from '../data/proposalData';

interface Hero3DStageProps {
  onExplorePackages: () => void;
  onOpenCompare: () => void;
}

export const Hero3DStage: React.FC<Hero3DStageProps> = ({
  onExplorePackages,
  onOpenCompare,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current || e.pointerType === 'touch') return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden rounded-[26px] border border-[#F3E8DA]/14 bg-[#160D0A] shadow-[0_28px_64px_-18px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(243,232,218,0.18)]"
    >
      {/* Ambient Volumetric Background Glow */}
      <div
        aria-hidden="true"
        className="hero-glow-pulse pointer-events-none absolute left-1/2 top-[30%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(122,34,44,0.62)_0%,rgba(107,31,39,0.22)_45%,transparent_72%)] blur-2xl lg:left-[26%] lg:top-1/2 lg:h-[440px] lg:w-[440px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(176,138,77,0.20)_0%,transparent_70%)] blur-2xl"
      />

      {/* Sweeping Specular Light Sheen */}
      <div
        aria-hidden="true"
        className="hero-sheen pointer-events-none absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-transparent via-[#F3E8DA]/25 to-transparent"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-4 px-5 pb-7 pt-5 sm:px-8 sm:py-9 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10">
        {/* 3D Animated Product Visual — Shown FIRST right below header on Mobile! */}
        <div
          className="relative order-1 mx-auto flex w-full max-w-[300px] items-center justify-center sm:max-w-[340px] lg:order-2 lg:col-span-5 lg:max-w-[380px]"
          style={{ perspective: '1100px' }}
        >
          {/* Animated 3D Orbiting Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="hero-orbit-slow h-[265px] w-[265px] rounded-full border border-[#B08A4D]/40 shadow-[0_0_24px_rgba(176,138,77,0.16)] sm:h-[310px] sm:w-[310px]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="hero-orbit-reverse h-[235px] w-[235px] rounded-full border border-[#F3E8DA]/22 sm:h-[275px] sm:w-[275px]" />
          </div>

          {/* Subtle drifting luminous particles */}
          <span
            aria-hidden="true"
            className="hero-particle pointer-events-none absolute right-6 top-16 h-1.5 w-1.5 rounded-full bg-[#F3E8DA]/80 shadow-[0_0_8px_#F3E8DA]"
            style={{ '--dur': '6.5s', '--delay': '0s' } as React.CSSProperties}
          />
          <span
            aria-hidden="true"
            className="hero-particle pointer-events-none absolute left-8 top-24 h-1 w-1 rounded-full bg-[#B08A4D]/90 shadow-[0_0_8px_#B08A4D]"
            style={{ '--dur': '8s', '--delay': '1.6s' } as React.CSSProperties}
          />
          <span
            aria-hidden="true"
            className="hero-particle pointer-events-none absolute bottom-20 left-12 h-1.5 w-1.5 rounded-full bg-[#D79298]/75 shadow-[0_0_8px_#8A2933]"
            style={{ '--dur': '7.2s', '--delay': '2.8s' } as React.CSSProperties}
          />

          {/* Interactive 3D Tilt Wrapper + Floating Animation */}
          <div
            className="relative w-full transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="hero-float-3d relative aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-[#160D0A]">
              <img
                src={IMAGES.hero3D}
                alt="رندر سه‌بعدی لوکس بطری سرم و رژلب آراسی معلق با روبان شیشه‌ای آلبالویی"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              {/* Seamless vignette blending 3D studio dark backdrop into hero container */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_76%_at_50%_48%,transparent_48%,#160D0A_98%)]"
              />
            </div>

            {/* Grounding Contact Shadow below floating plinth */}
            <div
              aria-hidden="true"
              className="mx-auto -mt-3 h-4 w-3/4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.75)_0%,transparent_72%)] blur-md"
            />
          </div>
        </div>

        {/* Right-Aligned Editorial Copy (RTL) */}
        <div className="order-2 flex flex-col justify-center text-right lg:order-1 lg:col-span-7">
          <p className="hero-rise text-xs font-semibold tracking-wide text-[#B08A4D] sm:text-sm">
            پیشنهاد اختصاصی · Python / Django · بدون وردپرس
          </p>

          <h1 className="hero-rise hero-rise-delay-1 mt-2.5 text-right text-[26px] font-black leading-[1.32] text-[#F7EFE5] sm:text-4xl lg:text-[42px]">
            <span className="block">طراحی وبسایت اختصاصی</span>
            <span className="mt-1.5 block text-right">
              <span
                dir="ltr"
                className="font-display-en inline-block text-[25px] font-semibold tracking-[0.06em] text-[#E5C9C0] sm:text-[34px] lg:text-[38px]"
              >
                Arasi Cosmetics
              </span>
            </span>
          </h1>

          <p className="hero-rise hero-rise-delay-2 mt-3.5 max-w-xl text-[13.5px] leading-7 text-[#D8C7B7] sm:text-[15px] sm:leading-8">
            در این صفحه سه بسته اجرایی را مقایسه کنید، نمونه واقعی ادیت تصاویر هوش مصنوعی را ببینید و با انتخاب امکانات دلخواه، برآورد دقیق پروژه را آنلاین محاسبه و برای تنظیم قرارداد ارسال کنید.
          </p>

          {/* Bold, unmistakable mobile-friendly buttons (min-h-[48px]) */}
          <div className="hero-rise hero-rise-delay-2 mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onExplorePackages}
              className="btn-burgundy flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 text-sm font-extrabold whitespace-nowrap sm:w-auto"
            >
              <span>بررسی و انتخاب بسته‌ها</span>
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCompare}
              className="btn-outline-ivory flex min-h-[48px] w-full items-center justify-center rounded-xl px-6 text-sm font-bold whitespace-nowrap sm:w-auto"
            >
              مقایسه مالی و نقشه راه
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#F3E8DA]/12 pt-4 text-xs text-[#C7B3A1]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#A5B893]" />
              تحویل کامل سورس‌کد پس از تسویه
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-[#B08A4D]" />
              {toPersianDigits(90)} تا {toPersianDigits(130)} میلیون تومان
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
