import { useCallback, useEffect, useState } from "react";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { TESTIMONIALS } from "../data/site";
import { cn, faNum } from "../lib/utils";
import { useAdminStore } from "../lib/adminStore";

export default function Testimonials() {
  const { state } = useAdminStore();
  const brand = state.settings.brand;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (direction) => {
      setIndex((current) => {
        const total = TESTIMONIALS.length;
        return (current + direction + total) % total;
      });
    },
    [],
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const active = TESTIMONIALS[index];

  return (
    <section className="relative overflow-hidden bg-plum-dark py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute -right-40 -top-20 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-teal/30 blur-[100px]" />

      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-14">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-gold-light" />
            <span className="text-xs font-bold tracking-wide text-gold-light">
              نظرات مشتریان
            </span>
          </div>

          <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-black leading-[1.4]">
            آنچه مشتریان ما
            <br />
            <span className="text-gold-light">می‌گویند</span>
          </h2>

          <p className="mt-4 max-w-[420px] text-sm leading-8 text-white/70">
            رضایت شما بزرگ‌ترین سرمایه‌ی ماست. هزاران خانواده در کابل و ولایات،
            لحظه‌های خاص‌شان را با تکس‌ها و لباس‌های مجلسی {brand.name} سپری
            کرده‌اند.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3 space-x-reverse">
              {TESTIMONIALS.slice(0, 4).map((person, personIndex) => (
                <span
                  key={person.name}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full border-2 border-plum-dark text-[11px] font-bold",
                    personIndex % 2 === 0
                      ? "bg-gold-light text-[#30241d]"
                      : "bg-teal text-white",
                  )}
                  title={person.name}
                >
                  {person.initials}
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-gold-light">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Icon key={star} name="star" className="h-3.5 w-3.5" />
                ))}
                <span className="mr-1.5 text-xs font-bold">۴٫۹ از ۵</span>
              </div>
              <p className="mt-1 text-[11px] text-white/60">
                بر اساس {faNum(1280)} نظر ثبت‌شده
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal
          delay={120}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-10">
            <Icon
              name="quote"
              className="h-10 w-10 text-gold-light/70"
              aria-hidden="true"
            />

            <div aria-live="polite" className="min-h-[170px]">
              <p
                key={index}
                className="mt-5 animate-fade text-base leading-9 text-white/90 sm:text-lg sm:leading-10"
              >
                «{active.quote}»
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-light text-sm font-black text-[#30241d]">
                  {active.initials}
                </span>
                <div>
                  <p className="text-sm font-extrabold">{active.name}</p>
                  <p className="mt-1 text-[11px] text-white/60">{active.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="نظر بعدی"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                >
                  <Icon name="arrowRight" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="نظر قبلی"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                >
                  <Icon name="arrowLeft" className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {TESTIMONIALS.map((person, dotIndex) => (
                <button
                  key={person.name}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  aria-label={`نظر ${person.name}`}
                  aria-current={dotIndex === index}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    dotIndex === index
                      ? "w-8 bg-gold-light"
                      : "w-3 bg-white/25 hover:bg-white/40",
                  )}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
