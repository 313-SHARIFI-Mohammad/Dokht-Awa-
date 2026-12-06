import { useState } from "react";
import Icon from "./Icon";
import { NAV } from "../data/site";
import { useAdminStore } from "../lib/adminStore";

const year = new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(
  new Date(),
);

export default function Footer({ onToast }) {
  const { state, addSubscriber } = useAdminStore();
  const brand = state.settings.brand;
  const contact = state.settings.contact;
  const categories = state.categories;
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const subscribe = (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("ایمیل معتبر وارد کنید.");
      return;
    }
    const added = addSubscriber(email.trim());
    if (!added) {
      setError("این ایمیل قبلاً در خبرنامه ثبت شده است.");
      return;
    }
    setError("");
    setDone(true);
    setEmail("");
    onToast?.("عضویت شما در خبرنامه ثبت شد.");
  };

  return (
    <footer className="relative overflow-hidden bg-[#2b2124] text-white">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-plum/30 blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-teal/20 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-8 pt-16 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.3fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-plum text-xl font-black text-gold-light">
                {brand.initial}
              </div>
              <div>
                <h2 className="text-lg font-extrabold">{brand.name}</h2>
                <p className="mt-0.5 text-[10px] text-white/60">
                  {brand.tagline}
                </p>
                <p className="mt-1 text-[9px] font-semibold tracking-[0.28em] text-white/35">
                  {brand.latin}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-[320px] text-xs leading-7 text-white/65">
              از سال {brand.since} در کنار شما هستیم؛ با تکس‌ها و لباس‌های
              مجلسی که کیفیت، دوخت و سلیقه را در هم می‌آمیزند.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light hover:text-[#30241d]"
                >
                  <Icon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-extrabold text-gold-light">
              دسترسی سریع
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-xs text-white/65 transition-colors hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold-light/70" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-extrabold text-gold-light">
              مجموعه‌ها
            </h3>
            <ul className="mt-5 space-y-3">
              {categories.filter((item) => item.id !== "all").map((item) => (
                <li key={item.id}>
                  <a
                    href="#collections"
                    className="group inline-flex items-center gap-2 text-xs text-white/65 transition-colors hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold-light/70" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div>
            <h3 className="text-sm font-extrabold text-gold-light">
              خبرنامه و تماس
            </h3>
            <p className="mt-4 text-xs leading-6 text-white/65">
              از مجموعه‌های جدید و تخفیف‌های ویژه باخبر شوید.
            </p>

            {done ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-teal/40 bg-teal/20 px-4 py-3 text-xs text-white">
                <Icon name="check" className="h-4 w-4 text-gold-light" />
                عضویت شما ثبت شد. سپاسگزاریم.
              </div>
            ) : (
              <form onSubmit={subscribe} className="mt-4" noValidate>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-1.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    placeholder="ایمیل شما"
                    aria-label="ایمیل برای خبرنامه"
                    dir="ltr"
                    className="h-9 min-w-0 flex-1 bg-transparent px-3 text-xs text-white outline-none placeholder:text-right placeholder:text-white/40"
                  />
                  <button
                    type="submit"
                    aria-label="عضویت در خبرنامه"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-light text-[#30241d] transition-transform hover:scale-105"
                  >
                    <Icon name="send" className="h-4 w-4" />
                  </button>
                </div>
                {error && <p className="mt-1.5 text-[11px] text-red-300">{error}</p>}
              </form>
            )}

            <div className="mt-5 space-y-3 text-xs text-white/65">
              <a
                href={`tel:${contact.phoneHref}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Icon name="phone" className="h-4 w-4 text-gold-light" />
                <span dir="ltr">{contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Icon name="mail" className="h-4 w-4 text-gold-light" />
                <span dir="ltr">{contact.email}</span>
              </a>
              <p className="flex items-start gap-2">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                {contact.address}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-right">
          <p className="text-[11px] text-white/50">
            © {year} {brand.name}. تمامی حقوق محفوظ است.
          </p>
          <div className="flex items-center gap-5 text-[11px] text-white/50">
            <a href="#about" className="transition-colors hover:text-white">
              حریم خصوصی
            </a>
            <a href="#services" className="transition-colors hover:text-white">
              شرایط خدمات
            </a>
            <span className="flex items-center gap-1.5">
              ساخته‌شده با
              <Icon name="heart" className="h-3.5 w-3.5 text-gold-light" />
              در کابل
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
