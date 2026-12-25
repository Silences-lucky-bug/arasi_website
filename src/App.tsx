import React, { useEffect, useMemo, useState } from 'react';
import { Check, Phone, Send } from 'lucide-react';
import {
  DEVELOPER_USERNAME,
  formatPrice,
  formatShortAddonPrice,
  PACKAGE_ORDER,
  PACKAGES,
  PackageKey,
  ROADMAP_ITEMS,
  toPersianDigits,
} from './data/proposalData';
import { Hero3DStage } from './components/Hero3DStage';
import { VisualShowcase } from './components/VisualShowcase';
import { PackageCard } from './components/PackageCard';
import { CompareView } from './components/CompareView';
import { SubmitModal } from './components/SubmitModal';

declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        ready: () => void;
        expand: () => void;
        close?: () => void;
        sendData?: (data: string) => void;
        openTelegramLink?: (url: string) => void;
        platform?: string;
        initData?: string;
        initDataUnsafe?: {
          query_id?: string;
        };
      };
    };
  }
}

type ActiveTab = 'builder' | 'compare';

function getInitialAddonState(pkgKey: PackageKey): Record<string, boolean> {
  const initial: Record<string, boolean> = {};
  PACKAGES[pkgKey].addons.forEach((addon) => {
    initial[addon.id] = Boolean(addon.defaultChecked);
  });
  return initial;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('builder');
  const [selectedPkg, setSelectedPkg] = useState<PackageKey>('standard');
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>(() =>
    getInitialAddonState('standard')
  );
  const [clientName, setClientName] = useState('');
  const [clientNote, setClientNote] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const tg = typeof window !== 'undefined' ? window.Telegram?.WebApp ?? null : null;

  useEffect(() => {
    if (tg) {
      tg.ready();
      tg.expand();
    }
  }, [tg]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleSelectPackage = (pkgKey: PackageKey) => {
    if (pkgKey === selectedPkg) return;
    setSelectedPkg(pkgKey);
    setSelectedAddons(getInitialAddonState(pkgKey));
  };

  const handleComparePackagePick = (pkgKey: PackageKey) => {
    handleSelectPackage(pkgKey);
    setActiveTab('builder');
    showToast(`${PACKAGES[pkgKey].name} انتخاب شد`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAddon = (addonId: string) => {
    const pkg = PACKAGES[selectedPkg];
    const target = pkg.addons.find((a) => a.id === addonId);
    if (!target) return;

    if (target.type === 'radio' && target.group) {
      setSelectedAddons((prev) => {
        const next = { ...prev };
        pkg.addons
          .filter((a) => a.group === target.group)
          .forEach((a) => {
            next[a.id] = a.id === addonId;
          });
        return next;
      });
    } else {
      setSelectedAddons((prev) => ({
        ...prev,
        [addonId]: !prev[addonId],
      }));
    }
  };

  const currentPkg = PACKAGES[selectedPkg];

  const activeAddonItems = useMemo(
    () => currentPkg.addons.filter((addon) => Boolean(selectedAddons[addon.id])),
    [currentPkg, selectedAddons]
  );

  const totalAmount = useMemo(() => {
    return (
      currentPkg.basePrice +
      activeAddonItems.reduce((sum, addon) => sum + addon.price, 0)
    );
  }, [currentPkg, activeAddonItems]);

  const summaryText = useMemo(() => {
    const safeClientName = clientName.trim() || 'تاییدشده از تلگرام';
    const lines: string[] = [
      'پیشنهاد انتخاب‌شده وبسایت Arasi Cosmetics',
      '',
      `کارفرما: ${safeClientName}`,
      `بسته انتخابی: ${currentPkg.name} (پایه: ${formatPrice(currentPkg.basePrice)})`,
    ];

    if (activeAddonItems.length > 0) {
      lines.push('');
      lines.push('تنظیمات و افزودنی‌ها:');
      activeAddonItems.forEach((item) => {
        const priceSuffix =
          item.price === 0 ? 'شامل بسته' : formatShortAddonPrice(item.price);
        lines.push(`• ${item.title} (${priceSuffix})`);
      });
    }

    lines.push('');
    lines.push(`مبلغ نهایی تخمینی: ${formatPrice(totalAmount)}`);

    if (clientNote.trim()) {
      lines.push('');
      lines.push(`توضیحات: ${clientNote.trim()}`);
    }

    lines.push('');
    lines.push('لطفاً نسخه نهایی قرارداد را بر اساس این انتخاب تنظیم بفرمایید.');
    return lines.join('\n');
  }, [activeAddonItems, clientName, clientNote, currentPkg, totalAmount]);

  const cleanUsername = DEVELOPER_USERNAME.trim().replace(/^@+/, '');
  const hasValidUsername =
    Boolean(cleanUsername) && cleanUsername !== 'YOUR_TELEGRAM_USERNAME';

  const handleSubmit = () => {
    const isInsideTelegram = Boolean(
      tg && tg.platform && tg.platform !== 'unknown'
    );

    // 1. Direct delivery to Telegram Bot when launched via a Reply Keyboard button
    // (Telegram leaves initData empty in keyboard button launches.)
    if (isInsideTelegram && tg?.sendData && !tg.initData) {
      try {
        tg.sendData(summaryText);
        showToast('انتخاب شما به ربات ارسال شد');
        return;
      } catch {
        // Fall through to pre-filled direct chat link
      }
    }

    // 2. Pre-filled direct chat link inside Telegram Mini App (no copy/paste needed)
    if (isInsideTelegram && hasValidUsername && tg?.openTelegramLink) {
      try {
        const url = `https://t.me/${encodeURIComponent(cleanUsername)}?text=${encodeURIComponent(summaryText)}`;
        tg.openTelegramLink(url);
        return;
      } catch {
        // Fall through to modal with direct link button
      }
    }

    // 3. Regular browser or fallback: open modal (only auto-copy when no username is configured)
    if (!hasValidUsername && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(summaryText).catch(() => {});
      showToast('خلاصه انتخاب در حافظه کپی شد');
    }
    setModalOpen(true);
  };

  const navigateSection = (tab: ActiveTab, elementId?: string) => {
    setActiveTab(tab);
    if (!elementId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.setTimeout(() => {
      document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="flex min-h-screen flex-col text-[#F7EFE5]">
      {/* Top Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-xl bg-[#F3E8DA] px-5 py-2.5 text-xs font-extrabold text-[#2A140F] shadow-[0_14px_32px_rgba(0,0,0,0.65)] whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      {/* Compact Sticky Dark Luxury Top Bar (56px on mobile) */}
      <header className="sticky top-0 z-40 h-14 border-b border-[#F3E8DA]/12 bg-[#140C09]/92 backdrop-blur-lg">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display-en whitespace-nowrap shrink-0 text-[15px] font-semibold uppercase tracking-[0.14em] text-[#F7EFE5] transition-colors hover:text-[#E5C9C0] sm:text-[19px]"
            dir="ltr"
          >
            Arasi Cosmetics
          </a>

          <nav aria-label="بخش‌های اصلی" className="hidden items-center gap-7 text-sm font-medium text-[#D8C7B7] md:flex">
            <button
              type="button"
              onClick={() => navigateSection('builder', 'visual-showcase-anchor')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7EFE5]"
            >
              تصاویر AI
            </button>
            <button
              type="button"
              onClick={() => navigateSection('builder', 'packages-anchor')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7EFE5]"
            >
              بسته‌ها
            </button>
            <button
              type="button"
              onClick={() => navigateSection('builder', 'addons-anchor')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7EFE5]"
            >
              افزودنی‌ها
            </button>
            <button
              type="button"
              onClick={() => navigateSection('compare')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F7EFE5]"
            >
              مقایسه مالی
            </button>
          </nav>

          <button
            type="button"
            onClick={handleSubmit}
            className="btn-burgundy flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-xs font-extrabold whitespace-nowrap sm:px-4"
          >
            <Send className="h-3.5 w-3.5" />
            <span>ارسال انتخاب</span>
          </button>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-[1200px] flex-1 space-y-8 px-4 pb-12 pt-4 sm:space-y-11 sm:px-6 sm:pt-7">
        {/* Dramatic 3D Animated Luxury Hero directly under header */}
        <Hero3DStage
          onExplorePackages={() => navigateSection('builder', 'packages-anchor')}
          onOpenCompare={() => navigateSection('compare')}
        />

        {/* Crisp Mobile-Friendly Segmented Tabs */}
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="نمای پروپوزال"
            className="surface-track inline-flex w-full max-w-lg rounded-2xl p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'builder'}
              onClick={() => setActiveTab('builder')}
              className={`min-h-[44px] flex-1 whitespace-nowrap rounded-xl px-3 text-xs font-extrabold transition-all duration-200 sm:text-sm ${
                activeTab === 'builder'
                  ? 'btn-ivory-solid'
                  : 'text-[#D8C7B7] hover:text-[#F7EFE5]'
              }`}
            >
              <span className="sm:hidden">انتخاب بسته و قیمت</span>
              <span className="hidden sm:inline">انتخاب بسته و محاسبه قیمت</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'compare'}
              onClick={() => setActiveTab('compare')}
              className={`min-h-[44px] flex-1 whitespace-nowrap rounded-xl px-3 text-xs font-extrabold transition-all duration-200 sm:text-sm ${
                activeTab === 'compare'
                  ? 'btn-ivory-solid'
                  : 'text-[#D8C7B7] hover:text-[#F7EFE5]'
              }`}
            >
              <span className="sm:hidden">مقایسه و نقشه راه</span>
              <span className="hidden sm:inline">مقایسه کامل و تفکیک مالی</span>
            </button>
          </div>
        </div>

        {/* TAB 1: BUILDER */}
        {activeTab === 'builder' && (
          <div className="space-y-11">
            <div id="visual-showcase-anchor" className="scroll-mt-20">
              <VisualShowcase />
            </div>

            {/* Packages Section with Dark / Burgundy / Ivory contrast */}
            <section id="packages-anchor" aria-labelledby="packages-heading" className="scroll-mt-20 space-y-6">
              <div className="space-y-2 text-center">
                <div className="editorial-divider">
                  <h2 id="packages-heading" className="whitespace-nowrap text-lg font-extrabold text-[#F7EFE5] sm:text-xl">
                    ۱. انتخاب پکیج پایه
                  </h2>
                </div>
                <p className="text-xs text-[#C7B3A1]">
                  روی هر بسته بزنید تا افزودنی‌های مرتبط به‌صورت خودکار نمایش داده شوند
                </p>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
                {PACKAGE_ORDER.map((pkgKey) => (
                  <PackageCard
                    key={pkgKey}
                    pkg={PACKAGES[pkgKey]}
                    selected={selectedPkg === pkgKey}
                    onSelect={() => handleSelectPackage(pkgKey)}
                  />
                ))}
              </div>
            </section>

            {/* Configuration + Desktop Sticky Summary */}
            <section id="addons-anchor" className="scroll-mt-20 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-8">
                {/* Add-ons Card */}
                <div className="card-luxury-dark rounded-[24px] p-4 sm:p-6">
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-[#B08A4D]">گام دوم · {currentPkg.name}</p>
                    <h2 className="mt-1 text-lg font-extrabold text-[#F7EFE5] sm:text-xl">
                      ۲. تنظیمات و افزودنی‌های اختیاری
                    </h2>
                  </div>

                  <div className="space-y-2.5">
                    {currentPkg.addons.map((addon) => {
                      const checked = Boolean(selectedAddons[addon.id]);
                      return (
                        <label
                          key={addon.id}
                          className={`flex min-h-[60px] cursor-pointer flex-col gap-2.5 rounded-2xl p-3.5 transition-all duration-200 sm:flex-row sm:items-center sm:justify-between ${
                            checked
                              ? 'bg-[#6B1F27]/42 ring-1 ring-[#F3E8DA]/45'
                              : 'bg-[#140D0B]/70 ring-1 ring-[#F3E8DA]/10 hover:ring-[#F3E8DA]/25'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type={addon.type}
                              name={addon.group ?? addon.id}
                              checked={checked}
                              onChange={() => handleToggleAddon(addon.id)}
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center transition-all ${
                                addon.type === 'radio' ? 'rounded-full' : 'rounded-md'
                              } ${
                                checked
                                  ? 'bg-[#F3E8DA] text-[#2A140F]'
                                  : 'bg-[#2A1913] ring-1 ring-[#F3E8DA]/30'
                              }`}
                            >
                              {checked &&
                                (addon.type === 'radio' ? (
                                  <span className="h-2.5 w-2.5 rounded-full bg-[#6B1F27]" />
                                ) : (
                                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                                ))}
                            </span>

                            <div>
                              <div className="text-[13.5px] font-bold leading-snug text-[#F7EFE5]">
                                {addon.title}
                              </div>
                              <div className="mt-0.5 text-xs text-[#C7B3A1]">
                                {addon.desc}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`self-end whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-extrabold tabular-nums sm:self-center ${
                              addon.isDiscount
                                ? 'bg-[#556149]/35 text-[#C3D4B3]'
                                : addon.price === 0
                                  ? 'bg-[#F3E8DA]/14 text-[#F3E8DA]'
                                  : 'bg-[#F3E8DA] text-[#6B1F27]'
                            }`}
                          >
                            {formatShortAddonPrice(addon.price)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Final Confirmation Form */}
                <div className="card-luxury-dark rounded-[24px] p-4 sm:p-6">
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-[#B08A4D]">گام سوم</p>
                    <h2 className="mt-1 text-lg font-extrabold text-[#F7EFE5] sm:text-xl">
                      ۳. اطلاعات تایید نهایی
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label
                        htmlFor="client-name"
                        className="mb-1.5 block text-xs font-bold text-[#E8DDD2]"
                      >
                        نام کارفرما / نماینده برند Arasi Cosmetics
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="مثلاً: سرکار خانم / جناب آقای ..."
                        className="min-h-[48px] w-full rounded-xl border border-[#F3E8DA]/18 bg-[#120B09] px-4 py-3 text-sm text-[#F7EFE5] outline-none transition-all placeholder:text-[#8F7A68] focus:border-[#F3E8DA]/60 focus:ring-2 focus:ring-[#6B1F27]/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="client-note"
                        className="mb-1.5 block text-xs font-bold text-[#E8DDD2]"
                      >
                        توضیحات یا درخواست خاص (اختیاری)
                      </label>
                      <textarea
                        id="client-note"
                        rows={3}
                        value={clientNote}
                        onChange={(e) => setClientNote(e.target.value)}
                        placeholder="مثلاً: زمان مناسب برای جلسه هماهنگی، اولویت راه‌اندازی و..."
                        className="w-full resize-none rounded-xl border border-[#F3E8DA]/18 bg-[#120B09] px-4 py-3 text-sm text-[#F7EFE5] outline-none transition-all placeholder:text-[#8F7A68] focus:border-[#F3E8DA]/60 focus:ring-2 focus:ring-[#6B1F27]/45"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop Sticky Summary */}
              <aside className="lg:sticky lg:top-20 lg:col-span-4">
                <div className="card-luxury-burgundy rounded-[24px] p-6">
                  <p className="text-xs font-semibold text-[#E8DDD2]/85">خلاصه انتخاب شما</p>
                  <h3 className="mt-1 text-xl font-black text-[#F7EFE5]">
                    {currentPkg.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#E8DDD2]/78">{currentPkg.subtitle}</p>

                  <div className="mt-5 space-y-3 border-y border-[#F3E8DA]/20 py-4 text-sm">
                    <div className="flex items-center justify-between gap-2 text-[#F7EFE5]">
                      <span>مبلغ پایه بسته</span>
                      <span className="font-bold tabular-nums">
                        {formatPrice(currentPkg.basePrice)}
                      </span>
                    </div>

                    {activeAddonItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-3 text-xs text-[#E8DDD2]"
                      >
                        <span className="leading-relaxed">{item.title}</span>
                        <span className="shrink-0 whitespace-nowrap font-bold tabular-nums">
                          {item.price === 0 ? 'شامل' : formatShortAddonPrice(item.price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[#E8DDD2]">مبلغ نهایی:</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-black tabular-nums text-[#F7EFE5]">
                        {toPersianDigits(totalAmount.toLocaleString('en-US'))}
                      </span>
                      <span className="text-xs text-[#E8DDD2]">تومان</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="btn-ivory-solid mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-extrabold whitespace-nowrap"
                  >
                    <Send className="h-4 w-4 text-[#6B1F27]" />
                    <span>ارسال انتخاب در تلگرام</span>
                  </button>
                </div>
              </aside>
            </section>
          </div>
        )}

        {/* TAB 2: COMPARE, FINANCIAL & ROADMAP */}
        {activeTab === 'compare' && (
          <div className="space-y-11">
            <CompareView
              selectedPkg={selectedPkg}
              onSelectPkg={handleComparePackagePick}
            />

            {/* Detailed Future Roadmap */}
            <section aria-labelledby="roadmap-title" className="space-y-5">
              <div className="space-y-2 text-center">
                <div className="editorial-divider">
                  <h2 id="roadmap-title" className="whitespace-nowrap text-lg font-extrabold text-[#F7EFE5] sm:text-xl">
                    نقشه راه فازهای آینده
                  </h2>
                </div>
                <p className="mx-auto max-w-2xl text-xs leading-relaxed text-[#C7B3A1] sm:text-[13px]">
                  به لطف معماری اختصاصی Python / Django، این قابلیت‌ها بدون بازنویسی سیستم در فازهای بعدی به وبسایت اضافه می‌شوند.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {ROADMAP_ITEMS.map((item, idx) => {
                  const isWide = idx === ROADMAP_ITEMS.length - 1;
                  return (
                    <article
                      key={item.title}
                      className={`card-lift flex flex-col justify-between rounded-[22px] p-5 sm:p-6 ${
                        isWide
                          ? 'card-luxury-burgundy md:col-span-2'
                          : 'card-luxury-dark'
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold tabular-nums text-[#B08A4D]">
                          فاز توسعه {toPersianDigits(`0${idx + 1}`)}
                        </span>
                        <h3 className="mt-1.5 text-base font-extrabold text-[#F7EFE5] sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[13px] leading-7 text-[#E3D3C3]">
                          {item.summary}
                        </p>

                        <div className="mt-4 rounded-xl bg-[#140D0B]/70 p-3.5 text-xs leading-7 text-[#F3E8DA] ring-1 ring-[#F3E8DA]/14">
                          {item.example}
                        </div>
                      </div>

                      <ul
                        className={`mt-4 space-y-2 border-t border-[#F3E8DA]/14 pt-4 ${
                          isWide ? 'md:grid md:grid-cols-3 md:gap-4 md:space-y-0' : ''
                        }`}
                      >
                        {item.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#F7EFE5]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#556149]/40 text-[#C3D4B3]"
                            >
                              <Check className="h-2.5 w-2.5 stroke-[3]" />
                            </span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Dark Walnut & Burgundy Footer */}
      <footer className="mt-auto border-t border-[#F3E8DA]/12 bg-[#160D0A] pb-24 text-[#F3E8DA] lg:pb-0">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 py-7 text-center text-xs sm:px-6 md:flex-row md:text-right">
          <div className="space-y-1">
            <p className="font-display-en text-sm font-semibold uppercase tracking-[0.14em] text-[#F7EFE5]" dir="ltr">
              Arasi Cosmetics
            </p>
            <p className="text-[11.5px] text-[#C7B3A1]">
              © ۱۴۰۵ Arasi Cosmetics · تمامی حقوق این پروپوزال محفوظ است.
            </p>
          </div>

          <p className="text-[12.5px] font-medium text-[#F3E8DA]">
            طراحی شده در تاریخ ۴ دی‌ماه ۱۴۰۵ توسط نگار نگهداری‌پور
          </p>

          <a
            href="tel:09370280081"
            className="btn-outline-ivory flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs font-bold whitespace-nowrap"
          >
            <Phone className="h-4 w-4 text-[#B08A4D]" />
            <span dir="ltr" className="tabular-nums tracking-wider">
              09370280081
            </span>
          </a>
        </div>
      </footer>

      {/* Compact Mobile Bottom Sticky Bar (64px height — combined with 56px header stays under 15%) */}
      <div className="fixed inset-x-0 bottom-0 z-40 h-16 border-t border-[#F3E8DA]/18 bg-[#180E0B]/95 px-4 backdrop-blur-xl shadow-[0_-12px_32px_rgba(0,0,0,0.68)] lg:hidden">
        <div className="mx-auto flex h-full max-w-xl items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10.5px] text-[#C7B3A1]">مبلغ نهایی انتخابی:</div>
            <div className="truncate text-[15px] font-black tabular-nums text-[#F7EFE5]">
              {formatPrice(totalAmount)}
            </div>
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="btn-ivory-solid flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl px-4 text-xs font-extrabold whitespace-nowrap"
          >
            <Send className="h-3.5 w-3.5 text-[#6B1F27]" />
            <span>ارسال در تلگرام</span>
          </button>
        </div>
      </div>

      <SubmitModal
        open={modalOpen}
        summary={summaryText}
        onClose={() => setModalOpen(false)}
        onCopySuccess={() => showToast('متن سفارش با موفقیت کپی شد')}
      />
    </div>
  );
}
