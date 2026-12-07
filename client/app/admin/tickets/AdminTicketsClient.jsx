"use client";

import { useCallback, useEffect, useState } from "react";
import TicketTable from "@/components/tickets/TicketTable";
import { adminTicketService } from "@/services/adminTicketService";

export default function AdminTicketsPage() {
    const [tickets, setTickets] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadTickets = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await adminTicketService.getAll({
                search,
                status,
                priority,
            });

            setTickets(response.tickets || []);
        } catch (err) {
            setError(err.message || "Unable to load tickets.");
        } finally {
            setLoading(false);
        }
    }, [search, status, priority]);

    useEffect(() => {
        loadTickets();
    }, [loadTickets]);

    const hasActiveFilters = Boolean(search || status || priority);

    function resetFilters() {
        setSearch("");
        setStatus("");
        setPriority("");
    }

    return (
        <div className="min-h-screen space-y-6 bg-[#090D16] text-slate-100">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                            All Tickets
                        </h1>
                        {!loading && (
                            <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-400 tabular-nums">
                                {tickets.length}
                            </span>
                        )}
                    </div>
                    <p className="mt-1 text-sm text-slate-400">
                        Search, filter, and manage support requests across all users.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    {hasActiveFilters && (
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="rounded-md border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
                        >
                            Clear filters
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={loadTickets}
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
                </div>
            </div>

            {/* Filter Bar */}
            <div className="grid gap-3 rounded-xl border border-slate-800/90 bg-[#0E1422] p-4 md:grid-cols-3">
                <div className="relative">
                    <svg
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                        />
                    </svg>
                    <input
                        type="search"
                        placeholder="Search ticket title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-lg border border-slate-800 bg-[#090D16] py-2.5 pl-10 pr-3.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    aria-label="Filter by status"
                    className="w-full rounded-lg border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                    <option value="" className="bg-[#0E1422] text-slate-100">
                        All Statuses
                    </option>
                    <option value="Open" className="bg-[#0E1422] text-slate-100">
                        Open
                    </option>
                    <option value="In Progress" className="bg-[#0E1422] text-slate-100">
                        In Progress
                    </option>
                    <option value="Resolved" className="bg-[#0E1422] text-slate-100">
                        Resolved
                    </option>
                </select>

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    aria-label="Filter by priority"
                    className="w-full rounded-lg border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                    <option value="" className="bg-[#0E1422] text-slate-100">
                        All Priorities
                    </option>
                    <option value="Low" className="bg-[#0E1422] text-slate-100">
                        Low
                    </option>
                    <option value="Medium" className="bg-[#0E1422] text-slate-100">
                        Medium
                    </option>
                    <option value="High" className="bg-[#0E1422] text-slate-100">
                        High
                    </option>
                </select>
            </div>

            {/* Results */}
            {loading ? (
                <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0E1422]">
                    <div className="border-b border-slate-800/80 bg-[#0B101B] px-5 py-3.5">
                        <div className="h-3 w-44 animate-pulse rounded bg-slate-800" />
                    </div>
                    <div className="divide-y divide-slate-800/70">
                        {[...Array(5)].map((_, idx) => (
                            <div
                                key={idx}
                                className="flex items-center justify-between px-5 py-4"
                            >
                                <div className="space-y-2">
                                    <div className="h-4 w-64 animate-pulse rounded bg-slate-800" />
                                    <div className="h-3 w-32 animate-pulse rounded bg-slate-800/70" />
                                </div>
                                <div className="h-5 w-24 animate-pulse rounded bg-slate-800" />
                            </div>
                        ))}
                    </div>
                </div>
            ) : error ? (
                <div className="flex items-center justify-between rounded-lg border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                    <span>{error}</span>
                    <button
                        type="button"
                        onClick={loadTickets}
                        className="text-xs font-medium text-rose-200 underline hover:text-white"
                    >
                        Retry
                    </button>
                </div>
            ) : (
                <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0E1422]">
                    <TicketTable
                        tickets={tickets}
                        basePath="/admin/tickets"
                        showUser
                    />
                </div>
            )}
        </div>
    );
}