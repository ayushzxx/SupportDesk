"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import { ticketService } from "@/services/ticketService";
import StatusBadge from "@/components/tickets/StatusBadge";
import PriorityBadge from "@/components/tickets/PriorityBadge";

export default function TicketDetailsPage() {
    const { id } = useParams();
    const router = useRouter();

    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadTicket() {
            try {
                const response = await ticketService.getById(id);

                setTicket(
                    response.ticket ||
                    response.data?.ticket ||
                    response
                );
            } catch (err) {
                setError(err.message || "Unable to load ticket.");
            } finally {
                setLoading(false);
            }
        }

        if (id) loadTicket();
    }, [id]);

    async function handleDelete() {
        const confirmed = window.confirm(
            "Are you sure you want to delete this ticket? This action cannot be undone."
        );

        if (!confirmed) return;

        try {
            setDeleting(true);
            await ticketService.delete(id);
            router.push("/user/tickets");
            router.refresh();
        } catch (err) {
            setError(err.message || "Unable to delete ticket.");
            setDeleting(false);
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#090D16] text-slate-100">
                <div className="mx-auto max-w-4xl space-y-6">
                    <div className="space-y-3 border-b border-slate-800/80 pb-6">
                        <div className="h-4 w-32 animate-pulse rounded bg-slate-800" />
                        <div className="h-7 w-72 animate-pulse rounded bg-slate-800" />
                    </div>
                    <div className="space-y-5 rounded-xl border border-slate-800/90 bg-[#0E1422] p-6">
                        <div className="flex gap-3 border-b border-slate-800/80 pb-5">
                            <div className="h-6 w-20 animate-pulse rounded bg-slate-800" />
                            <div className="h-6 w-20 animate-pulse rounded bg-slate-800" />
                        </div>
                        <div className="space-y-2.5 py-2">
                            <div className="h-4 w-full animate-pulse rounded bg-slate-800/80" />
                            <div className="h-4 w-5/6 animate-pulse rounded bg-slate-800/80" />
                            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-800/80" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !ticket?._id) {
        return (
            <div className="min-h-screen bg-[#090D16] text-slate-100">
                <div className="mx-auto max-w-4xl">
                    <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-6 text-rose-300">
                        <p className="text-sm font-medium">
                            {error || "Ticket not found."}
                        </p>
                        <div className="mt-4">
                            <Link
                                href="/user/tickets"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-200 underline hover:text-white"
                            >
                                ← Back to My Tickets
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#090D16] text-slate-100">
            <div className="mx-auto max-w-4xl space-y-6">
                {/* Top Navigation & Header */}
                <div className="border-b border-slate-800/80 pb-6">
                    <Link
                        href="/user/tickets"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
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
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                        <span>Back to My Tickets</span>
                    </Link>

                    <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                            <div className="flex items-center gap-2.5">
                                <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-400">
                                    #{ticket._id.slice(-8).toUpperCase()}
                                </span>
                            </div>

                            <h1 className="mt-2.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                                {ticket.title}
                            </h1>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                            <Link
                                href={`/user/tickets/${ticket._id}/edit`}
                                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white"
                            >
                                <svg
                                    className="h-3.5 w-3.5 text-slate-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                    />
                                </svg>
                                <span>Edit Ticket</span>
                            </Link>

                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={deleting}
                                className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/25 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/20 hover:text-rose-300 disabled:opacity-50"
                            >
                                <svg
                                    className="h-3.5 w-3.5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                    />
                                </svg>
                                <span>{deleting ? "Deleting..." : "Delete"}</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Ticket Card */}
                <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0E1422]">
                    {/* Status & Priority Strip */}
                    <div className="flex flex-wrap items-center gap-3 border-b border-slate-800/80 bg-[#0B101B] px-6 py-4">
                        <StatusBadge status={ticket.status} />
                        <PriorityBadge priority={ticket.priority} />
                    </div>

                    {/* Description Body */}
                    <div className="px-6 py-6">
                        <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                            Description
                        </h2>

                        <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-300 sm:text-base">
                            {ticket.description}
                        </p>
                    </div>

                    {/* Audit Metadata Footer */}
                    <div className="grid gap-5 border-t border-slate-800/80 bg-[#0B101B]/60 px-6 py-4 sm:grid-cols-2">
                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                                Created At
                            </p>
                            <p className="mt-1 font-mono text-xs text-slate-300 tabular-nums">
                                {ticket.createdAt
                                    ? new Date(ticket.createdAt).toLocaleString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })
                                    : "—"}
                            </p>
                        </div>

                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                                Last Updated
                            </p>
                            <p className="mt-1 font-mono text-xs text-slate-300 tabular-nums">
                                {ticket.updatedAt
                                    ? new Date(ticket.updatedAt).toLocaleString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })
                                    : "—"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}