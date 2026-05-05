import { trustStrip } from "@/content/site";

export function TrustStrip() {
  return (
    <div className="border-b border-gt-warm-200 bg-white py-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 sm:justify-between sm:px-6">
        {trustStrip.items.map((item) => (
          <div key={item.label + item.note} className="text-center sm:text-left">
            <p className="font-display text-sm font-semibold text-gt-teal-900">{item.label}</p>
            <p className="text-xs text-gt-muted">{item.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
