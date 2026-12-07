"use client";

const statusStyles = {
    Open: {
        wrapper: "border-amber-500/20 bg-amber-500/10 text-amber-400",
        dot: "bg-amber-400",
    },
    "In Progress": {
        wrapper: "border-blue-500/20 bg-blue-500/10 text-blue-400",
        dot: "bg-blue-400",
    },
    Resolved: {
        wrapper: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
        dot: "bg-emerald-400",
    },
};

export default function StatusBadge({ status = "Open" }) {
    const current = statusStyles[status] || statusStyles.Open;

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium ${current.wrapper}`}
        >
            <span className={`h-1.5 w-1.5 rounded-full ${current.dot}`} />
            {status}
        </span>
    );
}