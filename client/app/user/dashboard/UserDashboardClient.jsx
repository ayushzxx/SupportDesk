"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ticketService } from "@/services/ticketService";

export const instant = false;

export default function UserDashboard() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadDashboard = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await ticketService.getAll();
            setTickets(response.tickets || []);
        } catch (err) {
            setError(err.message || "Failed to load dashboard data.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadDashboard();
    }, [loadDashboard]);

    const totalTickets = tickets.length;
    const openTickets = tickets.filter((t) => t.status === "Open").length;
    const inProgressTickets = tickets.filter((t) => t.status === "In Progress").length;
    const resolvedTickets = tickets.filter((t) => t.status === "Resolved").length;

    const stats = [
        {
            label: "Total Tickets",
            value: totalTickets,
            dot: "bg-slate-400",
            description: "All submitted requests",
        },
        {
            label: "Open",
            value: openTickets,
            dot: "bg-amber-400",
            description: "Awaiting triage",
        },
        {
            label: "In Progress",
            value: inProgressTickets,
            dot: "bg-blue-400",
            description: "Actively being investigated",
        },
        {
            label: "Resolved",
            value: resolvedTickets,
            dot: "bg-emerald-400",
            description: "Completed & closed",
        },
    ];

    const recentTickets = [...tickets]
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
        )
        .slice(0, 5);

    const getPriorityBadge = (priority) => {
        switch (priority) {
            case "High":
                return "border-rose-500/20 bg-rose-500/10 text-rose-400";
            case "Medium":
                return "border-amber-500/20 bg-amber-500/10 text-amber-400";
            default:
                return "border-slate-700 bg-slate-800/70 text-slate-300";
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "Resolved":
                return {
                    wrapper: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
                    dot: "bg-emerald-400",
                };
            case "In Progress":
                return {
                    wrapper: "border-blue-500/20 bg-blue-500/10 text-blue-400",
                    dot: "bg-blue-400",
                };
            default:
                return {
                    wrapper: "border-amber-500/20 bg-amber-500/10 text-amber-400",
                    dot: "bg-amber-400",
                };
        }
    };

    return (
        <div className="space-y-6 text-slate-100">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        Overview
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Monitor your active support tickets and resolution status.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={loadDashboard}
                        disabled={loading}
                        className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white disabled:opacity-50"
                    >
                        <svg
                            className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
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
                        <span>{loading ? "Syncing" : "Refresh"}</span>
                    </button>

                    <Link
                        href="/user/tickets/create"
                        className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-blue-500"
                    >
                        <svg
                            className="h-3.5 w-3.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 4v16m8-8H4"
                            />
                        </svg>
                        <span>New Ticket</span>
                    </Link>
                </div>
            </div>

            {/* Error Alert */}
            {error && (
                <div className="flex items-center justify-between rounded-lg border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                    <span>{error}</span>
                    <button
                        onClick={loadDashboard}
                        className="text-xs font-medium underline hover:text-white"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl border border-slate-800/90 bg-[#0E1422] p-5"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-slate-400">
                                {stat.label}
                            </span>
                            <span className={`h-2 w-2 rounded-full ${stat.dot}`} />
                        </div>

                        {loading ? (
                            <div className="mt-3 h-8 w-14 animate-pulse rounded bg-slate-800" />
                        ) : (
                            <p className="mt-2.5 font-mono text-3xl font-semibold tabular-nums text-white">
                                {String(stat.value).padStart(2, "0")}
                            </p>
                        )}

                        <p className="mt-1.5 text-xs text-slate-500">
                            {stat.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* Recent Tickets Table */}
            <section className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0E1422]">
                <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
                    <div>
                        <h2 className="text-sm font-semibold text-white">
                            Recent Tickets
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-400">
                            Showing up to your 5 most recent submissions
                        </p>
                    </div>

                    <Link
                        href="/user/tickets"
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                    >
                        <span>View all</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                {loading ? (
                    <div className="divide-y divide-slate-800/70">
                        {[...Array(3)].map((_, idx) => (
                            <div
                                key={idx}
                                className="flex items-center justify-between px-5 py-4"
                            >
                                <div className="space-y-2">
                                    <div className="h-4 w-56 animate-pulse rounded bg-slate-800" />
                                    <div className="h-3 w-28 animate-pulse rounded bg-slate-800/70" />
                                </div>
                                <div className="h-5 w-20 animate-pulse rounded bg-slate-800" />
                            </div>
                        ))}
                    </div>
                ) : recentTickets.length === 0 ? (
                    <div className="px-6 py-12 text-center">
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
                        <p className="mt-3 text-sm font-medium text-slate-200">
                            No tickets submitted yet
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            Create a support ticket to report an issue or request help.
                        </p>
                        <Link
                            href="/user/tickets/create"
                            className="mt-4 inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-500"
                        >
                            Create First Ticket
                        </Link>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-slate-800/80 bg-[#0B101B] font-mono text-[11px] uppercase tracking-wider text-slate-500">
                                <tr>
                                    <th className="px-5 py-3 font-medium">Ticket</th>
                                    <th className="px-5 py-3 font-medium">Priority</th>
                                    <th className="px-5 py-3 font-medium">Status</th>
                                    <th className="px-5 py-3 font-medium">Created</th>
                                    <th className="px-5 py-3 text-right font-medium">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-800/70">
                                {recentTickets.map((ticket) => {
                                    const statusBadge = getStatusBadge(ticket.status);

                                    return (
                                        <tr
                                            key={ticket._id}
                                            className="transition-colors hover:bg-slate-800/35"
                                        >
                                            <td className="px-5 py-3.5">
                                                <p className="font-medium text-slate-100">
                                                    {ticket.title}
                                                </p>
                                                <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                                                    #{ticket._id.slice(-8).toUpperCase()}
                                                </p>
                                            </td>

                                            <td className="px-5 py-3.5">
                                                <span
                                                    className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium ${getPriorityBadge(
                                                        ticket.priority
                                                    )}`}
                                                >
                                                    {ticket.priority}
                                                </span>
                                            </td>

                                            <td className="px-5 py-3.5">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium ${statusBadge.wrapper}`}
                                                >
                                                    <span
                                                        className={`h-1.5 w-1.5 rounded-full ${statusBadge.dot}`}
                                                    />
                                                    {ticket.status}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-slate-400">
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
                                                    href={`/user/tickets/${ticket._id}`}
                                                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-blue-400"
                                                >
                                                    <span>Details</span>
                                                    <span aria-hidden="true">→</span>
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {/* Quick Navigation Cards */}
            <section className="grid gap-4 sm:grid-cols-2">
                <Link
                    href="/user/tickets"
                    className="group flex items-start gap-4 rounded-xl border border-slate-800/90 bg-[#0E1422] p-5 transition-colors hover:border-slate-700 hover:bg-[#12192A]"
                >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-colors group-hover:border-blue-500/30 group-hover:text-blue-400">
                        <svg
                            className="h-4 w-4"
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
                    <div>
                        <h3 className="text-sm font-semibold text-white group-hover:text-blue-400">
                            Ticket Archive
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            Filter, search, and review the full history of your submitted tickets.
                        </p>
                    </div>
                </Link>

                <Link
                    href="/user/tickets/create"
                    className="group flex items-start gap-4 rounded-xl border border-slate-800/90 bg-[#0E1422] p-5 transition-colors hover:border-slate-700 hover:bg-[#12192A]"
                >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-colors group-hover:border-blue-500/30 group-hover:text-blue-400">
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.8}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 4v16m8-8H4"
                            />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-white group-hover:text-blue-400">
                            Submit New Request
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            Open a new support ticket with priority level and detailed context.
                        </p>
                    </div>
                </Link>
            </section>
        </div>
    );
}