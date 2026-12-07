"use client";

import Link from "next/link";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

export default function TicketTable({
    tickets = [],
    basePath = "/user/tickets",
    showUser = false,
}) {
    if (!tickets.length) {
        return (
            <div className="rounded-xl bg-[#0E1422] px-6 py-12 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400">
                    <svg
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                        />
                    </svg>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-200">
                    No tickets found
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                    Try adjusting your search or filter criteria, or create a new ticket.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto bg-[#0E1422]">
            <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800/80 bg-[#0B101B] font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    <tr>
                        <th className="px-5 py-3.5 font-medium">Ticket</th>
                        {showUser && (
                            <th className="px-5 py-3.5 font-medium">
                                Submitted By
                            </th>
                        )}
                        <th className="px-5 py-3.5 font-medium">Priority</th>
                        <th className="px-5 py-3.5 font-medium">Status</th>
                        <th className="px-5 py-3.5 font-medium">Created</th>
                        <th className="px-5 py-3.5 text-right font-medium">
                            Action
                        </th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-800/70">
                    {tickets.map((ticket) => (
                        <tr
                            key={ticket._id}
                            className="transition-colors hover:bg-slate-800/35"
                        >
                            <td className="px-5 py-3.5">
                                <p className="font-medium text-slate-100">
                                    {ticket.title}
                                </p>
                                <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                                    #{ticket._id?.slice(-8).toUpperCase()}
                                </p>
                            </td>

                            {showUser && (
                                <td className="px-5 py-3.5">
                                    <p className="text-sm font-medium text-slate-200">
                                        {ticket.userId?.name ||
                                            ticket.user?.name ||
                                            "Unknown user"}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {ticket.userId?.email ||
                                            ticket.user?.email ||
                                            ""}
                                    </p>
                                </td>
                            )}

                            <td className="px-5 py-3.5">
                                <PriorityBadge priority={ticket.priority} />
                            </td>

                            <td className="px-5 py-3.5">
                                <StatusBadge status={ticket.status} />
                            </td>

                            <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-slate-400 tabular-nums">
                                {ticket.createdAt
                                    ? new Date(
                                        ticket.createdAt
                                    ).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                    })
                                    : "—"}
                            </td>

                            <td className="px-5 py-3.5 text-right">
                                <Link
                                    href={`${basePath}/${ticket._id}`}
                                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-blue-400"
                                >
                                    <span>Details</span>
                                    <span aria-hidden="true">→</span>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}