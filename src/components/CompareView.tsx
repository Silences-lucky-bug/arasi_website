import React from 'react';
import {
  COMPARISON_ROWS,
  FINANCIAL_ROWS,
  PackageKey,
  toPersianDigits,
} from '../data/proposalData';

interface CompareViewProps {
  selectedPkg: PackageKey;
  onSelectPkg: (pkg: PackageKey) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({ selectedPkg, onSelectPkg }) => {
  const maxFinancial = 34;

  const totals = FINANCIAL_ROWS.reduce(
    (acc, row) => ({
      economic: acc.economic + row.economic,
      standard: acc.standard + row.standard,
      complete: acc.complete + row.complete,
    }),
    { economic: 0, standard: 0, complete: 0 }
  );

  const tierMeta: Array<{ key: PackageKey; label: string; short: string; total: number }> = [
    { key: 'economic', label: 'اقتصادی', short: 'اقتصادی', total: totals.economic },
    { key: 'standard', label: 'استاندارد', short: 'استاندارد', total: totals.standard },
    { key: 'complete', label: 'کامل VIP', short: 'کامل VIP', total: totals.complete },
  ];

  return (
    <div className="space-y-11">
      {/* Feature Comparison */}
      <section aria-labelledby="compare-features-title" className="space-y-4">
        <div className="space-y-1.5 text-center md:text-right">
          <p className="text-xs font-semibold text-[#B08A4D]">بررسی دقیق امکانات</p>
          <h2
            id="compare-features-title"
            className="text-xl font-extrabold text-[#F7EFE5] sm:text-2xl"
          >
            مقایسه کامل سه بسته
          </h2>
          <p className="text-xs text-[#C7B3A1]">
            برای تغییر سریع بسته فعال، روی نام هر بسته بزنید
          </p>
        </div>

        {/* Mobile Native Quick Tier Selector */}
        <div className="grid grid-cols-3 gap-2 md:hidden">
          {tierMeta.map((tier) => {
            const active = selectedPkg === tier.key;
            return (
              <button
                key={tier.key}
                type="button"
                onClick={() => onSelectPkg(tier.key)}
                className={`flex min-h-[54px] flex-col items-center justify-center rounded-xl px-1.5 py-2 text-center transition-all ${
                  active
                    ? 'btn-burgundy'
                    : 'bg-[#211511] text-[#E8DDD2] ring-1 ring-[#F3E8DA]/16'
                }`}
              >
                <span className="text-[11.5px] font-extrabold">{tier.short}</span>
                <span className="mt-0.5 text-[10px] tabular-nums opacity-90">
                  {toPersianDigits(tier.total)} میلیون تومان
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Native Zero-Overflow Comparison Cards */}
        <div className="space-y-3 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <article
              key={row.feature}
              className="card-luxury-dark overflow-hidden rounded-[18px] p-4"
            >
              <h3 className="mb-3 text-[13px] font-extrabold text-[#F7EFE5]">
                {row.feature}
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {(['economic', 'standard', 'complete'] as const).map((tierKey) => {
                  const active = selectedPkg === tierKey;
                  const title =
                    tierKey === 'economic'
                      ? 'اقتصادی'
                      : tierKey === 'standard'
                        ? 'استاندارد'
                        : 'کامل VIP';
                  return (
                    <div
                      key={tierKey}
                      className={`rounded-xl px-2 py-2.5 text-center ${
                        active
                          ? 'bg-[#6B1F27]/60 ring-1 ring-[#F3E8DA]/45'
                          : 'bg-[#140D0B]/75 ring-1 ring-[#F3E8DA]/10'
                      }`}
                    >
                      <div className="text-[10px] font-medium text-[#B08A4D]">{title}</div>
                      <div className="mt-1 text-[11px] font-bold leading-snug text-[#F7EFE5]">
                        {row[tierKey]}
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        {/* Desktop Rich Table */}
        <div className="card-luxury-dark hidden overflow-hidden rounded-[24px] md:block">
          <div className="luxury-scroll overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[#180E0B] text-[#F7EFE5]">
                  <th className="min-w-[210px] px-5 py-4 text-right font-bold">
                    قابلیت / خدمت
                  </th>
                  {tierMeta.map((tier) => (
                    <th key={tier.key} className="px-4 py-4 text-center">
                      <button
                        type="button"
                        onClick={() => onSelectPkg(tier.key)}
                        className={`whitespace-nowrap rounded-lg px-3.5 py-2 transition-colors ${
                          selectedPkg === tier.key
                            ? 'bg-[#F3E8DA] text-[#2A140F]'
                            : 'text-[#F7EFE5] hover:bg-[#F3E8DA]/12'
                        }`}
                      >
                        <span className="font-bold">{tier.label} </span>
                        <span className="tabular-nums font-bold">
                          ({toPersianDigits(tier.total)}{' '}
                        </span>
                        <span className="text-[10.5px] font-normal opacity-85">
                          میلیون تومان
                        </span>
                        <span className="font-bold">)</span>
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.feature}
                    className={`border-t border-[#F3E8DA]/10 ${
                      idx % 2 === 0 ? 'bg-[#211511]/65' : 'bg-[#1B110E]/65'
                    }`}
                  >
                    <td className="px-5 py-3.5 text-right font-semibold text-[#F7EFE5]">
                      {row.feature}
                    </td>
                    {(['economic', 'standard', 'complete'] as const).map((tierKey) => (
                      <td
                        key={tierKey}
                        className={`px-4 py-3.5 text-center ${
                          selectedPkg === tierKey
                            ? 'bg-[#6B1F27]/35 font-bold text-[#FCF7F0]'
                            : 'text-[#D8C7B7]'
                        }`}
                      >
                        {row[tierKey]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Financial Breakdown */}
      <section aria-labelledby="financial-breakdown-title" className="space-y-4">
        <div className="space-y-1.5 text-center md:text-right">
          <p className="text-xs font-semibold text-[#B08A4D]">شفافیت کامل هزینه‌ها</p>
          <h2
            id="financial-breakdown-title"
            className="text-xl font-extrabold text-[#F7EFE5] sm:text-2xl"
          >
            تفکیک مالی پروژه
          </h2>
        </div>

        {/* Mobile Zero-Overflow Financial Cards */}
        <div className="space-y-3 md:hidden">
          {FINANCIAL_ROWS.map((row) => (
            <article key={row.label} className="card-luxury-dark rounded-[18px] p-4">
              <h3 className="mb-3 text-[13px] font-extrabold text-[#F7EFE5]">
                {row.label}
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {tierMeta.map((tier) => {
                  const val = row[tier.key];
                  const pct = Math.max(12, Math.round((val / maxFinancial) * 100));
                  return (
                    <div
                      key={tier.key}
                      className={`rounded-xl px-2 py-2 text-center ${
                        selectedPkg === tier.key
                          ? 'bg-[#6B1F27]/55 ring-1 ring-[#F3E8DA]/40'
                          : 'bg-[#140D0B]/75 ring-1 ring-[#F3E8DA]/10'
                      }`}
                    >
                      <div className="text-[10px] text-[#C7B3A1]">{tier.short}</div>
                      <div className="mt-0.5 text-sm font-black tabular-nums text-[#F7EFE5]">
                        {toPersianDigits(val)}
                      </div>
                      <div className="text-[9.5px] text-[#AC9785]">میلیون تومان</div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F3E8DA]/12">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${pct}%`,
                            background:
                              tier.key === 'standard'
                                ? '#A53541'
                                : tier.key === 'complete'
                                  ? '#8EA37B'
                                  : '#B08A4D',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}

          {/* Mobile Totals Summary Card */}
          <div className="card-luxury-burgundy rounded-[20px] p-4">
            <p className="mb-3 text-center text-xs font-bold text-[#F3E8DA]">
              جمع کل سرمایه‌گذاری پروژه
            </p>
            <div className="grid grid-cols-3 gap-2">
              {tierMeta.map((tier) => (
                <div
                  key={tier.key}
                  className={`rounded-xl px-2 py-3 text-center ${
                    selectedPkg === tier.key
                      ? 'bg-[#F3E8DA] text-[#2A140F]'
                      : 'bg-[#140D0B]/55 text-[#F7EFE5] ring-1 ring-[#F3E8DA]/20'
                  }`}
                >
                  <div className="text-[10px] font-bold opacity-85">{tier.short}</div>
                  <div className="mt-1 text-lg font-black tabular-nums">
                    {toPersianDigits(tier.total)}
                  </div>
                  <div className="text-[9.5px] opacity-85">میلیون تومان</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Financial Table */}
        <div className="card-luxury-dark hidden overflow-hidden rounded-[24px] md:block">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-[#F3E8DA]/14 bg-[#180E0B] text-[#F7EFE5]">
                <th className="min-w-[240px] px-5 py-4 text-right font-bold">
                  شرح بخش فنی و اجرایی
                </th>
                <th className="px-4 py-4 text-center font-bold text-[#D8C7B7]">اقتصادی</th>
                <th className="px-4 py-4 text-center font-bold text-[#F3E8DA]">استاندارد</th>
                <th className="px-4 py-4 text-center font-bold text-[#A5B893]">کامل VIP</th>
              </tr>
            </thead>
            <tbody>
              {FINANCIAL_ROWS.map((row, idx) => (
                <tr
                  key={row.label}
                  className={`border-t border-[#F3E8DA]/8 ${
                    idx % 2 === 0 ? 'bg-[#211511]/65' : 'bg-[#1B110E]/65'
                  }`}
                >
                  <td className="px-5 py-3.5 text-right font-semibold text-[#F7EFE5]">
                    {row.label}
                  </td>
                  {(['economic', 'standard', 'complete'] as const).map((tier) => {
                    const val = row[tier];
                    const pct = Math.max(10, Math.round((val / maxFinancial) * 100));
                    return (
                      <td key={tier} className="px-4 py-3.5">
                        <div className="mx-auto flex max-w-[144px] flex-col items-center gap-1.5">
                          <div className="flex items-baseline gap-1 whitespace-nowrap">
                            <span className="font-bold tabular-nums text-[#F7EFE5]">
                              {toPersianDigits(val)}
                            </span>
                            <span className="text-[10.5px] font-normal text-[#C7B3A1]">
                              میلیون تومان
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F3E8DA]/12">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${pct}%`,
                                background:
                                  tier === 'standard'
                                    ? 'linear-gradient(90deg, #6B1F27, #A53541)'
                                    : tier === 'complete'
                                      ? 'linear-gradient(90deg, #556149, #8EA37B)'
                                      : 'linear-gradient(90deg, #6B4A32, #B08A4D)',
                              }}
                            />
                          </div>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="bg-gradient-to-l from-[#3B2419] via-[#5E1B22] to-[#3B2419] text-[#F7EFE5]">
                <td className="px-5 py-4 text-right text-sm font-extrabold">
                  جمع کل پروژه
                </td>
                <td className="px-4 py-4 text-center whitespace-nowrap">
                  <span className="text-base font-black tabular-nums">
                    {toPersianDigits(totals.economic)}
                  </span>{' '}
                  <span className="text-[11px] font-normal text-[#E8DDD2]">میلیون تومان</span>
                </td>
                <td className="px-4 py-4 text-center whitespace-nowrap">
                  <span className="text-base font-black tabular-nums text-[#F3E8DA]">
                    {toPersianDigits(totals.standard)}
                  </span>{' '}
                  <span className="text-[11px] font-normal text-[#E8DDD2]">میلیون تومان</span>
                </td>
                <td className="px-4 py-4 text-center whitespace-nowrap">
                  <span className="text-base font-black tabular-nums text-[#A5B893]">
                    {toPersianDigits(totals.complete)}
                  </span>{' '}
                  <span className="text-[11px] font-normal text-[#E8DDD2]">میلیون تومان</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
