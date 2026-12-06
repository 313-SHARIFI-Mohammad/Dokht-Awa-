import Icon from "./Icon";
import SmartImage from "./SmartImage";
import { afn } from "../lib/utils";

export default function ProductCard({ product, onQuickView, onAdd }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/70 bg-paper shadow-[0_10px_40px_-30px_rgba(60,40,30,0.6)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-30px_rgba(60,40,30,0.55)]">
      <div className="relative">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`مشاهده سریع ${product.name}`}
          className="block w-full text-right"
        >
          <SmartImage
            src={product.image}
            alt={product.name}
            className="aspect-[4/5] w-full"
            position={product.position}
            imgClassName="transition-transform duration-700 group-hover:scale-105"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211b1c]/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </button>

        {product.tag && (
          <span className="absolute right-4 top-4 rounded-full bg-plum px-3 py-1.5 text-[10px] font-bold text-white shadow-lg shadow-plum/20">
            {product.tag}
          </span>
        )}

        {product.oldPrice && (
          <span className="absolute left-4 top-4 rounded-full bg-gold-light px-3 py-1.5 text-[10px] font-bold text-[#30241d]">
            تخفیف
          </span>
        )}

        <div className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-center gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/95 px-4 py-3 text-xs font-bold text-plum shadow-lg backdrop-blur transition-colors hover:bg-white"
          >
            <Icon name="eye" className="h-4 w-4" />
            مشاهده سریع
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1 text-gold">
          {[0, 1, 2, 3, 4].map((index) => (
            <Icon
              key={index}
              name="star"
              className={
                index < Math.round(product.rating)
                  ? "h-3.5 w-3.5"
                  : "h-3.5 w-3.5 text-line"
              }
            />
          ))}
          <span className="mr-1.5 text-[10px] text-muted">
            {product.rating.toLocaleString("fa-IR")} ({product.reviews})
          </span>
        </div>

        <h3 className="mt-2 text-base font-extrabold text-ink">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-6 text-muted">
          {product.desc}
        </p>

        <div className="mt-4 flex items-end justify-between gap-3 border-t border-line-soft pt-4">
          <div>
            <p className="text-base font-black text-plum">{afn(product.price)}</p>
            {product.oldPrice && (
              <p className="mt-0.5 text-[11px] text-muted line-through">
                {afn(product.oldPrice)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAdd(product)}
            aria-label={`افزودن ${product.name} به سبد خرید`}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-plum text-white shadow-lg shadow-plum/20 transition-all duration-300 hover:scale-105 hover:bg-plum-dark"
          >
            <Icon name="bag" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
