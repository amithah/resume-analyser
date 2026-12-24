type ProgressProps = {
  value: number;
  label?: string;
  color?: "brand" | "green" | "amber";
};

export default function Progress({
  value,
  label,
  color = "brand",
}: ProgressProps) {
  const safeValue = Math.min(100, Math.max(0, value));
  const colors = {
    brand: "bg-brand-600",
    green: "bg-emerald-500",
    amber: "bg-amber-500",
  };

  return (
    <div>
      {label && (
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">{label}</span>
          <span className="text-slate-500">{safeValue}%</span>
        </div>
      )}
      <div
        className="h-2 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safeValue}
      >
        <div
          className={`h-full rounded-full transition-all ${colors[color]}`}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
