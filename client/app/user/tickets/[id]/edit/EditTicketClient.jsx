"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import TicketForm from "@/components/tickets/TicketForm";
import { ticketService } from "@/services/ticketService";

export default function EditTicketPage() {
    const { id } = useParams();
    const router = useRouter();

    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [saveError, setSaveError] = useState("");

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

    async function handleUpdate(formData) {
        setSaving(true);
        setSaveError("");

        try {
            await ticketService.update(id, formData);
            router.push(`/user/tickets/${id}`);
            router.refresh();
        } catch (err) {
            setSaveError(err.message || "Unable to save ticket changes.");
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#090D16] text-slate-100">
                <div className="mx-auto max-w-3xl space-y-6">
                    <div className="space-y-3 border-b border-slate-800/80 pb-6">
                        <div className="h-4 w-28 animate-pulse rounded bg-slate-800" />
                        <div className="h-7 w-48 animate-pulse rounded bg-slate-800" />
                        <div className="h-4 w-64 animate-pulse rounded bg-slate-800/70" />
                    </div>
                    <div className="space-y-4 rounded-xl border border-slate-800/90 bg-[#0E1422] p-6">
                        <div className="h-10 w-full animate-pulse rounded-md bg-slate-800" />
                        <div className="h-10 w-full animate-pulse rounded-md bg-slate-800" />
                        <div className="h-28 w-full animate-pulse rounded-md bg-slate-800" />
                    </div>
                </div>
            </div>
        );
    }

    if (error || !ticket?._id) {
        return (
            <div className="min-h-screen bg-[#090D16] text-slate-100">
                <div className="mx-auto max-w-3xl">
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
            <div className="mx-auto max-w-3xl space-y-6">
                {/* Header & Back Navigation */}
                <div className="border-b border-slate-800/80 pb-6">
                    <Link
                        href={`/user/tickets/${id}`}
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
                        <span>Back to Ticket</span>
                    </Link>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                            Edit Ticket
                        </h1>
                        <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-400">
                            #{ticket._id.slice(-8).toUpperCase()}
                        </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-400">
                        Update ticket details, priority, or description.
                    </p>
                </div>

                {/* Save Error Alert */}
                {saveError && (
                    <div
                        role="alert"
                        className="flex items-center justify-between rounded-lg border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                    >
                        <span>{saveError}</span>
                        <button
                            type="button"
                            onClick={() => setSaveError("")}
                            className="text-xs font-medium text-rose-200 hover:text-white"
                        >
                            Dismiss
                        </button>
                    </div>
                )}

                {/* Form Surface */}
                <div className="rounded-xl border border-slate-800/90 bg-[#0E1422] p-5 sm:p-6">
                    <TicketForm
                        initialData={ticket}
                        onSubmit={handleUpdate}
                        loading={saving}
                        submitLabel="Save Changes"
                    />
                </div>
            </div>
        </div>
    );
}