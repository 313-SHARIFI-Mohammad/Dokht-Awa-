import { useEffect, useState } from "react";
import Icon from "./Icon";
import { cn } from "../lib/utils";
import { useAdminStore } from "../lib/adminStore";

export default function FloatingActions() {
  const { state } = useAdminStore();
  const contact = state.settings.contact;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 left-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:left-6">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="بازگشت به بالا"
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-plum shadow-lg transition-all duration-300 hover:bg-plum hover:text-white",
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <Icon name="chevronDown" className="h-5 w-5 rotate-180" />
      </button>

      <a
        href={contact.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="گفتگو در واتس‌اپ"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl shadow-[#25d366]/30 transition-transform hover:scale-105"
      >
        <Icon name="whatsapp" className="relative h-6 w-6" />
      </a>
    </div>
  );
}
