"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import TicketForm from "@/components/tickets/TicketForm";
import { ticketService } from "@/services/ticketService";

export default function CreateTicketPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleCreate(ticketData) {
        setLoading(true);
        setError("");

        try {
            await ticketService.create(ticketData);
            router.push("/user/tickets");
            router.refresh();
        } catch (err) {
            setError(err.message || "Failed to create support ticket.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#090D16] text-slate-100">
            <div className="mx-auto max-w-3xl space-y-6">
                {/* Header & Back Navigation */}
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

                    <h1 className="mt-4 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        Create New Ticket
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Provide clear details and priority context so our team can triage your request.
                    </p>
                </div>

                {/* Error Alert */}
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

                {/* Form Surface */}
                <div className="rounded-xl border border-slate-800/90 bg-[#0E1422] p-5 sm:p-6">
                    <TicketForm onSubmit={handleCreate} loading={loading} />
                </div>
            </div>
        </div>
    );
}