import { useMemo, useState } from "react";
import Icon from "./Icon";
import SmartImage from "./SmartImage";
import { afn, cn, faNum } from "../lib/utils";
import { BRAND } from "../data/site";
import { useEscape, useLockBody } from "../lib/hooks";

export default function CartDrawer({
  open,
  items,
  onClose,
  onInc,
  onDec,
  onRemove,
  onClear,
}) {
  const [order, setOrder] = useState(null);

  const close = () => {
    setOrder(null);
    onClose();
  };

  useLockBody(open);
  useEscape(close, open);

  const { subtotal, count } = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.subtotal += item.price * item.qty;
        acc.count += item.qty;
        return acc;
      },
      { subtotal: 0, count: 0 },
    );
  }, [items]);

  const checkout = () => {
    const number = Math.floor(100000 + Math.random() * 900000);
    setOrder({ number, total: subtotal, count });
    onClear();
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[90]",
        open ? "" : "pointer-events-none",
      )}
      aria-hidden={!open}
    >
      <div
        onClick={close}
        className={cn(
          "absolute inset-0 bg-[#1c1416]/55 backdrop-blur-sm transition-opacity duration-500",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="سبد خرید"
        className={cn(
          "absolute inset-y-0 left-0 flex w-full max-w-md flex-col bg-paper shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-plum">
              <Icon name="bag" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-ink">سبد خرید</h2>
              <p className="mt-0.5 text-[11px] text-muted">
                {count > 0 ? `${faNum(count)} کالا` : "هنوز کالایی اضافه نشده"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="بستن سبد خرید"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-[#514a46] transition-colors hover:border-gold hover:text-plum"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {order ? (
            <div className="flex animate-pop flex-col items-center py-10 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal/10 text-teal">
                <Icon name="check" className="h-8 w-8" strokeWidth={2.4} />
              </span>
              <h3 className="mt-5 text-lg font-extrabold text-ink">
                سفارش شما ثبت شد
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted">
                شماره پیگیری سفارش شما:
                <span className="mx-1 font-bold text-plum">
                  {faNum(order.number)}
                </span>
              </p>
              <p className="mt-1 text-xs leading-6 text-muted">
                جمع سفارش: {afn(order.total)} · {faNum(order.count)} کالا
              </p>
              <p className="mt-3 max-w-[300px] text-xs leading-6 text-muted">
                تیم {BRAND.name} برای تأیید نهایی و هماهنگی ارسال با شما تماس
                خواهد گرفت.
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-6 rounded-xl bg-plum px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-plum-dark"
              >
                ادامه خرید
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cream text-plum/60">
                <Icon name="bag" className="h-7 w-7" />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-ink">
                سبد خرید شما خالی است
              </h3>
              <p className="mt-2 max-w-[260px] text-xs leading-6 text-muted">
                از مجموعه محصولات ما دیدن کنید و لباس دلخواه‌تان را به سبد اضافه
                کنید.
              </p>
              <a
                href="#collections"
                onClick={close}
                className="mt-6 rounded-xl bg-plum px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-plum-dark"
              >
                مشاهده محصولات
              </a>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3 rounded-2xl border border-line-soft bg-cream p-3"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-20 shrink-0 rounded-xl"
                    position={item.position}
                  />

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-extrabold text-ink">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-[11px] text-muted">
                          سایز: {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.key)}
                        aria-label={`حذف ${item.name}`}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Icon name="trash" className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                      <div className="flex items-center gap-1 rounded-lg border border-line bg-paper p-0.5">
                        <button
                          type="button"
                          onClick={() => onDec(item.key)}
                          aria-label="کاهش تعداد"
                          className="flex h-7 w-7 items-center justify-center rounded-md text-plum transition-colors hover:bg-cream"
                        >
                          <Icon name="minus" className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-ink">
                          {faNum(item.qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onInc(item.key)}
                          aria-label="افزایش تعداد"
                          className="flex h-7 w-7 items-center justify-center rounded-md text-plum transition-colors hover:bg-cream"
                        >
                          <Icon name="plus" className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-black text-plum">
                        {afn(item.price * item.qty)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {!order && items.length > 0 && (
          <div className="border-t border-line bg-paper px-5 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">جمع کل</span>
              <span className="text-lg font-black text-plum">
                {afn(subtotal)}
              </span>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted">
              <Icon name="truck" className="h-3.5 w-3.5 text-teal" />
              هزینه ارسال در زمان تأیید سفارش محاسبه می‌شود.
            </p>
            <button
              type="button"
              onClick={checkout}
              className="group mt-4 flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-plum px-6 text-sm font-bold text-white shadow-lg shadow-plum/20 transition-all duration-300 hover:bg-plum-dark"
            >
              ثبت سفارش
              <Icon
                name="arrowLeft"
                className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              />
            </button>
            <button
              type="button"
              onClick={close}
              className="mt-2 w-full rounded-xl py-2.5 text-xs font-semibold text-muted transition-colors hover:text-plum"
            >
              ادامه خرید
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
