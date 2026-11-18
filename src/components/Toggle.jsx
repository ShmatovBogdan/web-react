export default function Toggle({
  pressed,
  onToggle,
  onLabel = 'Compact ON',
  offLabel = 'Compact OFF'
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface p-4">
      <span className="text-sm font-medium text-text">
        {pressed ? onLabel : offLabel}
      </span>
      <button
        type="button"
        aria-pressed={pressed}
        onClick={() => onToggle(!pressed)}
        className="rounded-md border border-border bg-table-heading px-4 py-2 text-sm font-medium text-text transition-colors hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
      >
        Перемкнути
      </button>
    </div>
  );
}