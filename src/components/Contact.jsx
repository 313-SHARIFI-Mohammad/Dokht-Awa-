import { useState } from "react";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { cn } from "../lib/utils";
import { useAdminStore } from "../lib/adminStore";

const SUBJECTS = [
  { value: "custom", label: "سفارش تکس / لباس مجلسی" },
  { value: "corporate", label: "سفارش سازمانی / یونیفورم" },
  { value: "question", label: "مشاوره سایز و دوخت" },
  { value: "other", label: "موضوع دیگر" },
];

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  subject: "custom",
  message: "",
};

export default function Contact({ onToast }) {
  const { state, addMessage } = useAdminStore();
  const brand = state.settings.brand;
  const contact = state.settings.contact;
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "نام خود را وارد کنید.";
    const phone = form.phone.replace(/[\s-]/g, "");
    if (!/^[+0-9۰-۹٠-٩]{9,}$/.test(phone))
      next.phone = "شماره تماس معتبر وارد کنید.";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "ایمیل معتبر نیست.";
    if (form.message.trim().length < 10)
      next.message = "پیام خود را کمی کامل‌تر بنویسید (حداقل ۱۰ حرف).";
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    addMessage({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      subject: form.subject,
      message: form.message.trim(),
    });
    setSubmitted(true);
    setForm(EMPTY_FORM);
    onToast?.("پیام شما با موفقیت ارسال شد.");
  };

  const infoItems = [
    {
      icon: "phone",
      label: "تماس تلفنی",
      value: contact.phoneDisplay,
      href: `tel:${contact.phoneHref}`,
      dir: "ltr",
    },
    {
      icon: "whatsapp",
      label: "واتس‌اپ",
      value: "گفتگو با فروشگاه",
      href: contact.whatsapp,
      external: true,
    },
    {
      icon: "mail",
      label: "ایمیل",
      value: contact.email,
      href: `mailto:${contact.email}`,
      dir: "ltr",
    },
    {
      icon: "pin",
      label: "آدرس فروشگاه",
      value: contact.address,
      href: contact.mapUrl,
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-paper py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-40 top-24 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Form */}
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs font-bold tracking-wide text-gold">
                تماس با ما
              </span>
            </div>
            <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-black leading-[1.4] text-ink">
              بیایید <span className="text-plum">تکس دلخواه شما</span> را بسازیم
            </h2>
            <p className="mt-4 max-w-[520px] text-sm leading-8 text-muted">
              فرم زیر را پر کنید یا مستقیم با ما تماس بگیرید. در اولین فرصت
              پاسخگوی شما خواهیم بود.
            </p>

            <div className="mt-8 rounded-3xl border border-line bg-cream p-6 shadow-[0_20px_60px_-40px_rgba(60,40,30,0.7)] sm:p-8">
              {submitted ? (
                <div className="flex animate-pop flex-col items-center py-8 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal/10 text-teal">
                    <Icon name="check" className="h-8 w-8" strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-ink">
                    پیام شما دریافت شد
                  </h3>
                  <p className="mt-2 max-w-[360px] text-sm leading-7 text-muted">
                    از تماس شما سپاسگزاریم. تیم {brand.name} به‌زودی با شما
                    تماس خواهد گرفت.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-xl bg-plum px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-plum-dark"
                  >
                    ارسال پیام جدید
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="نام و تخلص"
                      error={errors.name}
                      htmlFor="name"
                    >
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={update("name")}
                        placeholder="مثلاً: فرشته احمدی"
                        className={inputClass(errors.name)}
                      />
                    </Field>

                    <Field
                      label="شماره تماس"
                      error={errors.phone}
                      htmlFor="phone"
                    >
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={update("phone")}
                        placeholder="07xx xxx xxx"
                        dir="ltr"
                        className={cn(inputClass(errors.phone), "text-right")}
                      />
                    </Field>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="ایمیل (اختیاری)"
                      error={errors.email}
                      htmlFor="email"
                    >
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={update("email")}
                        placeholder="you@example.com"
                        dir="ltr"
                        className={cn(inputClass(errors.email), "text-right")}
                      />
                    </Field>

                    <Field label="موضوع" htmlFor="subject">
                      <div className="relative">
                        <select
                          id="subject"
                          value={form.subject}
                          onChange={update("subject")}
                          className={cn(
                            inputClass(),
                            "cursor-pointer appearance-none pl-10",
                          )}
                        >
                          {SUBJECTS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        <Icon
                          name="chevronDown"
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                        />
                      </div>
                    </Field>
                  </div>

                  <Field label="پیام شما" error={errors.message} htmlFor="message">
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={update("message")}
                      placeholder="در مورد تکس، سایز، پارچه یا هر سؤال دیگری بنویسید..."
                      className={textareaClass(errors.message)}
                    />
                  </Field>

                  <button
                    type="submit"
                    className="group mt-1 flex min-h-[54px] items-center justify-center gap-3 rounded-xl bg-plum px-7 text-sm font-bold text-white shadow-lg shadow-plum/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum-dark"
                  >
                    ارسال پیام
                    <Icon
                      name="send"
                      className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                    />
                  </button>

                  <p className="text-center text-[11px] text-muted">
                    با ارسال این فرم، با تماس تیم ما موافقت می‌کنید.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info */}
          <Reveal delay={120} className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {infoItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="group flex flex-col gap-3 rounded-2xl border border-line bg-cream p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-plum transition-colors group-hover:bg-plum group-hover:text-gold-light">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] text-muted">{item.label}</p>
                    <p
                      dir={item.dir}
                      className="mt-1 text-sm font-bold text-ink [text-align:start]"
                    >
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="rounded-2xl border border-line bg-cream p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-gold">
                  <Icon name="clock" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] text-muted">ساعات کاری</p>
                  <p className="mt-1 text-sm font-bold text-ink">
                    {contact.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-teal p-6 text-white">
              <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/5" />
              <h3 className="text-lg font-extrabold">
                ترجیح می‌دهید تلفنی صحبت کنیم؟
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/75">
                برای مشاوره‌ی سریع و سفارش فوری، همین حالا با ما تماس بگیرید یا
                در واتس‌اپ پیام دهید.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-gold-light px-5 text-xs font-bold text-[#30241d] transition-transform hover:-translate-y-0.5"
                >
                  <Icon name="phone" className="h-4 w-4" />
                  تماس فوری
                </a>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 text-xs font-bold text-white transition-colors hover:bg-white/10"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  واتس‌اپ
                </a>
              </div>
            </div>

            <a
              href={contact.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-line bg-cream p-5 transition-colors hover:border-gold/60"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-teal">
                  <Icon name="pin" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[11px] text-muted">موقعیت روی نقشه</span>
                  <span className="mt-1 block text-sm font-bold text-ink">
                    {contact.city}
                  </span>
                </span>
              </span>
              <Icon
                name="arrowLeft"
                className="h-5 w-5 text-gold transition-transform group-hover:-translate-x-1"
              />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, htmlFor, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-bold text-[#514a46]"
      >
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-[11px] text-red-600">{error}</p>}
    </div>
  );
}

function fieldBorder(error) {
  return error
    ? "border-red-400 focus:border-red-500"
    : "border-line focus:border-gold";
}

function inputClass(error) {
  return cn(
    "h-12 w-full rounded-xl border bg-paper px-4 text-sm text-ink outline-none transition-colors placeholder:text-muted/60",
    fieldBorder(error),
  );
}

function textareaClass(error) {
  return cn(
    "w-full resize-none rounded-xl border bg-paper px-4 py-3 text-sm leading-7 text-ink outline-none transition-colors placeholder:text-muted/60",
    fieldBorder(error),
  );
}
