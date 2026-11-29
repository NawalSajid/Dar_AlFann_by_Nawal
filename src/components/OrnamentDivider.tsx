export default function OrnamentDivider({
  align = "center",
}: {
  align?: "center" | "left";
}) {
  return (
    <div
      className={`flex max-w-xs items-center gap-3 py-2 text-accent ${
        align === "center" ? "mx-auto" : ""
      }`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-border" />
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect
          x="4"
          y="4"
          width="14"
          height="14"
          stroke="currentColor"
          strokeWidth="1"
        />
        <rect
          x="4"
          y="4"
          width="14"
          height="14"
          stroke="currentColor"
          strokeWidth="1"
          transform="rotate(45 11 11)"
        />
      </svg>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
