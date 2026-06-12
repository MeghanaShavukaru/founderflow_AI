export function Field({ label, children }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      <span>{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  "min-h-10 rounded-md border border-stone-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-fern focus:ring-2 focus:ring-fern/20";
