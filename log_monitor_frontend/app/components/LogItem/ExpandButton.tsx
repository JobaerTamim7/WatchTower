export function ExpandButton({
  expanded,
  onClick,
}: {
  expanded: boolean;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={expanded ? "Collapse log" : "Expand log"}
      onClick={onClick}
      className="text-white bg-zinc-700 px-2 rounded-md hover:bg-zinc-500 transition font-semibold text-sm"
    >
      {expanded ? "−" : "+"}
    </button>
  );
}
