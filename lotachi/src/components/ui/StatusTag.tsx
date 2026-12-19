// Three states for roadmap/status content, used instead of prose like
// "(coming soon)" scattered inline. Intentionally plain text badges, not
// pills: 2px corners at most, no border-radius-full anywhere in this
// system. "Planned" never implies anything live or built yet.
const styles = {
  now: "bg-ink-900 text-paper",
  pilot: "bg-accent text-paper",
  planned: "border border-ink-600 text-ink-600",
  // Earlier than planned: an idea being tested in conversations, with no
  // build or commitment behind it (e.g. LOTACHI Audiences).
  exploring: "border border-dashed border-ink-500 text-ink-600",
};

const labels = { now: "Now", pilot: "Pilot", planned: "Planned", exploring: "Exploring" };

export type Status = keyof typeof styles;

export function StatusTag({ status, className = "" }: { status: Status; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-[2px] px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide ${styles[status]} ${className}`}>
      {labels[status]}
    </span>
  );
}
