"use client";

const priorityStyles = {
  Low: "border-slate-700 bg-slate-800/70 text-slate-300",
  Medium: "border-amber-500/20 bg-amber-500/10 text-amber-400",
  High: "border-rose-500/20 bg-rose-500/10 text-rose-400",
};

export default function PriorityBadge({ priority = "Medium" }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium ${
        priorityStyles[priority] || priorityStyles.Medium
      }`}
    >
      {priority}
    </span>
  );
}