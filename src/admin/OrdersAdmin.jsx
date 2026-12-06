import { useState } from "react";
import Icon from "../components/Icon";
import { useAdminStore } from "../lib/adminStore";
import { afn, faDateTime, faNum } from "../lib/utils";
import {
  ORDER_STATUSES,
  STATUS_MAP,
  STATUS_TONES,
} from "./constants";
import {
  Badge,
  Card,
  ConfirmDialog,
  EmptyState,
  Modal,
  PageHeader,
  SearchInput,
  btnGhost,
  btnPrimary,
} from "./ui";

export default function OrdersAdmin({ onToast }) {
  const { state, updateOrderStatus, deleteOrder } = useAdminStore();
  const { orders } = state;

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [detailId, setDetailId] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const detail = orders.find((order) => order.id === detailId) || null;

  const filtered = orders.filter((order) => {
    const term = query.trim().toLowerCase();
    const matchesQuery =
      !term ||
      order.code.toLowerCase().includes(term) ||
      order.customer.name.toLowerCase().includes(term) ||
      order.customer.phone.toLowerCase().includes(term);
    const matchesStatus = status === "all" || order.status === status;
    return matchesQuery && matchesStatus;
  });

  const changeStatus = (order, nextStatus) => {
    updateOrderStatus(order.id, nextStatus);
    onToast(`وضعیت سفارش ${order.code} به «${STATUS_MAP[nextStatus].label}» تغییر کرد.`);
  };

  return (
    <div>
      <PageHeader
        title="سفارش‌ها"
        description={`${faNum(orders.length)} سفارش ثبت شده؛ ${faNum(
          orders.filter((order) => order.status === "new").length,
        )} سفارش جدید.`}
      >
        <div className="w-full sm:w-64">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="کد سفارش، نام یا شماره…"
          />
        </div>
      </PageHeader>

      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setStatus("all")}
          className={
            status === "all"
              ? "shrink-0 rounded-full bg-plum px-3.5 py-1.5 text-[11px] font-semibold text-white"
              : "shrink-0 rounded-full border border-[#e2d6c6] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-ink/70 transition hover:border-plum/30"
          }
        >
          همه ({faNum(orders.length)})
        </button>
        {ORDER_STATUSES.map((item) => {
          const count = orders.filter((order) => order.status === item.id).length;
          const active = status === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStatus(item.id)}
              className={
                active
                  ? "shrink-0 rounded-full bg-plum px-3.5 py-1.5 text-[11px] font-semibold text-white"
                  : "shrink-0 rounded-full border border-[#e2d6c6] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-ink/70 transition hover:border-plum/30"
              }
            >
              {item.label} ({faNum(count)})
            </button>
          );
        })}
      </div>

      <Card className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon="cart"
            title="سفارشی پیدا نشد"
            description="عبارت جستجو یا فیلتر وضعیت را تغییر دهید."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-right text-xs">
              <thead className="bg-cream/60 text-muted">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">کد سفارش</th>
                  <th className="px-4 py-2.5 font-semibold">مشتری</th>
                  <th className="px-4 py-2.5 font-semibold">تاریخ</th>
                  <th className="px-4 py-2.5 font-semibold">اقلام</th>
                  <th className="px-4 py-2.5 font-semibold">مبلغ کل</th>
                  <th className="px-4 py-2.5 font-semibold">وضعیت</th>
                  <th className="px-4 py-2.5 font-semibold">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe7dc]">
                {filtered.map((order) => {
                  const meta = STATUS_MAP[order.status];
                  const count = order.items.reduce(
                    (sum, item) => sum + item.qty,
                    0,
                  );
                  return (
                    <tr key={order.id} className="transition hover:bg-cream/40">
                      <td className="px-4 py-3 font-mono text-[11px] font-semibold text-plum">
                        {order.code}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-ink">
                          {order.customer.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-muted" dir="ltr">
                          {order.customer.phone}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-muted">
                        {faDateTime(order.createdAt)}
                      </td>
                      <td className="px-4 py-3 text-ink/70">
                        {faNum(count)} عدد
                      </td>
                      <td className="px-4 py-3 font-semibold text-ink">
                        {afn(order.total)}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={order.status}
                          onChange={(event) =>
                            changeStatus(order, event.target.value)
                          }
                          aria-label={`وضعیت سفارش ${order.code}`}
                          className={`cursor-pointer rounded-full border-0 px-2.5 py-1.5 text-[11px] font-semibold ring-1 ring-inset outline-none ${STATUS_TONES[meta.tone]}`}
                        >
                          {ORDER_STATUSES.map((item) => (
                            <option
                              key={item.id}
                              value={item.id}
                              className="bg-white text-ink"
                            >
                              {item.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            title="مشاهده جزئیات"
                            aria-label={`مشاهده سفارش ${order.code}`}
                            onClick={() => setDetailId(order.id)}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-plum/30 hover:text-plum"
                          >
                            <Icon name="eye" className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            title="حذف"
                            aria-label={`حذف سفارش ${order.code}`}
                            onClick={() => setDeleting(order)}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-[#a4433c]/40 hover:text-[#a4433c]"
                          >
                            <Icon name="trash" className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetailId(null)}
        title={detail ? `سفارش ${detail.code}` : "سفارش"}
        subtitle={
          detail ? `ثبت شده در ${faDateTime(detail.createdAt)}` : undefined
        }
        size="lg"
        footer={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              className={btnGhost}
              onClick={() => {
                setDeleting(detail);
                setDetailId(null);
              }}
            >
              <Icon name="trash" className="h-4 w-4" />
              حذف سفارش
            </button>
            <button
              type="button"
              className={btnPrimary}
              onClick={() => setDetailId(null)}
            >
              بستن
            </button>
          </div>
        }
      >
        {detail && (
          <div className="space-y-5">
            <div>
              <p className="mb-2 text-xs font-semibold text-ink/80">
                تغییر وضعیت سفارش
              </p>
              <div className="flex flex-wrap gap-1.5">
                {ORDER_STATUSES.map((item) => {
                  const active = detail.status === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => changeStatus(detail, item.id)}
                      className={
                        active
                          ? `rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 ring-inset ${STATUS_TONES[item.tone]}`
                          : "rounded-full border border-[#e2d6c6] bg-white px-3 py-1.5 text-[11px] font-semibold text-ink/60 transition hover:border-plum/30"
                      }
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
              <div className="overflow-hidden rounded-xl border border-[#e7dccd] bg-white">
                <div className="border-b border-[#efe7dc] bg-cream/50 px-3.5 py-2.5 text-xs font-semibold text-ink">
                  اقلام سفارش
                </div>
                <ul className="divide-y divide-[#efe7dc]">
                  {detail.items.map((item, index) => (
                    <li
                      key={`${item.id}-${index}`}
                      className="flex items-center gap-3 px-3.5 py-2.5"
                    >
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="h-12 w-10 rounded-lg object-cover ring-1 ring-[#e7dccd]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-muted">
                          سایز {item.size} · {faNum(item.qty)} عدد
                        </p>
                      </div>
                      <p className="text-xs font-semibold text-ink">
                        {afn(item.price * item.qty)}
                      </p>
                    </li>
                  ))}
                  {detail.items.length === 0 && (
                    <li className="px-3.5 py-6 text-center text-xs text-muted">
                      قلمی برای این سفارش ثبت نشده است.
                    </li>
                  )}
                </ul>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-[#e7dccd] bg-white px-3.5 py-3">
                  <p className="mb-2 text-xs font-semibold text-ink">
                    اطلاعات مشتری
                  </p>
                  <p className="text-xs font-semibold text-ink/80">
                    {detail.customer.name}
                  </p>
                  {detail.customer.phone && (
                    <a
                      href={`tel:${detail.customer.phone.replace(/\s/g, "")}`}
                      className="mt-1 block text-[11px] text-plum hover:underline"
                      dir="ltr"
                    >
                      {detail.customer.phone}
                    </a>
                  )}
                  <p className="mt-1 text-[11px] leading-5 text-muted">
                    {detail.customer.city}
                    <br />
                    {detail.customer.address}
                  </p>
                </div>

                <div className="rounded-xl border border-[#e7dccd] bg-white px-3.5 py-3 text-xs">
                  <div className="flex items-center justify-between py-0.5">
                    <span className="text-muted">جمع اقلام</span>
                    <span className="font-semibold text-ink">
                      {afn(detail.subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-0.5">
                    <span className="text-muted">ارسال</span>
                    <span className="font-semibold text-ink">
                      {detail.shipping ? afn(detail.shipping) : "رایگان"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between border-t border-dashed border-[#e7dccd] pt-2">
                    <span className="font-semibold text-ink">مبلغ کل</span>
                    <span className="text-sm font-extrabold text-plum">
                      {afn(detail.total)}
                    </span>
                  </div>
                </div>

                <div>
                  <Badge tone={STATUS_MAP[detail.status].tone}>
                    {STATUS_MAP[detail.status].label}
                  </Badge>
                </div>
              </div>
            </div>

            {detail.note && (
              <div className="rounded-xl border border-gold/25 bg-gold/10 px-3.5 py-2.5 text-[11px] leading-6 text-[#7a5324]">
                <span className="font-semibold">یادداشت: </span>
                {detail.note}
              </div>
            )}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="حذف سفارش"
        description={
          deleting
            ? `سفارش ${deleting.code} برای همیشه حذف می‌شود. این کار قابل بازگشت نیست.`
            : ""
        }
        confirmLabel="حذف سفارش"
        onConfirm={() => {
          if (!deleting) return;
          deleteOrder(deleting.id);
          onToast("سفارش حذف شد.");
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  );
}
