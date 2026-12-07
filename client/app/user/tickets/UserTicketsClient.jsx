"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ticketService } from "@/services/ticketService";
import TicketTable from "@/components/tickets/TicketTable";

export default function UserTicketsPage() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadTickets = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await ticketService.getAll();
            setTickets(
                Array.isArray(response)
                    ? response
                    : response.tickets || []
            );
        } catch (err) {
            setError(err.message || "Failed to load tickets.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadTickets();
    }, [loadTickets]);

    return (
        <div className="min-h-screen space-y-6 bg-[#090D16] text-slate-100">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                            My Tickets
                        </h1>
                        {!loading && (
                            <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-400 tabular-nums">
                                {tickets.length}
                            </span>
                        )}
                    </div>
                    <p className="mt-1 text-sm text-slate-400">
                        View, track, and manage all of your submitted support requests.
                    </p>
                </div>

                <div className="flex items-center gap-3">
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

            {/* Content */}
            {loading ? (
                <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0E1422]">
                    <div className="border-b border-slate-800/80 bg-[#0B101B] px-5 py-3.5">
                        <div className="h-3 w-40 animate-pulse rounded bg-slate-800" />
                    </div>
                    <div className="divide-y divide-slate-800/70">
                        {[...Array(4)].map((_, idx) => (
                            <div
                                key={idx}
                                className="flex items-center justify-between px-5 py-4"
                            >
                                <div className="space-y-2">
                                    <div className="h-4 w-60 animate-pulse rounded bg-slate-800" />
                                    <div className="h-3 w-28 animate-pulse rounded bg-slate-800/70" />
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
                        className="text-xs font-medium underline hover:text-white"
                    >
                        Retry
                    </button>
                </div>
            ) : (
                <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0E1422]">
                    <TicketTable tickets={tickets} />
                </div>
            )}
        </div>
    );
}