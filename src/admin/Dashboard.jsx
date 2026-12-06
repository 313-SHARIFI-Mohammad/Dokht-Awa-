import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { useAdminStore } from "../lib/adminStore";
import { afn, faDate, faDayNum, faNum, faWeekday } from "../lib/utils";
import { ORDER_STATUSES, STATUS_MAP, SUBJECT_LABELS } from "./constants";
import { Badge, Card, EmptyState, StatCard } from "./ui";

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const BAR_COLORS = {
  gold: "bg-gold",
  teal: "bg-teal",
  blue: "bg-[#47698a]",
  green: "bg-[#3f7a54]",
  red: "bg-[#a4433c]",
};

export default function Dashboard() {
  const { state } = useAdminStore();
  const { orders, products, messages, categories } = state;

  const activeOrders = orders.filter((o) => o.status !== "cancelled");
  const revenue = activeOrders.reduce((sum, o) => sum + o.total, 0);
  const activeProducts = products.filter((p) => p.active !== false).length;
  const lowStock = products
    .filter((p) => p.stock <= 5)
    .sort((a, b) => a.stock - b.stock);
  const newOrders = orders.filter((o) => o.status === "new").length;
  const unread = messages.filter((m) => !m.read).length;

  const customerKeys = new Set(
    orders.map((o) => o.customer.phone || o.customer.name),
  );
  const avgOrder = activeOrders.length
    ? Math.round(revenue / activeOrders.length)
    : 0;

  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    return date;
  });

  const series = days.map((date) => {
    const dayOrders = orders.filter((o) =>
      sameDay(new Date(o.createdAt), date),
    );
    return {
      date,
      total: dayOrders
        .filter((o) => o.status !== "cancelled")
        .reduce((sum, o) => sum + o.total, 0),
      count: dayOrders.length,
    };
  });
  const maxDay = Math.max(1, ...series.map((item) => item.total));

  const statusCounts = ORDER_STATUSES.map((status) => ({
    ...status,
    count: orders.filter((o) => o.status === status.id).length,
  }));

  const categoryName = (id) =>
    categories.find((category) => category.id === id)?.label ?? "بدون دسته";

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon="chart"
          label="درآمد کل"
          value={afn(revenue)}
          hint={`از ${faNum(activeOrders.length)} سفارش فعال`}
          tone="gold"
        />
        <StatCard
          icon="cart"
          label="سفارش‌ها"
          value={faNum(orders.length)}
          hint={`${faNum(newOrders)} سفارش جدید در انتظار بررسی`}
          tone="teal"
        />
        <StatCard
          icon="box"
          label="محصولات فعال"
          value={faNum(activeProducts)}
          hint={`${faNum(lowStock.length)} محصول کم‌موجود`}
          tone="blue"
        />
        <StatCard
          icon="users"
          label="مشتریان"
          value={faNum(customerKeys.size)}
          hint={`میانگین سفارش ${afn(avgOrder)}`}
          tone="green"
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-4 sm:p-5 xl:col-span-2">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="font-bold text-ink">فروش هفت روز گذشته</h2>
              <p className="mt-0.5 text-[11px] text-muted">
                مجموع مبلغ سفارش‌های ثبت‌شده (بدون لغو شده‌ها)
              </p>
            </div>
            <Badge tone="gold" dot>
              {afn(series.reduce((sum, item) => sum + item.total, 0))}
            </Badge>
          </div>
          <div className="flex h-44 items-end gap-2 sm:gap-3">
            {series.map((item) => {
              const height = Math.max(
                item.total > 0 ? 10 : 3,
                Math.round((item.total / maxDay) * 100),
              );
              return (
                <div
                  key={item.date.toISOString()}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
                  title={`${faDate(item.date)} — ${afn(item.total)} (${faNum(item.count)} سفارش)`}
                >
                  <span className="text-[9px] font-semibold text-muted">
                    {item.total > 0 ? faNum(Math.round(item.total / 1000)) : ""}
                  </span>
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-plum to-gold-light transition-all hover:from-plum-dark hover:to-gold"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <div className="text-center leading-tight">
                    <p className="text-[10px] font-semibold text-ink/70">
                      {faWeekday(item.date)}
                    </p>
                    <p className="text-[9px] text-muted">
                      {faDayNum(item.date)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[10px] text-muted">
            اعداد روی ستون‌ها به هزار افغانی گرد شده‌اند.
          </p>
        </Card>

        <Card className="p-4 sm:p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="font-bold text-ink">وضعیت سفارش‌ها</h2>
              <p className="mt-0.5 text-[11px] text-muted">
                تفکیک سفارش‌ها بر اساس مرحله
              </p>
            </div>
            <Link
              to="/admin/orders"
              className="flex items-center gap-1 text-[11px] font-semibold text-plum hover:underline"
            >
              مدیریت
              <Icon name="chevronLeft" className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="space-y-3.5">
            {statusCounts.map((status) => {
              const percent = orders.length
                ? Math.round((status.count / orders.length) * 100)
                : 0;
              return (
                <div key={status.id}>
                  <div className="mb-1.5 flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5 font-semibold text-ink/75">
                      <span
                        className={`h-2 w-2 rounded-full ${BAR_COLORS[status.tone]}`}
                      />
                      {status.label}
                    </span>
                    <span className="text-muted">
                      {faNum(status.count)} · {faNum(percent)}٪
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-ink/5">
                    <div
                      className={`h-full rounded-full ${BAR_COLORS[status.tone]}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="overflow-hidden xl:col-span-2">
          <div className="flex items-center justify-between gap-3 border-b border-[#efe7dc] px-4 py-3.5 sm:px-5">
            <div>
              <h2 className="font-bold text-ink">آخرین سفارش‌ها</h2>
              <p className="mt-0.5 text-[11px] text-muted">
                پنج سفارش اخیر فروشگاه
              </p>
            </div>
            <Link
              to="/admin/orders"
              className="flex items-center gap-1 text-[11px] font-semibold text-plum hover:underline"
            >
              همه سفارش‌ها
              <Icon name="chevronLeft" className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-right text-xs">
              <thead className="bg-cream/60 text-muted">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">کد</th>
                  <th className="px-4 py-2.5 font-semibold">مشتری</th>
                  <th className="px-4 py-2.5 font-semibold">مبلغ</th>
                  <th className="px-4 py-2.5 font-semibold">وضعیت</th>
                  <th className="px-4 py-2.5 font-semibold">تاریخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe7dc]">
                {orders.slice(0, 5).map((order) => {
                  const meta = STATUS_MAP[order.status];
                  return (
                    <tr
                      key={order.id}
                      className="transition hover:bg-cream/40"
                    >
                      <td className="px-4 py-3 font-mono text-[11px] font-semibold text-plum">
                        {order.code}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-ink">
                          {order.customer.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-muted">
                          {order.customer.city}
                        </p>
                      </td>
                      <td className="px-4 py-3 font-semibold text-ink">
                        {afn(order.total)}
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone={meta.tone}>{meta.label}</Badge>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-muted">
                        {faDate(order.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {orders.length === 0 && (
            <EmptyState
              icon="cart"
              title="هنوز سفارشی ثبت نشده"
              description="سفارش‌های فروشگاه اینجا نمایش داده می‌شوند."
            />
          )}
        </Card>

        <div className="space-y-4">
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-[#efe7dc] px-4 py-3.5">
              <div>
                <h2 className="font-bold text-ink">کم‌موجود</h2>
                <p className="mt-0.5 text-[11px] text-muted">
                  موجودی پنج عدد یا کمتر
                </p>
              </div>
              <Link
                to="/admin/products"
                className="flex items-center gap-1 text-[11px] font-semibold text-plum hover:underline"
              >
                محصولات
                <Icon name="chevronLeft" className="h-3.5 w-3.5" />
              </Link>
            </div>
            {lowStock.length === 0 ? (
              <p className="px-4 py-6 text-center text-xs text-muted">
                همه محصولات موجودی کافی دارند.
              </p>
            ) : (
              <ul className="divide-y divide-[#efe7dc]">
                {lowStock.slice(0, 4).map((product) => (
                  <li key={product.id} className="flex items-center gap-3 px-4 py-2.5">
                    <img
                      src={product.image}
                      alt=""
                      loading="lazy"
                      className="h-10 w-10 rounded-lg object-cover ring-1 ring-[#e7dccd]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-ink">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-[10px] text-muted">
                        {categoryName(product.category)}
                      </p>
                    </div>
                    <Badge tone={product.stock === 0 ? "red" : "gold"}>
                      {product.stock === 0
                        ? "ناموجود"
                        : `${faNum(product.stock)} عدد`}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-[#efe7dc] px-4 py-3.5">
              <div>
                <h2 className="font-bold text-ink">پیام‌های جدید</h2>
                <p className="mt-0.5 text-[11px] text-muted">
                  {faNum(unread)} پیام خوانده‌نشده
                </p>
              </div>
              <Link
                to="/admin/messages"
                className="flex items-center gap-1 text-[11px] font-semibold text-plum hover:underline"
              >
                همه پیام‌ها
                <Icon name="chevronLeft" className="h-3.5 w-3.5" />
              </Link>
            </div>
            {messages.length === 0 ? (
              <p className="px-4 py-6 text-center text-xs text-muted">
                پیامی وجود ندارد.
              </p>
            ) : (
              <ul className="divide-y divide-[#efe7dc]">
                {[...messages]
                  .sort(
                    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
                  )
                  .slice(0, 3)
                  .map((message) => (
                    <li key={message.id}>
                      <Link
                        to="/admin/messages"
                        className="flex items-start gap-2.5 px-4 py-2.5 transition hover:bg-cream/40"
                      >
                        <span
                          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                            message.read ? "bg-ink/15" : "bg-gold"
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="flex items-center gap-2 text-xs font-semibold text-ink">
                            {message.name}
                            <span className="text-[10px] font-normal text-muted">
                              {SUBJECT_LABELS[message.subject]}
                            </span>
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-[10px] leading-5 text-muted">
                            {message.message}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
              </ul>
            )}
          </Card>

          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/admin/products"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-plum px-3 py-2.5 text-[11px] font-semibold text-white transition hover:bg-plum-dark"
            >
              <Icon name="plus" className="h-3.5 w-3.5" />
              محصول جدید
            </Link>
            <Link
              to="/admin/orders"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#e2d6c6] bg-white px-3 py-2.5 text-[11px] font-semibold text-ink transition hover:border-plum/30"
            >
              <Icon name="cart" className="h-3.5 w-3.5" />
              سفارش‌ها
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
