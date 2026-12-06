const numberFormatter = new Intl.NumberFormat("fa-IR");

export const faNum = (value) => numberFormatter.format(value);

export const afn = (value) => `${numberFormatter.format(value)} ؋`;

export const cn = (...classes) => classes.filter(Boolean).join(" ");

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

const dateTimeFormatter = new Intl.DateTimeFormat("fa-IR", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const weekdayFormatter = new Intl.DateTimeFormat("fa-IR", { weekday: "short" });

export const faDate = (value) => dateFormatter.format(new Date(value));

export const faDateTime = (value) => dateTimeFormatter.format(new Date(value));

export const faWeekday = (value) => weekdayFormatter.format(new Date(value));

export const faDayNum = (value) =>
  new Intl.NumberFormat("fa-IR", { day: "numeric" }).format(new Date(value));
