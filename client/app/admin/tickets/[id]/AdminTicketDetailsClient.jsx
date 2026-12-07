"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import { adminTicketService } from "@/services/adminTicketService";
import StatusBadge from "@/components/tickets/StatusBadge";
import PriorityBadge from "@/components/tickets/PriorityBadge";

export default function AdminTicketDetailsPage() {
    const { id } = useParams();
    const router = useRouter();

    const [ticket, setTicket] = useState(null);
    const [status, setStatus] = useState("Open");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        async function loadTicket() {
            try {
                const response = await adminTicketService.getById(id);
                const data = response.ticket;

                if (!data) {
                    throw new Error("Ticket not found.");
                }

                setTicket(data);
                setStatus(data.status);
            } catch (err) {
                setError(err.message || "Unable to load ticket.");
            } finally {
                setLoading(false);
            }
        }

        if (id) loadTicket();
    }, [id]);

    async function handleStatusUpdate() {
        setSaving(true);
        setError("");
        setMessage("");

        try {
            const response = await adminTicketService.updateStatus(
                id,
                status
            );

            setTicket(response.ticket);
            setStatus(response.ticket.status);
            setMessage(response.message || "Status updated successfully.");
            router.refresh();
        } catch (err) {
            setError(err.message || "Unable to update ticket status.");
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#090D16] text-slate-100">
                <div className="mx-auto max-w-4xl space-y-6">
                    <div className="space-y-3 border-b border-slate-800/80 pb-6">
                        <div className="h-4 w-36 animate-pulse rounded bg-slate-800" />
                        <div className="h-7 w-80 animate-pulse rounded bg-slate-800" />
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
                    <div className="h-36 animate-pulse rounded-xl border border-slate-800/90 bg-[#0E1422]" />
                </div>
            </div>
        );
    }

    if (error && !ticket) {
        return (
            <div className="min-h-screen bg-[#090D16] text-slate-100">
                <div className="mx-auto max-w-4xl">
                    <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-6 text-rose-300">
                        <p className="text-sm font-medium">{error}</p>
                        <div className="mt-4">
                            <Link
                                href="/admin/tickets"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-200 underline hover:text-white"
                            >
                                ← Back to All Tickets
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!ticket) return null;

    return (
        <div className="min-h-screen bg-[#090D16] text-slate-100">
            <div className="mx-auto max-w-4xl space-y-6">
                {/* Navigation & Title Header */}
                <div className="border-b border-slate-800/80 pb-6">
                    <Link
                        href="/admin/tickets"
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
                        <span>Back to All Tickets</span>
                    </Link>

                    <div className="mt-4">
                        <span className="inline-block rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-400">
                            #{ticket._id.slice(-8).toUpperCase()}
                        </span>

                        <h1 className="mt-2.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                            {ticket.title}
                        </h1>
                    </div>
                </div>

                {/* Feedback Alerts */}
                {error && (
                    <div
                        role="alert"
                        className="flex items-center justify-between rounded-lg border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                    >
                        <span>{error}</span>
                        <button
                            type="button"
                            onClick={() => setError("")}
                            className="text-xs font-medium text-rose-200 hover:text-white"
                        >
                            Dismiss
                        </button>
                    </div>
                )}

                {message && (
                    <div
                        role="status"
                        className="flex items-center justify-between rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                    >
                        <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span>{message}</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setMessage("")}
                            className="text-xs font-medium text-emerald-200 hover:text-white"
                        >
                            Dismiss
                        </button>
                    </div>
                )}

                {/* Ticket Details Card */}
                <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0E1422]">
                    <div className="flex flex-wrap items-center gap-3 border-b border-slate-800/80 bg-[#0B101B] px-6 py-4">
                        <StatusBadge status={ticket.status} />
                        <PriorityBadge priority={ticket.priority} />
                    </div>

                    <div className="px-6 py-6">
                        <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                            Ticket Description
                        </h2>

                        <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-300 sm:text-base">
                            {ticket.description}
                        </p>
                    </div>

                    <div className="grid gap-5 border-t border-slate-800/80 bg-[#0B101B]/60 px-6 py-4 sm:grid-cols-2">
                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                                Submitted By
                            </p>
                            <p className="mt-1 text-sm font-medium text-slate-200">
                                {ticket.userId?.name ||
                                    ticket.user?.name ||
                                    "Unknown user"}
                            </p>
                            {(ticket.userId?.email || ticket.user?.email) && (
                                <p className="mt-0.5 text-xs text-slate-400">
                                    {ticket.userId?.email ||
                                        ticket.user?.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                                Created At
                            </p>
                            <p className="mt-1 font-mono text-xs text-slate-300 tabular-nums">
                                {ticket.createdAt
                                    ? new Date(ticket.createdAt).toLocaleString(
                                        "en-US",
                                        {
                                            month: "short",
                                            day: "numeric",
                                            year: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        }
                                    )
                                    : "—"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Status Management Card */}
                <div className="rounded-xl border border-slate-800/90 bg-[#0E1422] p-6">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-base font-semibold text-white">
                                Manage Ticket Status
                            </h2>
                            <p className="mt-1 text-xs text-slate-400">
                                Update the workflow state of this support request.
                            </p>
                        </div>

                        <span className="mt-2 font-mono text-[11px] text-slate-500 sm:mt-0">
                            Current:{" "}
                            <span className="text-slate-300">
                                {ticket.status}
                            </span>
                        </span>
                    </div>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            aria-label="Select ticket status"
                            className="flex-1 rounded-lg border border-slate-800 bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        >
                            <option
                                value="Open"
                                className="bg-[#0E1422] text-slate-100"
                            >
                                Open
                            </option>
                            <option
                                value="In Progress"
                                className="bg-[#0E1422] text-slate-100"
                            >
                                In Progress
                            </option>
                            <option
                                value="Resolved"
                                className="bg-[#0E1422] text-slate-100"
                            >
                                Resolved
                            </option>
                        </select>

                        <button
                            type="button"
                            onClick={handleStatusUpdate}
                            disabled={saving || status === ticket.status}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-45"
                        >
                            {saving && (
                                <svg
                                    className="h-3.5 w-3.5 animate-spin"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                    />
                                </svg>
                            )}
                            <span>
                                {saving ? "Updating..." : "Update Status"}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}