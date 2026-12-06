import { useState } from "react";
import Icon from "./Icon";
import SmartImage from "./SmartImage";
import { afn, cn, faNum } from "../lib/utils";
import { useEscape, useLockBody } from "../lib/hooks";

export default function ProductModal({ product, onClose, onAdd }) {
  const [size, setSize] = useState(product ? product.sizes[0] : "");
  const [qty, setQty] = useState(1);

  useLockBody(Boolean(product));
  useEscape(onClose, Boolean(product));

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <button
        type="button"
        aria-label="بستن"
        onClick={onClose}
        className="absolute inset-0 animate-fade cursor-default bg-[#1c1416]/60 backdrop-blur-sm"
      />

      <div className="animate-pop relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-paper shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره"
          className="absolute left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-ink shadow-lg backdrop-blur transition-colors hover:bg-white"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>

        <div className="relative bg-[#ece2d6]">
          <SmartImage
            src={product.image}
            alt={product.name}
            className="h-64 w-full sm:h-80 md:h-full"
            position={product.position}
          />
          {product.tag && (
            <span className="absolute right-4 top-4 rounded-full bg-plum px-3 py-1.5 text-[10px] font-bold text-white">
              {product.tag}
            </span>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center gap-1 text-gold">
            {[0, 1, 2, 3, 4].map((index) => (
              <Icon
                key={index}
                name="star"
                className={
                  index < Math.round(product.rating)
                    ? "h-4 w-4"
                    : "h-4 w-4 text-line"
                }
              />
            ))}
            <span className="mr-2 text-[11px] text-muted">
              {product.rating.toLocaleString("fa-IR")} · {faNum(product.reviews)}{" "}
              نظر
            </span>
          </div>

          <h2
            id="product-modal-title"
            className="mt-3 text-xl font-black text-ink sm:text-2xl"
          >
            {product.name}
          </h2>

          <p className="mt-3 text-sm leading-8 text-muted">{product.desc}</p>

          <div className="mt-4 flex items-end gap-3">
            <p className="text-2xl font-black text-plum">{afn(product.price)}</p>
            {product.oldPrice && (
              <p className="pb-1 text-sm text-muted line-through">
                {afn(product.oldPrice)}
              </p>
            )}
          </div>

          <div className="mt-6">
            <p className="text-xs font-bold text-[#514a46]">انتخاب سایز</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  className={cn(
                    "min-w-[52px] rounded-xl border px-4 py-2.5 text-xs font-bold transition-all",
                    size === option
                      ? "border-plum bg-plum text-white"
                      : "border-line bg-cream text-[#514a46] hover:border-gold",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <p className="text-xs font-bold text-[#514a46]">تعداد</p>
            <div className="flex items-center gap-1 rounded-xl border border-line bg-cream p-1">
              <button
                type="button"
                onClick={() => setQty((value) => Math.max(1, value - 1))}
                aria-label="کاهش تعداد"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-plum transition-colors hover:bg-paper"
              >
                <Icon name="minus" className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold text-ink">
                {faNum(qty)}
              </span>
              <button
                type="button"
                onClick={() => setQty((value) => Math.min(20, value + 1))}
                aria-label="افزایش تعداد"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-plum transition-colors hover:bg-paper"
              >
                <Icon name="plus" className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAdd(product, size, qty);
              onClose();
            }}
            className="group mt-7 flex min-h-[54px] items-center justify-center gap-3 rounded-xl bg-plum px-6 text-sm font-bold text-white shadow-lg shadow-plum/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum-dark"
          >
            <Icon name="bag" className="h-4 w-4" />
            افزودن به سبد خرید
          </button>

          <div className="mt-5 grid gap-2 text-[11px] text-muted">
            <p className="flex items-center gap-2">
              <Icon name="truck" className="h-4 w-4 text-teal" />
              ارسال به کابل و تمام ولایات
            </p>
            <p className="flex items-center gap-2">
              <Icon name="scissors" className="h-4 w-4 text-teal" />
              امکان اصلاح سایز به‌صورت رایگان
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
