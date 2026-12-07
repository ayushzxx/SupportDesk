export default function StatsCards({ stats = [] }) {
  const getAccent = (label = "") => {
    const key = label.toLowerCase();
    if (key.includes("open")) {
      return {
        dot: "bg-amber-400",
        ring: "ring-amber-400/20",
        hover: "hover:border-amber-500/30",
      };
    }
    if (key.includes("progress")) {
      return {
        dot: "bg-blue-400",
        ring: "ring-blue-400/20",
        hover: "hover:border-blue-500/30",
      };
    }
    if (key.includes("resolved") || key.includes("closed")) {
      return {
        dot: "bg-emerald-400",
        ring: "ring-emerald-400/20",
        hover: "hover:border-emerald-500/30",
      };
    }
    if (key.includes("high") || key.includes("urgent")) {
      return {
        dot: "bg-rose-400",
        ring: "ring-rose-400/20",
        hover: "hover:border-rose-500/30",
      };
    }
    return {
      dot: "bg-slate-400",
      ring: "ring-slate-400/20",
      hover: "hover:border-slate-700",
    };
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const accent = getAccent(stat.label);
        const dotClass = stat.dot || accent.dot;
        const formattedValue =
          typeof stat.value === "number"
            ? String(stat.value).padStart(2, "0")
            : stat.value;

        return (
          <div
            key={stat.label}
            className={`group relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#0E1422] p-5 transition-colors ${accent.hover}`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-400">
                {stat.label}
              </p>

              {stat.icon ? (
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-800 bg-[#090D16] text-xs text-slate-300">
                  {stat.icon}
                </span>
              ) : (
                <span
                  className={`h-2 w-2 rounded-full ring-4 ${dotClass} ${accent.ring}`}
                />
              )}
            </div>

            <p className="mt-3 font-mono text-3xl font-semibold tracking-tight text-white tabular-nums">
              {formattedValue}
            </p>

            {stat.description && (
              <p className="mt-1.5 text-xs text-slate-500">
                {stat.description}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}