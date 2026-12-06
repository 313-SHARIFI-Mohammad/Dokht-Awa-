import { useState } from "react";
import Icon from "../components/Icon";
import { useAdminStore } from "../lib/adminStore";
import { faDateTime, faNum } from "../lib/utils";
import { SUBJECT_LABELS } from "./constants";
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

export default function MessagesAdmin({ onToast }) {
  const { state, markMessage, deleteMessage } = useAdminStore();
  const { messages } = state;

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [detailId, setDetailId] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const unread = messages.filter((message) => !message.read).length;
  const detail = messages.find((message) => message.id === detailId) || null;

  const filtered = messages
    .filter((message) => {
      const term = query.trim().toLowerCase();
      const matchesQuery =
        !term ||
        message.name.toLowerCase().includes(term) ||
        message.phone.toLowerCase().includes(term) ||
        message.email.toLowerCase().includes(term) ||
        message.message.toLowerCase().includes(term);
      const matchesFilter =
        filter === "all" ||
        (filter === "unread" ? !message.read : message.read);
      return matchesQuery && matchesFilter;
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const openDetail = (message) => {
    setDetailId(message.id);
    if (!message.read) markMessage(message.id, true);
  };

  return (
    <div>
      <PageHeader
        title="پیام‌ها"
        description={`${faNum(messages.length)} پیام از فرم تماس؛ ${faNum(
          unread,
        )} خوانده‌نشده.`}
      >
        <div className="w-full sm:w-64">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="نام، شماره یا متن پیام…"
          />
        </div>
      </PageHeader>

      <div className="mb-4 flex gap-1.5">
        {[
          ["all", "همه", messages.length],
          ["unread", "خوانده‌نشده", unread],
          ["read", "خوانده‌شده", messages.length - unread],
        ].map(([id, label, count]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={
              filter === id
                ? "rounded-full bg-plum px-3.5 py-1.5 text-[11px] font-semibold text-white"
                : "rounded-full border border-[#e2d6c6] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-ink/70 transition hover:border-plum/30"
            }
          >
            {label} ({faNum(count)})
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon="mail"
            title="پیامی پیدا نشد"
            description="پیام‌های جدید از فرم تماس فروشگاه اینجا نمایش داده می‌شوند."
          />
        ) : (
          <div className="divide-y divide-[#efe7dc]">
            {filtered.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col gap-2 px-4 py-3 transition hover:bg-cream/40 sm:flex-row sm:items-center ${
                  message.read ? "" : "bg-gold/[0.04]"
                }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      message.read ? "bg-ink/15" : "bg-gold"
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p
                        className={`text-xs ${
                          message.read
                            ? "font-medium text-ink/75"
                            : "font-bold text-ink"
                        }`}
                      >
                        {message.name}
                      </p>
                      <Badge tone="neutral">
                        {SUBJECT_LABELS[message.subject]}
                      </Badge>
                      {!message.read && (
                        <span className="text-[9px] font-bold text-gold">
                          جدید
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-1 text-[11px] leading-5 text-muted">
                      {message.message}
                    </p>
                    <p className="mt-1 flex flex-wrap gap-2 text-[10px] text-muted">
                      <span dir="ltr">{message.phone}</span>
                      {message.email && <span dir="ltr">{message.email}</span>}
                      <span>{faDateTime(message.createdAt)}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 self-end sm:self-center">
                  <button
                    type="button"
                    aria-label={`مشاهده پیام ${message.name}`}
                    title="مشاهده"
                    onClick={() => openDetail(message)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-plum/30 hover:text-plum"
                  >
                    <Icon name="eye" className="h-3.5 w-3.5" />
                  </button>
                  {message.email && (
                    <a
                      href={`mailto:${message.email}?subject=${encodeURIComponent(
                        "پاسخ به پیام شما — دوخت‌آوا",
                      )}`}
                      aria-label={`پاسخ به ${message.name}`}
                      title="پاسخ با ایمیل"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-plum/30 hover:text-plum"
                    >
                      <Icon name="mail" className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    aria-label={`حذف پیام ${message.name}`}
                    title="حذف"
                    onClick={() => setDeleting(message)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-[#a4433c]/40 hover:text-[#a4433c]"
                  >
                    <Icon name="trash" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetailId(null)}
        title={detail ? `پیام ${detail.name}` : "پیام"}
        subtitle={detail ? faDateTime(detail.createdAt) : undefined}
        size="md"
        footer={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                type="button"
                className={btnGhost}
                onClick={() => {
                  if (!detail) return;
                  markMessage(detail.id, !detail.read);
                  onToast(
                    detail.read
                      ? "پیام به حالت خوانده‌نشده برگشت."
                      : "پیام خوانده‌شده شد.",
                    "info",
                  );
                }}
              >
                <Icon name="bell" className="h-4 w-4" />
                {detail?.read ? "علامت خوانده‌نشده" : "علامت خوانده‌شده"}
              </button>
              <button
                type="button"
                className={btnGhost}
                onClick={() => {
                  setDeleting(detail);
                  setDetailId(null);
                }}
              >
                <Icon name="trash" className="h-4 w-4" />
                حذف
              </button>
            </div>
            {detail?.email ? (
              <a
                href={`mailto:${detail.email}?subject=${encodeURIComponent(
                  "پاسخ به پیام شما — دوخت‌آوا",
                )}`}
                className={btnPrimary}
              >
                <Icon name="send" className="h-4 w-4" />
                پاسخ با ایمیل
              </a>
            ) : (
              <button type="button" className={btnPrimary} onClick={() => setDetailId(null)}>
                بستن
              </button>
            )}
          </div>
        }
      >
        {detail && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="gold">{SUBJECT_LABELS[detail.subject]}</Badge>
              <Badge tone={detail.read ? "neutral" : "gold"} dot>
                {detail.read ? "خوانده‌شده" : "جدید"}
              </Badge>
            </div>

            <div className="grid gap-2 rounded-xl border border-[#e7dccd] bg-white px-3.5 py-3 text-xs sm:grid-cols-2">
              <div>
                <p className="text-[10px] text-muted">نام</p>
                <p className="mt-0.5 font-semibold text-ink">{detail.name}</p>
              </div>
              <div>
                <p className="text-[10px] text-muted">شماره تماس</p>
                <a
                  href={`tel:${detail.phone.replace(/\s/g, "")}`}
                  className="mt-0.5 block font-semibold text-plum hover:underline"
                  dir="ltr"
                >
                  {detail.phone}
                </a>
              </div>
              <div>
                <p className="text-[10px] text-muted">ایمیل</p>
                {detail.email ? (
                  <a
                    href={`mailto:${detail.email}`}
                    className="mt-0.5 block font-semibold text-plum hover:underline"
                    dir="ltr"
                  >
                    {detail.email}
                  </a>
                ) : (
                  <p className="mt-0.5 text-muted">ثبت نشده</p>
                )}
              </div>
              <div>
                <p className="text-[10px] text-muted">تاریخ</p>
                <p className="mt-0.5 font-semibold text-ink">
                  {faDateTime(detail.createdAt)}
                </p>
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-[10px] font-semibold text-muted">
                متن پیام
              </p>
              <p className="whitespace-pre-wrap rounded-xl border border-[#e7dccd] bg-white px-3.5 py-3 text-xs leading-7 text-ink/80">
                {detail.message}
              </p>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="حذف پیام"
        description={
          deleting
            ? `پیام «${deleting.name}» برای همیشه حذف می‌شود.`
            : ""
        }
        confirmLabel="حذف پیام"
        onConfirm={() => {
          if (!deleting) return;
          deleteMessage(deleting.id);
          onToast("پیام حذف شد.");
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  );
}
