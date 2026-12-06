import { useEffect, useState } from "react";
import Icon from "./Icon";
import { NAV } from "../data/site";
import { cn } from "../lib/utils";
import { useAdminStore } from "../lib/adminStore";

export default function Header({ cartCount, onOpenCart }) {
  const { state } = useAdminStore();
  const brand = state.settings.brand;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV.map((item) =>
      document.getElementById(item.href.slice(1)),
    ).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-line bg-cream/95 shadow-[0_6px_24px_-16px_rgba(60,40,30,0.5)] backdrop-blur-xl"
          : "border-b border-transparent bg-cream/80 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-[80px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-14">
        {/* Logo */}
        <a href="#home" className="flex shrink-0 items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-plum text-xl font-black text-gold-light shadow-lg shadow-plum/20 sm:h-12 sm:w-12">
            {brand.initial}
          </div>
          <div className="leading-tight">
            <h2 className="text-base font-extrabold tracking-tight text-plum sm:text-lg">
              {brand.name}
            </h2>
            <p className="mt-0.5 hidden text-[10px] tracking-wide text-muted sm:block">
              {brand.tagline}
            </p>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 xl:flex">
          {NAV.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-2 text-sm transition-colors duration-300 after:absolute after:bottom-0 after:right-0 after:h-[2px] after:rounded-full after:bg-gold after:transition-all after:duration-300 hover:text-plum",
                  isActive
                    ? "font-bold text-plum after:w-full"
                    : "text-[#716d69] after:w-0 hover:after:w-full",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-plum px-6 py-3 text-xs font-bold text-white shadow-lg shadow-plum/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum-dark lg:flex"
          >
            سفارش و تماس
            <Icon name="arrowLeft" className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`سبد خرید، ${cartCount} مورد`}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-plum transition-colors hover:border-gold hover:text-plum-dark sm:h-12 sm:w-12"
          >
            <Icon name="bag" className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -left-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-plum px-1 text-[10px] font-bold text-white ring-2 ring-cream">
                {new Intl.NumberFormat("fa-IR").format(cartCount)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-paper text-plum xl:hidden"
          >
            {menuOpen ? (
              <Icon name="close" className="h-5 w-5" />
            ) : (
              <Icon name="menu" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden bg-paper transition-all duration-500 xl:hidden",
          menuOpen
            ? "max-h-[460px] border-t border-line-soft opacity-100"
            : "max-h-0 opacity-0",
        )}
      >
        <nav className="mx-auto flex max-w-[1440px] flex-col px-5 py-3">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "flex items-center justify-between border-b border-line-soft py-4 text-sm transition-colors",
                active === item.href
                  ? "font-bold text-plum"
                  : "text-[#514a46] hover:text-plum",
              )}
            >
              {item.label}
              <Icon name="arrowLeft" className="h-4 w-4 text-gold" />
            </a>
          ))}

          <div className="mt-4 flex flex-col gap-3 pb-4 sm:flex-row">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-xl bg-plum px-5 py-3.5 text-center text-sm font-bold text-white"
            >
              سفارش و تماس
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenCart();
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line px-5 py-3.5 text-sm font-bold text-plum"
            >
              <Icon name="bag" className="h-4 w-4" />
              سبد خرید
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
