export const ORDER_STATUSES = [
  { id: "new", label: "جدید", tone: "gold" },
  { id: "processing", label: "در حال آماده‌سازی", tone: "teal" },
  { id: "shipped", label: "ارسال شده", tone: "blue" },
  { id: "completed", label: "تکمیل شده", tone: "green" },
  { id: "cancelled", label: "لغو شده", tone: "red" },
];

export const STATUS_MAP = Object.fromEntries(
  ORDER_STATUSES.map((status) => [status.id, status]),
);

export const SUBJECT_LABELS = {
  custom: "درخواست دوخت سفارشی",
  size: "مشاوره سایز",
  delivery: "پیگیری ارسال",
  other: "سایر موارد",
};

export const STATUS_TONES = {
  gold: "bg-gold/15 text-[#8a5a24] ring-gold/25",
  teal: "bg-teal/10 text-teal ring-teal/20",
  blue: "bg-[#47698a]/10 text-[#47698a] ring-[#47698a]/20",
  green: "bg-[#3f7a54]/10 text-[#3f7a54] ring-[#3f7a54]/20",
  red: "bg-[#a4433c]/10 text-[#a4433c] ring-[#a4433c]/20",
  neutral: "bg-ink/5 text-muted ring-ink/10",
};
