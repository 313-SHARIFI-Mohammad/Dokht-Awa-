import { useState } from "react";
import Icon from "../components/Icon";
import { useAdminStore } from "../lib/adminStore";
import { faNum } from "../lib/utils";
import {
  Badge,
  Card,
  ConfirmDialog,
  Field,
  Modal,
  PageHeader,
  btnGhost,
  btnPrimary,
  inputCls,
} from "./ui";

export default function CategoriesAdmin({ onToast }) {
  const { state, addCategory, updateCategory, deleteCategory } =
    useAdminStore();
  const { categories, products } = state;

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ id: "", label: "" });
  const [deleting, setDeleting] = useState(null);

  const productCount = (id) =>
    products.filter((product) => product.category === id).length;

  const openNew = () => {
    setEditingId(null);
    setForm({ id: "", label: "" });
    setFormOpen(true);
  };

  const openEdit = (category) => {
    setEditingId(category.id);
    setForm({ id: category.id, label: category.label });
    setFormOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const id = form.id.trim().toLowerCase().replace(/\s+/g, "-");
    const label = form.label.trim();

    if (!label) {
      onToast("نام دسته را وارد کنید.", "error");
      return;
    }
    if (!/^[a-z0-9-]+$/.test(id)) {
      onToast("شناسه باید فقط شامل حروف انگلیسی، عدد یا خط تیره باشد.", "error");
      return;
    }
    if (id === "all") {
      onToast("شناسه «all» برای همه محصولات رزرو شده است.", "error");
      return;
    }
    if (categories.some((item) => item.id === id && item.id !== editingId)) {
      onToast("دسته‌ای با این شناسه وجود دارد.", "error");
      return;
    }

    if (editingId) {
      updateCategory(editingId, { id, label });
      onToast("دسته‌بندی به‌روزرسانی شد.");
    } else {
      addCategory({ id, label });
      onToast("دسته‌بندی جدید اضافه شد.");
    }
    setFormOpen(false);
  };

  const tryDelete = (category) => {
    const count = productCount(category.id);
    if (count > 0) {
      onToast(
        `ابتدا ${faNum(count)} محصول این دسته را به دسته دیگری منتقل کنید.`,
        "error",
      );
      return;
    }
    setDeleting(category);
  };

  return (
    <div>
      <PageHeader
        title="دسته‌بندی‌ها"
        description="دسته‌بندی‌ها هم در فیلتر فروشگاه و هم در فرم محصولات استفاده می‌شوند."
      >
        <button type="button" className={btnPrimary} onClick={openNew}>
          <Icon name="plus" className="h-4 w-4" />
          دسته جدید
        </button>
      </PageHeader>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-right text-xs">
            <thead className="bg-cream/60 text-muted">
              <tr>
                <th className="px-4 py-2.5 font-semibold">نام دسته</th>
                <th className="px-4 py-2.5 font-semibold">شناسه</th>
                <th className="px-4 py-2.5 font-semibold">تعداد محصول</th>
                <th className="px-4 py-2.5 font-semibold">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe7dc]">
              <tr className="bg-cream/30">
                <td className="px-4 py-3">
                  <span className="flex items-center gap-2 font-semibold text-ink">
                    <Icon name="layers" className="h-4 w-4 text-plum" />
                    همه محصولات
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-[11px] text-muted">
                  all
                </td>
                <td className="px-4 py-3 text-ink/70">
                  {faNum(products.length)}
                </td>
                <td className="px-4 py-3">
                  <Badge tone="neutral">سیستمی</Badge>
                </td>
              </tr>
              {categories.map((category) => (
                <tr
                  key={category.id}
                  className="transition hover:bg-cream/40"
                >
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2 font-semibold text-ink">
                      <Icon name="tag" className="h-4 w-4 text-gold" />
                      {category.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-muted">
                    {category.id}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      tone={productCount(category.id) > 0 ? "teal" : "neutral"}
                    >
                      {faNum(productCount(category.id))} محصول
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        title="ویرایش"
                        aria-label={`ویرایش ${category.label}`}
                        onClick={() => openEdit(category)}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-plum/30 hover:text-plum"
                      >
                        <Icon name="edit" className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        title="حذف"
                        aria-label={`حذف ${category.label}`}
                        onClick={() => tryDelete(category)}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-[#a4433c]/40 hover:text-[#a4433c]"
                      >
                        <Icon name="trash" className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-5 text-muted">
        <Icon name="alert" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        دسته‌ای که محصول دارد قابل حذف نیست؛ ابتدا محصولات آن را ویرایش کنید.
      </p>

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? "ویرایش دسته‌بندی" : "دسته‌بندی جدید"}
        subtitle="شناسه در فیلتر فروشگاه استفاده می‌شود."
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              className={btnGhost}
              onClick={() => setFormOpen(false)}
            >
              انصراف
            </button>
            <button type="submit" form="category-form" className={btnPrimary}>
              <Icon name="save" className="h-4 w-4" />
              ذخیره
            </button>
          </div>
        }
      >
        <form id="category-form" onSubmit={handleSubmit} className="space-y-4">
          <Field label="نام دسته">
            <input
              value={form.label}
              onChange={(event) =>
                setForm((current) => ({ ...current, label: event.target.value }))
              }
              className={inputCls}
              placeholder="کت و شلوار زنانه"
            />
          </Field>
          <Field
            label="شناسه (انگلیسی)"
            hint="در صورت تغییر، محصولات این دسته به شناسه جدید منتقل می‌شوند."
          >
            <input
              value={form.id}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  id: event.target.value,
                }))
              }
              className={inputCls}
              placeholder="women"
              dir="ltr"
            />
          </Field>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="حذف دسته‌بندی"
        description={
          deleting
            ? `دسته «${deleting.label}» حذف می‌شود. این کار قابل بازگشت نیست.`
            : ""
        }
        confirmLabel="حذف دسته"
        onConfirm={() => {
          if (!deleting) return;
          deleteCategory(deleting.id);
          onToast("دسته‌بندی حذف شد.");
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  );
}
