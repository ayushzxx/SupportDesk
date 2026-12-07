"use client";

import Link from "next/link";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

export default function TicketCard({ ticket, basePath = "/user/tickets" }) {
    return (
        <Link
            href={`${basePath}/${ticket._id}`}
            className="group block rounded-xl border border-slate-800/90 bg-[#0E1422] p-5 transition-colors hover:border-slate-700 hover:bg-[#12192A]"
        >
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                    <span className="inline-block rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                        #{ticket._id?.slice(-8).toUpperCase()}
                    </span>
                    <h3 className="mt-2 truncate text-sm font-semibold text-white transition-colors group-hover:text-blue-400 sm:text-base">
                        {ticket.title}
                    </h3>
                </div>

                <PriorityBadge priority={ticket.priority} />
            </div>

            <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {ticket.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/70 pt-3.5">
                <StatusBadge status={ticket.status} />
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {ticket.createdAt
                        ? new Date(ticket.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                          })
                        : "—"}
                </span>
            </div>
        </Link>
    );
}