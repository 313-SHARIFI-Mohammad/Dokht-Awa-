import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Collections from "./components/Collections";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import Toast from "./components/Toast";
import FloatingActions from "./components/FloatingActions";
import { useAdminStore } from "./lib/adminStore";

const CART_KEY = "poshak-cart-v1";

function loadCart() {
  try {
    const stored = localStorage.getItem(CART_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function Storefront() {
  const { state, addOrder } = useAdminStore();
  const [cart, setCart] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable */
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message) => setToast({ message, id: Date.now() });

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.qty, 0),
    [cart],
  );

  const addToCart = (product, size = product.sizes[0], qty = 1) => {
    const key = `${product.id}__${size}`;
    setCart((current) => {
      const existing = current.find((item) => item.key === key);
      if (existing) {
        return current.map((item) =>
          item.key === key
            ? { ...item, qty: Math.min(20, item.qty + qty) }
            : item,
        );
      }
      return [
        ...current,
        {
          key,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          position: product.position,
          size,
          qty,
        },
      ];
    });
    showToast(`${product.name} به سبد خرید اضافه شد.`);
  };

  const increment = (key) =>
    setCart((current) =>
      current.map((item) =>
        item.key === key
          ? { ...item, qty: Math.min(20, item.qty + 1) }
          : item,
      ),
    );

  const decrement = (key) =>
    setCart((current) =>
      current
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty - 1 } : item,
        )
        .filter((item) => item.qty > 0),
    );

  const removeItem = (key) =>
    setCart((current) => current.filter((item) => item.key !== key));

  const clearCart = () => setCart([]);

  const handleCheckout = (payload) => {
    const { contact } = state.settings;
    addOrder({
      items: payload.items,
      subtotal: payload.subtotal,
      shipping: 150,
      customer: {
        name: "مشتری آنلاین",
        phone: "",
        city: contact.city,
        address: "ثبت سفارش از وب‌سایت — آدرس در تماس تلفنی تکمیل شود",
      },
      note: "سفارش آنلاین ثبت شد و نیاز به تأیید تلفنی دارد.",
    });
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-plum focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        رفتن به محتوای اصلی
      </a>

      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main id="main">
        <Hero />
        <About />
        <Collections onQuickView={setQuickView} onAdd={addToCart} />
        <Services />
        <Testimonials />
        <Contact onToast={showToast} />
      </main>

      <Footer onToast={showToast} />

      <ProductModal
        key={quickView?.id ?? "none"}
        product={quickView}
        onClose={() => setQuickView(null)}
        onAdd={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onInc={increment}
        onDec={decrement}
        onRemove={removeItem}
        onClear={clearCart}
        onCheckout={handleCheckout}
      />

      <Toast message={toast?.message} />
      <FloatingActions />
    </>
  );
}
