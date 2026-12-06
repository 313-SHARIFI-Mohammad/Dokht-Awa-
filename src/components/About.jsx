import Icon from "./Icon";
import Reveal from "./Reveal";
import SmartImage from "./SmartImage";
import { FEATURES, IMAGES, STATS } from "../data/site";
import { useAdminStore } from "../lib/adminStore";

export default function About() {
  const { state } = useAdminStore();
  const brand = state.settings.brand;
  const contact = state.settings.contact;

  return (
    <section id="about" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <Reveal className="order-1">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs font-bold tracking-wide text-gold">
                درباره {brand.name}
              </span>
            </div>

            <h2 className="mt-5 text-[clamp(1.9rem,3.4vw,3rem)] font-black leading-[1.5] text-ink">
              داستان ما؛ از یک کارگاه کوچک
              <br />
              تا <span className="text-plum">اعتماد هزاران خانواده</span>
            </h2>

            <p className="mt-6 text-sm leading-9 text-muted sm:text-base">
              سفر ما در سال {brand.since} با یک کارگاه کوچک در کابل آغاز شد؛ با
              یک باور ساده: هر کس شایسته‌ی لباسی است که برایش دوخته شده باشد.
              امروز {brand.name} با تیمی از خیاطان مجرب، تکس‌ها و لباس‌های مجلسی
              مردانه، زنانه و کودکانه را با پارچه‌های باکیفیت و دوخت دقیق آماده
              می‌کند.
            </p>
            <p className="mt-4 text-sm leading-9 text-muted sm:text-base">
              از تکس کلاسیک و اسلیم برای آقایان تا تکس زنانه، لباس شب و ست‌های
              کودکانه؛ هر قطعه با اندازه‌گیری دقیق، انتخاب پارچه‌ی مناسب و کنترل
              کیفیت نهایی آماده می‌شود.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </span>
                  <span className="text-sm text-[#544d48]">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#services"
                className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-plum px-7 text-sm font-bold text-white shadow-lg shadow-plum/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum-dark"
              >
                خدمات ما را ببینید
                <Icon
                  name="arrowLeft"
                  className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                />
              </a>
              <a
                href={`tel:${contact.phoneHref}`}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-line bg-paper px-7 text-sm font-bold text-plum transition-colors hover:border-gold"
              >
                <Icon name="phone" className="h-4 w-4" />
                {contact.phoneDisplay}
              </a>
            </div>
          </Reveal>

          {/* Visual collage */}
          <Reveal className="order-2" delay={120}>
            <div className="relative mx-auto max-w-[540px] pb-14">
              <div className="absolute -right-5 -top-5 h-full w-full rounded-[34px] border border-gold/30" />

              <SmartImage
                src={IMAGES.atelier}
                alt="کارگاه خیاطی و اندازه‌گیری تکس"
                className="relative aspect-[4/5] w-full rounded-[30px] shadow-2xl shadow-[#5a4434]/15"
                position="center"
              />

              <div className="absolute -bottom-2 -left-3 w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:-left-8 sm:w-52">
                <SmartImage
                  src={IMAGES.mannequin}
                  alt="کت و شلوار روی مانکن در کارگاه"
                  className="aspect-[4/3] w-full"
                  position="center"
                />
              </div>

              <div className="absolute -top-3 left-4 rounded-2xl bg-plum px-5 py-4 text-center text-white shadow-xl sm:left-0">
                <p className="text-2xl font-black text-gold-light">۱۸+</p>
                <p className="mt-1 text-[10px] text-white/80">سال تجربه</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <Reveal delay={80}>
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-20 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-paper px-6 py-7 text-center">
                <p className="text-2xl font-black text-plum sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
