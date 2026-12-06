import Icon from "./Icon";
import Reveal from "./Reveal";
import { SERVICES, STEPS } from "../data/site";

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-32 bottom-20 h-72 w-72 rounded-full bg-teal/10 blur-3xl" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="text-xs font-bold tracking-wide text-gold">
              خدمات ما
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-black leading-[1.4] text-ink">
            بیش از یک فروشگاه؛ <span className="text-plum">همراه استایل رسمی شما</span>
          </h2>
          <p className="mt-4 text-sm leading-8 text-muted sm:text-base">
            از مشاوره و انتخاب پارچه تا دوخت تکس، اکسسوری و پرو نهایی؛ همه‌ی
            آنچه برای داشتن استایلی بی‌نقص لازم دارید، زیر یک سقف.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={(index % 3) * 80}>
              <article className="group h-full rounded-2xl border border-line/70 bg-paper p-6 shadow-[0_10px_35px_-28px_rgba(60,40,30,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_20px_45px_-28px_rgba(60,40,30,0.5)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3e6d8] text-gold transition-colors duration-300 group-hover:bg-plum group-hover:text-gold-light">
                  <Icon name={service.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-extrabold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-xs leading-7 text-muted">
                  {service.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Process */}
        <Reveal delay={80}>
          <div className="relative mt-16 overflow-hidden rounded-3xl border border-line bg-paper p-7 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-2xl" />
            <div className="relative">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-xs font-bold tracking-wide text-gold">
                    روند سفارش
                  </span>
                  <h3 className="mt-2 text-xl font-black text-ink sm:text-2xl">
                    از ایده تا تکس آماده، در چهار قدم
                  </h3>
                </div>
                <p className="max-w-[300px] text-xs leading-6 text-muted">
                  شفاف، ساده و مطمئن؛ شما در هر مرحله از سفارش در جریان هستید.
                </p>
              </div>

              <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((step, index) => (
                  <div key={step.title} className="relative">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-plum text-sm font-black text-white">
                        {new Intl.NumberFormat("fa-IR").format(index + 1)}
                      </span>
                      <span className="hidden h-px flex-1 bg-line lg:block" />
                    </div>
                    <h4 className="mt-4 text-sm font-extrabold text-ink">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-xs leading-6 text-muted">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
