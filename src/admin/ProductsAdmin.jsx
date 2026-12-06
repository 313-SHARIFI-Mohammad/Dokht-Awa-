import { useState } from "react";
import Icon from "../components/Icon";
import { useAdminStore } from "../lib/adminStore";
import { afn, faNum } from "../lib/utils";
import {
  Badge,
  Card,
  ConfirmDialog,
  EmptyState,
  Field,
  Modal,
  PageHeader,
  SearchInput,
  Toggle,
  btnGhost,
  btnPrimary,
  inputCls,
  selectCls,
  textareaCls,
} from "./ui";

function blankProduct(categoryId) {
  return {
    name: "",
    category: categoryId || "men",
    price: "",
    oldPrice: "",
    tag: "",
    rating: "4.8",
    reviews: "0",
    image: "",
    position: "center",
    sizes: "S, M, L",
    stock: "10",
    active: true,
    desc: "",
  };
}

export default function ProductsAdmin({ onToast }) {
  const { state, addProduct, updateProduct, deleteProduct, duplicateProduct } =
    useAdminStore();
  const { products, categories } = state;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(blankProduct());
  const [deleting, setDeleting] = useState(null);

  const filtered = products.filter((product) => {
    const term = query.trim().toLowerCase();
    const matchesQuery =
      !term ||
      product.name.toLowerCase().includes(term) ||
      product.id.toLowerCase().includes(term);
    const matchesCategory = category === "all" || product.category === category;
    const matchesStatus =
      status === "all" ||
      (status === "active" ? product.active !== false : product.active === false);
    return matchesQuery && matchesCategory && matchesStatus;
  });

  const categoryName = (id) =>
    categories.find((item) => item.id === id)?.label ?? "بدون دسته";

  const openNew = () => {
    setEditingId(null);
    setForm(blankProduct(categories[0]?.id));
    setFormOpen(true);
  };

  const openEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      oldPrice: product.oldPrice ? String(product.oldPrice) : "",
      tag: product.tag || "",
      rating: String(product.rating ?? 4.8),
      reviews: String(product.reviews ?? 0),
      image: product.image || "",
      position: product.position || "center",
      sizes: (product.sizes || []).join("، "),
      stock: String(product.stock ?? 0),
      active: product.active !== false,
      desc: product.desc || "",
    });
    setFormOpen(true);
  };

  const setField = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const price = Number(form.price);
    const sizes = form.sizes
      .split(/[,،]/)
      .map((size) => size.trim())
      .filter(Boolean);

    if (!name) {
      onToast("نام محصول را وارد کنید.", "error");
      return;
    }
    if (!Number.isFinite(price) || price <= 0) {
      onToast("قیمت معتبر وارد کنید.", "error");
      return;
    }
    if (sizes.length === 0) {
      onToast("حداقل یک سایز وارد کنید.", "error");
      return;
    }

    const fallbackImage =
      products.find((item) => item.category === form.category)?.image ||
      products[0]?.image ||
      "";
    const stock = Math.max(0, Math.round(Number(form.stock) || 0));
    const payload = {
      name,
      category: form.category,
      price,
      oldPrice: form.oldPrice ? Number(form.oldPrice) || null : null,
      tag: form.tag.trim(),
      rating: Number(form.rating) || 4.8,
      reviews: Math.max(0, Math.round(Number(form.reviews) || 0)),
      image: form.image.trim() || fallbackImage,
      position: form.position.trim() || "center",
      sizes,
      stock,
      active: form.active,
      desc: form.desc.trim(),
    };

    if (editingId) {
      updateProduct(editingId, payload);
      onToast("محصول با موفقیت به‌روزرسانی شد.");
    } else {
      addProduct({ ...payload, id: `p-${Date.now()}` });
      onToast("محصول جدید اضافه شد.");
    }
    setFormOpen(false);
  };

  const toggleActive = (product) => {
    updateProduct(product.id, { active: product.active === false });
    onToast(
      product.active === false
        ? "محصول در فروشگاه فعال شد."
        : "محصول از فروشگاه مخفی شد.",
      "info",
    );
  };

  return (
    <div>
      <PageHeader
        title="محصولات"
        description={`${faNum(products.length)} محصول در فروشگاه ثبت شده است.`}
      >
        <button type="button" className={btnPrimary} onClick={openNew}>
          <Icon name="plus" className="h-4 w-4" />
          محصول جدید
        </button>
      </PageHeader>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-2 border-b border-[#efe7dc] p-3 sm:flex-row sm:items-center">
          <div className="w-full sm:max-w-xs">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="نام یا شناسه محصول…"
            />
          </div>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={`${selectCls} sm:w-40`}
            aria-label="فیلتر دسته‌بندی"
          >
            <option value="all">همه دسته‌ها</option>
            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className={`${selectCls} sm:w-32`}
            aria-label="فیلتر وضعیت"
          >
            <option value="all">همه وضعیت‌ها</option>
            <option value="active">فعال</option>
            <option value="inactive">غیرفعال</option>
          </select>
          <span className="mr-auto text-[11px] text-muted">
            {faNum(filtered.length)} نتیجه
          </span>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon="box"
            title="محصولی پیدا نشد"
            description="فیلترها را تغییر دهید یا محصول جدیدی اضافه کنید."
            action={
              <button type="button" className={btnGhost} onClick={openNew}>
                <Icon name="plus" className="h-4 w-4" />
                افزودن محصول
              </button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-right text-xs">
              <thead className="bg-cream/60 text-muted">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">محصول</th>
                  <th className="px-4 py-2.5 font-semibold">دسته</th>
                  <th className="px-4 py-2.5 font-semibold">قیمت</th>
                  <th className="px-4 py-2.5 font-semibold">موجودی</th>
                  <th className="px-4 py-2.5 font-semibold">وضعیت</th>
                  <th className="px-4 py-2.5 font-semibold">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe7dc]">
                {filtered.map((product) => (
                  <tr key={product.id} className="transition hover:bg-cream/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt=""
                          loading="lazy"
                          className="h-12 w-10 shrink-0 rounded-lg object-cover ring-1 ring-[#e7dccd]"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-ink">
                            {product.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-muted">
                            {product.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ink/70">
                      {categoryName(product.category)}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-ink">
                        {afn(product.price)}
                      </p>
                      {product.oldPrice > 0 && (
                        <p className="mt-0.5 text-[10px] text-muted line-through">
                          {afn(product.oldPrice)}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        tone={
                          product.stock === 0
                            ? "red"
                            : product.stock <= 5
                              ? "gold"
                              : "neutral"
                        }
                      >
                        {product.stock === 0
                          ? "ناموجود"
                          : `${faNum(product.stock)} عدد`}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Toggle
                          checked={product.active !== false}
                          onChange={() => toggleActive(product)}
                          label={`وضعیت ${product.name}`}
                        />
                        <span className="text-[10px] text-muted">
                          {product.active !== false ? "فعال" : "غیرفعال"}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          title="ویرایش"
                          aria-label={`ویرایش ${product.name}`}
                          onClick={() => openEdit(product)}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-plum/30 hover:text-plum"
                        >
                          <Icon name="edit" className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          title="کپی"
                          aria-label={`کپی ${product.name}`}
                          onClick={() => {
                            duplicateProduct(product.id);
                            onToast("نسخه کپی ساخته شد و غیرفعال است.");
                          }}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2d6c6] bg-white text-muted transition hover:border-plum/30 hover:text-plum"
                        >
                          <Icon name="copy" className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          title="حذف"
                          aria-label={`حذف ${product.name}`}
                          onClick={() => setDeleting(product)}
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
        )}
      </Card>

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? "ویرایش محصول" : "محصول جدید"}
        subtitle={
          editingId
            ? "تغییرات بلافاصله در فروشگاه اعمال می‌شود."
            : "اطلاعات محصول را کامل کنید."
        }
        size="lg"
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              className={btnGhost}
              onClick={() => setFormOpen(false)}
            >
              انصراف
            </button>
            <button
              type="submit"
              form="product-form"
              className={btnPrimary}
            >
              <Icon name="save" className="h-4 w-4" />
              {editingId ? "ذخیره تغییرات" : "افزودن محصول"}
            </button>
          </div>
        }
      >
        <form
          id="product-form"
          onSubmit={handleSubmit}
          className="grid gap-4 sm:grid-cols-2"
        >
          <Field label="نام محصول" className="sm:col-span-2">
            <input
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              className={inputCls}
              placeholder="تکس مردانه کلاسیک"
            />
          </Field>

          <Field label="دسته‌بندی">
            <select
              value={form.category}
              onChange={(event) => setField("category", event.target.value)}
              className={selectCls}
            >
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="برچسب" hint="مثل: جدید، پرفروش، محدود">
            <input
              value={form.tag}
              onChange={(event) => setField("tag", event.target.value)}
              className={inputCls}
              placeholder="جدید"
            />
          </Field>

          <Field label="قیمت (افغانی)">
            <input
              type="number"
              min="0"
              step="any"
              value={form.price}
              onChange={(event) => setField("price", event.target.value)}
              className={inputCls}
              placeholder="4200"
            />
          </Field>

          <Field label="قیمت قبل از تخفیف" hint="اختیاری">
            <input
              type="number"
              min="0"
              step="any"
              value={form.oldPrice}
              onChange={(event) => setField("oldPrice", event.target.value)}
              className={inputCls}
              placeholder="5200"
            />
          </Field>

          <Field label="موجودی">
            <input
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={(event) => setField("stock", event.target.value)}
              className={inputCls}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="امتیاز">
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={form.rating}
                onChange={(event) => setField("rating", event.target.value)}
                className={inputCls}
              />
            </Field>
            <Field label="تعداد نظر">
              <input
                type="number"
                min="0"
                step="1"
                value={form.reviews}
                onChange={(event) => setField("reviews", event.target.value)}
                className={inputCls}
              />
            </Field>
          </div>

          <Field
            label="آدرس تصویر"
            hint="لینک کامل تصویر؛ اگر خالی بماند از تصویر هم‌دسته استفاده می‌شود."
            className="sm:col-span-2"
          >
            <input
              value={form.image}
              onChange={(event) => setField("image", event.target.value)}
              className={inputCls}
              placeholder="https://…"
              dir="ltr"
            />
          </Field>

          <Field label="موقعیت تصویر" hint="مثل center یا 50% 20%">
            <input
              value={form.position}
              onChange={(event) => setField("position", event.target.value)}
              className={inputCls}
              dir="ltr"
            />
          </Field>

          <Field label="سایزها" hint="با ویرگول جدا کنید">
            <input
              value={form.sizes}
              onChange={(event) => setField("sizes", event.target.value)}
              className={inputCls}
              placeholder="S، M، L، XL"
            />
          </Field>

          <Field
            label="توضیحات"
            hint="در پنجره جزئیات محصول نمایش داده می‌شود."
            className="sm:col-span-2"
          >
            <textarea
              value={form.desc}
              onChange={(event) => setField("desc", event.target.value)}
              className={textareaCls}
              placeholder="جنس پارچه، جزئیات دوخت و نکات نگهداری…"
            />
          </Field>

          <div className="flex items-center justify-between rounded-xl border border-[#e7dccd] bg-white/70 px-3.5 py-3 sm:col-span-2">
            <div>
              <p className="text-xs font-semibold text-ink">
                نمایش در فروشگاه
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                محصول غیرفعال در فروشگاه دیده نمی‌شود.
              </p>
            </div>
            <Toggle
              checked={form.active}
              onChange={(value) => setField("active", value)}
              label="نمایش محصول"
            />
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="حذف محصول"
        description={
          deleting
            ? `محصول «${deleting.name}» برای همیشه حذف می‌شود. این کار قابل بازگشت نیست.`
            : ""
        }
        confirmLabel="حذف محصول"
        onConfirm={() => {
          if (!deleting) return;
          deleteProduct(deleting.id);
          onToast("محصول حذف شد.");
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  );
}
