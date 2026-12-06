import { useState } from "react";
import Icon from "../components/Icon";
import { useAdminStore } from "../lib/adminStore";
import { afn, faDate, faNum } from "../lib/utils";
import { STATUS_MAP } from "./constants";
import {
  Badge,
  Card,
  EmptyState,
  Modal,
  PageHeader,
  SearchInput,
  StatCard,
  btnPrimary,
} from "./ui";

export default function CustomersAdmin() {
  const { state } = useAdminStore();
  const { orders } = state;

  const [query, setQuery] = useState("");
  const [detailKey, setDetailKey] = useState(null);

  const map = new Map();
  orders.forEach((order) => {
    const key = order.customer.phone || order.customer.name;
    const existing = map.get(key) || {
      key,
      name: order.customer.name,
      phone: order.customer.phone,
      city: order.customer.city,
      address: order.customer.address,
      orders: [],
      total: 0,
      lastOrder: order.createdAt,
    };
    existing.orders.push(order);
    existing.total += order.status === "cancelled" ? 0 : order.total;
    if (new Date(order.createdAt) > new Date(existing.lastOrder)) {
      existing.lastOrder = order.createdAt;
    }
    map.set(key, existing);
  });

  const customers = [...map.values()].sort((a, b) => b.total - a.total);
  const repeatCount = customers.filter((item) => item.orders.length > 1).length;
  const totalSpent = customers.reduce((sum, item) => sum + item.total, 0);
  const average = customers.length
    ? Math.round(totalSpent / customers.length)
    : 0;

  const filtered = customers.filter((customer) => {
    const term = query.trim().toLowerCase();
    return (
      !term ||
      customer.name.toLowerCase().includes(term) ||
      customer.phone.toLowerCase().includes(term) ||
      customer.city.toLowerCase().includes(term)
    );
  });

  const detail = customers.find((item) => item.key === detailKey) || null;

  return (
    <div>
      <PageHeader
        title="مشتریان"
        description="این فهرست به‌صورت خودکار از سفارش‌های ثبت‌شده ساخته می‌شود."
      >
        <div className="w-full sm:w-64">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="نام، شماره یا شهر…"
          />
        </div>
      </PageHeader>

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <StatCard
          icon="users"
          label="کل مشتریان"
          value={faNum(customers.length)}
          hint="بر اساس شماره تماس یکتا"
          tone="teal"
        />
        <StatCard
          icon="refresh"
          label="مشتریان بازگشتی"
          value={faNum(repeatCount)}
          hint="بیش از یک سفارش ثبت کرده‌اند"
          tone="gold"
        />
        <StatCard
          icon="chart"
          label="میانگین خرید"
          value={afn(average)}
          hint="بدون احتساب سفارش‌های لغو شده"
          tone="blue"
        />
      </div>

      <Card className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon="users"
            title="مشتری‌ای پیدا نشد"
            description="با ثبت سفارش جدید، مشتری به‌صورت خودکار اینجا اضافه می‌شود."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-right text-xs">
              <thead className="bg-cream/60 text-muted">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">مشتری</th>
                  <th className="px-4 py-2.5 font-semibold">شهر</th>
                  <th className="px-4 py-2.5 font-semibold">سفارش‌ها</th>
                  <th className="px-4 py-2.5 font-semibold">مجموع خرید</th>
                  <th className="px-4 py-2.5 font-semibold">آخرین سفارش</th>
                  <th className="px-4 py-2.5 font-semibold">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe7dc]">
                {filtered.map((customer) => (
                  <tr
                    key={customer.key}
                    className="transition hover:bg-cream/40"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-plum/10 text-xs font-bold text-plum">
                          {customer.name.trim().charAt(0) || "م"}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-ink">
                            {customer.name}
                          </p>
                          <p
                            className="mt-0.5 text-[10px] text-muted"
                            dir="ltr"
                          >
                            {customer.phone || "—"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ink/70">{customer.city}</td>
                    <td className="px-4 py-3">
                      <Badge tone={customer.orders.length > 1 ? "gold" : "neutral"}>
                        {faNum(customer.orders.length)} سفارش
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      {afn(customer.total)}
                    </td>
                    <td className="px-4 py-3 text-[11px] text-muted">
                      {faDate(customer.lastOrder)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        title="مشاهده جزئیات"
                        aria-label={`مشاهده ${customer.name}`}
                        onClick={() => setDetailKey(customer.key)}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-plum/30 hover:text-plum"
                      >
                        <Icon name="eye" className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetailKey(null)}
        title={detail?.name || "مشتری"}
        subtitle={detail ? `${faNum(detail.orders.length)} سفارش ثبت‌شده` : undefined}
        size="lg"
        footer={
          <div className="flex justify-end">
            <button
              type="button"
              className={btnPrimary}
              onClick={() => setDetailKey(null)}
            >
              بستن
            </button>
          </div>
        }
      >
        {detail && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#e7dccd] bg-white px-3.5 py-3">
                <p className="text-[10px] text-muted">مجموع خرید</p>
                <p className="mt-1 text-sm font-extrabold text-ink">
                  {afn(detail.total)}
                </p>
              </div>
              <div className="rounded-xl border border-[#e7dccd] bg-white px-3.5 py-3">
                <p className="text-[10px] text-muted">تعداد سفارش</p>
                <p className="mt-1 text-sm font-extrabold text-ink">
                  {faNum(detail.orders.length)}
                </p>
              </div>
              <div className="rounded-xl border border-[#e7dccd] bg-white px-3.5 py-3">
                <p className="text-[10px] text-muted">شهر</p>
                <p className="mt-1 text-sm font-extrabold text-ink">
                  {detail.city}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#e7dccd] bg-white px-3.5 py-3 text-xs">
              <p className="mb-1 text-[10px] text-muted">اطلاعات تماس</p>
              {detail.phone && (
                <a
                  href={`tel:${detail.phone.replace(/\s/g, "")}`}
                  className="block font-semibold text-plum hover:underline"
                  dir="ltr"
                >
                  {detail.phone}
                </a>
              )}
              <p className="mt-1 leading-6 text-muted">{detail.address}</p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#e7dccd] bg-white">
              <div className="border-b border-[#efe7dc] bg-cream/50 px-3.5 py-2.5 text-xs font-semibold text-ink">
                تاریخچه سفارش‌ها
              </div>
              <ul className="divide-y divide-[#efe7dc]">
                {[...detail.orders]
                  .sort(
                    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
                  )
                  .map((order) => {
                    const meta = STATUS_MAP[order.status];
                    const count = order.items.reduce(
                      (sum, item) => sum + item.qty,
                      0,
                    );
                    return (
                      <li
                        key={order.id}
                        className="flex flex-wrap items-center gap-2 px-3.5 py-2.5 text-xs"
                      >
                        <span className="font-mono text-[11px] font-semibold text-plum">
                          {order.code}
                        </span>
                        <span className="text-[10px] text-muted">
                          {faDate(order.createdAt)}
                        </span>
                        <span className="text-[10px] text-muted">
                          {faNum(count)} قلم
                        </span>
                        <span className="mr-auto flex items-center gap-2">
                          <Badge tone={meta.tone}>{meta.label}</Badge>
                          <span className="font-semibold text-ink">
                            {afn(order.total)}
                          </span>
                        </span>
                      </li>
                    );
                  })}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
