import { useState } from "react";
import Icon from "../components/Icon";
import { useAdminStore } from "../lib/adminStore";
import { faDate, faNum } from "../lib/utils";
import {
  Badge,
  Card,
  ConfirmDialog,
  EmptyState,
  PageHeader,
  SearchInput,
  btnGhost,
  btnPrimary,
  inputCls,
} from "./ui";

export default function SubscribersAdmin({ onToast }) {
  const { state, addSubscriber, deleteSubscriber } = useAdminStore();
  const { subscribers } = state;

  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [deleting, setDeleting] = useState(null);

  const filtered = subscribers.filter((item) => {
    const term = query.trim().toLowerCase();
    return !term || item.email.toLowerCase().includes(term);
  });

  const submit = (event) => {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      onToast("یک ایمیل معتبر وارد کنید.", "error");
      return;
    }
    const added = addSubscriber(value, "دستی");
    if (!added) {
      onToast("این ایمیل قبلاً در خبرنامه ثبت شده است.", "error");
      return;
    }
    setEmail("");
    onToast("ایمیل به خبرنامه اضافه شد.");
  };

  const exportCsv = () => {
    if (!subscribers.length) {
      onToast("فهرست خبرنامه خالی است.", "error");
      return;
    }
    const rows = [
      ["email", "created_at", "source"],
      ...subscribers.map((item) => [
        item.email,
        new Date(item.createdAt).toISOString(),
        item.source,
      ]),
    ];
    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");
    const blob = new Blob([`\ufeff${csv}`], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "dokhtava-subscribers.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onToast("فایل CSV خبرنامه دانلود شد.");
  };

  const copyAll = async () => {
    if (!subscribers.length) {
      onToast("فهرست خبرنامه خالی است.", "error");
      return;
    }
    try {
      await navigator.clipboard.writeText(
        subscribers.map((item) => item.email).join(", "),
      );
      onToast("ایمیل‌ها کپی شدند.");
    } catch {
      onToast("مرورگر اجازه دسترسی به کلیپ‌بورد نداد.", "error");
    }
  };

  return (
    <div>
      <PageHeader
        title="خبرنامه"
        description={`${faNum(subscribers.length)} ایمیل در خبرنامه ثبت شده است.`}
      >
        <button type="button" className={btnGhost} onClick={copyAll}>
          <Icon name="copy" className="h-4 w-4" />
          کپی ایمیل‌ها
        </button>
        <button type="button" className={btnPrimary} onClick={exportCsv}>
          <Icon name="download" className="h-4 w-4" />
          دریافت CSV
        </button>
      </PageHeader>

      <Card className="mb-4 p-3">
        <form
          onSubmit={submit}
          className="flex flex-col gap-2 sm:flex-row sm:items-center"
        >
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="ایمیل جدید برای خبرنامه…"
            className={`${inputCls} sm:max-w-sm`}
            dir="ltr"
            aria-label="ایمیل جدید"
          />
          <button type="submit" className={btnPrimary}>
            <Icon name="plus" className="h-4 w-4" />
            افزودن به خبرنامه
          </button>
        </form>
      </Card>

      <Card className="overflow-hidden">
        <div className="border-b border-[#efe7dc] p-3">
          <div className="sm:max-w-xs">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="جستجوی ایمیل…"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon="send"
            title="ایمیلی پیدا نشد"
            description="ایمیل‌های ثبت‌شده در خبرنامه اینجا نمایش داده می‌شوند."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-right text-xs">
              <thead className="bg-cream/60 text-muted">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">ایمیل</th>
                  <th className="px-4 py-2.5 font-semibold">منبع</th>
                  <th className="px-4 py-2.5 font-semibold">تاریخ عضویت</th>
                  <th className="px-4 py-2.5 font-semibold">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe7dc]">
                {filtered.map((item) => (
                  <tr key={item.id} className="transition hover:bg-cream/40">
                    <td className="px-4 py-3">
                      <a
                        href={`mailto:${item.email}`}
                        className="font-semibold text-ink hover:text-plum hover:underline"
                        dir="ltr"
                      >
                        {item.email}
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={item.source === "دستی" ? "gold" : "neutral"}>
                        {item.source}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-[11px] text-muted">
                      {faDate(item.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        title="حذف"
                        aria-label={`حذف ${item.email}`}
                        onClick={() => setDeleting(item)}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-[#a4433c]/40 hover:text-[#a4433c]"
                      >
                        <Icon name="trash" className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="حذف از خبرنامه"
        description={
          deleting
            ? `ایمیل ${deleting.email} از فهرست خبرنامه حذف می‌شود.`
            : ""
        }
        confirmLabel="حذف ایمیل"
        onConfirm={() => {
          if (!deleting) return;
          deleteSubscriber(deleting.id);
          onToast("ایمیل از خبرنامه حذف شد.");
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  );
}
