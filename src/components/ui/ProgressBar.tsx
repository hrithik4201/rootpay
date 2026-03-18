export function ProgressBar({
  value,
  max,
  className,
}: {
  value: number;
  max: number;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      className={[
        "h-[5px] w-4/5 rounded-full border border-(--brand) ",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className="h-[5px] rounded-full bg-(--brand) transition-[width] duration-500 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
