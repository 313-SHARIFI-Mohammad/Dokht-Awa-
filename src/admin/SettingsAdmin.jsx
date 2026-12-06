import { useState } from "react";
import Icon from "../components/Icon";
import { useAdminStore } from "../lib/adminStore";
import {
  Badge,
  Card,
  ConfirmDialog,
  Field,
  PageHeader,
  Toggle,
  btnDanger,
  btnGhost,
  btnPrimary,
  inputCls,
} from "./ui";

export default function SettingsAdmin({ onToast }) {
  const { state, updateSettings, resetDemo } = useAdminStore();
  const settings = state.settings;

  const [brand, setBrand] = useState({ ...settings.brand });
  const [contact, setContact] = useState({ ...settings.contact });
  const [demo, setDemo] = useState({ ...settings.demo });
  const [resetOpen, setResetOpen] = useState(false);

  const setBrandField = (key, value) =>
    setBrand((current) => ({ ...current, [key]: value }));
  const setContactField = (key, value) =>
    setContact((current) => ({ ...current, [key]: value }));

  const save = (event) => {
    event.preventDefault();
    if (!brand.name.trim()) {
      onToast("نام برند را وارد کنید.", "error");
      return;
    }
    updateSettings({
      brand: { ...brand, name: brand.name.trim() },
      contact: { ...contact },
      demo: { ...demo },
    });
    onToast("تنظیمات ذخیره شد و در فروشگاه اعمال شد.");
  };

  return (
    <div>
      <PageHeader
        title="تنظیمات"
        description="نام برند، اطلاعات تماس و نمایش دکمه مدیریت را مدیریت کنید."
      >
        <button type="submit" form="settings-form" className={btnPrimary}>
          <Icon name="save" className="h-4 w-4" />
          ذخیره تنظیمات
        </button>
      </PageHeader>

      <form
        id="settings-form"
        onSubmit={save}
        className="grid gap-4 xl:grid-cols-3"
      >
        <div className="space-y-4 xl:col-span-2">
          <Card className="p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-plum/10 text-plum">
                <Icon name="sparkles" className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-ink">هویت برند</h2>
                <p className="text-[11px] text-muted">
                  در هدر، فوتر، صفحه اصلی و پنل نمایش داده می‌شود.
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="نام برند">
                <input
                  value={brand.name}
                  onChange={(event) =>
                    setBrandField("name", event.target.value)
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="نام لاتین">
                <input
                  value={brand.latin}
                  onChange={(event) =>
                    setBrandField("latin", event.target.value)
                  }
                  className={inputCls}
                  dir="ltr"
                />
              </Field>
              <Field label="شعار برند" className="sm:col-span-2">
                <input
                  value={brand.tagline}
                  onChange={(event) =>
                    setBrandField("tagline", event.target.value)
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="سال آغاز فعالیت">
                <input
                  value={brand.since}
                  onChange={(event) =>
                    setBrandField("since", event.target.value)
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="حرف نشان (لوگو)" hint="یک یا دو حرف">
                <input
                  value={brand.initial}
                  maxLength={2}
                  onChange={(event) =>
                    setBrandField("initial", event.target.value)
                  }
                  className={inputCls}
                />
              </Field>
            </div>
          </Card>

          <Card className="p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal/10 text-teal">
                <Icon name="phone" className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-ink">اطلاعات تماس</h2>
                <p className="text-[11px] text-muted">
                  در بخش تماس، فوتر و لینک‌های ارتباطی استفاده می‌شود.
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="شماره نمایشی">
                <input
                  value={contact.phoneDisplay}
                  onChange={(event) =>
                    setContactField("phoneDisplay", event.target.value)
                  }
                  className={inputCls}
                  dir="ltr"
                />
              </Field>
              <Field label="شماره برای لینک تماس">
                <input
                  value={contact.phoneHref}
                  onChange={(event) =>
                    setContactField("phoneHref", event.target.value)
                  }
                  className={inputCls}
                  dir="ltr"
                />
              </Field>
              <Field label="ایمیل">
                <input
                  type="email"
                  value={contact.email}
                  onChange={(event) =>
                    setContactField("email", event.target.value)
                  }
                  className={inputCls}
                  dir="ltr"
                />
              </Field>
              <Field label="ساعت کاری">
                <input
                  value={contact.hours}
                  onChange={(event) =>
                    setContactField("hours", event.target.value)
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="شهر / کشور">
                <input
                  value={contact.city}
                  onChange={(event) =>
                    setContactField("city", event.target.value)
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="لینک واتس‌اپ" className="sm:col-span-2">
                <input
                  value={contact.whatsapp}
                  onChange={(event) =>
                    setContactField("whatsapp", event.target.value)
                  }
                  className={inputCls}
                  dir="ltr"
                />
              </Field>
              <Field label="آدرس" className="sm:col-span-2">
                <input
                  value={contact.address}
                  onChange={(event) =>
                    setContactField("address", event.target.value)
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="لینک نقشه" className="sm:col-span-2">
                <input
                  value={contact.mapUrl}
                  onChange={(event) =>
                    setContactField("mapUrl", event.target.value)
                  }
                  className={inputCls}
                  dir="ltr"
                />
              </Field>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="overflow-hidden">
            <div className="bg-plum-dark p-5 text-white">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-xl font-black text-plum-dark">
                  {brand.initial || "د"}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-base font-extrabold">
                    {brand.name || "نام برند"}
                  </p>
                  <p className="text-[10px] tracking-[0.25em] text-white/50">
                    {brand.latin || "LATIN"}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-6 text-white/70">
                {brand.tagline || "شعار برند اینجا نمایش داده می‌شود."}
              </p>
              <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-[11px] text-white/60">
                <p dir="ltr" className="text-right">
                  {contact.phoneDisplay}
                </p>
                <p dir="ltr" className="text-right">
                  {contact.email}
                </p>
                <p>{contact.city}</p>
                <p className="text-white/40">از سال {brand.since}</p>
              </div>
            </div>
            <p className="px-4 py-3 text-[10px] leading-5 text-muted">
              پیش‌نمایش تقریبی؛ تغییرات پس از ذخیره در فروشگاه اعمال می‌شود.
            </p>
          </Card>

          <Card className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-ink">حالت دمو</h2>
                <p className="mt-1 text-[11px] leading-5 text-muted">
                  دکمه ورود به پنل مدیریت در بخش هیرو نمایش داده شود.
                </p>
              </div>
              <Toggle
                checked={demo.showAdminButton}
                onChange={(value) =>
                  setDemo((current) => ({
                    ...current,
                    showAdminButton: value,
                  }))
                }
                label="نمایش دکمه پنل مدیریت"
              />
            </div>
            <div className="mt-3">
              <Badge tone={demo.showAdminButton ? "green" : "neutral"} dot>
                {demo.showAdminButton ? "نمایش داده می‌شود" : "پنهان است"}
              </Badge>
            </div>
          </Card>

          <Card className="p-4">
            <h2 className="text-sm font-bold text-ink">بازنشانی دمو</h2>
            <p className="mt-1 text-[11px] leading-6 text-muted">
              همه محصولات، سفارش‌ها، پیام‌ها و تنظیمات به حالت اولیه برمی‌گردد.
            </p>
            <button
              type="button"
              className={`${btnDanger} mt-3 w-full`}
              onClick={() => setResetOpen(true)}
            >
              <Icon name="refresh" className="h-4 w-4" />
              بازنشانی داده‌های دمو
            </button>
          </Card>

          <button type="submit" className={`${btnGhost} w-full xl:hidden`}>
            <Icon name="save" className="h-4 w-4" />
            ذخیره تنظیمات
          </button>
        </div>
      </form>

      <ConfirmDialog
        open={resetOpen}
        title="بازنشانی داده‌های دمو"
        description="همه تغییرات این مرورگر پاک می‌شود و محصولات، سفارش‌ها، پیام‌ها و تنظیمات به حالت اولیه برمی‌گردند."
        confirmLabel="بازنشانی"
        onConfirm={() => {
          resetDemo();
          onToast("داده‌های دمو به حالت اولیه برگشت.");
        }}
        onClose={() => setResetOpen(false)}
      />
    </div>
  );
}
