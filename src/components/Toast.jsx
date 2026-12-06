import Icon from "./Icon";

export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4"
    >
      <div className="animate-toast flex items-center gap-3 rounded-2xl bg-[#2b2124] px-5 py-3.5 text-sm font-semibold text-white shadow-2xl shadow-black/30">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal text-white">
          <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
        </span>
        {message}
      </div>
    </div>
  );
}
