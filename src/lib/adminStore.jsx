/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { BRAND, CATEGORIES, CONTACT, PRODUCTS } from "../data/site";

const STORAGE_KEY = "dokhtava-admin-v1";

const STOCK = {
  "men-classic": 14,
  "men-slim": 5,
  "men-party": 9,
  "women-tux": 11,
  "women-suit": 4,
  "women-gown": 7,
  "women-gown2": 3,
  "boy-tux": 8,
  "girl-dress": 6,
};

const daysAgo = (days, hour = 10) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

function buildSeed() {
  const products = PRODUCTS.map((p) => ({
    ...p,
    stock: STOCK[p.id] ?? 8,
    active: true,
  }));

  const find = (id) => products.find((p) => p.id === id);
  const item = (id, size, qty) => {
    const p = find(id);
    if (!p) return { id, name: "بدون نام", price: 0, image: "", size, qty };
    return {
      id,
      name: p.name,
      price: p.price,
      image: p.image,
      size,
      qty,
    };
  };

  const makeOrder = ({
    code,
    customer,
    items,
    status,
    days,
    note = "",
    updatedDays,
  }) => {
    const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
    const shipping = status === "cancelled" ? 0 : 150;
    return {
      id: `o-${code}`,
      code,
      customer,
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      status,
      note,
      createdAt: daysAgo(days),
      updatedAt: daysAgo(updatedDays ?? days, 16),
    };
  };

  const orders = [
    makeOrder({
      code: "DK-1048",
      customer: {
        name: "احمد رضایی",
        phone: "0700 123 456",
        city: "کابل",
        address: "کابل، شهر نو، کوچه ۱۲، پلاک ۴",
      },
      items: [item("men-classic", "L", 1)],
      status: "new",
      days: 0,
      note: "لطفاً قبل از ارسال تماس بگیرید.",
    }),
    makeOrder({
      code: "DK-1047",
      customer: {
        name: "زهرا احمدی",
        phone: "0772 884 120",
        city: "هرات",
        address: "هرات، جاده مخابرات، مجتمع آفتاب",
      },
      items: [item("women-tux", "M", 1), item("girl-dress", "6-7", 1)],
      status: "processing",
      days: 1,
    }),
    makeOrder({
      code: "DK-1046",
      customer: {
        name: "سید مرتضی حسینی",
        phone: "0788 340 909",
        city: "مزار شریف",
        address: "مزار شریف، ناحیه ۴، کارته صلح",
      },
      items: [item("men-slim", "XL", 2)],
      status: "shipped",
      days: 2,
      note: "تحویل به دفتر پست.",
    }),
    makeOrder({
      code: "DK-1045",
      customer: {
        name: "فرشته نوری",
        phone: "0799 217 630",
        city: "کابل",
        address: "کابل، وزیر اکبر خان، سرک ۱۵",
      },
      items: [item("women-suit", "S", 1), item("women-gown2", "M", 1)],
      status: "completed",
      days: 4,
    }),
    makeOrder({
      code: "DK-1044",
      customer: {
        name: "احمد رضایی",
        phone: "0700 123 456",
        city: "کابل",
        address: "کابل، شهر نو، کوچه ۱۲، پلاک ۴",
      },
      items: [item("men-party", "M", 1)],
      status: "completed",
      days: 6,
    }),
    makeOrder({
      code: "DK-1043",
      customer: {
        name: "مریم کریمی",
        phone: "0744 512 887",
        city: "بامیان",
        address: "بامیان، مرکز شهر، بازار قدیم",
      },
      items: [item("women-gown", "L", 1)],
      status: "cancelled",
      days: 8,
      note: "مشتری انصراف داد.",
    }),
    makeOrder({
      code: "DK-1042",
      customer: {
        name: "عبدالله نظری",
        phone: "0766 431 008",
        city: "کابل",
        address: "کابل، خیرخانه، پروژه ۲",
      },
      items: [item("boy-tux", "8-9", 1), item("men-classic", "M", 1)],
      status: "completed",
      days: 11,
    }),
  ];

  const messages = [
    {
      id: "m-1",
      name: "زهرا احمدی",
      phone: "0772 884 120",
      email: "zahra@example.com",
      subject: "custom",
      message:
        "سلام، برای مراسم عروسی خواهرم یک ترمه مردانه به رنگ سرمه‌ای می‌خواهم. امکان دوخت سفارشی تا هفته آینده وجود دارد؟",
      read: false,
      createdAt: daysAgo(0, 14),
    },
    {
      id: "m-2",
      name: "سید مرتضی حسینی",
      phone: "0788 340 909",
      email: "morteza@example.com",
      subject: "size",
      message:
        "قد ۱۸۵ و دور سینه ۱۰۴ دارم. برای کت و شلوار کلاسیک سایز XL مناسب است یا باید سفارشی سفارش بدهم؟",
      read: false,
      createdAt: daysAgo(1, 11),
    },
    {
      id: "m-3",
      name: "فرشته نوری",
      phone: "0799 217 630",
      email: "",
      subject: "delivery",
      message:
        "اگر امروز سفارش ثبت کنم، ارسال به وزیر اکبر خان کابل چند روز طول می‌کشد؟",
      read: true,
      createdAt: daysAgo(3, 9),
    },
    {
      id: "m-4",
      name: "مریم کریمی",
      phone: "0744 512 887",
      email: "maryam@example.com",
      subject: "other",
      message:
        "از کیفیت دوخت و بسته‌بندی سفارش قبلی بسیار راضی بودم. تشکر از تیم دوخت‌آوا.",
      read: true,
      createdAt: daysAgo(6, 17),
    },
  ];

  const subscribers = [
    { id: "s-1", email: "zahra@example.com", source: "خبرنامه", createdAt: daysAgo(0, 14) },
    { id: "s-2", email: "morteza@example.com", source: "خبرنامه", createdAt: daysAgo(1, 11) },
    { id: "s-3", email: "maryam@example.com", source: "خبرنامه", createdAt: daysAgo(6, 17) },
    { id: "s-4", email: "ahmad@example.com", source: "خبرنامه", createdAt: daysAgo(9, 12) },
    { id: "s-5", email: "sahar@example.com", source: "خبرنامه", createdAt: daysAgo(14, 15) },
    { id: "s-6", email: "najib@example.com", source: "خبرنامه", createdAt: daysAgo(21, 10) },
  ];

  return {
    products,
    orders,
    messages,
    subscribers,
    categories: CATEGORIES.map((c) => ({ ...c })),
    settings: {
      brand: { ...BRAND },
      contact: {
        ...CONTACT,
        socials: CONTACT.socials.map((s) => ({ ...s })),
      },
      demo: { showAdminButton: true },
    },
  };
}

function loadState() {
  const seed = buildSeed();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed;
    const saved = JSON.parse(raw);
    return {
      ...seed,
      ...saved,
      settings: {
        brand: { ...seed.settings.brand, ...(saved.settings?.brand || {}) },
        contact: {
          ...seed.settings.contact,
          ...(saved.settings?.contact || {}),
          socials: saved.settings?.contact?.socials ?? seed.settings.contact.socials,
        },
        demo: { ...seed.settings.demo, ...(saved.settings?.demo || {}) },
      },
    };
  } catch {
    return seed;
  }
}

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable */
    }
  }, [state]);

  const actions = useMemo(
    () => ({
      addProduct: (product) =>
        setState((s) => ({
          ...s,
          products: [
            { ...product, id: product.id || `p-${Date.now()}` },
            ...s.products,
          ],
        })),
      updateProduct: (id, patch) =>
        setState((s) => ({
          ...s,
          products: s.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        })),
      deleteProduct: (id) =>
        setState((s) => ({
          ...s,
          products: s.products.filter((p) => p.id !== id),
        })),
      duplicateProduct: (id) =>
        setState((s) => {
          const source = s.products.find((p) => p.id === id);
          if (!source) return s;
          const copy = {
            ...source,
            id: `p-${Date.now()}`,
            name: `${source.name} (کپی)`,
            active: false,
          };
          return { ...s, products: [copy, ...s.products] };
        }),
      addOrder: (order) =>
        setState((s) => {
          const highest = s.orders.reduce((max, o) => {
            const n = Number(String(o.code).replace(/\D/g, "")) || 0;
            return Math.max(max, n);
          }, 1040);
          const code = `DK-${highest + 1}`;
          const createdAt = new Date().toISOString();
          const shipping = order.shipping ?? 150;
          const subtotal = order.subtotal ?? 0;
          const newOrder = {
            id: `o-${Date.now()}`,
            code,
            status: "new",
            note: "",
            customer: {
              name: "مشتری فروشگاه",
              phone: "",
              city: "کابل",
              address: "",
            },
            items: [],
            ...order,
            shipping,
            subtotal,
            total: subtotal + shipping,
            createdAt,
            updatedAt: createdAt,
          };
          return { ...s, orders: [newOrder, ...s.orders] };
        }),
      updateOrderStatus: (id, status) =>
        setState((s) => ({
          ...s,
          orders: s.orders.map((o) =>
            o.id === id
              ? { ...o, status, updatedAt: new Date().toISOString() }
              : o,
          ),
        })),
      updateOrder: (id, patch) =>
        setState((s) => ({
          ...s,
          orders: s.orders.map((o) =>
            o.id === id
              ? { ...o, ...patch, updatedAt: new Date().toISOString() }
              : o,
          ),
        })),
      deleteOrder: (id) =>
        setState((s) => ({
          ...s,
          orders: s.orders.filter((o) => o.id !== id),
        })),
      addMessage: (message) =>
        setState((s) => ({
          ...s,
          messages: [
            {
              id: `m-${Date.now()}`,
              read: false,
              createdAt: new Date().toISOString(),
              ...message,
            },
            ...s.messages,
          ],
        })),
      markMessage: (id, read) =>
        setState((s) => ({
          ...s,
          messages: s.messages.map((m) => (m.id === id ? { ...m, read } : m)),
        })),
      deleteMessage: (id) =>
        setState((s) => ({
          ...s,
          messages: s.messages.filter((m) => m.id !== id),
        })),
      addSubscriber: (email, source = "خبرنامه") => {
        const normalized = email.trim().toLowerCase();
        if (!normalized) return false;
        if (state.subscribers.some((s) => s.email.toLowerCase() === normalized)) {
          return false;
        }
        setState((s) => ({
          ...s,
          subscribers: [
            {
              id: `s-${Date.now()}`,
              email: normalized,
              source,
              createdAt: new Date().toISOString(),
            },
            ...s.subscribers,
          ],
        }));
        return true;
      },
      deleteSubscriber: (id) =>
        setState((s) => ({
          ...s,
          subscribers: s.subscribers.filter((x) => x.id !== id),
        })),
      addCategory: (category) =>
        setState((s) => ({
          ...s,
          categories: [...s.categories, { ...category }],
        })),
      updateCategory: (id, patch) =>
        setState((s) => {
          const categories = s.categories.map((c) =>
            c.id === id ? { ...c, ...patch } : c,
          );
          const products =
            patch.id && patch.id !== id
              ? s.products.map((p) =>
                  p.category === id ? { ...p, category: patch.id } : p,
                )
              : s.products;
          return { ...s, categories, products };
        }),
      deleteCategory: (id) =>
        setState((s) => ({
          ...s,
          categories: s.categories.filter((c) => c.id !== id),
        })),
      updateSettings: (patch) =>
        setState((s) => ({
          ...s,
          settings: {
            ...s.settings,
            ...patch,
            brand: { ...s.settings.brand, ...(patch.brand || {}) },
            contact: { ...s.settings.contact, ...(patch.contact || {}) },
            demo: { ...s.settings.demo, ...(patch.demo || {}) },
          },
        })),
      resetDemo: () => setState(buildSeed()),
    }),
    [state.subscribers],
  );

  const value = useMemo(() => ({ state, ...actions }), [state, actions]);

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdminStore() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdminStore must be used inside AdminProvider");
  }
  return ctx;
}
