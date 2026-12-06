/* eslint-disable react-refresh/only-export-components */
import Icon from "../components/Icon";
import { cn } from "../lib/utils";
import { useEscape, useLockBody } from "../lib/hooks";
import { STATUS_TONES } from "./constants";

export const inputCls =
  "w-full rounded-xl border border-[#e2d6c6] bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-plum focus:ring-4 focus:ring-plum/10";

export const selectCls = `${inputCls} cursor-pointer`;

export const textareaCls = `${inputCls} min-h-28 resize-y leading-7`;

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-plum px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-plum-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum disabled:cursor-not-allowed disabled:opacity-50";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#e2d6c6] bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-plum/30 hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum";

export const btnDanger =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#a4433c] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8c352f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a4433c]";

export const TONES = {
  gold: "bg-gold/15 text-[#8a5a24] ring-gold/25",
  teal: "bg-teal/10 text-teal ring-teal/20",
  blue: "bg-[#47698a]/10 text-[#47698a] ring-[#47698a]/20",
  green: "bg-[#3f7a54]/10 text-[#3f7a54] ring-[#3f7a54]/20",
  red: "bg-[#a4433c]/10 text-[#a4433c] ring-[#a4433c]/20",
  neutral: "bg-ink/5 text-muted ring-ink/10",
};

export function PageHeader({ title, description, children }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        )}
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      )}
    </div>
  );
}

export function Card({ children, className }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#e7dccd] bg-paper shadow-[0_1px_2px_rgba(41,36,42,0.04)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Badge({ children, tone = "neutral", dot = false, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset",
        STATUS_TONES[tone] || STATUS_TONES.neutral,
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function StatCard({ icon, label, value, hint, tone = "gold" }) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-semibold text-muted">{label}</span>
        <span
          className={cn(
            "grid h-9 w-9 place-items-center rounded-xl ring-1 ring-inset",
            TONES[tone] || TONES.gold,
          )}
        >
          <Icon name={icon} className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-3 text-2xl font-extrabold tracking-tight text-ink">
        {value}
      </div>
      {hint && <p className="mt-1 text-[11px] leading-5 text-muted">{hint}</p>}
    </Card>
  );
}

export function Field({ label, hint, children, className }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-semibold text-ink/80">
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-1.5 block text-[11px] leading-5 text-muted">
          {hint}
        </span>
      )}
    </label>
  );
}

export function SearchInput({ value, onChange, placeholder = "جستجو…" }) {
  return (
    <div className="relative">
      <Icon
        name="search"
        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
      />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`${inputCls} pr-10`}
      />
    </div>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
        checked ? "bg-teal" : "bg-ink/20",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all",
          checked ? "right-0.5" : "right-[22px]",
        )}
      />
    </button>
  );
}

export function EmptyState({ icon = "box", title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-cream text-muted ring-1 ring-inset ring-[#e7dccd]">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <div>
        <p className="font-bold text-ink">{title}</p>
        {description && (
          <p className="mt-1 text-xs leading-6 text-muted">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  size = "md",
}) {
  useLockBody(open);
  useEscape(onClose, open);

  if (!open) return null;

  const widths = {
    sm: "sm:max-w-md",
    md: "sm:max-w-xl",
    lg: "sm:max-w-3xl",
    xl: "sm:max-w-5xl",
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="بستن"
        onClick={onClose}
        className="absolute inset-0 bg-[#241a20]/55 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-[#fbf8f2] shadow-2xl sm:rounded-3xl",
          widths[size] || widths.md,
        )}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#e7dccd] px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-ink">{title}</h2>
            {subtitle && (
              <p className="mt-1 text-xs leading-5 text-muted">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition hover:bg-cream hover:text-ink"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {children}
        </div>
        {footer && (
          <footer className="border-t border-[#e7dccd] bg-white/70 px-5 py-4 sm:px-6">
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "تأیید",
  onConfirm,
  onClose,
  danger = true,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <div className="flex justify-end gap-2">
          <button type="button" className={btnGhost} onClick={onClose}>
            انصراف
          </button>
          <button
            type="button"
            className={danger ? btnDanger : btnPrimary}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </button>
        </div>
      }
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-xl ring-1 ring-inset",
            danger ? TONES.red : TONES.gold,
          )}
        >
          <Icon name="alert" className="h-5 w-5" />
        </span>
        <p className="text-sm leading-7 text-ink/80">{description}</p>
      </div>
    </Modal>
  );
}

export function AdminToast({ toast }) {
  if (!toast) return null;
  const tone = toast.tone || "success";
  const icon =
    tone === "error" ? "xCircle" : tone === "info" ? "bell" : "checkCircle";
  const color =
    tone === "error"
      ? "text-[#ff9c93]"
      : tone === "info"
        ? "text-gold-light"
        : "text-[#8fd3a8]";

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[100] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2">
      <div className="flex items-center gap-2.5 rounded-2xl bg-[#241a20] px-4 py-3 text-sm font-medium text-white shadow-2xl">
        <Icon name={icon} className={cn("h-5 w-5 shrink-0", color)} />
        <span className="leading-6">{toast.msg}</span>
      </div>
    </div>
  );
}
