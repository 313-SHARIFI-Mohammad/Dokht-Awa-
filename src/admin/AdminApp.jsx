import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Icon from "../components/Icon";
import { useAdminStore } from "../lib/adminStore";
import { cn, faNum } from "../lib/utils";
import Dashboard from "./Dashboard";
import ProductsAdmin from "./ProductsAdmin";
import OrdersAdmin from "./OrdersAdmin";
import CustomersAdmin from "./CustomersAdmin";
import MessagesAdmin from "./MessagesAdmin";
import SubscribersAdmin from "./SubscribersAdmin";
import CategoriesAdmin from "./CategoriesAdmin";
import SettingsAdmin from "./SettingsAdmin";
import {
  AdminToast,
  Field,
  btnGhost,
  btnPrimary,
  inputCls,
} from "./ui";

const AUTH_KEY = "dokhtava-admin-auth";

const PAGE_META = {
  "/admin": ["داشبورد", "نمای کلی فروشگاه و فعالیت‌های اخیر"],
  "/admin/orders": ["سفارش‌ها", "پیگیری و مدیریت سفارش‌های مشتریان"],
  "/admin/products": ["محصولات", "افزودن، ویرایش و مدیریت موجودی"],
  "/admin/customers": ["مشتریان", "مشتریان ساخته‌شده از سفارش‌ها"],
  "/admin/messages": ["پیام‌ها", "پیام‌های فرم تماس و درخواست‌ها"],
  "/admin/subscribers": ["خبرنامه", "ایمیل‌های ثبت‌شده در خبرنامه"],
  "/admin/categories": ["دسته‌بندی‌ها", "ساختار دسته‌بندی محصولات"],
  "/admin/settings": ["تنظیمات", "برند، اطلاعات تماس و حالت دمو"],
};

function AdminLogin({ onSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (username.trim().toLowerCase() === "admin" && password === "admin123") {
      onSuccess();
      return;
    }
    setError("نام کاربری یا رمز عبور درست نیست. از اطلاعات دمو استفاده کنید.");
  };

  return (
    <div
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#211820] px-4 py-8"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-plum/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-white/10 bg-[#fbf8f2] shadow-2xl lg:grid-cols-[1.05fr_1fr]">
          <div className="relative hidden flex-col justify-between overflow-hidden bg-plum-dark p-8 text-white lg:flex">
            <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:22px_22px]" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-xl font-black text-plum-dark">
                  د
                </span>
                <div>
                  <p className="text-lg font-extrabold">دوخت‌آوا</p>
                  <p className="text-[10px] tracking-[0.3em] text-white/50">
                    DOKHTAVA
                  </p>
                </div>
              </div>
              <p className="mt-10 max-w-xs text-2xl font-extrabold leading-10">
                پنل مدیریت فروشگاه، ساده و کامل.
              </p>
              <p className="mt-3 max-w-xs text-xs leading-6 text-white/60">
                سفارش‌ها، محصولات، پیام‌ها و مشتریان را از یک‌جا مدیریت کنید. این
                نسخه برای نمایش به کارفرما آماده شده است.
              </p>
            </div>
            <ul className="relative mt-8 space-y-3 text-xs text-white/75">
              {[
                "داشبورد فروش و نمودار هفتگی",
                "مدیریت کامل سفارش‌ها و وضعیت‌ها",
                "افزودن و ویرایش محصولات و موجودی",
                "پیام‌ها، خبرنامه و تنظیمات برند",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon
                    name="checkCircle"
                    className="h-4 w-4 shrink-0 text-gold-light"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3 lg:hidden">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-plum text-lg font-black text-white">
                د
              </span>
              <div>
                <p className="font-extrabold text-ink">دوخت‌آوا</p>
                <p className="text-[10px] tracking-[0.25em] text-muted">
                  DOKHTAVA
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-plum/10 px-3 py-1 text-[11px] font-semibold text-plum">
              <Icon name="key" className="h-3.5 w-3.5" />
              دسترسی مدیریت
            </span>
            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">
              ورود به پنل مدیریت
            </h1>
            <p className="mt-1 text-xs leading-6 text-muted">
              برای مشاهده دمو از اطلاعات پیش‌فرض استفاده کنید.
            </p>

            <form onSubmit={submit} className="mt-5 space-y-4">
              {error && (
                <div className="rounded-xl border border-[#a4433c]/25 bg-[#a4433c]/10 px-3 py-2 text-xs leading-6 text-[#a4433c]">
                  {error}
                </div>
              )}
              <Field label="نام کاربری">
                <div className="relative">
                  <Icon
                    name="user"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  />
                  <input
                    value={username}
                    onChange={(event) => {
                      setUsername(event.target.value);
                      setError("");
                    }}
                    className={`${inputCls} pr-10`}
                    placeholder="admin"
                    autoComplete="username"
                  />
                </div>
              </Field>
              <Field label="رمز عبور">
                <div className="relative">
                  <Icon
                    name="key"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setError("");
                    }}
                    className={`${inputCls} pr-10`}
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                </div>
              </Field>
              <button type="submit" className={`${btnPrimary} w-full`}>
                <Icon name="logout" className="h-4 w-4" />
                ورود به پنل
              </button>
              <button
                type="button"
                onClick={onSuccess}
                className={`${btnGhost} w-full`}
              >
                <Icon name="sparkles" className="h-4 w-4 text-gold" />
                ورود سریع به حساب دمو
              </button>
              <div className="rounded-xl border border-dashed border-[#e2d6c6] bg-white/60 px-3 py-2.5 text-center text-[11px] leading-6 text-muted">
                نام کاربری <b className="text-ink">admin</b> — رمز عبور{" "}
                <b className="text-ink">admin123</b>
              </div>
              <Link
                to="/"
                className="flex items-center justify-center gap-1.5 text-xs font-semibold text-plum transition hover:underline"
              >
                <Icon name="chevronRight" className="h-3.5 w-3.5" />
                بازگشت به فروشگاه
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminShell({ onLogout }) {
  const { state } = useAdminStore();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // mobile menu sync removed; handled on click

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (msg, tone = "success") =>
    setToast({ id: Date.now(), msg, tone });

  const unread = state.messages.filter((m) => !m.read).length;
  const newOrders = state.orders.filter((o) => o.status === "new").length;

  const nav = [
    { to: "/admin", end: true, label: "داشبورد", icon: "dashboard" },
    { to: "/admin/orders", label: "سفارش‌ها", icon: "cart", badge: newOrders },
    { to: "/admin/products", label: "محصولات", icon: "box" },
    { to: "/admin/customers", label: "مشتریان", icon: "users" },
    {
      to: "/admin/messages",
      label: "پیام‌ها",
      icon: "mail",
      badge: unread,
    },
    { to: "/admin/subscribers", label: "خبرنامه", icon: "send" },
    { to: "/admin/categories", label: "دسته‌بندی‌ها", icon: "tag" },
    { to: "/admin/settings", label: "تنظیمات", icon: "settings" },
  ];

  const [title, subtitle] = PAGE_META[location.pathname] || [
    "پنل مدیریت",
    "مدیریت فروشگاه دوخت‌آوا",
  ];

  const today = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  const brand = state.settings.brand;

  return (
    <div dir="rtl" className="min-h-screen bg-[#f4efe7] text-ink">
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[272px] flex-col bg-[#241a20] text-white transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center gap-3 px-5 py-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold text-lg font-black text-[#241a20]">
            {brand.initial}
          </span>
          <div className="min-w-0">
            <p className="truncate font-bold leading-tight">{brand.name}</p>
            <p className="text-[10px] tracking-[0.25em] text-white/40">
              {brand.latin}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="بستن منو"
            className="mr-auto grid h-9 w-9 place-items-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white lg:hidden"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  isActive
                    ? "bg-white/12 text-white shadow-inner ring-1 ring-inset ring-white/10"
                    : "text-white/60 hover:bg-white/5 hover:text-white",
                )
              }
            >
              <Icon name={item.icon} className="h-[18px] w-[18px]" />
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="mr-auto grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1.5 text-[10px] font-bold text-[#241a20]">
                  {faNum(item.badge)}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
          >
            <Icon name="external" className="h-[18px] w-[18px]" />
            مشاهده فروشگاه
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
          >
            <Icon name="logout" className="h-[18px] w-[18px]" />
            خروج از حساب
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <button
          type="button"
          aria-label="بستن منو"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <div className="min-h-screen lg:mr-[272px]">
        <header className="sticky top-0 z-30 border-b border-[#e7dccd] bg-cream/90 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="باز کردن منو"
              className="grid h-9 w-9 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-ink lg:hidden"
            >
              <Icon name="menu" className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink sm:text-base">
                {title}
              </p>
              <p className="hidden truncate text-[11px] text-muted sm:block">
                {subtitle}
              </p>
            </div>
            <div className="mr-auto flex items-center gap-1.5">
              <span className="hidden rounded-lg border border-[#e2d6c6] bg-white/70 px-2.5 py-1.5 text-[11px] text-muted md:block">
                {today}
              </span>
              <Link
                to="/admin/messages"
                aria-label="پیام‌ها"
                className="relative grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-white hover:text-ink"
              >
                <Icon name="bell" className="h-[18px] w-[18px]" />
                {unread > 0 && (
                  <span className="absolute -left-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#a4433c] px-1 text-[9px] font-bold text-white">
                    {faNum(unread)}
                  </span>
                )}
              </Link>
              <Link
                to="/"
                className="hidden items-center gap-1.5 rounded-lg border border-[#e2d6c6] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-ink transition hover:border-plum/30 sm:inline-flex"
              >
                <Icon name="external" className="h-3.5 w-3.5" />
                فروشگاه
              </Link>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-plum text-[10px] font-bold text-white">
                مدیر
              </span>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center gap-2 rounded-2xl border border-gold/25 bg-gold/10 px-3.5 py-2.5 text-[11px] leading-5 text-[#7a5324]">
            <Icon name="sparkles" className="h-4 w-4 shrink-0" />
            <span>
              حالت نمایشی فعال است؛ همه تغییرات فقط در همین مرورگر ذخیره می‌شوند.
            </span>
          </div>

          <Routes>
            <Route index element={<Dashboard />} />
            <Route
              path="orders"
              element={<OrdersAdmin onToast={showToast} />}
            />
            <Route
              path="products"
              element={<ProductsAdmin onToast={showToast} />}
            />
            <Route
              path="customers"
              element={<CustomersAdmin onToast={showToast} />}
            />
            <Route
              path="messages"
              element={<MessagesAdmin onToast={showToast} />}
            />
            <Route
              path="subscribers"
              element={<SubscribersAdmin onToast={showToast} />}
            />
            <Route
              path="categories"
              element={<CategoriesAdmin onToast={showToast} />}
            />
            <Route
              path="settings"
              element={<SettingsAdmin onToast={showToast} />}
            />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>

      <AdminToast toast={toast} />
    </div>
  );
}

export default function AdminApp() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem(AUTH_KEY) === "1",
  );

  const login = () => {
    sessionStorage.setItem(AUTH_KEY, "1");
    setAuthed(true);
  };

  const logout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthed(false);
  };

  if (!authed) return <AdminLogin onSuccess={login} />;
  return <AdminShell onLogout={logout} />;
}
