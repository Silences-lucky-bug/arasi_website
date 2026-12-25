import React, { useState } from 'react';
import { Check, Copy, Send, X } from 'lucide-react';
import { DEVELOPER_USERNAME } from '../data/proposalData';

interface SubmitModalProps {
  open: boolean;
  summary: string;
  onClose: () => void;
  onCopySuccess: () => void;
}

export const SubmitModal: React.FC<SubmitModalProps> = ({
  open,
  summary,
  onClose,
  onCopySuccess,
}) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const cleanUsername = DEVELOPER_USERNAME.trim().replace(/^@+/, '');
  const hasValidUsername =
    Boolean(cleanUsername) && cleanUsername !== 'YOUR_TELEGRAM_USERNAME';

  const telegramHref = hasValidUsername
    ? `https://t.me/${encodeURIComponent(cleanUsername)}?text=${encodeURIComponent(summary)}`
    : undefined;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      onCopySuccess();
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onCopySuccess();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/82 p-3 backdrop-blur-md sm:items-center sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card-luxury-dark relative w-full max-w-lg overflow-hidden rounded-[26px] p-5 sm:p-6"
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#F3E8DA]/25 sm:hidden" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#B08A4D]">تایید نهایی سفارش</p>
            <h3 id="submit-modal-title" className="mt-1 text-lg font-extrabold text-[#F7EFE5] sm:text-xl">
              خلاصه انتخاب آماده ارسال است
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3E8DA]/12 text-[#F7EFE5] ring-1 ring-[#F3E8DA]/25"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 rounded-[18px] bg-[#120B09] p-4 ring-1 ring-[#F3E8DA]/14">
          <pre className="luxury-scroll max-h-56 overflow-y-auto whitespace-pre-wrap font-[Vazirmatn] text-[13px] leading-7 text-[#F3E8DA]">
            {summary}
          </pre>
        </div>

        {!hasValidUsername && (
          <p className="mt-3 text-xs leading-relaxed text-[#D8C7B7]">
            متن سفارش کپی شد. می‌توانید آن را مستقیماً در تلگرام برای مجری پروژه ارسال کنید.
          </p>
        )}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          {telegramHref ? (
            <>
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-burgundy flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-extrabold whitespace-nowrap"
              >
                <Send className="h-4 w-4" />
                <span>باز کردن چت در تلگرام</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-outline-ivory flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold whitespace-nowrap"
              >
                {copied ? <Check className="h-4 w-4 text-[#A5B893]" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'کپی شد' : 'کپی متن سفارش'}</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-ivory-solid flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-extrabold whitespace-nowrap"
              >
                {copied ? <Check className="h-4 w-4 text-[#556149]" /> : <Copy className="h-4 w-4 text-[#6B1F27]" />}
                <span>{copied ? 'کپی شد' : 'کپی متن سفارش'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-burgundy flex min-h-[48px] flex-1 items-center justify-center rounded-xl px-5 text-sm font-bold whitespace-nowrap"
              >
                بازگشت به پروپوزال
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
