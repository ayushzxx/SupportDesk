"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import StatsCards from "@/components/dashboard/StatsCards";
import StatusBadge from "@/components/tickets/StatusBadge";
import PriorityBadge from "@/components/tickets/PriorityBadge";
import { adminTicketService } from "@/services/adminTicketService";

export default function AdminDashboard() {
    const [stats, setStats] = useState([]);
    const [recentTickets, setRecentTickets] = useState([]);
    const [highPriorityCount, setHighPriorityCount] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadDashboard = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const [dashboardResponse, ticketsResponse] = await Promise.all([
                adminTicketService.getDashboard(),
                adminTicketService.getAll(),
            ]);

            const dashboardStats = dashboardResponse.stats;

            if (!dashboardStats) {
                throw new Error("Dashboard statistics not found.");
            }

            const formattedStats = [
                {
                    label: "Total Tickets",
                    value: dashboardStats.totalTickets ?? 0,
                    dot: "bg-slate-400",
                    description: "All submitted tickets",
                },
                {
                    label: "Open Tickets",
                    value: dashboardStats.openTickets ?? 0,
                    dot: "bg-amber-400",
                    description: "Waiting for triage",
                },
                {
                    label: "In Progress",
                    value: dashboardStats.inProgressTickets ?? 0,
                    dot: "bg-blue-400",
                    description: "Currently being investigated",
                },
                {
                    label: "Resolved",
                    value: dashboardStats.resolvedTickets ?? 0,
                    dot: "bg-emerald-400",
                    description: "Successfully closed",
                },
            ];

            setStats(formattedStats);

            const tickets = ticketsResponse.tickets || [];

            const activeHighPriority = tickets.filter(
                (t) => t.priority === "High" && t.status !== "Resolved"
            ).length;
            setHighPriorityCount(
                dashboardStats.highPriorityTickets ?? activeHighPriority
            );

            setRecentTickets(
                [...tickets]
                    .sort(
                        (a, b) =>
                            new Date(b.createdAt).getTime() -
                            new Date(a.createdAt).getTime()
                    )
                    .slice(0, 5)
            );
        } catch (err) {
            setError(err.message || "Unable to load dashboard.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadDashboard();
    }, [loadDashboard]);

    if (loading) {
        return (
            <div className="min-h-screen space-y-6 bg-[#090D16] text-slate-100">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center">
                    <div className="space-y-2">
                        <div className="h-7 w-52 animate-pulse rounded bg-slate-800" />
                        <div className="h-4 w-72 animate-pulse rounded bg-slate-800/70" />
                    </div>
                    <div className="flex gap-3">
                        <div className="h-9 w-24 animate-pulse rounded-md bg-slate-800" />
                        <div className="h-9 w-32 animate-pulse rounded-md bg-slate-800" />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[...Array(4)].map((_, idx) => (
                        <div
                            key={idx}
                            className="h-28 animate-pulse rounded-xl border border-slate-800/90 bg-[#0E1422] p-5"
                        />
                    ))}
                </div>

                <div className="h-64 animate-pulse rounded-xl border border-slate-800/90 bg-[#0E1422]" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#090D16] text-slate-100">
                <div className="flex items-center justify-between rounded-xl border border-rose-500/25 bg-rose-500/10 p-5 text-sm text-rose-300">
                    <span>{error}</span>
                    <button
                        type="button"
                        onClick={loadDashboard}
                        className="text-xs font-medium text-rose-200 underline hover:text-white"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen space-y-6 bg-[#090D16] text-slate-100">
            {/* Dashboard Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        Dashboard Overview
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Monitor queue volume, triage priority issues, and manage support tickets.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={loadDashboard}
                        className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white"
                    >
                        <svg
                            className="h-3.5 w-3.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                            />
                        </svg>
                        <span>Refresh</span>
                    </button>

                    <Link
                        href="/admin/tickets"
                        className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-blue-500"
                    >
                        <span>Manage Tickets</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>

            {/* Statistics */}
            <StatsCards stats={stats} />

            {/* High Priority Callout */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-rose-500/20 bg-rose-500/10 p-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/15 text-rose-400">
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 9v2m0 4h.01M10.29 3.86l-7.4 12.82A1 1 0 003.75 18h16.5a1 1 0 00.86-1.32l-7.4-12.82a1 1 0 00-1.72 0z"
                            />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-sm font-semibold text-white">
                            High Priority Attention
                        </h2>
                        <p className="mt-0.5 text-xs text-rose-200/80">
                            Unresolved high-priority requests requiring immediate triage or escalation.
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4 sm:justify-end">
                    <span className="font-mono text-2xl font-semibold text-rose-300 tabular-nums">
                        {String(highPriorityCount).padStart(2, "0")}
                    </span>
                    <Link
                        href="/admin/tickets?priority=High"
                        className="rounded-md border border-rose-500/30 bg-rose-500/15 px-3 py-1.5 text-xs font-medium text-rose-200 transition-colors hover:bg-rose-500/25 hover:text-white"
                    >
                        Inspect
                    </Link>
                </div>
            </div>

            {/* Recent Tickets */}
            <section className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0E1422]">
                <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
                    <div>
                        <h2 className="text-sm font-semibold text-white">
                            Recent Tickets
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-400">
                            Latest incoming support requests across all users
                        </p>
                    </div>

                    <Link
                        href="/admin/tickets"
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                    >
                        <span>View all</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                {recentTickets.length === 0 ? (
                    <div className="px-6 py-12 text-center">
                        <p className="text-sm font-medium text-slate-200">
                            No tickets found
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            Incoming support requests will appear here automatically.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-slate-800/80 bg-[#0B101B] font-mono text-[11px] uppercase tracking-wider text-slate-500">
                                <tr>
                                    <th className="px-5 py-3.5 font-medium">
                                        Ticket ID
                                    </th>
                                    <th className="px-5 py-3.5 font-medium">
                                        Subject
                                    </th>
                                    <th className="px-5 py-3.5 font-medium">
                                        User
                                    </th>
                                    <th className="px-5 py-3.5 font-medium">
                                        Priority
                                    </th>
                                    <th className="px-5 py-3.5 font-medium">
                                        Status
                                    </th>
                                    <th className="px-5 py-3.5 text-right font-medium">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-800/70">
                                {recentTickets.map((ticket) => (
                                    <tr
                                        key={ticket._id}
                                        className="transition-colors hover:bg-slate-800/35"
                                    >
                                        <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-slate-400">
                                            #{ticket._id.slice(-8).toUpperCase()}
                                        </td>

                                        <td className="px-5 py-3.5 font-medium text-slate-100">
                                            {ticket.title}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-3.5">
                                            <p className="text-sm text-slate-200">
                                                {ticket.userId?.name ||
                                                    ticket.user?.name ||
                                                    "Unknown user"}
                                            </p>
                                            {(ticket.userId?.email ||
                                                ticket.user?.email) && (
                                                <p className="text-xs text-slate-500">
                                                    {ticket.userId?.email ||
                                                        ticket.user?.email}
                                                </p>
                                            )}
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-3.5">
                                            <PriorityBadge
                                                priority={ticket.priority}
                                            />
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-3.5">
                                            <StatusBadge
                                                status={ticket.status}
                                            />
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-3.5 text-right">
                                            <Link
                                                href={`/admin/tickets/${ticket._id}`}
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
                )}
            </section>
        </div>
    );
}