import React from 'react';
import { Check } from 'lucide-react';
import { PackageItem, toPersianDigits } from '../data/proposalData';

interface PackageCardProps {
  pkg: PackageItem;
  selected: boolean;
  onSelect: () => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg, selected, onSelect }) => {
  const isIvory = pkg.theme === 'ivory';
  const isBurgundy = pkg.theme === 'burgundy';

  const cardClass = isIvory
    ? 'card-luxury-ivory'
    : isBurgundy
      ? selected
        ? 'card-luxury-burgundy-selected'
        : 'card-luxury-burgundy'
      : selected
        ? 'card-luxury-dark-selected'
        : 'card-luxury-dark';

  const headingColor = isIvory ? 'text-[#2D1811]' : 'text-[#F7EFE5]';
  const subColor = isIvory ? 'text-[#5C3D28]' : 'text-[#D8C7B7]';
  const labelColor = isIvory ? 'text-[#6B1F27]' : 'text-[#B08A4D]';
  const priceColor = isIvory ? 'text-[#6B1F27]' : 'text-[#F7EFE5]';
  const featureColor = isIvory ? 'text-[#3B2419]' : 'text-[#EFE4D8]';
  const dividerClass = isIvory ? 'border-[#3B2419]/14' : 'border-[#F3E8DA]/16';

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`card-lift relative flex h-full w-full flex-col rounded-[24px] p-5 text-right sm:p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3E8DA] ${cardClass} ${
        isIvory && selected ? 'ring-2 ring-[#6B1F27]' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`font-display-en text-xs font-semibold uppercase tracking-[0.12em] ${labelColor}`} dir="ltr">
            {pkg.englishLabel}
          </p>
          <h3 className={`mt-1 text-xl font-black ${headingColor}`}>{pkg.name}</h3>
        </div>

        {/* Sculpted Selection Indicator */}
        <span
          aria-hidden="true"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
            selected
              ? isIvory
                ? 'bg-[#6B1F27] text-[#F7EFE5] shadow-[0_4px_12px_rgba(107,31,39,0.45)]'
                : 'bg-[#F3E8DA] text-[#2A140F] shadow-[0_4px_12px_rgba(0,0,0,0.45)]'
              : isIvory
                ? 'bg-[#3B2419]/10 ring-1 ring-[#3B2419]/25'
                : 'bg-[#120B09]/65 ring-1 ring-[#F3E8DA]/28'
          }`}
        >
          {selected && <Check className="h-4 w-4 stroke-[3]" />}
        </span>
      </div>

      <p className={`mt-2 text-[13px] leading-relaxed ${subColor}`}>{pkg.subtitle}</p>

      <div className={`mt-5 flex items-baseline justify-between border-y py-4 ${dividerClass}`}>
        <div className="flex items-baseline gap-1.5">
          <span className={`text-2xl font-black tabular-nums ${priceColor}`}>
            {toPersianDigits(pkg.basePrice.toLocaleString('en-US'))}
          </span>
          <span className={`text-xs font-medium ${subColor}`}>تومان</span>
        </div>
        {pkg.highlightLabel ? (
          <span className="text-xs font-bold text-[#F3E8DA]">{pkg.highlightLabel}</span>
        ) : (
          <span className={`text-xs font-semibold ${isIvory ? 'text-[#556149]' : 'text-[#A5B893]'}`}>
            {pkg.supportLabel}
          </span>
        )}
      </div>

      <div className={`mt-4 flex items-center gap-2 text-xs font-bold ${isIvory ? 'text-[#6B1F27]' : 'text-[#E8DDD2]'}`}>
        <span>{pkg.aiEditCount}</span>
        <span aria-hidden="true">·</span>
        <span>{pkg.supportLabel}</span>
      </div>

      <ul className="mt-4 flex-1 space-y-2.5">
        {pkg.features.map((feature, index) => (
          <li key={index} className={`flex items-start gap-2.5 text-[13px] leading-relaxed ${featureColor}`}>
            <span
              aria-hidden="true"
              className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                isIvory
                  ? 'bg-[#6B1F27]/12 text-[#6B1F27]'
                  : 'bg-[#F3E8DA]/16 text-[#F3E8DA]'
              }`}
            >
              <Check className="h-2.5 w-2.5 stroke-[3]" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Crystal-clear unmistakable CTA button (>=46px touch target!) */}
      <div className="mt-6 pt-1">
        <div
          className={`flex min-h-[46px] w-full items-center justify-center rounded-xl text-sm font-extrabold transition-all duration-200 ${
            selected
              ? isIvory
                ? 'btn-burgundy'
                : 'btn-ivory-solid'
              : isIvory
                ? 'bg-[#3B2419] text-[#F7EFE5]'
                : 'btn-outline-ivory'
          }`}
        >
          {selected ? 'بسته انتخاب‌شده فعلی' : `انتخاب ${pkg.name}`}
        </div>
      </div>
    </button>
  );
};
