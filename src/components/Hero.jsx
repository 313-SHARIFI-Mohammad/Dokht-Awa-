import { Link } from "react-router-dom";
import Icon from "./Icon";
import SmartImage from "./SmartImage";
import { IMAGES } from "../data/site";
import { useAdminStore } from "../lib/adminStore";

export default function Hero() {
  const { state } = useAdminStore();
  const brand = state.settings.brand;
  const contact = state.settings.contact;
  const showAdminButton = state.settings.demo.showAdminButton;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream text-ink"
      aria-label={`معرفی ${brand.name}`}
    >
      <div className="pointer-events-none absolute -right-40 top-32 h-96 w-96 rounded-full bg-gold/20 blur-[110px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-96 w-96 rounded-full bg-teal/15 blur-[110px]" />

      <main className="relative mx-auto grid min-h-[760px] max-w-[1440px] grid-cols-1 items-center gap-14 px-5 pb-16 pt-28 sm:px-8 lg:min-h-[840px] lg:grid-cols-2 lg:gap-16 lg:px-14 lg:pt-28">
        {/* Content */}
        <div className="hero-content relative z-10 order-2 lg:order-1">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#e7d7c3] bg-white/70 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
            <span className="text-xs font-semibold text-[#805e4a]">
              بیش از ۱۸ سال تجربه در تکس و لباس مجلسی
            </span>
          </div>

          <h1 className="mt-7 text-[clamp(2.6rem,5.2vw,5.2rem)] font-black leading-[1.45] tracking-tight text-ink">
            زیبایی در
            <br />
            <span className="relative inline-block text-plum">
              هر دوخت،
              <span className="absolute -bottom-1 right-0 h-2 w-full -rotate-1 rounded-full bg-gold-light/60" />
            </span>
            <br />
            <span className="font-medium text-teal">اعتماد در هر انتخاب.</span>
          </h1>

          <p className="mt-7 max-w-[520px] text-sm leading-9 text-muted sm:text-base">
            در {brand.name}، تکس‌های مردانه، زنانه و کودکانه را با پارچه‌های
            باکیفیت و دوخت دقیق آماده می‌کنیم؛ از تکس مجلسی و لباس شب تا ست‌های
            کودکانه و سفارش‌های سازمانی. برای انتخاب‌های خاص شما تلاش می‌کنیم.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a
              href="#collections"
              className="group flex min-h-[56px] items-center justify-center gap-4 rounded-xl bg-plum px-8 text-sm font-bold text-white shadow-xl shadow-plum/20 transition-all duration-300 hover:-translate-y-1 hover:bg-plum-dark"
            >
              مشاهده مجموعه محصولات
              <Icon
                name="arrowLeft"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1.5"
              />
            </a>

            <a
              href="#about"
              className="flex min-h-[56px] items-center justify-center gap-3 rounded-xl border border-[#d9cabb] bg-white/70 px-8 text-sm font-bold text-[#514a46] transition-all duration-300 hover:border-plum hover:text-plum"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f2e7da] text-plum">
                <Icon name="arrowLeft" className="h-3.5 w-3.5" />
              </span>
              آشنایی با مجموعه
            </a>

            {showAdminButton && (
              <Link
                to="/admin"
                className="flex min-h-[56px] items-center justify-center gap-3 rounded-xl border border-gold/50 bg-gold/10 px-6 text-sm font-bold text-[#7a5324] transition-all duration-300 hover:border-gold hover:bg-gold/15"
              >
                <Icon name="dashboard" className="h-4 w-4 text-gold" />
                پنل مدیریت
                <span className="rounded-full bg-plum px-2 py-0.5 text-[9px] font-bold text-white">
                  دمو
                </span>
              </Link>
            )}
          </div>

          <div className="mt-14 grid max-w-[520px] grid-cols-3 border-t border-line pt-7">
            <div>
              <p className="text-2xl font-black text-plum sm:text-3xl">
                {brand.since}
              </p>
              <p className="mt-2 text-[11px] text-muted">سال تأسیس</p>
            </div>
            <div className="border-r border-line pr-3 sm:pr-7">
              <p className="text-xl font-extrabold text-teal sm:text-2xl">
                سفارشی
              </p>
              <p className="mt-2 text-[11px] text-muted">دوخت اختصاصی</p>
            </div>
            <div className="border-r border-line pr-3 sm:pr-7">
              <p className="text-xl font-extrabold text-gold sm:text-2xl">
                سازمانی
              </p>
              <p className="mt-2 text-[11px] text-muted">تولید قراردادی</p>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="hero-visual relative order-1 mx-auto w-full max-w-[560px] lg:order-2">
          <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full border border-gold/40 sm:-right-10 sm:-top-10 sm:h-52 sm:w-52" />
          <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-teal/15 blur-2xl" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[#e5d8c8] shadow-2xl shadow-[#5a4434]/20 sm:aspect-[4/5]">
            <SmartImage
              src={IMAGES.hero}
              alt={`تکس مردانه از مجموعه ${brand.name}`}
              className="h-full w-full"
              position="top"
              eager
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#211b1c]/70 via-[#211b1c]/10 to-transparent" />

            <div className="absolute bottom-0 right-0 left-0 p-6 text-white sm:p-9">
              <span className="rounded-full bg-gold-light px-4 py-2 text-[10px] font-bold text-[#30241d]">
                مجموعه تکس و لباس مجلسی
              </span>
              <h2 className="mt-4 text-2xl font-extrabold leading-relaxed sm:text-3xl">
                انتخابی برای
                <br />
                سلیقه‌های متفاوت.
              </h2>
            </div>
          </div>

          {/* Floating quality card */}
          <div className="float-card absolute -right-2 top-8 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl sm:-right-8 sm:p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f4e7d9] text-gold">
              <Icon name="award" className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-ink">کیفیت و ظرافت</p>
              <p className="mt-1 text-[10px] text-muted">توجه به جزئیات</p>
            </div>
          </div>

          {/* Floating brand card */}
          <div className="float-card-slow absolute -bottom-7 left-2 flex items-center gap-3 rounded-2xl bg-teal px-5 py-4 text-white shadow-xl sm:-left-8 sm:px-7">
            <Icon name="heart" className="h-7 w-7 text-gold-light" />
            <div>
              <p className="text-xs font-bold">اعتماد شما، افتخار ما</p>
              <p className="mt-1 text-[10px] text-white/70">{brand.name}</p>
            </div>
          </div>
        </div>
      </main>

      {/* Info strip */}
      <div className="relative z-10 border-t border-line bg-paper">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-14">
          <a
            href={contact.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 transition-colors"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3e6d8] text-gold transition-colors group-hover:bg-gold group-hover:text-white">
              <Icon name="pin" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#38312e]">کابل، افغانستان</p>
              <p className="mt-1 text-xs text-muted">مشاهده موقعیت مجموعه</p>
            </div>
          </a>

          <div className="flex items-center gap-4 sm:border-r sm:border-line sm:pr-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e5eee8] text-teal">
              <Icon name="scissors" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#38312e]">تکس سفارشی</p>
              <p className="mt-1 text-xs text-muted">آقایان، خانم‌ها و کودکان</p>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:border-r sm:border-line sm:pr-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4e5e8] text-plum">
              <Icon name="sparkles" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#38312e]">تولید قراردادی</p>
              <p className="mt-1 text-xs text-muted">برای سازمان‌ها و مؤسسات</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
