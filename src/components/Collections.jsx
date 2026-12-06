import { useMemo, useState } from "react";
import Icon from "./Icon";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { cn, faNum } from "../lib/utils";
import { useAdminStore } from "../lib/adminStore";

const SORTS = [
  { id: "featured", label: "پیشنهاد ما" },
  { id: "price-asc", label: "ارزان‌ترین" },
  { id: "price-desc", label: "گران‌ترین" },
  { id: "rating", label: "محبوب‌ترین" },
];

export default function Collections({ onQuickView, onAdd }) {
  const { state } = useAdminStore();
  const { products: allProducts, categories } = state;
  const contact = state.settings.contact;
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const products = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = allProducts.filter((product) => {
      if (product.active === false) return false;
      const inCategory = category === "all" || product.category === category;
      const inQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.desc.toLowerCase().includes(term);
      return inCategory && inQuery;
    });

    list = [...list];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [allProducts, category, query, sort]);

  const reset = () => {
    setCategory("all");
    setQuery("");
    setSort("featured");
  };

  return (
    <section
      id="collections"
      className="relative overflow-hidden bg-paper py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-plum/10 blur-3xl" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs font-bold tracking-wide text-gold">
                مجموعه محصولات
              </span>
            </div>
            <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-black leading-[1.4] text-ink">
              تکس و لباس مجلسی، <span className="text-plum">برای لحظه‌های خاص</span>
            </h2>
            <p className="mt-4 max-w-[560px] text-sm leading-8 text-muted">
              از تکس مردانه و زنانه تا لباس شب، ست‌های کودکانه و لباس‌های پارتی؛
              هر قطعه با پارچه‌ی باکیفیت و دوخت دقیق آماده شده است.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-line bg-cream px-5 py-3 text-xs font-bold text-plum transition-colors hover:border-gold"
          >
            سفارش اختصاصی
            <Icon
              name="arrowLeft"
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
            />
          </a>
        </Reveal>

        {/* Toolbar */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={cn(
                  "rounded-full px-4 py-2.5 text-xs font-bold transition-all duration-300",
                  category === item.id
                    ? "bg-plum text-white shadow-lg shadow-plum/20"
                    : "border border-line bg-cream text-[#5c544e] hover:border-gold hover:text-plum",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-line-soft bg-cream p-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Icon
                name="search"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی محصول..."
                aria-label="جستجوی محصول"
                className="h-11 w-full rounded-xl border border-line bg-paper pr-10 pl-4 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-gold"
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-muted sm:block">
                {faNum(products.length)} محصول
              </span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label="مرتب‌سازی محصولات"
                  className="h-11 cursor-pointer appearance-none rounded-xl border border-line bg-paper pr-4 pl-9 text-xs font-semibold text-[#514a46] outline-none transition-colors focus:border-gold"
                >
                  {SORTS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <Icon
                  name="chevronDown"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        {products.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.id} delay={(index % 3) * 90}>
                <ProductCard
                  product={product}
                  onQuickView={onQuickView}
                  onAdd={onAdd}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-cream px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-plum/10 text-plum">
              <Icon name="search" className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-extrabold text-ink">
              محصولی پیدا نشد
            </h3>
            <p className="mt-2 max-w-[360px] text-sm text-muted">
              با این جستجو یا دسته‌بندی نتیجه‌ای پیدا نکردیم. فیلترها را تغییر
              دهید یا همه محصولات را ببینید.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 rounded-xl bg-plum px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-plum-dark"
            >
              نمایش همه محصولات
            </button>
          </div>
        )}

        {/* Custom order banner */}
        <Reveal delay={100}>
          <div className="relative mt-16 overflow-hidden rounded-3xl bg-teal px-6 py-10 text-white sm:px-10 lg:px-14">
            <div className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute -bottom-20 right-1/3 h-56 w-56 rounded-full bg-gold/10 blur-2xl" />

            <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-[620px]">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold text-gold-light">
                  <Icon name="sparkles" className="h-3.5 w-3.5" />
                  دوخت اختصاصی
                </span>
                <h3 className="mt-4 text-2xl font-black leading-relaxed sm:text-3xl">
                  تکس دلخواه خود را ندارید؟ ما آن را برایتان می‌دوزیم.
                </h3>
                <p className="mt-3 text-sm leading-8 text-white/80">
                  عکس یا ایده‌ی خود را برای ما بفرستید؛ تیم ما اندازه‌گیری،
                  انتخاب پارچه و دوخت تکس یا لباس مجلسی را از ابتدا تا انتها
                  انجام می‌دهد.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gold-light px-7 text-sm font-bold text-[#30241d] transition-transform hover:-translate-y-0.5"
                >
                  سفارش سفارشی
                  <Icon name="arrowLeft" className="h-4 w-4" />
                </a>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/25 px-7 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  گفتگو در واتس‌اپ
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
